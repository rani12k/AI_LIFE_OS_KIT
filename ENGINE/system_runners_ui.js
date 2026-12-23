window.openSystemRunners = function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "⚡ ספריית ראנרים מערכתית (System Runners)";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };

  b.innerHTML = '<div style="max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">' +
    '<div style="background:#1e293b;border:1px solid #3b82f6;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:10px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '<h3 style="margin:0;color:#60a5fa;font-size:1.05rem;">🚀 New User Setup Runner (הקמה מקצה לקצה)</h3>' +
        '<select id="runWsMode" style="padding:6px 10px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;font-size:0.84rem;">' +
          '<option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>👤🏢 פרטי + ארגוני</option>' +
          '<option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>👤 פרטי בלבד</option>' +
          '<option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>🏢 ארגוני בלבד</option>' +
        '</select>' +
      '</div>' +
      '<p style="margin:0;font-size:0.84rem;color:#cbd5e1;">מגדיר סביבות עבודה, מאמת כספות ו-Adapters, בונה קונטקסט חי מלא ומסנכרן אוטומטית ל-GitHub.</p>' +
      '<div><button type="button" id="btnRunNewUser" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 20px;font-weight:bold;">⚡ הפעל Setup Runner למשתמש חדש</button></div>' +
    '</div>' +
    '<div style="background:#1e293b;border:1px solid #8b5cf6;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '<h4 style="margin:0;color:#c4b5fd;font-size:0.98rem;">📓 NotebookLM Context Bridge Runner (העברת קונטקסט חי)</h4>' +
        '<button type="button" id="btnRunNotebookLm" class="g-btn" style="background:#7c3aed;border-color:#7c3aed;color:#fff;font-weight:bold;">⚡ הפעל ראנר והעבר ל-NotebookLM</button>' +
      '</div>' +
      '<p style="margin:0;font-size:0.82rem;color:#cbd5e1;">מושך בזמן אמת את כל הקונטקסט המעודכן מהשרת (ללא סודות), מעתיק ��לוח ופותח את NotebookLM להדבקה תחת <b>+ הוספת מקורות ← טקסט שהועתק</b>.</p>' +
    '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;">' +
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px;">' +
        '<h4 style="margin:0;color:#34d399;font-size:0.95rem;">🧠 Full Brain & GitHub Sync Runner</h4>' +
        '<p style="margin:0;font-size:0.82rem;color:#94a3b8;">מאחד 9,486+ שורות קונטקסט חי (ללא סודות) ודוחף למאגר.</p>' +
        '<div><button type="button" id="btnRunBrainSync" class="g-btn" style="background:#0f766e;border-color:#0f766e;color:#fff;font-weight:bold;">⚡ הפעל סנכרון מלא</button></div>' +
      '</div>' +
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px;">' +
        '<h4 style="margin:0;color:#fbbf24;font-size:0.95rem;">🔑 Google Cloud Key & Doc Runner</h4>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" id="btnCopyGcloud" class="g-btn" style="font-size:0.8rem;background:#334155;border-color:#475569;color:#fff;">📋 פקודת Cloud Shell</button>' +
          '<a href="https://shell.cloud.google.com/?show=terminal" target="_blank" rel="noopener" class="g-btn" style="font-size:0.8rem;background:#334155;border-color:#475569;color:#38bdf8;text-decoration:none;">↗ פתח מסוף</a>' +
          '<label class="g-btn" style="font-size:0.8rem;background:#2563eb;border-color:#2563eb;color:#fff;cursor:pointer;">📁 טען JSON<input id="runJsonInp" type="file" accept=".json" style="display:none;"></label>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<pre id="runnerConsole" style="background:#090d16;border:1px solid #1e293b;border-radius:10px;padding:12px;color:#6ee7b7;font-size:0.82rem;min-height:90px;max-height:220px;overflow:auto;direction:ltr;text-align:left;margin:0;">Ready to execute System Runners...</pre>' +
  '</div>';

  const log = (msg) => { const c = document.getElementById("runnerConsole"); if (c) { c.textContent += "\n" + msg; c.scrollTop = c.scrollHeight; } };
  async function execRunner(runnerName, extra = {}) {
    const c = document.getElementById("runnerConsole"); c.textContent = "▶ Starting runner: " + runnerName + "...";
    try {
      const res = await fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: runnerName, ...extra }) });
      const d = JSON.parse(await res.text());
      (d.logs || []).forEach(l => log("  ✓ " + l));
      log(d.ok ? "✅ COMPLETED SUCCESSFULLY!" : ("❌ FAILED: " + d.error));
    } catch (e) { log("❌ ERROR: " + e.message); }
  }

  document.getElementById("btnRunNewUser").onclick = () => execRunner("new_user_setup", { workspaceMode: document.getElementById("runWsMode").value });
  document.getElementById("btnRunBrainSync").onclick = () => execRunner("brain_sync");

  document.getElementById("btnRunNotebookLm").onclick = async () => {
    const c = document.getElementById("runnerConsole");
    c.textContent = "▶ Starting runner: notebooklm_context_bridge...";
    log("⏳ Fetching latest LIVE_SYSTEM_CONTEXT from server...");
    window.open("https://notebooklm.google.com/", "_blank", "noopener");
    try {
      const res = await fetch("/api/wizard/knowledge?t=" + Date.now());
      const d = JSON.parse(await res.text());
      if (!d.ok || !d.text) throw new Error(d.error || "Failed to build context");
      const ta = document.createElement("textarea");
      ta.value = d.text; ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;";
      document.getElementById("gMBody").appendChild(ta);
      ta.focus(); ta.select(); ta.setSelectionRange(0, 999999);
      document.execCommand("copy");
      document.getElementById("gMBody").removeChild(ta);
      if (navigator.clipboard) navigator.clipboard.writeText(d.text).catch(()=>{});
      log("✓ Context compiled & sanitized (" + d.bytes + " bytes)");
      log("✓ Copied to clipboard! In NotebookLM click: [+ Add sources] -> [Copied text] -> Ctrl+V");
      log("✅ COMPLETED SUCCESSFULLY!");
    } catch (e) { log("❌ ERROR: " + e.message); }
  };

  document.getElementById("btnCopyGcloud").onclick = () => {
    const cmd = 'PID="ai-life-os-$RANDOM" && gcloud projects create $PID --quiet && gcloud config set project $PID && gcloud services enable drive.googleapis.com && gcloud iam service-accounts create nblm-sync --display-name="NotebookLM Sync" && SA="nblm-sync@' + '$' + '{PID}.iam.gserviceaccount.com" && gcloud iam service-accounts keys create ~/nblm-key.json --iam-account=$SA && cloudshell download ~/nblm-key.json';
    const ta = document.createElement("textarea"); ta.value = cmd; ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;";
    document.getElementById("gMBody").appendChild(ta); ta.focus(); ta.select(); document.execCommand("copy");
    document.getElementById("gMBody").removeChild(ta);
    if (navigator.clipboard) navigator.clipboard.writeText(cmd).catch(()=>{});
    log("📋 Cloud Shell command copied! Paste in Cloud Shell to download nblm-key.json.");
  };

  document.getElementById("runJsonInp").onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => execRunner("gdoc_connect", { credsJson: r.result }); r.readAsText(f);
  };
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