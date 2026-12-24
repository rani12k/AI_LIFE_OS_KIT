window.openSystemRunners = function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "⚡ System Runners";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };
  const ok = localStorage.getItem("lifeos_nblm_key_ok") === "1";
  const saEmail = localStorage.getItem("lifeos_sa_email") || "";
  const card = "background:#111827;border:1px solid #1f2937;border-radius:12px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;";
  const btnP = "height:38px;padding:0 16px;border-radius:8px;font-size:0.84rem;font-weight:600;border:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;";
  const btnG = "height:36px;padding:0 12px;border-radius:8px;font-size:0.8rem;font-weight:500;background:#1f2937;border:1px solid #374151;color:#e5e7eb;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;";

  b.innerHTML = '<div style="max-width:780px;margin:0 auto;display:flex;flex-direction:column;gap:14px;font-family:system-ui,sans-serif;">' +
    '<div style="' + card + 'border-color:#1d4ed8;"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '<div><div style="font-size:1rem;font-weight:700;color:#f3f4f6;">🚀 New User Setup Runner</div><div style="font-size:0.8rem;color:#9ca3af;margin-top:2px;">הקמת סביבות, אימות כספות וסנכרון מלא ל-GitHub</div></div>' +
      '<div style="display:flex;align-items:center;gap:8px;"><select id="runWsMode" style="height:38px;padding:0 12px;background:#0b0f19;border:1px solid #374151;color:#f3f4f6;border-radius:8px;font-size:0.82rem;"><option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>פרטי + ארגוני</option><option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>פרטי בלבד</option><option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>ארגוני בלבד</option></select><button type="button" id="btnRunNewUser" style="' + btnP + 'background:#2563eb;color:#fff;">⚡ הפעל Setup</button></div>' +
    '</div></div>' +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:14px;">' +
      '<div style="' + card + '"><div><div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:0.95rem;font-weight:700;color:#f3f4f6;">🔑 1. הרשאת Google Drive</span><span style="font-size:0.74rem;padding:2px 10px;border-radius:999px;background:' + (ok ? 'rgba(16,185,129,0.15);color:#34d399' : 'rgba(245,158,11,0.15);color:#fbbf24') + ';">' + (ok ? '● מחובר' : '● ממתין להגדרה') + '</span></div><div style="font-size:0.8rem;color:#9ca3af;margin-top:4px;">' + (ok ? 'המפתח והמסמך מאומתים ונשמרים אוטומטית.' : 'טעינה חד-פעמית של מפתח JSON ושיתוף המסמך.') + '</div></div>' +
      '<details ' + (ok ? '' : 'open ') + 'style="background:#0b0f19;border:1px solid #1f2937;border-radius:8px;padding:8px 10px;"><summary style="cursor:pointer;font-size:0.8rem;color:#93c5fd;font-weight:600;">' + (ok ? '⚙️ הגדרות חיבור ומפתח (מוגדר)' : '📋 שלבי חיבור ראשוני') + '</summary><div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" id="btnCopyGcloud" style="' + btnG + '">1א. הפק JSON</button><label style="' + btnG + 'background:#1e3a8a;border-color:#2563eb;color:#fff;">1ב. טען JSON<input id="runJsonInp" type="file" accept=".json" style="display:none;"></label></div><div id="cloudShellGuide" style="display:none;font-size:0.76rem;color:#cbd5e1;background:#111827;padding:8px;border-radius:6px;border:1px solid #1f2937;">הפקודה הועתקה! במסוף השחור הקש <b>Ctrl+V + Enter</b> ולחץ <b>Download</b>.</div>' + (saEmail ? '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" id="btnSmartCreateDoc" style="' + btnG + '">1ג. צור ושתף Doc</button><button type="button" id="btnBindDoc" style="' + btnG + 'background:#065f46;border-color:#10b981;color:#fff;">🔍 אתר וחבר</button></div><div id="docShareGuide" style="display:none;font-size:0.76rem;color:#cbd5e1;background:#111827;padding:8px;border-radius:6px;border:1px solid #1f2937;">המייל הועתק! במסמך לחץ <b>שיתוף</b> ← <b>Ctrl+V</b> ← <b>Editor</b> ← <b>שליחה</b>, ואז לחץ <b>אתר וחבר</b>.</div>' : '') + '</div></details></div>' +
      '<div style="' + card + 'opacity:' + (ok ? '1' : '0.55') + ';"><div><div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:0.95rem;font-weight:700;color:#f3f4f6;">📓 2. סנכרון ל-NotebookLM</span><span style="font-size:0.74rem;padding:2px 10px;border-radius:999px;background:#0b0f19;color:' + (ok ? '#a78bfa' : '#6b7280') + ';">' + (ok ? '● מוכן' : '🔒 נעול') + '</span></div><div style="font-size:0.8rem;color:#9ca3af;margin-top:4px;">דוחף 9,770+ שורות מעודכנות ל-<b>AI_LIFE_OS_ACTIVE_BRAIN</b>.</div></div><div style="display:grid;grid-template-columns:auto 1fr;gap:8px;"><button type="button" id="btnCopyDocUrl2" style="' + btnG + 'height:38px;">📋 העתק קישור</button><button type="button" id="btnRunNotebookLm" ' + (ok ? '' : 'disabled ') + 'style="' + btnP + 'background:' + (ok ? '#7c3aed' : '#374151') + ';color:#fff;width:100%;">⚡ סנכרן ופתח NotebookLM</button></div></div>' +
    '</div><pre id="runnerConsole" style="background:#090d16;border:1px solid #1f2937;border-radius:10px;padding:12px;color:#34d399;font-size:0.78rem;height:110px;overflow:auto;direction:ltr;text-align:left;margin:0;">Ready.</pre></div>';

  const log = (m) => { const c = document.getElementById("runnerConsole"); if (c) { c.textContent += "\n" + m; c.scrollTop = c.scrollHeight; } };
  const copySync = (txt) => {
    const ta = document.createElement("textarea"); ta.value = txt; ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;";
    document.body.appendChild(ta); ta.focus(); ta.select(); const r = document.execCommand("copy"); document.body.removeChild(ta);
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(()=>{});
    return r;
  };
  async function execRunner(name, extra = {}) {
    const c = document.getElementById("runnerConsole"); c.textContent = "▶ Running: " + name + "...";
    try {
      const res = await fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: name, fallbackCreds: localStorage.getItem("lifeos_nblm_creds") || "", ...extra }) });
      const d = JSON.parse(await res.text());
      (d.logs || []).forEach(l => log("  ✓ " + l));
      if (d.ok) {
        log("✅ DONE");
        if (d.docUrl) localStorage.setItem("lifeos_gdoc_url", d.docUrl);
        if ((name === "save_json_key" || name === "gdoc_connect") && d.clientEmail) { localStorage.setItem("lifeos_sa_email", d.clientEmail); setTimeout(() => window.openSystemRunners(), 400); }
        if (name === "bind_gdoc_and_sync") { localStorage.setItem("lifeos_nblm_key_ok", "1"); setTimeout(() => window.openSystemRunners(), 500); }
      } else log("❌ " + d.error);
    } catch (e) { log("❌ " + e.message); }
  }
  document.getElementById("btnRunNewUser").onclick = () => execRunner("new_user_setup", { workspaceMode: document.getElementById("runWsMode").value });
  document.getElementById("btnCopyGcloud").onclick = () => {
    copySync('PID="ai-life-os-$RANDOM" && gcloud projects create $PID --quiet && gcloud config set project $PID && gcloud services enable drive.googleapis.com && gcloud iam service-accounts create nblm-sync --display-name="NotebookLM Sync" && SA="nblm-sync@' + '$' + '{PID}.iam.gserviceaccount.com" && sleep 3 && gcloud iam service-accounts keys create ~/nblm-key.json --iam-account=$SA && cloudshell download ~/nblm-key.json');
    document.getElementById("cloudShellGuide").style.display = "block"; log("📋 Cloud Shell command copied.");
    window.open("https://shell.cloud.google.com/?show=terminal", "cloudshell_popup", "width=860,height=640,left=15,top=30");
  };
  document.getElementById("runJsonInp").onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => { localStorage.setItem("lifeos_nblm_creds", r.result); execRunner("save_json_key", { credsJson: r.result }); }; r.readAsText(f);
  };
  const smartBtn = document.getElementById("btnSmartCreateDoc");
  if (smartBtn) smartBtn.onclick = () => {
    copySync(saEmail); document.getElementById("docShareGuide").style.display = "block"; log("📋 Email copied.");
    window.open("https://docs.google.com/document/create?title=AI_LIFE_OS_ACTIVE_BRAIN", "gdoc_share_popup", "width=860,height=640,left=15,top=30");
  };
  const bindBtn = document.getElementById("btnBindDoc");
  if (bindBtn) bindBtn.onclick = () => execRunner("bind_gdoc_and_sync", { gdocUrl: "" });
  const cpU2 = document.getElementById("btnCopyDocUrl2");
  if (cpU2) cpU2.onclick = () => {
    const u = localStorage.getItem("lifeos_gdoc_url") || ""; if (!u) return log("⚠️ הרץ קודם סנכרון");
    copySync(u); cpU2.textContent = "✅ הועתק!"; log("🔗 " + u);
  };
  const nbBtn = document.getElementById("btnRunNotebookLm");
  if (nbBtn && ok) nbBtn.onclick = async () => { await execRunner("gdoc_sync_existing"); window.open("https://notebooklm.google.com/notebook/3bb17c68-4059-4c74-80e4-f8ed7967db86?addSource=true", "notebooklm_popup", "width=860,height=640,left=15,top=30"); };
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