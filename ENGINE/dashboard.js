function toggleDevMode(btn) {
  const active = btn.dataset.active === '1' ? '0' : '1';
  btn.dataset.active = active;
  btn.innerText = active === '1' ? '🛠️ מצב פיתוח: פעיל' : '🛠️ מצב פיתוח: כבוי';
  btn.style.background = active === '1' ? '#065f46' : '#1e293b';
  btn.style.borderColor = active === '1' ? '#10b981' : '#475569';
  btn.style.color = active === '1' ? '#ecfdf5' : '#94a3b8';
}
function isFuHiddenValue(val) {
  if (val === null || val === undefined) return true;
  const v = String(val).trim().toLowerCase();
  return v === 'hide' || v === 'off' || v === 'no' || v === 'without' || v === 'none' || v.includes('ללא') || v.includes('הסתר');
}

function ensureFollowUps(t){if(!t)return t;let x=String(t).trim(),m=x.match(/\n\n((?:\u05d0\u05dd \u05ea\u05e8\u05e6\u05d4|\u05ea\u05e8\u05e6\u05d4 \u05e9|\u05d4\u05d0\u05dd \u05ea\u05e8\u05e6\u05d4|\u05d0\u05e9\u05de\u05d7 \u05dc\u05e2\u05d6\u05d5\u05e8|\u05d0\u05d9\u05d6\u05d4 \u05db\u05d9\u05d5\u05d5\u05df)[\s\S]+)$/);if(!m)return x;let b=x.slice(0,m.index).trim(),ls=m[1].split(/\n+/).map(l=>l.replace(/^[\s*\-\u2022\d.)]+/,'').trim()).filter(l=>l.length>6&&!/^(?:\u05d0\u05dd \u05ea\u05e8\u05e6\u05d4|\u05ea\u05e8\u05e6\u05d4|\u05d4\u05d0\u05dd \u05ea\u05e8\u05e6\u05d4|\u05d0\u05d9\u05d6\u05d4).*[?:]$/.test(l));return ls.length?b+'\n\n### \uD83D\uDCA1 \u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da\n'+ls.slice(0,4).map(s=>'* [\uD83D\uDC49 '+s+'](followup://'+encodeURIComponent(s)+')').join('\n'):x;}
const apiPost=(u,b)=>fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
function splitFollowUps(t){
  let s=String(t||'').replace(/\r\n/g,'\n').trim(),src='';
  let si=s.search(/\n*###\s*(?:\uD83D\uDD17\s*)?\u05de\u05e7\u05d5\u05e8\u05d5\u05ea \u05de\u05d9\u05d3\u05e2/);
  if(si>=0){src='\n\n'+s.slice(si).trim();s=s.slice(0,si).trim();}
  let i=s.search(/\n*###?\s*(?:\uD83D\uDCA1\s*)?(?:\u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da|\u05e9\u05d0\u05dc\u05d5\u05ea \u05d4\u05de\u05e9\u05da)/);
  if(i>=0)return {mainText:(s.slice(0,i).trim()+src).trim(),sugText:s.slice(i).trim()};
  let m=s.match(/\n+((?:[\u2022*\-]\s+[^\n]+\s*){2,5})$/);
  if(m&&s.slice(0,m.index).trim().length>8)return {mainText:(s.slice(0,m.index).trim()+src).trim(),sugText:m[1].trim()};
  return {mainText:(s+src).trim(),sugText:''};
}
function setFollowUpPref(){localStorage.setItem('lifeos_followup_mode',document.getElementById('followUpMode')?.value||'hide');refreshChatModes();}
function revealLastSuggestions(b){let x=b.parentElement.querySelector('.sug-box');if(x){x.style.display='block';b.remove();}}
function extractDirectSummary(text, userQ = '') {
  const clean = (text || '').split('\n').filter(l => l.trim() && !l.startsWith('|') && !l.startsWith('###') && !l.startsWith('• [') && !/^(אם תרצה|תרצה שאציג)/.test(l)).join(' ').replace(/\s+/g, ' ').trim();
  const sents = clean.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s && !/לקבלת מידע עדכני|למידע העדכני ביותר|ניתן לעיין באתר|ניתן לפנות לאתר|אין באפשרותי/.test(s));
  const isMultiQ = (userQ.match(/[,?]|(\s+ו(כמה|מה|מי|איך|מתי|איפה)\b)/g) || []).length >= 1;
  const count = isMultiQ && sents.length > 1 ? 2 : 1;
  const core = sents.slice(0, count).join(' ').replace(/^(כעת|נכון לעכשיו|היום)\s+/g, '');
  const alertSent = sents.slice(count).find(s => /אזהר|התרא|סכנ|חירום|חשש/.test(s));
  return alertSent ? (core + ' ' + alertSent.replace(/^בנוסף,\s*/g, '')) : core;
}
const MODE_LABELS = { normal: '📄 רגיל', short: '🎯 תמצית', detail: '📚 פירוט', tldr_full: '⚡ תמצית + פירוט' };
function syncModeUI() {
  const sel = document.getElementById('respMode');
  const btn = document.querySelector('button[onclick*="setDefaultRespMode"]');
  if (!sel) return;
  const def = localStorage.getItem('lifeos_resp_mode') || 'tldr_full'; if (!sel.dataset.initDone) { sel.value = def; sel.dataset.initDone = '1'; }
  [...sel.options].forEach(opt => {
    const base = MODE_LABELS[opt.value] || opt.text;
    opt.text = opt.value === def ? (base + ' (ברירת מחדל)') : base;
  });
  if (btn) {
    const curName = (MODE_LABELS[sel.value] || '').replace(/^[^\s]+\s/, '');
    if (sel.value === def) {
      btn.innerText = '✅ ברירת המחדל הפעילה';
      btn.style.borderColor = '#10b981'; btn.style.color = '#34d399';
    } else {
      btn.innerText = '📌 קבע "' + curName + '" כברירת מחדל';
      btn.style.borderColor = '#3b82f6'; btn.style.color = '#93c5fd';
    }
  }
}
function applyResponseMode(text, userQ = '') {
  const mode = document.getElementById('respMode')?.value || localStorage.getItem('lifeos_resp_mode') || 'tldr_full';
  if (mode === 'normal') return text;
  const sum = extractDirectSummary(text, userQ);
  const sumSec = '🎯 ' + sum;
  const detSec = '📚 ' + text;
  if (mode === 'short') return sumSec;
  if (mode === 'detail') return detSec;
  return sumSec + '\n\n' + detSec;
}
function setDefaultRespMode() {
  const val = document.getElementById('respMode')?.value || 'tldr_full';
  localStorage.setItem('lifeos_resp_mode', val); apiPost('/api/prefs/mode', { mode: val });
  const savedF = localStorage.getItem('lifeos_followup_mode'); if (savedF && document.getElementById('followUpMode')) document.getElementById('followUpMode').value = savedF; syncModeUI();
}
function renderBubbleContent(el){let raw=decodeURIComponent(el.dataset.raw||''),q=decodeURIComponent(el.dataset.q||''),body=el.querySelector('.bubble-body');if(!raw||!body)return;let fm=el.dataset.fuMode||document.getElementById('followUpMode')?.value||localStorage.getItem('lifeos_followup_mode')||'hide',{mainText,sugText}=splitFollowUps(raw);window.triggerFollowUp=x=>{let i=document.getElementById('taskInput');if(i){i.value=x;runTask();}};let base=renderRichMarkdown(applyResponseMode(mainText,q),'hide'),its=sugText.replace(/^\n*###?[^\n]+\n*/i,'').split(/\n+/).map(l=>{let m=l.match(/\[\uD83D\uDC49\s*([^\]]+)\]\(followup:\/\//);return m?m[1].trim():l.replace(/^[\s*\-\u2022\d.)]+/,'').trim();}).filter(l=>l.length>3),sh='';if(fm==='show'&&its.length){sh='<div style="margin-top:12px;padding:10px;background:#0f172a;border:1px solid #334155;border-radius:10px;"><div style="font-size:0.82rem;color:#60a5fa;font-weight:bold;margin-bottom:4px;">\uD83D\uDCA1 \u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da:</div>'+its.map(s=>'<button type="button" onclick="triggerFollowUp(this.dataset.q)" data-q="'+s.replace(/"/g,'&quot;')+'" style="display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:8px;padding:7px 12px;margin-top:6px;cursor:pointer;font-size:0.86rem;">\uD83D\uDCAC '+s+'</button>').join('')+'</div>';}body.innerHTML=base+sh;let tb=el.querySelector('button[onclick*="toggleBubble"]');if(tb)tb.innerText=(fm==='hide')?'\uD83D\uDCAC \u05db\u05dc\u05d5\u05dc \u05d4\u05e6\u05e2\u05ea \u05d4\u05de\u05e9\u05da':'\uD83D\uDEAB \u05d4\u05e1\u05ea\u05e8 \u05d4\u05e6\u05e2\u05ea \u05d4\u05de\u05e9\u05da';}
function refreshChatModes() {
  syncModeUI();
  const bubbles = [...document.querySelectorAll('.ai-bubble-raw')];
  bubbles.forEach((el, idx) => renderBubbleContent(el, idx === bubbles.length - 1));
}
let boardData = { tasks: [], currentTab: 'admin' }, dragIdx = -1;
async function toggleBoard() { const p = document.getElementById('boardPanel'); if (p.style.display === 'none') { p.style.display = 'block'; boardData.tasks = await (await fetch('/api/tasks')).json(); const doms = [...new Set(boardData.tasks.map(t => t.domain).filter(Boolean))]; document.getElementById('fDomain').innerHTML = '<option value="">כל התחומים</option>' + doms.map(d => `<option value="${d}">${d}</option>`).join(''); showBoardTab(boardData.currentTab); } else p.style.display = 'none'; }
function toggleCardSection(panelId, headerEl) { const p = document.getElementById(panelId); if (!p) return; p.style.display = p.style.display === 'none' ? 'block' : 'none'; }
function showBoardTab(tab) { boardData.currentTab = tab; document.getElementById('btnAdmin').className = tab === 'admin' ? 'btn btn-primary' : 'btn btn-secondary'; document.getElementById('btnLife').className = tab === 'life' ? 'btn btn-primary' : 'btn btn-secondary'; applyFilters(); }
async function cycleStatus(id) { boardData.tasks = await (await apiPost('/api/tasks/toggle', { id })).json(); applyFilters(); }
function applyFilters() { const tab = boardData.currentTab, q = (document.getElementById('fSearch')?.value || '').toLowerCase(), dom = document.getElementById('fDomain')?.value || '', pri = document.getElementById('fPriority')?.value || '', st = document.getElementById('fStatus')?.value || ''; const filtered = (boardData.tasks || []).filter(t => t.type === tab && (!q || t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)) && (!dom || t.domain === dom) && (!pri || t.priority === pri) && (!st || t.status === st)); document.getElementById('boardContent').innerHTML = `<table style="width:100%;border-collapse:collapse;text-align:right;"><thead><tr style="border-bottom:1px solid #334155;color:#94a3b8;"><th>מזהה</th><th>תחום</th><th>משימה</th><th>עדיפות</th><th>תאריך פתיחה</th><th>תאריך השלמה</th><th>סטטוס</th></tr></thead><tbody>` + filtered.map(t => `<tr style="border-bottom:1px solid #1e293b;"><td style="padding:6px;font-family:monospace;color:#93c5fd;">${t.id}</td><td style="padding:6px;">${t.domain}</td><td style="padding:6px;">${t.title}</td><td style="padding:6px;">${t.priority}</td><td style="padding:6px;font-size:0.82rem;color:#94a3b8;">${t.createdAt || t.date || '-'}</td><td style="padding:6px;font-size:0.82rem;color:#6ee7b7;">${t.status === 'הושלם' ? (t.completedAt || t.date || '-') : '-'}</td><td style="padding:6px;"><button onclick="cycleStatus('${t.id}')" class="btn btn-secondary" style="padding:2px 8px;font-size:0.8rem;">${t.status}</button></td></tr>`).join('') + `</tbody></table>`; }

function formatErgonomicText(txt) { return (txt || '').split('\n').map(l => l.trim()).filter(l => l.startsWith('|') || l.startsWith('#') || l.startsWith('•') || l.length > 12).join('\n').replace(/\n{3,}/g, '\n\n'); }
async function loadRuns() {
  try {
    const runs = await (await fetch('/api/runs')).json(), body = document.getElementById('runsTableBody') || document.getElementById('runsBody');
    if (body) body.innerHTML = runs.map(r => `<tr style="border-bottom:1px solid #334155;vertical-align:top;"><td style="padding:8px 6px;font-family:monospace;color:#93c5fd;white-space:nowrap;">${r.runId}</td><td style="padding:8px 6px;font-size:0.82rem;color:#94a3b8;white-space:nowrap;">${r.timestamp}</td><td style="padding:8px 6px;font-weight:bold;max-width:200px;white-space:normal;">${r.task}</td><td style="padding:8px 6px;color:#c4b5fd;white-space:nowrap;">${r.tool}</td><td style="padding:8px 6px;font-size:0.82rem;white-space:nowrap;">${r.tokens} tok | ${(r.durationMs/1000).toFixed(2)}s</td><td style="padding:8px 6px;color:#10b981;white-space:nowrap;">0.00 ₪</td><td style="padding:8px 6px;max-width:480px;line-height:1.55;white-space:pre-wrap;word-break:break-word;color:#e2e8f0;">${formatErgonomicText(r.result)}</td></tr>`).join('');
  } catch {}
}

let chatHistory = [];
function runFollowUpSuggestion(q) {
  const inp = document.getElementById('taskInput');
  if (inp) {
    inp.value = q;
    runTask();
  } else {
    console.warn('taskInput not found for follow up');
  }
}
window.runFollowUpSuggestion = runFollowUpSuggestion;
function clearChat(btn) {
  chatHistory = [];
  const box = document.getElementById('chatThread');
  if (box) box.innerHTML = '<div style="color:#64748b;text-align:center;margin:auto;font-size:0.95rem;">השיחה נוקתה. התחל נושא חדש למטה.</div>';
  if (btn) { const o = btn.innerText; btn.innerText = '✅ נוקה!'; setTimeout(() => btn.innerText = o, 1200); }
}
function appendChatBubble(role, text, meta = '') {
  const box = document.getElementById('chatThread');
  if (!box) return null;
  if (chatHistory.length === 0 && role === 'user') box.innerHTML = '';
  const isUser = role === 'user';
  const wrap = document.createElement('div');
  if (!isUser) { wrap.classList.add('ai-bubble-raw'); wrap.dataset.raw = encodeURIComponent(text); } wrap.style.cssText = `max-width:88%;align-self:flex-start;margin-right:${isUser ? '0' : '18px'};background:${isUser ? '#1e3a8a' : '#1e293b'};border:1px solid ${isUser ? '#3b82f6' : '#334155'};border-radius:14px;padding:16px 20px;line-height:1.7;word-break:break-word;color:#f8fafc;box-shadow:0 4px 12px rgba(0,0,0,0.2);`;
  wrap.innerHTML = (meta ? `<div style="font-size:0.78rem;color:#93c5fd;margin-bottom:6px;border-bottom:1px solid rgba(148,163,184,0.2);padding-bottom:4px;">${meta}</div>` : '') + `<div class="bubble-body"></div>`;
  if (role === 'ai' && typeof renderRichMarkdown === 'function') wrap.querySelector('.bubble-body').innerHTML = renderRichMarkdown(text); else wrap.querySelector('.bubble-body').innerText = text;
  box.appendChild(wrap);
  box.scrollTop = box.scrollHeight;
  return wrap;
}
async function runTask() {
  const inp = document.getElementById('taskInput');
  let prompt = inp.value.trim();
  if (!prompt) return;
  if (typeof activeFounderRole !== 'undefined' && activeFounderRole) {
    const prefix = '#' + activeFounderRole.toUpperCase() + ' ';
    if (!prompt.toUpperCase().startsWith('#' + activeFounderRole.toUpperCase())) {
      prompt = prefix + prompt;
    }
  }
  inp.value = ''; inp.focus();
  appendChatBubble('user', prompt, '👤 אתה');
  const isFollowUp = chatHistory.length > 0 && prompt.split(/\s+/).length <= 7 && /^(ו?מה|ו?מתי|ו?איפה|ו?למה|כמה|תסביר|הרחב|עוד|אותו|לגבי|ו?איך)/.test(prompt);
  const prevUser = [...chatHistory].reverse().find(m => m.role === 'user');
  const fullPrompt = (isFollowUp && prevUser) ? ('בהמשך לשאלה: ' + prevUser.text + ' — ' + prompt) : prompt;
  chatHistory.push({ role: 'user', text: prompt });
  const aiBubble = appendChatBubble('ai', '⏳ [1/3] ניתוח ומפרק משימה...', '🤖 AI');
  const stepTimer2 = setTimeout(() => {
    if (aiBubble && !aiBubble.dataset.completed) {
      aiBubble.querySelector('div').innerHTML = '🤖 AI | 🧠 [2/3] מנתב למודל AI...';
    }
  }, 450);
  try {
    const t0 = performance.now(), d = await (await apiPost('/api/run', { prompt: fullPrompt })).json();
    clearTimeout(stepTimer2);
    if (aiBubble) aiBubble.dataset.completed = '1';
    const sec = ((d.run?.durationMs || (performance.now() - t0)) / 1000).toFixed(2);
    const hasErr = d.error || (d.result && d.result.includes('שגיאה'));

    // Refresh Sidebar if AI requested
    if (d.refreshChips) refreshSidebar();
    
    // Auto-trigger wizard if requested
    if (d.triggerWizard) window.showWizard(d.triggerWizard);

    const step3Badge = hasErr ? '❌ נכשל' : (d.fallbackUsed ? '⚠️ עבר לספק גיבוי' : '✅ [3/3] הושלם');
    const baseText = formatErgonomicText(d.result || d.error || 'אין תשובה'); const rawClean = ensureFollowUps(baseText); const cleanOut = rawClean;
    document.getElementById('taskStatus').innerText = cleanOut;
    if (aiBubble) {
      aiBubble.dataset.raw = encodeURIComponent(rawClean); aiBubble.dataset.q = encodeURIComponent(prompt);
      const rawSelectVal = document.getElementById('followUpMode')?.value; const defaultFuMode = isFuHiddenValue(rawSelectVal) ? 'hide' : 'show';
      aiBubble.dataset.fuMode = defaultFuMode;
      const fuLabel = (defaultFuMode === 'hide') ? '💬 כלול הצעת המשך' : '🚫 הסתר הצעת המשך';
      const fuBtn = `<button type="button" onclick="toggleBubbleFollowUp(this)" title="לחץ להחלפת הצגת הצעות המשך בתשובה זו" style="background:rgba(59,130,246,0.18);border:1px solid rgba(96,165,250,0.45);color:#93c5fd;border-radius:6px;padding:1px 7px;font-size:0.73rem;cursor:pointer;margin-right:6px;">${fuLabel}</button>`;
      aiBubble.querySelector('div').innerHTML = '🤖 ' + (d.tool || 'AI') + ' | ⏱️ ' + sec + 's | ' + step3Badge + ' ' + fuBtn;
      renderBubbleContent(aiBubble);
    }
    chatHistory.push({ role: 'ai', text: rawClean });
    document.getElementById('chatThread').scrollTop = document.getElementById('chatThread').scrollHeight;
    loadRuns(); document.getElementById('taskInput')?.focus();
  } catch (e) {
    clearTimeout(stepTimer2);
    if (aiBubble) {
      aiBubble.dataset.completed = '1';
      aiBubble.querySelector('div').innerHTML = '🤖 AI | ❌ נכשל';
      aiBubble.querySelector('.bubble-body').innerText = '❌ שגיאה: ' + e.message;
    }
  }

function sendQuickPrompt(prompt) {
  const inp = document.getElementById('taskInput');
  if (inp) {
    inp.value = prompt;
    runTask();
  }
}
window.sendQuickPrompt = sendQuickPrompt;

}
function getToolUrl(t) { const n = (t.name || '').toLowerCase(); if (n.includes('gemini') && !n.includes('cli') && !n.includes('studio')) return 'https://' + 'gemini.' + 'google.com'; if (n.includes('studio')) return 'https://' + 'aistudio.' + 'google.com'; if (n.includes('chatgpt') || n.includes('openai')) return 'https://' + 'chatgpt.com'; if (n.includes('claude')) return 'https://' + 'claude.ai'; if (n.includes('groq')) return 'https://' + 'console.' + 'groq.com'; if (n.includes('openrouter')) return 'https://' + 'openrouter.ai'; if (n.includes('github')) return 'https://' + 'github.com'; if (n.includes('drive')) return 'https://' + 'drive.' + 'google.com'; if (n.includes('node')) return 'http://localhost:3456/'; return ''; }
async function moveProvider(index, dir) { await apiPost('/api/providers/move', { index, dir }); loadProviders(); }
async function toggleProvider(id) { await apiPost('/api/providers/toggle', { id }); loadProviders(); }
async function disconnectProvider(id, name) { if (!confirm('לנתק ולהסיר את ' + name + '?')) return; await apiPost('/api/providers/disconnect', { id }); loadProviders(); checkKey(); }
async function testProvider(id, btn) { const badge = document.getElementById('badge-' + id); if (btn) { btn.innerText = '⏳'; btn.disabled = true; } if (badge) { badge.innerText = '⏳'; badge.style.color = '#93c5fd'; } try { const d = await (await apiPost('/api/providers/test', { id })).json(); if (badge) { badge.innerText = d.ok ? `✅ ${(d.ms/1000).toFixed(1)}s` : '❌ נכשל'; badge.style.color = d.ok ? '#10b981' : '#f87171'; badge.title = d.ok ? (d.msg || 'חיבור תקין') : (d.error || 'שגיאת חיבור'); } } catch { if (badge) { badge.innerText = '❌'; badge.style.color = '#f87171'; } } if (btn) { btn.innerText = '🔍'; btn.disabled = false; } }
async function testAllProviders(btn) { if (btn) { btn.innerText = '⏳ בודק...'; btn.disabled = true; } await Promise.all([...document.querySelectorAll('.btn-test-single')].map(b => testProvider(b.dataset.id, b))); if (btn) { btn.innerText = '🔍 בדוק הכל במקביל'; btn.disabled = false; } }

function renderProviderRow(t, priIdx, totalLen, allowReorder) {
  const isOff = t.status && t.status.includes('מושבת'), url = getToolUrl(t);
  const nameHtml = url ? `<a href="${url}" target="_blank" style="color:#60a5fa;text-decoration:none;border-bottom:1px dashed #60a5fa;">${t.name} ↗</a>` : t.name;
  const dragAttrs = allowReorder ? `draggable="true" ondragstart="dragIdx=${priIdx};this.style.opacity='0.4'" ondragend="this.style.opacity='1'" ondragover="event.preventDefault()" ondrop="if(dragIdx>=0&&dragIdx!==${priIdx}){apiPost('/api/providers/reorder',{from:dragIdx,to:${priIdx}}).then(loadProviders);}"` : '';
  const moveBtns = allowReorder ? `<button onclick="moveProvider(${priIdx},'up')" ${priIdx===0?'disabled':''} title="העלה עדיפות" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:4px;padding:3px 6px;cursor:pointer;margin-left:2px;">⬆️</button><button onclick="moveProvider(${priIdx},'down')" ${priIdx===totalLen-1?'disabled':''} title="הורד עדיפות" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:4px;padding:3px 6px;cursor:pointer;margin-left:4px;">⬇️</button>` : '';
  
  const cm = t.connectionMethod || 'API';
  const cmColors = {
    'API': 'background:rgba(59,130,246,0.2);color:#93c5fd;border:1px solid #3b82f6;',
    'Local': 'background:rgba(16,185,129,0.2);color:#6ee7b7;border:1px solid #10b981;',
    'Web': 'background:rgba(168,85,247,0.2);color:#d8b4fe;border:1px solid #a855f7;',
    'OAuth': 'background:rgba(245,158,11,0.2);color:#fde68a;border:1px solid #f59e0b;',
    'System': 'background:rgba(100,116,139,0.2);color:#cbd5e1;border:1px solid #64748b;'
  };
  const cmBadge = `<span style="padding:2px 7px;border-radius:6px;font-size:0.75rem;font-weight:bold;${cmColors[cm] || cmColors['API']}">${cm}</span>`;
  const connectedAtDate = t.connectedAt ? `<span style="font-size:0.78rem;color:#94a3b8;margin-right:6px;">(${t.connectedAt})</span>` : '';

  return `<tr ${dragAttrs} style="border-bottom:1px solid #334155;cursor:${allowReorder?'grab':'default'};opacity:${isOff ? '0.55' : '1'};">` +
    `<td style="font-family:monospace;color:#93c5fd;white-space:nowrap;">${allowReorder?'⋮⋮ ':''}#${priIdx+1} <span style="color:#64748b;font-size:0.75rem;">(${t.id})</span></td>` +
    `<td style="font-weight:bold;">${nameHtml}</td>` +
    `<td style="white-space:nowrap;"><span style="background:rgba(167,139,250,0.2);color:#c4b5fd;padding:2px 7px;border-radius:6px;font-size:0.78rem;">${t.category}</span></td>` +
    `<td style="color:#cbd5e1;white-space:normal;min-width:180px;">${t.role}</td>` +
    `<td style="color:#10b981;font-weight:bold;white-space:nowrap;">${t.cost}</td>` +
    `<td style="white-space:nowrap;">${cmBadge} ${connectedAtDate}<br><span style="color:${isOff ? '#f59e0b' : '#10b981'};">${t.status}</span> <span id="badge-${t.id}" style="font-size:0.78rem;color:#94a3b8;">—</span></td>` +
    `<td style="white-space:nowrap;">${moveBtns}` +
    `<button class="btn-test-single" data-id="${t.id}" onclick="testProvider('${t.id}',this)" title="בדוק חיבור" style="background:#1e293b;color:#34d399;border:1px solid #10b981;border-radius:4px;padding:3px 7px;cursor:pointer;margin-left:4px;">🔍</button>` +
    `<button onclick="toggleProvider('${t.id}')" title="${isOff ? 'הפעל כלי' : 'השבת כלי'}" style="background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:4px;padding:3px 7px;cursor:pointer;margin-left:4px;">${isOff ? '▶️' : '⏸️'}</button>` +
    `<button onclick="disconnectProvider('${t.id}','${t.name.replace(/'/g,"")}')" title="נתק והסר כלי" style="background:rgba(239,68,68,0.15);color:#fca5a5;border:1px solid #ef4444;border-radius:4px;padding:3px 7px;cursor:pointer;">🗑️</button></td></tr>`;
}

async function loadProviders() {
  try {
    const raw = await (await fetch('/api/providers')).json();
    const byPriority = [...raw].sort((a, b) => (a.status?.includes('מושבת') ? 1 : 0) - (b.status?.includes('מושבת') ? 1 : 0) || (a.priority || 99) - (b.priority || 99));
    const priMap = new Map(byPriority.map((item, idx) => [item.id, idx]));
    const mode = document.getElementById('provViewMode')?.value || 'group', stFilter = document.getElementById('provFilterStatus')?.value || 'all', q = (document.getElementById('provSearch')?.value || '').toLowerCase();
    const filtered = byPriority.filter(t => { const isOff = t.status && t.status.includes('מושבת'); if (stFilter === 'active' && isOff) return false; if (stFilter === 'disabled' && !isOff) return false; if (q && !t.name.toLowerCase().includes(q) && !(t.role || '').toLowerCase().includes(q) && !(t.category || '').toLowerCase().includes(q)) return false; return true; });
    const tbody = document.getElementById('providersBody');
    if (mode === 'group') {
      const sectionOrder = [
        '🧠 מנועי AI פעילים (API / Local)',
        '📂 מקורות מידע אישיים וכלים מחוברים (Gmail, Drive, Custom)',
        '🌐 קיצורי דרך חיצוניים (Web) & ⚙️ תשתית מערכת פנימית'
      ];
      const groups = {};
      filtered.forEach(t => {
        let cat = t.category || '🧠 מנועי AI פעילים (API / Local)';
        if (cat.includes('AI') || cat.includes('מודל')) cat = '🧠 מנועי AI פעילים (API / Local)';
        else if (cat.includes('מקורות') || cat.includes('מידע') || cat.includes('Gmail') || cat.includes('Drive') || cat.includes('Custom')) cat = '📂 מקורות מידע אישיים וכלים מחוברים (Gmail, Drive, Custom)';
        else cat = '🌐 קיצורי דרך חיצוניים (Web) & ⚙️ תשתית מערכת פנימית';
        (groups[cat] = groups[cat] || []).push(t);
      });
      let html = '';
      sectionOrder.forEach(secName => {
        if (groups[secName] && groups[secName].length) {
          html += `<tr style="background:rgba(30,41,59,0.95);border-top:2px solid #3b82f6;"><td colspan="7" style="padding:9px 12px;font-weight:bold;color:#93c5fd;font-size:0.9rem;">${secName} (${groups[secName].length})</td></tr>` +
            groups[secName].map(t => renderProviderRow(t, priMap.get(t.id), byPriority.length, false)).join('');
        }
      });
      Object.entries(groups).forEach(([cat, items]) => {
        if (!sectionOrder.includes(cat)) {
          html += `<tr style="background:rgba(30,41,59,0.95);border-top:2px solid #3b82f6;"><td colspan="7" style="padding:9px 12px;font-weight:bold;color:#93c5fd;font-size:0.9rem;">${cat} (${items.length})</td></tr>` +
            items.map(t => renderProviderRow(t, priMap.get(t.id), byPriority.length, false)).join('');
        }
      });
      tbody.innerHTML = html;
    } else {
      const list = mode === 'name' ? [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'he')) : filtered;
      tbody.innerHTML = list.map(t => renderProviderRow(t, priMap.get(t.id), byPriority.length, mode === 'priority')).join('');
    }
  } catch {}
}




window.showWizard = async function(isNew) {
  let m = document.getElementById('toolWizardModal');
  if (!m) { m = document.createElement('div'); m.id = 'toolWizardModal'; m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;'; document.body.appendChild(m); }
  let existingProviders = [];
  try { existingProviders = await (await fetch('/api/providers')).json(); } catch {}
  const presets = [
    { id: 'groq', name: '🧠 Groq', cat: '🧠 מנועי AI פעילים (API / Local)', role: 'Fast & Free', keyName: 'GROQ_API_KEY', link: 'https://console.groq.com/keys', linkText: 'קבל מפתח ב-Groq ↗', placeholder: 'gsk_...', adapter: 'groq-api', connMethod: 'API' },
    { id: 'ollama', name: '🦙 Ollama (100% Local)', cat: '🧠 מנועי AI פעילים (API / Local)', role: '100% Local', local: true, adapter: 'ollama-local', connMethod: 'Local' },
    { id: 'openai', name: '🤖 OpenAI', cat: '🧠 מנועי AI פעילים (API / Local)', role: 'GPT-4o', keyName: 'OPENAI_API_KEY', link: 'https://platform.openai.com/api-keys', linkText: 'קבל מפתח ב-OpenAI ↗', placeholder: 'sk-...', adapter: 'openai-api', connMethod: 'API' },
    { id: 'gemini', name: '✨ Google Gemini', cat: '🧠 מנועי AI פעילים (API / Local)', role: 'Google AI Studio', keyName: 'GEMINI_API_KEY', link: 'https://aistudio.google.com/app/apikey', linkText: 'קבל מפתח ב-AI Studio ↗', placeholder: 'AIzaSy...', adapter: 'gemini-api', connMethod: 'API' },
    { id: 'drive', name: '📂 Gmail / Google Drive', cat: '📂 מקורות מידע אישיים וכלים מחוברים (Gmail, Drive, Custom)', role: 'Local Zero-Knowledge', keyName: 'DRIVE_CREDENTIALS', link: '', linkText: '', placeholder: 'OAuth Token', adapter: 'local-drive', connMethod: 'OAuth' },
    { id: 'home_assistant', name: '🏠 Home Assistant', cat: '📂 מקורות מידע אישיים וכלים מחוברים (Gmail, Drive, Custom)', role: 'Smart Home Webhook', haForm: true, adapter: 'home-assistant', connMethod: 'Local' },
    { id: 'custom_folder', name: '📂 תיקייה מקומית / דרייב', cat: '📂 מקורות מידע אישיים וכלים מחוברים (Gmail, Drive, Custom)', role: 'Local Docs Scanner', folderForm: true, adapter: 'local-drive', connMethod: 'Local' },
    { id: 'custom', name: '⚙️ כלי מותאם אישית (Custom Tool)', cat: '📂 מקורות מידע אישיים וכלים מחוברים (Gmail, Drive, Custom)', role: 'Custom Integration', customForm: true, adapter: 'custom', connMethod: 'API' }
  ];
  window.selectWizardPreset = function(id) {
    const p = presets.find(x => x.id === id); if (!p) return;
    const bodyEl = document.getElementById('wizardModalBody'); if (!bodyEl) return;
    if (p.local) {
      bodyEl.innerHTML = `<div style="background:#064e3b;border:1px solid #10b981;border-radius:10px;padding:12px;text-align:center;margin-bottom:12px;"><div style="font-weight:bold;color:#6ee7b7;margin-bottom:4px;">${p.name}</div><p style="color:#d1fae5;font-size:0.85rem;margin:0;">רץ מקומית - ללא מפתח!</p></div><form onsubmit="submitPresetForm(event, '${p.name}', '${p.cat}', '${p.role}', 'http://localhost:11434', 'OLLAMA_URL', '${p.adapter}', '${p.connMethod}')"><button type="submit" style="background:#10b981;color:#fff;width:100%;padding:11px;border-radius:8px;font-weight:bold;cursor:pointer;border:none;">🚀 התחבר ל-Ollama מקומי</button></form>`;
    } else if (p.haForm) {
      bodyEl.innerHTML = `<div style="margin-bottom:10px;color:#38bdf8;font-weight:bold;">🏠 Home Assistant (Smart Home)</div><form onsubmit="submitHaForm(event)" style="display:flex;flex-direction:column;gap:10px;"><input id="haUrlInput" type="text" required placeholder="כתובת (למשל: http://homeassistant.local:8123)" style="width:100%;padding:9px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;"><input id="haTokenInput" type="password" required placeholder="Long-Lived Access Token" style="width:100%;padding:9px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;"><button type="submit" style="background:#10b981;color:#fff;padding:10px;border-radius:8px;font-weight:bold;cursor:pointer;border:none;">💾 שמור וחבר Home Assistant</button></form>`;
    } else if (p.folderForm) {
      bodyEl.innerHTML = `<div style="margin-bottom:10px;color:#38bdf8;font-weight:bold;">📂 תיקייה מקומית / דרייב (Custom Folder)</div><form onsubmit="submitFolderForm(event)" style="display:flex;flex-direction:column;gap:10px;"><input id="folderPathInput" type="text" required placeholder="נתיב (למשל: G:/האחסון שלי או C:/Users/.../Documents)" style="width:100%;padding:9px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;"><button type="submit" style="background:#10b981;color:#fff;padding:10px;border-radius:8px;font-weight:bold;cursor:pointer;border:none;">💾 סרוק והוסף תיקייה</button></form>`;
    } else if (p.customForm) {
      bodyEl.innerHTML = `<div style="margin-bottom:10px;color:#38bdf8;font-weight:bold;">${p.name}</div><form onsubmit="submitCustomToolForm(event)" style="display:flex;flex-direction:column;gap:10px;"><input id="customToolName" type="text" required placeholder="שם הכלי (למשל: Slack)" style="width:100%;padding:9px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;"><input id="customToolKey" type="password" required placeholder="API Key / Token" style="width:100%;padding:9px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;"><button type="submit" style="background:#10b981;color:#fff;padding:10px;border-radius:8px;font-weight:bold;cursor:pointer;border:none;">💾 הוסף כלי</button></form>`;
    } else {
      bodyEl.innerHTML = `<div style="margin-bottom:10px;color:#38bdf8;font-weight:bold;">כלי: ${p.name}</div><form onsubmit="submitPresetForm(event, '${p.name}', '${p.cat}', '${p.role}', '', '${p.keyName}', '${p.adapter}', '${p.connMethod}')" style="display:flex;flex-direction:column;gap:10px;"><input id="presetKeyInput" type="password" required placeholder="${p.placeholder}" style="width:100%;padding:9px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;">${p.link ? `<a href="${p.link}" target="_blank" style="color:#38bdf8;font-size:0.83rem;text-decoration:underline;">🔗 ${p.linkText}</a>` : ''}<button type="submit" style="background:#10b981;color:#fff;padding:10px;border-radius:8px;font-weight:bold;cursor:pointer;border:none;">💾 שמור וחבר</button></form>`;
    }
  };
  window.submitPresetForm = async function(e, name, cat, role, defaultVal, keyName, adapter, connMethod) {
    e.preventDefault();
    const apiKey = document.getElementById('presetKeyInput') ? document.getElementById('presetKeyInput').value.trim() : defaultVal;
    if (!apiKey) return alert('נא להזין מפתח');
    try {
      const res = await fetch('/api/key', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ apiKey, keyName: keyName || 'CUSTOM_API_KEY', providerName: name, category: cat, role, adapter: adapter || 'api-adapter', connectionMethod: connMethod || 'API' }) });
      const d = await res.json();
      if (d.success !== false) { document.getElementById('toolWizardModal').style.display = 'none'; if (typeof loadProviders === 'function') loadProviders(); if (typeof checkKey === 'function') checkKey(); alert('✅ הכלי חובר בהצלחה!'); }
    } catch (err) { alert('שגיאה: ' + err.message); }
  };
  window.submitHaForm = async function(e) {
    e.preventDefault();
    const url = document.getElementById('haUrlInput')?.value.trim();
    const token = document.getElementById('haTokenInput')?.value.trim();
    if (!url || !token) return alert('נא למלא את כל השדות');
    try {
      const res = await fetch('/api/key', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ apiKey: token, keyName: 'HOME_ASSISTANT_TOKEN', extraSecrets: { HOME_ASSISTANT_URL: url }, providerName: 'Home Assistant', category: '📂 מקורות מידע אישיים וכלים מחוברים (Gmail, Drive, Custom)', role: 'Smart Home Webhook', adapter: 'home-assistant', connectionMethod: 'Local' }) });
      const d = await res.json();
      if (d.success !== false) { document.getElementById('toolWizardModal').style.display = 'none'; if (typeof loadProviders === 'function') loadProviders(); if (typeof checkKey === 'function') checkKey(); alert('✅ Home Assistant חובר בהצלחה!'); }
    } catch (err) { alert('שגיאה: ' + err.message); }
  };
  window.submitFolderForm = async function(e) {
    e.preventDefault();
    const folderPath = document.getElementById('folderPathInput')?.value.trim();
    if (!folderPath) return alert('נא להזין נתיב תיקייה');
    try {
      const res = await fetch('/api/key', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ apiKey: folderPath, keyName: 'LOCAL_CUSTOM_FOLDER', extraSecrets: { LOCAL_CUSTOM_FOLDER: folderPath }, providerName: 'תיקייה מקומית: ' + folderPath.split('/').pop(), category: '📂 מקורות מידע אישיים וכלים מחוברים (Gmail, Drive, Custom)', role: 'Custom Local Folder Scanner', adapter: 'local-drive', connectionMethod: 'Local' }) });
      const d = await res.json();
      if (d.success !== false) { document.getElementById('toolWizardModal').style.display = 'none'; if (typeof loadProviders === 'function') loadProviders(); if (typeof checkKey === 'function') checkKey(); alert('✅ התיקייה המקומית נוספה בהצלחה!'); }
    } catch (err) { alert('שגיאה: ' + err.message); }
  };
  window.submitCustomToolForm = async function(e) {
    e.preventDefault();
    const name = document.getElementById('customToolName')?.value.trim();
    const key = document.getElementById('customToolKey')?.value.trim();
    if (!name || !key) return alert('נא למלא את כל השדות');
    try {
      const res = await fetch('/api/key', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ apiKey: key, keyName: 'CUSTOM_' + name.toUpperCase().replace(/\s+/g, '_') + '_KEY', providerName: name, category: '📂 מקורות מידע אישיים וכלים מחוברים (Gmail, Drive, Custom)', role: 'Custom Tool Integration', adapter: 'custom', connectionMethod: 'API' }) });
      const d = await res.json();
      if (d.success !== false) { document.getElementById('toolWizardModal').style.display = 'none'; if (typeof loadProviders === 'function') loadProviders(); if (typeof checkKey === 'function') checkKey(); alert('✅ הכלי נוסף בהצלחה!'); }
    } catch (err) { alert('שגיאה: ' + err.message); }
  };
  const cardsHtml = presets.map(p => {
    const isConnected = existingProviders.some(ep => {
      const epName = (ep.name || '').toLowerCase(); const epAdp = (ep.adapter || '').toLowerCase();
      if (p.id === 'groq') return epName.includes('groq') || epAdp.includes('groq');
      if (p.id === 'ollama') return epName.includes('ollama') || epAdp.includes('ollama');
      if (p.id === 'openai') return epName.includes('openai') || epAdp.includes('openai');
      if (p.id === 'gemini') return epName.includes('gemini') || epAdp.includes('gemini');
      if (p.id === 'drive') return epName.includes('drive') || epName.includes('gmail') || epAdp.includes('drive');
      if (p.id === 'home_assistant') return epName.includes('home assistant') || epAdp.includes('home-assistant');
      if (p.id === 'custom_folder') return epName.includes('תיקייה מקומית') || epAdp.includes('local-drive');
      return false;
    });
    const badgeHtml = isConnected ? `<span style="background:#064e3b;color:#6ee7b7;padding:2px 6px;border-radius:6px;font-size:0.7rem;font-weight:bold;float:left;">✓ מחובר</span>` : '';
    return `<div onclick="window.selectWizardPreset('${p.id}')" style="background:#0f172a;border:1px solid ${isConnected ? '#10b981' : '#334155'};border-radius:8px;padding:12px;cursor:pointer;"><span style="color:#f8fafc;font-weight:bold;">${badgeHtml}${p.name}</span><div style="font-size:0.75rem;color:#94a3b8;margin-top:4px;">${p.role}</div></div>`;
  }).join('');
  m.innerHTML = `<div style="background:#1e293b;border:2px solid #3b82f6;border-radius:14px;width:92vw;max-width:560px;padding:22px;color:#f8fafc;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><h3 style="margin:0;color:#38bdf8;font-size:1.15rem;">➕ חבר כלי חדש (1-Click Wizard)</h3><button onclick="document.getElementById('toolWizardModal').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:5px 10px;cursor:pointer;">✕</button></div><div id="wizardModalBody"><p style="color:#cbd5e1;font-size:0.88rem;margin-bottom:12px;">בחר ספק או כלי לחיבור מהיר:</p><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">${cardsHtml}</div></div></div>`;
  m.style.display = 'flex';
};



