window.LifeOSClosedLoop = {
  openInRunner: function(taskId, title) {
    const tpl = "// NODE\n// ASSERT: Diagnose & fix [" + taskId + "] " + (title || "") + "\nconst fs = require('fs'), path = require('path');\nconsole.log('[ASSERT_PASS] Ready to execute " + taskId + "');";
    if (window.openPatchRunnerModal) window.openPatchRunnerModal(tpl);
    window.gToast && window.gToast("⚡ נפתח ב-Patch Runner להמשך טיפול ב-[" + taskId + "]");
  },
  escalateToChat: function(taskId, title, logTxt) {
    if (window.closeGModal) window.closeGModal();
    const inp = document.getElementById("taskInput");
    if (inp) {
      inp.value = "המשך טיפול במשימה [" + taskId + "]: " + (title || "") + "\nלוג חסימה אחרון:\n" + String(logTxt || "").slice(-400);
      inp.focus();
    }
    window.gToast && window.gToast("💬 פרטי המשימה הועברו לתיבת הצ׳אט הראשית — לחץ שלח");
  }
};

(function(){
  const st = document.getElementById("gSideZeroFlickerCss") || document.createElement("style");
  st.id = "gSideZeroFlickerCss";
  st.textContent = `
    #gSide { transition: none !important; overflow-y: auto !important; }
    #gSide button { transition: background 0.15s ease !important; }
    #gSideTestBtn { display: none !important; }
  `;
  if (!st.parentElement) (document.head || document.documentElement).appendChild(st);

  const instantClean = () => {
    const sb = document.getElementById("gSide");
    if (!sb) return;
    sb.querySelectorAll("button, a").forEach(el => {
      const t = (el.textContent || "").trim();
      if (t.includes("אשף חיבורים") || /legacy/i.test(t)) {
        el.style.display = "none";
      }
    });
  };
  instantClean();
  const sbObs = new MutationObserver(instantClean);
  const attachObs = () => {
    const sb = document.getElementById("gSide");
    if (sb) { instantClean(); sbObs.observe(sb, { childList: true, subtree: true }); }
    else requestAnimationFrame(attachObs);
  };
  attachObs();
})();


