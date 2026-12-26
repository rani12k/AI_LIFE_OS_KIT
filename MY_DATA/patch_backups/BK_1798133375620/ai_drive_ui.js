(function () {
  window._driveState = { q: '', layout: 'list', cat: 'הכל', year: '', scrollTop: 0 };

  function syncToAiDrive(fileList) {
    if (!fileList || !fileList.length) return;
    const topicSel = document.getElementById('topicLockSelect');
    const topicName = (topicSel && topicSel.value) ? topicSel.options[topicSel.selectedIndex]?.text : '';
    const promptTxt = (document.getElementById('taskInput')?.value || '').trim() || topicName || ('שיחה (' + new Date().toLocaleDateString('he-IL') + ')');
    Array.from(fileList).forEach(f => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          await fetch('/api/uploads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.name, dataBase64: reader.result, contextNote: promptTxt }) });
          setTimeout(enrichChatFileCards, 450);
        } catch (_) {}
      };
      reader.readAsDataURL(f);
    });
  }

  window.showReturnToDriveBanner = function() {
    document.getElementById('gReturnDrivePill')?.remove();
    const pill = document.createElement('button');
    pill.id = 'gReturnDrivePill'; pill.type = 'button';
    pill.textContent = '↩️ חזרה לספריית הקבצים (לאותו מיקום)';
    pill.style.cssText = 'position:fixed;top:66px;left:50%;transform:translateX(-50%);z-index:1050;background:#2563eb;color:#fff;border:1px solid #60a5fa;padding:8px 18px;border-radius:999px;font-size:0.86rem;font-weight:600;cursor:pointer;box-shadow:0 8px 25px rgba(0,0,0,0.5);';
    pill.onclick = () => { pill.remove(); window.openAiDriveModal(true); };
    document.body.appendChild(pill);
  };

  window.jumpToFileInChat = function(fileName, contextNote) {
    const bodyEl = document.getElementById('gMBody');
    if (bodyEl) window._driveState.scrollTop = bodyEl.scrollTop;
    if (window.closeGModal) window.closeGModal();
    window.showReturnToDriveBanner();
    enrichChatFileCards();
    const thread = document.getElementById('chatThread');
    if (!thread) return;
    const msgs = Array.from(thread.children);
    const cleanNote = (contextNote || '').replace(/^הועלה בצאט$/, '').trim();
    const target = msgs.find(m => m.textContent.includes(fileName)) || (cleanNote ? msgs.find(m => m.textContent.includes(cleanNote.slice(0, 20))) : null) || msgs[0];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.style.outline = '2px solid #38bdf8'; setTimeout(() => { target.style.outline = ''; }, 2800);
    }
  };
  window.executeAttachToTarget = async function(url, fileName, mode, topicVal) {
    try {
      if (mode === 'new') { const t = document.getElementById('chatThread'); if (t) t.innerHTML = ''; }
      else if (mode === 'topic' && topicVal) { const sel = document.getElementById('topicLockSelect'); if (sel) { sel.value = topicVal; sel.dispatchEvent(new Event('change', { bubbles: true })); } }
      const res = await fetch(url); const blob = await res.blob();
      const file = new File([blob], fileName, { type: blob.type || 'application/octet-stream' });
      const dt = new DataTransfer(); dt.items.add(file);
      const inp = document.getElementById('chatFileInput');
      if (inp) { inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true })); document.getElementById('gForwardPicker')?.remove(); document.getElementById('gReturnDrivePill')?.remove(); if (window.closeGModal) window.closeGModal(); if (window.gToast) window.gToast('📎 "' + fileName + '" הועבר וצורף!'); }
    } catch (_) { if (window.gToast) window.gToast('שגיאה בצירוף קובץ', true); }
  };

  window.openForwardPicker = function(url, fileName) {
    document.getElementById('gForwardPicker')?.remove();
    const topics = Array.from(document.getElementById('topicLockSelect')?.options || []).filter(o => o.value).map(o => ({ mode: 'topic', val: o.value, label: '🏷️ נושא שמור: ' + o.text }));
    const histMsgs = Array.from(document.querySelectorAll('#chatThread .user-msg, #chatThread > div')).filter(m => m.textContent.trim().length > 4 && m.textContent.trim().length < 140).slice(-8).map(m => ({ mode: 'current', val: '', label: '🕒 שיחה בהיסטוריה: ' + m.textContent.trim().slice(0, 48) + '...' }));
    const targets = [{ mode: 'current', val: '', label: '💬 השיחה הפעילה הנוכחית' }, { mode: 'new', val: '', label: '✨ פתח שיחה חדשה נקייה עם קובץ זה' }, ...topics, ...histMsgs];
    const ov = document.createElement('div'); ov.id = 'gForwardPicker';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,0.85);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
    ov.onclick = e => { if (e.target === ov) ov.remove(); };
    ov.innerHTML = '<div style="background:#0f172a;border:1px solid #475569;border-radius:14px;width:430px;max-width:94vw;padding:16px;display:flex;flex-direction:column;gap:10px;box-shadow:0 24px 60px rgba(0,0,0,0.8);"><div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:0.95rem;color:#f8fafc;">📤 העבר לשיחה: ' + fileName + '</strong><button type="button" class="g-btn" id="gCloseFwd" style="padding:3px 9px;font-size:0.8rem;">✕</button></div><input id="gFwdSearch" placeholder="🔍 חפש שיחה, נושא או הודעה..." style="padding:8px 12px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;outline:none;"><div id="gFwdList" style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;"></div></div>';
    document.body.appendChild(ov);
    ov.querySelector('#gCloseFwd').onclick = () => ov.remove();
    const renderT = (q = '') => {
      const listEl = ov.querySelector('#gFwdList'); listEl.innerHTML = '';
      targets.filter(t => !q || t.label.toLowerCase().includes(q.toLowerCase())).forEach(t => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'g-nav'; b.style.cssText = 'padding:9px 12px;font-size:0.85rem;';
        b.innerHTML = '<span>' + t.label + '</span><span>➤</span>';
        b.onclick = () => window.executeAttachToTarget(url, fileName, t.mode, t.val);
        listEl.appendChild(b);
      });
    };
    ov.querySelector('#gFwdSearch').addEventListener('input', e => renderT(e.target.value));
    renderT();
  };

  async function enrichChatFileCards() {
    const thread = document.getElementById('chatThread'); if (!thread) return;
    try {
      const r = await fetch('/api/uploads'); const d = await r.json(); const files = d.files || [];
      Array.from(thread.children).forEach(msg => {
        if (msg.querySelector('.g-chat-file-bar')) return;
        const matched = files.filter(f => msg.textContent.includes(f.name) || (f.contexts || []).some(c => c.note && c.note.length > 8 && msg.textContent.includes(c.note.slice(0, 22))));
        if (!matched.length) return;
        const bar = document.createElement('div'); bar.className = 'g-chat-file-bar';
        bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid rgba(148,163,184,0.25);';
        matched.forEach(f => {
          const item = document.createElement('div'); item.style.cssText = 'display:inline-flex;align-items:center;gap:6px;background:#0f172a;border:1px solid #334155;border-radius:8px;padding:4px 9px;font-size:0.78rem;';
          const lbl = document.createElement('span'); lbl.textContent = '📎 ' + f.name;
          const viewA = document.createElement('a'); viewA.href = f.url; viewA.target = '_blank'; viewA.textContent = '👁️ פתח'; viewA.style.cssText = 'color:#38bdf8;text-decoration:none;font-weight:600;padding:2px 6px;background:rgba(56,189,248,0.14);border-radius:5px;';
          const dlA = document.createElement('a'); dlA.href = f.url + '?download=1'; dlA.download = f.name; dlA.textContent = '⬇️ הורד'; dlA.style.cssText = 'color:#cbd5e1;text-decoration:none;font-weight:600;padding:2px 6px;background:rgba(148,163,184,0.14);border-radius:5px;';
          const fwdB = document.createElement('button'); fwdB.type = 'button'; fwdB.textContent = '📤 העבר'; fwdB.style.cssText = 'background:rgba(16,185,129,0.16);border:none;color:#6ee7b7;cursor:pointer;font-weight:600;padding:2px 6px;border-radius:5px;';
          fwdB.onclick = () => window.openForwardPicker(f.url, f.name);
          item.append(lbl, viewA, dlA, fwdB); bar.appendChild(item);
        });
        msg.appendChild(bar);
      });
    } catch (_) {}
  }
  window.openAiDriveModal = async function(restoreState) {
    document.getElementById('gSide')?.classList.remove('open');
    document.getElementById('gReturnDrivePill')?.remove();
    if (window.closeGModal) window.closeGModal();
    const titleEl = document.getElementById('gMTit'), bodyEl = document.getElementById('gMBody'), modalEl = document.getElementById('gMod');
    if (!titleEl || !bodyEl || !modalEl) return;
    titleEl.textContent = '📁 ספריית מדיה וקבצים (AI Drive)'; bodyEl.innerHTML = '<div style="color:#94a3b8;">טוען...</div>'; modalEl.classList.add('open');
    try {
      const r = await fetch('/api/uploads'); const d = await r.json();
      const files = (d.files || []).sort((a, b) => (b.lastUsed || 0) - (a.lastUsed || 0));
      const st = window._driveState || { q: '', layout: 'list', cat: 'הכל', year: '', scrollTop: 0 };
      if (!restoreState) { st.q = ''; st.cat = 'הכל'; st.year = ''; st.scrollTop = 0; }
      const render = () => {
        const flt = files.filter(f => (st.cat === 'הכל' || f.category === st.cat) && (!st.year || (f.createdAt || '').startsWith(st.year)) && (!st.q || f.name.toLowerCase().includes(st.q.toLowerCase())));
        const area = bodyEl.querySelector('#gDriveArea'); if (!area) return; area.innerHTML = '';
        if (!flt.length) { area.innerHTML = '<div style="color:#94a3b8;padding:16px;">אין תוצאות.</div>'; return; }
        area.style.cssText = st.layout === 'list' ? 'display:flex !important;flex-direction:column !important;gap:6px !important;max-width:940px;margin:0 auto;' : 'display:grid !important;grid-template-columns:repeat(auto-fill, minmax(265px, 1fr)) !important;gap:10px !important;';
        flt.forEach(f => {
  const lastCtx = (f.contexts && f.contexts.length) ? f.contexts[f.contexts.length - 1].note : "";
  const dtStr = f.createdAt ? f.createdAt.replace("T", " ").slice(0, 10) : "";
  const isImg = /\.(png|jpg|jpeg|webp|gif)$/i.test(f.name || "");
  const icon = isImg ? "🖼️" : "📄";
  const card = document.createElement("div");
  card.style.cssText = "position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px;background:#1e293b;border:1px solid #334155;border-radius:12px;padding:10px 14px;";
  const info = document.createElement("div");
  info.style.cssText = "display:flex;align-items:center;gap:12px;min-width:0;flex:1;cursor:pointer;";
  info.onclick = () => window.open(f.url, "_blank");
  info.innerHTML = "<div style=\"width:36px;height:36px;border-radius:10px;background:#0f172a;display:flex;align-items:center;justify-content:center;font-size:1.15rem;flex-shrink:0;\">" + icon + "</div>"
    + "<div style=\"min-width:0;flex:1;\"><div style=\"font-size:0.9rem;font-weight:600;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\">" + f.name + "</div>"
    + "<div style=\"font-size:0.75rem;color:#94a3b8;margin-top:2px;\">" + (f.size || "") + " • " + dtStr + " • " + (f.category || "") + "</div></div>";
  const menuBtn = document.createElement("button");
  menuBtn.type = "button"; menuBtn.textContent = "⋮";
  menuBtn.style.cssText = "background:transparent;border:none;color:#94a3b8;font-size:1.35rem;padding:4px 10px;cursor:pointer;border-radius:8px;flex-shrink:0;";
  const pop = document.createElement("div");
  pop.style.cssText = "display:none;position:absolute;left:12px;top:46px;z-index:50;background:#0b1120;border:1px solid #475569;border-radius:10px;padding:6px;min-width:165px;box-shadow:0 10px 25px rgba(0,0,0,0.6);flex-direction:column;gap:4px;";
  const mkItem = (txt, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.style.cssText = "text-align:right;background:transparent;border:none;color:#f1f5f9;padding:8px 10px;border-radius:6px;font-size:0.84rem;cursor:pointer;width:100%;"; b.onclick = (e) => { e.stopPropagation(); pop.style.display = "none"; fn(); }; return b; };
  pop.append(
    mkItem("📤 העבר לצ\u0027אט", () => window.openForwardPicker(f.url, f.name)),
    mkItem("💬 שיחה מקורית", () => window.jumpToFileInChat(f.name, lastCtx)),
    mkItem("👁️ פתח קובץ", () => window.open(f.url, "_blank")),
    mkItem("⬇️ הורד למכשיר", () => { const a = document.createElement("a"); a.href = f.url + "?download=1"; a.download = f.name; a.click(); })
  );
  menuBtn.onclick = (e) => { e.stopPropagation(); const open = pop.style.display === "flex"; document.querySelectorAll(".gdrive-pop").forEach(x => x.style.display = "none"); pop.style.display = open ? "none" : "flex"; };
  pop.className = "gdrive-pop";
  card.append(info, menuBtn, pop);
  area.appendChild(card);
});
      };
      const years = Array.from(new Set(files.map(f => (f.createdAt || '').slice(0, 4)).filter(Boolean)));
      bodyEl.innerHTML = '<div style="max-width:740px;margin:0 auto 12px;display:flex;flex-direction:column;gap:6px;"><div style="display:flex;align-items:center;gap:8px;background:#1e293b;border:1px solid #475569;border-radius:999px;padding:4px 12px;"><span>🔍</span><input id="gDriveSearch" value="' + st.q.replace(/"/g, '&quot;') + '" placeholder="חפש קובץ ב-AI Drive..." style="flex:1;background:transparent;border:none;color:#fff;font-size:0.88rem;outline:none;"><button type="button" class="g-btn" id="gLayoutCards" style="padding:3px 9px;font-size:0.75rem;">⊞</button><button type="button" class="g-btn" id="gLayoutList" style="padding:3px 9px;font-size:0.75rem;">☰</button><button type="button" class="g-btn" id="gToggleAdv" style="padding:3px 10px;font-size:0.75rem;">⚙️ סינון</button></div><div id="gAdvBar" style="display:none;flex-wrap:wrap;gap:6px;justify-content:center;background:#0b1120;padding:8px;border-radius:10px;"><select id="gDriveYear" style="padding:4px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:999px;font-size:0.78rem;"><option value="">📅 כל השנים</option>' + years.map(y => '<option value="' + y + '">' + y + '</option>').join('') + '</select><button type="button" class="g-btn" style="padding:4px 10px;font-size:0.78rem;" data-cat="הכל">הכל</button><button type="button" class="g-btn" style="padding:4px 10px;font-size:0.78rem;" data-cat="מסמך">מסמכים</button><button type="button" class="g-btn" style="padding:4px 10px;font-size:0.78rem;" data-cat="תמונה">תמונות</button></div></div><div id="gDriveArea"></div>';
      const sInp = bodyEl.querySelector('#gDriveSearch');
      bodyEl.querySelector('#gToggleAdv').onclick = () => { const adv = bodyEl.querySelector('#gAdvBar'); adv.style.display = adv.style.display === 'none' ? 'flex' : 'none'; };
      sInp.addEventListener('input', e => { st.q = e.target.value; render();
      bodyEl.querySelector('#gDriveYear').addEventListener('change', e => { st.year = e.target.value; render();
      bodyEl.querySelector('#gLayoutCards').onclick = () => { st.layout = 'cards'; render();
      bodyEl.querySelector('#gLayoutList').onclick = () => { st.layout = 'list'; render();
      bodyEl.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { st.cat = b.dataset.cat; render();
      render();
      if (restoreState && st.scrollTop) setTimeout(() => { bodyEl.scrollTop = st.scrollTop; }, 50);
    } catch (_) { bodyEl.innerHTML = 'שגיאה בטעינה.'; }
  };
  function bootDriveV8() {
    const inp = document.getElementById('chatFileInput'); if (inp && !inp._gDriveV8) { inp._gDriveV8 = true; inp.addEventListener('change', e => syncToAiDrive(e.target.files)); }
    enrichChatFileCards();
    const thread = document.getElementById('chatThread');
    if (thread && !thread._gEnrichObs) { thread._gEnrichObs = true; new MutationObserver(() => setTimeout(enrichChatFileCards, 300)).observe(thread, { childList: true }); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(bootDriveV8, 250)); else setTimeout(bootDriveV8, 250);
})();
// === CLEAN HUB MODE vs DEV MODE TOGGLE (ROAD-001) ===
window.applyLifeOsMode = function(mode) {
  localStorage.setItem('lifeos_ui_mode', mode);
  const isClean = (mode === 'clean');
  document.body.dataset.lifeosMode = mode;
  const devSelectors = ['#mcp-btn', '[data-dev-only]', '#patch-runner-box', '.dev-only'];
  devSelectors.forEach(sel => document.querySelectorAll(sel).forEach(el => { el.style.display = isClean ? 'none' : ''; }));
  document.querySelectorAll('button, div, section').forEach(el => {
    if (el.id !== 'lifeos-mode-btn' && el.children.length < 4 && /Patch Runner|Apply Patch|הרץ בראנר/i.test(el.textContent || '')) {
      if (el.tagName === 'SECTION' || el.className.includes('card') || el.id.includes('patch')) el.style.display = isClean ? 'none' : '';
    }
  });
  const btn = document.getElementById('lifeos-mode-btn');
  if (btn) btn.textContent = isClean ? '👤 מצב משתמש נקי' : '🛠️ מצב מפתח (Dev)';
};
window.toggleLifeOsMode = function() {
  const cur = localStorage.getItem('lifeos_ui_mode') || 'dev';
  window.applyLifeOsMode(cur === 'dev' ? 'clean' : 'dev');
};
setInterval(() => {
  if (!document.body || document.getElementById('lifeos-mode-btn')) return;
  const b = document.createElement('button'); b.id = 'lifeos-mode-btn';
  b.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:999990;background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:20px;padding:7px 14px;font-size:12px;font-weight:bold;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.4)';
  b.onclick = window.toggleLifeOsMode;
  document.body.appendChild(b);
  window.applyLifeOsMode(localStorage.getItem('lifeos_ui_mode') || 'dev');
}, 1000);
// === PWA MOBILE SERVICE WORKER & VIEWPORT (ROAD-002) ===
(function initPwaMobile() {
  if ('serviceWorker' in navigator) { navigator.serviceWorker.register('/sw.js').catch(() => {}); }
  if (document.head && !document.querySelector('meta[name="viewport"]')) {
    const m = document.createElement('meta'); m.name = 'viewport'; m.content = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'; document.head.appendChild(m);
  }
  if (document.head && !document.querySelector('link[rel="manifest"]')) {
    const l = document.createElement('link'); l.rel = 'manifest'; l.href = '/manifest.json'; document.head.appendChild(l);
  }
})();
// === ADD 'בוטלה' STATUS OPTION TO TASK DROPDOWNS ===
setInterval(function injectCancelledStatusOption() {
  document.querySelectorAll('select').forEach(sel => {
    const opts = Array.from(sel.options).map(o => o.value || o.textContent.trim());
    if (opts.includes('ממתין') && opts.includes('הושלם') && !opts.includes('בוטלה')) {
      const opt = document.createElement('option');
      opt.value = 'בוטלה'; opt.textContent = 'בוטלה';
      sel.appendChild(opt);
    }
  });
}, 1200);

// === ADD 'בוטלה' TO ALL STATUS SELECTS & FILTERS ===
setInterval(() => {
  document.querySelectorAll('select').forEach(sel => {
    const vals = Array.from(sel.options).map(o => o.value || o.textContent.trim());
    if ((vals.includes('בתהליך') || vals.includes('ארכיון')) && !vals.includes('בוטלה')) {
      const o = document.createElement('option'); o.value = 'בוטלה'; o.textContent = 'בוטלה'; sel.appendChild(o);
    }
  });
}, 600);
// === MOBILE RESPONSIVE OVERRIDES ===
(function injectMobileStyles() {
  if (document.getElementById('lifeos-mobile-css')) return;
  const st = document.createElement('style');
  st.id = 'lifeos-mobile-css';
  st.textContent = [
    '@media (max-width: 768px) {',
    '  body { overflow-x: hidden !important; padding-bottom: 70px !important; }',
    '  header, nav, .top-bar, #topBar { flex-wrap: wrap !important; height: auto !important; gap: 6px !important; padding: 8px !important; justify-content: center !important; }',
    '  header button, nav button, .top-bar button { position: static !important; margin: 2px !important; font-size: 12px !important; padding: 6px 10px !important; }',
    '  h1, h2, .brand-title { font-size: 16px !important; width: 100% !important; text-align: center !important; margin: 4px 0 !important; }',
    '  #gMod > div, [id*="modal"] > div { width: 96vw !important; max-width: 96vw !important; padding: 12px !important; margin: 8px auto !important; }',
    '  table { display: block !important; overflow-x: auto !important; white-space: nowrap !important; }',
    '  input, textarea, select { font-size: 16px !important; max-width: 100% !important; }',
    '  #mcp-btn { bottom: 12px !important; left: 12px !important; top: auto !important; padding: 6px 12px !important; font-size: 11px !important; }',
    '  #lifeos-mode-btn { bottom: 12px !important; right: 12px !important; padding: 6px 12px !important; font-size: 11px !important; }',
    '}'
  ].join('\n');
  document.head.appendChild(st);
  if (window.innerWidth <= 768 && !localStorage.getItem('lifeos_ui_mode')) {
    if (typeof window.applyLifeOsMode === 'function') window.applyLifeOsMode('clean');
  }
})();
// === 1-CLICK CLOUD DEPLOY TRIGGER ===
window.deployToRender1Click = async function() {
  try {
    const r = await fetch('/api/key'); const d = await r.json();
    if (d && d.key) { await navigator.clipboard.writeText(d.key); }
  } catch {}
  if (window.gToast) window.gToast('☁️ פותח את Render לפריסה מהירה (המפתח הועתק ללוח)');
  window.open('https://render.com', '_blank');
};
setInterval(() => {
  const side = document.getElementById('gSide');
  if (side && !document.getElementById('gDeployCloudBtn')) {
    const b = document.createElement('button'); b.id = 'gDeployCloudBtn'; b.type = 'button'; b.className = 'g-nav';
    b.textContent = '☁️ פריסה מהירה לענן (Render)';
    b.onclick = window.deployToRender1Click;
    side.insertBefore(b, side.lastElementChild);
  }
}, 1000);