async function checkKey() { try { const d = await (await fetch('/api/key')).json(); if (d.hasKey) { document.getElementById('wizard').classList.add('hidden'); document.getElementById('main').classList.remove('hidden'); setTimeout(() => document.getElementById('taskInput')?.focus(), 50); document.getElementById('connStatus').innerText = "🟢 מחובר"; } else { showWizard(false); document.getElementById('connStatus').innerText = "🔴 לא מחובר"; } } catch { document.getElementById('connStatus').innerText = "⚠️ שגיאה - לחץ על 'הגדרות חיבור'"; showWizard(false); } }
loadRuns(); document.getElementById('taskInput')?.focus(); loadProviders(); checkKey();

function setUiMode(mode) {
  localStorage.setItem('lifeos_ui_mode', mode);
  const userBtn = document.getElementById('modeUserBtn');
  const adminBtn = document.getElementById('modeAdminBtn');
  if (mode === 'admin') {
    document.body.classList.remove('mode-user');
    document.body.classList.add('mode-admin');
    if (adminBtn) { adminBtn.style.background = '#3b82f6'; adminBtn.style.color = '#fff'; adminBtn.style.borderColor = '#3b82f6'; }
    if (userBtn) { userBtn.style.background = '#334155'; userBtn.style.color = '#94a3b8'; userBtn.style.borderColor = '#475569'; }
  } else {
    document.body.classList.remove('mode-admin');
    document.body.classList.add('mode-user');
    if (userBtn) { userBtn.style.background = '#3b82f6'; userBtn.style.color = '#fff'; userBtn.style.borderColor = '#3b82f6'; }
    if (adminBtn) { adminBtn.style.background = '#334155'; adminBtn.style.color = '#94a3b8'; adminBtn.style.borderColor = '#475569'; }
  }
}
window.setUiMode = setUiMode;

