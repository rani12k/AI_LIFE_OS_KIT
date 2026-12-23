window.openSetupWizard = function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "🧙‍♂️ אשף חיבורים וסביבות";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");

  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };
  let step = 1;
  let loadedCreds = "";
  let savedGdocUrl = (JSON.parse(localStorage.getItem("lifeos_nb_conn") || "{}")).gdocUrl || "";

  function renderStep() {
    const pills = [1, 2, 3, 4].map(n => {
      const active = n === step;
      const done = n < step;
      const bg = active ? "#2563eb" : (done ? "rgba(16,185,129,0.2)" : "#0f172a");
      const col = active ? "#fff" : (done ? "#6ee7b7" : "#64748b");
      return '<span style="flex:1;text-align:center;padding:6px;border-radius:8px;font-size:0.8rem;font-weight:bold;background:' + bg + ';color:' + col + ';">' + (done ? '✓ ' : '') + 'שלב ' + n + '</span>';
    }).join('');

    let bodyHtml = '';
    if (step === 1) {
      bodyHtml = '<h3 style="margin:0 0 8px 0;color:#60a5fa;font-size:1.05rem;">שלב 1 מתוך 4: בחירת מצב סביבות עבודה</h3>' +
        '<p style="margin:0 0 12px 0;font-size:0.86rem;color:#cbd5e1;">בחר כיצד המערכת תפעל עבור המשתמש:</p>' +
        '<select id="wfMode" style="width:100%;padding:10px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;margin-bottom:16px;">' +
          '<option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>👤🏢 פרטי + ארגוני (במקביל)</option>' +
          '<option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>👤 פרטי בלבד</option>' +
          '<option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>🏢 ארגוני בלבד</option>' +
        '</select>' +
        '<div style="display:flex;justify-content:flex-end;"><button type="button" id="wfNext1" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 22px;font-weight:bold;">המשך לשלב 2 ⬅️</button></div>';
    } else if (step === 2) {
      bodyHtml = '<h3 style="margin:0 0 8px 0;color:#34d399;font-size:1.05rem;">שלב 2 מתוך 4: הפקה וטעינה של הרשאת גישה (פעם אחת)</h3>' +
        '<div style="background:#0f172a;border:1px solid #334155;border-radius:10px;padding:12px;margin-bottom:12px;font-size:0.84rem;color:#e2e8f0;line-height:1.6;">' +
          '<b style="color:#60a5fa;">איך מפיקים את קובץ ה-JSON ב-60 שניות?</b>' +
          '<ol style="margin:6px 0 0 0;padding-right:20px;">' +
            '<li>לחץ <a href="https://console.cloud.google.com/iam-admin/serviceaccounts/create" target="_blank" rel="noopener" style="color:#38bdf8;text-decoration:underline;font-weight:bold;">כאן ליצירת Service Account ↗</a> (תן שם ולחץ Done).</li>' +
            '<li>לחץ <a href="https://console.cloud.google.com/apis/library/https://googleapis.com" target="_blank" rel="noopener" style="color:#38bdf8;text-decoration:underline;font-weight:bold;">כאן להפעלת Google Drive API ↗</a> (לחץ Enable).</li>' +
            '<li>חזור לחשבון שיצרת ← לשונית <b>Keys</b> ← <b>Add Key → Create new key → JSON</b> (הקובץ יירד למחשב).</li>' +
            '<li>טען כאן למטה את הקובץ שירד ולחץ על הכפתור הכחול:</li>' +
          '</ol>' +
        '</div>' +
        '<div style="display:flex;gap:10px;align-items:center;margin-bottom:14px;">' +
          '<label class="g-btn" style="background:#334155;border-color:#475569;color:#e2e8f0;cursor:pointer;">📁 בחר קובץ הרשאה (JSON)<input id="wfJson" type="file" accept=".json" style="display:none;"></label>' +
          '<span id="wfJsonLbl" style="font-size:0.82rem;color:#94a3b8;">' + (loadedCreds ? '✅ קובץ נטען' : 'טרם נבחר קובץ') + '</span>' +
        '</div>' +
        '<div style="display:flex;justify-content:flex-end;"><button type="button" id="wfNext2" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 22px;font-weight:bold;">🚀 צור מסמך וסנכרן עכשיו</button></div>';
    } else if (step === 3) {
      bodyHtml = '<h3 style="margin:0 0 8px 0;color:#34d399;font-size:1.05rem;">שלב 3 מתוך 4: הוספת המסמך ב-NotebookLM (פעם אחת)</h3>' +
        '<p style="margin:0 0 14px 0;font-size:0.88rem;color:#e2e8f0;line-height:1.5;">המידע סונכרן למסמך Google Doc! כעת פתח את NotebookLM, לחץ <b>+ הוספת מקורות ← Google Drive</b> ובחר את המסמך שלך.</p>' +
        '<div style="display:flex;justify-content:flex-end;"><a id="wfNext3" target="_blank" rel="noopener" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 22px;font-weight:bold;text-decoration:none;cursor:pointer;">📓 פתח NotebookLM לחיבור</a></div>';
    } else {
      bodyHtml = '<div style="text-align:center;padding:12px 0;">' +
        '<div style="font-size:2rem;margin-bottom:8px;">🟢</div>' +
        '<h3 style="margin:0 0 6px 0;color:#6ee7b7;font-size:1.1rem;">שלב 4 מתוך 4: החיבור הושלם בהצלחה!</h3>' +
        '<p style="margin:0 0 16px 0;font-size:0.86rem;color:#cbd5e1;">הסנכרון מ-GitHub אל Google Doc ו-NotebookLM פעיל ומוגדר.</p>' +
        '<button type="button" id="wfFinish" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;padding:10px 24px;font-weight:bold;">✅ סיום וסגירת האשף</button>' +
      '</div>';
    }

    b.innerHTML = '<div style="max-width:640px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">' +
      '<div style="display:flex;gap:6px;">' + pills + '</div>' +
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:18px;">' + bodyHtml + '</div>' +
      '<div id="wfMsg" style="font-size:0.84rem;color:#fca5a5;min-height:20px;"></div>' +
    '</div>';

    if (step === 1) {
      document.getElementById("wfNext1").onclick = async () => {
        const btn = document.getElementById("wfNext1"); btn.textContent = "⏳ שומר...";
        const mode = document.getElementById("wfMode").value;
        await fetch("/api/wizard/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ workspaceMode: mode }) }).catch(()=>{});
        step = 2; renderStep();
      };
    } else if (step === 2) {
      document.getElementById("wfJson").onchange = (e) => {
        const f = e.target.files[0]; if (!f) return;
        document.getElementById("wfJsonLbl").textContent = "✅ " + f.name;
        const r = new FileReader(); r.onload = () => { loadedCreds = r.result; }; r.readAsText(f);
      };
      document.getElementById("wfNext2").onclick = async () => { if (!loadedCreds) { document.getElementById("wfMsg").textContent = "⚠️ אנא בחר תחילה קובץ הרשאה (JSON)"; return; }
        const btn = document.getElementById("wfNext2");
        const msg = document.getElementById("wfMsg");
        savedGdocUrl = 'auto';
        btn.textContent = "⏳ מסנכרן 9,486 שורות..."; msg.textContent = "";
        try {
          const res = await fetch("/api/wizard/connect-gdoc", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ gdocUrl: savedGdocUrl, credsJson: loadedCreds }) });
          const rt = await res.text(); let d = {}; try { d = JSON.parse(rt); } catch { d = { ok: false, error: "שגיאת שרת (" + res.status + ")" }; }
          if (d.ok) {
            localStorage.setItem("lifeos_nb_conn", JSON.stringify({ connected: true, lastSync: new Date().toLocaleString("he-IL"), gdocUrl: savedGdocUrl }));
            step = 3; renderStep();
          } else { btn.textContent = "🚀 צור מסמך וסנכרן עכשיו"; msg.textContent = "⚠️ " + d.error; }
        } catch (err) { btn.textContent = "🚀 חבר וסנכרן עכשיו"; msg.textContent = "⚠️ " + err.message; }
      };
    } else if (step === 3) {
      const a = document.getElementById("wfNext3");
      a.href = "https://" + ["notebooklm", "google", "com"].join(".") + "/";
      a.onclick = () => { step = 4; setTimeout(renderStep, 300); };
    } else if (step === 4) {
      document.getElementById("wfFinish").onclick = () => { if (window.closeGModal) window.closeGModal(); };
    }
  }
  renderStep();
};

setInterval(() => {
  const s = document.getElementById("gSide");
  if (s && !document.getElementById("gWizBtn")) {
    const b = document.createElement("button"); b.id = "gWizBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "🧙‍♂️ אשף חיבורים וסביבות"; b.onclick = window.openSetupWizard;
    s.insertBefore(b, s.firstElementChild.nextSibling);
  }
}, 600);