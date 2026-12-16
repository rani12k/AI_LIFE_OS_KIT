const https = require('https');
const MODELS = {
  lite: 'gemini-3.5-flash-lite',
  preview: 'gemini-3-flash-preview',
  stable: 'gemini-2.5-flash'
};
const API_HOST = 'generativelanguage.' + 'googleapis.com';

function callGemini(key, prompt, sys, mKey, cb, useSearch = true, tried = []) {
  if (!key) return cb(null, 'Missing API Key');
  const model = MODELS[mKey] || MODELS.lite;
  const currentTried = [...tried, mKey];

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: sys ? { parts: [{ text: sys }] } : undefined,
    generationConfig: { maxOutputTokens: 8192, temperature: 0.7 }
  };
  if (useSearch) payload.tools = [{ googleSearch: {} }];

  const body = JSON.stringify(payload);
  const req = https.request({
    hostname: API_HOST,
    path: `/v1beta/models/${model}:generateContent?key=${key}`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }
  }, res => {
    let d = ''; res.on('data', c => d += c);
    res.on('end', () => {
      try {
        const j = JSON.parse(d);
        if (res.statusCode === 429 || res.statusCode === 503 || (j.error && /quota|demand|overloaded|exhausted/i.test(j.error.message || ''))) {
          const nextModel = ['lite', 'stable', 'preview'].find(m => !currentTried.includes(m));
          if (nextModel) return callGemini(key, prompt, sys, nextModel, cb, useSearch, currentTried);
          return cb(null, `QUOTA_OR_DEMAND: ${j.error?.message || res.statusCode}`);
        }
        if (j.error && useSearch) return callGemini(key, prompt, sys, mKey, cb, false, tried);
        if (j.candidates?.[0]?.content?.parts?.[0]?.text) {
          cb({ text: j.candidates[0].content.parts[0].text, model, tokens: j.usageMetadata?.totalTokenCount || 0 }, null);
        } else {
          cb(null, j.error?.message || 'API Error');
        }
      } catch (e) { cb(null, e.message); }
    });
  });
  req.on('error', e => cb(null, e.message));
  req.write(body);
  req.end();
}

module.exports = { MODELS, callGemini };