async function showMyTools() {
  let m = document.getElementById('toolWizardModal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'toolWizardModal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
    document.body.appendChild(m);
  }
  try {
    const providers = await (await fetch('/api/providers')).json();
    const activeTools = (providers || []).filter(p => {
      const isAct = p.status && (p.status.includes('מחובר') || p.status.includes('active') || p.status.includes('🟢'));
      const isStorageOrAI = p.category === 'AI Providers' || p.category === 'Personal Storage' || p.name.toLowerCase().includes('gmail') || p.name.toLowerCase().includes('drive') || p.name.toLowerCase().includes('gemini') || p.name.toLowerCase().includes('groq') || p.name.toLowerCase().includes('openai');
      return isAct || isStorageOrAI;
    });
    const html = activeTools.map(t => `<div style="background:#0f172a;border:1px solid #10b981;border-radius:8px;padding:12px;margin-bottom:8px;"><div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:#f8fafc;font-weight:bold;">${t.name}</span><span style="font-size:0.75rem;background:#10b981;color:#fff;padding:2px 6px;border-radius:4px;">${t.status || 'פעיל'}</span></div><div style="font-size:0.8rem;color:#94a3b8;margin-top:4px;">${t.role || t.category}</div></div>`).join('');
    m.innerHTML = `<div style="background:#1e293b;border:2px solid #10b981;border-radius:14px;width:92vw;max-width:500px;padding:22px;color:#f8fafc;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><h3 style="margin:0;color:#34d399;font-size:1.15rem;">🛠️ הכלים שלי (ספקים ואחסון פעילים)</h3><button onclick="document.getElementById('toolWizardModal').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:5px 10px;cursor:pointer;">✕</button></div><div style="max-height:320px;overflow-y:auto;">${html || '<div style="color:#94a3b8;text-align:center;padding:20px;">אין כלים פעילים עדיין.</div>'}</div></div>`;
    m.style.display = 'flex';
  } catch(e) {
    console.error(e);
  }
}
window.showMyTools = showMyTools;

