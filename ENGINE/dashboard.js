window.runTaskAutonomous = async function(id, btn) {
  const t = (typeof boardData !== "undefined" && Array.isArray(boardData.tasks)) ? boardData.tasks.find(x => x.id === id) : null;
  if (!t) return;
  const orig = btn ? btn.textContent : "";
  if (btn) { btn.disabled = true; btn.textContent = "\u23F3 מבצע..."; }
  if (window.gToast) window.gToast("\uD83E\uDD16 משגר משימה [" + id + "] למוח הפיתוח...");
  try {
    const r = await (await fetch("/api/dev-task", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ taskId: id, prompt: "בצע את המשימה [" + id + "]: " + t.title + "\nתיאור: " + (t.description || t.title) }) })).json();
    if (r.success) {
      if (window.saveTaskRoleDirect) await window.saveTaskRoleDirect(id, { ownerRole: "QA", status: "בתהליך" });
      if (window.gToast) window.gToast("\u2705 בוצע ועבר לשלב QA: " + (r.summary || id));
    } else { if (window.gToast) window.gToast("\u274C " + (r.error || "שגיאה"), true); }
  } catch (e) { if (window.gToast) window.gToast("\u274C " + e.message, true); }
  finally { if (btn) { btn.disabled = false; btn.textContent = orig; } }
};

window.openReportBugModal = async function(defaultParentId = '') {
  const title = prompt('🐛 תיאור התקלה / הבאג:');
  if (!title || !title.trim()) return;
  const parentId = prompt('🔗 מזהה משימת-אב לקישור (למשל SYS-199, או השאר ריק לבאג עצמאי):', defaultParentId || '');
  const details = prompt('📋 מאפייני התקלה / הודעת שגיאה (אופציונלי):', '');
  const list = Array.isArray(window.allTasks) ? window.allTasks : [];
  const maxNum = list.filter(x => String(x.id).startsWith('BUG-')).reduce((m, x) => Math.max(m, parseInt(x.id.split('-')[1]) || 0), 0);
  const newId = 'BUG-' + String(maxNum + 1).padStart(3, '0');
  const newBug = {
    id: newId, type: 'BUG', domain: '🐛 באג מערכ��', parentTaskId: (parentId || '').trim().toUpperCase(),
    title: title.trim(), description: (details || '').trim(), priority: 'גבוה',
    date: new Date().toISOString().split('T')[0], status: 'ממתין', ownerRole: 'DEV'
  };
  await fetch('/api/tasks/meta', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: newId, create: newBug }) });
  if (typeof refreshBoard === 'function') await refreshBoard();
};

// CORE REUSABLE COMPONENT: LifeOS Slim Row List Engine (Standardized Lean UI)
window.LifeOSSlimList = {
  renderRow: function({ id, badge, domain, title, metaRight, controlsHtml, bgTint }) {
    return '<div class="slim-row lifeos-adaptive-card" data-id="' + id + '" style="background:' + (bgTint || '#151d2e') + ';border:1px solid #334155;border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;gap:8px;direction:rtl;text-align:right;">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' + (badge || '') + (domain ? '<span style="font-size:0.74rem;color:#94a3b8;background:#0f172a;padding:2px 8px;border-radius:999px;border:1px solid #1e293b;">' + domain + '</span>' : '') + '</div>' +
        '<div style="display:flex;align-items:center;gap:6px;">' + (metaRight || '') + '</div>' +
      '</div>' +
      '<div style="font-size:0.9rem;font-weight:600;color:#f8fafc;line-height:1.45;white-space:normal;word-break:break-word;">' + (title || '') + '</div>' +
      '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-top:6px;border-top:1px solid rgba(51,65,85,0.45);">' + (controlsHtml || '') + '</div>' +
    '</div>';
  }
};







window.TASK_ROLE_WF = [
  { key: 'PM', label: '📋 PM' },
  { key: 'ARCH', label: '🏗️ ARCH' },
  { key: 'DEV', label: '💻 DEV' },
  { key: 'QA', label: '🧪 QA' },
  { key: 'SEC', label: '🛡️ SEC/PT' },
  { key: 'OPS', label: '🚀 OPS' },
  { key: 'DONE', label: '✅ הושלם' }
];
window.advanceTaskRole = function(taskId, currentRole) {
  const idx = window.TASK_ROLE_WF.findIndex(r => r.key === (currentRole || 'DEV'));
  const next = window.TASK_ROLE_WF[Math.min(window.TASK_ROLE_WF.length - 1, (idx === -1 ? 2 : idx) + 1)];
  const patch = { ownerRole: next.key };
  if (next.key === 'DONE') patch.status = 'הושלם';
  else if (next.key !== 'PM') patch.status = 'בתהליך';
  updateTaskMeta(taskId, patch);
};

window.boardFilters = {
  domains: new Set(),
  priorities: new Set(),
  statuses: new Set(['ממתין', 'בתהליך'])
};

window.renderMultiSelect = function(containerId, label, options, stateSet) {
  const host = document.getElementById(containerId);
  if (!host) return;
  const activeCount = stateSet.size;
  const btnText = activeCount ? `${label} (${activeCount} נבחרו) ▾` : `${label}: הכל ▾`;
  const isOpen = host.dataset.open === '1';

  host.innerHTML = `
    <button type="button" onclick="event.stopPropagation(); const h=document.getElementById('${containerId}'); const was=h.dataset.open==='1'; document.querySelectorAll('[id^=ms]').forEach(x=>x.dataset.open='0'); h.dataset.open=was?'0':'1'; window.renderAllMultiSelects();"
      style="padding:7px 12px; border-radius:8px; border:1px solid ${activeCount ? '#6366f1' : '#475569'}; background:${activeCount ? 'rgba(99,102,241,0.18)' : '#0f172a'}; color:#f8fafc; font-size:0.84rem; cursor:pointer; white-space:nowrap;">
      ${btnText}
    </button>
    <div onclick="event.stopPropagation()" style="display:${isOpen ? 'block' : 'none'}; position:absolute; top:110%; right:0; z-index:999; min-width:190px; background:#0b1120; border:1px solid #475569; border-radius:10px; padding:8px; box-shadow:0 10px 25px rgba(0,0,0,0.7);">
      ${options.map(opt => `
        <label style="display:flex; align-items:center; gap:8px; padding:5px 8px; border-radius:6px; cursor:pointer; font-size:0.84rem; color:#e2e8f0;" onmouseover="this.style.background='#1e293b'" onmouseout="this.style.background='transparent'">
          <input type="checkbox" ${stateSet.has(opt) ? 'checked' : ''} onchange="window.toggleMultiFilter('${containerId}', '${opt}')" style="width:15px; height:15px; cursor:pointer;">
          <span>${opt}</span>
        </label>
      `).join('')}
    </div>
  `;
};

window.toggleMultiFilter = function(containerId, val) {
  const map = { msDomain: window.boardFilters.domains, msPriority: window.boardFilters.priorities, msStatus: window.boardFilters.statuses };
  const s = map[containerId];
  if (!s) return;
  if (s.has(val)) s.delete(val); else s.add(val);
  window.renderAllMultiSelects();
  applyFilters();
};

window.renderAllMultiSelects = function() {
  const all = boardData.tasks || [];
  const doms = [...new Set(all.map(t => t.domain).filter(Boolean))];
  window.renderMultiSelect('msDomain', 'תחומים', doms, window.boardFilters.domains);
  window.renderMultiSelect('msPriority', 'תעדוף', ['קריטי', 'גבוה', 'בינוני', 'נמוך'], window.boardFilters.priorities);
  window.renderMultiSelect('msStatus', 'סטטוסים', ['ממתין', 'בתהליך', 'הושלם', 'ארכיון', 'בוטלה'], window.boardFilters.statuses);
};

window.resetBoardFilters = function() {
  window.boardFilters.domains.clear();
  window.boardFilters.priorities.clear();
  window.boardFilters.statuses = new Set(['ממתין', 'בתהליך']);
  const sInp = document.getElementById('fSearch');
  if (sInp) sInp.value = '';
  window.renderAllMultiSelects();
  applyFilters();
};

document.addEventListener('click', () => {
  let changed = false;
  document.querySelectorAll('[id^=ms]').forEach(x => { if (x.dataset.open === '1') { x.dataset.open = '0'; changed = true; } });
  if (changed && window.renderAllMultiSelects) window.renderAllMultiSelects();
});

window.sortBoardTasksChronological = function(list) {
  const roots = list.filter(t => !String(t.id || '').includes('.'));
  const subs = list.filter(t => String(t.id || '').includes('.'));
  roots.sort((a, b) => String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || '')) || (parseInt(String(b.id).replace(/\D/g,''))||0) - (parseInt(String(a.id).replace(/\D/g,''))||0));
  const out = [];
  roots.forEach(r => {
    out.push(r);
    const children = subs.filter(s => String(s.id).startsWith(String(r.id) + '.')).sort((a, b) => String(a.id).localeCompare(String(b.id), undefined, { numeric: true }));
    out.push(...children);
  });
  const orphanSubs = subs.filter(s => !out.includes(s));
  return [...out, ...orphanSubs];
};

﻿function toggleDevMode(btn) {
  const active = btn.dataset.active === '1' ? '0' : '1';
  btn.dataset.active = active;
  document.body.classList.toggle('user-mode', active !== '1');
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
  const clean = (text || '').split('\n').filter(l => l.trim() && !/^(אם תרצה|תרצה שאציג)/.test(l)).join('\n').trim();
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
let boardData = { tasks: [], currentTab: 'all' }, dragIdx = -1;
async function toggleBoard() { const p = document.getElementById('boardPanel'); if (p.style.display === 'none') { p.style.display = 'block'; boardData.tasks = await (await fetch('/api/tasks')).json(); const doms = [...new Set(boardData.tasks.map(t => t.domain).filter(Boolean))]; document.getElementById('fDomain').innerHTML = '<option value="">כל התחומים</option>' + doms.map(d => `<option value="${d}">${d}</option>`).join(''); showBoardTab(boardData.currentTab); } else p.style.display = 'none'; }
function toggleCardSection(panelId, headerEl) { const p = document.getElementById(panelId); if (!p) return; p.style.display = p.style.display === 'none' ? 'block' : 'none'; }
function showBoardTab(tab) { boardData.currentTab = tab; document.getElementById('btnAdmin').className = tab === 'admin' ? 'btn btn-primary' : 'btn btn-secondary'; document.getElementById('btnLife').className = tab === 'life' ? 'btn btn-primary' : 'btn btn-secondary'; applyFilters(); }
async function cycleStatus(id) { boardData.tasks = await (await apiPost('/api/tasks/toggle', { id })).json(); applyFilters(); }
window.updateTaskMeta = async function(id, patch) {
  const res = await fetch('/api/tasks/update-meta', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...patch })
  });
  if (res.ok) {
    boardData.tasks = await res.json();
    applyFilters();
    if (window.gToast) window.gToast('✅ משימה ' + id + ' עודכנה ונשמרה');
  }
};

window.executeTaskFromBoard = function(id) {
  const t = (boardData.tasks || []).find(x => x.id === id);
  if (!t) return;
  if (t.dependsOn) {
    const p = (boardData.tasks || []).find(x => x.id === t.dependsOn);
    if (p && p.status !== 'הושלם') {
      if (window.gToast) window.gToast('⛔ חסום: ממתין לסיום ' + t.dependsOn, true);
      return;
    }
  }
  if (window.closeGModal) window.closeGModal();
  if (window.openPatchRunnerModal) {
    window.openPatchRunnerModal(t.id);
    setTimeout(() => {
      const ta = document.querySelector('#patchModal textarea, textarea');
      if (ta && !ta.value.trim()) ta.value = '# משימה: ' + t.id + ' - ' + t.title + '\n# הנחיה: ' + (t.prompt || t.title);
    }, 250);
  }
};

