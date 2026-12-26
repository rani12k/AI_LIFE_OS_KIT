(function () {
  const ROLES = [
    { id: 'DEV', label: 'Lead Developer (DEV)' },
    { id: 'SEC', label: 'Security & Governance (SEC)' },
    { id: 'OPS', label: 'DevOps & Automation (OPS)' },
    { id: 'PMO', label: 'PMO & Tasks (PMO)' }
  ];

  // תשתית רוחבית (SYS-170 / SYS-179) להעתקה אמינה גם בתוך Modals חסומי פוקוס
  window.gCopyText = async function(text, hostEl) {
    const val = String(text || '');
    if (!val) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(val);
        return true;
      }
    } catch (_) {}
    try {
      const container = hostEl || document.getElementById('gMBody') || document.body;
      const ta = document.createElement('textarea');
      ta.value = val;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:10px;left:10px;width:2px;height:2px;opacity:0.01;z-index:999999;';
      container.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, val.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return !!ok;
    } catch (_) {
      return false;
    }
  };

  window.executeGovernedPatch = async function(scriptText, roleId, taskId, autoRestart, statusEl, footerEl) {
    if (!scriptText || !scriptText.trim()) return;
    statusEl.style.display = 'block'; statusEl.style.color = '#93c5fd'; statusEl.textContent = 'Running governed execution...'; footerEl.innerHTML = '';
    try {
      const res = await fetch('/api/apply-patch', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ script: scriptText, role: roleId, taskId: taskId || '', autoRestart: !!autoRestart }) });
      const data = await res.json();
      if (!res.ok || !data.ok) { statusEl.style.color = '#f87171'; statusEl.textContent = 'ERROR:\n' + (data.error || data.stderr || ''); }
      else { statusEl.style.color = '#34d399'; statusEl.textContent = 'OK! Backup: ' + data.backup + '\n\n' + (data.stdout || '').trim(); }

      const copyB = document.createElement('button'); copyB.type = 'button'; copyB.className = 'g-btn';
      copyB.style.cssText = 'background:#0f766e;border-color:#0f766e;color:#fff;font-weight:bold;padding:8px 16px;';
      copyB.textContent = '\ud83d\udccb \u05d4\u05e2\u05ea\u05e7 \u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05e8\u05d9\u05e6\u05d4';
      copyB.onclick = async () => {
                let ok = false;
        try {
          const r = await fetch('/api/clipboard', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: statusEl.textContent }) });
          const j = await r.json();
          ok = !!j.ok;
        } catch (_) {}
        if (!ok) ok = await window.gCopyText(statusEl.textContent, footerEl);
        if (ok) {
          copyB.textContent = '\u2705 \u05d4\u05d5\u05e2\u05ea\u05e7 \u05dc\u05dc\u05d5\u05d7!';
          copyB.style.background = '#15803d';
          if (window.gToast) window.gToast('\u2705 \u05d4\u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05d4\u05d5\u05e2\u05ea\u05e7\u05d5 \u05dc\u05dc\u05d5\u05d7!');
          setTimeout(() => { copyB.textContent = '\ud83d\udccb \u05d4\u05e2\u05ea\u05e7 \u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05e8\u05d9\u05e6\u05d4'; copyB.style.background = '#0f766e'; }, 2200);
        } else {
          const rng = document.createRange(); rng.selectNodeContents(statusEl);
          const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(rng);
          if (window.gToast) window.gToast('\u05d4\u05d8\u05e7\u05e1\u05d8 \u05e1\u05d5\u05de\u05df \u2014 \u05dc\u05d7\u05e5 Ctrl+C', true);
        }
      };

      const refB = document.createElement('button'); refB.type = 'button'; refB.className = 'g-btn';
      refB.style.cssText = 'background:#2563eb;border-color:#2563eb;color:#fff;font-weight:bold;padding:8px 16px;';
      refB.textContent = '\ud83d\udd04 \u05e8\u05e2\u05e0\u05df \u05de\u05de\u05e9\u05e7';
      refB.onclick = () => { sessionStorage.setItem('gReopenPatchRunner', '1'); location.reload(); };

      footerEl.append(copyB, refB);
    } catch (e) { statusEl.style.color = '#f87171'; statusEl.textContent = 'Network Error'; }
  };

  window.openPatchRunnerModal = function(prefill) {
    document.getElementById('gSide')?.classList.remove('open');
    if (window.closeGModal) window.closeGModal();
    const tEl = document.getElementById('gMTit'), bEl = document.getElementById('gMBody'), mEl = document.getElementById('gMod');
    if (!tEl || !bEl || !mEl) return;
    tEl.textContent = '\u26a1 Patch Runner & Diagnostics (1-Click)'; bEl.innerHTML = '';
    const wrap = document.createElement('div'); wrap.style.cssText = 'max-width:900px;margin:0 auto;display:flex;flex-direction:column;gap:10px;';
    const top = document.createElement('div'); top.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#0b1120;padding:10px;border-radius:12px;border:1px solid #334155;';
    const rSel = document.createElement('select'); rSel.style.cssText = 'padding:7px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;font-size:0.85rem;';
    ROLES.forEach(r => { const o = document.createElement('option'); o.value = r.id; o.textContent = r.label; rSel.appendChild(o); });
    const tInp = document.createElement('input'); tInp.placeholder = 'Task ID (SYS-179)'; tInp.style.cssText = 'padding:7px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;width:150px;font-size:0.85rem;';

    const diagPsBtn = document.createElement('button'); diagPsBtn.type = 'button'; diagPsBtn.className = 'g-btn'; diagPsBtn.style.cssText = 'padding:6px 10px;font-size:0.8rem;border-color:#38bdf8;color:#38bdf8;';
    diagPsBtn.textContent = '\ud83d\udd0d \u05ea\u05d7\u05e7\u05d5\u05e8 PowerShell';
    diagPsBtn.onclick = () => { txt.value = 'Get-Date; git status -s; Select-String -Path "ENGINE\\dashboard.js" -Pattern "SYS-175|roadmap|type === .admin." -Context 2,4 | Select-Object -First 3'; runB.click(); };

    const diagClineBtn = document.createElement('button'); diagClineBtn.type = 'button'; diagClineBtn.className = 'g-btn'; diagClineBtn.style.cssText = 'padding:6px 10px;font-size:0.8rem;border-color:#a855f7;color:#d8b4fe;';
    diagClineBtn.textContent = '\ud83e\udd16 \u05ea\u05d7\u05e7\u05d5\u05e8 Cline';
    diagClineBtn.onclick = () => { txt.value = 'npx cline --version; git log -n 3 --oneline'; runB.click(); };

    const chkL = document.createElement('label'); chkL.style.cssText = 'display:inline-flex;align-items:center;gap:5px;font-size:0.82rem;color:#cbd5e1;';
    const chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = true; chkL.append(chk, 'Auto-restart');

    const pasteB = document.createElement('button'); pasteB.type = 'button'; pasteB.id = 'gPasteClipBtn'; pasteB.className = 'g-btn';
    pasteB.style.cssText = 'padding:6px 12px;font-size:0.82rem;border-color:#38bdf8;color:#38bdf8;';
    pasteB.textContent = '\ud83d\udccb \u05d4\u05d3\u05d1\u05e7 \u05de\u05d4\u05dc\u05d5\u05d7';
    pasteB.onclick = async () => {
      txt.focus();
      txt.select();
      try {
                const cr = await fetch('/api/clipboard');
        const cj = await cr.json();
        if (cj && cj.ok && cj.text) {
          txt.value = cj.text;
          pasteB.textContent = '\u2705 \u05d4\u05d5\u05d3\u05d1\u05e7!';
          if (window.gToast) window.gToast('\u2705 \u05d4\u05e1\u05e7\u05e8\u05d9\u05e4\u05d8 \u05d4\u05d5\u05d3\u05d1\u05e7 \u05de\u05d4\u05dc\u05d5\u05d7!');
          setTimeout(() => { pasteB.textContent = '\ud83d\udccb \u05d4\u05d3\u05d1\u05e7 \u05de\u05d4\u05dc\u05d5\u05d7'; }, 1800);
          return;
        }
      } catch (_) {}
      // Fallback כשהדפדפן חוסם קריאה אוטומטית מהלוח ב-HTTP: הכנת התיבה להדבקה מיידית
      txt.value = '';
      txt.placeholder = '\u2328\ufe0f \u05d4\u05d3\u05e4\u05d3\u05e4\u05df \u05d7\u05d5\u05e1\u05dd \u05e7\u05e8\u05d9\u05d0\u05d4 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u2014 \u05dc\u05d7\u05e5 \u05db\u05e2\u05ea Ctrl+V \u05db\u05d3\u05d9 \u05dc\u05d4\u05d3\u05d1\u05d9\u05e7...';
      txt.style.borderColor = '#38bdf8';
      txt.style.boxShadow = '0 0 0 2px rgba(56,189,248,0.45)';
      if (window.gToast) window.gToast('\u05d4\u05ea\u05d9\u05d1\u05d4 \u05de\u05d5\u05db\u05e0\u05d4 \u2014 \u05dc\u05d7\u05e5 \u05db\u05e2\u05ea Ctrl+V', true);
    };

    const clearB = document.createElement('button'); clearB.type = 'button'; clearB.className = 'g-btn';
    clearB.style.cssText = 'padding:6px 10px;font-size:0.8rem;border-color:#64748b;color:#cbd5e1;';
    clearB.textContent = '\ud83e\uddf9 \u05e0\u05e7\u05d4';
    clearB.onclick = () => { txt.value = ''; txt.focus(); };

    top.append(rSel, tInp, pasteB, clearB, diagPsBtn, diagClineBtn, chkL);

    const txt = document.createElement('textarea'); txt.placeholder = 'Click here and press Ctrl+V to paste script...'; txt.value = prefill || '';
    txt.style.cssText = 'width:100%;height:210px;background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:12px;padding:12px;font-family:Consolas,monospace;font-size:0.85rem;direction:ltr;outline:none;';

    const stBox = document.createElement('pre'); stBox.style.cssText = 'display:none;background:#0b1120;border:1px solid #334155;border-radius:10px;padding:12px;font-size:0.83rem;white-space:pre-wrap;direction:ltr;margin:0;max-height:220px;overflow-y:auto;';
    const ftBox = document.createElement('div'); ftBox.style.cssText = 'display:flex !important;justify-content:center;align-items:center;gap:16px;margin-top:12px;flex-wrap:wrap;';

    const runB = document.createElement('button'); runB.type = 'button'; runB.className = 'g-btn'; runB.style.cssText = 'background:#10b981;border-color:#10b981;color:#fff;font-weight:bold;justify-content:center;padding:10px;font-size:0.95rem;';
    runB.textContent = '\u26a1 Apply Patch / Run Diagnostic';
    runB.onclick = () => window.executeGovernedPatch(txt.value, rSel.value, tInp.value.trim(), chk.checked, stBox, ftBox);

    wrap.append(top, txt, runB, stBox, ftBox); bEl.appendChild(wrap); mEl.classList.add('open');
    setTimeout(() => txt.focus(), 60);
  };

  function boot() {
    const side = document.getElementById('gSide');
    if (side && !document.getElementById('gSidePatchBtn')) {
      const b = document.createElement('button'); b.type = 'button'; b.id = 'gSidePatchBtn'; b.className = 'g-nav';
      b.textContent = '\u26a1 Patch Runner & Diagnostics'; b.onclick = () => window.openPatchRunnerModal('');
      side.insertBefore(b, side.children[3] || null);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(() => { boot(); if (sessionStorage.getItem('gReopenPatchRunner')) { sessionStorage.removeItem('gReopenPatchRunner'); window.openPatchRunnerModal(''); } }, 180)); else setTimeout(() => { boot(); if (sessionStorage.getItem('gReopenPatchRunner')) { sessionStorage.removeItem('gReopenPatchRunner'); window.openPatchRunnerModal(''); } }, 180);

  (function injectLoopBannerWatcher(){
    setInterval(() => {
      const mTit = document.getElementById('gMTit');
      const mBody = document.getElementById('gMBody');
      if (!mTit || !mBody || !/Patch Runner/i.test(mTit.textContent)) return;
      if (!document.getElementById('gLoopAlertBanner')) {
        const b = document.createElement('div');
        b.id = 'gLoopAlertBanner';
        b.style.cssText = 'display:none;background:rgba(239,68,68,0.18);border:1px solid #ef4444;color:#fecaca;padding:10px 14px;border-radius:10px;margin-bottom:10px;font-size:0.86rem;justify-content:space-between;align-items:center;';
        b.innerHTML = '<span>🚨 <b>ANTI-LOOP CIRCUIT BREAKER:</b> זוהה לופ חוזר והרצת הפאץ׳ נחסמה להגנה על המערכת.</span><button type="button" id="gBannerResetBtn" class="g-btn" style="background:#ef4444;color:#fff;border:none;padding:4px 10px;font-size:0.8rem;">אפס חסימה</button>';
        mBody.prepend(b);
        b.querySelector('#gBannerResetBtn').onclick = async () => {
          await fetch('/api/patch/reset-breaker', { method: 'POST' });
          b.style.display = 'none';
          window.gToast && window.gToast('✅ Circuit Breaker אופס');
        };
      }
      fetch('/api/system/transverse-health').then(r => r.json()).then(d => {
        const el = document.getElementById('gLoopAlertBanner');
        if (el) el.style.display = (d.gate && d.gate.circuitBreakerOpen) ? 'flex' : 'none';
      }).catch(()=>{});
    }, 1200);
  })();
})();