let activeFounderRole = null; // null, 'pm', 'arch', 'qa', 'dev'
function setFounderRole(role) {
  if (activeFounderRole === role) {
    activeFounderRole = null;
  } else {
    activeFounderRole = role;
  }
  const buttons = {
    pm: document.getElementById('rolePmBtn'),
    arch: document.getElementById('roleArchBtn'),
    qa: document.getElementById('roleQaBtn'),
    dev: document.getElementById('roleDevBtn')
  };
  const colors = {
    pm: { border: '#3b82f6', text: '#93c5fd', activeBg: '#3b82f6', activeText: '#fff' },
    arch: { border: '#8b5cf6', text: '#c4b5fd', activeBg: '#8b5cf6', activeText: '#fff' },
    qa: { border: '#10b981', text: '#6ee7b7', activeBg: '#10b981', activeText: '#fff' },
    dev: { border: '#f59e0b', text: '#fcd34d', activeBg: '#f59e0b', activeText: '#fff' }
  };

  for (const [k, btn] of Object.entries(buttons)) {
    if (!btn) continue;
    const cfg = colors[k];
    if (activeFounderRole === k) {
      btn.style.background = cfg.activeBg;
      btn.style.color = cfg.activeText;
      btn.style.borderColor = cfg.activeBg;
    } else {
      btn.style.background = 'transparent';
      btn.style.color = cfg.text;
      btn.style.borderColor = cfg.border;
    }
  }
}
window.setFounderRole = setFounderRole;
window.togglePmMode = function(btn) { setFounderRole(activeFounderRole === 'pm' ? null : 'pm'); };

setUiMode(localStorage.getItem('lifeos_ui_mode') || 'user');


