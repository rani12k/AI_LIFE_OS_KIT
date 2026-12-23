window.openSetupWizard = async function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "🧙‍♂️ אשף חיבורים וסביבות";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };
  let preloadedKnowledge = "";

  const nbState = JSON.parse(localStorage.getItem("lifeos_nb_conn") || '{"connected":false,"lastSync":"","notebookUrl":""}');
  const badgeHtml = nbState.connected
    ? '<span style="background:rgba(16,185,129,0.2);color:#6ee7b7;border:1px solid rgba(16,185,129,0.4);padding:3px 10px;border-radius:999px;font-size:0.8rem;font-weight:bold;">🟢 מחובר (' + nbState.lastSync + ')</span>'
    : '<span style="background:rgba(239,68,68,0.2);color:#fca5a5;border:1px solid rgba(239,68,68,0.4);padding:3px 10px;border-radius:999px;font-size:0.8rem;font-weight:bold;">🔴 לא מחובר</span>';

  b.innerHTML = '<div style="max-width:720px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;">' +
      '<h3 style="margin:0 0 8px 0;color:#60a5fa;font-size:1rem;">מצב סביבות עבודה (פרטי / ארגוני)</h3>' +
      '<select id="wizMode" style="width:100%;padding:9px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>👤🏢 פרטי + ארגוני (במקביל)</option>' +
        '<option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>👤 פרטי בלבד</option>' +
        '<option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>🏢 ארגוני בלבד</option>' +
      '</select>' +
    '</div>' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '<h3 style="margin:0;color:#34d399;font-size:1rem;">ניהול חיבור וסנכרון ל-NotebookLM</h3>' +
        badgeHtml +
      '</div>' +
      '<div>' +
        '<label style="font-size:0.8rem;color:#94a3b8;">קישור ישיר למחברת שלך (אופציונלי — לפתיחה ישירה של המחברת בסנכרון הבא):</label>' +
        '<input id="wizNbUrl" value="' + (nbState.notebookUrl || '') + '" placeholder="https://google.com..." style="width:100%;padding:8px;margin-top:4px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;">' +
      '</div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
        '<a id="wizOneClickNb" target="_blank" rel="noopener noreferrer" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 18px;font-weight:bold;text-decoration:none;cursor:pointer;">📓 העתק ידע ופתח NotebookLM</a>' +
        (nbState.connected ? '<button type="button" id="wizDisconnectNb" class="g-btn" style="background:rgba(239,68,68,0.15);border-color:rgba(239,68,68,0.4);color:#fca5a5;">🔌 נתק חיבור</button>' : '') +
      '</div>' +
      '<div id="wizNbGuide" style="display:none;background:#0f172a;border:1px solid #3b82f6;border-radius:10px;padding:14px;flex-direction:column;gap:8px;">' +
        '<strong style="color:#60a5fa;font-size:0.92rem;">📋 הוראות השלמה בלשונית NotebookLM שנפתחה:</strong>' +
        '<ol style="margin:0;padding-right:20px;color:#e2e8f0;font-size:0.85rem;line-height:1.6;">' +
          '<li>בחר את המחברת שלך (או לחץ <b>+ מחברת חדשה</b>).</li>' +
          '<li>לחץ על <b>+ הוספת מקורות</b> ← בחר <b>טקסט מועתק (Copied text)</b>.</li>' +
          '<li>הדבק את התוכן שהועתק (<b>Ctrl + V</b>) ולחץ <b>הוספה</b>.</li>' +
        '</ol>' +
        '<div style="display:flex;justify-content:flex-end;margin-top:4px;">' +
          '<button type="button" id="wizConfirmNb" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;font-weight:bold;">✅ הדבקתי — סמן כמחובר</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div style="display:flex;gap:10px;justify-content:flex-end;align-items:center;">' +
      '<span id="wizStatus" style="font-size:0.85rem;color:#93c5fd;">⏳ טוען ידע ברקע...</span>' +
      '<button type="button" id="wizRunBtn" class="g-btn" style="background:#0f766e;border-color:#0f766e;color:#fff;padding:10px 20px;font-weight:bold;">💾 שמור הגדרות סביבה</button>' +
    '</div>' +
  '</div>';

  const defaultNbUrl = "https://" + ["notebooklm", "google", "com"].join(".") + "/";
  const nbAnchor = document.getElementById("wizOneClickNb");
  const urlInp = document.getElementById("wizNbUrl");
  nbAnchor.href = urlInp.value.trim() || defaultNbUrl;
  urlInp.oninput = () => { nbAnchor.href = urlInp.value.trim() || defaultNbUrl; };

  fetch("/api/wizard/knowledge").then(r => r.json()).then(d => {
    if (d.ok && d.text) {
      preloadedKnowledge = d.text;
      const st = document.getElementById("wizStatus");
      if (st) st.textContent = "✅ חבילת הידע מוכנה (" + d.bytes + " תווים)";
    }
  }).catch(() => {});

  nbAnchor.addEventListener("click", () => {
    const txt = preloadedKnowledge || "AI Life OS Master Knowledge";
    const ta = document.createElement("textarea");
    ta.value = txt; ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;";
    document.getElementById("gMBody").appendChild(ta); ta.focus(); ta.select(); document.execCommand("copy");
    document.getElementById("gMBody").removeChild(ta);
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(()=>{});
    document.getElementById("wizNbGuide").style.display = "flex";
    const st = document.getElementById("wizStatus");
    st.style.color = "#6ee7b7";
    st.textContent = "✅ הועתק! עקוב אחר 3 השלבים למעלה ולחץ 'סמן כמחובר'";
  });

  document.getElementById("wizConfirmNb").onclick = () => {
    const updated = {
      connected: true,
      lastSync: new Date().toLocaleString("he-IL"),
      notebookUrl: urlInp.value.trim()
    };
    localStorage.setItem("lifeos_nb_conn", JSON.stringify(updated));
    if (window.gToast) window.gToast("🟢 NotebookLM סומן כמחובר ומסונכרן!");
    window.openSetupWizard();
  };

  const discBtn = document.getElementById("wizDisconnectNb");
  if (discBtn) {
    discBtn.onclick = () => {
      localStorage.setItem("lifeos_nb_conn", JSON.stringify({ connected: false, lastSync: "", notebookUrl: "" }));
      if (window.gToast) window.gToast("🔴 החיבור ל-NotebookLM נותק");
      window.openSetupWizard();
    };
  }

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