function callOpenAICompatFallback(p,sys,cb){try{const fs=require("fs"),sec=JSON.parse(fs.readFileSync("G:\\האחסון שלי\\AI_LIFE_OS_KIT\\MY_DATA\\SECRETS.json","utf8")),k=sec.GROQ_API_KEY||sec.OPENROUTER_API_KEY;if(!k)return cb(null,"No fallback key");const g=!!sec.GROQ_API_KEY,b=JSON.stringify({model:g?"llama-3.3-70b-versatile":"google/gemini-2.0-flash-001",messages:[...(sys?[{role:"system",content:sys}]:[]),{role:"user",content:p}]});const req=https.request({hostname:g?"https://groq.com":"openrouter.ai",path:g?"/openai/v1/chat/completions":"/api/v1/chat/completions",method:"POST",timeout: 120000,headers:{"Content-Type":"application/json","Authorization":"Bearer "+k,"Content-Length":Buffer.byteLength(b)}},res=>{let d="";res.on("data",c=>d+=c);res.on("end",()=>{try{const j=JSON.parse(d),t=j.choices?.[0]?.message?.content?.trim();t?cb({text:t,model:"fallback",tokens:0},null):cb(null,"Fallback err");}catch(e){cb(null,e.message);}});});req.on("error",e=>cb(null,e.message));req.write(b);req.end();}catch(e){cb(null,e.message);}}
const https = require('https');
const MODELS = { lite: 'gemini-3.5-flash-lite', pro: 'gemini-3.8-flash', preview: 'gemini-2.5-flash' };
const API_HOST = 'generativelanguage.' + 'googleapis.com';

function callGemini(key, prompt, sys, mKey, cb, useSearch = true, partsExtra = []) {
  if (!key) return cb(null, 'Missing API Key');
  const model = MODELS[mKey] || MODELS.lite;
  const payload = { contents: [{ parts: [{ text: prompt }, ...(Array.isArray(partsExtra) ? partsExtra : [])] }], systemInstruction: sys ? { parts: [{ text: sys }] } : undefined, generationConfig: { maxOutputTokens: 8192, temperature: 0.4 } };
  if (useSearch) payload.tools = [{ googleSearch: {} }];
  const body = JSON.stringify(payload);
  const req = https.request({ hostname: API_HOST, path: `/v1beta/models/${model}:generateContent?key=${key}`, method: 'POST', timeout: 120000, headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, res => {
    let d = ''; res.on('data', c => d += c);
    res.on('end', () => {
      try {
        const j = JSON.parse(d);
        if (j.candidates?.[0]?.content?.parts) { const text = j.candidates[0].content.parts.map(p => p.text || '').join('').trim(); if (text) return cb({ text, model, tokens: j.usageMetadata?.totalTokenCount || 0 }, null); }
        if (j.error && mKey === 'pro') return callGemini(key, prompt, sys, 'lite', cb, false, partsExtra);
        if (j.error && mKey === 'lite') return callGemini(key, prompt, sys, 'preview', cb, false, partsExtra);
        if (j.error && useSearch) return callGemini(key, prompt, sys, mKey, cb, false, partsExtra); if (j.error && String(j.error.message).includes('demand') && mKey !== 'preview') return setTimeout(() => callGemini(key, prompt, sys, 'preview', cb, false), 1500);
        if (j.error && String(j.error.message).includes('demand')) return callOpenAICompatFallback(prompt, sys, cb); cb(null, j.error?.message || `HTTP ${res.statusCode}`);
      } catch (e) { cb(null, e.message); }
    });
  });
  req.on('timeout', () => { req.destroy(); cb(null, 'Timeout'); });
  req.on('error', e => cb(null, e.message));
  req.write(body); req.end();
}
module.exports = { MODELS, callGemini };