function renderRichMarkdown(text) {
  if (!text) return '';
  const domVal = (typeof document !== 'undefined' && document.getElementById('followUpMode')) ? document.getElementById('followUpMode').value : 'hide';
  const rawMode = String(domVal).trim().toLowerCase();
  const hideFu = (!rawMode || rawMode === 'hide' || rawMode === 'off' || rawMode === 'no' || rawMode === 'without' || rawMode === 'none' || rawMode.indexOf('\u05dc\u05dc\u05d0') !== -1 || rawMode.indexOf('\u05d4\u05e1\u05ea\u05e8') !== -1);
  let s = String(text).replace(/\r\n/g, '\n');
  if (hideFu) {
    s = s.replace(new RegExp('<FollowUp>[\\s\\S]*?<' + '</FollowUp>', 'gi'), '');
    s = s.split('\n').filter(l => !/^\s*(?:###?\s*)?(?:\u05d4\u05e6\u05e2\u05d5\u05ea|\u05e9\u05d0\u05dc\u05d5\u05ea|\u05d0\u05e4\u05e9\u05e8\u05d5\u05d9\u05d5\u05ea|\u05d0\u05dd \u05ea\u05e8\u05e6\u05d4|\u05ea\u05e8\u05e6\u05d4|\u05d0\u05e9\u05de\u05d7|\u05e2\u05d3\u05db\u05df|\u05db\u05ea\u05d5\u05d1)/.test(l)).join('\n');
  }
  const links = [];
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
    const idx = links.length;
    links.push('<a href="' + url + '" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;text-decoration:underline;">' + label + '<' + '/a>');

async function refreshSidebar() {
    const rail = document.querySelector('.rail-system');
    if (!rail) return;
    
    // Clear dynamic chips, keep title
    const title = rail.querySelector('h4');
    rail.innerHTML = '';
    rail.appendChild(title);
    
    try {
        const chips = await (await fetch('/api/chips')).json();
        (chips || []).forEach(chip => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-secondary';
            btn.style.cssText = 'padding:6px 10px; font-size:0.8rem; text-align:right; border-color:#334155;';
            btn.innerText = chip.label;
            btn.onclick = () => sendQuickPrompt(chip.prompt);
            rail.appendChild(btn);
        });
    } catch(e) {
        // Fallback: Add 5 default system chips even if empty
        const defaults = [
            { label: '⚙️ מצב מערכת', prompt: 'מה מצב המערכת?' },
            { label: '🔍 סרוק קבצים', prompt: 'סרוק תיקיות אחרונות' },
            { label: '📊 דוח עלויות', prompt: 'הצג דוח עלויות' },
            { label: '🔧 בדוק כלים', prompt: 'בדוק תקינות כלים' },
            { label: '🚀 רענון זיכרון', prompt: 'רענן זיכרון נושאים' }
        ];
        defaults.forEach(d => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-secondary';
            btn.style.cssText = 'padding:6px 10px; font-size:0.8rem; text-align:right; border-color:#334155;';
            btn.innerText = d.label;
            btn.onclick = () => sendQuickPrompt(d.prompt);
            rail.appendChild(btn);
        });
    }
}
document.addEventListener('DOMContentLoaded', refreshSidebar);

// Populate Sidebar Chips
async function refreshSidebar() {
  const sysChips = [
    '📂 קובץ אחרון בדרייב',
    '📝 סכם קובץ אחרון',
    '🌤️ תחזית מזג אוויר',
    '📋 מה המשימות הפתוחות?',
    '🏠 הדלק אור בסלון'
  ];
  const sysRail = document.querySelector('.rail-system');
  if(sysRail) sysRail.innerHTML = '<h4 style="font-size: 0.8rem; color: var(--muted); margin-bottom: 5px;">מערכת</h4>' +
    sysChips.map(c => `<button onclick="sendQuickPrompt('${c}')" class="btn btn-secondary" style="padding:4px 8px; font-size:0.8rem; text-align:right;">${c}</button>`).join('');

  const userChipsRes = await fetch('/api/chips');
  const userChips = await userChipsRes.json();
  const userRail = document.querySelector('.rail-user');
  if(userRail) userRail.innerHTML = `<div style="display: flex; justify-content: space-between; align-items: center;">
                        <h4 style="font-size: 0.8rem; color: var(--muted);">אישי</h4>
                        <button onclick="addCustomChip()" style="background: none; border: 1px solid var(--border); color: var(--text); border-radius: 50%; width: 20px; height: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center;">+</button>
                    </div>` + userChips.map(c => `<div style="display:flex; justify-content:space-between; align-items:center; padding:4px 8px; background:var(--card); border:1px solid var(--border); border-radius:6px; font-size:0.8rem; margin-top:4px;">
    <span onclick="sendQuickPrompt('${c.text}')" style="cursor:pointer; flex:1;">${c.text}</span>
    <button onclick="deleteChip('${c.id}')" style="background:none; border:none; cursor:pointer; color:#ef4444; margin-right:5px;">×</button>
    </div>`).join('');
}
window.refreshSidebar = refreshSidebar;
window.deleteChip = async (id) => { await fetch('/api/chips/'+id, {method: 'DELETE'}); refreshSidebar(); };
window.addCustomChip = async () => { const text = prompt('מה הפרומפט המהיר?'); if(text) { await fetch('/api/chips', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({text})}); refreshSidebar(); } };
refreshSidebar();

    return '@@LINK_' + idx + '@@';
  });
  let h = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  h = h.replace(/((?:^[ \t]*\|.+\|[ \t]*\n?)+)/gm, (tb) => {

// --- Sidebar Rail Logic ---
async function refreshSidebar() {
  const sysRail = document.querySelector('.rail-system');
  const userRail = document.querySelector('.rail-user');
  if (!sysRail || !userRail) return;
  
  // Standard chips
  const defaults = [
    { label: "Check System", prompt: "מה מצב המערכת כרגע?" },
    { label: "Summarize", prompt: "סכם את השיחה האחרונה ב-3 נקודות." },
    { label: "New Task", prompt: "פתח משימה חדשה למערכת." },
    { label: "Clean Cache", prompt: "נקה קבצים זמניים ורענן זיכרון." },
    { label: "Check Logs", prompt: "הצג יומן הרצות אחרון." }
  ];
  
  sysRail.innerHTML = '<h4 style="font-size: 0.8rem; color: var(--muted); margin-bottom: 5px;">מערכת</h4>' + 
    defaults.map(c => `<button onclick="sendQuickPrompt('${c.prompt}')" style="background:var(--bg); border:1px solid var(--border); color:var(--text); padding:6px 10px; border-radius:6px; cursor:pointer; text-align:right; font-size:0.85rem;">${c.label}</button>`).join('');

  const userChips = await (await fetch('/api/chips')).json();
  const userNodes = userChips.map(c => `
    <div style="display:flex; gap:4px; align-items:center; background:var(--bg); border:1px solid var(--border); padding:4px 8px; border-radius:6px;">
        <button onclick="sendQuickPrompt('${c.prompt}')" style="background:none; border:none; color:var(--text); flex:1; cursor:pointer; text-align:right; font-size:0.85rem;">${c.label}</button>
        <button onclick="removeChip('${c.label}')" style="background:none; border:none; color:#ef4444; cursor:pointer; font-weight:bold;">×</button>
    </div>
  `).join('');
  
  const userList = userRail.querySelector('.user-list') || document.createElement('div');
  userList.className = 'user-list';
  userList.style.cssText = 'display:flex; flex-direction:column; gap:8px; margin-top:8px;';
  userList.innerHTML = userNodes;
  if (!userRail.contains(userList)) userRail.appendChild(userList);
}

async function removeChip(label) {
  await apiPost('/api/chips', { action: 'remove', label });
  refreshSidebar();
}

async function addCustomChip() {
  const label = prompt("שם הקיצור:");
  const promptTxt = prompt("הפקודה ל-AI:");
  if (label && promptTxt) {
    await apiPost('/api/chips', { action: 'add', label, prompt: promptTxt });
    refreshSidebar();
  }
}
window.addCustomChip = addCustomChip;
window.removeChip = removeChip;
// Initial load
refreshSidebar();

    const rows = tb.trim().split('\n').map(l => l.trim()).filter(r => r && !/^\|[\s\-:\|]+\|$/.test(r));
    if (rows.length < 2) return tb;
    return '<table style="width:100%;border-collapse:collapse;margin:10px 0;">' + rows.map((row, ri) => '<tr>' + row.replace(/^\||\|$/g, '').split('|').map(c => '<' + (ri === 0 ? 'th' : 'td') + ' style="padding:8px;text-align:right;">' + c.trim() + '<' + '/' + (ri === 0 ? 'th' : 'td') + '>').join('') + '<' + '/tr>').join('') + '<' + '/table>';
  });
  h = h.replace(/^### (.*$)/gm, '<h3>$1<' + '/h3>').replace(/^## (.*$)/gm, '<h2>$1<' + '/h2>').replace(/\*\*(.*?)\*\*/g, '<strong>$1<' + '/strong>').replace(/^\s*[\*\-\u2022]\s+(.*)$/gm, '<li>$1<' + '/li>').replace(/\n/g, '<' + 'br>');
  links.forEach((a, i) => { h = h.replace('@@LINK_' + i + '@@', a); });
  return h;
}
window.renderRichMarkdown = renderRichMarkdown;


function toggleBubbleFollowUp(btn) {
  const bubble = btn.closest('.ai-bubble-raw');
  if (!bubble || !bubble.dataset.raw) return;
  const nextMode = (bubble.dataset.fuMode === 'hide') ? 'show' : 'hide';
  bubble.dataset.fuMode = nextMode;
  btn.innerText = (nextMode === 'hide') ? '💬 כלול הצעת המשך' : '🚫 הסתר הצעת המשך';
  const rawText = decodeURIComponent(bubble.dataset.raw);
  const qText = bubble.dataset.q ? decodeURIComponent(bubble.dataset.q) : '';
  renderBubbleContent(bubble);
}



function syncAllBubblesFollowUp() {
  const rawVal = document.getElementById('followUpMode')?.value;
  const mode = isFuHiddenValue(rawVal) ? 'hide' : 'show';
  document.querySelectorAll('.ai-bubble-raw').forEach(bubble => {
    if (!bubble.dataset.raw) return;
    bubble.dataset.fuMode = mode;
    const btn = bubble.querySelector('button[onclick*="toggleBubbleFollowUp"]');
    if (btn) btn.innerText = (mode === 'hide') ? '💬 כלול הצעת המשך' : '🚫 הסתר הצעת המשך';
    const rawText = decodeURIComponent(bubble.dataset.raw);
    renderBubbleContent(bubble);
  });
}
document.addEventListener('DOMContentLoaded', () => {
  const sel = document.getElementById('followUpMode');
  if (sel) sel.addEventListener('change', syncAllBubblesFollowUp);
});




/* DEV_PANEL_SIDE_SECTION */


async function executeSideDevTask() {
  const inp = document.getElementById('devTaskInput');
  if (!inp) return;
  const statusBox = document.getElementById('devAgentStatus');
  const btn = document.getElementById('runDevAgentBtn');
  const prompt = (inp?.value || '').trim();
  if (!prompt) return;
  if (statusBox) statusBox.innerHTML = '';

  btn.disabled = true;
  btn.innerText = '⏳ מנתח קבצים ומבצע...';
  statusBox.innerHTML = '🔍 קורא את קבצי המערכת המלאים מהדיסק ומבצע גיבוי...';

  try {
    const res = await apiPost('/api/dev-task', { prompt });
    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (parseErr) {
      throw new Error('תשובה לא תקינה מהשרת (JSON שגוי): ' + text.substring(0, 150));
    }
    if (data.ok) {
      statusBox.innerHTML = renderRichMarkdown(data.result || 'הפעולה הוצלחה בהצלחה.', 'hide');
      inp.value = '';
      if (typeof loadProviders === 'function') loadProviders();
    } else {
      statusBox.innerHTML = '<span style="color:#f87171;">❌ ' + (data.error || 'שגיאה לא ידועה במערכת') + '</span>';
    }
  } catch (e) {
    statusBox.innerHTML = '<span style="color:#f87171;">❌ שגיאה: ' + e.message + '</span>';
  } finally {
    btn.disabled = false;
    btn.innerText = '⚡ בצע משימת פיתוח';
  }
}

let devAttachments=[],devChatHistory=[];function renderDevAttachments(){const b=document.getElementById('devAttachmentsPreview');if(!b)return;if(!devAttachments.length){b.style.display='none';b.innerHTML='';return;}b.style.display='flex';b.innerHTML='';devAttachments.forEach((a,i)=>{const c=document.createElement('div');c.style.cssText='display:flex;align-items:center;gap:6px;background:#1e293b;border:1px solid #3b82f6;border-radius:6px;padding:4px 8px;font-size:0.8rem;color:#e2e8f0;';if(a.dataUrl){const m=document.createElement('img');m.src=a.dataUrl;m.style.cssText='width:24px;height:24px;object-fit:cover;border-radius:4px;';c.appendChild(m);}const s=document.createElement('span');s.textContent=(a.dataUrl?'':'📄 ')+a.name;c.appendChild(s);const d=document.createElement('button');d.textContent='✕';d.style.cssText='background:none;border:none;color:#f87171;cursor:pointer;';d.onclick=()=>{devAttachments.splice(i,1);renderDevAttachments();};c.appendChild(d);b.appendChild(c);});}function handleDevFiles(fl){for(const f of Array.from(fl||[])){const r=new FileReader();if(f.type.startsWith('image/')){r.onload=e=>{devAttachments.push({name:f.name,dataUrl:e.target.result});renderDevAttachments();};r.readAsDataURL(f);}else{r.onload=e=>{devAttachments.push({name:f.name,textContent:e.target.result});renderDevAttachments();};r.readAsText(f);}}}function handleDevPaste(e){const items=(e.clipboardData||e.originalEvent?.clipboardData)?.items||[];for(const it of items){if(it.type&&it.type.startsWith('image/')){e.preventDefault();const f=it.getAsFile();if(!f)continue;const r=new FileReader();r.onload=ev=>{devAttachments.push({name:'shot-'+Date.now()+'.png',dataUrl:ev.target.result});renderDevAttachments();};r.readAsDataURL(f);}}}function appendDevBubble(role,text,atts=[]){const feed=document.getElementById('devChatThread');if(!feed)return;if(feed.children.length===1&&feed.firstElementChild.style.textAlign==='center')feed.innerHTML='';const u=role==='user',d=document.createElement('div');d.style.cssText='align-self:'+(u?'flex-start':'flex-end')+';max-width:88%;padding:8px 12px;border-radius:10px;font-size:0.9rem;white-space:pre-wrap;'+(u?'background:#1e3a8a;color:#eff6ff;':'background:#1e293b;color:#f8fafc;border:1px solid #334155;');d.textContent=text;(atts||[]).filter(a=>a.dataUrl).forEach(a=>{const m=document.createElement('img');m.src=a.dataUrl;m.style.cssText='max-width:160px;max-height:110px;border-radius:6px;margin-top:6px;display:block;';d.appendChild(m);});feed.appendChild(d);feed.scrollTop=feed.scrollHeight;}function clearDevChat(){devChatHistory=[];devAttachments=[];renderDevAttachments();const f=document.getElementById('devChatThread');if(f)f.innerHTML='';}async function sendDevChat(){const inp=document.getElementById('devPromptInput'),btn=document.getElementById('btnDevSend'),prompt=(inp?.value||'').trim();if(!prompt&&!devAttachments.length)return;const atts=[...devAttachments];inp.value='';devAttachments=[];renderDevAttachments();appendDevBubble('user',prompt||'קובץ מצורף',atts);devChatHistory.push({role:'user',text:prompt});if(btn){btn.disabled=true;btn.innerText='⏳';}try{const res=await fetch('/api/dev-task',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt,attachments:atts,history:devChatHistory})});const data=await res.json();if(!res.ok||!data.success)throw new Error(data.error||'שגיאה');const rep='✅ '+data.summary+(data.appliedFiles?.length?'\nעודכנו: '+data.appliedFiles.join(', '):'');appendDevBubble('assistant',rep);devChatHistory.push({role:'assistant',text:rep});}catch(err){appendDevBubble('assistant','❌ '+err.message);}finally{if(btn){btn.disabled=false;btn.innerText='⚡ בצע';}}}window.handleDevFiles=handleDevFiles;window.handleDevPaste=handleDevPaste;window.clearDevChat=clearDevChat;window.sendDevChat=sendDevChat;

document.addEventListener('DOMContentLoaded',()=>{const st=document.getElementById('connStatus');if(st&&!document.getElementById('restartSystemBtn')){const b=document.createElement('button');b.id='restartSystemBtn';b.className='admin-only';b.textContent='🔄 אתחל מערכת';b.style.cssText='background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:8px;';b.onclick=()=>{b.textContent='⏳ מאתחל...';fetch('/api/restart',{method:'POST'}).catch(()=>{});setTimeout(()=>location.reload(),3500);};st.parentNode.appendChild(b);}});

