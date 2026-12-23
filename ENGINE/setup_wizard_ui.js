window.openSetupWizard = async function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "🧙‍♂️ אשף חיבורים וסביבות (Zero-Touch)";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };
  b.innerHTML = '<div style="max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;">' +
      '<h3 style="margin:0 0 8px 0;color:#60a5fa;font-size:1rem;">1️⃣ מצב סביבות עבודה (Dual-Workspace)</h3>' +
      '<select id="wizMode" style="width:100%;padding:9px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>☁️ ענן כחול + אפור (פרטי + ארגוני במקביל)</option>' +
        '<option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>👤 פרטי בלבד (BYOC + Passkey)</option>' +
        '<option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>🏢 ארגוני בלבד (SSO + Citrix)</option>' +
      '</select></div>' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;">' +
      '<h3 style="margin:0 0 8px 0;color:#34d399;font-size:1rem;">2️⃣ סנכרון אוטומטי ל-NotebookLM והקשחת אבטחה</h3>' +
      '<input id="wizGdocUrl" placeholder="הדבק קישור למסמך Google Doc קבוע (או השאר ריק)" style="width:100%;padding:9px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;"></div>' +
    '<div style="display:flex;gap:10px;justify-content:flex-end;align-items:center;">' +
      '<span id="wizStatus" style="font-size:0.85rem;color:#93c5fd;"></span>' +
      '<button type="button" id="wizRunBtn" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;padding:10px 20px;font-weight:bold;">🚀 החל וסנכרן בלחיצה</button></div></div>';
  document.getElementById("wizRunBtn").onclick = async () => {
    const st = document.getElementById("wizStatus"); st.textContent = "⏳ מסנכרן...";
    const res = await fetch("/api/wizard/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ workspaceMode: document.getElementById("wizMode").value, gdocUrl: document.getElementById("wizGdocUrl").value.trim() }) });
    const d = await res.json();
    st.textContent = d.ok ? ("✅ הושלם! (" + d.summary + ")") : ("⚠️ " + d.error);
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