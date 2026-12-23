window.openSetupWizard = async function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "🧙‍♂️ אשף חיבורים וסביבות (Zero-Touch)";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };
  const nbState = JSON.parse(localStorage.getItem("lifeos_nb_conn") || '{"connected":false,"lastSync":"","gdocUrl":""}');

  const badge = nbState.connected
    ? '<span style="background:rgba(16,185,129,0.2);color:#6ee7b7;border:1px solid rgba(16,185,129,0.4);padding:3px 10px;border-radius:999px;font-size:0.8rem;font-weight:bold;">🟢 מסונכרן אוטומטית (' + nbState.lastSync + ')</span>'
    : '<span style="background:rgba(239,68,68,0.2);color:#fca5a5;border:1px solid rgba(239,68,68,0.4);padding:3px 10px;border-radius:999px;font-size:0.8rem;font-weight:bold;">🔴 לא מחובר</span>';

  b.innerHTML = '<div style="max-width:700px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;">' +
      '<h3 style="margin:0 0 8px 0;color:#60a5fa;font-size:1rem;">1️⃣ מצב סביבות עבודה (פרטי / ארגוני)</h3>' +
      '<select id="wizMode" style="width:100%;padding:9px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>👤🏢 פרטי + ארגוני (במקביל)</option>' +
        '<option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>👤 פרטי בלבד</option>' +
        '<option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>🏢 ארגוני בלבד</option>' +
      '</select></div>' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:10px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '<h3 style="margin:0;color:#34d399;font-size:1rem;">2️⃣ סנכרון אוטומטי ללא מגע ל-Google Doc ו-NotebookLM</h3>' + badge + '</div>' +
      '<input id="wizGdocUrl" value="' + (nbState.gdocUrl || '') + '" placeholder="הדבק קישור למסמך Google Doc קבוע" style="width:100%;padding:8px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;">' +
      '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
        '<label class="g-btn" style="background:#334155;border-color:#475569;color:#e2e8f0;cursor:pointer;">📁 בחר קובץ מפתח JSON<input id="wizJsonFile" type="file" accept=".json" style="display:none;"></label>' +
        '<span id="wizJsonName" style="font-size:0.82rem;color:#94a3b8;">טרם נבחר קובץ</span></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">' +
        '<button type="button" id="wizConnectGdocBtn" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;font-weight:bold;">🚀 חבר וסנכרן 9,486 שורות עכשיו</button>' +
        '<a id="wizOpenNbLink" target="_blank" rel="noopener" class="g-btn" style="background:#0f766e;border-color:#0f766e;color:#fff;text-decoration:none;font-weight:bold;">📓 פתח NotebookLM לחיבור ה-Doc</a></div></div>' +
    '<div style="display:flex;justify-content:space-between;align-items:center;">' +
      '<span id="wizStatus" style="font-size:0.85rem;color:#93c5fd;"></span>' +
      '<button type="button" id="wizRunBtn" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;padding:10px 20px;font-weight:bold;">💾 שמור מצב סביבה</button></div></div>';

  document.getElementById("wizOpenNbLink").href = "https://" + ["notebooklm", "google", "com"].join(".") + "/";
  let loadedCreds = "";
  document.getElementById("wizJsonFile").onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    document.getElementById("wizJsonName").textContent = "✅ " + f.name;
    const r = new FileReader(); r.onload = () => { loadedCreds = r.result; }; r.readAsText(f);
  };

  document.getElementById("wizConnectGdocBtn").onclick = async () => {
    const st = document.getElementById("wizStatus"); st.textContent = "⏳ דוחף 9,486 שורות ל-Google Doc...";
    const gdocUrl = document.getElementById("wizGdocUrl").value.trim();
    const res = await fetch("/api/wizard/connect-gdoc", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ gdocUrl, credsJson: loadedCreds }) });
    const d = await res.json();
    if (d.ok) {
      localStorage.setItem("lifeos_nb_conn", JSON.stringify({ connected: true, lastSync: new Date().toLocaleString("he-IL"), gdocUrl }));
      st.style.color = "#6ee7b7"; st.textContent = "✅ כל המוח סונכרן בהצלחה!";
      setTimeout(() => window.openSetupWizard(), 800);
    } else { st.style.color = "#fca5a5"; st.textContent = "⚠️ " + d.error; }
  };

  document.getElementById("wizRunBtn").onclick = async () => {
    const st = document.getElementById("wizStatus"); st.textContent = "⏳ שומר...";
    const res = await fetch("/api/wizard/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ workspaceMode: document.getElementById("wizMode").value }) });
    const d = await res.json(); st.textContent = d.ok ? "✅ נשמר!" : ("⚠️ " + d.error);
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