document.addEventListener('DOMContentLoaded',()=>{const st=document.getElementById('connStatus');if(st&&!document.getElementById('btnToggleApLog')){const b=document.createElement('button');b.id='btnToggleApLog';b.className='admin-only';b.textContent='📜 לוג טייס';b.style.cssText='background:#1e293b;color:#cbd5e1;border:1px solid #475569;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:6px;';const box=document.createElement('pre');box.id='autopilotLogBox';box.className='admin-only';box.style.cssText='display:none;max-width:900px;margin:8px auto 0;background:#0b1120;border:1px solid #334155;border-radius:8px;padding:8px 12px;font-size:0.78rem;color:#94a3b8;text-align:left;direction:ltr;max-height:110px;overflow-y:auto;white-space:pre-wrap;';b.onclick=()=>{box.style.display=box.style.display==='none'?'block':'none';};st.parentNode.appendChild(b);st.parentNode.appendChild(box);setInterval(async()=>{try{const r=await fetch('/api/autopilot-log');const d=await r.json();if(d.log){box.textContent=d.log;const hasErr=d.log.includes('ERROR')||d.log.includes('FAILED');b.style.borderColor=hasErr?'#ef4444':'#10b981';b.style.color=hasErr?'#fca5a5':'#6ee7b7';if(hasErr)box.style.display='block';}}catch{}},4000);}});

window.lockedDevTopic = '';
async function refreshTopicFilter() {
  const sel = document.getElementById('topicLockSelect');
  if (!sel) return;
  try {
    const r = await fetch('/api/memory-topics');
    const d = await r.json();
    const cur = sel.value;
    sel.innerHTML = '<option value="">🌐 כל ההקשרים (אוטומטי)</option>' +
      (d.dev || []).map(t => `<option value="${t.topic}">📌 ${t.topic}</option>`).join('');
    if (cur) sel.value = cur;
  } catch {}
}
async function openMemoryModal() {
  let modal = document.getElementById('memTopicsModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'memTopicsModal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
    document.body.appendChild(modal);
  }
  const r = await fetch('/api/memory-topics');
  const d = await r.json();
  window.setMemTopicStatus = async (ns, index, status) => { await fetch('/api/memory-topics/status', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ ns, index, status }) }); openMemoryModal(); refreshTopicFilter(); };
  const renderTbl = (arr, ns, title) => `<h4 style="color:#93c5fd;margin:14px 0 8px;">${title} (${arr.length})</h4>` +
    (arr.length ? `<div style="overflow-x:auto;border:1px solid #334155;border-radius:8px;"><table style="width:100%;border-collapse:collapse;font-size:0.86rem;background:#0f172a;text-align:right;"><thead><tr style="background:#1e293b;color:#93c5fd;border-bottom:1px solid #334155;"><th style="padding:9px;width:22%;">נושא</th><th style="padding:9px;">תמצית והקשר</th><th style="padding:9px;width:10%;">עדכון</th><th style="padding:9px;width:9%;">סטטוס</th><th style="padding:9px;width:15%;">פעולות</th></tr></thead><tbody>` +
      arr.map((t, i) => `<tr style="border-bottom:1px solid #1e293b;opacity:${t.status==='ארכיון'?'0.6':'1'};"><td style="padding:9px;font-weight:bold;color:#f8fafc;">${t.topic}</td><td style="padding:9px;color:#cbd5e1;line-height:1.45;">${t.summary}</td><td style="padding:9px;color:#64748b;font-size:0.78rem;">${t.updatedAt||''}</td><td style="padding:9px;"><span style="font-size:0.74rem;padding:2px 8px;border-radius:99px;background:${t.status==='ארכיון'?'#334155':'#064e3b'};color:${t.status==='ארכיון'?'#cbd5e1':'#6ee7b7'};">${t.status||'פעיל'}</span></td><td style="padding:9px;white-space:nowrap;"><button onclick="setMemTopicStatus('${ns}',${i},'${t.status==='ארכיון'?'פעיל':'ארכיון'}')" style="background:#1e3a8a;color:#bfdbfe;border:none;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:0.76rem;margin-left:4px;">${t.status==='ארכיון'?'♻️ הפעל':'📦 ארכיון'}</button><button onclick="deleteMemTopic('${ns}',${i})" style="background:#7f1d1d;color:#fecaca;border:none;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:0.76rem;">מחק</button></td></tr>`).join('') +
      `</tbody></table></div>` : '<div style="color:#64748b;font-size:0.85rem;padding:8px;">אין נושאים שמורים עדיין.</div>');
  modal.innerHTML = `<div style="background:#1e293b;border:1px solid #3b82f6;border-radius:14px;width:95vw;max-width:1440px;max-height:88vh;overflow-y:auto;padding:20px;direction:rtl;">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;padding-bottom:10px;">
      <h3 style="margin:0;color:#f8fafc;">🧠 מרכז ניהול זיכרון נושאים (תצוגה טבלאית)</h3>
      <button onclick="document.getElementById('memTopicsModal').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:6px 14px;cursor:pointer;">✕ סגור</button>
    </div>
    ${renderTbl(d.dev || [], 'dev', '🛠️ נושאי סוכן פיתוח (DEV_MEMORY)')}
    ${renderTbl(d.chat || [], 'chat', '💬 נושאי שיחת AI (CHAT_MEMORY)')}
  </div>`;
  modal.style.display = 'flex';
}
async function deleteMemTopic(ns, index) {
  await fetch('/api/memory-topics/delete', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ ns, index }) });
  openMemoryModal();
  refreshTopicFilter();
}
document.addEventListener('DOMContentLoaded', () => {
  const st = document.getElementById('connStatus');
  if (st && !document.getElementById('btnMemTopics')) {
    const b = document.createElement('button');
    b.id = 'btnMemTopics';
    b.className = 'admin-only';
    b.textContent = '🧠 זיכרון נושאים';
    b.style.cssText = 'background:#1e293b;color:#c4b5fd;border:1px solid #8b5cf6;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:6px;';
    b.onclick = openMemoryModal;
    st.parentNode.appendChild(b);
  }
  const devHdr = document.querySelector('#devChatThread')?.previousElementSibling;
  if (devHdr && !document.getElementById('topicLockSelect')) {
    const sel = document.createElement('select');
    sel.id = 'topicLockSelect';
    sel.style.cssText = 'background:#0f172a;color:#93c5fd;border:1px solid #3b82f6;border-radius:6px;padding:2px 6px;font-size:0.75rem;max-width:165px;';
    sel.onchange = () => { window.lockedDevTopic = sel.value; };
    devHdr.querySelector('div')?.prepend(sel);
    refreshTopicFilter();
  }
});
window.openMemoryModal = openMemoryModal;
window.deleteMemTopic = deleteMemTopic;
document.addEventListener('DOMContentLoaded',()=>{const st=document.getElementById('connStatus');if(st&&!document.getElementById('execWarningBadge')){const b=document.createElement('button');b.id='execWarningBadge';b.style.cssText='display:none;background:#78350f;color:#fde68a;border:1px solid #f59e0b;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:6px;font-weight:bold;';let lastW='';b.onclick=()=>{if(confirm('⚠️ שגיאה חלקית בהרצה האחרונה:\n\n'+lastW.slice(0,600)+'\n\nללחוץ אישור לניקוי ההתראה?')){fetch('/api/exec-warning/clear',{method:'POST'});b.style.display='none';}};st.parentNode.appendChild(b);setInterval(async()=>{try{const r=await fetch('/api/exec-warning');const d=await r.json();if(d.warning){lastW=d.warning;b.textContent='⚠️ שגיאה חלקית בהרצה';b.style.display='inline-block';}else{b.style.display='none';}}catch{}},3000);}});

