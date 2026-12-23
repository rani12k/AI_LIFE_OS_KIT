const fs = require('fs'), path = require('path');
const base = "G:\\האחסון שלי\\AI_LIFE_OS_KIT";
const srvPath = path.join(base, 'ENGINE', 'server.js');
let srv = fs.readFileSync(srvPath, 'utf8');

// 1. נטרול חוקי ה-Regex הישנים של HA לטובת הבנה סמנטית של Gemini Live Tool Calling
srv = srv.replace('/* HA_CHAT_BRIDGE */', '/* HA_CHAT_BRIDGE_LEGACY_OFF */ if (false) {');
srv = srv.replace('} catch (haErr) { console.error(\'[HA_BRIDGE_ERR]\', haErr.message); }', '} catch (haErr) {} }');

// 2. הוספת שרת WebSocket מובנה (/ws/live) שמחבר ל-Gemini Multimodal Live API + Home Assistant Tool Calling
if (!srv.includes('GEMINI_LIVE_WS_PROXY')) {
  const wsUpgradeCode = `
/* GEMINI_LIVE_WS_PROXY */
server.on('upgrade', async (req, socket) => {
  try {
    const u = new URL(req.url, 'http://localhost');
    if (u.pathname !== '/ws/live') { socket.destroy(); return; }
    const key = req.headers['sec-websocket-key'];
    const accept = require('crypto').createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
    socket.write('HTTP/1.1 101 Switching Protocols\\r\\nUpgrade: websocket\\r\\nConnection: Upgrade\\r\\nSec-WebSocket-Accept: ' + accept + '\\r\\n\\r\\n');

    const sendWsFrame = (obj) => {
      if (socket.destroyed) return;
      const payload = Buffer.from(JSON.stringify(obj), 'utf8');
      const len = payload.length;
      let hdr;
      if (len < 126) { hdr = Buffer.from([0x81, len]); }
      else if (len < 65536) { hdr = Buffer.alloc(4); hdr[0] = 0x81; hdr[1] = 126; hdr.writeUInt16BE(len, 2); }
      else { hdr = Buffer.alloc(10); hdr[0] = 0x81; hdr[1] = 127; hdr.writeBigUInt64BE(BigInt(len), 2); }
      socket.write(Buffer.concat([hdr, payload]));
    };

    const sec = store.readJson('SECRETS.json', {});
    const apiKey = sec.GEMINI_API_KEY || (typeof getKey === 'function' ? getKey() : '');
    if (!apiKey) { sendWsFrame({ type: 'error', message: 'Missing GEMINI_API_KEY' }); socket.end(); return; }

    // שליפת רשימת מכשירי הבית החכם הפעילים להעברתם כהקשר סמנטי למודל
    let devicesSummary = 'No smart home devices connected.';
    if (sec.HA_URL && sec.HA_TOKEN) {
      try {
        let hr = await fetch(\`\${sec.HA_URL}/api/states\`, { headers: { 'Authorization': \`Bearer \${sec.HA_TOKEN}\` } });
        if (hr.status === 401 && typeof refreshHaToken === 'function') {
          const nt = await refreshHaToken(sec);
          if (nt) hr = await fetch(\`\${sec.HA_URL}/api/states\`, { headers: { 'Authorization': \`Bearer \${nt}\` } });
        }
        if (hr.ok) {
          const st = await hr.json();
          const areaMap = {};
          try {
            const tr = await fetch(\`\${sec.HA_URL}/api/template\`, { method: 'POST', headers: { 'Authorization': \`Bearer \${sec.HA_TOKEN}\`, 'Content-Type': 'application/json' }, body: JSON.stringify({ template: '{% set ns = namespace(items=[]) %}{% for aid in areas() %}{% set aname = area_name(aid) %}{% for eid in area_entities(aid) %}{% set ns.items = ns.items + [eid ~ "::" ~ aname] %}{% endfor %}{% endfor %}{{ ns.items | join("||") }}' }) });
            if (tr.ok) {
              const hm = {Kitchen:'מטבח',office:'משרד',salon:'סלון',mbr:'חדר הורים','dining-area':'פינת אוכל',corridor:'מסדרון ומדרגות','unit-a':'יחידה א','unit-b':'יחידה ב',ground:'יחידת קרקע',entrance:'כניסה','guest-toilet':'שירותי אורחים','under-stairs':'מתחת למדרגות'};
              (await tr.text()).split('||').forEach(p => { const [e, a] = p.split('::'); if (e && a) areaMap[e] = hm[a] || a; });
            }
          } catch {}
          const cleanDevs = st.filter(e => /^(light|cover|climate|switch|fan)\\./.test(e.entity_id) && !/\\b(Ping|Basic|Firmware)\\b/i.test(e.attributes?.friendly_name || '') && !/^switch\\.(schedule|scene|automation)_/i.test(e.entity_id) && e.state !== 'unavailable');
          devicesSummary = cleanDevs.map(e => \`\${e.entity_id} | name: "\${e.attributes?.friendly_name || ''}" | room: "\${areaMap[e.entity_id] || ''}" | state: \${e.state}\`).join('\\n');
        }
      } catch {}
    }

    const googleWsUrl = \`wss://https://googleapis.com\${apiKey}\`;
    const gWs = new WebSocket(googleWsUrl);

    gWs.onopen = () => {
      gWs.send(JSON.stringify({
        setup: {
          model: 'models/gemini-2.5-flash-native-audio-preview-09-2025',
          generationConfig: {
            responseModalities: ['AUDIO'],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Aoede' } } }
          },
          systemInstruction: {
            parts: [{ text: 'You are AI Life OS, a natural, friendly, concise voice assistant for Rani. Speak naturally in the language the user speaks (Hebrew, English, or any language). You have direct control over Home Assistant via the ha_control tool. Never read technical entity IDs or punctuation aloud—speak like a human. If a room has multiple lights and the user was ambiguous, briefly ask which one (e.g., "Spot or main light?").\\nAvailable Smart Home Devices:\\n' + devicesSummary }]
          },
          tools: [{
            functionDeclarations: [{
              name: 'ha_control',
              description: 'Control a Home Assistant smart home device (turn on/off lights, switches, climate, or open/close covers/shutters).',
              parameters: {
                type: 'OBJECT',
                properties: {
                  entity_id: { type: 'STRING', description: 'Exact entity_id from the devices list, e.g. switch.stairs_2' },
                  service: { type: 'STRING', description: 'turn_on, turn_off, toggle, open_cover, or close_cover' }
                },
                required: ['entity_id', 'service']
              }
            }]
          }]
        }
      }));
      sendWsFrame({ type: 'ready' });
    };

    gWs.onmessage = async (ev) => {
      try {
        const raw = typeof ev.data === 'string' ? ev.data : Buffer.from(await ev.data.arrayBuffer()).toString('utf8');
        const msg = JSON.parse(raw);

        // טיפול בקריאת כלי בזמן אמת (Function Calling) מול Home Assistant
        if (msg.toolCall && Array.isArray(msg.toolCall.functionCalls)) {
          const responses = [];
          const curSec = store.readJson('SECRETS.json', {});
          for (const fc of msg.toolCall.functionCalls) {
            if (fc.name === 'ha_control' && fc.args) {
              const { entity_id, service } = fc.args;
              const domain = String(entity_id).split('.')[0];
              let ok = false;
              try {
                const r = await fetch(\`\${curSec.HA_URL}/api/services/\${domain}/\${service}\`, {
                  method: 'POST',
                  headers: { 'Authorization': \`Bearer \${curSec.HA_TOKEN}\`, 'Content-Type': 'application/json' },
                  body: JSON.stringify({ entity_id })
                });
                ok = r.ok;
                sendWsFrame({ type: 'tool_exec', entity_id, service, ok });
              } catch {}
              responses.push({ id: fc.id, name: fc.name, response: { result: ok ? 'success' : 'failed' } });
            }
          }
          if (responses.length > 0 && gWs.readyState === 1) {
            gWs.send(JSON.stringify({ toolResponse: { functionResponses: responses } }));
          }
        }

        // העברת נתחי אודיו והתפרצות דיבור (interrupted) חזרה לדפדפן
        if (msg.serverContent) {
          if (msg.serverContent.interrupted) sendWsFrame({ type: 'interrupted' });
          const parts = msg.serverContent.modelTurn?.parts || [];
          for (const p of parts) {
            if (p.inlineData && p.inlineData.data) {
              sendWsFrame({ type: 'audio', data: p.inlineData.data });
            }
          }
        }
      } catch {}
    };

    gWs.onclose = () => { sendWsFrame({ type: 'closed' }); socket.end(); };
    gWs.onerror = () => { sendWsFrame({ type: 'error', message: 'Gemini Live connection error' }); };

    // פענוח פריימים נכנסים מהדפדפן (אודיו PCM מהמיקרופון)
    let buf = Buffer.alloc(0);
    socket.on('data', (chunk) => {
      buf = Buffer.concat([buf, chunk]);
      while (buf.length >= 2) {
        const op = buf[0] & 0x0f;
        const masked = (buf[1] & 0x80) !== 0;
        let len = buf[1] & 0x7f, off = 2;
        if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
        else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
        const maskLen = masked ? 4 : 0;
        if (buf.length < off + maskLen + len) return;
        let payload = buf.subarray(off + maskLen, off + maskLen + len);
        if (masked) {
          const mask = buf.subarray(off, off + 4);
          const unmasked = Buffer.alloc(len);
          for (let i = 0; i < len; i++) unmasked[i] = payload[i] ^ mask[i % 4];
          payload = unmasked;
        }
        buf = buf.subarray(off + maskLen + len);
        if (op === 0x8) { gWs.close(); socket.end(); return; }
        if (op === 0x1 && gWs.readyState === 1) {
          try {
            const clientMsg = JSON.parse(payload.toString('utf8'));
            if (clientMsg.audio) {
              gWs.send(JSON.stringify({ realtimeInput: { mediaChunks: [{ mimeType: 'audio/pcm;rate=16000', data: clientMsg.audio }] } }));
            }
          } catch {}
        }
      }
    });
    socket.on('close', () => { try { gWs.close(); } catch {} });
  } catch (e) { try { socket.destroy(); } catch {} }
});
`;
  srv = srv.replace('server.listen(', wsUpgradeCode + '\nserver.listen(');
  fs.writeFileSync(srvPath, srv, 'utf8');
  console.log('[OK] Installed Gemini Multimodal Live WebSocket Proxy + Home Assistant Tool Calling in server.js');
}