(function(){
  let mode = "single", timer = null;
  async function mountPilotCockpit() {
    const runBtn = Array.from(document.querySelectorAll("button")).find(b => (b.textContent || "").includes("הפעל תור טייס"));
    if (!runBtn) return;
    const container = runBtn.closest("#gMBody") || runBtn.parentElement?.parentElement || runBtn.parentElement;
    if (!container) return;
    let box = document.getElementById("pilotEnhancedCockpit");
    if (!box) {
      box = document.createElement("div"); box.id = "pilotEnhancedCockpit";
      box.style.cssText = "margin-bottom:14px;background:#0b1120;border:2px solid #38bdf8;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:12px;direction:rtl;color:#f8fafc;width:100%;box-sizing:border-box;";
      const pSt = document.getElementById("pilotSingleCockpitCss") || document.createElement("style");
    pSt.id = "pilotSingleCockpitCss";
    pSt.textContent = "#govKpiStrip > *:not(#pilotEnhancedCockpit) { display: none !important; }";
    if (!pSt.parentElement) (document.head || document.documentElement).appendChild(pSt);
      container.insertBefore(box, container.firstChild);
      Array.from(container.children).forEach(ch => { if (ch.id !== "pilotEnhancedCockpit") ch.style.display = "none"; });
    }
    let tasks = [];
    try { const r = await (await fetch("/api/tasks")).json(); tasks = Array.isArray(r) ? r : (r.tasks || []); } catch (_) {}
    const q = tasks.filter(t => (t.autopilot && t.status !== "הושלם"));
    const bl = tasks.filter(t => !q.includes(t) && t.status !== "הושלם" && t.wfStage !== "DONE").slice(0, 8);
    box.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid #1e293b;padding-bottom:10px;">
        <div style="display:flex;align-items:center;gap:8px;"><strong style="color:#38bdf8;font-size:1rem;">🎛️ מרכז שליטה ובקרה — טייס אוטונומי</strong><span style="background:#1e293b;border:1px solid #475569;padding:2px 10px;border-radius:999px;font-size:0.8rem;color:#fbbf24;">בתור: ${q.length}</span></div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" id="pRunNextBtn" style="padding:7px 15px;border-radius:8px;border:none;background:#8b5cf6;color:#fff;font-size:0.84rem;font-weight:800;cursor:pointer;">▶️ הרץ הבא בתור (${q.length})</button>
          <button type="button" id="pAutoToggleBtn" style="padding:7px 13px;border-radius:8px;border:1px solid ${mode==='continuous'?'#10b981':'#475569'};background:${mode==='continuous'?'#059669':'#1e293b'};color:#fff;font-size:0.82rem;font-weight:700;cursor:pointer;">${mode==='continuous'?'♾️ רציף: פעיל':'♾️ רציף: כבוי'}</button>
        </div>
      </div>
      <div style="display:flex;gap:8px;">
        <input id="pQInp" placeholder="✍️ הקלד משימה חדשה להוספה מיידית לתור הטייס האוטומטי..." style="flex:1;background:#020617;border:1px solid #475569;color:#f8fafc;border-radius:10px;padding:9px 14px;font-size:0.88rem;">
        <button id="pQAdd" type="button" style="background:#3b82f6;color:#fff;border:none;border-radius:10px;padding:9px 16px;font-weight:700;font-size:0.85rem;cursor:pointer;">➕ הוסף לתור</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;">
        <div style="background:#020617;border:1px solid #1e293b;border-radius:10px;padding:12px;">
          <div style="font-weight:700;color:#fbbf24;font-size:0.86rem;margin-bottom:8px;">🚀 בתור הטייס (${q.length})</div>
          <div style="display:flex;flex-direction:column;gap:6px;max-height:150px;overflow-y:auto;">${q.length ? q.map(t => `<div style="background:#0f172a;border:1px solid #334155;padding:7px 10px;border-radius:8px;font-size:0.82rem;display:flex;justify-content:space-between;"><span><strong>[${t.id}]</strong> ${t.title}</span><span style="color:#34d399;">● מוכן</span></div>`).join("") : '<span style="color:#64748b;font-size:0.82rem;">התור ריק. הוסף משימה למעלה או בחר מה-Backlog.</span>'}</div>
        </div>
        <div style="background:#020617;border:1px solid #1e293b;border-radius:10px;padding:12px;">
          <div style="font-weight:700;color:#93c5fd;font-size:0.86rem;margin-bottom:8px;">📋 משימות פתוחות ב-Backlog (הוספה בלחיצה)</div>
          <div style="display:flex;flex-direction:column;gap:6px;max-height:150px;overflow-y:auto;">${bl.length ? bl.map(t => `<div style="background:#0f172a;border:1px solid #1e293b;padding:7px 10px;border-radius:8px;font-size:0.82rem;display:flex;justify-content:space-between;align-items:center;gap:8px;"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><strong>[${t.id}]</strong> ${t.title}</span><button type="button" data-qt="${t.id}" style="background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:3px 9px;font-size:0.76rem;font-weight:700;cursor:pointer;">➕ לתור</button></div>`).join("") : '<span style="color:#64748b;font-size:0.82rem;">כל המשימות הושלמו!</span>'}</div>
        </div>
      </div>
      <div style="background:#020617;border:1px solid #334155;border-radius:10px;padding:12px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong style="color:#34d399;font-size:0.86rem;">📜 יומן ביצוע חי ושקיפות מלאה (Live Execution Log)</strong><span id="pExecStatus" style="font-size:0.78rem;color:#94a3b8;">מוכן להרצה</span></div><div id="pLastTaskBanner" style="background:#0f172a;border-right:4px solid #38bdf8;padding:8px 12px;border-radius:6px;margin-bottom:8px;font-size:0.88rem;color:#f8fafc;direction:rtl;text-align:right;">ℹ️ מוכן להרצה — בחר משימה מהרשימה ולחץ על <b>▶️ הרץ הבא בתור</b></div><pre id="pLiveFeed" style="margin:0;white-space:pre-wrap;font-family:system-ui,sans-serif;font-size:0.88rem;color:#e2e8f0;max-height:230px;overflow-y:auto;line-height:1.6;direction:rtl;text-align:right;background:#090d16;padding:10px;border-radius:8px;">טוען יומן הרצות...</pre></div><div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;color:#94a3b8;">
        <span>שלבי ביצוע: <strong style="color:#cbd5e1;">1. תכנון ➔ 2. ביצוע אטומי ➔ 3. אימות חוזים ➔ 4. סנכרון לענן</strong></span>
        <div style="display:flex;gap:6px;align-items:center;"><button id="pCopyLog" type="button" style="background:#1e3a8a;border:1px solid #3b82f6;color:#93c5fd;border-radius:8px;padding:5px 12px;font-weight:700;cursor:pointer;">📋 העתק לוג</button><button id="pClrLog" type="button" style="background:#1e293b;border:1px solid #475569;color:#cbd5e1;border-radius:8px;padding:5px 12px;cursor:pointer;">🧹 נקה לוג</button></div>
      </div>
    `;
    const renderPilotOutcome = (res) => {
          const st = document.getElementById("pExecStatus"), feed = document.getElementById("pLiveFeed"), bnr = document.getElementById("pLastTaskBanner");
          const rep = String(res.report || "");
          const isBlocked = res.blocked === true || res.ok === false || rep.includes("[BLOCKED]") || rep.includes("לא סומן כהושלם");
          /* CUMULATIVE_LOG_AND_COPY_V1 */ window._pilotSessionLog = (window._pilotSessionLog || []); if (rep) window._pilotSessionLog.unshift(rep); if (feed) feed.textContent = window._pilotSessionLog.join("\n\n====================\n\n");
          if (isBlocked) {
            if (st) { st.textContent = "🛑 נחסם: [" + (res.executed || "") + "] (נשאר פתוח)"; st.style.color = "#f87171"; }
            if (bnr) { bnr.style.borderRightColor = "#ef4444"; const tid = (res.executed || "").replace(/'/g, ""); const ttl = (res.title || "").replace(/'/g, ""); bnr.innerHTML = "🛑 <strong>נחסם לביטחונך [" + tid + "]:</strong> " + ttl + "<br><span style='color:#fca5a5;font-size:0.82rem;'>התהליך נעצר להגנת הקוד. בחר צעד המשך:</span><div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;'><button type='button' onclick=\"window.LifeOSClosedLoop.openInRunner('" + tid + "','" + ttl + "')\" style='background:#2563eb;color:#fff;border:none;border-radius:8px;padding:5px 10px;font-size:0.78rem;font-weight:700;cursor:pointer;'>⚡ המשך ב-Patch Runner</button><button type='button' onclick=\"window.LifeOSClosedLoop.escalateToChat('" + tid + "','" + ttl + "',document.getElementById('pLiveFeed')?.textContent)\" style='background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;padding:5px 10px;font-size:0.78rem;font-weight:700;cursor:pointer;'>💬 העבר לשיחה הראשית</button></div>"; }
            window.gToast && window.gToast("🛑 משימה [" + (res.executed || "") + "] נחסמה ולא סומנה כהושלם", true);
          } else {
            if (st) { st.textContent = "✅ הושלמה: [" + (res.executed || "") + "]"; st.style.color = "#34d399"; }
            if (bnr) { bnr.style.borderRightColor = "#10b981"; bnr.innerHTML = "✅ <strong>בוצעה ואומתה [" + (res.executed || "") + "]:</strong> " + (res.title || "") + " ➔ <span style='color:#34d399'>הושלם וסונכרן (DONE)</span>"; }
            window.gToast && window.gToast("✅ הושלמה ואומתה משימה [" + (res.executed || "") + "]!");
          }
        };
    const runOne = async () => {
      const st = document.getElementById("pExecStatus"), feed = document.getElementById("pLiveFeed");
      if (st) { st.textContent = "⏳ מריץ כעת משימה..."; st.style.color = "#fbbf24"; }
      try {
        const res = await (await fetch("/api/autopilot/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })).json();
        if (res.empty) {
          mode = "single"; clearInterval(timer);
          if (st) { st.textContent = "✅ התור הושלם במלואו"; st.style.color = "#34d399"; }
          mountPilotCockpit(); return;
        }
        renderPilotOutcome(res);
        await mountPilotCockpit();
        if (mode === "continuous") setTimeout(runOne, 1500);
      } catch (e) { if (st) st.textContent = "❌ שגיאת הרצה"; }
    };
    /* FIX_CONTINUOUS_TOGGLE_V1 */
    const togBtn = box.querySelector("#pAutoToggleBtn");
    if (togBtn) togBtn.onclick = function() {
      mode = (mode === "continuous") ? "single" : "continuous";
      togBtn.textContent = mode === "continuous" ? "♾️ רציף: פעיל" : "♾️ רציף: כבוי";
      togBtn.style.background = mode === "continuous" ? "#059669" : "#1e293b";
      togBtn.style.borderColor = mode === "continuous" ? "#10b981" : "#475569";
      if (mode === "continuous" && q.length > 0) runOne();
    };
    const cBtn = box.querySelector("#pCopyLog");
    if (cBtn) cBtn.onclick = function(ev) {
      if (ev) { ev.preventDefault(); ev.stopPropagation(); }
      const feedEl = document.getElementById("pLiveFeed") || box.querySelector("#pLiveFeed");
      const txt = (feedEl && (feedEl.innerText || feedEl.textContent) || (window._pilotSessionLog || []).join("\n---\n") || "").trim();
      if (!txt) { cBtn.textContent = "⚠️ אין לוג"; setTimeout(function(){ cBtn.textContent = "📋 העתק לוג"; }, 1500); return; }
      try {
        const ta = document.createElement("textarea");
        ta.value = txt;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:0;left:0;width:2em;height:2em;opacity:0.01;z-index:2147483647;";
        (box || document.body).appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, txt.length);
        document.execCommand("copy");
        ta.remove();
      } catch (_) {}
      try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(function(){}); } catch (_) {}
      cBtn.textContent = "✅ הועתק!";
      setTimeout(function(){ cBtn.textContent = "📋 העתק לוג"; }, 1800);
    };
    const rBtn = box.querySelector("#pRunNextBtn");
    if (rBtn) rBtn.onclick = async () => {
      const st = document.getElementById("pExecStatus"), feed = document.getElementById("pLiveFeed");
      if (st) { st.textContent = "⏳ מבצע כעת..."; st.style.color = "#fbbf24"; } const bnrRun = document.getElementById("pLastTaskBanner"); if (bnrRun) { bnrRun.style.borderRightColor = "#f59e0b"; bnrRun.innerHTML = "⏳ <strong>הטייס מבצע כעת משימה מהתור...</strong><br><span style='color:#fde68a;font-size:0.82rem;'>שלבים: 1. ניתוח קבצים ➔ 2. כתיבת תיקון ➔ 3. אימות חוזים ➔ 4. סנכרון ל-GitHub</span>"; }
      try {
        const res = await (await fetch("/api/autopilot/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })).json();
        if (res.empty) { mode = "single"; if (st) { st.textContent = "✅ התור הושלם"; st.style.color = "#34d399"; } mountPilotCockpit(); return; }
        renderPilotOutcome(res);
        await mountPilotCockpit();
        if (mode === "continuous") setTimeout(() => document.getElementById("pRunNextBtn")?.click(), 1200);
      } catch (e) { if (st) st.textContent = "❌ שגיאה בהרצה"; }
    };
    const aBtn = box.querySelector("#pAutoToggleBtn");
    if (aBtn) aBtn.onclick = async () => {
      mode = (mode === "continuous") ? "single" : "continuous";
      window.gToast && window.gToast(mode === "continuous" ? "♾️ מצב רציף הופעל" : "⏸️ מצב רציף כובה");
      await mountPilotCockpit();
      if (mode === "continuous") setTimeout(() => document.getElementById("pRunNextBtn")?.click(), 400);
    };
    const add = async () => {
      const inp = box.querySelector("#pQInp"), title = inp.value.trim(); if (!title) return;
      inp.value = "";
      await fetch("/api/pilot/queue-task", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title }) });
      window.gToast && window.gToast("✅ המשימה נוספה לתור הטייס!"); mountPilotCockpit();
    };
    window.triggerPilotRunNow = async () => {
      const st = document.getElementById("pExecStatus"), feed = document.getElementById("pLiveFeed");
      if (st) { st.textContent = "⏳ מבצע כעת..."; st.style.color = "#fbbf24"; } const bnrRun = document.getElementById("pLastTaskBanner"); if (bnrRun) { bnrRun.style.borderRightColor = "#f59e0b"; bnrRun.innerHTML = "⏳ <strong>הטייס מבצע כעת משימה מהתור...</strong><br><span style='color:#fde68a;font-size:0.82rem;'>שלבים: 1. ניתוח קבצים ➔ 2. כתיבת תיקון ➔ 3. אימות חוזים ➔ 4. סנכרון ל-GitHub</span>"; }
      if (feed) feed.textContent = "🚀 משגר משימה לטייס האוטומטי ומבצע אימות חוזים...\n" + (feed.textContent || "");
      try {
        const res = await (await fetch("/api/autopilot/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })).json();
        if (res.empty) { if (st) st.textContent = "ℹ️ התור ריק"; window.gToast && window.gToast("ℹ️ אין משימות ממתינות בתור"); return; }
        if (st) { st.textContent = "✅ הושלמה: [" + res.executed + "]"; st.style.color = "#34d399"; }
        if (feed && res.report) feed.textContent = res.report;
        window.gToast && window.gToast("✅ הטייס השלים את [" + res.executed + "]: " + res.title);
      } catch (e) { if (st) st.textContent = "❌ שגיאה בהרצה"; }
      mountPilotCockpit();
      return;
      if (typeof window.dispatchAutopilotQueue === "function") await window.dispatchAutopilotQueue();
      setTimeout(mountPilotCockpit, 500);
    };
    const rNow = box.querySelector("#pRunNowBtn"); if (rNow) rNow.onclick = window.triggerPilotRunNow;
    box.querySelector("#pQAdd").onclick = add;
    box.querySelector("#pQInp").onkeydown = e => { if (e.key === "Enter") add(); };
    box.querySelectorAll("[data-qt]").forEach(b => b.onclick = async () => {
      await fetch("/api/pilot/queue-task", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ taskId: b.getAttribute("data-qt") }) });
      window.gToast && window.gToast("✅ הוכנס לתור!"); mountPilotCockpit();
    });
    fetch("/api/autopilot-log").then(r => r.json()).then(d => { const f = box.querySelector("#pLiveFeed"); if (f) f.textContent = d.log || d.text || "הטייס האוטומטי מוכן וממתין למשימות."; }).catch(() => {});
    const feeds = box.querySelectorAll("#pLiveFeed");
    if (feeds.length > 1) { feeds[0].closest("div[style*=\"background:#020617\"]")?.remove(); }
    const cpBtn = box.querySelector("#pCopyLog");
    if (cpBtn) cpBtn.onclick = async (e) => {
      e.preventDefault(); e.stopPropagation();
      const activeFeed = box.querySelector("#pLiveFeed");
      const logText = activeFeed ? activeFeed.textContent.trim() : "";
      if (!logText) { window.gToast && window.gToast("ℹ️ היומן ריק"); return; }
      try { await navigator.clipboard.writeText(logText); } catch (_) { const ta = document.createElement("textarea"); ta.value = logText; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
      const orig = cpBtn.textContent; cpBtn.textContent = "✅ היומן הועתק!";
      window.gToast && window.gToast("✅ יומן ההרצה הועתק במלואו ללוח!");
      setTimeout(() => { cpBtn.textContent = orig; }, 1800);
    };
    const clrBtn = box.querySelector("#pClrLog");
    if (clrBtn) clrBtn.onclick = async (e) => {
      e.preventDefault(); e.stopPropagation();
      await fetch("/api/pilot/clear-log", { method: "POST" }).catch(() => {});
      const activeFeed = box.querySelector("#pLiveFeed");
      if (activeFeed) activeFeed.textContent = "היומן נוקה — הטייס מוכן להרצה הבאה.";
      const bnr = box.querySelector("#pLastTaskBanner");
      if (bnr) { bnr.style.borderRightColor = "#38bdf8"; bnr.innerHTML = "ℹ️ מוכן להרצה — בחר משימה מהרשימה ולחץ על <b>▶️ הרץ הבא בתור</b>"; }
      window.gToast && window.gToast("🧹 יומן הטייס נוקה מהשרת ומהמסך!");
    };
  }
  new MutationObserver(() => {
    if (!document.getElementById("pilotEnhancedCockpit") && Array.from(document.querySelectorAll("button")).some(b => (b.textContent || "").includes("הפעל תור טייס"))) mountPilotCockpit();
  }).observe(document.body, { childList: true, subtree: true });
  mountPilotCockpit();
})();

(function(){
  if (!/^(localhost|127\.0\.0\.1)$/i.test(location.hostname)) return;
  let reloading = false;
  setInterval(async () => {
    if (reloading) return;
    try {
      const r = await (await fetch("/api/local-sync/status")).json();
      if (r && r.notice) {
        reloading = true;
        let b = document.getElementById("localAutoSyncBanner");
        if (!b) {
          b = document.createElement("div"); b.id = "localAutoSyncBanner";
          b.style.cssText = "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#0f172a;border:2px solid #f59e0b;color:#fbbf24;padding:14px 24px;border-radius:12px;font-weight:800;font-size:0.95rem;z-index:2147483647;box-shadow:0 15px 40px rgba(0,0,0,0.8);direction:rtl;";
          document.body.appendChild(b);
        }
        b.textContent = "🔄 התקבלו " + r.notice.behind + " עדכונים חדשים מהענן! השרת המקומי מאתחל ומרענן כעת אוטומטית...";
        setTimeout(() => location.reload(), 5500);
      }
    } catch (_) {}
  }, 5000);
})();

(function(){
  const origRestart = window.restartGSystem;
  window.restartGSystem = async function() {
    let ov = document.getElementById("gRestartOverlay");
    if (!ov) {
      ov = document.createElement("div"); ov.id = "gRestartOverlay";
      ov.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f8fafc;direction:rtl;font-family:sans-serif;gap:12px;";
      ov.innerHTML = "<div style='font-size:2rem;'>🔄</div><div style='font-size:1.2rem;font-weight:800;color:#fbbf24;'>מאתחל את השרת...</div><div style='font-size:0.9rem;color:#94a3b8;'>המסך יתרענן אוטומטית מיד עם עליית השרת</div>";
      document.body.appendChild(ov);
    }
    try { await fetch("/api/restart", { method: "POST" }); } catch (_) {}
    const poll = setInterval(async () => {
      try {
        const r = await fetch("/api/tasks", { cache: "no-store" });
        if (r.ok) { clearInterval(poll); location.reload(); }
      } catch (_) {}
    }, 1000);
  };
})();



(function(){
  async function runCleanRestart() {
    const host = document.getElementById("gRoot") || document.body;
    let ov = document.getElementById("gRestartOverlayV2");
    if (!ov) {
      ov = document.createElement("div"); ov.id = "gRestartOverlayV2";
      ov.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.95);z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f8fafc;direction:rtl;font-family:system-ui,sans-serif;gap:14px;text-align:center;";
      ov.innerHTML = "<div style='font-size:3rem;'>🔄</div><div style='font-size:1.4rem;font-weight:800;color:#fbbf24;'>מאתחל את השרת כעת...</div><div id='gRestartSub' style='font-size:1rem;color:#cbd5e1;'>ממתין לעליית השרת מחדש (המסך יתרענן אוטומטית)</div><button onclick='location.reload()' style='margin-top:12px;background:#3b82f6;color:#fff;border:none;border-radius:8px;padding:8px 18px;font-weight:700;cursor:pointer;'>רענן ידנית עכשיו</button>";
      host.appendChild(ov);
    }
    try { await fetch("/api/restart", { method: "POST" }); } catch (_) {}
    let tries = 0;
    const poll = setInterval(async () => {
      tries++;
      const sub = document.getElementById("gRestartSub");
      if (sub) sub.textContent = "בודק זמינות שרת... (ניסיון " + tries + ")";
      try {
        const r = await fetch("/api/tasks?t=" + Date.now(), { cache: "no-store" });
        if (r.ok) { clearInterval(poll); if (sub) sub.textContent = "✅ השרת עלה! מרענן מסך..."; setTimeout(() => location.reload(), 400); }
      } catch (_) {}
    }, 700);
  }
  window.restartGSystem = runCleanRestart;
  const bindBtn = () => {
    const btn = Array.from(document.querySelectorAll("#gSide button")).find(b => (b.textContent || "").includes("אתחול מערכת"));
    if (btn) btn.onclick = (e) => { e.preventDefault(); e.stopPropagation(); runCleanRestart(); };
  };
  bindBtn();
  setTimeout(bindBtn, 500);
})();

/* MODAL_SAFE_COPY_V3 */
document.addEventListener("click", function(e) {
  var btn = e.target && e.target.closest("#pCopyLog");
  if (!btn) return;
  e.preventDefault(); e.stopPropagation();
  var feed = document.getElementById("pLiveFeed");
  var txt = (feed && feed.textContent) ? feed.textContent.trim() : "";
  if (!txt) { btn.textContent = "⚠️ אין טקסט"; return; }
  var modal = document.getElementById("gMod");
  var container = modal || (feed ? feed.parentNode : null) || document.body;
  var ta = document.createElement("textarea");
  ta.value = txt;
  ta.style.cssText = "width:100%;height:90px;margin-top:8px;background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;padding:8px;font-size:13px;z-index:999999;position:relative;";
  container.appendChild(ta);
  try {
    ta.focus();
    ta.select();
  } catch(err) {}
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(function() {
      btn.textContent = "✅ הועתק ללוח!";
      if (window.notifySystem) window.notifySystem('success', 'הלוג הועתק בהצלחה ללוח');
      setTimeout(function(){ btn.textContent = "📋 העתק לוג"; }, 2000);
    }).catch(function() {
      btn.textContent = "📋 סומן — לחץ העתק";
      if (window.notifySystem) window.notifySystem('progress', 'סומן בתיבת הטקסט המרכזית (גוף המודאל)');
    });
  } else {
    btn.textContent = "📋 סומן — לחץ העתק";
    if (window.notifySystem) window.notifySystem('progress', 'סומן בתיבת הטקסט המרכזית (גוף המודאל)');
  }
}, true);