function saveDevChatState() {
  try {
    const slim = devChatHistory.slice(-30).map(m => ({ role: m.role, text: m.text }));
    localStorage.setItem('devChatHistoryV1', JSON.stringify(slim));
  } catch {}
}
function restoreDevChatState() {
  try {
    const saved = JSON.parse(localStorage.getItem('devChatHistoryV1') || '[]');
    if (Array.isArray(saved) && saved.length) {
      devChatHistory = saved;
      saved.forEach(m => appendDevBubble(m.role, m.text, []));
    }
  } catch {}
}
document.addEventListener('DOMContentLoaded', restoreDevChatState);
/* liveConnMonitor */
setInterval(async()=>{const st=document.getElementById('connStatus');if(!st)return;try{const r=await fetch('/api/autopilot-log',{cache:'no-store'});if(r.ok){st.textContent='🟢 מחובר';st.style.background='#064e3b';st.style.color='#6ee7b7';st.style.borderColor='#10b981';}else throw new Error();}catch{st.textContent='🔴 מנותק מהשרת';st.style.background='#7f1d1d';st.style.color='#fecaca';st.style.borderColor='#ef4444';}},4000);

  /* clickableSuggestionBullets */
  (function() {
    function makeBtn(el, rawTxt) {
      if (!el || el.dataset.sugBtn) return;
      el.dataset.sugBtn = '1';
      var txt = rawTxt.replace(/^[👉💬•\-\s]+/, '').trim();
      if (txt.length < 4) return;
      var btn = document.createElement('button');
      btn.textContent = '💬 ' + txt;
      btn.style.cssText = 'display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:8px;padding:7px 12px;margin:5px 0;cursor:pointer;font-size:0.86rem;transition:0.15s;';
      btn.onmouseover = function() { btn.style.background = '#1e3a8a'; };
      btn.onmouseout = function() { btn.style.background = '#1e293b'; };
      btn.onclick = function(e) {
        e.preventDefault();
        var inp = document.getElementById('taskInput');
        if (inp) { inp.value = txt; if (typeof runTask === 'function') runTask(); }
      };
      el.style.listStyle = 'none';
      el.innerHTML = '';
      el.appendChild(btn);
    }
    setInterval(function() {
      var uls = document.querySelectorAll('#chatThread .bubble-body ul');
      for (var i = 0; i < uls.length; i++) {
        var prev = uls[i].previousElementSibling;
        var prevTxt = prev ? prev.textContent : '';
        if (/אם תרצה|הצעות|המשך|אוכל לבדוק|אפשר גם/.test(prevTxt)) {
          var lis = uls[i].querySelectorAll('li');
          for (var j = 0; j < lis.length; j++) makeBtn(lis[j], lis[j].textContent);
        }
      }
    }, 500);
  })();
  /* enforceDefaultsAndButtonsV2 */
  (function() {
    var userChangedResp = false, userChangedF = false;
    function applySavedDefaults() {
      var rSel = document.getElementById('respMode');
      var fSel = document.getElementById('followUpMode');
      var defR = localStorage.getItem('lifeos_resp_mode') || 'short';
      var defF = localStorage.getItem('lifeos_followup_mode') || 'show';
      if (rSel && !userChangedResp && rSel.value !== defR) {
        rSel.value = defR;
        if (typeof syncModeUI === 'function') syncModeUI();
      }
      if (fSel && !userChangedF && fSel.value !== defF) {
        fSel.value = defF;
      }
    }
    document.addEventListener('change', function(e) {
      if (e.target && e.target.id === 'respMode') userChangedResp = true;
      if (e.target && e.target.id === 'followUpMode') {
        userChangedF = true;
        localStorage.setItem('lifeos_followup_mode', e.target.value);
      }
    });
    setTimeout(applySavedDefaults, 100);
    setTimeout(applySavedDefaults, 600);
    setTimeout(applySavedDefaults, 1500);

    setInterval(function() {
      var links = document.querySelectorAll("#chatThread a[href^='followup://']");
      for (var i = 0; i < links.length; i++) {
        var a = links[i];
        var txt = a.textContent.replace(/^👉\s*/, '').trim();
        var btn = document.createElement('button');
        btn.textContent = '💬 ' + txt;
        btn.style.cssText = 'display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:8px;padding:7px 12px;margin:5px 0;cursor:pointer;font-size:0.86rem;';
        (function(qTxt) {
          btn.onclick = function(e) {
            e.preventDefault();
            var inp = document.getElementById('taskInput');
            if (inp) { inp.value = qTxt; if (typeof runTask === 'function') runTask(); }
          };
        })(txt);
        var li = a.closest('li');
        if (li) { li.style.listStyle = 'none'; li.innerHTML = ''; li.appendChild(btn); }
        else { a.replaceWith(btn); }
      }
    }, 350);
  })();
  /* instantCompactFollowUps */
  (function() {
    var st = document.createElement('style');
    st.textContent = '#chatThread ul.sug-list { margin: 4px 0 0 0 !important; padding: 0 !important; list-style: none !important; } #chatThread ul.sug-list br { display: none !important; } #chatThread ul.sug-list li { margin: 2px 0 !important; padding: 0 !important; line-height: 1.2 !important; }';
    document.head.appendChild(st);

    function upgradeFollowUps(root) {
      if (!root || !root.querySelectorAll) return;
      var lis = root.querySelectorAll('li');
      for (var i = 0; i < lis.length; i++) {
        var li = lis[i];
        var raw = li.textContent || '';
        var m = raw.match(/\[([^\]]+)\]\(followup:\/\/[^)]+\)/);
        if (m) {
          var txt = m[1].replace(/^[👉💬•\-\s]+/, '').trim();
          var btn = document.createElement('button');
          btn.textContent = '💬 ' + txt;
          btn.style.cssText = 'display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:6px;padding:5px 10px;margin:0;cursor:pointer;font-size:0.84rem;line-height:1.25;';
          (function(qTxt) {
            btn.onclick = function(e) {
              e.preventDefault();
              var inp = document.getElementById('taskInput');
              if (inp) { inp.value = qTxt; if (typeof runTask === 'function') runTask(); }
            };
          })(txt);
          li.innerHTML = '';
          li.appendChild(btn);
          if (li.parentElement && li.parentElement.tagName === 'UL') li.parentElement.classList.add('sug-list');
        }
      }
    }

    function attachObs() {
      var thread = document.getElementById('chatThread');
      if (!thread) return setTimeout(attachObs, 200);
      upgradeFollowUps(thread);
      new MutationObserver(function(muts) {
        for (var i = 0; i < muts.length; i++) upgradeFollowUps(muts[i].target);
      }).observe(thread, { childList: true, subtree: true });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attachObs);
    else attachObs();
  })();
  /* compactSugObserver */
  (function() {
    var st = document.createElement('style');
    st.textContent = '#chatThread ul.sug-list { margin: 4px 0 0 0 !important; padding: 0 !important; list-style: none !important; } #chatThread ul.sug-list br { display: none !important; } #chatThread ul.sug-list li { margin: 2px 0 !important; padding: 0 !important; }';
    document.head.appendChild(st);
    function fixList(root) {
      if (!root || !root.querySelectorAll) return;
      var btns = root.querySelectorAll('button[data-q], a[href^="followup://"]');
      for (var i = 0; i < btns.length; i++) {
        var ul = btns[i].closest('ul');
        if (ul) ul.classList.add('sug-list');
      }
      var lis = root.querySelectorAll('li');
      for (var j = 0; j < lis.length; j++) {
        var m = (lis[j].textContent || '').match(/\[([^\]]+)\]\(followup:\/\/[^)]+\)/);
        if (m) {
          var txt = m[1].replace(/^[👉💬•\-\s]+/, '').trim();
          var b = document.createElement('button');
          b.textContent = '💬 ' + txt;
          b.setAttribute('data-q', txt);
          b.style.cssText = 'display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:6px;padding:4px 10px;margin:0;cursor:pointer;font-size:0.84rem;line-height:1.25;';
          b.onclick = function() { var inp = document.getElementById('taskInput'); if (inp) { inp.value = this.getAttribute('data-q'); if (typeof runTask === 'function') runTask(); } };
          lis[j].innerHTML = '';
          lis[j].appendChild(b);
          if (lis[j].parentElement && lis[j].parentElement.tagName === 'UL') lis[j].parentElement.classList.add('sug-list');
        }
      }
    }
    var th = document.getElementById('chatThread');
    if (th) { fixList(th); new MutationObserver(function(ms) { ms.forEach(function(m) { fixList(m.target); }); }).observe(th, { childList: true, subtree: true }); }
  })();
  /* cleanFollowUpListCss */
  (function() {
    var st = document.createElement('style');
    st.textContent = '#chatThread .bubble-body ul { list-style: none !important; padding-right: 0 !important; margin: 4px 0 !important; } #chatThread .bubble-body li { list-style: none !important; margin: 2px 0 !important; padding: 0 !important; } #chatThread .bubble-body li::marker { content: "" !important; display: none !important; }';
    document.head.appendChild(st);
  })();
  /* sugListNoBulletCss */
  (function() {
    var st = document.createElement('style');
    st.textContent = 'ul.sug-list, ul:has(button) { list-style: none !important; padding: 0 !important; margin: 4px 0 0 0 !important; } ul.sug-list li, ul:has(button) li { list-style: none !important; margin: 2px 0 !important; padding: 0 !important; } ul.sug-list br, ul:has(button) br { display: none !important; }';
    document.head.appendChild(st);
  })();
  /* liPlusBrFixCss */
  (function() {
    var st = document.createElement('style');
    st.textContent = 'li:has(button) + br, li:has(a[href^="followup://"]) + br { display: none !important; } li:has(button) { list-style: none !important; margin: 2px 0 !important; padding: 0 !important; }';
    document.head.appendChild(st);
  })();
  /* archiveAndTunnelUi */
  (function() {
    window.openArchiveModal = async function() {
      var m = document.getElementById('archModal');
      if (!m) {
        m = document.createElement('div');
        m.id = 'archModal';
        m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
        document.body.appendChild(m);
      }
      m.innerHTML = '<div style="background:#1e293b;border:1px solid #38bdf8;border-radius:14px;width:92vw;max-width:960px;max-height:85vh;overflow-y:auto;padding:20px;direction:rtl;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><h3 style="margin:0;color:#f8fafc;">🔍 ארכיון שיחות מלא (ARCHIVE)</h3><button onclick="document.getElementById(\'archModal\').style.display=\'none\'" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:5px 12px;cursor:pointer;">✕ סגור</button></div><input id="archInp" oninput="searchArchiveUi(this.value)" placeholder="הקלד מילת חיפוש מתוך שיחות עבר..." style="width:100%;padding:10px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;margin-bottom:12px;"><div id="archList">טוען...</div></div>';
      m.style.display = 'flex';
      window.searchArchiveUi('');
    };
    window.searchArchiveUi = async function(q) {
      var box = document.getElementById('archList');
      if (!box) return;
      var res = await (await fetch('/api/archive-search?q=' + encodeURIComponent(q))).json();
      box.innerHTML = res.length ? res.map(function(x) {
        return '<div style="background:#0f172a;border:1px solid #334155;border-radius:8px;padding:10px;margin-bottom:8px;"><div style="font-size:0.75rem;color:#38bdf8;">' + (x.date || '') + ' • ' + (x.model || '') + '</div><strong style="color:#f8fafc;">' + (x.task || '') + '</strong><div style="font-size:0.84rem;color:#cbd5e1;margin-top:4px;white-space:pre-wrap;">' + String(x.result || '').slice(0, 400) + '</div></div>';
      }).join('') : '<div style="color:#64748b;">אין עדיין שיחות שמורות בארכיון.</div>';
    };
    function mountTopBtns() {
      var st = document.getElementById('connStatus');
      if (st && st.parentNode && !document.getElementById('btnArchTop')) {
        var b1 = document.createElement('button');
        b1.id = 'btnArchTop';
        b1.className = 'admin-only';
        b1.textContent = '🔍 ארכיון';
        b1.style.cssText = 'background:#1e293b;color:#38bdf8;border:1px solid #0284c7;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;';
        b1.onclick = window.openArchiveModal;
        var b2 = document.createElement('button');
        b2.id = 'btnTunnelTop';
        b2.className = 'admin-only';
        b2.textContent = '🌐 גישה מרחוק';
        b2.style.cssText = 'background:#1e293b;color:#34d399;border:1px solid #059669;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;';
        b2.onclick = function() { fetch('/api/remote-tunnel', { method: 'POST' }); alert('מפעיל מנהרה מאובטחת (Cloudflare/Tailscale) בחלון נפרד...'); };
        st.parentNode.appendChild(b1);
        st.parentNode.appendChild(b2);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountTopBtns);
    else mountTopBtns();
  })();

  /* chatAttachmentsLogic */
  var chatAttachments = [];
  window.renderChatAttachments = function() {
    var b = document.getElementById('chatAttachmentsPreview');
    if (!b) return;
    if (!chatAttachments.length) { b.style.display = 'none'; b.innerHTML = ''; return; }
    b.style.display = 'flex'; b.innerHTML = '';
    chatAttachments.forEach(function(a, i) {
      var c = document.createElement('div');
      c.style.cssText = 'display:flex;align-items:center;gap:6px;background:#1e293b;border:1px solid #10b981;border-radius:6px;padding:4px 8px;font-size:0.8rem;color:#e2e8f0;';
      if (a.dataUrl) {
        var m = document.createElement('img'); m.src = a.dataUrl;
        m.style.cssText = 'width:24px;height:24px;object-fit:cover;border-radius:4px;';
        c.appendChild(m);
      }
      var s = document.createElement('span'); s.textContent = (a.dataUrl ? '' : '📄 ') + a.name; c.appendChild(s);
      var d = document.createElement('button'); d.textContent = '✕';
      d.style.cssText = 'background:none;border:none;color:#f87171;cursor:pointer;';
      d.onclick = function() { chatAttachments.splice(i, 1); window.renderChatAttachments(); };
      c.appendChild(d); b.appendChild(c);
    });
  };
  window.handleChatFiles = function(fl) {
    Array.from(fl || []).forEach(function(f) {
      var r = new FileReader();
      if (f.type.startsWith('image/')) { r.onload = function(e) { chatAttachments.push({ name: f.name, dataUrl: e.target.result }); window.renderChatAttachments(); }; r.readAsDataURL(f); }
      else { r.onload = function(e) { chatAttachments.push({ name: f.name, textContent: e.target.result }); window.renderChatAttachments(); }; r.readAsText(f); }
    });
  };
  window.handleChatPaste = function(e) {
    var cd = e.clipboardData || (e.originalEvent && e.originalEvent.clipboardData);
    if (!cd) return;
    var items = cd.items || [];
    var handled = false;
    for (var i = 0; i < items.length; i++) {
      if (items[i].type && items[i].type.indexOf('image/') === 0) {
        e.preventDefault(); handled = true;
        var f = items[i].getAsFile(); if (!f) continue;
        var r = new FileReader();
        r.onload = function(ev) { chatAttachments.push({ name: 'shot-' + Date.now() + '.png', dataUrl: ev.target.result }); window.renderChatAttachments(); };
        r.readAsDataURL(f);
      }
    }
    if (!handled && cd.files && cd.files.length) {
      for (var j = 0; j < cd.files.length; j++) {
        var file = cd.files[j];
        if (file.type && file.type.indexOf('image/') === 0) {
          e.preventDefault();
          var r2 = new FileReader();
          r2.onload = function(ev) { chatAttachments.push({ name: file.name || ('shot-' + Date.now() + '.png'), dataUrl: ev.target.result }); window.renderChatAttachments(); };
          r2.readAsDataURL(file);
        }
      }
    }
  };
  (function() {
    function bindPaste() {
      var ti = document.getElementById('taskInput');
      if (ti && !ti.dataset.pasteBound) { ti.dataset.pasteBound = '1'; ti.addEventListener('paste', window.handleChatPaste); }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindPaste);
    else bindPaste();
  })();
  window._unusedOldPaste = function(e) {
    var items = (e.clipboardData || (e.originalEvent && e.clipboardData)) ? (e.clipboardData || e.originalEvent.clipboardData).items : [];
    for (var i = 0; i < items.length; i++) {
      if (items[i].type && items[i].type.startsWith('image/')) {
        e.preventDefault();
        var f = items[i].getAsFile(); if (!f) continue;
        var r = new FileReader();
        r.onload = function(ev) { chatAttachments.push({ name: 'shot-' + Date.now() + '.png', dataUrl: ev.target.result }); window.renderChatAttachments(); };
        r.readAsDataURL(f);
      }
    }
  };
  (function() {
    var origRunTask = window.runTask;
    if (typeof origRunTask === 'function') {
      window.runTask = async function() {
        window._pendingChatAtts = chatAttachments.slice();
        chatAttachments = [];
        window.renderChatAttachments();
        return origRunTask.apply(this, arguments);
      };
    }
    var origFetch = window.fetch;
    window.fetch = function(url, opts) {
      if (String(url).includes('/api/run') && opts && opts.body && window._pendingChatAtts && window._pendingChatAtts.length) {
        try {
          var parsed = JSON.parse(opts.body);
          parsed.attachments = window._pendingChatAtts;
          window._pendingChatAtts = [];
          opts.body = JSON.stringify(parsed);
        } catch {}
      }
      return origFetch.apply(this, arguments);
    };
  })();

  /* smartFollowUpFilterV3 */
  (function() {
    window.setFollowUpPref = function() {
      var sel = document.getElementById('followUpMode');
      var val = sel ? sel.value : 'hide';
      localStorage.setItem('lifeos_followup_mode', val);
      if (typeof refreshChatModes === 'function') refreshChatModes();
      document.querySelectorAll('#chatThread [data-raw]').forEach(function(el, idx, all) {
        if (typeof renderBubbleContent === 'function') renderBubbleContent(el, idx === all.length - 1);
      });
    };
    function bindPasteV3() {
      var ti = document.getElementById('taskInput');
      if (ti && !ti.dataset.pasteV3) {
        ti.dataset.pasteV3 = '1';
        ti.addEventListener('paste', function(e) {
          var cd = e.clipboardData || (e.originalEvent && e.originalEvent.clipboardData);
          if (!cd) return;
          var list = (cd.files && cd.files.length) ? Array.from(cd.files) : Array.from(cd.items || []).map(function(it){ return it.type && it.type.indexOf('image/')===0 ? it.getAsFile() : null; }).filter(Boolean);
          for (var i = 0; i < list.length; i++) {
            if (list[i].type && list[i].type.indexOf('image/') === 0) {
              e.preventDefault();
              var fr = new FileReader();
              fr.onload = function(ev) { chatAttachments.push({ name: 'shot-' + Date.now() + '.png', dataUrl: ev.target.result }); window.renderChatAttachments(); };
              fr.readAsDataURL(list[i]);
            }
          }
        });
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindPasteV3);
    else bindPasteV3();
  })();

  /* controlledFollowUpToggleV4 */
window.toggleBubbleFollowUp=function(b){var el=b.closest('[data-raw]')||b.parentElement;if(!el)return;var nx=(el.dataset.fuMode||'hide')==='hide'?'show':'hide';el.dataset.fuMode=nx;b.textContent=nx==='show'?'\uD83D\uDEAB \u05d4\u05e1\u05ea\u05e8 \u05d4\u05e6\u05e2\u05ea \u05d4\u05de\u05e9\u05da':'\uD83D\uDCAC \u05db\u05dc\u05d5\u05dc \u05d4\u05e6\u05e2\u05ea \u05d4\u05de\u05e9\u05da';renderBubbleContent(el);};window.toggleBubbleSuggestions=window.toggleBubbleFollowUp;
/* cleanListSummaryOnly */
  (function() {
    var origEx = window.extractDirectSummary;
    if (typeof origEx === 'function') {
      window.extractDirectSummary = function(text, userQ) {
        var clean = String(text || '').trim();
        if (/(?:^|\n)\s*(?:1[\.\)]|[\*\-•])\s+/.test(clean)) {
          return clean.split(/\n+/).map(function(l) { return l.length > 180 ? l.slice(0, 175) + '...' : l; }).join('\n');
        }
        return origEx.apply(this, arguments);
      };
    }
  })();

  /* btnCopyRulesTop */
  (function() {
    function mountRulesBtn() {
      var st = document.getElementById('connStatus');
      if (st && st.parentNode && !document.getElementById('btnCopyRulesTop')) {
        var b = document.createElement('button');
        b.id = 'btnCopyRulesTop';
        b.className = 'admin-only';
        b.textContent = '📜 העתק חוקי פיתוח';
        b.title = 'העתק את מתודולוגיית הפיתוח להדבקה בשיחת צ׳אט חדשה';
        b.style.cssText = 'background:#1e293b;color:#fde047;border:1px solid #ca8a04;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;';
        b.onclick = function() {
          var promptSeed = "הנחיות עבודה מחייבות לפרויקט AI_LIFE_OS_KIT (G:\\האחסון שלי\\AI_LIFE_OS_KIT):\n1. אפס ניחושים (Fact-First Debug): לפני כל שינוי קוד, ייצא את הקוד הרלוונטי ל-ENGINE\\_TMP\\ והקפץ את התיקייה עם explorer.exe /select.\n2. שמירה על עברית: כתוב סקריפט Node.js לקובץ UTF-8 זמני ב-_TMP והרץ אותו (ללא צינור | node).\n3. ניהול משימות: רשום כל משימה ב-MY_DATA\\TASKS_DB.json (createdAt, completedAt, status).\n4. בלוק קוד אחד שלם בלבד: ספק פקודת # AI_OS_EXEC אחת קומפקטית בתוך בלוק ```powershell בודד — חל איסור מוחלט לפצל בלוק קוד לשני חלקים (אל תכניס רצף של שלושה תווי גרש הפוך בתוך הקוד).";
          navigator.clipboard.writeText(promptSeed);
          b.textContent = '✅ הועתק ללוח!';
          setTimeout(function(){ b.textContent = '📜 העתק חוקי פיתוח'; }, 2000);
        };
        st.parentNode.appendChild(b);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountRulesBtn);
    else mountRulesBtn();
  })();

// --- Sovereign Org & Vault Integration (SYS-150) ---
let orgStructureData = { orgs: [], teams: [], roles: [], assignments: [] };
let currentOrgId = '', currentTeamId = '', currentRoleId = '';

async function initOrgStructure() {
  try {
    const res = await fetch('/api/org-structure');
    orgStructureData = await res.json();
    const orgSelect = document.getElementById('orgSelect');
    if (!orgSelect) return;
    orgSelect.innerHTML = orgStructureData.orgs.map(o => `<option value="${o.id}">${o.name}</option>`).join('');
    if (orgStructureData.orgs.length > 0) { currentOrgId = orgStructureData.orgs[0].id; orgSelect.value = currentOrgId; onOrgChange(); }
  } catch (e) {}
}

function onOrgChange() {
  const orgSelect = document.getElementById('orgSelect');
  if (!orgSelect) return;
  currentOrgId = orgSelect.value;
  const teams = orgStructureData.teams.filter(t => t.orgId === currentOrgId || !t.orgId);
  const teamSelect = document.getElementById('teamSelect');
  if (teamSelect) {
    teamSelect.innerHTML = teams.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
    if (teams.length > 0) { currentTeamId = teams[0].id; teamSelect.value = currentTeamId; onTeamChange(); }
    else { currentTeamId = ''; teamSelect.innerHTML = '<option value="">ללא צוות</option>'; onTeamChange(); }
  }
}

function onTeamChange() {
  const teamSelect = document.getElementById('teamSelect');
  if (teamSelect) currentTeamId = teamSelect.value;
  const roles = orgStructureData.roles.filter(r => !currentTeamId || r.teamId === currentTeamId || !r.teamId);
  const roleSelect = document.getElementById('roleSelect');
  if (roleSelect) {
    roleSelect.innerHTML = roles.map(r => `<option value="${r.id}">${r.name} (${r.title || r.category || ''})</option>`).join('');
    if (roles.length > 0) { currentRoleId = roles[0].id; roleSelect.value = currentRoleId; } else { currentRoleId = ''; }
  }
  loadActiveRoleChat();
}

function onRoleChange() {
  const roleSelect = document.getElementById('roleSelect');
  if (roleSelect) currentRoleId = roleSelect.value;
  loadActiveRoleChat();
}

function getActiveChatStorageKey() {
  return `lifeos_chat_${currentOrgId || 'org'}_${currentRoleId || 'role'}`;
}

function loadActiveRoleChat() {
  try { chatHistory = JSON.parse(localStorage.getItem(getActiveChatStorageKey()) || '[]'); } catch { chatHistory = []; }
  renderChatThread();
}

function saveActiveRoleChat() {
  try { localStorage.setItem(getActiveChatStorageKey(), JSON.stringify(chatHistory)); } catch {}
}

function renderChatThread() {
  const box = document.getElementById('chatThread');
  if (!box) return;
  if (!chatHistory || chatHistory.length === 0) {
    const isUserMode = document.body.classList.contains('mode-user');
    const roleSelect = document.getElementById('roleSelect');
    const roleName = roleSelect && roleSelect.options[roleSelect.selectedIndex] ? roleSelect.options[roleSelect.selectedIndex].text : 'העוזר';
    const greeting = isUserMode ? "היי רני, איך אני יכול לעזור לך?" : `היי רני, ${roleName} מוכן לביצוע פעולות`;
    box.innerHTML = `<div style="color:#94a3b8;text-align:center;margin:auto;font-size:1rem;display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center;height:100%;"><div style="font-size:1.4rem;font-weight:bold;color:#f8fafc;">${greeting}</div><div style="font-size:0.9rem;color:#64748b;">שאל כל שאלה או בחר משימה מהסרגל הצדדי</div></div>`;
    return;
  }
  box.innerHTML = '';
  chatHistory.forEach(m => appendChatBubble(m.role, m.text, m.role === 'user' ? '👤 אתה' : '🤖 AI'));
}

window.clearChat = function(btn) {
  chatHistory = [];
  saveActiveRoleChat();
  renderChatThread();
  if (btn) { const o = btn.innerText; btn.innerText = '✅ נוקה!'; setTimeout(() => btn.innerText = o, 1200); }
};

async function showVaultModal() {
  let m = document.getElementById('toolWizardModal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'toolWizardModal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.92);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
    document.body.appendChild(m);
  }
  m.innerHTML = `<div style="background:#1e293b;border:2px solid #f59e0b;border-radius:14px;width:95vw;max-width:900px;max-height:85vh;padding:22px;color:#f8fafc;display:flex;flex-direction:column;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;border-bottom:1px solid #334155;padding-bottom:8px;"><h3 style="margin:0;color:#fcd34d;">🔒 הכספת והשליטה שלי</h3><button onclick="document.getElementById('toolWizardModal').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:5px 10px;cursor:pointer;">✕</button></div><div style="display:flex;gap:8px;margin-bottom:10px;"><button onclick="switchVaultTab('passports')" id="vTabPassports" class="btn btn-primary" style="padding:5px 10px;font-size:0.8rem;width:auto;">🛂 Passports</button><button onclick="switchVaultTab('engagements')" id="vTabEngagements" class="btn btn-secondary" style="padding:5px 10px;font-size:0.8rem;width:auto;">📂 Engagements</button><button onclick="switchVaultTab('contracts')" id="vTabContracts" class="btn btn-secondary" style="padding:5px 10px;font-size:0.8rem;width:auto;">⚖️ Contracts & Log</button></div><div id="vaultContentArea" style="flex:1;overflow-y:auto;padding:6px;"><div style="text-align:center;color:#94a3b8;padding:20px;">טוען נתוני כספת...</div></div></div>`;
  m.style.display = 'flex';
  loadVaultDataTab('passports');
}
window.showVaultModal = showVaultModal;

let vaultCache = null;
async function loadVaultDataTab(tab) {
  const area = document.getElementById('vaultContentArea');
  if (!area) return;
  document.getElementById('vTabPassports').className = tab === 'passports' ? 'btn btn-primary' : 'btn btn-secondary';
  document.getElementById('vTabEngagements').className = tab === 'engagements' ? 'btn btn-primary' : 'btn btn-secondary';
  document.getElementById('vTabContracts').className = tab === 'contracts' ? 'btn btn-primary' : 'btn btn-secondary';
  try {
    if (!vaultCache) vaultCache = await (await fetch('/api/vault-data')).json();
    const d = vaultCache;
    if (tab === 'passports') {
      area.innerHTML = `<h4 style="color:#60a5fa;margin-top:0;">Access Passports & 1-Click Revoke</h4>` + (d.lineage || []).map(i => `<div style="background:#0f172a;border:1px solid #334155;border-radius:8px;padding:10px;margin-bottom:8px;"><strong>${i.itemName || i.itemId}</strong><div style="font-size:0.8rem;color:#94a3b8;">חשיפה: ${(i.futureAllowedExposure||[]).join(', ')}</div><div style="margin-top:6px;">${(i.futureAllowedExposure||[]).map(e=>`<button onclick="revokeVaultAccess('${i.itemId||i.id}','${e}')" style="background:rgba(239,68,68,0.2);color:#fca5a5;border:1px solid #ef4444;border-radius:4px;padding:2px 6px;font-size:0.75rem;cursor:pointer;">🚫 בטל גישה ל-${e}</button>`).join('')}</div></div>`).join('');
    } else if (tab === 'engagements') {
      area.innerHTML = `<h4 style="color:#60a5fa;margin-top:0;">Engagement Dossiers</h4>` + (d.engagements || []).map(en => `<div style="background:#0f172a;border:1px solid #334155;border-radius:8px;padding:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;"><div><strong>${en.vendorName}</strong> (${en.type})<div style="font-size:0.8rem;color:#34d399;">סכום: ${en.amount}</div></div><button onclick="alert('בוצעה פנייה מחדש')" class="btn btn-secondary" style="padding:4px 8px;font-size:0.78rem;width:auto;">🔄 Re-Engage</button></div>`).join('');
    } else if (tab === 'contracts') {
      area.innerHTML = `<h4 style="color:#60a5fa;margin-top:0;">Legal Contracts & SHA-256 Audit Log</h4>` + (d.contracts || []).map(c=>`<div style="background:#0f172a;padding:8px;border-radius:6px;margin-bottom:6px;font-size:0.85rem;"><strong>${c.title}</strong> (${c.party}) | SHA-256: <span style="font-family:monospace;color:#93c5fd;">${c.sha256}</span></div>`).join('') + `<div style="font-weight:bold;color:#fcd34d;margin-top:10px;">🔒 SHA-256 Audit Log:</div>` + `<div style="background:#0b1120;padding:8px;font-family:monospace;font-size:0.75rem;max-height:120px;overflow-y:auto;color:#cbd5e1;">` + (d.auditLog || []).map(l=>`[${l.timestamp}] ${l.action} (${l.entity})`).join('<br>') + `</div>`;
    }
  } catch (e) { area.innerHTML = `<div style="color:#f87171;">שגיאה: ${e.message}</div>`; }
}
window.switchVaultTab = loadVaultDataTab;

async function revokeVaultAccess(itemId, entityId) {
  if (!confirm(`לבטל את גישת ${entityId} ל-${itemId}?`)) return;
  const res = await (await fetch('/api/vault/revoke', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({itemId, entityId}) })).json();
  if (res.ok) { vaultCache = null; loadVaultDataTab('passports'); alert('✅ בוטל בהצלחה'); }
}
window.revokeVaultAccess = revokeVaultAccess;

document.addEventListener('DOMContentLoaded', initOrgStructure);

