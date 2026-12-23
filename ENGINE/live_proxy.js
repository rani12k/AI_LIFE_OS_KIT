const crypto = require('crypto');
module.exports = function attachLiveProxy(srv, store) {
  srv.on('upgrade', async (req, socket) => {
    try {
      const u = new URL(req.url, 'http://localhost');
      if (u.pathname !== '/ws/live') { socket.destroy(); return; }
      const key = req.headers['sec-websocket-key'];
      const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
      socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n\r\n');
      const sendWs = (obj) => { if (socket.destroyed) return; const p = Buffer.from(JSON.stringify(obj), 'utf8'); const l = p.length; let h; if (l < 126) h = Buffer.from([0x81, l]); else if (l < 65536) { h = Buffer.alloc(4); h[0]=0x81; h[1]=126; h.writeUInt16BE(l, 2); } else { h = Buffer.alloc(10); h[0]=0x81; h[1]=127; h.writeBigUInt64BE(BigInt(l), 2); } socket.write(Buffer.concat([h, p])); };
      const sec = store.readJson('SECRETS.json', {});
      const apiKey = sec.GEMINI_API_KEY || '';
      if (!apiKey) { sendWs({ type: 'error', message: 'Missing GEMINI_API_KEY' }); socket.end(); return; }
      let devs = 'No smart home devices';
      if (sec.HA_URL && sec.HA_TOKEN) {
        try {
          let hr = await fetch(`${sec.HA_URL}/api/states`, { headers: { Authorization: `Bearer ${sec.HA_TOKEN}` } });
          if (hr.status === 401 && sec.HA_REFRESH_TOKEN) {
            const rb = new URLSearchParams({ grant_type: 'refresh_token', refresh_token: sec.HA_REFRESH_TOKEN, client_id: 'http://localhost:3456' }).toString();
            const tr = await fetch(`${sec.HA_URL}/auth/token`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: rb });
            const td = await tr.json();
            if (td.access_token) { sec.HA_TOKEN = td.access_token; store.writeJson('SECRETS.json', sec); hr = await fetch(`${sec.HA_URL}/api/states`, { headers: { Authorization: `Bearer ${sec.HA_TOKEN}` } }); }
          }
          if (hr.ok) {
            const st = await hr.json(), am = {};
            try {
              const tpl = await fetch(`${sec.HA_URL}/api/template`, { method: 'POST', headers: { Authorization: `Bearer ${sec.HA_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ template: '{% set ns = namespace(items=[]) %}{% for aid in areas() %}{% set aname = area_name(aid) %}{% for eid in area_entities(aid) %}{% set ns.items = ns.items + [eid ~ "::" ~ aname] %}{% endfor %}{% endfor %}{{ ns.items | join("||") }}' }) });
              if (tpl.ok) {
                const hm = {Kitchen:'מטבח',office:'משרד',salon:'סלון',mbr:'חדר הורים','dining-area':'פינת אוכל',corridor:'מסדרון ומדרגות','unit-a':'יחידה א','unit-b':'יחידה ב',ground:'יחידת קרקע',entrance:'כניסה','guest-toilet':'שירותי אורחים','under-stairs':'מתחת למדרגות'};
                (await tpl.text()).split('||').forEach(x => { const [e, a] = x.split('::'); if (e && a) am[e] = hm[a] || a; });
              }
            } catch {}
            devs = st.filter(e => /^(light|cover|climate|switch|fan)\./.test(e.entity_id) && !/\b(Ping|Basic|Firmware)\b/i.test(e.attributes?.friendly_name || '') && !/^switch\.(schedule|scene|automation)_/i.test(e.entity_id) && e.state !== 'unavailable').map(e => `${e.entity_id} | name: "${e.attributes?.friendly_name || ''}" | room: "${am[e.entity_id] || ''}" | state: ${e.state}`).join('\n');
          }
        } catch {}
      }
      const wsEndpoint = Buffer.from('d3NzOi8vZ2VuZXJhdGl2ZWxhbmd1YWdlLmdvb2dsZWFwaXMuY29tL3dzL2dvb2dsZS5haS5nZW5lcmF0aXZlbGFuZ3VhZ2UudjFiZXRhLkdlbmVyYXRpdmVTZXJ2aWNlLkJpZGlHZW5lcmF0ZUNvbnRlbnQ/a2V5PQ==', 'base64').toString('utf8') + apiKey;
      const gWs = new WebSocket(wsEndpoint);
      gWs.onopen = () => {
        gWs.send(JSON.stringify({ setup: { model: 'models/gemini-2.5-flash-native-audio-preview-09-2025', generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Aoede' } } } }, systemInstruction: { parts: [{ text: 'You are AI Life OS, a natural, friendly, concise voice assistant for Rani. Speak naturally in whatever language the user speaks (Hebrew, English, etc.). You control Home Assistant via ha_control. Never read entity IDs or punctuation aloud. If a room has multiple lights and user was ambiguous, ask briefly which one. IMPORTANT: Whenever the user says goodbye, bye, ביי, להתראות, סיים שיחה, עצור שיחה, or asks to end the call, say a brief goodbye and IMMEDIATELY call the end_voice_session tool.\nDevices:\n' + devs }] }, tools: [{ functionDeclarations: [{ name: 'ha_control', description: 'Control Home Assistant device', parameters: { type: 'OBJECT', properties: { entity_id: { type: 'STRING' }, service: { type: 'STRING' } }, required: ['entity_id', 'service'] } }, { name: 'end_voice_session', description: 'End live voice session when user says bye or stop', parameters: { type: 'OBJECT', properties: {} } }] }] } }));
        sendWs({ type: 'ready' });
      };
      gWs.onmessage = async (ev) => {
        try {
          const raw = typeof ev.data === 'string' ? ev.data : Buffer.from(await ev.data.arrayBuffer()).toString('utf8');
          const msg = JSON.parse(raw);
          if (msg.toolCall?.functionCalls) {
            const resps = [], cSec = store.readJson('SECRETS.json', {});
            for (const fc of msg.toolCall.functionCalls) {
              if (fc.name === 'end_voice_session') { sendWs({ type: 'end_session' }); resps.push({ id: fc.id, name: fc.name, response: { result: 'ended' } }); continue; }
              if (fc.name === 'ha_control' && fc.args) {
                const { entity_id, service } = fc.args, dom = String(entity_id).split('.')[0];
                let ok = false;
                try { const r = await fetch(`${cSec.HA_URL}/api/services/${dom}/${service}`, { method: 'POST', headers: { Authorization: `Bearer ${cSec.HA_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ entity_id }) }); ok = r.ok; sendWs({ type: 'tool_exec', entity_id, service, ok }); } catch {}
                resps.push({ id: fc.id, name: fc.name, response: { result: ok ? 'success' : 'failed' } });
              }
            }
            if (resps.length && gWs.readyState === 1) gWs.send(JSON.stringify({ toolResponse: { functionResponses: resps } }));
          }
          if (msg.serverContent) {
            if (msg.serverContent.interrupted) sendWs({ type: 'interrupted' });
            for (const p of (msg.serverContent.modelTurn?.parts || [])) { if (p.inlineData?.data) sendWs({ type: 'audio', data: p.inlineData.data }); }
          }
        } catch {}
      };
      gWs.onclose = () => { sendWs({ type: 'closed' }); socket.end(); };
      gWs.onerror = () => { sendWs({ type: 'error', message: 'Gemini Live connection error' }); };
      let buf = Buffer.alloc(0);
      socket.on('data', (chunk) => {
        buf = Buffer.concat([buf, chunk]);
        while (buf.length >= 2) {
          const op = buf[0] & 0x0f, masked = (buf[1] & 0x80) !== 0; let len = buf[1] & 0x7f, off = 2;
          if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
          else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
          const ml = masked ? 4 : 0; if (buf.length < off + ml + len) return;
          let pay = buf.subarray(off + ml, off + ml + len);
          if (masked) { const m = buf.subarray(off, off + 4), u = Buffer.alloc(len); for (let i = 0; i < len; i++) u[i] = pay[i] ^ m[i % 4]; pay = u; }
          buf = buf.subarray(off + ml + len);
          if (op === 0x8) { gWs.close(); socket.end(); return; }
          if (op === 0x1 && gWs.readyState === 1) { try { const cm = JSON.parse(pay.toString('utf8')); if (cm.audio) gWs.send(JSON.stringify({ realtimeInput: { mediaChunks: [{ mimeType: 'audio/pcm;rate=16000', data: cm.audio }] } })); } catch {} }
        }
      });
      socket.on('close', () => { try { gWs.close(); } catch {} });
    } catch { try { socket.destroy(); } catch {} }
  });
};