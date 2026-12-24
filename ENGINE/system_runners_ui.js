window.openSystemRunners = function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "⚡ ספריית ראנרים מערכתית (System Runners)";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };
  const ok = localStorage.getItem("lifeos_nblm_key_ok") === "1";
  const saEmail = localStorage.getItem("lifeos_sa_email") || "";

  b.innerHTML = '<div style="max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">' +
    '<div style="background:#1e293b;border:1px solid #3b82f6;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:10px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '<h3 style="margin:0;color:#60a5fa;font-size:1.05rem;">🚀 New User Setup Runner (הקמה מקצה לקצה)</h3>' +
        '<select id="runWsMode" style="padding:6px 10px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;">' +
          '<option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>👤🏢 פרטי + ארגוני</option>' +
          '<option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>👤 פרטי בלבד</option>' +
          '<option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>🏢 ארגוני בלבד</option>' +
        '</select></div>' +
      '<div><button type="button" id="btnRunNewUser" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 20px;font-weight:bold;">⚡ הפעל Setup Runner למשתמש חדש</button></div>' +
    '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:12px;">' +
      '<div style="background:#1e293b;border:1px solid ' + (ok ? '#10b981' : '#f59e0b') + ';border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<h4 style="margin:0;color:#fbbf24;font-size:0.95rem;">🔑 שלב 1: הגדרת הרשאה ומסמך</h4>' +
          '<span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:#0f172a;color:' + (ok ? '#6ee7b7' : '#fcd34d') + ';">' + (ok ? '🟢 מחובר' : '⏳ בהגדרה') + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
          '<a id="btnCopyGcloud" href="https://shell.cloud.google.com/?show=terminal" target="_blank" rel="noopener" class="g-btn" style="font-size:0.78rem;background:#334155;border-color:#475569;color:#38bdf8;text-decoration:none;font-weight:bold;">1א. הפק והורד JSON</a>' +
          '<label class="g-btn" style="font-size:0.78rem;background:#2563eb;border-color:#2563eb;color:#fff;cursor:pointer;font-weight:bold;">1ב. טען JSON<input id="runJsonInp" type="file" accept=".json" style="display:none;"></label>' +
        '</div>' +
        (saEmail ? '<div style="background:#0f172a;border:1px solid #334155;border-radius:8px;padding:8px;font-size:0.78rem;color:#cbd5e1;display:flex;flex-direction:column;gap:6px;">' +
          '<button type="button" id="btnSmartCreateDoc" class="g-btn" style="font-size:0.82rem;background:#2563eb;border-color:#2563eb;color:#fff;font-weight:bold;width:100%;">📄 1ג. צור מסמך Google Doc ושתף אוטומטית</button><div id="docShareGuide" style="display:none;background:#0b1120;border:1px solid #3b82f6;border-radius:8px;padding:8px;font-size:0.8rem;color:#e2e8f0;line-height:1.5;">✅ <b>המייל הועתק ללוח ברקע!</b> בחלון הצף שנפתח:<br><style>@keyframes pulseRing{0%{box-shadow:0 0 0 0 rgba(59,130,246,0.85);}70%{box-shadow:0 0 0 8px rgba(59,130,246,0);}100%{box-shadow:0 0 0 0 rgba(59,130,246,0);}}.anim-share-btn{animation:pulseRing 1.5s infinite;background:#c2e7ff;color:#001d35;padding:3px 10px;border-radius:999px;font-weight:bold;border:2px solid #2563eb;display:inline-flex;align-items:center;gap:4px;}.anim-url-bar{background:#1e293b;border:1px dashed #38bdf8;color:#7dd3fc;padding:4px 8px;border-radius:6px;font-family:monospace;font-size:0.74rem;direction:ltr;margin:4px 0 8px 0;}</style><b>1.</b> לחץ על <b>שיתוף (Share)</b>, הדבק (<b>Ctrl+V</b>) את המייל ובחר <b>Editor</b>:<div style="background:#f8fafc;color:#1e293b;border-radius:8px;padding:6px 10px;margin:5px 0 8px 0;display:flex;justify-content:space-between;align-items:center;border:1px solid #cbd5e1;"><span class="anim-share-btn">🔒 שיתוף</span><span style="font-weight:bold;font-size:0.76rem;color:#334155;">📄 AI_LIFE_OS_MASTER_CONTEXT</span></div><b>2.</b> העתק את קישור המסמך משורת הכתובת והדבק למטה:<div class="anim-url-bar">🔒 https://docs.google.com/document/d/<b>[העתק_כאן]</b>/edit</div></div>' +
          '<div style="display:flex;gap:6px;"><input id="gdocLinkInp" placeholder="הדבק כאן את קישור המסמך..." style="flex:1;padding:6px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:6px;direction:ltr;"><button type="button" id="btnBindDoc" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;font-weight:bold;">חבר</button></div>' +
        '</div>' : '') +
      '</div>' +
      '<div style="background:#1e293b;border:1px solid ' + (ok ? '#8b5cf6' : '#334155') + ';border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px;opacity:' + (ok ? '1' : '0.65') + ';">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<h4 style="margin:0;color:#c4b5fd;font-size:0.95rem;">📓 שלב 2: סנכרון ל-NotebookLM</h4>' +
          '<span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:#0f172a;color:' + (ok ? '#6ee7b7' : '#94a3b8') + ';">' + (ok ? '🔓 מוכן להרצה' : '🔒 נעול (השלם שלב 1)') + '</span>' +
        '</div>' +
        '<p style="margin:0;font-size:0.8rem;color:#cbd5e1;">דוחף אוטומטית 9,486+ שורות למסמך ופותח את NotebookLM.</p>' +
        '<div><button type="button" id="btnRunNotebookLm" ' + (ok ? '' : 'disabled ') + 'class="g-btn" style="background:' + (ok ? '#7c3aed' : '#475569') + ';border-color:' + (ok ? '#7c3aed' : '#475569') + ';color:#fff;font-weight:bold;cursor:' + (ok ? 'pointer' : 'not-allowed') + ';">⚡ הפעל סנכרון ל-NotebookLM</button></div>' +
      '</div>' +
    '</div>' +
    '<pre id="runnerConsole" style="background:#090d16;border:1px solid #1e293b;border-radius:10px;padding:12px;color:#6ee7b7;font-size:0.82rem;min-height:90px;max-height:220px;overflow:auto;direction:ltr;text-align:left;margin:0;">Ready to execute System Runners...</pre>' +
  '</div>';

  const log = (m) => { const c = document.getElementById("runnerConsole"); if (c) { c.textContent += "\n" + m; c.scrollTop = c.scrollHeight; } };
  async function execRunner(name, extra = {}) {
    const c = document.getElementById("runnerConsole"); c.textContent = "▶ Starting runner: " + name + "...";
    try {
      const res = await fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: name, ...extra }) });
      const d = JSON.parse(await res.text());
      (d.logs || []).forEach(l => log("  ✓ " + l));
      if (d.ok) {
        log("✅ COMPLETED SUCCESSFULLY!");
        if (name === "save_json_key" && d.clientEmail) { localStorage.setItem("lifeos_sa_email", d.clientEmail); setTimeout(() => window.openSystemRunners(), 500); }
        if (name === "bind_gdoc_and_sync") { localStorage.setItem("lifeos_nblm_key_ok", "1"); setTimeout(() => window.openSystemRunners(), 600); }
      } else log("❌ FAILED: " + d.error);
    } catch (e) { log("❌ ERROR: " + e.message); }
  }

  document.getElementById("btnRunNewUser").onclick = () => execRunner("new_user_setup", { workspaceMode: document.getElementById("runWsMode").value });
  document.getElementById("btnCopyGcloud").onclick = () => {
    const cmd = 'PID="ai-life-os-$RANDOM" && gcloud projects create $PID --quiet && gcloud config set project $PID && gcloud services enable drive.googleapis.com && gcloud iam service-accounts create nblm-sync --display-name="NotebookLM Sync" && SA="nblm-sync@' + '$' + '{PID}.iam.gserviceaccount.com" && sleep 3 && gcloud iam service-accounts keys create ~/nblm-key.json --iam-account=$SA && cloudshell download ~/nblm-key.json';
    const ta = document.createElement("textarea"); ta.value = cmd; ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;";
    document.getElementById("gMBody").appendChild(ta); ta.focus(); ta.select(); document.execCommand("copy");
    document.getElementById("gMBody").removeChild(ta);
    if (navigator.clipboard) navigator.clipboard.writeText(cmd).catch(()=>{});
    log("📋 Cloud Shell command copied!");
  };
  document.getElementById("runJsonInp").onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => execRunner("save_json_key", { credsJson: r.result }); r.readAsText(f);
  };
  const smartBtn = document.getElementById("btnSmartCreateDoc");
  if (smartBtn) smartBtn.onclick = () => {
    const ta = document.createElement("textarea"); ta.value = saEmail;
    ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;";
    document.getElementById("gMBody").appendChild(ta); ta.focus(); ta.select(); document.execCommand("copy");
    document.getElementById("gMBody").removeChild(ta);
    if (navigator.clipboard) navigator.clipboard.writeText(saEmail).catch(()=>{});
    const g = document.getElementById("docShareGuide"); if (g) g.style.display = "block";
    log("📋 Service Account email copied! Opening floating Google Doc...");
    window.open("https://docs.google.com/document/create?title=AI_LIFE_OS_MASTER_CONTEXT", "gdoc_share_popup", "width=620,height=560,left=20,top=40");
  };
  const bindBtn = document.getElementById("btnBindDoc");
  if (bindBtn) bindBtn.onclick = () => execRunner("bind_gdoc_and_sync", { gdocUrl: document.getElementById("gdocLinkInp").value });
  const nbBtn = document.getElementById("btnRunNotebookLm");
  if (nbBtn && ok) nbBtn.onclick = async () => { await execRunner("gdoc_sync_existing"); window.open("https://notebooklm.google.com/", "_blank", "noopener"); };
};
setInterval(() => {
  const s = document.getElementById("gSide"); if (!s) return;
  document.getElementById("gWizBtn")?.remove();
  if (!document.getElementById("gRunnersBtn")) {
    const b = document.createElement("button"); b.id = "gRunnersBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "⚡ System Runners"; b.onclick = window.openSystemRunners;
    s.insertBefore(b, s.firstElementChild.nextSibling);
  }
}, 600);