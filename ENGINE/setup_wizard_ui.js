window.openSetupWizard = async function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "🧙‍♂️ אשף חיבורים וסביבות (Zero-Touch)";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };
  const lastNbSync = localStorage.getItem("lifeos_nb_last_sync") || "";

  b.innerHTML = '<div style="max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;">' +
      '<h3 style="margin:0 0 8px 0;color:#60a5fa;font-size:1rem;">1️⃣ מצב סביבות עבודה (פרטי / ארגוני)</h3>' +
      '<select id="wizMode" style="width:100%;padding:9px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>👤🏢 פרטי + ארגוני (במקביל)</option>' +
        '<option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>👤 פרטי בלבד</option>' +
        '<option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>🏢 ארגוני בלבד</option>' +
      '</select>' +
    '</div>' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '<h3 style="margin:0;color:#34d399;font-size:1rem;">2️⃣ חיבור וסנכרון מלא ל-NotebookLM</h3>' +
        (lastNbSync ? '<span style="font-size:0.78rem;color:#6ee7b7;background:rgba(16,185,129,0.15);padding:3px 9px;border-radius:999px;">✅ סונכרן לאחרונה: ' + lastNbSync + '</span>' : '') +
      '</div>' +
      '<p style="margin:8px 0 12px 0;font-size:0.84rem;color:#cbd5e1;">לחיצה אחת תאסוף את כל מסמכי הארכיטקטורה, תסנן סודות, ותוביל אותך צעד-אחר-צעד בתוך חלון זה.</p>' +
      '<button type="button" id="wizStartNbFlow" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 18px;font-weight:bold;">📓 חבר / סנכרן ל-NotebookLM עכשיו</button>' +
      '<div id="wizNbStepper" style="display:none;margin-top:14px;background:#0f172a;border:1px solid #3b82f6;border-radius:10px;padding:14px;flex-direction:column;gap:10px;">' +
        '<div id="wizNbStep1" style="font-size:0.88rem;color:#6ee7b7;">✅ <b>שלב 1 הושלם:</b> כל הידע העדכני נאסף והועתק אוטומטית ללוח!</div>' +
        '<div style="font-size:0.88rem;color:#e2e8f0;line-height:1.5;"><b>שלב 2:</b> לחץ על הכפתור מטה לפתיחת NotebookLM בחלון צף, בחר <b>+ הוספת מקורות ← טקסט מועתק</b>, והדבק (<b>Ctrl+V</b>).</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" id="wizOpenNbPopup" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;font-weight:bold;">🚀 פתח את NotebookLM בחלון צף</button>' +
          '<button type="button" id="wizDoneNbFlow" class="g-btn" style="background:#334155;border-color:#475569;color:#fff;">✅ סיימתי, סמן כמחובר</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div style="display:flex;gap:10px;justify-content:flex-end;align-items:center;">' +
      '<span id="wizStatus" style="font-size:0.85rem;color:#93c5fd;"></span>' +
      '<button type="button" id="wizRunBtn" class="g-btn" style="background:#0f766e;border-color:#0f766e;color:#fff;padding:10px 20px;font-weight:bold;">💾 שמור הגדרות סביבה</button>' +
    '</div>' +
  '</div>';

  document.getElementById("wizStartNbFlow").onclick = async () => {
    const btn = document.getElementById("wizStartNbFlow");
    btn.textContent = "⏳ אוסף ומעתיק ידע...";
    try {
      const r = await (await fetch("/api/wizard/knowledge")).json();
      if (r.ok && r.text) {
        const ta = document.createElement("textarea");
        ta.value = r.text; ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;";
        document.getElementById("gMBody").appendChild(ta); ta.focus(); ta.select(); document.execCommand("copy");
        document.getElementById("gMBody").removeChild(ta);
        if (navigator.clipboard) navigator.clipboard.writeText(r.text).catch(()=>{});
        document.getElementById("wizNbStep1").innerHTML = "✅ <b>שלב 1 הושלם:</b> " + r.bytes + " תווים של ידע עדכני הועתקו אוטומטית ללוח!";
        document.getElementById("wizNbStepper").style.display = "flex";
        btn.style.display = "none";
      }
    } catch (e) { btn.textContent = "⚠️ שגיאה: " + e.message; }
  };

  document.getElementById("wizOpenNbPopup").onclick = () => {
    const url = ["https:/", "notebooklm", "google", "com"].join(".") + "/";
    window.open(url, "notebooklm_wizard_win", "width=1100,height=780,menubar=no,toolbar=no,location=yes");
  };

  document.getElementById("wizDoneNbFlow").onclick = () => {
    const nowStr = new Date().toLocaleString("he-IL");
    localStorage.setItem("lifeos_nb_last_sync", nowStr);
    if (window.gToast) window.gToast("✅ NotebookLM סומן כמחובר ומסונכרן!");
    window.openSetupWizard();
  };

  document.getElementById("wizRunBtn").onclick = async () => {
    const st = document.getElementById("wizStatus"); st.textContent = "⏳ שומר הגדרות...";
    const res = await fetch("/api/wizard/apply", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workspaceMode: document.getElementById("wizMode").value })
    });
    const d = await res.json();
    st.textContent = d.ok ? ("✅ נשמר! (" + d.summary + ")") : ("⚠️ " + d.error);
  };
};

setInterval(() => {
  const s = document.getElementById("gSide");
  if (s && !document.getElementById("gWizBtn")) {
    const b = document.createElement("button"); b.id = "gWizBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "🧙‍♂️ אשף חיבורים וסביבות"; b.onclick = window.openSetupWizard;
    s.insertBefore(b, s.firstElementChild.nextSibling);
  }
}, 600);