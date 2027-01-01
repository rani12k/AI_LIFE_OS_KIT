function callOpenAICompatFallback(p,sys,cb){try{const fs=require("fs"),sec=require("./storage").readJson("SECRETS.json", {}),k=sec.GROQ_API_KEY||sec.OPENROUTER_API_KEY;if(!k)return cb(null,"No fallback key");const g=!!sec.GROQ_API_KEY,b=JSON.stringify({model:g?"llama-3.3-70b-versatile":"google/gemini-2.0-flash-001",messages:[...(sys?[{role:"system",content:sys}]:[]),{role:"user",content:p}]});const req=https.request({hostname:g?"https://groq.com":"openrouter.ai",path:g?"/openai/v1/chat/completions":"/api/v1/chat/completions",method:"POST",timeout: 25000,headers:{"Content-Type":"application/json","Authorization":"Bearer "+k,"Content-Length":Buffer.byteLength(b)}},res=>{let d="";res.on("data",c=>d+=c);res.on("end",()=>{try{const j=JSON.parse(d),t=j.choices?.[0]?.message?.content?.trim();t?cb({text:t,model:"fallback",tokens:0},null):cb(null,"Fallback err");}catch(e){cb(null,e.message);}});});req.on("error",e=>cb(null,e.message));req.write(b);req.end();}catch(e){cb(null,e.message);}}
const https = require('https');
const MODELS = { lite: 'gemini-3.5-flash-lite', pro: 'gemini-3.8-flash', preview: 'gemini-2.5-flash' };
const API_HOST = 'generativelanguage.' + 'googleapis.com';

let _cachedModels = null, _cacheTs = 0;
async function resolveDynamicGeminiModels(key) {
  if (_cachedModels && Date.now() - _cacheTs < 3600000) return _cachedModels;
  try {
    const res = await fetch('https://' + API_HOST + '/v1beta/models?key=' + key, { signal: AbortSignal.timeout(4000) });
    const j = await res.json();
    const list = (j.models || [])
      .filter(m => (m.supportedGenerationMethods || []).includes('generateContent') && /gemini/i.test(m.name) && !/embedding|vision|audio|tts|image/i.test(m.name))
      .map(m => m.name.replace('models/', ''))
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
    const proModel = list.find(n => /flash/i.test(n) && !/lite/i.test(n)) || list.find(n => /lite/i.test(n)) || 'gemini-flash-latest';
    const liteModel = list.find(n => /lite/i.test(n)) || list.find(n => /flash/i.test(n)) || 'gemini-2.5-flash-lite';
    _cachedModels = { lite: liteModel, pro: proModel, preview: proModel };
    _cacheTs = Date.now();
    return _cachedModels;
  } catch {
    return MODELS;
  }
}
async function callGemini(key, prompt, sys, mKey, cb, useSearch = true, partsExtra = []) {
  if (!key) return cb(null, 'Missing API Key');
  const dyn = await resolveDynamicGeminiModels(key);
  const needsLiveWeb = useSearch && (mKey === "pro" || /weather|news|forecast|price|live|\u05de\u05d6\u05d2|\u05ea\u05d7\u05d6\u05d9\u05ea|\u05d7\u05d3\u05e9\u05d5\u05ea/iu.test(String(prompt || "")));
  const model = needsLiveWeb ? (dyn.pro || dyn.preview) : (dyn[mKey] || dyn.lite);
  const payload = { contents: [{ parts: [{ text: prompt }, ...(Array.isArray(partsExtra) ? partsExtra : [])] }], systemInstruction: sys ? { parts: [{ text: sys }] } : undefined, generationConfig: { maxOutputTokens: 8192, temperature: 0.4 } };
  
  if (needsLiveWeb) payload.tools = [{ googleSearch: {} }];
  const body = JSON.stringify(payload);
  const req = https.request({ hostname: API_HOST, path: `/v1beta/models/${model}:generateContent?key=${key}`, method: 'POST', timeout: 25000, headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, res => {
    let d = ''; res.on('data', c => d += c);
    res.on('end', () => {
      try {
        const j = JSON.parse(d);
        if (j.candidates?.[0]?.content?.parts) { const text = j.candidates[0].content.parts.map(p => p.text || '').join('').trim(); /* CAPABILITY_AND_QUALITY_GATE_V1 */
        if (text && (text.length >= 22 || String(prompt).length < 15)) return cb({ text, model, tokens: j.usageMetadata?.totalTokenCount || 0 }, null); }
        /* RELIABLE_MODEL_GATE_V1 */
        const isComplexOrLive = needsLiveWeb || mKey === 'pro' || /קוד|פאץ|באג|נתח|תכנן|ארכיטקט|BUG-|SYS-|STAB-|NODE/i.test(String(prompt || ''));
        if (j.error && isComplexOrLive) {
          return callOpenAICompatFallback(prompt, sys, (fbOk, fbErr) => {
            if (fbOk) return cb(fbOk, null);
            const recTool = needsLiveWeb ? 'Google AI Studio (עם מכסת Search פעילה) או OpenRouter' : 'Groq API (חינמי ומהיר — Llama 3.3 70B) או OpenRouter';
            const msg = '⛔ **אין לי כרגע כלי AI אמין ומחובר להשלמת המשימה הזו.**\n\nהמודל הפנוי היחיד כרגע (`' + model + '`) מוגבל ואינו אמין מספיק עבור ' + (needsLiveWeb ? 'חיפוש מידע חי בזמן אמת' : 'משימת פיתוח וניתוח מורכבת') + '.\n\n💡 **כלי מומלץ לחיבור:** **' + recTool + '**\n[[ONBOARDING_CTA:' + recTool + ']]';
            return cb({ text: msg, model: 'reliable-router-gate', tokens: 0 }, null);
          });
        }
        if (j.error && (mKey === 'pro' || /limit: 0|Quota exceeded/i.test(String(j.error.message)))) return callGemini(key, prompt, sys, 'lite', cb, false, partsExtra);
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


