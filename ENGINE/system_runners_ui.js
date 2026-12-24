window.openSystemRunners = function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "⚡ System Runners";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };
  const ok = localStorage.getItem("lifeos_nblm_key_ok") === "1";
  const saEmail = localStorage.getItem("lifeos_sa_email") || "";
  const hasGen = localStorage.getItem("lifeos_json_generated") === "1";
  let wfStep = Number(localStorage.getItem("lifeos_drive_wf_step") || (ok ? 5 : (saEmail ? 3 : (hasGen ? 2 : 1))));
  if (ok && wfStep < 5) wfStep = 5;

  const row = "background:#151d2e;border:1px solid #1e293b;border-radius:10px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;";
  const play = "width:34px;height:34px;border-radius:50%;border:1px solid #334155;background:#1e293b;color:#38bdf8;font-size:0.85rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;";
  const steps = [
    { n: 1, id: "btnWf1", lbl: "1. הפק JSON", isFile: false },
    { n: 2, id: "btnWf2", lbl: "2. טען JSON", isFile: true },
    { n: 3, id: "btnWf3", lbl: "3. צור ושתף Doc", isFile: false },
    { n: 4, id: "btnWf4", lbl: "4. אתר וחבר", isFile: false }
  ];
  const wfHtml = steps.map((s, idx) => {
    const done = wfStep > s.n, active = wfStep === s.n, canReGen = (wfStep === 2 && s.n === 1), locked = !active && !canReGen;
    const st = canReGen ? "background:rgba(16,185,129,0.16);border:1px solid #10b981;color:#34d399;cursor:pointer;"
      : done ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;opacity:0.75;cursor:default;"
      : active ? "background:#2563eb;border:1px solid #60a5fa;color:#fff;font-weight:700;box-shadow:0 0 0 2px rgba(59,130,246,0.35);cursor:pointer;"
      : "background:#0f172a;border:1px solid #1e293b;color:#475569;opacity:0.55;cursor:not-allowed;";
    const arrow = idx > 0 ? '<span style="color:#475569;font-size:0.8rem;">←</span>' : '';
    const disAttr = locked ? 'disabled ' : '';
    return arrow + (s.isFile
      ? '<label id="' + s.id + '" class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '<input id="runJsonInp" type="file" accept=".json" ' + disAttr + 'style="display:none;"></label>'
      : '<button type="button" id="' + s.id + '" ' + disAttr + 'class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '</button>');
  }).join('');

  const subFlows = {
    1: [{ l: "1.1 לחץ 1. הפק JSON", d: false, a: true }, { l: "1.2 הדבק Ctrl+V + Enter", d: false, a: false }, { l: "1.3 Download", d: false, a: false }],
    2: [{ l: "1.1 פתח Cloud Shell", d: true, a: false }, { l: "2.1 בחר קובץ nblm-key.json", d: false, a: true }],
    3: [{ l: "3.1 צור מסמך (המייל הועתק)", d: false, a: true }, { l: "3.2 שיתוף ← Ctrl+V ← Editor ← שליחה", d: false, a: false }],
    4: [{ l: "3.1 מסמך משותף", d: true, a: false }, { l: "4.1 לחץ 4. אתר וחבר", d: false, a: true }],
    5: [{ l: "✓ מפתח מאומת", d: true, a: false }, { l: "✓ מסמך משותף ומסונכרן", d: true, a: false }]
  };
  const renderSub = (st) => (subFlows[st] || subFlows[1]).map((x, i) => {
    const css = x.d ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;"
      : x.a ? "background:rgba(37,99,235,0.22);border:1px solid #3b82f6;color:#93c5fd;font-weight:600;"
      : "background:#0b0f19;border:1px solid #1e293b;color:#475569;";
    return (i > 0 ? '<span style="color:#334155;font-size:0.72rem;">←</span>' : '') + '<span style="font-size:0.72rem;padding:3px 9px;border-radius:999px;' + css + '">' + x.l + '</span>';
  }).join('');

  b.innerHTML = '<div style="max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:10px;font-family:system-ui,sans-serif;">' +
    '<div style="background:#151d2e;border:1px solid #1e293b;border-radius:999px;padding:6px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;">' +
      '<input id="runSearch" placeholder="🔍 סינון ראנרים..." style="background:transparent;border:none;color:#e2e8f0;font-size:0.84rem;outline:none;flex:1;">' +
      '<select id="runWsMode" style="background:#0f172a;border:1px solid #334155;color:#94a3b8;border-radius:999px;padding:4px 10px;font-size:0.78rem;"><option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>פרטי + ארגוני</option><option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>פרטי בלבד</option><option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>ארגוני בלבד</option></select>' +
    '</div>' +
    '<div class="runner-row" data-q="setup user workspace" style="' + row + '"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🚀</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">New User Setup Runner</div><div style="font-size:0.76rem;color:#64748b;">הקמת סביבות, אימות כספות וסנכרון ל-GitHub</div></div></div><button type="button" id="btnRunNewUser" title="הפעל" style="' + play + '">▶</button></div>' +
    '<div class="runner-row" data-q="drive key json google" style="' + row + 'flex-direction:column;align-items:stretch;">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🔑</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">Google Drive & Key Setup <span style="font-size:0.72rem;margin-right:6px;color:' + (ok ? '#34d399' : '#fbbf24') + ';">' + (ok ? '● מחובר' : '● שלב ' + wfStep + '/4') + '</span></div><div style="font-size:0.76rem;color:#64748b;">הגדרת מפתח JSON וחיבור מסמך קבוע</div></div></div><button type="button" id="btnToggleDriveCfg" title="הגדרות" style="' + play + '">▶</button></div>' +
      '<div id="driveCfgDrawer" style="display:' + (ok ? 'none' : 'flex') + ';flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid #1e293b;">' +
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + wfHtml + (wfStep > 1 ? '<button type="button" id="btnWfBack" style="margin-right:auto;background:transparent;border:1px solid #334155;color:#94a3b8;border-radius:8px;padding:4px 9px;font-size:0.74rem;cursor:pointer;">↩ חזור שלב</button>' : '') + '</div>' +
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#0f172a;padding:7px 10px;border-radius:8px;border:1px solid #1e293b;">' + renderSub(wfStep) + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="runner-row" data-q="notebooklm brain sync context" style="' + row + 'opacity:' + (ok ? '1' : '0.5') + ';"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">📓</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">NotebookLM Brain Sync</div><div style="font-size:0.76rem;color:#64748b;">סנכרון 9,770+ שורות ל-AI_LIFE_OS_ACTIVE_BRAIN ופתיחת NotebookLM</div></div></div><div style="display:flex;align-items:center;gap:6px;"><button type="button" id="btnCopyDocUrl2" title="העתק קישור מסמך" style="' + play + 'font-size:0.78rem;color:#94a3b8;">🔗</button><button type="button" id="btnRunNotebookLm" ' + (ok ? '' : 'disabled ') + 'title="הפעל" style="' + play + 'color:#c084fc;border-color:#6b21a8;">▶</button></div></div>' +
    '<pre id="runnerConsole" style="display:none;background:#090d16;border:1px solid #1e293b;border-radius:10px;padding:10px 14px;color:#34d399;font-size:0.76rem;max-height:140px;overflow:auto;direction:ltr;text-align:left;margin-top:4px;"></pre>' +
  '</div>';

  const log = (m) => { const c = document.getElementById("runnerConsole"); if (c) { c.style.display = "block"; c.textContent += "\n" + m; c.scrollTop = c.scrollHeight; } };
  const copySync = (txt) => {
    const ta = document.createElement("textarea"); ta.value = txt; ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;";
    document.body.appendChild(ta); ta.focus(); ta.select(); const r = document.execCommand("copy"); document.body.removeChild(ta);
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(()=>{});
    return r;
  };
  async function execRunner(name, extra = {}) {
    const c = document.getElementById("runnerConsole"); c.style.display = "block"; c.textContent = "▶ " + name + "...";
    try {
      const res = await fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: name, fallbackCreds: localStorage.getItem("lifeos_nblm_creds") || "", ...extra }) });
      const d = JSON.parse(await res.text());
      (d.logs || []).forEach(l => log("  ✓ " + l));
      if (d.ok) {
        log("✅ DONE");
        if (d.docUrl) localStorage.setItem("lifeos_gdoc_url", d.docUrl);
        if ((name === "save_json_key" || name === "gdoc_connect") && d.clientEmail) { localStorage.setItem("lifeos_sa_email", d.clientEmail); setTimeout(() => window.openSystemRunners(), 400); }
        if (name === "bind_gdoc_and_sync") { localStorage.setItem("lifeos_drive_wf_step", "5"); localStorage.setItem("lifeos_nblm_key_ok", "1"); setTimeout(() => window.openSystemRunners(), 500); }
      } else log("❌ " + d.error);
    } catch (e) { log("❌ " + e.message); }
  }
  document.getElementById("runSearch").oninput = (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll(".runner-row").forEach(r => r.style.display = (r.textContent.toLowerCase().includes(q) || r.dataset.q.includes(q)) ? "flex" : "none");
  };
  document.getElementById("btnToggleDriveCfg").onclick = () => {
    const d = document.getElementById("driveCfgDrawer"); d.style.display = d.style.display === "none" ? "flex" : "none";
  };
  document.getElementById("btnRunNewUser").onclick = () => execRunner("new_user_setup", { workspaceMode: document.getElementById("runWsMode").value });

  const setWf = (n) => { localStorage.setItem("lifeos_drive_wf_step", String(n)); if (n < 5) localStorage.removeItem("lifeos_nblm_key_ok"); window.openSystemRunners(); };
  const bBack = document.getElementById("btnWfBack");
  if (bBack) bBack.onclick = () => setWf(Math.max(1, wfStep - 1));
  const b1 = document.getElementById("btnWf1");
  if (b1) b1.onclick = () => {
    copySync('PID="ai-life-os-$RANDOM" && gcloud projects create $PID --quiet && gcloud config set project $PID && gcloud services enable drive.googleapis.com && gcloud iam service-accounts create nblm-sync --display-name="NotebookLM Sync" && SA="nblm-sync@' + '$' + '{PID}.iam.gserviceaccount.com" && sleep 3 && gcloud iam service-accounts keys create ~/nblm-key.json --iam-account=$SA && cloudshell download ~/nblm-key.json');
    localStorage.setItem("lifeos_json_generated", "1");
    window.open("https://shell.cloud.google.com/?show=terminal", "cloudshell_popup", "width=860,height=430,left=15,top=30");
    if (wfStep === 1) setWf(2);
  };
  document.getElementById("runJsonInp").onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => { localStorage.setItem("lifeos_nblm_creds", r.result); localStorage.setItem("lifeos_drive_wf_step", "3"); execRunner("save_json_key", { credsJson: r.result }); }; r.readAsText(f);
  };
  const b3 = document.getElementById("btnWf3");
  if (b3) b3.onclick = () => {
    copySync(saEmail);
    window.open("https://docs.google.com/document/create?title=AI_LIFE_OS_ACTIVE_BRAIN", "gdoc_share_popup", "width=860,height=430,left=15,top=30");
    if (wfStep === 3) setWf(4);
  };
  const b4 = document.getElementById("btnWf4");
  if (b4) b4.onclick = () => execRunner("bind_gdoc_and_sync", { gdocUrl: "" });
  document.getElementById("btnCopyDocUrl2").onclick = () => {
    const u = localStorage.getItem("lifeos_gdoc_url") || ""; if (!u) return log("⚠️ הרץ קודם סנכרון");
    copySync(u); log("🔗 Copied: " + u);
  };
  const nbBtn = document.getElementById("btnRunNotebookLm");
  if (nbBtn && ok) nbBtn.onclick = async () => { await execRunner("gdoc_sync_existing"); window.open("https://notebooklm.google.com/notebook/3bb17c68-4059-4c74-80e4-f8ed7967db86?addSource=true", "notebooklm_popup", "width=860,height=430,left=15,top=30"); };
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