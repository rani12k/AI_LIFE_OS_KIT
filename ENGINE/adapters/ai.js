const https = require('https');
const MODELS = { lite: 'gemini-3.5-flash-lite', preview: 'gemini-4-hydrogen' };
const API_HOST = 'generativelanguage.' + 'googleapis.com';

function callGemini(key, prompt, sys, mKey, cb, useSearch = true) {
  if (!key) return cb(null, 'Missing API Key');
  const model = MODELS[mKey] || MODELS.lite;
  const payload = { contents: [{ parts: [{ text: prompt }] }], systemInstruction: sys ? { parts: [{ text: sys }] } : undefined, generationConfig: { maxOutputTokens: 8192, temperature: 0.4 } };
  if (useSearch) payload.tools = [{ googleSearch: {} }];
  const body = JSON.stringify(payload);
  const req = https.request({ hostname: API_HOST, path: `/v1beta/models/${model}:generateContent?key=${key}`, method: 'POST', timeout: 90000, headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, res => {
    let d = ''; res.on('data', c => d += c);
    res.on('end', () => {
      try {
        const j = JSON.parse(d);
        if (j.candidates?.[0]?.content?.parts) { const text = j.candidates[0].content.parts.map(p => p.text || '').join('').trim(); if (text) return cb({ text, model, tokens: j.usageMetadata?.totalTokenCount || 0 }, null); }
        if (j.error && useSearch) return callGemini(key, prompt, sys, mKey, cb, false); if (j.error && String(j.error.message).includes('demand') && mKey !== 'preview') return setTimeout(() => callGemini(key, prompt, sys, 'preview', cb, false), 1500);
        cb(null, j.error?.message || `HTTP ${res.statusCode}`);
      } catch (e) { cb(null, e.message); }
    });
  });
  req.on('timeout', () => { req.destroy(); cb(null, 'Timeout'); });
  req.on('error', e => cb(null, e.message));
  req.write(body); req.end();
}
module.exports = { MODELS, callGemini };


