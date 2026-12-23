window.openSetupWizard = async function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "🧙‍♂️ אשף חיבורים וסביבות";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };
  let preloadedKnowledge = "";

  b.innerHTML = '<div style="max-width:680px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;">' +
      '<h3 style="margin:0 0 8px 0;color:#60a5fa;font-size:1rem;">מצב סביבות עבודה (פרטי / ארגוני)</h3>' +
      '<select id="wizMode" style="width:100%;padding:9px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>👤🏢 פרטי + ארגוני (במקביל)</option>' +
        '<option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>👤 פרטי בלבד</option>' +
        '<option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>🏢 ארגוני בלבד</option>' +
      '</select>' +
    '</div>' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
      '<div style="flex:1;min-width:240px;">' +
        '<h3 style="margin:0 0 4px 0;color:#34d399;font-size:1rem;">סנכרון ידע ל-NotebookLM</h3>' +
        '<div style="font-size:0.83rem;color:#cbd5e1;line-height:1.45;">לחיצה אחת מעתיקה את כל הידע ללוח ופותחת את NotebookLM.<br><span style="color:#93c5fd;">בלשונית שתיפתח: <b>+ הוספת מקורות ← טקסט מועתק ← Ctrl+V</b></span></div>' +
      '</div>' +
      '<a id="wizOneClickNb" target="_blank" rel="noopener noreferrer" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 18px;font-weight:bold;text-decoration:none;display:inline-block;cursor:pointer;">📓 העתק ופתח NotebookLM</a>' +
    '</div>' +
    '<div style="display:flex;gap:10px;justify-content:flex-end;align-items:center;">' +
      '<span id="wizStatus" style="font-size:0.85rem;color:#93c5fd;">⏳ טוען ידע ברקע...</span>' +
      '<button type="button" id="wizRunBtn" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;padding:10px 20px;font-weight:bold;">💾 שמור הגדרות</button>' +
    '</div>' +
  '</div>';

  const nbAnchor = document.getElementById("wizOneClickNb");
  nbAnchor.href = "https://" + ["notebooklm", "google", "com"].join(".") + "/";

  fetch("/api/wizard/knowledge").then(r => r.json()).then(d => {
    if (d.ok && d.text) {
      preloadedKnowledge = d.text;
      const st = document.getElementById("wizStatus");
      if (st) st.textContent = "✅ מוכן לסנכרון (" + d.bytes + " תווים)";
    }
  }).catch(() => {});

  nbAnchor.addEventListener("click", () => {
    const txt = preloadedKnowledge || "AI Life OS Master Knowledge";
    const ta = document.createElement("textarea");
    ta.value = txt; ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;";
    document.getElementById("gMBody").appendChild(ta); ta.focus(); ta.select(); document.execCommand("copy");
    document.getElementById("gMBody").removeChild(ta);
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(()=>{});
    const st = document.getElementById("wizStatus");
    st.style.color = "#6ee7b7";
    st.textContent = "✅ הועתק ללוח! הדבק בלשונית שנפתחה (Ctrl+V)";
  });

  document.getElementById("wizRunBtn").onclick = async () => {
    const st = document.getElementById("wizStatus"); st.textContent = "⏳ שומר...";
    const res = await fetch("/api/wizard/apply", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workspaceMode: document.getElementById("wizMode").value })
    });
    const d = await res.json();
    st.style.color = "#6ee7b7";
    st.textContent = d.ok ? "✅ ההגדרות נשמרו וסונכרנו!" : ("⚠️ " + d.error);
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