window.dispatchAutopilotQueue = async function() {
  const res = await fetch('/api/autopilot/run', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
  const data = await res.json();
  if (!data.ok) {
    if (window.gToast) window.gToast(data.error || '⚠️ אין משימות מוכנות בתור', true);
    return;
  }
  if (window.gToast) window.gToast('🚀 שוגרו ' + data.count + ' משימות לטייס האוטומטי!');
  if (window.openGSection) window.openGSection('govKpiStrip', '🤖 טייס אוטונומי ומשילות');
  if (window.refreshAutopilotPanel) window.refreshAutopilotPanel();
};

function applyFilters() {
  const tab = (typeof boardData !== 'undefined' && boardData.currentTab) ? boardData.currentTab : 'admin';
  const fEl = document.getElementById('fSearch'); if (fEl && !fEl.dataset.enhanced) { fEl.dataset.enhanced = '1'; fEl.placeholder = '\uD83D\uDD0D חפש לפי שם או מספרי משימות (לדוגמה: 1757, 206, BUG-010)...'; }
  const q = (fEl?.value || '').toLowerCase();
  const domSet = window.boardFilters ? window.boardFilters.domains : new Set();
  const priSet = window.boardFilters ? window.boardFilters.priorities : new Set();
  const stSet = window.boardFilters ? window.boardFilters.statuses : new Set(['ממתין', 'בתהליך']);
  const all = (typeof boardData !== 'undefined' && Array.isArray(boardData.tasks)) ? boardData.tasks : [];
  const w = { 'קריטי': 1, 'גבוה': 2, 'גבוהה': 2, 'בינוני': 3, 'בינונית': 3, 'נמוך': 4, 'נמוכה': 4 };

  if (window.renderAllMultiSelects && !document.getElementById('msStatus')?.innerHTML) {
    window.renderAllMultiSelects();
  }

  const filtered = all.filter(t => {
    const tType = t.type || (String(t.id || '').startsWith('SYS') ? 'admin' : 'life');
    const nSt = window.normTaskStatus ? window.normTaskStatus(t.status) : (t.status || 'ממתין');
    const nPri = window.normTaskPriority ? window.normTaskPriority(t.priority) : (t.priority || 'בינוני');
    const tabOk = (tab === 'all' || tType === tab);
    const stOk = stSet.size ? stSet.has(nSt) : (nSt !== 'ארכיון');
    const qTerms = q.split(',').map(x => x.trim()).filter(Boolean);
    const qOk = !qTerms.length || qTerms.some(term => String(t.title || '').toLowerCase().includes(term) || String(t.id || '').toLowerCase().includes(term) || String(t.domain || '').toLowerCase().includes(term));
    const domOk = !domSet.size || domSet.has(t.domain);
    const priOk = !priSet.size || priSet.has(nPri) || priSet.has(t.priority);
    return tabOk && stOk && qOk && domOk && priOk;
  }).sort((a, b) => {
    const stA = window.normTaskStatus ? window.normTaskStatus(a.status) : a.status;
    const stB = window.normTaskStatus ? window.normTaskStatus(b.status) : b.status;
    const dA = stA === 'הושלם' ? 1 : 0, dB = stB === 'הושלם' ? 1 : 0;
    if (dA !== dB) return dA - dB;
    return ((w[a.priority] || 3) - (w[b.priority] || 3)) || String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || ''));
  });

  const apCount = all.filter(t => t.autopilot && (window.normTaskStatus ? window.normTaskStatus(t.status) : t.status) !== 'הושלם').length;
  const bar = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;background:#1e293b;border-radius:8px;border:1px solid #334155;">
    <span style="font-size:0.85rem;color:#cbd5e1;">🛡️ <b>הגנת אל-מחיקה פעילה</b> | מוצגות: <b>${filtered.length}</b> | מסומנות לטייס: <b>${apCount}</b></span>
    <button type="button" onclick="dispatchAutopilotQueue()" class="btn btn-primary" style="width:auto;padding:5px 14px;font-size:0.85rem;background:#6366f1;">🚀 הרץ נבחרות בטייס אוטומטי (${apCount})</button>
  </div>`;

  const sameTab = all.filter(t => (window.normTaskStatus ? window.normTaskStatus(t.status) : t.status) !== 'ארכיון');
  const box = document.getElementById('boardContent');
  if (!box) return;

  box.innerHTML = bar + '<div class="lifeos-board-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,410px),1fr));gap:10px;margin-top:10px;">' + filtered.map(t => {
      const nSt = window.normTaskStatus ? window.normTaskStatus(t.status) : (t.status || 'ממתין');
      const nPri = window.normTaskPriority ? window.normTaskPriority(t.priority) : (t.priority || 'בינוני');
      const parent = t.dependsOn ? all.find(p => p.id === t.dependsOn) : null;
      const pSt = parent ? (window.normTaskStatus ? window.normTaskStatus(parent.status) : parent.status) : '';
      const blocked = !!(parent && pSt !== 'הושלם');
      const bg = blocked ? 'rgba(245,158,11,0.07)' : (t.autopilot && nSt !== 'הושלם' ? 'rgba(99,102,241,0.08)' : '#151d2e');
      const priOpts = ['קריטי', 'גבוה', 'בינוני', 'נמוך'].map(p => '<option value="' + p + '" ' + (nPri === p ? 'selected' : '') + '>' + p + '</option>').join('');
      const stOpts = ['ממתין', 'בתהליך', 'הושלם', 'ארכיון', 'בוטלה'].map(s => '<option value="' + s + '" ' + (nSt === s ? 'selected' : '') + '>' + s + '</option>').join('');
      const cur = nSt === 'הושלם' ? 'DONE' : (t.ownerRole || 'DEV');
      const stages = window.TASK_ROLE_WF || [];
      const cIdx = stages.findIndex(s => s.key === cur);
      const prevSt = cIdx > 0 ? stages[cIdx - 1] : null;
      const nextSt = (cIdx >= 0 && cIdx < stages.length - 1) ? stages[cIdx + 1] : null;
      const ownerOpts = stages.map(s => '<option value="' + s.key + '" ' + (cur === s.key ? 'selected' : '') + '>' + s.label + '</option>').join('');
      const pills = stages.slice(0, 6).map((s, i) => {
        const active = i === cIdx;
        const done = i < cIdx || cur === 'DONE';
        const col = active ? '#38bdf8' : (done ? '#10b981' : '#334155');
        return '<span style="font-size:0.65rem;padding:1px 4px;border-radius:4px;border:1px solid ' + col + ';color:' + col + ';font-weight:' + (active ? '700' : '400') + ';">' + s.key + '</span>';
      }).join('<span style="color:#334155;font-size:0.6rem;">➔</span>');

      const badge = '<input type="checkbox" ' + (t.autopilot ? 'checked ' : '') + 'onchange="updateTaskMeta(\'' + t.id + '\',{autopilot:this.checked})" style="width:15px;height:15px;cursor:pointer;flex-shrink:0;">' +
                    '<span style="font-family:monospace;font-size:0.78rem;color:#93c5fd;white-space:nowrap;">' + t.id + '</span>';
      const openChildBugs = all.filter(b => b.type === 'BUG' && b.parentTaskId === t.id && b.status !== 'הושלם');
      const bugBadge = t.type === 'BUG'
        ? '<span style="background:#7f1d1d;color:#fca5a5;padding:1px 7px;border-radius:999px;font-size:0.7rem;white-space:nowrap;">🐛 ' + (t.parentTaskId ? 'אב: ' + t.parentTaskId : 'עצמאי') + '</span>'
        : (openChildBugs.length ? '<span style="background:#7f1d1d;color:#fecaca;padding:1px 7px;border-radius:999px;font-size:0.7rem;white-space:nowrap;">🐛 ' + openChildBugs.length + ' באגים פתוחים</span>' : '');
      const addBugBtn = t.type !== 'BUG' ? '<button type="button" title="פתח באג מקושר למשימה זו" onclick="window.openReportBugModal(\'' + t.id + '\')" style="background:transparent;border:1px solid #7f1d1d;color:#f87171;border-radius:999px;padding:1px 6px;font-size:0.68rem;cursor:pointer;">+🐛</button>' : '';
      const metaRight = bugBadge + addBugBtn + (blocked ? '<span style="background:#78350f;color:#fde68a;padding:1px 6px;border-radius:999px;font-size:0.7rem;white-space:nowrap;">⏳ ' + t.dependsOn + '</span>' : '');
      const controlsHtml =
        '<select title="בעלים (Owner)" onclick="event.stopPropagation();" onchange="window.saveTaskRoleDirect(\'' + t.id + '\',{ownerRole:this.value})" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:999px;padding:2px 8px;font-size:0.74rem;font-weight:600;">' + ownerOpts + '</select>' +
        '<div style="display:inline-flex;align-items:center;gap:3px;background:#0f172a;padding:2px 6px;border-radius:999px;border:1px solid #1e293b;">' +
          (prevSt ? '<button type="button" title="החזר ל-' + prevSt.label + '" onclick="event.stopPropagation();window.stepTaskRole(\'' + t.id + '\',\'' + cur + '\',-1)" style="background:transparent;border:none;color:#94a3b8;cursor:pointer;font-size:0.75rem;padding:0 3px;">↩</button>' : '') +
          pills +
          (nextSt ? '<button type="button" title="העבר ל-' + nextSt.label + '" onclick="event.stopPropagation();window.stepTaskRole(\'' + t.id + '\',\'' + cur + '\',1)" style="background:transparent;border:none;color:#38bdf8;cursor:pointer;font-size:0.75rem;font-weight:700;padding:0 3px;">➔</button>' : '') +
        '</div>' +
        '<button type="button" title="ביצוע אוטונומי" onclick="event.stopPropagation();window.runTaskAutonomous(\'' + t.id + '\',this)" style="background:#1e1b4b;color:#a78bfa;border:1px solid #6366f1;border-radius:999px;padding:2px 8px;font-size:0.74rem;font-weight:700;cursor:pointer;">\u26A1 בצע</button><select title="תעדוף" onchange="updateTaskMeta(\'' + t.id + '\',{priority:this.value})" style="background:#0f172a;color:#cbd5e1;border:1px solid #334155;border-radius:999px;padding:2px 8px;font-size:0.74rem;">' + priOpts + '</select>' +
        '<select title="סטטוס" onchange="updateTaskMeta(\'' + t.id + '\',{status:this.value})" style="background:#0f172a;color:#6ee7b7;border:1px solid #334155;border-radius:999px;padding:2px 8px;font-size:0.74rem;">' + stOpts + '</select>';

      return '<div data-task-id="' + t.id + '" style="background:' + bg + ';border:1px solid #334155;border-radius:12px;padding:10px 12px;margin-bottom:8px;display:flex;flex-direction:column;gap:8px;direction:rtl;text-align:right;">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
                '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                  badge.replace('font-size:0.78rem;color:#93c5fd;', 'font-size:0.84rem;font-weight:800;color:#38bdf8;background:rgba(56,189,248,0.14);padding:2px 8px;border-radius:6px;border:1px solid rgba(56,189,248,0.35);') +
                  (t.domain ? '<span style="font-size:0.74rem;color:#94a3b8;background:#0f172a;padding:2px 8px;border-radius:999px;border:1px solid #1e293b;">' + t.domain + '</span>' : '') +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:6px;">' + metaRight + '</div>' +
              '</div>' +
              '<div style="font-size:0.92rem;font-weight:600;color:#f8fafc;line-height:1.45;white-space:normal;word-break:break-word;">' + (t.title || '') + '</div>' +
              '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-top:6px;border-top:1px solid rgba(51,65,85,0.5);">' + controlsHtml + '</div>' +
            '</div>';
    }).join('') + '</div>';
}
function formatErgonomicText(txt) { return (txt || '').split('\n').map(l => l.trim()).filter(l => l.startsWith('|') || l.startsWith('#') || l.startsWith('•') || l.length > 12).join('\n').replace(/\n{3,}/g, '\n\n'); }
async function loadRuns() {
  try {
    const runs = await (await fetch('/api/runs')).json(), body = document.getElementById('runsTableBody') || document.getElementById('runsBody');
    if (body) body.innerHTML = runs.map(r => `<tr style="border-bottom:1px solid #334155;vertical-align:top;"><td style="padding:8px 6px;font-family:monospace;color:#93c5fd;white-space:nowrap;">${r.runId}</td><td style="padding:8px 6px;font-size:0.82rem;color:#94a3b8;white-space:nowrap;">${r.timestamp}</td><td style="padding:8px 6px;font-weight:bold;max-width:200px;white-space:normal;">${r.task}</td><td style="padding:8px 6px;color:#c4b5fd;white-space:nowrap;">${r.tool}</td><td style="padding:8px 6px;font-size:0.82rem;white-space:nowrap;">${r.tokens} tok | ${(r.durationMs/1000).toFixed(2)}s</td><td style="padding:8px 6px;color:#10b981;white-space:nowrap;">0.00 ₪</td><td style="padding:8px 6px;max-width:480px;line-height:1.55;white-space:pre-wrap;word-break:break-word;color:#e2e8f0;">${formatErgonomicText(r.result)}</td></tr>`).join('');
  } catch {}
}

let chatHistory = [];
let devChatAttachments = [];
window.devChatAttachments = devChatAttachments;
function handleDevFiles(files) {
  const p = document.getElementById('devAttachmentsPreview') || document.getElementById('sideAttachmentsPreview');
  if (!p) return;
  p.style.display = 'flex';
  for (const f of files) {
    const reader = new FileReader();
    reader.onload = e => {
      const attObj = { name: f.name, dataUrl: e.target.result, textContent: '' };
      if (!window.chatAttachments) window.chatAttachments = [];
      window.chatAttachments.push(attObj);
      if (window.devChatAttachments) window.devChatAttachments.push(attObj);
      p.innerHTML += `<div style="background:#1e293b;border:1px solid #3b82f6;border-radius:6px;padding:4px 8px;font-size:0.8rem;display:flex;align-items:center;gap:6px;">📎 ${f.name}</div>`;
    };
    reader.readAsDataURL(f);
  }
}
function handleSideHiddenFile(files) {
  const p = document.getElementById('chatAttachmentsPreview') || document.getElementById('sideAttachmentsPreview');
  if (p) p.style.display = 'flex';
  for (const f of files) {
    const reader = new FileReader();
    reader.onload = e => {
      const attObj = { name: f.name, dataUrl: e.target.result, textContent: '' };
      if (!window.chatAttachments) window.chatAttachments = [];
      window.chatAttachments.push(attObj);
      if (window.devChatAttachments) window.devChatAttachments.push(attObj);
      if (window.chatAttachments) window.chatAttachments.push(attObj);
      if (/\.(txt|md|json|js|html|css|csv)$/i.test(f.name)) {
        const txtReader = new FileReader();
        txtReader.onload = ev => {
          attObj.textContent = ev.target.result || '';
          if (!window.chatAttachments) window.chatAttachments = [];
          window.chatAttachments.push(attObj);
        };
        txtReader.readAsText(f);
      } else {
        if (!window.chatAttachments) window.chatAttachments = [];
        window.chatAttachments.push(attObj);
      }
      if (window.devChatAttachments) window.devChatAttachments.push(attObj);
      if (p) {
        p.innerHTML += `<div style="background:#1e293b;border:1px solid #3b82f6;border-radius:6px;padding:4px 8px;font-size:0.8rem;display:flex;align-items:center;gap:6px;">📎 ${f.name}</div>`;
      }
    };
    reader.readAsDataURL(f);
  }
}
window.handleDevFiles = handleDevFiles;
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
  const inp = document.getElementById('taskInput'); const atts = window.chatAttachments || []; const attDocs = atts.filter(a => a.textContent).map(a => '\n\n--- תוכן מסמך מצורף (' + a.name + ') ---\n' + a.textContent + '\n--- סוף מסמך ---').join(''); const rawUserTxt = (inp?.value || '').trim(); const prompt = (rawUserTxt || (attDocs ? 'סכם ונתח את המסמך המצורף:' : '')) + attDocs;
  if (!prompt) return;
  inp.value = ''; inp.focus();
  appendChatBubble('user', prompt, '👤 אתה');
  const isFollowUp = chatHistory.length > 0 && prompt.split(/\s+/).length <= 7 && /^(ו?מה|ו?מתי|ו?איפה|ו?למה|כמה|תסביר|הרחב|עוד|אותו|לגבי|ו?איך)/.test(prompt);
  const prevUser = [...chatHistory].reverse().find(m => m.role === 'user');
  const recentCtx = (Array.isArray(chatHistory) && chatHistory.length) ? ('[הקשר שיחה קודמת:\n' + chatHistory.slice(-4).map(m => (m.role === 'user' ? 'משתמש: ' : 'עוזר: ') + String(m.text || '').slice(0, 1800)).join('\n') + ']\n\nהודעה נוכחית: ') : '';
  const fullPrompt = recentCtx + prompt;
  chatHistory.push({ role: 'user', text: prompt });
  const aiBubble = appendChatBubble('ai', '⏳ חושב ומעבד...', '🤖 AI');
  try {
    const t0 = performance.now(), runPayload = { prompt: fullPrompt, attachments: (window.chatAttachments || []).filter(a => a.dataUrl), localOnlyMode: localStorage.getItem('lifeos_privacy_routing') === 'local' };
    let d = await (await apiPost('/api/run', runPayload)).json();
    if (d.result && /אין באפשרותי|אינו זמין במצב מקומי|מצב מקומי אינו תומך|מידע מעודכן|חיבור רשת/.test(d.result) && localStorage.getItem('lifeos_privacy_routing') === 'local') {
      d.result += '\n\n<div style="margin-top:10px;padding:8px 12px;background:rgba(239,68,68,0.15);border:1px solid #ef4444;border-radius:8px;display:flex;justify-content:space-between;align-items:center;"><span style="color:#fca5a5;font-size:0.85rem;">🔒 השאלה דורשת גישה חיצונית אך אתה במצב מקומי מלא.</span><button onclick="localStorage.setItem(\'lifeos_privacy_routing\', \'hybrid\'); location.reload();" class="btn btn-primary" style="padding:4px 10px;font-size:0.8rem;width:auto;margin:0;">⚡ עבור למצב היברידי והרץ שוב</button></div>';
    }
    const sec = ((d.run?.durationMs || (performance.now() - t0)) / 1000).toFixed(2);
    const baseText = d.error ? ('❌ ' + d.error) : formatErgonomicText(d.result || 'אין תשובה'); const rawClean = ensureFollowUps(baseText); const cleanOut = rawClean;
    document.getElementById('taskStatus').innerText = cleanOut;
    if (aiBubble) {
      aiBubble.dataset.raw = encodeURIComponent(rawClean); aiBubble.dataset.q = encodeURIComponent(prompt);
      const rawSelectVal = document.getElementById('followUpMode')?.value; const defaultFuMode = isFuHiddenValue(rawSelectVal) ? 'hide' : 'show';
      aiBubble.dataset.fuMode = defaultFuMode;
      const fuLabel = (defaultFuMode === 'hide') ? '💬 כלול הצעת המשך' : '🚫 הסתר הצעת המשך';
      const fuBtn = `<button type="button" onclick="toggleBubbleFollowUp(this)" title="לחץ להחלפת הצגת הצעות המשך בתשובה זו" style="background:rgba(59,130,246,0.18);border:1px solid rgba(96,165,250,0.45);color:#93c5fd;border-radius:6px;padding:1px 7px;font-size:0.73rem;cursor:pointer;margin-right:6px;">${fuLabel}</button>`;
      const tasksBtn = `<button type="button" onclick="createTasksFromBubble(this)" data-raw="${encodeURIComponent(rawClean)}" style="background:rgba(16,185,129,0.18);border:1px solid rgba(52,211,153,0.45);color:#6ee7b7;border-radius:6px;padding:1px 7px;font-size:0.73rem;cursor:pointer;margin-right:6px;">📋 צור משימות בלוח</button>`;


      aiBubble.querySelector('div').innerHTML = '🤖 ' + (d.tool || 'AI') + ' | ⏱️ ' + sec + 's | 💰 0.00 ₪ ' + fuBtn;
      renderBubbleContent(aiBubble);
    }
    chatHistory.push({ role: 'ai', text: rawClean });
    document.getElementById('chatThread').scrollTop = document.getElementById('chatThread').scrollHeight;
    loadRuns(); document.getElementById('taskInput')?.focus();
  } catch (e) { if (aiBubble) aiBubble.querySelector('.bubble-body').innerText = '❌ שגיאה: ' + e.message; }
}
function getToolUrl(t) { const n = (t.name || '').toLowerCase(); if (n.includes('gemini') && !n.includes('cli') && !n.includes('studio')) return 'https://' + 'gemini.' + 'google.com'; if (n.includes('studio')) return 'https://' + 'aistudio.' + 'google.com'; if (n.includes('chatgpt') || n.includes('openai')) return 'https://' + 'chatgpt.com'; if (n.includes('claude')) return 'https://' + 'claude.ai'; if (n.includes('groq')) return 'https://' + 'console.' + 'groq.com'; if (n.includes('openrouter')) return 'https://' + 'openrouter.ai'; if (n.includes('github')) return 'https://' + 'github.com'; if (n.includes('drive')) return 'https://' + 'drive.' + 'google.com'; if (n.includes('node')) return 'http://localhost:3456/'; return ''; }
async function moveProvider(index, dir) { await apiPost('/api/providers/move', { index, dir }); loadProviders(); }
async function toggleProvider(id) { await apiPost('/api/providers/toggle', { id }); loadProviders(); }
async function disconnectProvider(id, name) { if (!confirm('לנתק ולהסיר את ' + name + '?')) return; await apiPost('/api/providers/disconnect', { id }); loadProviders(); checkKey(); }
async function testProvider(id, btn) { const badge = document.getElementById('badge-' + id); if (btn) { btn.innerText = '⏳'; btn.disabled = true; } if (badge) { badge.innerText = '⏳'; badge.style.color = '#93c5fd'; } try { const d = await (await apiPost('/api/providers/test', { id })).json(); if (badge) { badge.innerText = d.ok ? `✅ ${(d.ms/1000).toFixed(1)}s` : '❌ נכשל'; badge.style.color = d.ok ? '#10b981' : '#f87171'; badge.title = d.ok ? (d.msg || 'חיבור תקין') : (d.error || 'שגיאת חיבור'); } } catch { if (badge) { badge.innerText = '❌'; badge.style.color = '#f87171'; } } if (btn) { btn.innerText = '🔍'; btn.disabled = false; } }
async function testAllProviders(btn) { if (btn) { btn.innerText = '⏳ בודק...'; btn.disabled = true; } await Promise.all([...document.querySelectorAll('.btn-test-single')].map(b => testProvider(b.dataset.id, b))); if (btn) { btn.innerText = '🔍 בדוק הכל במקביל'; btn.disabled = false; } }

function isToolEffectivelyDisabled(t) {
  if (window.normTaskStatus(t.status) && (window.normTaskStatus(t.status).includes('מושבת') || window.normTaskStatus(t.status).includes('מושהה'))) return true;
  if (localStorage.getItem('lifeos_privacy_routing') === 'local') {
    const nm = (t.name || '').toLowerCase();
    if (!nm.includes('ollama') && !nm.includes('local node') && !nm.includes('vs code')) return true;
  }
  return false;
}
function renderProviderRow(t, priIdx, totalLen, allowReorder) {
  const isCore = t.adapter === 'node-core' || t.id === 'TOOL-10' || (t.name || '').toLowerCase().includes('local node.js') || t.id === 'TOOL-04' || (t.name || '').toLowerCase().includes('ollama');
  const isOff = !isCore && isToolEffectivelyDisabled(t);
  const url = getToolUrl(t);
  const nameHtml = url ? '<a href="' + url + '" target="_blank" style="color:#60a5fa;text-decoration:none;border-bottom:1px dashed #60a5fa;">' + t.name + ' ↗</a>' : t.name;
  const canDrag = allowReorder && !isCore;
  const dragAttrs = canDrag
    ? 'draggable="true" ondragstart="dragIdx=' + priIdx + ';this.style.opacity=\'0.35\';" ondragend="this.style.opacity=\'1\';document.querySelectorAll(\'#providersBody tr\').forEach(r=>r.style.borderTop=\'\');" ondragover="event.preventDefault();if(dragIdx!== ' + priIdx + ')this.style.borderTop=\'3px solid #38bdf8\';" ondragleave="this.style.borderTop=\'\';" ondrop="event.preventDefault();this.style.borderTop=\'\';if(dragIdx>=0&&dragIdx!== ' + priIdx + '){const tb=this.parentNode;const rows=[...tb.children];const src=rows.find(r=>r.dataset.pri==dragIdx);if(src)tb.insertBefore(src,this);apiPost(\'/api/providers/reorder\',{from:dragIdx,to:' + priIdx + '}).then(loadProviders);}"'
    : '';
  const moveBtns = isCore
    ? '<span style="background:rgba(59,130,246,0.2);color:#93c5fd;padding:2px 7px;border-radius:6px;font-size:0.74rem;margin-left:6px;">📌 ליבה</span>'
    : (allowReorder
      ? '<button onclick="moveProvider(' + priIdx + ',\'up\')" ' + (priIdx <= 1 ? 'disabled' : '') + ' title="העלה עדיפות" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:4px;padding:3px 6px;cursor:pointer;margin-left:2px;">⬆️</button>' +
        '<button onclick="moveProvider(' + priIdx + ',\'down\')" ' + (priIdx >= totalLen - 1 ? 'disabled' : '') + ' title="הורד עדיפות" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:4px;padding:3px 6px;cursor:pointer;margin-left:4px;">⬇️</button>'
      : '');
  const idxBadge = isCore ? ('📌 #' + (priIdx + 1)) : ((canDrag ? '⋮⋮ ' : '') + '#' + (priIdx + 1));
  return '<tr data-pri="' + priIdx + '" ' + dragAttrs + ' style="border-bottom:1px solid #334155;transition:none;cursor:' + (canDrag ? 'grab' : 'default') + ';opacity:' + (isOff ? '0.55' : '1') + ';' + (isCore ? 'background:rgba(30,58,138,0.22);' : '') + '">' +
    '<td style="font-family:monospace;color:#93c5fd;white-space:nowrap;">' + idxBadge + ' <span style="color:#64748b;font-size:0.75rem;">(' + t.id + ')</span></td>' +
    '<td style="font-weight:bold;">' + nameHtml + '</td>' +
    '<td style="white-space:nowrap;"><span style="background:rgba(167,139,250,0.2);color:#c4b5fd;padding:2px 7px;border-radius:6px;font-size:0.78rem;">' + t.category + '</span></td>' +
    '<td style="color:#cbd5e1;white-space:normal;min-width:180px;">' + t.role + '</td>' +
    '<td style="color:#10b981;font-weight:bold;white-space:nowrap;">' + t.cost + '</td>' +
    '<td style="white-space:nowrap;"><span style="color:' + (isOff ? '#f59e0b' : '#10b981') + ';">' + window.normTaskStatus(t.status) + '</span> <span id="badge-' + t.id + '" style="font-size:0.78rem;color:#94a3b8;"></span></td>' +
    '<td style="white-space:nowrap;">' + moveBtns +
    '<button class="btn-test-single" data-id="' + t.id + '" onclick="testProvider(\'' + t.id + '\',this)" title="בדוק חיבור" style="background:#1e293b;color:#34d399;border:1px solid #10b981;border-radius:4px;padding:3px 7px;cursor:pointer;margin-left:4px;">🔍</button>' +
    (isCore ? '' : '<button onclick="toggleProvider(\'' + t.id + '\')" title="' + (isOff ? 'הפעל כלי' : 'השבת כלי') + '" style="background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:4px;padding:3px 7px;cursor:pointer;margin-left:4px;">' + (isOff ? '▶️' : '⏸️') + '</button>' +
    '<button onclick="disconnectProvider(\'' + t.id + '\',\'' + t.name.replace(/'/g, '') + '\')" title="נתק והסר כלי" style="background:rgba(239,68,68,0.15);color:#fca5a5;border:1px solid #ef4444;border-radius:4px;padding:3px 7px;cursor:pointer;">🗑️</button>') +
    '</td></tr>';
}

async function loadProviders() {
  try {
    const raw = await (await fetch('/api/providers')).json();
    const isCoreFn = t => t.adapter === 'node-core' || t.id === 'TOOL-10' || (t.name || '').toLowerCase().includes('local node.js');
    const isOllamaFn = t => t.id === 'TOOL-04' || (t.name || '').toLowerCase().includes('ollama');
    const coreTool = raw.find(isCoreFn);
    const ollamaTool = raw.find(isOllamaFn);
    const others = raw.filter(t => !isCoreFn(t) && !isOllamaFn(t)).sort((a, b) => (isToolEffectivelyDisabled(a) ? 1 : 0) - (isToolEffectivelyDisabled(b) ? 1 : 0) || (a.priority || 99) - (b.priority || 99));
    const byPriority = [coreTool, ollamaTool, ...others].filter(Boolean);
    const priMap = new Map(byPriority.map((item, idx) => [item.id, idx]));

    const mode = document.getElementById('provViewMode')?.value || 'group';
    const stFilter = document.getElementById('provFilterStatus')?.value || 'all';
    const q = (document.getElementById('provSearch')?.value || '').toLowerCase();

    const filteredOthers = others.filter(t => {
      const isOff = isToolEffectivelyDisabled(t);
      if (stFilter === 'active' && isOff) return false;
      if (stFilter === 'disabled' && !isOff) return false;
      if (q && !t.name.toLowerCase().includes(q) && !(t.role || '').toLowerCase().includes(q) && !(t.category || '').toLowerCase().includes(q)) return false;
      return true;
    });

    const tbody = document.getElementById('providersBody');
    const coreRowHtml = (coreTool ? renderProviderRow(coreTool, 0, byPriority.length, false) : '') + (ollamaTool ? renderProviderRow(ollamaTool, 1, byPriority.length, false) : '');

    if (mode === 'group') {
      const groups = {};
      filteredOthers.forEach(t => { const cat = t.category || 'אחר'; (groups[cat] = groups[cat] || []).push(t); });
      tbody.innerHTML = coreRowHtml + Object.entries(groups).map(([cat, items]) =>
        '<tr style="background:rgba(30,41,59,0.9);"><td colspan="7" style="padding:7px 10px;font-weight:bold;color:#93c5fd;font-size:0.86rem;">' + cat + ' (' + items.length + ')</td></tr>' +
        items.map(t => renderProviderRow(t, priMap.get(t.id), byPriority.length, false)).join('')
      ).join('');
    } else {
      const list = mode === 'name' ? [...filteredOthers].sort((a, b) => a.name.localeCompare(b.name, 'he')) : filteredOthers;
      tbody.innerHTML = coreRowHtml + list.map(t => renderProviderRow(t, priMap.get(t.id), byPriority.length, mode === 'priority')).join('');
    }
    if (typeof window.applyPrivacyTableState === 'function') window.applyPrivacyTableState();
  } catch {}
}

async function checkKey() {
  try {
    const d = await (await fetch('/api/key')).json();
    if (d.hasKey) {
      document.getElementById('wizard').classList.add('hidden');
      document.getElementById('main').classList.remove('hidden');
      setTimeout(() => document.getElementById('taskInput')?.focus(), 50);
      document.getElementById('connStatus').innerText = '🟢 מחובר';
    } else {
      document.getElementById('connStatus').innerText = '🔴 לא מחובר';
    }
  } catch {
    document.getElementById('connStatus').innerText = '⚠️ שגיאה';
  }
}
loadRuns(); document.getElementById('taskInput')?.focus(); loadProviders(); checkKey();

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
    return '@@LINK_' + idx + '@@';
  });
  let h = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  h = h.replace(/((?:^[ \t]*\|.+\|[ \t]*\n?)+)/gm, (tb) => {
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

let devAttachments=[],devChatHistory=[];function renderDevAttachments(){const b=document.getElementById('devAttachmentsPreview');if(!b)return;if(!devAttachments.length){b.style.display='none';b.innerHTML='';return;}b.style.display='flex';b.innerHTML='';devAttachments.forEach((a,i)=>{const c=document.createElement('div');c.style.cssText='display:flex;align-items:center;gap:6px;background:#1e293b;border:1px solid #3b82f6;border-radius:6px;padding:4px 8px;font-size:0.8rem;color:#e2e8f0;';if(a.dataUrl){const m=document.createElement('img');m.src=a.dataUrl;m.style.cssText='width:24px;height:24px;object-fit:cover;border-radius:4px;';c.appendChild(m);}const s=document.createElement('span');s.textContent=(a.dataUrl?'':'📄 ')+a.name;c.appendChild(s);const d=document.createElement('button');d.textContent='✕';d.style.cssText='background:none;border:none;color:#f87171;cursor:pointer;';d.onclick=()=>{devAttachments.splice(i,1);renderDevAttachments();};c.appendChild(d);b.appendChild(c);});}function handleDevFiles(fl){for(const f of Array.from(fl||[])){const r=new FileReader();if(f.type.startsWith('image/')){r.onload=e=>{devAttachments.push({name:f.name,dataUrl:e.target.result});renderDevAttachments();};r.readAsDataURL(f);}else{r.onload=e=>{devAttachments.push({name:f.name,textContent:e.target.result});renderDevAttachments();};r.readAsText(f);}}}function handleDevPaste(e){const items=(e.clipboardData||e.originalEvent?.clipboardData)?.items||[];for(const it of items){if(it.type&&it.type.startsWith('image/')){e.preventDefault();const f=it.getAsFile();if(!f)continue;const r=new FileReader();r.onload=ev=>{devAttachments.push({name:'shot-'+Date.now()+'.png',dataUrl:ev.target.result});renderDevAttachments();};r.readAsDataURL(f);}}}function appendDevBubble(role,text,atts=[]){const feed=document.getElementById('devChatThread');if(!feed)return;if(feed.children.length===1&&feed.firstElementChild.style.textAlign==='center')feed.innerHTML='';const u=role==='user',d=document.createElement('div');d.style.cssText='align-self:'+(u?'flex-start':'flex-end')+';max-width:88%;padding:8px 12px;border-radius:10px;font-size:0.9rem;white-space:pre-wrap;'+(u?'background:#1e3a8a;color:#eff6ff;':'background:#1e293b;color:#f8fafc;border:1px solid #334155;');d.textContent=text;(atts||[]).filter(a=>a.dataUrl).forEach(a=>{const m=document.createElement('img');m.src=a.dataUrl;m.style.cssText='max-width:160px;max-height:110px;border-radius:6px;margin-top:6px;display:block;';d.appendChild(m);});feed.appendChild(d);feed.scrollTop=feed.scrollHeight;}function clearDevChat(){devChatHistory=[];devAttachments=[];renderDevAttachments();const f=document.getElementById('devChatThread');if(f)f.innerHTML='';}async function sendDevChat(){const inp=document.getElementById('devPromptInput'),btn=document.getElementById('btnDevSend'),prompt=(inp?.value||'').trim();if(!prompt&&!devAttachments.length)return;const atts=[...devAttachments];inp.value='';devAttachments=[];renderDevAttachments();appendDevBubble('user',prompt||'קובץ מצורף',atts);devChatHistory.push({role:'user',text:prompt});if(btn){btn.disabled=true;btn.innerText='⏳';}try{const res=await fetch('/api/dev-task',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt,attachments:atts,history:devChatHistory,roleId:localStorage.getItem("lifeos_active_role")||"",teamId:localStorage.getItem("lifeos_active_team")||"",orgId:localStorage.getItem("lifeos_active_org")||""})});const data=await res.json();if(!res.ok||!data.success)throw new Error(data.error||'שגיאה');const rep='✅ '+data.summary+(data.appliedFiles?.length?'\nעודכנו: '+data.appliedFiles.join(', '):'');appendDevBubble('assistant',rep);devChatHistory.push({role:'assistant',text:rep});}catch(err){appendDevBubble('assistant','❌ '+err.message);}finally{if(btn){btn.disabled=false;btn.innerText='⚡ בצע';}}}window.handleDevFiles=handleDevFiles;window.handleDevPaste=handleDevPaste;window.clearDevChat=clearDevChat;window.sendDevChat=sendDevChat;

document.addEventListener('DOMContentLoaded',()=>{const st=document.getElementById('connStatus');if(st&&!document.getElementById('restartSystemBtn')){const b=document.createElement('button');b.id='restartSystemBtn';b.textContent='🔄 אתחל מערכת';b.style.cssText='background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:8px;';b.onclick=()=>{b.disabled=true;b.textContent='⏳ מאתחל...';fetch('/api/restart',{method:'POST'}).catch(()=>{});setTimeout(()=>{const t=setInterval(async()=>{try{const r=await fetch('/api/org-structure');if(r.ok){clearInterval(t);location.reload();}}catch{}},500);},800);};st.parentNode.appendChild(b);}});

document.addEventListener('DOMContentLoaded',()=>{const st=document.getElementById('connStatus');if(st&&!document.getElementById('btnToggleApLog')){const b=document.createElement('button');b.id='btnToggleApLog';b.textContent='📜 לוג טייס';b.style.cssText='background:#1e293b;color:#cbd5e1;border:1px solid #475569;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:6px;';const box=document.createElement('pre');box.id='autopilotLogBox';box.style.cssText='display:none;max-width:900px;margin:8px auto 0;background:#0b1120;border:1px solid #334155;border-radius:8px;padding:8px 12px;font-size:0.78rem;color:#94a3b8;text-align:left;direction:ltr;max-height:110px;overflow-y:auto;white-space:pre-wrap;';b.onclick=()=>{box.style.display=box.style.display==='none'?'block':'none';};st.parentNode.appendChild(b);st.parentNode.appendChild(box);setInterval(async()=>{try{const r=await fetch('/api/autopilot-log');const d=await r.json();if(d.log){box.textContent=d.log;const hasErr=d.log.includes('ERROR')||d.log.includes('FAILED');b.style.borderColor=hasErr?'#ef4444':'#10b981';b.style.color=hasErr?'#fca5a5':'#6ee7b7';if(hasErr)box.style.display='block';}}catch{}},4000);}});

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
      arr.map((t, i) => `<tr style="border-bottom:1px solid #1e293b;opacity:${window.normTaskStatus(t.status)==='ארכיון'?'0.6':'1'};"><td style="padding:9px;font-weight:bold;color:#f8fafc;">${t.topic}</td><td style="padding:9px;color:#cbd5e1;line-height:1.45;">${t.summary}</td><td style="padding:9px;color:#64748b;font-size:0.78rem;">${t.updatedAt||''}</td><td style="padding:9px;"><span style="font-size:0.74rem;padding:2px 8px;border-radius:99px;background:${window.normTaskStatus(t.status)==='ארכיון'?'#334155':'#064e3b'};color:${window.normTaskStatus(t.status)==='ארכיון'?'#cbd5e1':'#6ee7b7'};">${window.normTaskStatus(t.status)||'פעיל'}</span></td><td style="padding:9px;white-space:nowrap;"><button onclick="setMemTopicStatus('${ns}',${i},'${window.normTaskStatus(t.status)==='ארכיון'?'פעיל':'ארכיון'}')" style="background:#1e3a8a;color:#bfdbfe;border:none;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:0.76rem;margin-left:4px;">${window.normTaskStatus(t.status)==='ארכיון'?'♻️ הפעל':'📦 ארכיון'}</button><button onclick="deleteMemTopic('${ns}',${i})" style="background:#7f1d1d;color:#fecaca;border:none;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:0.76rem;">מחק</button></td></tr>`).join('') +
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
      btn.style.cssText = 'display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:8px;padding:7px 12px;margin:5px 0;cursor:pointer;font-size:0.86rem;transition:none;';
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
        b1.textContent = '🔍 ארכיון';
        b1.style.cssText = 'background:#1e293b;color:#38bdf8;border:1px solid #0284c7;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;';
        b1.onclick = window.openArchiveModal;
        var b2 = document.createElement('button');
        b2.id = 'btnTunnelTop';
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
  var chatAttachments = window.chatAttachments = [];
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
      if (f.type && f.type.startsWith('image/')) {
        r.onload = function(e) { chatAttachments.push({ name: f.name, dataUrl: e.target.result }); window.renderChatAttachments(); };
        r.readAsDataURL(f);
      } else if (/\.(pdf|docx)$/i.test(f.name)) {
        r.onload = async function(e) {
          var b64 = (String(e.target.result || '').split(',')[1]) || '';
          try {
            var res = await fetch('/api/extract-file', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.name, base64: b64 }) });
            var data = await res.json();
            chatAttachments.push({ name: f.name, dataUrl: e.target.result, textContent: data.text || '' });
          } catch (err) {
            chatAttachments.push({ name: f.name, textContent: '' });
          }
          window.renderChatAttachments();
        };
        r.readAsDataURL(f);
      } else {
        r.onload = function(e) { chatAttachments.push({ name: f.name, textContent: e.target.result }); window.renderChatAttachments(); };
        r.readAsText(f);
      }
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




// --- Enterprise Dynamic Role Selector & Policy Gate UI ---
document.addEventListener('DOMContentLoaded', async () => {
  const header = document.querySelector('header');
  if (!header || document.getElementById('enterpriseControlBar')) return;

  let orgData = { orgs: [], teams: [], roles: [], entities: [] };
  try {
    const res = await fetch('/api/org-structure');
    orgData = await res.json();
  } catch (e) {}

  // Create Enterprise Hierarchy Bar inside header
  const bar = document.createElement('div');
  bar.id = 'enterpriseControlBar';
  bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin-top:10px;padding:8px 14px;background:#0f172a;border:1px solid #334155;border-radius:12px;';

  const selStyle = 'background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:8px;padding:5px 10px;font-size:0.84rem;cursor:pointer;';

  const orgSel = document.createElement('select');
  orgSel.id = 'entOrgSelect';
  orgSel.style.cssText = selStyle + 'border-color:#3b82f6;color:#93c5fd;font-weight:bold;';

  const teamSel = document.createElement('select');
  teamSel.id = 'entTeamSelect';
  teamSel.style.cssText = selStyle + 'border-color:#10b981;color:#6ee7b7;';

  const roleSel = document.createElement('select');
  roleSel.id = 'activeRoleSelector';
  roleSel.style.cssText = selStyle + 'border-color:#f59e0b;color:#fbbf24;font-weight:bold;';

  // Live Context Banner (Named Connection + Mandate + Allowed Tools)
  const banner = document.createElement('div');
  banner.id = 'activeRoleBanner';
  banner.style.cssText = 'margin-top:8px;padding:6px 14px;background:rgba(30,41,59,0.85);border:1px solid #334155;border-radius:8px;font-size:0.82rem;color:#cbd5e1;display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center;';

  bar.appendChild(orgSel);
  bar.appendChild(teamSel);
  bar.appendChild(roleSel);
  header.appendChild(bar);
  header.appendChild(banner);

  function renderOrgs() {
    orgSel.innerHTML = '<option value="">🏛️ כל הארגונים (מצב מייסד)</option>' +
      (orgData.orgs || []).map(o => '<option value="' + o.id + '">🏢 ' + o.name + '</option>').join('');
    const savedOrg = localStorage.getItem('lifeos_active_org') || '';
    if (savedOrg && orgData.orgs.some(o => o.id === savedOrg)) orgSel.value = savedOrg;
    renderTeams();
  }

  function renderTeams() {
    const selectedOrg = orgSel.value;
    localStorage.setItem('lifeos_active_org', selectedOrg);
    const filteredTeams = (orgData.teams || []).filter(t => !selectedOrg || t.orgId === selectedOrg);
    teamSel.innerHTML = '<option value="">👥 כל הצוותים</option>' +
      filteredTeams.map(t => '<option value="' + t.id + '">🧩 ' + t.name + '</option>').join('');
    const savedTeam = localStorage.getItem('lifeos_active_team') || '';
    if (savedTeam && filteredTeams.some(t => t.id === savedTeam)) teamSel.value = savedTeam;
    renderRoles();
  }

  function renderRoles() {
    const selectedTeam = teamSel.value;
    const selectedOrg = orgSel.value;
    localStorage.setItem('lifeos_active_team', selectedTeam);

    let allowedTeamIds = null;
    if (selectedTeam) {
      allowedTeamIds = [selectedTeam];
    } else if (selectedOrg) {
      allowedTeamIds = (orgData.teams || []).filter(t => t.orgId === selectedOrg).map(t => t.id);
    }

    const filteredRoles = (orgData.roles || []).filter(r => !allowedTeamIds || allowedTeamIds.includes(r.teamId));
    roleSel.innerHTML = '<option value="">👑 מצב מייסד (ללא הגבלה)</option>' +
      filteredRoles.map(r => '<option value="' + r.id + '">🎭 ' + r.roleName + '</option>').join('');

    const savedRole = localStorage.getItem('lifeos_active_role') || '';
    if (savedRole && filteredRoles.some(r => r.id === savedRole)) {
      roleSel.value = savedRole;
    } else {
      roleSel.value = '';
    }
    updateActiveDisplay();
  }

  function updateActiveDisplay() {
    const roleId = roleSel.value;
    localStorage.setItem('lifeos_active_role', roleId);

    const orgObj = (orgData.orgs || []).find(o => o.id === orgSel.value);
    const teamObj = (orgData.teams || []).find(t => t.id === teamSel.value);
    const roleObj = (orgData.roles || []).find(r => r.id === roleId);

    const userLabel = '👤 מחובר: <b>רני גולד</b>';
    const orgLabel = orgObj ? ' | 🏢 ' + orgObj.name : '';
    const teamLabel = teamObj ? ' | 🧩 ' + teamObj.name : '';

    if (roleObj) {
      const toolsStr = (roleObj.allowedTools && roleObj.allowedTools.length) ? roleObj.allowedTools.join(', ') : 'כל הכלים';
      localStorage.setItem('lifeos_allowed_tools', JSON.stringify(roleObj.allowedTools || []));
      const pathsStr = (roleObj.allowedPaths && roleObj.allowedPaths.length) ? roleObj.allowedPaths.join(', ') : 'ללא הגבלת נתיב';
      banner.innerHTML = userLabel + orgLabel + teamLabel +
        ' | 🎭 <b style="color:#fbbf24;">' + roleObj.roleName + '</b>' +
        ' <span style="color:#94a3b8;">(' + (roleObj.description || '') + ')</span>' +
        ' | 🔒 כלים מותרים: <code style="color:#34d399;">' + toolsStr + '</code>' +
        ' | 📂 נתיבים: <code style="color:#93c5fd;">' + pathsStr + '</code>';
    } else {
      banner.innerHTML = userLabel + orgLabel + teamLabel +
        ' | 👑 <b style="color:#fbbf24;">מצב מייסד (שליטה מלאה)</b>';
    }

    // Update live chat placeholder to reflect active named persona
    const chatInp = document.getElementById('taskInput');
    if (chatInp) {
      chatInp.placeholder = roleObj
        ? 'היי רני, כתוב הודעה אל ' + roleObj.roleName + '...'
        : 'היי רני, כתוב הודעה ל-AI...';
    }
    const devInp = document.getElementById('devPromptInput');
    if (devInp) {
      devInp.placeholder = roleObj
        ? '[' + roleObj.roleName + '] הוראת פיתוח/תכנון...'
        : 'הוראת פיתוח/עיצוב או צילום מסך (Ctrl+V)...';
    }
  }

  orgSel.onchange = renderTeams;
  teamSel.onchange = renderRoles;
  roleSel.onchange = updateActiveDisplay;

  renderOrgs();
});


// --- System/Personal Mode & Quick Chips UI ---
document.addEventListener('DOMContentLoaded', async () => {
  const taskInput = document.getElementById('taskInput');
  const mainDiv = document.getElementById('main');
  if (!taskInput || !mainDiv || document.getElementById('quickChipsBar')) return;

  // 1. Add System / Personal Mode Switcher to Enterprise Control Bar
  const controlBar = document.getElementById('enterpriseControlBar');
  if (controlBar && !document.getElementById('modeSwitchWrap')) {
    const wrap = document.createElement('div');
    wrap.id = 'modeSwitchWrap';
    wrap.style.cssText = 'display:inline-flex;gap:4px;background:#1e293b;padding:3px;border-radius:8px;border:1px solid #475569;';

    const btnSys = document.createElement('button');
    btnSys.id = 'btnModeSys';
    btnSys.textContent = '🛠️ מערכת';
    btnSys.style.cssText = 'border:none;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;';

    const btnPers = document.createElement('button');
    btnPers.id = 'btnModePers';
    btnPers.textContent = '👤 אישי';
    btnPers.style.cssText = 'border:none;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;';

    function applyUiMode(mode) {
      localStorage.setItem('lifeos_view_mode', mode);
      const grid = mainDiv.firstElementChild;
      const devCard = grid ? grid.children[1] : null;
      if (mode === 'personal') {
        btnPers.style.background = '#10b981'; btnPers.style.color = '#fff';
        btnSys.style.background = 'transparent'; btnSys.style.color = '#94a3b8';
        if (devCard) devCard.style.display = 'none';
        if (grid) grid.style.gridTemplateColumns = '1fr';
      } else {
        btnSys.style.background = '#3b82f6'; btnSys.style.color = '#fff';
        btnPers.style.background = 'transparent'; btnPers.style.color = '#94a3b8';
        if (devCard) devCard.style.display = 'flex';
        if (grid) grid.style.gridTemplateColumns = '1.25fr 1fr';
      }
    }

    btnSys.onclick = () => applyUiMode('system');
    btnPers.onclick = () => applyUiMode('personal');
    wrap.appendChild(btnSys);
    wrap.appendChild(btnPers);
    controlBar.insertBefore(wrap, controlBar.firstChild);
    applyUiMode(localStorage.getItem('lifeos_view_mode') || 'system');
  }

  // 2. Render Quick Action Chips Bar right above Chat Input
  const chatInputRow = taskInput.parentNode;
  const chipsBar = document.createElement('div');
  chipsBar.id = 'quickChipsBar';
  chipsBar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;padding:4px 0;';
  chatInputRow.parentNode.insertBefore(chipsBar, chatInputRow);

  async function renderChips() {
    let chips = [];
    try {
      const r = await fetch('/api/chips');
      chips = await r.json();
    } catch {}
    chipsBar.innerHTML = '<span style="font-size:0.78rem;color:#94a3b8;">⚡ הפעלה מהירה:</span>';
    (chips || []).forEach(ch => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = ch.label;
      b.title = ch.prompt;
      b.style.cssText = 'background:#1e293b;color:#e2e8f0;border:1px solid #475569;border-radius:99px;padding:3px 10px;font-size:0.78rem;cursor:pointer;transition:none;';
      b.onmouseenter = () => { b.style.borderColor = '#38bdf8'; b.style.color = '#38bdf8'; };
      b.onmouseleave = () => { b.style.borderColor = '#475569'; b.style.color = '#e2e8f0'; };
      b.onclick = () => {
        taskInput.value = ch.prompt;
        if (typeof runTask === 'function') runTask();
      };
      chipsBar.appendChild(b);
    });

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.textContent = '+';
    addBtn.title = 'הוסף כפתור הפעלה מהירה';
    addBtn.style.cssText = 'background:#0f172a;color:#34d399;border:1px dashed #10b981;border-radius:99px;padding:2px 9px;font-size:0.82rem;cursor:pointer;font-weight:bold;';
    addBtn.onclick = async () => {
      const label = prompt('שם הכפתור (למשל: סיכום יומי):');
      if (!label) return;
      const pText = prompt('הפקודה שתישלח ל-AI:');
      if (!pText) return;
      await fetch('/api/chips', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ action: 'add', label, prompt: pText })
      });
      renderChips();
    };
    chipsBar.appendChild(addBtn);
  }

  renderChips();
});

// --- Ensure System/Personal Mode Toggle is mounted ---
setTimeout(() => {
  const bar = document.getElementById('enterpriseControlBar');
  const mainDiv = document.getElementById('main');
  if (!bar || !mainDiv || document.getElementById('modeSwitchWrap')) return;
  const wrap = document.createElement('div');
  wrap.id = 'modeSwitchWrap';
  wrap.style.cssText = 'display:inline-flex;gap:4px;background:#1e293b;padding:3px;border-radius:8px;border:1px solid #475569;';
  const btnSys = document.createElement('button');
  btnSys.textContent = '🛠️ מערכת';
  btnSys.style.cssText = 'border:none;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;';
  const btnPers = document.createElement('button');
  btnPers.textContent = '👤 אישי';
  btnPers.style.cssText = 'border:none;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;';
  function applyMode(m) {
    localStorage.setItem('lifeos_view_mode', m);
    const grid = mainDiv.firstElementChild;
    const devCard = grid ? grid.children[1] : null;
    if (m === 'personal') {
      btnPers.style.background = '#10b981'; btnPers.style.color = '#fff';
      btnSys.style.background = 'transparent'; btnSys.style.color = '#94a3b8';
      if (devCard) devCard.style.display = 'none';
      if (grid) grid.style.gridTemplateColumns = '1fr';
    } else {
      btnSys.style.background = '#3b82f6'; btnSys.style.color = '#fff';
      btnPers.style.background = 'transparent'; btnPers.style.color = '#94a3b8';
      if (devCard) devCard.style.display = 'flex';
      if (grid) grid.style.gridTemplateColumns = '1.25fr 1fr';
    }
  }
  btnSys.onclick = () => applyMode('system');
  btnPers.onclick = () => applyMode('personal');
  wrap.appendChild(btnSys);
  wrap.appendChild(btnPers);
  bar.insertBefore(wrap, bar.firstChild);
  applyMode(localStorage.getItem('lifeos_view_mode') || 'system');
}, 300);


// --- Unified Role Workspace Module ---
window.initUnifiedWorkspace = async function() {
  const mainDiv = document.getElementById('main');
  const taskInput = document.getElementById('taskInput');
  const chatThread = document.getElementById('chatThread');
  if (!mainDiv || !taskInput || !chatThread) return;

  const grid = mainDiv.firstElementChild;
  if (grid && grid.children.length >= 2) {
    grid.children[1].style.display = 'none';
    grid.style.gridTemplateColumns = '1fr';
  }

  let orgData = { orgs: [], teams: [], roles: [] };
  try { orgData = await (await fetch('/api/org-structure')).json(); } catch {}
  window._orgData = orgData;

  window.getRoleChatKey = rId => 'lifeos_role_chat_' + (rId || 'founder');

  window.loadRoleHistory = function(rId) {
    const roleObj = (window._orgData.roles || []).find(r => r.id === rId);
    let msgs = [];
    try { msgs = JSON.parse(localStorage.getItem(window.getRoleChatKey(rId)) || '[]'); } catch {}
    chatThread.innerHTML = '';
    if (!msgs.length) {
      const title = roleObj ? roleObj.roleName : 'מצב מייסד';
      chatThread.innerHTML = '<div style="color:#94a3b8;text-align:center;margin:auto;padding:20px;"><div style="font-size:1.2rem;font-weight:bold;color:#f8fafc;">היי רני, ' + title + ' מוכן לעבודה</div></div>';
      return;
    }
    msgs.forEach(m => {
      const u = m.role === 'user';
      const d = document.createElement('div');
      d.style.cssText = 'align-self:' + (u ? 'flex-start' : 'flex-end') + ';max-width:85%;padding:10px 14px;border-radius:10px;font-size:0.92rem;white-space:pre-wrap;' + (u ? 'background:#1e3a8a;color:#eff6ff;' : 'background:#1e293b;color:#f8fafc;border:1px solid #334155;');
      d.textContent = m.text;
      chatThread.appendChild(d);
    });
    chatThread.scrollTop = chatThread.scrollHeight;
  };

  window.appendRoleMsg = function(rId, role, text) {
    let msgs = [];
    try { msgs = JSON.parse(localStorage.getItem(window.getRoleChatKey(rId)) || '[]'); } catch {}
    msgs.push({ role, text, ts: Date.now() });
    localStorage.setItem(window.getRoleChatKey(rId), JSON.stringify(msgs.slice(-60)));
    window.loadRoleHistory(rId);
  };

  window.clearChat = function() {
    const rId = document.getElementById('activeRoleSelector')?.value || '';
    localStorage.removeItem(window.getRoleChatKey(rId));
    window.loadRoleHistory(rId);
  };

  const origRun = window.runTask;
  window.runTask = async function() {
    const rId = document.getElementById('activeRoleSelector')?.value || '';
    const txt = (taskInput.value || '').trim();
    if (!txt) return;
    if (['role-pm', 'role-arch', 'role-dev', 'role-qa'].includes(rId)) {
      taskInput.value = '';
      window.appendRoleMsg(rId, 'user', txt);
      const tStartRole = Date.now();
      const threadEl = document.getElementById('chatThread');
      const liveTimerDiv = document.createElement('div');
      liveTimerDiv.style.cssText = 'align-self:flex-end;background:#1e293b;color:#93c5fd;border:1px solid #334155;border-radius:10px;padding:8px 12px;font-size:0.86rem;';
      liveTimerDiv.textContent = '⏳ מעבד תשובה... (0.0s)';
      if (threadEl) { threadEl.appendChild(liveTimerDiv); threadEl.scrollTop = threadEl.scrollHeight; }
      const roleIv = setInterval(() => { liveTimerDiv.textContent = '⏳ מעבד תשובה... (' + ((Date.now() - tStartRole) / 1000).toFixed(1) + 's)'; }, 100);
      try {
        const roleTag = rId === 'role-pm' ? '#PM ' : (rId === 'role-arch' ? '#ARCH ' : '');
        const res = await fetch('/api/run', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: roleTag + txt, roleId: rId })
        });
        const d = await res.json();
        clearInterval(roleIv);
        liveTimerDiv.remove();
        if (!res.ok || !d.success) throw new Error(d.error || d.result || 'שגיאת שרת לא ידועה');
        const elapsed = ((Date.now() - tStartRole) / 1000).toFixed(2);
        const headerMeta = '🤖 ' + (d.tool || 'AI') + ' | ⏱️ ' + elapsed + 's | 💰 0.00 ₪\n\n';
        const rawAns = String(d.result || ('✅ ' + (d.summary || 'בוצע בהצלחה')));
        if (typeof appendChatBubble === 'function' && typeof renderBubbleContent === 'function' && typeof ensureFollowUps === 'function') {
          const cleanR = ensureFollowUps(rawAns);
          try {
            const k = typeof window.getRoleChatKey === 'function' ? window.getRoleChatKey(rId) : ('lifeos_role_chat_' + rId);
            const arr = JSON.parse(localStorage.getItem(k) || '[]');
            arr.push({ role: 'assistant', text: headerMeta + cleanR, ts: Date.now() });
            localStorage.setItem(k, JSON.stringify(arr.slice(-40)));
          } catch {}
          const bEl = appendChatBubble('ai', cleanR, '🤖 ' + (d.tool || 'AI'));
          if (bEl) {
            bEl.dataset.raw = encodeURIComponent(cleanR);
            bEl.dataset.q = encodeURIComponent(txt);
            const rawSel = document.getElementById('followUpMode')?.value;
            const defMode = (typeof isFuHiddenValue === 'function' && isFuHiddenValue(rawSel)) ? 'hide' : 'show';
            bEl.dataset.fuMode = defMode;
            const fuLbl = defMode === 'hide' ? '💬 כלול הצעת המשך' : '🚫 הסתר הצעת המשך';
            const fuBtn = '<button type="button" onclick="toggleBubbleFollowUp(this)" style="background:rgba(59,130,246,0.18);border:1px solid rgba(96,165,250,0.45);color:#93c5fd;border-radius:6px;padding:1px 7px;font-size:0.73rem;cursor:pointer;margin-right:6px;">' + fuLbl + '</button>';
            bEl.querySelector('div').innerHTML = '🤖 ' + (d.tool || 'AI') + ' | ⏱️ ' + elapsed + 's | 💰 0.00 ₪ ' + fuBtn;
            renderBubbleContent(bEl);
          }
        } else {
          window.appendRoleMsg(rId, 'assistant', headerMeta + rawAns);
        }
      } catch (e) { clearInterval(roleIv); liveTimerDiv.remove(); window.appendRoleMsg(rId, 'assistant', '❌ ' + e.message); }
      return;
    }
    window.appendRoleMsg(rId, 'user', txt);
    if (typeof origRun === 'function') {
      await origRun();
      const last = chatThread.lastElementChild;
      if (last) {
        let msgs = JSON.parse(localStorage.getItem(window.getRoleChatKey(rId)) || '[]');
        if (!msgs.length || msgs[msgs.length - 1].role === 'user') {
          const metaEl = last.firstElementChild; const bodyEl = last.querySelector('.bubble-body'); msgs.push({ role: 'assistant', meta: metaEl ? metaEl.innerText.replace(/\u05d4\u05e1\u05ea\u05e8.*|\u05db\u05dc\u05d5\u05dc.*/g,'').trim() : '', text: bodyEl ? bodyEl.innerText : last.textContent, ts: Date.now() });
          localStorage.setItem(window.getRoleChatKey(rId), JSON.stringify(msgs.slice(-60)));
        }
      }
    }
  };

  const roleSel = document.getElementById('activeRoleSelector');
  if (roleSel) {
    const oldChange = roleSel.onchange;
    roleSel.onchange = () => {
      if (typeof oldChange === 'function') oldChange();
      const rObj = (window._orgData.roles || []).find(r => r.id === roleSel.value);
      const h3 = mainDiv.querySelector('h3');
      if (h3) h3.textContent = rObj ? '🎭 ערוץ עבודה: ' + rObj.roleName : '💬 ערוץ עבודה אוניברסלי';
      window.loadRoleHistory(roleSel.value);
    };
    roleSel.onchange();
  }
};
setTimeout(window.initUnifiedWorkspace, 450);


// --- Deduplicate Tools & Connection Buttons ---
setTimeout(() => {
  const mainDiv = document.getElementById('main');
  if (!mainDiv) return;
  const provPanel = document.getElementById('provPanel');
  const provCard = provPanel ? provPanel.closest('.card') : null;
  const provHeader = provCard ? provCard.firstElementChild : null;

  // Move "+ חבר כלי חדש (WF)" into the Tools card header and remove bottom duplicate buttons
  Array.from(mainDiv.querySelectorAll('button')).forEach(btn => {
    const txt = (btn.textContent || '').trim();
    if (txt.includes('חבר כלי חדש')) {
      if (provHeader && !provHeader.querySelector('.moved-add-tool')) {
        btn.classList.add('moved-add-tool');
        btn.style.cssText = 'background:#065f46;color:#6ee7b7;border:1px solid #10b981;border-radius:8px;padding:4px 12px;font-size:0.82rem;cursor:pointer;margin-right:8px;width:auto;';
        provHeader.insertBefore(btn, provHeader.lastElementChild);
      } else if (!btn.classList.contains('moved-add-tool')) {
        btn.remove();
      }
    } else if (txt.includes('הגדרות חיבור')) {
      const parentBox = btn.closest('.card') || btn.parentElement;
      if (parentBox && parentBox !== provCard && parentBox.id !== 'main') {
        parentBox.style.display = 'none';
      } else {
        btn.style.display = 'none';
      }
    }
  });
}, 500);














// --- Global Tool & Vault Connector Wizard ---
window.openFocusedToolWizard = function(isAdd, targetName = '') {
  const old = document.getElementById('globalToolWizard');
  if (old) old.remove();
  const presets = [
    { key: 'OPENAI_API_KEY', name: 'OpenAI / ChatGPT API', adapter: 'api-adapter', portal: atob('aHR0cHM6Ly9wbGF0Zm9ybS5vcGVuYWkuY29tL2FwaS1rZXlz') },
    { key: 'ANTHROPIC_API_KEY', name: 'Anthropic / Claude API', adapter: 'api-adapter', portal: atob('aHR0cHM6Ly9jb25zb2xlLmFudGhyb3BpYy5jb20vc2V0dGluZ3Mva2V5cw==') },
    { key: 'GROQ_API_KEY', name: 'Groq', adapter: 'api-adapter', portal: atob('aHR0cHM6Ly9jb25zb2xlLmdyb3EuY29tL2tleXM=') },
    { key: 'GEMINI_API_KEY', name: 'Google AI (Gemini 3.5 Flash-Lite)', adapter: 'api-adapter', portal: atob('aHR0cHM6Ly9haXN0dWRpby5nb29nbGUuY29tL2FwcC9hcGlrZXk=') },
    { key: 'OLLAMA_LOCAL', name: 'Ollama Local (100% מקומי)', adapter: 'local-ollama', portal: 'https://ollama.com' },
    { key: 'GITHUB_TOKEN', name: 'GitHub + Cloud CI/CD', adapter: 'github-sync', portal: atob('aHR0cHM6Ly9naXRodWIuY29tL3NldHRpbmdzL3Rva2Vucy9uZXc/c2NvcGVzPXJlcG8mZGVzY3JpcHRpb249QUlfTElGRV9PU19LSVQ=') },
    { key: 'CUSTOM', name: 'כלי מותאם אישית (Web / MCP)', adapter: 'web-agent', portal: '' }
  ];
  const mObj = targetName ? (presets.find(x => targetName.toLowerCase().includes(x.name.split(' ')[0].toLowerCase())) || { key: 'CUSTOM', name: targetName, adapter: 'web-agent', portal: '' }) : null;
  const selHtml = mObj
    ? '<input type="hidden" id="gtwPreset" value="' + mObj.key + '|' + mObj.name + '|' + mObj.adapter + '|' + mObj.portal + '">'
    : '<select id="gtwPreset" onchange="window.onGtwChange()" style="padding:9px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;">' + presets.map(x => '<option value="' + x.key + '|' + x.name + '|' + x.adapter + '|' + x.portal + '">' + x.name + '</option>').join('') + '</select>';
  const m = document.createElement('div');
  m.id = 'globalToolWizard';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
  m.innerHTML = '<div style="background:#1e293b;border:2px solid #10b981;border-radius:14px;width:94vw;max-width:580px;padding:22px;color:#f8fafc;display:flex;flex-direction:column;gap:12px;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;"><h3 style="margin:0;color:#34d399;">🔌 ' + (mObj ? mObj.name : 'חיבור כלי חדש') + '</h3><button type="button" id="gtwCloseBtn" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;">✕</button></div>' +
    selHtml +
    '<div id="gtwOllamaInfo" style="display:none;padding:4px 2px;font-size:0.92rem;line-height:1.5;color:#e2e8f0;">💻 התקן והפעל את Ollama על המחשב (פורט 11434) ולחץ על "אמת וחבר".</div>' +
    '<button type="button" id="gtwPortalBtn" onclick="window.handleGtwAction()" class="btn btn-primary" style="background:#1d4ed8;padding:9px;">🌐 פתח דף הפקת מפתח / הורדה</button>' +
    '<input id="gtwCustomName" value="' + (mObj && mObj.key === 'CUSTOM' ? mObj.name : '') + '" placeholder="שם הכלי..." style="display:none;padding:9px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;">' +
    '<div id="gtwSecretRow" style="display:flex;gap:6px;"><button type="button" onclick="window.pasteGtwSecret()" class="btn btn-secondary" style="width:auto;padding:0 14px;">📋 הדבק</button><input id="gtwSecret" type="password" placeholder="הדבק API Key / Token..." style="flex:1;padding:9px;border-radius:8px;background:#0f172a;color:#34d399;border:1px solid #10b981;direction:ltr;"></div>' +
    '<button type="button" onclick="window.saveGtwTool()" class="btn btn-success">✔ אמת וחבר למערכת</button></div>';
  document.body.appendChild(m);
  document.getElementById('gtwCloseBtn').onclick = () => m.remove();
  window.onGtwChange();
};
window.onGtwChange = function() {
  const [k, , , u] = (document.getElementById('gtwPreset')?.value || '').split('|');
  document.getElementById('gtwCustomName').style.display = k === 'CUSTOM' ? 'block' : 'none';
  document.getElementById('gtwSecretRow').style.display = (k === 'CUSTOM' || k === 'OLLAMA_LOCAL') ? 'none' : 'flex';
  document.getElementById('gtwOllamaInfo').style.display = k === 'OLLAMA_LOCAL' ? 'block' : 'none';
  const pb = document.getElementById('gtwPortalBtn');
  pb.style.display = u ? 'block' : 'none';
  pb.textContent = k === 'OLLAMA_LOCAL' ? '📥 הורד Ollama למחשב' : '🌐 פתח דף הפקת מפתח / Token';
};
window.openGtwPortal = () => { const u = (document.getElementById('gtwPreset')?.value || '').split('|')[3]; if (u) window.open(u, '_blank', 'noopener,noreferrer'); };
window.pasteGtwSecret = async () => { const i = document.getElementById('gtwSecret'); try { const t = await navigator.clipboard.readText(); if (t && i) { i.value = t.trim(); return; } } catch {} try { const d = await (await fetch('/api/clipboard')).json(); if (d.text && i) i.value = d.text.trim(); } catch {} };
window.saveGtwTool = async () => {
  const [k, pName, adp] = (document.getElementById('gtwPreset')?.value || '').split('|');
  const name = k === 'CUSTOM' ? (document.getElementById('gtwCustomName')?.value || '').trim() : pName;
  const apiKey = (document.getElementById('gtwSecret')?.value || '').trim();
  if (!name) return;
  const ep = (k !== 'CUSTOM' && k !== 'OLLAMA_LOCAL' && apiKey) ? '/api/key' : '/api/providers';
  const body = ep === '/api/key' ? { keyName: k, apiKey, providerName: name, role: 'כלי מערכת', adapter: adp } : { name, role: 'כלי מערכת', adapter: adp || 'web-agent', status: '🟢 מחובר' };
  await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  document.getElementById('globalToolWizard')?.remove();
  if (k === 'OLLAMA_LOCAL') { fetch('/api/ollama/install', { method: 'POST' }); if (window.notifySystem) window.notifySystem('progress', '🛡️ מתחיל הורדה אוטומטית של המודל הפרטי (gemma2:2b) ברקע...'); }
  if (typeof loadProviders === 'function') { await loadProviders(); if (typeof window.testAllProviders === 'function') window.testAllProviders(); }
};
setTimeout(() => { const b = document.querySelector('.moved-add-tool'); if (b) { b.removeAttribute('onclick'); b.onclick = e => { e?.stopPropagation(); e?.preventDefault(); window.openFocusedToolWizard(true, ''); }; } }, 700);
setInterval(() => {
  document.querySelectorAll('[id^="badge-"]').forEach(badge => {
    const row = badge.closest('tr'); if (!row) return;
    const isErr = (badge.textContent || '').includes('❌');
    let fb = row.querySelector('.btn-quick-connect');
    if (isErr && !fb) {
      const tName = (row.children[1]?.textContent || '').replace('↗', '').trim();
      fb = document.createElement('button'); fb.type = 'button'; fb.className = 'btn-quick-connect'; fb.textContent = '🔌 חבר כלי';
      fb.style.cssText = 'background:#065f46;color:#6ee7b7;border:1px solid #10b981;border-radius:6px;padding:2px 8px;font-size:0.74rem;cursor:pointer;margin-right:6px;font-weight:bold;';
      fb.onclick = e => { e.stopPropagation(); window.openFocusedToolWizard(true, tName); };
      badge.parentNode.appendChild(fb);
    } else if (!isErr && fb) fb.remove();
  });
}, 600);


// --- One-Click Ollama Auto-Installer & Prominent Local Privacy Badge ---
window.handleGtwAction = async function() {
  const [k, , , u] = (document.getElementById('gtwPreset')?.value || '').split('|');
  if (k === 'OLLAMA_LOCAL') {
    if (window.notifySystem) window.notifySystem('start', '🚀 מתחיל התקנה אוטומטית של מודל מקומי ברקע...');
    await fetch('/api/ollama/install', { method: 'POST' });
    setTimeout(() => {
      if (window.notifySystem) window.notifySystem('progress', '⏳ מוריד מודל פרטי למחשב (gemma2:2b)... זה יקח כ-2 דקות.');
    }, 1500);
    return;
  }
  if (u) window.open(u, '_blank', 'noopener,noreferrer');
};

setTimeout(() => {
  const banner = document.getElementById('activeRoleBanner');
  if (!banner || document.getElementById('localPrivacyBadge')) return;
  const badge = document.createElement('div');
  badge.id = 'localPrivacyBadge';
  badge.style.cssText = 'width:100%;margin-top:6px;padding:7px 14px;border-radius:8px;font-size:0.86rem;font-weight:bold;text-align:center;';
  banner.parentNode.insertBefore(badge, banner.nextSibling);

  async function refreshPrivacyBadge() {
    try {
      const provs = await (await fetch('/api/providers')).json();
      const ollama = provs.find(p => (p.name || '').toLowerCase().includes('ollama'));
      const ollamaActive = ollama && !(ollama.status || '').includes('מושבת');
      const r = await fetch('/api/providers/test', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ id: ollama?.id || 'TOOL-04' }) });
      const tst = await r.json();
      if (ollamaActive && tst.ok) {
        badge.style.cssText = 'width:100%;margin-top:6px;padding:8px 14px;border-radius:8px;font-size:0.88rem;font-weight:bold;text-align:center;background:rgba(6,95,70,0.45);border:1px solid #10b981;color:#6ee7b7;';
        badge.innerHTML = '🛡️ <b>מצב מקומי מאובטח (100% פרטיות):</b> הכל רץ על המחשב שלך — שום מידע לא נשלח לאף חברה!';
      } else {
        badge.style.cssText = 'width:100%;margin-top:6px;padding:7px 14px;border-radius:8px;font-size:0.84rem;text-align:center;background:rgba(30,41,59,0.7);border:1px solid #475569;color:#93c5fd;';
        badge.innerHTML = '☁️ עובד על מודלי ענן מהירים | <a href="#" onclick="event.preventDefault();window.openFocusedToolWizard(true, \'Ollama Local\');" style="color:#34d399;text-decoration:underline;font-weight:bold;">🛡️ הפעל מודל מקומי לפרטיות מלאה בלחיצה</a>';
      }
    } catch {}
  }
  refreshPrivacyBadge();
}, 1100);


// --- Friendly Guided Action Runner (No-Code Terminal Alternative) ---
window.runGuidedCmd = async function(cmd, outputBoxId) {
  if (window.notifySystem) window.notifySystem('start', '▶️ מריץ פעולה במערכת...');
  const outEl = outputBoxId ? document.getElementById(outputBoxId) : null;
  if (outEl) { outEl.style.display = 'block'; outEl.textContent = '⏳ מבצע...'; }
  try {
    const res = await fetch('/api/exec-guided', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ cmd })
    });
    const d = await res.json();
    if (outEl) outEl.textContent = d.output || '';
    if (window.notifySystem) window.notifySystem(d.ok ? 'success' : 'error', d.ok ? '✅ הפעולה הושלמה בהצלחה' : '⚠️ הפעולה הסתיימה עם הערה');
    return d;
  } catch (e) {
    if (outEl) outEl.textContent = e.message;
    if (window.notifySystem) window.notifySystem('error', '❌ ' + e.message);
  }
};

window.openFriendlyRunner = function() {
  let m = document.getElementById('friendlyRunnerModal');
  if (m) m.remove();
  m = document.createElement('div');
  m.id = 'friendlyRunnerModal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
  m.innerHTML = '<div style="background:#1e293b;border:2px solid #38bdf8;border-radius:14px;width:94vw;max-width:600px;padding:22px;color:#f8fafc;display:flex;flex-direction:column;gap:12px;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;"><h3 style="margin:0;color:#38bdf8;">⚡ מריץ פעולות ידידותי (ללא צורך ב-VS Code)</h3><button onclick="this.closest(\'#friendlyRunnerModal\').remove()" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;">✕</button></div>' +
    '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
    '<button type="button" onclick="window.runGuidedCmd(\'ollama pull gemma2:2b\', \'frOutBox\')" class="btn btn-success" style="width:auto;padding:7px 14px;font-size:0.85rem;">🛡️ התקן מודל פרטי (gemma2:2b)</button>' +
    '<button type="button" onclick="window.runGuidedCmd(\'ollama list\', \'frOutBox\')" class="btn btn-secondary" style="width:auto;padding:7px 14px;font-size:0.85rem;">📋 הצג מודלים מותקנים</button>' +
    '<button type="button" onclick="window.runGuidedCmd(\'git status -s\', \'frOutBox\')" class="btn btn-secondary" style="width:auto;padding:7px 14px;font-size:0.85rem;">🔍 בדוק סטטוס קבצים</button></div>' +
    '<div style="display:flex;gap:8px;"><input id="frCustomCmd" placeholder="או הדבק כאן פקודה להרצה ישירה..." style="flex:1;padding:9px;border-radius:8px;background:#0f172a;color:#38bdf8;border:1px solid #475569;direction:ltr;">' +
    '<button type="button" onclick="window.runGuidedCmd(document.getElementById(\'frCustomCmd\').value, \'frOutBox\')" class="btn btn-primary" style="width:auto;padding:0 16px;">▶️ הרץ</button></div>' +
    '<pre id="frOutBox" style="display:none;background:#0b1120;border:1px solid #334155;border-radius:8px;padding:12px;color:#6ee7b7;font-size:0.84rem;max-height:220px;overflow-y:auto;direction:ltr;text-align:left;white-space:pre-wrap;"></pre></div>';
  document.body.appendChild(m);
};

setTimeout(() => {
  const st = document.getElementById('connStatus');
  if (st && !document.getElementById('btnFriendlyRunner')) {
    const b = document.createElement('button');
    b.id = 'btnFriendlyRunner';
    b.type = 'button';
    b.textContent = '⚡ מריץ פעולות';
    b.style.cssText = 'background:#0f172a;color:#38bdf8;border:1px solid #0284c7;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:6px;font-weight:bold;';
    b.onclick = window.openFriendlyRunner;
    st.parentNode.appendChild(b);
  }
}, 900);

2

// --- Immediate Auto-Detection of Installed Ollama in Wizard ---
window.checkOllamaInWizard = async function() {
  const m = document.getElementById('globalToolWizard');
  const k = (document.getElementById('gtwPreset')?.value || '').split('|')[0];
  if (!m || k !== 'OLLAMA_LOCAL') return;
  try {
    const r = await (await fetch('/api/providers/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 'TOOL-04' })
    })).json();
    if (r.ok) {
      const pb = document.getElementById('gtwPortalBtn');
      if (pb) pb.style.display = 'none';
      const inf = document.getElementById('gtwOllamaInfo');
      if (inf) {
        inf.style.color = '#6ee7b7';
        inf.innerHTML = '✅ <b>מנוע Ollama כבר מותקן ופועל במחשב שלך!</b> לחץ כעת לחיבור ואימות מול המערכת:';
      }
    }
  } catch {}
};

const origOnGtw = window.onGtwChange;
window.onGtwChange = function() {
  if (typeof origOnGtw === 'function') origOnGtw();
  window.checkOllamaInWizard();
};
setInterval(window.checkOllamaInWizard, 2000);

setTimeout(()=>{const b=document.getElementById('btnFriendlyRunner'),lb=document.getElementById('btnToggleApLog');if(b&&lb)lb.parentNode.insertBefore(b,lb.nextSibling);setInterval(()=>{const b2=document.getElementById('btnFriendlyRunner');if(b2)b2.style.display=(localStorage.getItem('lifeos_view_mode')==='personal')?'none':'inline-block';},500);},1200);
setTimeout(()=>{const b=document.getElementById('btnFriendlyRunner'),lb=document.getElementById('btnToggleApLog');if(b&&lb)lb.parentNode.insertBefore(b,lb.nextSibling);setInterval(()=>{const b2=document.getElementById('btnFriendlyRunner');if(b2)b2.style.display=(localStorage.getItem('lifeos_view_mode')==='personal')?'none':'inline-block';},500);},1200);

// --- Interactive Privacy Mode Switcher (Network vs 100% Local-Only) & Action Runner Placement ---
setTimeout(() => {
  const badge = document.getElementById('localPrivacyBadge');
  if (badge) {
    window.setPrivacyRoutingMode = function(mode) {
      localStorage.setItem('lifeos_privacy_routing', mode);
      if (mode === 'local') {
        badge.style.cssText = 'width:100%;margin-top:6px;padding:7px 14px;border-radius:8px;font-size:0.86rem;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;background:rgba(6,95,70,0.5);border:1px solid #10b981;color:#6ee7b7;';
        badge.innerHTML = '<span>🛡️ <b>מצב מקומי בלבד (100% פרטיות):</b> גישה לענן חסומה — הכל רץ על המחשב שלך!</span>' +
          '<button type="button" onclick="window.setPrivacyRoutingMode(\'network\')" style="background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:6px;padding:3px 10px;font-size:0.8rem;cursor:pointer;">☁️ עבור למצב רשת (מהיר)</button>';
      } else {
        badge.style.cssText = 'width:100%;margin-top:6px;padding:7px 14px;border-radius:8px;font-size:0.86rem;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;background:rgba(30,41,59,0.85);border:1px solid #3b82f6;color:#93c5fd;';
        badge.innerHTML = '<span>☁️ <b>מצב רשת וענן (היברידי):</b> משתמש במודלי ענן ומקומי לביצועים מירביים</span>' +
          '<button type="button" onclick="window.setPrivacyRoutingMode(\'local\')" style="background:#065f46;color:#6ee7b7;border:1px solid #10b981;border-radius:6px;padding:3px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;">🛡️ נעל למצב מקומי בלבד</button>';
      }
    };
    window.setPrivacyRoutingMode(localStorage.getItem('lifeos_privacy_routing') || 'network');
  }

  // Ensure Action Runner button sits clearly in the Enterprise Control Bar in System mode
  const bar = document.getElementById('enterpriseControlBar');
  let runnerBtn = document.getElementById('btnFriendlyRunner');
  if (bar && !runnerBtn && typeof window.openFriendlyRunner === 'function') {
    runnerBtn = document.createElement('button');
    runnerBtn.id = 'btnFriendlyRunner';
    runnerBtn.type = 'button';
    runnerBtn.textContent = '⚡ מריץ פעולות';
    runnerBtn.style.cssText = 'background:#0f172a;color:#38bdf8;border:1px solid #0284c7;border-radius:8px;padding:5px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;';
    runnerBtn.onclick = window.openFriendlyRunner;
    bar.appendChild(runnerBtn);
  }
}, 1400);


// --- Sync Providers Table Visual & Functional Pause State in Local-Only Mode ---
(function() {
  const origSetMode = window.setPrivacyRoutingMode;
  window.setPrivacyRoutingMode = function(mode) {
    if (typeof origSetMode === 'function') origSetMode(mode);
    if (typeof loadProviders === "function") loadProviders(); else applyPrivacyTableState(mode);
  };

  window.applyPrivacyTableState = function(mode) {
    const isLocal = (mode || localStorage.getItem('lifeos_privacy_routing')) === 'local';
    const tbody = document.getElementById('providersBody');
    if (!tbody) return;
    Array.from(tbody.querySelectorAll('tr')).forEach(tr => {
      const nameCell = tr.children[1];
      if (!nameCell) return;
      const nameTxt = (nameCell.textContent || '').toLowerCase();
      const isLocalTool = nameTxt.includes('ollama') || nameTxt.includes('local node') || nameTxt.includes('vs code');
      const statusCell = tr.children[5];
      if (!statusCell) return;
      const statusSpan = statusCell.querySelector('span');
      if (isLocal && !isLocalTool) {
        tr.style.opacity = '0.45';
        if (statusSpan && !statusSpan.dataset.origStatus) {
          statusSpan.dataset.origStatus = statusSpan.innerHTML;
          statusSpan.dataset.origColor = statusSpan.style.color;
        }
        if (statusSpan) {
          statusSpan.style.color = '#f59e0b';
          statusSpan.textContent = '⏸️ מושהה (מצב מקומי)';
        }
      } else {
        tr.style.opacity = '1';
        if (statusSpan && statusSpan.dataset.origStatus) {
          statusSpan.innerHTML = statusSpan.dataset.origStatus;
          statusSpan.style.color = statusSpan.dataset.origColor || '#10b981';
          delete statusSpan.dataset.origStatus;
        }
      }
    });
  };

  if (typeof window.loadProviders === 'function') {
    const origLoad = window.loadProviders;
    window.loadProviders = async function() {
      await origLoad();
      window.applyPrivacyTableState();
    };
  }
  setTimeout(() => window.applyPrivacyTableState(), 1600);
})();


// --- Align Providers Toolbar Controls to Uniform Height & Intuitive Layout ---
setTimeout(() => {
  const provPanel = document.getElementById('provPanel');
  const viewSel = document.getElementById('provViewMode');
  const stSel = document.getElementById('provFilterStatus');
  const searchInp = document.getElementById('provSearch');
  const addBtn = document.querySelector('.moved-add-tool');
  if (!provPanel || !viewSel) return;

  const toolbar = viewSel.parentElement;
  toolbar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:12px;background:rgba(15,23,42,0.6);padding:8px 10px;border-radius:10px;border:1px solid #334155;';

  // Set default filter to active if not manually changed
  if (stSel && !stSel.dataset.initActive) {
    stSel.value = 'all';
    stSel.dataset.initActive = '1';
    if (typeof loadProviders === 'function') loadProviders();
  }

  const ctrlStyle = 'height:36px;box-sizing:border-box;padding:0 12px;border-radius:8px;font-size:0.85rem;margin:0;display:inline-flex;align-items:center;';
  [viewSel, stSel, searchInp].forEach(el => {
    if (!el) return;
    el.style.height = '36px';
    el.style.margin = '0';
    el.style.boxSizing = 'border-box';
    el.style.borderRadius = '8px';
  });

  // Style all buttons inside toolbar uniformly and move "+ חבר כלי חדש" into the toolbar's left side
  Array.from(toolbar.querySelectorAll('button')).forEach(b => {
    b.style.cssText += ctrlStyle;
  });

  if (addBtn) {
    addBtn.style.cssText = ctrlStyle + 'background:#059669;color:#fff;border:1px solid #10b981;font-weight:bold;cursor:pointer;';
    toolbar.appendChild(addBtn);
  }
}, 850);






// --- Strict Local-Only Interception in Unified Chat ---
(function() {
  const prevRun = window.runTask;
  let isBusy = false;
  window.runTask = async function() {
    const isLocal = localStorage.getItem('lifeos_privacy_routing') === 'local';
    if (isLocal) {
      if (isBusy) return;
      const inp = document.getElementById('taskInput');
      const txt = (inp?.value || '').trim();
      if (!txt) return;
      isBusy = true;
      const rId = document.getElementById('activeRoleSelector')?.value || '';
      inp.value = '';
      if (window.appendRoleMsg) window.appendRoleMsg(rId, 'user', txt);
      const chatThread = document.getElementById('chatThread');
      const loader = document.createElement('div');
      loader.style.cssText = 'align-self:flex-end;padding:12px 16px;border-radius:12px;background:#1e293b;color:#34d399;border:1px solid #10b981;font-size:0.9rem;';
      loader.textContent = '🛡️ מעבד במודל מקומי (100% פרטי)...';
      if (chatThread) { chatThread.appendChild(loader); chatThread.scrollTop = chatThread.scrollHeight; }
      try {
        const res = await fetch('/api/run', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: txt, localOnlyMode: true })
        });
        const d = await res.json();
        loader.remove();
        const ans = d.result || d.output || d.error || 'אין תשובה מקומית';
        if (window.appendRoleMsg) window.appendRoleMsg(rId, 'assistant', (d.tool || 'Ollama Local') + '\n' + ans);
      } catch (e) {
        loader.remove();
        if (window.appendRoleMsg) window.appendRoleMsg(rId, 'assistant', '❌ ' + e.message);
      } finally {
        isBusy = false;
      }
      return;
    }
    if (typeof prevRun === 'function') return prevRun.apply(this, arguments);
  };
})();


// --- 3-Tier Privacy & Routing Architecture (Local | Hybrid Isolated | Network) ---
window.showPrivacyGuideModal = function() {
  document.getElementById('privacyGuideModal')?.remove();
  const m = document.createElement('div');
  m.id = 'privacyGuideModal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
  m.innerHTML = '<div style="background:#1e293b;border:2px solid #38bdf8;border-radius:16px;width:94vw;max-width:680px;padding:24px;color:#f8fafc;line-height:1.6;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">' +
    '<h3 style="margin:0;color:#38bdf8;font-size:1.2rem;">🛡️ מדריך מצבי פרטיות וניתוב במערכת</h3>' +
    '<button onclick="this.closest(\'#privacyGuideModal\').remove()" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;">✕</button></div>' +
    '<div style="display:flex;flex-direction:column;gap:12px;font-size:0.9rem;">' +
    '<div style="background:#064e3b;border:1px solid #10b981;padding:12px;border-radius:10px;"><b>🛡️ 1. מצב מקומי בלבד (100% אופליין):</b><br>• <b>איך זה עובד:</b> הכל רץ על Ollama במחשב שלך. גישה לרשת חסומה לחלוטין.<br>• <b>תועלת:</b> פרטיות מוחלטת למסמכים רפואיים, בנקאיים ומשפטיים. (ללא חיפוש באינטרנט).</div>' +
    '<div style="background:#1e3a8a;border:1px solid #3b82f6;padding:12px;border-radius:10px;"><b>⚖️ 2. מצב היברידי ממודר (מומלץ — פרטיות + רשת):</b><br>• <b>איך זה עובד:</b> המערכת מסירה אוטומטית פרטים מזהים (שמות, ת.ז, טלפונים, קבצי MY_DATA) לפני יציאה לרשת, ושולחת רק שאלה אנונימית למודל פתוח.<br>• <b>תועלת:</b> מקבלים מידע עדכני מהרשת בלי לחשוף את המידע האישי שלך!</div>' +
    '<div style="background:#0f172a;border:1px solid #475569;padding:12px;border-radius:10px;"><b>☁️ 3. מצב רשת מלא (מהיר):</b><br>• <b>איך זה עובד:</b> חיבור ישיר למודלי ענן עם הקשר מלא.<br>• <b>תועלת:</b> מהירות ויכולות ניתוח מרביות למשימות כלליות ופיתוח.</div></div></div>';
  document.body.appendChild(m);
};

window.setPrivacyRoutingMode = function(mode) {
  localStorage.setItem('lifeos_privacy_routing', mode);
  const badge = document.getElementById('localPrivacyBadge');
  if (badge) {
    const mkBtn = (id, label, active) => '<button type="button" onclick="window.setPrivacyRoutingMode(\'' + id + '\')" style="padding:3px 10px;border-radius:6px;font-size:0.8rem;cursor:pointer;border:1px solid ' + (active ? '#38bdf8' : '#475569') + ';background:' + (active ? '#0284c7' : '#1e293b') + ';color:#fff;font-weight:' + (active ? 'bold' : 'normal') + ';">' + label + '</button>';
    const infoBtn = '<button type="button" onclick="window.showPrivacyGuideModal()" title="מה ההבדל בין המצבים?" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid #38bdf8;border-radius:99px;padding:2px 9px;font-size:0.78rem;cursor:pointer;">ℹ️ מה ההבדל?</button>';
    const desc = mode === 'local'
      ? '🛡️ <b>מצב מקומי בלבד (100% אופליין):</b> גישה לרשת חסומה.'
      : (mode === 'hybrid'
        ? '⚖️ <b>מצב היברידי ממודר:</b> פרטים אישיים מוסתרים לפני יציאה לרשת.'
        : '☁️ <b>מצב רשת מלא:</b> חיבור ישיר למודלי ענן לביצועים מרביים.');
    badge.style.cssText = 'width:100%;margin-top:6px;padding:7px 14px;border-radius:8px;font-size:0.84rem;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;background:rgba(15,23,42,0.9);border:1px solid #334155;color:#e2e8f0;';
    badge.innerHTML = '<span>' + desc + '</span>' +
      mkBtn('local', '🛡️ מקומי', mode === 'local') +
      mkBtn('hybrid', '⚖️ היברידי ממודר', mode === 'hybrid') +
      mkBtn('network', '☁️ רשת מלא', mode === 'network') + infoBtn;
  }
  if (typeof window.syncProvHeaderBtn === 'function') window.syncProvHeaderBtn();
  if (typeof loadProviders === 'function') loadProviders();
};

setTimeout(() => window.setPrivacyRoutingMode(localStorage.getItem('lifeos_privacy_routing') || 'hybrid'), 1500);


// --- Enforce 3-Tier Privacy Mode Bar (Local | Hybrid Isolated | Full Network) ---
setTimeout(() => {
  const badge = document.getElementById('localPrivacyBadge');
  if (!badge) return;
  window.applyThreeTierBar = function(mode) {
    localStorage.setItem('lifeos_privacy_routing', mode);
    const mkBtn = (id, label, active) => '<button type="button" onclick="window.applyThreeTierBar(\'' + id + '\')" style="padding:4px 11px;border-radius:7px;font-size:0.82rem;cursor:pointer;border:1px solid ' + (active ? '#38bdf8' : '#475569') + ';background:' + (active ? '#0284c7' : '#1e293b') + ';color:#fff;font-weight:' + (active ? 'bold' : 'normal') + ';">' + label + '</button>';
    const infoBtn = '<button type="button" onclick="window.showPrivacyGuideModal()" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid #38bdf8;border-radius:99px;padding:3px 10px;font-size:0.78rem;cursor:pointer;">ℹ️ מה ההבדל?</button>';
    const desc = mode === 'local'
      ? '🛡️ <b>מצב מקומי בלבד (100% אופליין):</b> גישה לרשת חסומה.'
      : (mode === 'hybrid'
        ? '⚖️ <b>מצב היברידי ממודר:</b> פרטים אישיים מוסתרים לפני יציאה לרשת.'
        : '☁️ <b>מצב רשת מלא:</b> חיבור ישיר למודלי ענן לביצועים מרביים.');
    badge.style.cssText = 'width:100%;margin-top:6px;padding:8px 14px;border-radius:8px;font-size:0.84rem;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;background:rgba(15,23,42,0.92);border:1px solid #334155;color:#e2e8f0;';
    badge.innerHTML = '<span>' + desc + '</span>' +
      mkBtn('local', '🛡️ מקומי', mode === 'local') +
      mkBtn('hybrid', '⚖️ היברידי ממודר', mode === 'hybrid') +
      mkBtn('network', '☁️ רשת מלא', mode === 'network') + infoBtn;
    if (typeof window.syncProvHeaderBtn === 'function') window.syncProvHeaderBtn();
    if (typeof loadProviders === 'function') loadProviders();
  };
  window.applyThreeTierBar(localStorage.getItem('lifeos_privacy_routing') || 'hybrid');
}, 1850);


// --- Pin Friendly Action Runner Button Permanently at Top-Left ---
setTimeout(() => {
  let b = document.getElementById('btnFriendlyRunner');
  if (!b) {
    b = document.createElement('button');
    b.id = 'btnFriendlyRunner';
    b.type = 'button';
    b.textContent = '⚡ מריץ פעולות';
    b.onclick = () => { if (typeof window.openFriendlyRunner === 'function') window.openFriendlyRunner(); };
    document.body.appendChild(b);
  } else if (b.parentNode !== document.body) {
    document.body.appendChild(b);
  }
  b.style.cssText = 'position:fixed;top:18px;left:22px;z-index:99990;background:#0f172a;color:#38bdf8;border:1px solid #0284c7;border-radius:10px;padding:7px 14px;font-size:0.84rem;cursor:pointer;font-weight:bold;box-shadow:0 4px 14px rgba(0,0,0,0.45);display:inline-flex;align-items:center;gap:6px;';
}, 1500);


// --- Docked Left-Side Friendly Action Runner Panel Next to Chat ---
setTimeout(() => {
  // Remove old floating button if present
  document.getElementById('btnFriendlyRunner')?.remove();

  const chatThread = document.getElementById('chatThread');
  const chatCard = chatThread ? chatThread.closest('.card') : null;
  if (!chatCard || document.getElementById('dockedActionRunner')) return;

  // Wrap chatCard in a 2-column flex row (Right: Chat 70%, Left: Action Runner 30%)
  const rowWrap = document.createElement('div');
  rowWrap.id = 'workspaceSplitRow';
  rowWrap.style.cssText = 'display:flex;gap:14px;align-items:stretch;width:100%;margin-bottom:14px;';
  chatCard.parentNode.insertBefore(rowWrap, chatCard);
  chatCard.style.flex = '1 1 70%';
  chatCard.style.margin = '0';
  rowWrap.appendChild(chatCard);

  const runnerPanel = document.createElement('div');
  runnerPanel.id = 'dockedActionRunner';
  runnerPanel.className = 'card';
  runnerPanel.style.cssText = 'flex:0 0 340px;max-width:360px;margin:0;display:flex;flex-direction:column;gap:10px;background:#0f172a;border:1px solid #1e293b;padding:16px;';
  runnerPanel.innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">' +
      '<h3 style="margin:0;color:#38bdf8;font-size:1rem;">⚡ מריץ פעולות מהיר</h3>' +
      '<button type="button" onclick="const b=document.getElementById(\'dockedRunnerBody\');const p=document.getElementById(\'dockedActionRunner\');const hide=b.style.display!==\'none\';b.style.display=hide?\'none\':\'flex\';p.style.flex=hide?\'0 0 46px\':\'0 0 340px\';" title="צמצם/הרחב" style="background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:6px;padding:2px 8px;cursor:pointer;font-size:0.8rem;">↔️</button>' +
    '</div>' +
    '<div id="dockedRunnerBody" style="display:flex;flex-direction:column;gap:9px;flex:1;">' +
      '<div style="font-size:0.8rem;color:#94a3b8;">פעולות מערכת בלחיצת כפתור (ללא צורך ב-VS Code):</div>' +
      '<button type="button" onclick="window.runGuidedCmd(\'ollama pull gemma2:2b\', \'dockedOutBox\')" class="btn btn-success" style="padding:8px 12px;font-size:0.84rem;text-align:right;">🛡️ התקן מודל פרטי (gemma2:2b)</button>' +
      '<button type="button" onclick="window.runGuidedCmd(\'ollama list\', \'dockedOutBox\')" class="btn btn-secondary" style="padding:7px 12px;font-size:0.84rem;text-align:right;">📋 הצג מודלים מותקנים</button>' +
      '<button type="button" onclick="window.runGuidedCmd(\'git status -s\', \'dockedOutBox\')" class="btn btn-secondary" style="padding:7px 12px;font-size:0.84rem;text-align:right;">🔍 בדוק סטטוס קבצים</button>' +
      '<div style="display:flex;gap:6px;margin-top:4px;">' +
        '<input id="dockedCmdInp" placeholder="הדבק פקודה..." style="flex:1;padding:7px 9px;border-radius:8px;background:#1e293b;color:#38bdf8;border:1px solid #334155;font-size:0.82rem;direction:ltr;">' +
        '<button type="button" onclick="window.runGuidedCmd(document.getElementById(\'dockedCmdInp\').value, \'dockedOutBox\')" class="btn btn-primary" style="width:auto;padding:0 12px;font-size:0.82rem;">▶️</button>' +
      '</div>' +
      '<pre id="dockedOutBox" style="flex:1;min-height:110px;max-height:240px;overflow-y:auto;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:10px;color:#6ee7b7;font-size:0.78rem;direction:ltr;text-align:left;white-space:pre-wrap;margin:0;">Ready...</pre>' +
    '</div>';

  rowWrap.appendChild(runnerPanel);
}, 1600);


// --- Upgrade Docked Action Runner: Live Timer, Clean ANSI Output, Copy & Send-to-Chat ---
(function() {
  const origRun = window.runGuidedCmd;
  window.runGuidedCmd = async function(cmd, outputBoxId) {
    const outEl = outputBoxId ? document.getElementById(outputBoxId) : null;
    const t0 = Date.now();
    let timerId = null;
    if (outEl) {
      outEl.style.display = 'block';
      outEl.textContent = '⏳ מבצע... 0.0s';
      timerId = setInterval(() => {
        outEl.textContent = '⏳ מבצע... ' + ((Date.now() - t0) / 1000).toFixed(1) + 's';
      }, 100);
    }
    try {
      const res = await origRun(cmd, null);
      if (timerId) clearInterval(timerId);
      const sec = ((Date.now() - t0) / 1000).toFixed(1);
      const cleanOut = String(res?.output || '')
        .replace(/\x1B\[[0-9;?]*[a-zA-Z]/g, '')
        .replace(/\[\?[0-9]+[hl]|\[[0-9]*[GKJ]/g, '')
        .replace(/\r/g, '\n')
        .split('\n').map(l => l.trim()).filter(Boolean).slice(-25).join('\n');
      if (outEl) {
        outEl.textContent = '✅ הושלם (' + sec + 's):\n' + (cleanOut || 'בוצע בהצלחה');
      }
      return res;
    } catch (e) {
      if (timerId) clearInterval(timerId);
      if (outEl) outEl.textContent = '❌ ' + e.message;
    }
  };

  setTimeout(() => {
    const panel = document.getElementById('dockedActionRunner');
    const outBox = document.getElementById('dockedOutBox');
    if (!panel || !outBox || document.getElementById('runnerActionToolbar')) return;

    // Larger, cleaner readable output font + selectable text
    outBox.style.fontSize = '0.9rem';
    outBox.style.lineHeight = '1.55';
    outBox.style.userSelect = 'text';

    // Interactive toolbar between input & output: Copy, Send-to-Chat, and Expand/Shrink width
    const bar = document.createElement('div');
    bar.id = 'runnerActionToolbar';
    bar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;';
    bar.innerHTML =
      '<button type="button" id="btnCopyRunnerOut" style="background:#1e293b;color:#e2e8f0;border:1px solid #475569;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;">📋 העתק פלט</button>' +
      '<button type="button" id="btnSendRunnerToChat" style="background:#1e3a8a;color:#93c5fd;border:1px solid #3b82f6;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;">💬 שלח לשיחה</button>' +
      '<button type="button" id="btnWidenRunner" style="background:#1e293b;color:#38bdf8;border:1px solid #0284c7;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;margin-right:auto;">◧ הרחב תצוגה</button>';
    outBox.parentNode.insertBefore(bar, outBox);

    document.getElementById('btnCopyRunnerOut').onclick = () => {
      navigator.clipboard?.writeText(outBox.textContent || '');
      if (window.notifySystem) window.notifySystem('success', '📋 הפלט הועתק ללוח!');
    };

    document.getElementById('btnSendRunnerToChat').onclick = () => {
      const inp = document.getElementById('taskInput');
      if (inp) {
        inp.value = 'נתח את פלט המערכת הבא:\n' + (outBox.textContent || '');
        inp.focus();
        if (window.notifySystem) window.notifySystem('start', '💬 הפלט הועבר לתיבת השיחה!');
      }
    };

    let wide = false;
    document.getElementById('btnWidenRunner').onclick = function() {
      wide = !wide;
      panel.style.flex = wide ? '0 0 54%' : '0 0 340px';
      panel.style.maxWidth = wide ? '56%' : '360px';
      this.textContent = wide ? '◨ כווץ תצוגה' : '◧ הרחב תצוגה';
    };
  }, 1800);
})();


// --- Auto-Attach One-Click "Run Action" Button to Any Code/Command Block Inside Chat ---
setInterval(() => {
  document.querySelectorAll('#chatThread pre, #chatThread code').forEach(el => {
    const txt = (el.textContent || '').trim();
    if (txt.length < 6 || txt.length > 1500 || el.dataset.hasRunBtn) return;
    if (!/^(node|git|ollama|npm|powershell|Start-Process)/i.test(txt)) return;
    el.dataset.hasRunBtn = '1';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '▶️ בצע פעולה זו עכשיו';
    btn.style.cssText = 'display:block;margin-top:8px;background:#059669;color:#fff;border:1px solid #10b981;border-radius:8px;padding:6px 14px;font-size:0.84rem;font-weight:bold;cursor:pointer;';
    btn.onclick = async () => {
      btn.disabled = true;
      btn.textContent = '⏳ מבצע...';
      const d = await window.runGuidedCmd(txt, 'dockedOutBox');
      btn.textContent = d?.ok ? '✅ בוצע בהצלחה!' : '⚠️ הסתיים עם הערה';
      btn.disabled = false;
    };
    el.parentNode.insertBefore(btn, el.nextSibling);
  });
}, 1000);




// --- Clean 2-Tab Side Utility Drawer (Scratchpad/Summary + System Commands) ---
window.rebuildActionCenterUI = function() {
  const panel = document.getElementById('dockedActionRunner');
  if (!panel) return;
  panel.innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">' +
      '<h3 style="margin:0;color:#38bdf8;font-size:0.98rem;">🧰 כלי עזר ופקודות צד</h3>' +
      '<div style="display:flex;gap:4px;">' +
        '<button type="button" id="btnWidenRunner" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:0.78rem;">◧ הרחב</button>' +
        '<button type="button" onclick="document.getElementById(\'btnToggleSideActions\')?.click()" style="background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:0.78rem;">✕</button>' +
      '</div>' +
    '</div>' +
    '<div style="display:flex;gap:6px;">' +
      '<button type="button" id="tabSideScratch" onclick="window.switchSideTab(\'scratch\')" style="flex:1;padding:6px;border-radius:7px;border:1px solid #38bdf8;background:#0284c7;color:#fff;font-size:0.82rem;font-weight:bold;cursor:pointer;">📄 סיכום ובדיקה בצד</button>' +
      '<button type="button" id="tabSideSys" onclick="window.switchSideTab(\'sys\')" style="flex:1;padding:6px;border-radius:7px;border:1px solid #475569;background:#1e293b;color:#cbd5e1;font-size:0.82rem;cursor:pointer;">⚙️ פקודות והתקנות</button>' +
    '</div>' +
    '<div id="sideTabScratchBody" style="display:flex;flex-direction:column;gap:8px;">' +
      '<textarea id="sideDocInput" rows="4" placeholder="הדבק כאן טקסט, מסמך או שאלה צדדית לסיכום ובדיקה מבלי לקטוע את השיחה..." style="width:100%;padding:8px;border-radius:8px;background:#1e293b;color:#f8fafc;border:1px solid #334155;font-size:0.84rem;resize:vertical;"></textarea>' +
      '<button type="button" onclick="window.runSideSummary()" class="btn btn-primary" style="width:100%;padding:7px;font-size:0.84rem;">✨ סכם / בדוק בצד</button>' +
    '</div>' +
    '<div id="sideTabSysBody" style="display:none;flex-direction:column;gap:8px;">' +
      '<div style="display:flex;gap:6px;"><input id="dockedCmdInp" placeholder="פקודת מערכת / התקנה..." style="flex:1;height:34px;padding:0 10px;border-radius:8px;background:#1e293b;color:#38bdf8;border:1px solid #334155;font-size:0.82rem;direction:ltr;"><button type="button" onclick="window.runGuidedCmd(document.getElementById(\'dockedCmdInp\').value, \'dockedOutBox\')" class="btn btn-primary" style="width:38px;height:34px;padding:0;">▶️</button></div>' +
      '<button type="button" onclick="window.runGuidedCmd(\'git add . && git commit -m "Quick Backup"\', \'dockedOutBox\')" class="btn btn-secondary" style="width:100%;padding:7px 10px;font-size:0.82rem;text-align:right;">💾 שמור גיבוי מערכת מיידי</button>' +
      '<button type="button" onclick="window.runGuidedCmd(\'node -c ENGINE/server.js && node -c ENGINE/dashboard.js\', \'dockedOutBox\')" class="btn btn-secondary" style="width:100%;padding:7px 10px;font-size:0.82rem;text-align:right;">✔ אמת תקינות קוד</button>' +
    '</div>' +
    '<div style="display:flex;flex-direction:column;flex:1;background:#020617;border:1px solid #1e293b;border-radius:10px;overflow:hidden;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 10px;background:#0f172a;border-bottom:1px solid #1e293b;">' +
        '<span style="font-size:0.76rem;color:#64748b;">תוצאה</span>' +
        '<div style="display:flex;gap:6px;">' +
          '<button type="button" onclick="navigator.clipboard?.writeText(document.getElementById(\'dockedOutBox\').textContent||\'\');if(window.notifySystem)window.notifySystem(\'success\',\'📋 הועתק!\');" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:5px;padding:2px 8px;font-size:0.75rem;cursor:pointer;">📋 העתק</button>' +
          '<button type="button" onclick="const i=document.getElementById(\'taskInput\');if(i){i.value=\'בהמשך לבדיקה הצדדית:\\n\'+(document.getElementById(\'dockedOutBox\').textContent||\'\');i.focus();}" style="background:#1e3a8a;color:#93c5fd;border:1px solid #3b82f6;border-radius:5px;padding:2px 8px;font-size:0.75rem;cursor:pointer;">💬 לשיחה</button>' +
        '</div>' +
      '</div>' +
      '<pre id="dockedOutBox" style="flex:1;min-height:110px;max-height:240px;overflow-y:auto;padding:10px;color:#e2e8f0;font-size:0.88rem;line-height:1.6;direction:rtl;text-align:right;white-space:pre-wrap;user-select:text;margin:0;">מוכן...</pre>' +
    '</div>';

  let wide = false;
  document.getElementById('btnWidenRunner').onclick = function() {
    wide = !wide;
    panel.style.flex = wide ? '0 0 54%' : '0 0 360px';
    panel.style.maxWidth = wide ? '56%' : '380px';
    this.textContent = wide ? '◨ כווץ' : '◧ הרחב';
  };
};

window.switchSideTab = function(tab) {
  const isScratch = tab === 'scratch';
  document.getElementById('sideTabScratchBody').style.display = isScratch ? 'flex' : 'none';
  document.getElementById('sideTabSysBody').style.display = isScratch ? 'none' : 'flex';
  document.getElementById('tabSideScratch').style.background = isScratch ? '#0284c7' : '#1e293b';
  document.getElementById('tabSideSys').style.background = isScratch ? '#1e293b' : '#0284c7';
};

window.runSideSummary = async function() {
  const txt = (document.getElementById('sideDocInput')?.value || '').trim();
  const out = document.getElementById('dockedOutBox');
  if (!txt || !out) return;
  out.textContent = '⏳ מסכם ובודק...';
  const isLocal = localStorage.getItem('lifeos_privacy_routing') === 'local';
  const res = await fetch('/api/run', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: 'סכם ונתח בקיצור ובבהירות את הטקסט הבא:\n' + txt, localOnlyMode: isLocal })
  });
  const d = await res.json();
  out.textContent = d.result || d.output || 'אין תוצאה';
};

setTimeout(() => {
  const panel = document.getElementById('dockedActionRunner');
  const chatCard = document.getElementById('chatThread')?.closest('.card');
  const chatHeader = chatCard?.firstElementChild;
  if (!panel || !chatHeader) return;
  panel.style.display = 'none';
  if (!document.getElementById('btnToggleSideActions')) {
    const b = document.createElement('button');
    b.id = 'btnToggleSideActions';
    b.type = 'button';
    b.textContent = '🧰 כלי עזר ופקודות';
    b.style.cssText = 'background:#1e293b;color:#38bdf8;border:1px solid #0284c7;border-radius:8px;padding:4px 12px;font-size:0.82rem;cursor:pointer;font-weight:bold;';
    b.onclick = () => {
      const hide = panel.style.display !== 'none';
      panel.style.display = hide ? 'none' : 'flex';
      b.style.background = hide ? '#1e293b' : '#0284c7';
      b.style.color = hide ? '#38bdf8' : '#fff';
    };
    chatHeader.insertBefore(b, chatHeader.firstElementChild.nextSibling);
  }
  window.rebuildActionCenterUI();
}, 1800);




// --- Global & Targeted Drag-and-Drop + Direct File Picker (Chat & Side Drawer) ---
(function() {
  if (window._dragDropV2Installed) return;
  window._dragDropV2Installed = true;

  // Prevent browser from opening dropped files WITHOUT blocking event propagation to drop zones
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(evtName => {
    document.addEventListener(evtName, e => {
      if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
        e.preventDefault();
      }
    }, false);
  });

  window.processPickedOrDroppedFile = async function(file, targetType) {
    if (!file) return;
    const isTextLike = /.(txt|md|json|csv|js|ts|jsx|tsx|html|css|py|xml|yaml|yml|log|ini|env|sql|sh|ps1)$/i.test(file.name) || (file.type && file.type.startsWith('text/'));
    if (isTextLike) {
      const text = await file.text();
      if (targetType === 'side') {
        const sideArea = document.getElementById('sideDocInput');
        if (sideArea) {
          sideArea.value = '[קובץ: ' + file.name + ']\n' + text;
          sideArea.focus();
        }
      } else {
        const chatInp = document.getElementById('taskInput');
        if (chatInp) {
          const prefix = chatInp.value.trim() ? (chatInp.value.trim() + '\n\n') : '';
          chatInp.value = prefix + '[קובץ מצורף: ' + file.name + ']\n' + text;
          chatInp.focus();
        }
      }
      if (window.notifySystem) window.notifySystem('success', '📄 הקובץ נטען: ' + file.name);
      return;
    }

    const fileInp = document.querySelector('input[type="file"]');
    if (fileInp) {
      try {
        const dt = new DataTransfer();
        dt.items.add(file);
        fileInp.files = dt.files;
        fileInp.dispatchEvent(new Event('change', { bubbles: true }));
        if (window.notifySystem) window.notifySystem('success', '📎 צורף קובץ: ' + file.name);
        return;
      } catch {}
    }

    const targetInp = targetType === 'side' ? document.getElementById('sideDocInput') : document.getElementById('taskInput');
    if (targetInp) {
      targetInp.value += (targetInp.value ? '\n' : '') + '[קובץ: ' + file.name + ' (' + Math.round(file.size / 1024) + ' KB)]';
      targetInp.focus();
      if (window.notifySystem) window.notifySystem('success', '📎 הקובץ נטען: ' + file.name);
    }
  };

  // Document-level drop catch so dropping ANYWHERE on the page works
  document.addEventListener('drop', e => {
    const files = e.dataTransfer?.files;
    if (!files || !files.length) return;
    const inSide = e.target && e.target.closest && e.target.closest('#dockedActionRunner');
    window.processPickedOrDroppedFile(files[0], inSide ? 'side' : 'chat');
  }, false);

  // Duplicate side file button removed permanently
})();




// --- Fix Overflow & Upgrade Side Drawer to Full Parallel Side-Chat ---
window.processPickedOrDroppedFile = async function(file, targetType) {
  if (!file) return;
  const isText = /\.(txt|md|json|csv|js|ts|html|css|py|xml|yaml|yml|log|ini|env|sql|ps1)$/i.test(file.name) || (file.type && file.type.startsWith('text/'));
  let content = '';
  if (isText) { content = await file.text(); }
  else {
    const bytes = new Uint8Array(await file.arrayBuffer());
    let bin = ''; for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
    const r = await (await fetch('/api/extract-file', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: file.name, base64: btoa(bin) }) })).json();
    content = r.text || ('[קובץ: ' + file.name + ']');
  }
  const inp = targetType === 'side' ? document.getElementById('sideDocInput') : document.getElementById('taskInput');
  if (inp) { inp.value = (inp.value.trim() ? inp.value.trim() + '\n\n' : '') + '[תוכן מסמך: ' + file.name + ']\n' + content.slice(0, 8000); inp.focus(); }
  if (window.notifySystem) window.notifySystem('success', '📄 המסמך נקרא: ' + file.name);
};

window.sendSideChat = async function() {
  const inp = document.getElementById('sideDocInput');
  const hist = document.getElementById('sideChatHistory');
  const txt = (inp?.value || '').trim();
  if (!txt || !hist) return;
  inp.value = '';
  if (hist.children.length === 1 && hist.firstElementChild.style.textAlign === 'center') hist.innerHTML = '';

  const uDiv = document.createElement('div');
  uDiv.style.cssText = 'align-self:flex-start;background:#1e3a8a;color:#eff6ff;padding:8px 12px;border-radius:10px;max-width:90%;word-break:break-word;direction:rtl;text-align:right;';
  uDiv.textContent = txt.length > 260 ? (txt.slice(0, 260) + '... [מסמך נשלח]') : txt;
  hist.appendChild(uDiv);

  const aDiv = document.createElement('div');
  aDiv.style.cssText = 'align-self:flex-end;background:#1e293b;color:#e2e8f0;border:1px solid #334155;padding:10px 14px;border-radius:10px;max-width:94%;direction:rtl;text-align:right;';
  aDiv.textContent = '⏳ מעבד...';
  hist.appendChild(aDiv);
  hist.scrollTop = hist.scrollHeight;

  const pMode = localStorage.getItem('lifeos_privacy_routing') || 'hybrid';
  try {
    const res = await fetch('/api/run', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: txt, localOnlyMode: pMode === 'local', privacyMode: pMode }) });
    const d = await res.json();
    const ans = d.result || d.output || 'אין תשובה';
    const bodyBox = document.createElement('div');
    bodyBox.style.cssText = 'direction:rtl;text-align:right;';
    bodyBox.innerHTML = (typeof window.renderRichMarkdown === 'function') ? window.renderRichMarkdown(ans, 'hide') : ans.replace(/\n/g, '<br>');
    const actionsBar = document.createElement('div');
    actionsBar.style.cssText = 'margin-top:6px;padding-top:4px;border-top:1px solid rgba(148,163,184,0.15);display:flex;gap:12px;font-size:0.75rem;';
    const cpBtn = document.createElement('button'); cpBtn.type = 'button'; cpBtn.textContent = '📋 העתק'; cpBtn.style.cssText = 'background:none;border:none;color:#93c5fd;cursor:pointer;padding:0;';
    cpBtn.onclick = () => { navigator.clipboard?.writeText(bodyBox.innerText); if (window.notifySystem) window.notifySystem('success', '📋 הועתק!'); };
    const mvBtn = document.createElement('button'); mvBtn.type = 'button'; mvBtn.textContent = '➡️ העבר לשיחה הראשית'; mvBtn.style.cssText = 'background:none;border:none;color:#34d399;cursor:pointer;padding:0;';
    mvBtn.onclick = () => { const i = document.getElementById('taskInput'); if (i) { i.value = bodyBox.innerText; i.focus(); } };
    actionsBar.append(cpBtn, mvBtn);
    aDiv.innerHTML = ''; aDiv.append(bodyBox, actionsBar);
  } catch (e) { aDiv.textContent = '❌ ' + e.message; }
  hist.scrollTop = hist.scrollHeight;
};


setTimeout(() => {
  document.getElementById('sideFilePickBtn')?.remove();
  const splitRow = document.getElementById('workspaceSplitRow');
  const chatCard = document.getElementById('chatThread')?.closest('.card');
  const panel = document.getElementById('dockedActionRunner');
  if (!splitRow || !chatCard || !panel) return;
  splitRow.style.cssText = 'display:flex;gap:14px;align-items:stretch;width:100%;margin-bottom:14px;position:relative;overflow:hidden;';
  chatCard.style.minWidth = '0'; panel.style.boxSizing = 'border-box'; panel.style.overflow = 'hidden';

  window.rebuildActionCenterUI = function() {
    panel.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;flex-shrink:0;">' +
        '<h3 style="margin:0;color:#38bdf8;font-size:0.96rem;">💬 ערוץ עזר מקביל</h3>' +
        '<div style="display:flex;gap:5px;">' +
          '<button type="button" onclick="document.getElementById(\'sideChatHistory\').innerHTML=\'\';" style="background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:0.78rem;">🧹</button>' +
          '<button type="button" id="btnWidenRunner" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:3px 9px;cursor:pointer;font-size:0.78rem;">◧ הרחב</button>' +
          '<button type="button" onclick="document.getElementById(\'btnToggleSideActions\')?.click()" style="background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:0.78rem;">✕</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;gap:6px;flex-shrink:0;">' +
        '<button type="button" id="tabSideScratch" onclick="window.switchSideTab(\'scratch\')" style="flex:1;padding:6px;border-radius:7px;border:1px solid #38bdf8;background:#0284c7;color:#fff;font-size:0.82rem;font-weight:bold;cursor:pointer;">💬 שיחה ומסמכים</button>' +
        '<button type="button" id="tabSideSys" onclick="window.switchSideTab(\'sys\')" style="flex:1;padding:6px;border-radius:7px;border:1px solid #475569;background:#1e293b;color:#cbd5e1;font-size:0.82rem;cursor:pointer;">⚙️ פקודות מערכת</button>' +
      '</div>' +
      '<div id="sideTabScratchBody" style="display:flex;flex-direction:column;gap:8px;flex:1;min-height:0;overflow:hidden;">' +
        '<div id="sideChatHistory" style="flex:1;min-height:200px;max-height:380px;overflow-y:auto;background:#020617;border:1px solid #1e293b;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px;font-size:0.9rem;line-height:1.65;direction:rtl;text-align:right;">' +
          '<div style="color:#64748b;text-align:center;margin:auto;font-size:0.83rem;">כאן ניתן לנהל שיחה צדדית, לצרף מסמכים (📎) ולסכם מבלי לקטוע את השיחה הראשית.</div>' +
        '</div>' +
        '<div style="display:flex;gap:6px;align-items:center;flex-shrink:0;width:100%;">' +
          '<input type="file" id="sideHiddenFileInp" style="display:none;" onchange="if(this.files?.[0])window.processPickedOrDroppedFile(this.files[0],\'side\');">' +
          '<button type="button" onclick="document.getElementById(\'sideHiddenFileInp\').click()" style="flex:0 0 38px;height:40px;padding:0;border-radius:8px;background:#1e293b;color:#93c5fd;border:1px solid #334155;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1rem;">📎</button>' +
          '<input id="sideDocInput" type="text" placeholder="שאל שאלה או הדבק טקסט..." onkeydown="if(event.key===\'Enter\'){event.preventDefault();window.sendSideChat();}" style="flex:1;min-width:0;height:40px;padding:0 12px;border-radius:8px;background:#1e293b;color:#f8fafc;border:1px solid #334155;font-size:0.86rem;box-sizing:border-box;">' +
          '<button type="button" onclick="window.sendSideChat()" class="btn btn-success" style="flex:0 0 auto;height:40px;width:auto;padding:0 14px;font-size:0.86rem;margin:0;white-space:nowrap;">✨ שלח</button>' +
        '</div>' +
      '</div>' +
      '<div id="sideTabSysBody" style="display:none;flex-direction:column;gap:8px;flex:1;min-height:0;overflow:hidden;">' +
        '<div style="display:flex;gap:6px;flex-shrink:0;width:100%;"><input id="dockedCmdInp" placeholder="פקודת מערכת..." style="flex:1;min-width:0;height:36px;padding:0 10px;border-radius:8px;background:#1e293b;color:#38bdf8;border:1px solid #334155;font-size:0.82rem;direction:ltr;"><button type="button" onclick="window.runGuidedCmd(document.getElementById(\'dockedCmdInp\').value, \'dockedOutBox\')" class="btn btn-primary" style="flex:0 0 38px;height:36px;padding:0;margin:0;">▶️</button></div>' +
        '<pre id="dockedOutBox" style="flex:1;min-height:140px;max-height:320px;overflow-y:auto;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:10px;color:#6ee7b7;font-size:0.85rem;line-height:1.5;direction:rtl;text-align:right;white-space:pre-wrap;margin:0;">מוכן...</pre>' +
      '</div>';

    let wide = false;
    document.getElementById('btnWidenRunner').onclick = function() {
      wide = !wide;
      panel.style.flex = wide ? '0 0 52%' : '0 0 390px';
      panel.style.maxWidth = wide ? '54%' : '410px';
      this.textContent = wide ? '◨ כווץ' : '◧ הרחב';
    };
  };
  window.rebuildActionCenterUI();
}, 2600);


// --- Clean Single File Picker & Reader (PDF, DOCX, XLSX, TXT, Images) ---
setTimeout(() => {
  document.getElementById('sideFilePickBtn')?.remove();
  document.querySelectorAll('#sideHiddenFileInp').forEach((el, idx) => { if (idx > 0) el.remove(); });
}, 3000);

window.processPickedOrDroppedFile = function(file, targetType) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    const dataUrl = String(reader.result || '');
    const base64 = dataUrl.split(',')[1] || '';
    let content = '';
    const isText = /\.(txt|md|json|csv|js|ts|html|css|py|xml|yaml|yml|log|ini|env|sql|ps1)$/i.test(file.name) || (file.type && file.type.startsWith('text/'));
    if (isText) {
      content = await file.text();
    } else {
      try {
        const res = await fetch('/api/extract-file', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: file.name, base64 })
        });
        const r = await res.json();
        content = r.text || ('[קובץ צורף: ' + file.name + ']');
      } catch {
        content = '[קובץ צורף: ' + file.name + ']';
      }
    }
    const inp = targetType === 'side' ? document.getElementById('sideDocInput') : document.getElementById('taskInput');
    if (inp) {
      const prev = inp.value.trim();
      inp.value = (prev ? prev + ' | ' : '') + '[מסמך: ' + file.name + '] ' + content.slice(0, 6000);
      inp.focus();
    }
    const fileInp = document.getElementById('sideHiddenFileInp');
    if (fileInp) fileInp.value = '';
    if (window.notifySystem) window.notifySystem('success', '📄 הקובץ נטען: ' + file.name);
  };
  reader.readAsDataURL(file);
};


// --- Upgrade Side-Chat File Attachment to Match Main Chat Green Pill Chip ---
window._sideAttachedFile = null;

window.renderSideAttachmentChip = function() {
  let chipBar = document.getElementById('sideAttachmentChipBar');
  const sideInp = document.getElementById('sideDocInput');
  if (!sideInp) return;
  if (!chipBar) {
    chipBar = document.createElement('div');
    chipBar.id = 'sideAttachmentChipBar';
    chipBar.style.cssText = 'display:none;flex-wrap:wrap;gap:6px;margin-bottom:4px;';
    sideInp.parentNode.parentNode.insertBefore(chipBar, sideInp.parentNode);
  }
  if (!window._sideAttachedFile) {
    chipBar.style.display = 'none';
    chipBar.innerHTML = '';
    return;
  }
  chipBar.style.display = 'flex';
  chipBar.innerHTML =
    '<span style="display:inline-flex;align-items:center;gap:8px;background:rgba(6,95,70,0.45);border:1px solid #10b981;color:#6ee7b7;padding:4px 10px;border-radius:8px;font-size:0.82rem;font-weight:bold;">' +
      '📄 ' + window._sideAttachedFile.name +
      '<button type="button" onclick="window._sideAttachedFile=null;window.renderSideAttachmentChip();" style="background:none;border:none;color:#fca5a5;cursor:pointer;font-weight:bold;padding:0 2px;">✕</button>' +
    '</span>';
};

const origProcessFile = window.processPickedOrDroppedFile;
window.processPickedOrDroppedFile = function(file, targetType) {
  if (targetType !== 'side') {
    if (typeof origProcessFile === 'function') return origProcessFile(file, targetType);
    return;
  }
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    const base64 = (String(reader.result || '').split(',')[1]) || '';
    let content = '';
    const isText = /\.(txt|md|json|csv|js|ts|html|css|py|xml|yaml|yml|log|ini|env|sql|ps1)$/i.test(file.name) || (file.type && file.type.startsWith('text/'));
    if (isText) { content = await file.text(); }
    else {
      try {
        const r = await (await fetch('/api/extract-file', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: file.name, base64 })
        })).json();
        content = r.text || '';
      } catch {}
    }
    window._sideAttachedFile = { name: file.name, content: content.slice(0, 8000) };
    window.renderSideAttachmentChip();
    const fileInp = document.getElementById('sideHiddenFileInp');
    if (fileInp) fileInp.value = '';
    document.getElementById('sideDocInput')?.focus();
    if (window.notifySystem) window.notifySystem('success', '📄 צורף לשיחת הצד: ' + file.name);
  };
  reader.readAsDataURL(file);
};

const origSendSide = window.sendSideChat;
window.sendSideChat = async function() {
  const inp = document.getElementById('sideDocInput');
  if (inp && window._sideAttachedFile) {
    const userQ = inp.value.trim() || 'סכם ונתח את המסמך המצורף:';
    inp.value = userQ + '\n\n[תוכן מסמך: ' + window._sideAttachedFile.name + ']\n' + window._sideAttachedFile.content;
    window._sideAttachedFile = null;
    window.renderSideAttachmentChip();
  }
  if (typeof origSendSide === 'function') return origSendSide.apply(this, arguments);
};


// --- Enforce Identical Look & Feel Across All Chat Windows (Main + Side Channel) ---
setTimeout(() => {
  const sideInp = document.getElementById('sideDocInput');
  if (!sideInp) return;
  const inputRow = sideInp.parentNode;
  inputRow.style.cssText = 'display:flex;flex-direction:row;flex-wrap:nowrap;gap:8px;align-items:center;width:100%;margin-top:4px;flex-shrink:0;';

  const attachBtn = inputRow.querySelector('button[onclick*="sideHiddenFileInp"]');
  const sendBtn = inputRow.querySelector('button[onclick*="sendSideChat"]');
  if (attachBtn) {
    attachBtn.style.cssText = 'flex:0 0 42px;width:42px;height:42px;padding:0;margin:0;border-radius:10px;background:#1e293b;color:#93c5fd;border:1px solid #334155;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1.05rem;';
  }
  sideInp.style.cssText = 'flex:1 1 auto;min-width:0;width:100%;height:42px;padding:0 12px;margin:0;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid #334155;font-size:0.88rem;box-sizing:border-box;';
  if (sendBtn) {
    sendBtn.style.cssText = 'flex:0 0 auto;width:auto;height:42px;padding:0 14px;margin:0;border-radius:10px;background:#10b981;color:#022c22;font-weight:bold;border:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px;font-size:0.88rem;white-space:nowrap;';
  }

  // Ensure attachment chip bar aligns cleanly to the right just like main chat
  const origChipRender = window.renderSideAttachmentChip;
  window.renderSideAttachmentChip = function() {
    if (typeof origChipRender === 'function') origChipRender();
    const bar = document.getElementById('sideAttachmentChipBar');
    if (bar && bar.style.display !== 'none') {
      bar.style.cssText = 'display:flex;justify-content:flex-start;flex-wrap:wrap;gap:6px;margin-bottom:6px;width:100%;';
    }
  };
  window.renderSideAttachmentChip();
}, 2800);


// --- Wire Main Chat Attached File into Local & Hybrid Inference + Clear Chip on Send ---
(function() {
  window._mainAttachedFile = null;
  document.addEventListener('change', async (e) => {
    const inp = e.target;
    if (!inp || inp.type !== 'file' || inp.id === 'sideHiddenFileInp') return;
    const file = inp.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (String(reader.result || '').split(',')[1]) || '';
      const isText = /\.(txt|md|json|csv|js|ts|html|css|py|xml|yaml|yml|log|ini|env|sql|ps1)$/i.test(file.name);
      let content = isText ? await file.text() : '';
      if (!isText) {
        try {
          const r = await (await fetch('/api/extract-file', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: file.name, base64 })
          })).json();
          content = r.text || '';
        } catch {}
      }
      window._mainAttachedFile = { name: file.name, content: content.slice(0, 8000) };
    };
    reader.readAsDataURL(file);
  }, true);

  const prevRunTask = window.runTask;
  window.runTask = async function() {
    const inp = document.getElementById('taskInput');
    if (inp && window._mainAttachedFile) {
      const q = inp.value.trim() || 'סכם ונתח את המסמך המצורף:';
      const docPart = window._mainAttachedFile.content
        ? ('\n\n[תוכן המסמך ' + window._mainAttachedFile.name + ']:\n' + window._mainAttachedFile.content)
        : ('\n[קובץ מצורף: ' + window._mainAttachedFile.name + ']');
      inp.value = q + docPart;
      window._mainAttachedFile = null;
      // Clear visual attachment pill & file input
      document.querySelectorAll('input[type="file"]').forEach(f => { try { f.value = ''; } catch {} });
      document.querySelectorAll('button').forEach(b => { if ((b.textContent || '').trim() === '✕' && b.parentElement?.textContent?.includes('📄')) b.click(); });
    }
    if (typeof prevRunTask === 'function') return prevRunTask.apply(this, arguments);
  };
})();


// --- Standardize Attachments Payload in /api/run ---
(function() {
  const prevFetch = window.fetch;
  window.fetch = async function(url, opts) {
    if (typeof url === 'string' && url.includes('/api/run') && opts && opts.body && Array.isArray(window.chatAttachments) && window.chatAttachments.length) {
      try {
        const b = JSON.parse(opts.body);
        b.attachments = window.chatAttachments.map(a => ({ name: a.name, dataUrl: a.dataUrl || '', textContent: a.textContent || '' }));
        opts = Object.assign({}, opts, { body: JSON.stringify(b) });
      } catch {}
    }
    return prevFetch.call(this, url, opts);
  };
})();


// --- Override ensureFollowUps & Default Response Mode (No Bullet Stealing, Default 'normal') ---
window.ensureFollowUps = function(txt) { return String(txt || '').trim(); };
setTimeout(() => {
  const sel = document.getElementById('respMode');
  if (sel && localStorage.getItem('lifeos_resp_mode') === 'short' && !localStorage.getItem('lifeos_resp_mode_v2')) {
    localStorage.setItem('lifeos_resp_mode', 'normal');
    localStorage.setItem('lifeos_resp_mode_v2', '1');
    sel.value = 'normal';
    if (typeof refreshChatModes === 'function') refreshChatModes();
  }
}, 900);


// --- Autonomous Self-Healing Dev Loop with Human Approval Gate ---
window._autoPilotRunning = false;

window.startAutonomousLoop = async function() {
  const out = document.getElementById('dockedOutBox');
  const startBtn = document.getElementById('btnStartAutoPilot');
  if (window._autoPilotRunning) {
    window._autoPilotRunning = false;
    if (startBtn) startBtn.textContent = '🤖 הפעל טייס אוטונומי';
    if (out) out.textContent += '\n🛑 הטייס נעצר על ידי המשתמש.';
    return;
  }

  window._autoPilotRunning = true;
  if (startBtn) startBtn.textContent = '⏹️ עצור טייס רץ...';
  if (out) out.textContent = '🚀 מתחיל לולאת פיתוח ובדיקה אוטונומית...';

  let _apCount = 0; while (window._autoPilotRunning && _apCount++ < 5) {
    // 1. Fetch open tasks from TASKS_DB
    let tasks = [];
    try { tasks = await (await fetch('/api/tasks')).json(); } catch {}
    const nextTask = (Array.isArray(tasks) ? tasks : []).filter(t => window.normTaskStatus(t.status) !== 'הושלם' && window.normTaskStatus(t.status) !== 'completed' && !(window._skippedTaskIds && window._skippedTaskIds[t.id]) && String(t.id || '').startsWith('SYS-') && (parseInt(String(t.id).replace(/\D/g, ''), 10) || 0) >= 159).sort((a,b) => (parseInt(a.id.replace(/\D/g,''))||0) - (parseInt(b.id.replace(/\D/g,''))||0))[0];

    if (!nextTask) {
      if (out) out.textContent += '\n✅ כל המשימות הושלמו! המערכת ממתינה להנחיות חדשות.';
      break;
    }

    // 2. Check if task requires human approval before execution
    if (!(window._approvedTaskIds && window._approvedTaskIds[nextTask.id]) && (nextTask.requiresApproval || /\b(delete|rm|drop|secrets)\b|מחק קובץ|מחק נתונים|מפתחות אבטחה/i.test(nextTask.title || ''))) {
      if (out) {
        out.innerHTML += '\n<div style="margin-top:8px;padding:8px;background:#451a03;border:1px solid #f59e0b;border-radius:8px;color:#fde68a;">' +
          '⚠️ <b>נדרש אישור שלך:</b> ' + (nextTask.title || '') +
          '<div style="margin-top:6px;"><button type="button" onclick="window.approveAndResumeTask(\'' + nextTask.id + '\')" style="background:#10b981;color:#022c22;border:none;border-radius:6px;padding:4px 12px;font-weight:bold;cursor:pointer;">✅ אשר והמשך</button></div></div>';
      }
      break;
    }

    if (out) out.textContent += '\n⚙️ מבצע [' + nextTask.id + ']: ' + (nextTask.title || '') + '...';
    try { boardData.tasks = await (await apiPost('/api/tasks/set-status', { id: nextTask.id, status: 'בביצוע' })).json(); if (typeof applyFilters === 'function') applyFilters(); } catch {}

    // 3. Execute task autonomously via /api/dev-task
    try {
      const isArchNeeded = /#arch|server\.js|router\.js|reviewer|אבטחה|תשתית|ארכיטקט/i.test((nextTask.title||'') + ' ' + (nextTask.prompt||''));
      const archSpec = isArchNeeded ? await window.delegateToArchitectSubTask(nextTask, out) : '';
      const finalPrompt = archSpec ? ((nextTask.prompt || nextTask.title) + '\n\n--- מפרט ארכיטקט מאושר ---\n' + archSpec.slice(0, 2500)) : (nextTask.prompt || nextTask.title);
      const execRes = await (await fetch('/api/dev-task', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId: nextTask.id, prompt: finalPrompt, roleId: /#arch|server\.js|router\.js|reviewer|אבטחה|תשתית|ארכיטקט/i.test((nextTask.title||'') + ' ' + (nextTask.prompt||'')) ? 'ROLE-ARCH' : 'ROLE-DEV' })
      })).json();

      if (!execRes.success) {
        if (out) out.innerHTML += '\n<div style="margin-top:6px;padding:8px;background:#450a0a;border:1px solid #ef4444;border-radius:8px;color:#fecaca;">❌ <b>נעצר עקב שגיאה ב-[' + nextTask.id + '] וממתין לאישורך:</b> ' + (execRes.error || 'שגיאת ביצוע') + '<div style="margin-top:6px;display:flex;gap:8px;"><button type="button" onclick="window.startAutonomousLoop()" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;font-weight:bold;">🔄 נסה שוב</button><button type="button" onclick="window.skipTaskTemporarily(\'' + nextTask.id + '\')" style="background:#334155;color:#e2e8f0;border:1px solid #64748b;border-radius:6px;padding:4px 10px;cursor:pointer;">⏭️ דלג זמנית</button><button type="button" onclick="window.rollbackLastAutoPilotRun(\'' + nextTask.id + '\')" style="background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:6px;padding:4px 10px;cursor:pointer;">⏪ חזור למצב לפני הרצה</button></div></div>';
        break;
      }

      // 4. Self-Verify syntax & commit
      const ver = await window.runGuidedCmd('node -c ENGINE/server.js && node -c ENGINE/dashboard.js', null);
      if (!ver?.ok) {
        if (out) out.textContent += '\n⚠️ בדיקת תקינות נכשלה ב-[' + nextTask.id + '] (' + (ver?.output || 'שגיאת הרשאה/תחביר') + ') — עוצר לבדיקתך.';
        break;
      }

      if (out) out.textContent += '\n✔ אומת ונשמר: ' + (execRes.summary || nextTask.title);
      try { await apiPost('/api/tasks/complete', { id: nextTask.id }); } catch {} if (typeof applyFilters === 'function') applyFilters();
      await new Promise(r => setTimeout(r, 1200));
    } catch (e) {
      if (out) out.textContent += '\n❌ שגיאת ריצה: ' + e.message;
      break;
    }
  }

  window._autoPilotRunning = false;
  if (startBtn) startBtn.textContent = '🤖 הפעל טייס אוטונומי';
};

setTimeout(() => {
  const sysBody = document.getElementById('sideTabSysBody');
  if (sysBody && !document.getElementById('btnStartAutoPilot')) {
    const btn = document.createElement('button');
    btn.id = 'btnStartAutoPilot';
    btn.type = 'button';
    btn.className = 'btn btn-success';
    btn.style.cssText = 'width:100%;padding:8px 12px;font-size:0.85rem;font-weight:bold;margin:0;';
    btn.textContent = '🤖 הפעל טייס אוטונומי';
    btn.onclick = window.startAutonomousLoop;
    sysBody.insertBefore(btn, sysBody.firstChild);
  }
}, 3000);


// --- Live Stopwatch Timer + Guaranteed Sequential Task Advancement for AutoPilot ---
(function() {
  const origStart = window.startAutonomousLoop;
  if (!origStart || window._autoPilotTimerWrapped) return;
  window._autoPilotTimerWrapped = true;

  window.startAutonomousLoop = async function() {
    const btn = document.getElementById('btnStartAutoPilot');
    const tStart = Date.now();
    const iv = setInterval(() => {
      if (window._autoPilotRunning && btn) {
        btn.textContent = '⏹️ עצור טייס רץ... (' + ((Date.now() - tStart) / 1000).toFixed(1) + 's)';
      } else if (!window._autoPilotRunning) {
        clearInterval(iv);
      }
    }, 100);
    try {
      return await origStart.apply(this, arguments);
    } finally {
      clearInterval(iv);
      if (btn) btn.textContent = '🤖 הפעל טייס אוטונומי';
    }
  };
})();

setTimeout(() => {
  const outBox = document.getElementById('dockedOutBox');
  if (outBox && !document.getElementById('btnCopyAutoPilotLog')) {
    const bar = document.createElement('div');
    bar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;';
    bar.innerHTML = '<span style="font-size:0.76rem;color:#94a3b8;">לוג ריצה ואימות</span>' +
      '<button type="button" id="btnCopyAutoPilotLog" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:2px 10px;font-size:0.76rem;cursor:pointer;font-weight:bold;">📋 העתק לוג</button>';
    outBox.parentNode.insertBefore(bar, outBox);
    document.getElementById('btnCopyAutoPilotLog').onclick = () => {
      navigator.clipboard?.writeText(outBox.innerText || outBox.textContent || '');
      const b = document.getElementById('btnCopyAutoPilotLog'); if (b) { b.textContent = '✅ הועתק!'; b.style.color = '#6ee7b7'; setTimeout(() => { b.textContent = '📋 העתק לוג'; b.style.color = '#38bdf8'; }, 2000); } if (window.notifySystem) window.notifySystem('success', '📋 לוג הטייס הועתק ללוח!');
    };
  }
}, 2800);


// --- [SYS-163] One-Click Action Items Extraction from Summaries/Docs to Task Board ---
window.extractSummaryToBoardTasks = async function(btnEl) {
  const bubble = btnEl?.closest('[data-raw]') || btnEl?.parentElement?.parentElement;
  const rawTxt = bubble?.dataset?.raw ? decodeURIComponent(bubble.dataset.raw) : (bubble?.innerText || '');
  const bullets = rawTxt.split('\n')
    .map(l => l.trim())
    .filter(l => /^([•*\-]|\d+[.)])\s+/.test(l))
    .map(l => l.replace(/^([•*\-]|\d+[.)])\s+/, '').replace(/\*\*/g, '').trim())
    .filter(l => l.length >= 8 && l.length <= 140)
    .slice(0, 6);

  if (!bullets.length) {
    if (window.notifySystem) window.notifySystem('error', 'לא נמצאו סעיפי פעולה לחילוץ בתשובה זו.');
    return;
  }
  btnEl.disabled = true;
  btnEl.textContent = '⏳ מייצר ' + bullets.length + ' משימות...';
  for (const title of bullets) {
    try { await apiPost('/api/tasks', { title, domain: 'כללי', priority: 'בינונית', type: 'life' }); } catch {}
  }
  btnEl.textContent = '✅ נוצרו ' + bullets.length + ' משימות בלוח!';
  if (window.notifySystem) window.notifySystem('success', '📌 ' + bullets.length + ' משימות חדשות נוספו ללוח הניהול!');
};

setInterval(() => {
  document.querySelectorAll('#chatThread [data-raw]').forEach(el => {
    if (el.dataset.taskBtnAdded) return;
    el.dataset.taskBtnAdded = '1';
    const raw = decodeURIComponent(el.dataset.raw || '');
    if ((raw.match(/^([•*\-]|\d+[.)])\s+/gm) || []).length >= 2) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = '📌 צור משימות בלוח';
      b.style.cssText = 'margin-top:8px;background:#1e293b;color:#34d399;border:1px solid #10b981;border-radius:7px;padding:4px 10px;font-size:0.78rem;cursor:pointer;font-weight:bold;';
      b.onclick = () => window.extractSummaryToBoardTasks(b);
      el.appendChild(b);
    }
  });
}, 1500);

window.approveAndResumeTask = async function(taskId) {
  window._approvedTaskIds = window._approvedTaskIds || {};
  window._approvedTaskIds[taskId] = true;
  const out = document.getElementById('dockedOutBox');
  if (out) out.textContent += '\n✅ המשימה [' + taskId + '] אושרה על ידך — ממשיך בריצה...';
  window.startAutonomousLoop();
};

// --- Hierarchical ARCH -> DEV Sub-Task Delegation & PM-Only Escalation ---
window.delegateToArchitectSubTask = async function(parentTask, outBox) {
  const subId = 'SYS-' + (Math.max(168, ...(boardData.tasks || []).map(t => parseInt(String(t.id||'').replace(/\D/g,''))||0)) + 1);
  if (outBox) outBox.textContent += '\n🏛️ נפתחה משימת בן לארכיטקט [' + subId + '] (עבור ' + parentTask.id + ') — מתכנן מפרט ביצוע...';
  try {
    await apiPost('/api/tasks', {
      id: subId,
      parentId: parentTask.id,
      type: 'admin',
      domain: 'מערכת',
      title: '[ארכיטקט -> ' + parentTask.id + '] תכנון מפרט ביצוע ובדיקת תשתית',
      priority: 'גבוהה',
      status: 'בביצוע'
    });
    const archRes = await (await fetch('/api/run', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: '#ARCH תכנן מפרט ביצוע מדויק למפתח עבור המשימה: ' + (parentTask.prompt || parentTask.title) })
    })).json();
    await apiPost('/api/tasks/complete', { id: subId });
    if (typeof applyFilters === 'function') applyFilters();
    if (outBox) outBox.textContent += '\n✅ הארכיטקט [' + subId + '] השלים מפרט והעביר ל-DEV...';
    return archRes.result || '';
  } catch { return ''; }
};


// --- Fix Clear Chat & Copy Result Buttons in Chat Header ---
window.clearChat = async function() {
  chatHistory = [];
  const rId = document.getElementById('activeRoleSelector')?.value || '';
  try {
    if (typeof window.getRoleChatKey === 'function') localStorage.removeItem(window.getRoleChatKey(rId));
    Object.keys(localStorage).filter(k => k.includes('chat') || k.includes('history')).forEach(k => localStorage.removeItem(k));
  } catch {}
  try { await fetch('/api/clear-chat', { method: 'POST' }); } catch {}
  const box = document.getElementById('chatThread');
  if (box) box.innerHTML = '<div style="color:#64748b;text-align:center;margin:auto;font-size:0.92rem;">✨ השיחה נוקתה. התחל נושא חדש למטה.</div>';
  if (window.notifySystem) window.notifySystem('success', '🗑️ היסטוריית השיחה נוקתה בהצלחה!');
};

window.copyResult = function(btn) {
  const bubbles = document.querySelectorAll('#chatThread [data-raw]');
  const last = bubbles[bubbles.length - 1];
  const txt = last ? decodeURIComponent(last.dataset.raw || '') : (document.getElementById('chatThread')?.innerText || '');
  navigator.clipboard?.writeText(txt.trim());
  if (btn) { const orig = btn.innerHTML; btn.innerHTML = '✅ הועתק'; setTimeout(() => btn.innerHTML = orig, 1800); }
  if (window.notifySystem) window.notifySystem('success', '📋 התשובה הועתקה ללוח!');
};


async function createTasksFromBubble(btn) {
  const raw = decodeURIComponent(btn.dataset.raw || '');
  if (!raw) return;
  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(l => /^[•*\-\d+.]/.test(l));
  if (!lines.length) {
    alert('לא נמצאו סעיפי משימות ברורים בבועה זו.');
    return;
  }
  btn.disabled = true;
  btn.innerText = '⏳ יוצר משימות...';
  let createdCount = 0;
  for (const line of lines) {
    const title = line.replace(/^[\s*\-\u2022\d.)]+/,'').trim();
    if (title.length < 5) continue;
    try {
      const res = await apiPost('/api/tasks', { type: 'life', domain: 'חיים (04)', title: title.slice(0, 100), priority: 'בינונית', status: 'ממתין' });
      if (res.ok) createdCount++;
    } catch {}
  }
  btn.innerText = `✅ נוצרו ${createdCount} משימות`;
  setTimeout(() => { btn.disabled = false; btn.innerText = '📋 צור משימות בלוח'; }, 3000);
  if (typeof toggleBoard === 'function' && document.getElementById('boardPanel')?.style.display === 'block') {
    toggleBoard(); toggleBoard();
  }
}

// hardClearBind_v1

setTimeout(() => {
  document.querySelectorAll('button').forEach(b => {
    if (b.textContent && b.textContent.includes('נקה')) {
      b.onclick = async (ev) => {
        ev.preventDefault();
        if (typeof window.clearChat === 'function') await window.clearChat();
      };
    }
  });
}, 1200);


// --- Generic Live Board Refresh (without full page reload) & Error Gate Action Buttons ---
window.refreshBoard = async function(btn) {
  const origHtml = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.innerHTML = '⏳ מרענן...'; }
  const p = document.getElementById('boardPanel');
  if (p && p.style.display === 'none') p.style.display = 'block';
  try {
    boardData.tasks = await (await fetch('/api/tasks')).json();
    const doms = [...new Set(boardData.tasks.map(t => t.domain).filter(Boolean))];
    const fDom = document.getElementById('fDomain');
    if (fDom) fDom.innerHTML = '<option value="">כל התחומים</option>' + doms.map(d => '<option value="' + d + '">' + d + '</option>').join('');
    if (typeof applyFilters === 'function') applyFilters();
    if (btn) { btn.innerHTML = '✅ רוענן!'; btn.style.borderColor = '#10b981'; btn.style.color = '#6ee7b7'; setTimeout(() => { btn.innerHTML = origHtml; btn.style.borderColor = ''; btn.style.color = ''; btn.disabled = false; }, 1600); }
    if (window.notifySystem) window.notifySystem('success', '🔄 לוח המשימות רוענן בזמן אמת!');
  } catch {}
};

window.skipAndCancelTask = async function(taskId) {
  try {
    await apiPost('/api/tasks/set-status', { id: taskId, status: 'בוטלה' });
    await window.refreshBoard();
    const out = document.getElementById('dockedOutBox');
    if (out) out.textContent += '\n⏭️ המשימה [' + taskId + '] סומנה כבוטלה — ממשיך למשימה הבאה...';
    window.startAutonomousLoop();
  } catch {}
};


// --- [SYS-173] Global Interactive Control Feedback Standard (Every Action Control Gives Immediate Feedback) ---
document.addEventListener('click', (e) => {
  const btn = e.target?.closest('button');
  if (!btn || btn.disabled || btn.dataset.noAutoFeedback) return;
  btn.style.transition = 'transform 0.08s ease, box-shadow 0.15s ease';
  btn.style.transform = 'scale(0.96)';
  setTimeout(() => { btn.style.transform = ''; }, 110);
}, true);


// --- [SYS-171] Generic Hebrew Localization for Quick Action Chips ---
(function() {
  const quickMap = {
    'Check Logs': '📜 בדיקת לוגים',
    'Clean Cache': '🧹 ניקוי מטמון',
    'New Task': '➕ משימה חדשה',
    'Summarize': '📝 סיכום שיחה',
    'Check System': '🩺 בדיקת מערכת'
  };
  setInterval(() => {
    document.querySelectorAll('button').forEach(b => {
      const txt = (b.textContent || '').trim();
      if (quickMap[txt]) b.textContent = quickMap[txt];
    });
  }, 1000);
})();

// --- [SYS-172] Global Double-Submit Guard (Debounce) on Chat Input & Submit ---
(function() {
  if (window._doubleSubmitGuardInstalled) return;
  window._doubleSubmitGuardInstalled = true;
  let lastSentTxt = '', lastSentAt = 0;
  const origRunTask = window.runTask;
  if (typeof origRunTask === 'function') {
    window.runTask = async function() {
      const inp = document.getElementById('taskInput');
      const cur = (inp?.value || '').trim();
      const now = Date.now();
      if (window._chatSendingLock || (cur && cur === lastSentTxt && (now - lastSentAt) < 2500)) return;
      window._chatSendingLock = true;
      lastSentTxt = cur;
      lastSentAt = now;
      try {
        return await origRunTask.apply(this, arguments);
      } finally {
        setTimeout(() => { window._chatSendingLock = false; }, 600);
      }
    };
  }
})();

setTimeout(() => {
  const boardCard = document.getElementById('boardPanel')?.parentElement;
  if (boardCard && !document.getElementById('govKpiStrip')) {
    const strip = document.createElement('div');
    strip.id = 'govKpiStrip';
    strip.style.cssText = 'display:flex;gap:12px;flex-wrap:wrap;margin-top:8px;padding:6px 10px;background:#0f172a;border:1px solid #1e293b;border-radius:8px;font-size:0.78rem;color:#94a3b8;';
    strip.innerHTML = '<span>🛡️ <b>Data Passport:</b> SHA-256 פעיל</span><span>📊 <b>משילות:</b> רוחבי + Code Review מופעל</span><span id="govSlaRate">⏳ מחשב SLA...</span>';
    boardCard.insertBefore(strip, document.getElementById('boardPanel'));
    fetch('/api/tasks').then(r => r.json()).then(list => {
      const sys = list.filter(x => String(x.id||'').startsWith('SYS-'));
      const done = sys.filter(x => x.status === 'הושלם').length;
      const pct = sys.length ? Math.round((done / sys.length) * 100) : 100;
      const el = document.getElementById('govSlaRate');
      if (el) el.innerHTML = '✅ <b>השלמת מפת דרכים:</b> ' + done + '/' + sys.length + ' (' + pct + '%)';
    }).catch(()=>{});
  }
}, 1800);

// === SYS-180: 1-Click Auto-Detect Clipboard & Local Auto-Connect ===
(function () {
  const KEY_PATTERNS = {
    OPENAI_API_KEY: /^sk-[A-Za-z0-9_-]{20,}/,
    ANTHROPIC_API_KEY: /^sk-ant-[A-Za-z0-9_-]{20,}/,
    GROQ_API_KEY: /^gsk_[A-Za-z0-9]{20,}/,
    GEMINI_API_KEY: /^AIza[0-9A-Za-z_-]{30,}/,
    GITHUB_TOKEN: /^(ghp_|github_pat_)[A-Za-z0-9_]{20,}/
  };

  async function tryAutoFillFromClipboard() {
    const inp = document.getElementById('gtwSecret');
    const presetEl = document.getElementById('gtwPreset');
    if (!inp || !presetEl || inp.value.trim()) return;
    const k = (presetEl.value || '').split('|')[0];
    const rx = KEY_PATTERNS[k];
    if (!rx) return;
    try {
      const d = await (await fetch('/api/clipboard')).json();
      const txt = (d && d.text ? d.text : '').trim();
      if (rx.test(txt)) {
        inp.value = txt;
        inp.style.boxShadow = '0 0 0 2px #10b981';
        if (window.gToast) window.gToast('✅ מפתח זוהה והודבק אוטומטית מהלוח!');
      }
    } catch (_) {}
  }

  window.addEventListener('focus', () => {
    if (document.getElementById('globalToolWizard')) tryAutoFillFromClipboard();
  });

  const origOpen = window.openFocusedToolWizard;
  if (typeof origOpen === 'function') {
    window.openFocusedToolWizard = function (isAdd, targetName) {
      origOpen(isAdd, targetName);
      setTimeout(tryAutoFillFromClipboard, 250);
    };
  }
})();

// --- Safe Multi-Select & Normalization Patch ---
window.normTaskStatus = function(st) {
  const s = String(st || 'ממתין').trim();
  if (s === 'בוצע' || s === 'סגור' || s === 'completed') return 'הושלם';
  if (s === 'פתוח' || s === 'pending' || !s) return 'ממתין';
  if (s === 'running' || s === 'בעבודה') return 'בתהליך';
  return s;
};
window.normTaskPriority = function(pri) {
  const p = String(pri || 'בינוני').trim();
  if (p === 'גבוהה') return 'גבוה';
  if (p === 'בינונית') return 'בינוני';
  if (p === 'נמוכה') return 'נמוך';
  return p;
};
window.renderAllMultiSelects = function() {
  const tab = (typeof boardData !== 'undefined' && boardData.currentTab) ? boardData.currentTab : 'admin';
  const all = (typeof boardData !== 'undefined' && boardData.tasks) ? boardData.tasks : [];
  const tabTasks = all.filter(t => (t.type || (String(t.id || '').startsWith('SYS') ? 'admin' : 'life')) === tab);
  const doms = [...new Set(tabTasks.map(t => t.domain).filter(Boolean))];
  if (window.renderMultiSelect) {
    window.renderMultiSelect('msDomain', 'תחומים', doms, window.boardFilters.domains);
    window.renderMultiSelect('msPriority', 'תעדוף', ['קריטי', 'גבוה', 'בינוני', 'נמוך'], window.boardFilters.priorities);
    window.renderMultiSelect('msStatus', 'סטטוסים', ['ממתין', 'בתהליך', 'הושלם', 'ארכיון', 'בוטלה'], window.boardFilters.statuses);
  }
};
const _origShowBoardTab = window.showBoardTab;
window.showBoardTab = function(tab) {
  if (window.boardFilters) window.boardFilters.domains.clear();
  if (_origShowBoardTab) _origShowBoardTab(tab);
  if (window.renderAllMultiSelects) window.renderAllMultiSelects();
};
// === UNIVERSAL MCP + OAUTH 2.1 CONNECTOR UI ===
window.openMcpConnectModal = async function() {
  const r = await fetch('/api/mcp/config'); const d = await r.json(); if (!d.ok) return;
  const old = document.getElementById('mcp-modal'); if (old) old.remove();
  const m = document.createElement('div'); m.id = 'mcp-modal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9999;display:flex;align-items:center;justify-content:center;direction:rtl';
  const box = document.createElement('div');
  box.style.cssText = 'background:#1e293b;color:#fff;border:1px solid #334155;border-radius:12px;padding:20px;max-width:520px;width:92%';
  const top = document.createElement('div');
  top.style.cssText = 'display:flex;justify-content:space-between;margin-bottom:10px';
  const title = document.createElement('b'); title.style.color = '#38bdf8'; title.textContent = 'חיבור MCP + OAuth 2.1 אוניברסלי';
  const closeBtn = document.createElement('button'); closeBtn.textContent = 'X'; closeBtn.style.cssText = 'background:none;border:0;color:#94a3b8;cursor:pointer;font-weight:bold'; closeBtn.onclick = () => m.remove();
  top.append(title, closeBtn);
  const urlDiv = document.createElement('div'); urlDiv.style.cssText = 'font-size:12px;margin-bottom:8px;direction:ltr;text-align:left;color:#38bdf8'; urlDiv.textContent = d.url;
  const ta = document.createElement('textarea'); ta.readOnly = true; ta.value = d.configJson;
  ta.style.cssText = 'width:100%;height:150px;background:#0f172a;color:#a7f3d0;border:1px solid #334155;border-radius:8px;padding:8px;font-family:monospace;font-size:12px;direction:ltr;box-sizing:border-box';
  const copyBtn = document.createElement('button'); copyBtn.textContent = 'העתק הגדרת MCP';
  copyBtn.style.cssText = 'margin-top:10px;background:#22c55e;color:#052e16;border:0;padding:8px 16px;border-radius:8px;font-weight:bold;cursor:pointer';
  copyBtn.onclick = () => { navigator.clipboard.writeText(d.configJson); copyBtn.textContent = 'הועתק ללוח!'; };
  box.append(top, urlDiv, ta, copyBtn); m.appendChild(box); document.body.appendChild(m);
};
function mountMcpBtn() {
  if (document.getElementById('mcp-btn') || !document.body) return;
  const b = document.createElement('button'); b.id = 'mcp-btn'; b.textContent = 'MCP Auth';
  b.style.cssText = 'position:fixed;bottom:16px;left:16px;z-index:9000;background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:20px;padding:6px 14px;font-size:12px;font-weight:bold;cursor:pointer';
  b.onclick = window.openMcpConnectModal; document.body.appendChild(b);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountMcpBtn); else mountMcpBtn();

window.saveTaskRoleDirect = async function(taskId, patch) {
  const list = Array.isArray(window.allTasks) ? window.allTasks : [];
  if (patch.status === 'הושלם' || patch.ownerRole === 'DONE') {
    const openBugs = list.filter(b => b.type === 'BUG' && b.parentTaskId === taskId && b.status !== 'הושלם');
    if (openBugs.length > 0) {
      alert('⛔ לא ניתן לסגור את המשימה ' + taskId + ' כל עוד יש לה ' + openBugs.length + ' באגים פתוחים: ' + openBugs.map(b => b.id).join(', '));
      if (typeof refreshBoard === 'function') refreshBoard();
      return;
    }
  }
  try {
    const r = await fetch('/api/tasks/meta', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: taskId, patch })
    });
    const d = await r.json();
    if (d.tasks && Array.isArray(window.allTasks)) window.allTasks = d.tasks;
  } catch (e) { console.error(e); }
  if (typeof window.refreshBoard === 'function') await window.refreshBoard();
  else if (typeof refreshBoard === 'function') await refreshBoard();
};

window.stepTaskRole = function(taskId, currentRole, dir) {
  const stages = window.TASK_ROLE_WF || [
    { key: 'PM', label: '📋 PM' }, { key: 'ARCH', label: '🏗️ ARCH' },
    { key: 'DEV', label: '💻 DEV' }, { key: 'QA', label: '🧪 QA' },
    { key: 'OPS', label: '🚀 OPS' }, { key: 'DONE', label: '✅ הושלם' }
  ];
  const idx = stages.findIndex(r => r.key === (currentRole || 'DEV'));
  const curIdx = idx === -1 ? 2 : idx;
  const nextIdx = Math.max(0, Math.min(stages.length - 1, curIdx + dir));
  const next = stages[nextIdx];
  const patch = { ownerRole: next.key };
  if (next.key === 'DONE') patch.status = 'הושלם';
  else if (next.key === 'PM') patch.status = 'ממתין';
  else patch.status = 'בתהליך';
  window.saveTaskRoleDirect(taskId, patch);
};

window._lifeosGlobalSearchBound = true;
document.addEventListener("keydown", function(e) {
  if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K" || e.key === "ל")) {
    e.preventDefault();
    if (window.openGSection) window.openGSection("boardPanel", "\uD83D\uDCCB לוח משימות ומסננים");
    setTimeout(() => { const inp = document.getElementById("fSearch"); if (inp) { inp.focus(); inp.select(); } }, 120);
  }
});

;(function(){
  if (window._lifeOsCleanMaster2026) return;
  window._lifeOsCleanMaster2026 = true;
  window._wakeEnabled = false;
  const st = document.createElement('style');
  st.textContent = 'html,body{height:100dvh!important;max-height:100dvh!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#0f172a!important}#mcp-btn,#btnArchTop,#btnTunnelTop,#btnCopyRulesTop,#enterpriseControlBar,#localPrivacyBadge,#gHead .g-badge,#gHead>div:first-child>button:not(:first-child),body>button,body>a,body>div:not(#gRoot):not(#gMod):not(#gSide):not(#gToast):not(#gWfModalMaster),[id*="Omni"],[id*="Float"]{display:none!important}#gHead{position:fixed!important;top:0!important;left:0!important;right:0!important;height:54px!important;padding:0 12px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;z-index:10005!important;background:rgba(15,23,42,0.98)!important;border-bottom:1px solid #1e293b!important}#gRoot{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-height:100dvh!important;padding-top:54px!important;padding-bottom:0!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;box-sizing:border-box!important}#main,#workspaceSplitRow,#main>div:first-child{flex:1 1 auto!important;min-height:0!important;height:100%!important;max-height:100%!important;margin:0!important;display:flex!important;flex-direction:column!important;overflow:hidden!important}#chatThread{flex:1 1 auto!important;min-height:0!important;width:100%!important;overflow-y:auto!important;padding:8px!important;margin:0!important;box-sizing:border-box!important}#chatThread pre,#chatThread code{direction:ltr!important;text-align:left!important;unicode-bidi:isolate!important;white-space:pre!important;overflow-x:auto!important;background:#020617!important;color:#38bdf8!important;padding:8px!important;border-radius:8px!important}.g-msg-bar{display:flex;gap:6px;margin-top:6px;padding-top:6px;border-top:1px solid rgba(148,163,184,0.2)}.g-msg-b{background:#0f172a;color:#94a3b8;border:1px solid #334155;border-radius:999px;padding:3px 10px;font-size:0.74rem;cursor:pointer}';
  (document.head || document.documentElement).appendChild(st);
  window.openFullWFCenter = async function() {
    document.getElementById('gWfModalMaster')?.remove();
    const ov = document.createElement('div'); ov.id = 'gWfModalMaster';
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.96);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:12px;direction:rtl;font-family:system-ui,sans-serif;';
    const box = document.createElement('div'); box.style.cssText = 'background:#0f172a;border:1px solid #38bdf8;border-radius:16px;padding:18px;max-width:860px;width:100%;max-height:90vh;overflow:auto;color:#f1f5f9;';
    const hdr = document.createElement('div'); hdr.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;border-bottom:1px solid #1e293b;padding-bottom:10px;';
    hdr.innerHTML = '<strong style="font-size:1.05rem;color:#38bdf8;">🎛️ מרכז בקרת WF-על וסנכרון כלים</strong>';
    const cls = document.createElement('button'); cls.type = 'button'; cls.textContent = '✕ סגור'; cls.style.cssText = 'background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer;';
    cls.onclick = () => ov.remove(); hdr.appendChild(cls);
    const body = document.createElement('div'); body.innerHTML = '⏳ טוען נתוני WF...';
    box.append(hdr, body); ov.appendChild(box); document.body.appendChild(ov);
    try {
      const r = await (await fetch('/api/tasks')).json();
      const tasks = Array.isArray(r) ? r : (r.tasks || []);
      const done = tasks.filter(t => t.status === 'הושלם');
      const open = tasks.filter(t => t.status !== 'הושלם');
      const kpi = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;"><div style="background:#020617;border:1px solid #1e293b;padding:10px;border-radius:10px;text-align:center;"><div style="font-size:1.3rem;font-weight:800;color:#38bdf8;">' + tasks.length + '</div><div style="font-size:0.78rem;color:#94a3b8;">סה״כ WF</div></div><div style="background:#020617;border:1px solid #1e293b;padding:10px;border-radius:10px;text-align:center;"><div style="font-size:1.3rem;font-weight:800;color:#34d399;">' + done.length + '</div><div style="font-size:0.78rem;color:#94a3b8;">סגורים</div></div><div style="background:#020617;border:1px solid #1e293b;padding:10px;border-radius:10px;text-align:center;"><div style="font-size:1.3rem;font-weight:800;color:#fbbf24;">' + open.length + '</div><div style="font-size:0.78rem;color:#94a3b8;">פתוחים</div></div></div>';
      const listH = open.map(t => '<div style="background:#020617;border:1px solid #1e293b;border-radius:8px;padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px;"><div><strong style="color:#38bdf8;">[' + t.id + ']</strong> ' + t.title + '</div><button type="button" data-wf-ok="' + t.id + '" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:4px 9px;font-size:0.76rem;font-weight:700;cursor:pointer;">✅ סגור</button></div>').join('');
      body.innerHTML = kpi + '<strong style="color:#fbbf24;">📋 משימות פתוחות (' + open.length + '):</strong>' + listH;
      body.querySelectorAll('[data-wf-ok]').forEach(b => b.onclick = async () => { const id = b.getAttribute('data-wf-ok'); await fetch('/api/tasks/' + encodeURIComponent(id), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'הושלם', ownerRole: 'DONE' }) }); window.gToast && window.gToast('✅ [' + id + '] נסגר!'); window.openFullWFCenter(); });
    } catch (e) { body.textContent = '❌ שגיאה: ' + e.message; }
  };
  let wakeMuted = false;
  setInterval(() => {
    if (!wakeMuted) { const wb = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').includes('היי גוגל: פעיל')); if (wb) { wakeMuted = true; wb.click(); } }
    const ti = document.getElementById('taskInput');
    if (ti && ti.parentElement && !document.getElementById('gChatCamBtn')) { const cam = document.createElement('button'); cam.id = 'gChatCamBtn'; cam.type = 'button'; cam.textContent = '📸'; cam.className = 'btn btn-secondary'; cam.style.cssText = 'width:auto;padding:0 12px;font-size:1rem;margin:0;border-color:#38bdf8;color:#38bdf8;'; cam.onclick = () => window.gToast && window.gToast('📸 צילום מסך פעיל'); ti.parentElement.insertBefore(cam, ti.nextSibling); }
    const sb = document.getElementById('gSide');
    if (sb && !document.getElementById('gSideWfCenterBtn')) { const b = document.createElement('button'); b.type = 'button'; b.id = 'gSideWfCenterBtn'; b.className = 'g-nav'; b.textContent = '🎛️ מרכז בקרת WF-על'; sb.insertBefore(b, sb.children.item(2)); }
    const th = document.getElementById('chatThread');
    if (th) { Array.from(th.children).forEach(msg => { if (msg.dataset.v2Bar) return; const txt = (msg.textContent || '').trim(); if (txt.length < 15 || txt.includes('חושב ומעבד') || txt.includes('התחל שיחה')) return; msg.dataset.v2Bar = '1'; const bar = document.createElement('div'); bar.className = 'g-msg-bar'; const b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'g-msg-b'; b1.textContent = '📋 העתק'; b1.onclick = () => { navigator.clipboard?.writeText(txt); b1.textContent = '✅ הועתק'; setTimeout(() => b1.textContent = '📋 העתק', 1500); }; const b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'g-msg-b'; b2.textContent = '📝 הפוך למשימה'; b2.onclick = async () => { await fetch('/api/pilot/queue-task', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: txt.slice(0, 110) }) }); window.gToast && window.gToast('✅ נוסף למשימות!'); }; bar.append(b1, b2); msg.appendChild(bar); }); }
  }, 600);
  document.addEventListener('click', function(e) { if (e.target && (e.target.id === 'gSideWfCenterBtn' || (e.target.textContent || '').includes('מרכז בקרת WF'))) { e.preventDefault(); e.stopImmediatePropagation(); document.getElementById('gSide')?.classList.remove('open'); window.openFullWFCenter(); } }, true);
})();

;(function(){
  if (window._lifeOsMasterCompleteV4) return;
  window._lifeOsMasterCompleteV4 = true;
  window.captureScreenToChat = async function() {
    try {
      if (!navigator.mediaDevices?.getDisplayMedia) { window.gToast && window.gToast('📸 הדבק צילום מסך עם Ctrl+V'); return; }
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      const track = stream.getVideoTracks()[0];
      const imgCap = new ImageCapture(track);
      const bmp = await imgCap.grabFrame();
      track.stop();
      const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
      c.getContext('2d').drawImage(bmp, 0, 0);
      const dataUrl = c.toDataURL('image/png');
      if (!window.chatAttachments) window.chatAttachments = [];
      window.chatAttachments.push({ name: 'screenshot-' + Date.now() + '.png', dataUrl });
      if (window.renderChatAttachments) window.renderChatAttachments();
      window.gToast && window.gToast('✅ צילום המסך צורף לשיחה!');
    } catch (e) { window.gToast && window.gToast('📸 צילום מסך בוטל או הדבק עם Ctrl+V'); }
  };
  window.openFullWFCenter = async function() {
    document.getElementById('gWfModalMaster')?.remove();
    const ov = document.createElement('div'); ov.id = 'gWfModalMaster';
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.96);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:12px;direction:rtl;font-family:system-ui,sans-serif;';
    const box = document.createElement('div'); box.style.cssText = 'background:#0f172a;border:1px solid #38bdf8;border-radius:16px;padding:18px;max-width:860px;width:100%;max-height:90vh;overflow:auto;color:#f1f5f9;';
    const hdr = document.createElement('div'); hdr.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;border-bottom:1px solid #1e293b;padding-bottom:10px;';
    hdr.innerHTML = '<strong style="font-size:1.05rem;color:#38bdf8;">🎛️ מרכז בקרת WF-על וסנכרון כלים</strong>';
    const cls = document.createElement('button'); cls.type = 'button'; cls.textContent = '✕ סגור'; cls.style.cssText = 'background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer;';
    cls.onclick = () => ov.remove(); hdr.appendChild(cls);
    const body = document.createElement('div'); body.innerHTML = '⏳ טוען נתוני WF...';
    box.append(hdr, body); ov.appendChild(box); document.body.appendChild(ov);
    try {
      const r = await (await fetch('/api/tasks')).json();
      const tasks = Array.isArray(r) ? r : (r.tasks || []);
      const done = tasks.filter(t => t.status === 'הושלם');
      const open = tasks.filter(t => t.status !== 'הושלם');
      const bar = '<div style="margin-bottom:10px;display:flex;gap:8px;"><button type="button" id="wfRunAlignBtn" style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer;">🧭 הרץ יישור קו וסריקה</button></div>';
      const kpi = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;"><div style="background:#020617;border:1px solid #1e293b;padding:10px;border-radius:10px;text-align:center;"><div style="font-size:1.3rem;font-weight:800;color:#38bdf8;">' + tasks.length + '</div><div style="font-size:0.78rem;color:#94a3b8;">סה״כ WF</div></div><div style="background:#020617;border:1px solid #1e293b;padding:10px;border-radius:10px;text-align:center;"><div style="font-size:1.3rem;font-weight:800;color:#34d399;">' + done.length + '</div><div style="font-size:0.78rem;color:#94a3b8;">סגורים</div></div><div style="background:#020617;border:1px solid #1e293b;padding:10px;border-radius:10px;text-align:center;"><div style="font-size:1.3rem;font-weight:800;color:#fbbf24;">' + open.length + '</div><div style="font-size:0.78rem;color:#94a3b8;">פתוחים / QA</div></div></div>';
      const listH = open.map(t => '<div style="background:#020617;border:1px solid #1e293b;border-radius:8px;padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px;"><div><strong style="color:#38bdf8;">[' + t.id + ']</strong> ' + t.title + '</div><button type="button" data-wf-ok="' + t.id + '" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:4px 9px;font-size:0.76rem;font-weight:700;cursor:pointer;">✅ סגור</button></div>').join('');
      body.innerHTML = bar + kpi + '<strong style="color:#fbbf24;">📋 משימות פתוחות (' + open.length + '):</strong>' + listH;
      body.querySelector('#wfRunAlignBtn').onclick = async () => { await fetch('/api/system/align', { method: 'POST' }); window.gToast && window.gToast('✅ יישור קו הושלם!'); window.openFullWFCenter(); };
      body.querySelectorAll('[data-wf-ok]').forEach(b => b.onclick = async () => { const id = b.getAttribute('data-wf-ok'); await fetch('/api/tasks/' + encodeURIComponent(id), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'הושלם', ownerRole: 'DONE' }) }); window.gToast && window.gToast('✅ [' + id + '] נסגר!'); window.openFullWFCenter(); });
    } catch (e) { body.textContent = '❌ שגיאה: ' + e.message; }
  };
  setInterval(() => { const cam = document.getElementById('gChatCamBtn'); if (cam && !cam.dataset.realCap) { cam.dataset.realCap = '1'; cam.onclick = window.captureScreenToChat; } }, 800);
})();
