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

  b.innerHTML = '<div style="max-width:680px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;">' +
      '<h3 style="margin:0 0 8px 0;color:#60a5fa;font-size:1rem;">מצב סביבות עבודה (פרטי / ארגוני)</h3>' +
      '<select id="wizMode" style="width:100%;padding:9px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>👤🏢 פרטי + ארגוני (במקביל)</option>' +
        '<option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>👤 פרטי בלבד</option>' +
        '<option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>🏢 ארגוני בלבד</option>' +
      '</select>' +
    '</div>' +
    '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<h3 style="margin:0;color:#34d399;font-size:1rem;">חיבור ל-NotebookLM</h3>' +
        badgeHtml +
      '</div>' +
      '<div style="display:flex;gap:6px;font-size:0.82rem;font-weight:bold;">' +
        '<span id="stPill1" style="flex:1;text-align:center;padding:6px;border-radius:8px;background:#2563eb;color:#fff;">שלב 1 מתוך 3: פתיחה</span>' +
        '<span id="stPill2" style="flex:1;text-align:center;padding:6px;border-radius:8px;background:#0f172a;color:#64748b;">שלב 2 מתוך 3: הדבקה</span>' +
        '<span id="stPill3" style="flex:1;text-align:center;padding:6px;border-radius:8px;background:#0f172a;color:#64748b;">שלב 3 מתוך 3: אישור</span>' +
      '</div>' +
      '<div id="wizStepBox" style="background:#0f172a;border:1px solid #334155;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:10px;">' +
        '<div style="font-size:0.9rem;color:#e2e8f0;"><b>שלב 1 מתוך 3:</b> המתן לטעינת הידע ולחץ לפתיחת NotebookLM.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" id="wizDownloadTxtBtn" class="g-btn" style="background:#0f766e;border-color:#0f766e;color:#fff;font-weight:bold;">📥 הורד קובץ LIVE_CONTEXT (.txt)</button><a id="wizOneClickNb" target="_blank" rel="noopener noreferrer" class="g-btn" style="background:#475569;border-color:#475569;color:#cbd5e1;padding:10px 18px;font-weight:bold;text-decoration:none;display:inline-block;pointer-events:none;">⏳ טוען חבילת ידע...</a></div>' +
      '</div>' +
    '</div>' +
    '<div style="display:flex;gap:10px;justify-content:flex-end;align-items:center;">' +
      '<span id="wizStatus" style="font-size:0.85rem;color:#93c5fd;"></span>' +
      '<button type="button" id="wizRunBtn" class="g-btn" style="background:#0f766e;border-color:#0f766e;color:#fff;padding:10px 20px;font-weight:bold;">💾 שמור הגדרות</button>' +
    '</div>' +
  '</div>';

  const defaultNbUrl = "https://" + ["notebooklm", "google", "com"].join(".") + "/";
  const nbAnchor = document.getElementById("wizOneClickNb");
  nbAnchor.href = nbState.notebookUrl || defaultNbUrl;

  fetch("/api/wizard/knowledge").then(r => r.json()).then(d => {
    if (d.ok && d.text) {
      preloadedKnowledge = d.text;
      nbAnchor.style.background = "#2563eb";
      nbAnchor.style.borderColor = "#2563eb";
      nbAnchor.style.color = "#fff";
      nbAnchor.style.pointerEvents = "auto";
      nbAnchor.textContent = "📓 העתק ופתח NotebookLM (" + d.bytes + " תווים)";
    }
  }).catch(() => {});

  document.getElementById("wizDownloadTxtBtn").onclick = async () => {
    const r = await (await fetch("/api/wizard/knowledge?t=" + Date.now())).json();
    if (r.ok && r.text) {
      const blob = new Blob([r.text], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "AI_LIFE_OS_LIVE_CONTEXT.txt";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      if (window.gToast) window.gToast("📥 קובץ LIVE_SYSTEM_CONTEXT הורד!");
    }
  };
  nbAnchor.addEventListener("click", (e) => {
    if (!preloadedKnowledge) { e.preventDefault(); return; }
    const ta = document.createElement("textarea");
    ta.value = preloadedKnowledge;
    ta.style.cssText = "position:fixed;top:0;left:0;width:20px;height:20px;opacity:0.01;";
    document.getElementById("gMBody").appendChild(ta);
    ta.focus(); ta.select(); ta.setSelectionRange(0, 999999);
    document.execCommand("copy");
    document.getElementById("gMBody").removeChild(ta);
    if (navigator.clipboard) navigator.clipboard.writeText(preloadedKnowledge).catch(()=>{});

    document.getElementById("stPill1").style.cssText = "flex:1;text-align:center;padding:6px;border-radius:8px;background:#0f172a;color:#6ee7b7;";
    document.getElementById("stPill2").style.cssText = "flex:1;text-align:center;padding:6px;border-radius:8px;background:#2563eb;color:#fff;";
    document.getElementById("wizStepBox").innerHTML =
      '<div style="font-size:0.9rem;color:#e2e8f0;line-height:1.55;"><b>שלב 2 מתוך 3:</b> בלשונית שנפתחה: פתח מחברת ← לחץ <b>+ הוספת מקורות</b> ← לחץ למטה על כפתור <b>טקסט שהועתק</b> ← הדבק (<b>Ctrl+V</b>) ולחץ <b>הוספה</b>.</div>' +
      '<div><button type="button" id="wizToStep3" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;font-weight:bold;">הוספתי למחברת, המשך לשלב 3 ←</button></div>';

    document.getElementById("wizToStep3").onclick = () => {
      document.getElementById("stPill2").style.cssText = "flex:1;text-align:center;padding:6px;border-radius:8px;background:#0f172a;color:#6ee7b7;";
      document.getElementById("stPill3").style.cssText = "flex:1;text-align:center;padding:6px;border-radius:8px;background:#10b981;color:#fff;";
      document.getElementById("wizStepBox").innerHTML =
        '<div style="font-size:0.9rem;color:#e2e8f0;"><b>שלב 3 מתוך 3:</b> הדבק כאן את קישור המחברת (אופציונלי) ואשר חיבור.</div>' +
        '<input id="wizNbUrlStep3" value="' + (nbState.notebookUrl || '') + '" placeholder="קישור למחברת (אופציונלי)" style="width:100%;padding:8px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;">' +
        '<div><button type="button" id="wizConfirmNb" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;font-weight:bold;">✅ סיים ונעל חיבור</button></div>';

      document.getElementById("wizConfirmNb").onclick = () => {
        localStorage.setItem("lifeos_nb_conn", JSON.stringify({
          connected: true,
          lastSync: new Date().toLocaleString("he-IL"),
          notebookUrl: (document.getElementById("wizNbUrlStep3")?.value || "").trim()
        }));
        if (window.gToast) window.gToast("🟢 המחברת חוברה בהצלחה!");
        window.openSetupWizard();
      };
    };
  });

  document.getElementById("wizRunBtn").onclick = async () => {
    const st = document.getElementById("wizStatus"); st.textContent = "⏳ שומר...";
    const res = await fetch("/api/wizard/apply", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workspaceMode: document.getElementById("wizMode").value })
    });
    const d = await res.json();
    st.style.color = "#6ee7b7";
    st.textContent = d.ok ? "✅ נשמר!" : ("⚠️ " + d.error);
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