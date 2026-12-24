window.LifeOSWorkflowEngine = {
  render(cfg) {
    const step = cfg.currentStep || 1;
    const stepsHtml = cfg.steps.map((s, idx) => {
      const done = step > s.n, active = step === s.n, reRun = (cfg.allowBackStep && step === s.n + 1), locked = !active && !reRun;
      const st = reRun ? "background:rgba(16,185,129,0.16);border:1px solid #10b981;color:#34d399;cursor:pointer;"
        : done ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;opacity:0.75;cursor:default;"
        : active ? "background:#2563eb;border:1px solid #60a5fa;color:#fff;font-weight:700;box-shadow:0 0 0 2px rgba(59,130,246,0.35);cursor:pointer;"
        : "background:#0f172a;border:1px solid #1e293b;color:#475569;opacity:0.55;cursor:not-allowed;";
      const arrow = idx > 0 ? '<span style="color:#475569;font-size:0.8rem;">←</span>' : '';
      const dis = locked ? 'disabled ' : '';
      return arrow + (s.isFile
        ? '<label id="' + s.id + '" class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '<input id="' + s.inputId + '" type="file" accept="' + (s.accept || '*') + '" ' + dis + 'style="display:none;"></label>'
        : '<button type="button" id="' + s.id + '" ' + dis + 'class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '</button>');
    }).join('');
    const subs = (cfg.subFlows && cfg.subFlows[step]) || [];
    const subHtml = subs.map((x, i) => {
      const css = x.d ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;"
        : x.a ? "background:rgba(37,99,235,0.22);border:1px solid #3b82f6;color:#93c5fd;font-weight:600;"
        : "background:#0b0f19;border:1px solid #1e293b;color:#475569;";
      return (i > 0 ? '<span style="color:#334155;font-size:0.72rem;">←</span>' : '') + '<span style="font-size:0.72rem;padding:3px 9px;border-radius:999px;' + css + '">' + x.l + '</span>';
    }).join('');
    const backBtn = (cfg.backBtnId && step > 1) ? '<button type="button" id="' + cfg.backBtnId + '" style="margin-right:auto;background:transparent;border:1px solid #334155;color:#94a3b8;border-radius:8px;padding:4px 9px;font-size:0.74rem;cursor:pointer;">↩ חזור שלב</button>' : '';
    return '<div style="display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid #1e293b;"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + stepsHtml + backBtn + '</div>' + (subHtml ? '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#0f172a;padding:7px 10px;border-radius:8px;border:1px solid #1e293b;">' + subHtml + '</div>' : '') + '</div>';
  }
};
window.openSystemRunners = function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "⚡ System Runners";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual", appName: "AI Life OS", appIcon: "🧠", primaryColor: "#2563eb" };
  const ok = localStorage.getItem("lifeos_nblm_key_ok") === "1";
  const saEmail = localStorage.getItem("lifeos_sa_email") || "";
  const hasGen = localStorage.getItem("lifeos_json_generated") === "1";
  let wfDrive = Number(localStorage.getItem("lifeos_drive_wf_step") || (ok ? 5 : (saEmail ? 3 : (hasGen ? 2 : 1))));
  if (ok && wfDrive < 5) wfDrive = 5;
  let wfNb = Number(localStorage.getItem("lifeos_nb_wf_step") || (ok ? 1 : 0));
  if (ok && wfNb < 1) wfNb = 1;
  let wfBrand = Number(localStorage.getItem("lifeos_brand_wf_step") || 1);
  const af = localStorage.getItem("lifeos_active_runner") || "";
  const liveLines = localStorage.getItem("lifeos_live_lines") || "9,770+";

  const row = "background:#151d2e;border:1px solid #1e293b;border-radius:10px;padding:12px 16px;display:flex;flex-direction:column;gap:10px;";
  const play = "width:34px;height:34px;border-radius:50%;border:1px solid #334155;background:#1e293b;color:#38bdf8;font-size:0.85rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;";
  const rst = "width:34px;height:34px;border-radius:50%;border:1px solid #7f1d1d;background:#1e293b;color:#f87171;font-size:0.78rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;";

  const driveWf = window.LifeOSWorkflowEngine.render({
    currentStep: wfDrive, allowBackStep: true, backBtnId: "btnWfBack",
    steps: [{ n: 1, id: "btnWf1", lbl: "1. הפק JSON" }, { n: 2, id: "btnWf2", lbl: "2. טען JSON", isFile: true, inputId: "runJsonInp", accept: ".json" }, { n: 3, id: "btnWf3", lbl: "3. צור ושתף Doc" }, { n: 4, id: "btnWf4", lbl: "4. אתר וחבר" }],
    subFlows: { 1: [{ l: "1.1 הפק JSON", a: true }, { l: "1.2 Ctrl+V + Enter" }, { l: "1.3 Download" }], 2: [{ l: "1.1 Cloud Shell", d: true }, { l: "2.1 בחר nblm-key.json", a: true }], 3: [{ l: "3.1 צור מסמך (המייל הועתק)", a: true }, { l: "3.2 שיתוף ← Ctrl+V ← Editor ← שליחה" }], 4: [{ l: "3.1 מסמך משותף", d: true }, { l: "4.1 לחץ 4. אתר וחבר", a: true }], 5: [{ l: "✓ מפתח מאומת", d: true }, { l: "✓ מסמך משותף ומסונכרן", d: true }] }
  });
  const nbWf = window.LifeOSWorkflowEngine.render({
    currentStep: wfNb, allowBackStep: true, backBtnId: "btnNbBack",
    steps: [{ n: 1, id: "btnNb1", lbl: "1. סנכרן מוח ל-Doc" }, { n: 2, id: "btnNb2", lbl: "2. פתח NotebookLM" }, { n: 3, id: "btnNb3", lbl: "3. רענן מקור" }],
    subFlows: { 0: [{ l: "🔒 ממתין להשלמת Google Drive Setup" }], 1: [{ l: "1.1 דחיפת " + liveLines + " שורות למסמך", a: true }], 2: [{ l: "1.1 מסמך מעודכן", d: true }, { l: "2.1 פתיחת NotebookLM (הקישור הועתק)", a: true }], 3: [{ l: "2.1 NotebookLM פתוח", d: true }, { l: "3.1 דרייב ← הדבקה ← Enter ← הוספה", a: true }], 4: [{ l: "✓ סנכרון מלא הושלם", d: true }] }
  });
  const brandWf = window.LifeOSWorkflowEngine.render({
    currentStep: wfBrand, allowBackStep: true, backBtnId: "btnBrBack",
    steps: [{ n: 1, id: "btnBr1", lbl: "1. זהות מותג" }, { n: 2, id: "btnBr2", lbl: "2. צבע ראשי" }, { n: 3, id: "btnBr3", lbl: "3. שמור וסנכרן" }],
    subFlows: { 1: [{ l: "1.1 הזן שם ואייקון ולחץ 1. זהות מותג", a: true }], 2: [{ l: "1.1 זהות נשמרה", d: true }, { l: "2.1 בחר צבע ולחץ 2. צבע ראשי", a: true }], 3: [{ l: "2.1 עיצוב מוכן", d: true }, { l: "3.1 לחץ 3. שמור וסנכרן", a: true }], 4: [{ l: "✓ המיתוג הוחל וסונכרן", d: true }] }
  });

  const nbBadge = wfNb >= 4 ? '<span style="font-size:0.72rem;margin-right:6px;color:#34d399;">● מסונכרן</span>' : (ok ? '<span style="font-size:0.72rem;margin-right:6px;color:#a78bfa;">● שלב ' + wfNb + '/3</span>' : '<span style="font-size:0.72rem;margin-right:6px;color:#64748b;">🔒 נעול</span>');

  b.innerHTML = '<div style="max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:10px;font-family:system-ui,sans-serif;">' +
    '<div id="runFilterBar" style="background:#151d2e;border:1px solid #1e293b;border-radius:999px;padding:6px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;"><input id="runSearch" placeholder="🔍 סינון ראנרים..." style="background:transparent;border:none;color:#e2e8f0;font-size:0.84rem;outline:none;flex:1;"><select id="runWsMode" style="background:#0f172a;border:1px solid #334155;color:#94a3b8;border-radius:999px;padding:4px 10px;font-size:0.78rem;"><option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>פרטי + ארגוני</option><option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>פרטי בלבד</option><option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>ארגוני בלבד</option></select></div>' +
    '<div class="runner-row" data-r="qa" style="' + row + 'border-color:#065f46;"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🩺</span><div><div style="font-size:0.9rem;font-weight:600;color:#6ee7b7;">System Runners Health & QA</div><div style="font-size:0.76rem;color:#64748b;">בדיקת תקינות מלאה לכל הראנרים, הכספות והקונטקסט</div></div></div><button type="button" id="btnRunQa" style="' + play + 'color:#34d399;border-color:#10b981;">▶</button></div></div>' +
    '<div class="runner-row" data-r="setup" style="' + row + '"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🚀</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">New User Setup Runner</div><div style="font-size:0.76rem;color:#64748b;">הקמת סביבות, אימות כספות וסנכרון ל-GitHub</div></div></div><button type="button" id="btnRunNewUser" style="' + play + '">▶</button></div></div>' +
    '<pre id="runnerConsole" style="display:none;background:#090d16;border:1px solid #1e293b;border-radius:10px;padding:10px 14px;color:#34d399;font-size:0.76rem;max-height:140px;overflow:auto;direction:ltr;text-align:left;margin-top:4px;"></pre>' +
  '</div>';

  const log = (m) => { const c = document.getElementById("runnerConsole"); if (c) { c.style.display = "block"; c.textContent += "\n" + m; c.scrollTop = c.scrollHeight; } };
  const copySync = (txt) => {
    const ta = document.createElement("textarea"); ta.value = txt; ta.style.cssText = "position:fixed;top:0;left:0;width:12px;height:12px;opacity:0.01;";
    const host = document.getElementById("gMBody") || document.body; host.appendChild(ta); ta.focus(); ta.select();
    const r = document.execCommand("copy"); host.removeChild(ta);
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(()=>{});
    return r;
  };
  window.LifeOSConfirm = (title, msg) => new Promise((resolve) => {
    document.getElementById("lifeosSysConfirm")?.remove();
    const ov = document.createElement("div"); ov.id = "lifeosSysConfirm";
    ov.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,0.78);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:99999;font-family:system-ui,sans-serif;";
    ov.innerHTML = '<div style="background:#111827;border:1px solid #334155;border-radius:14px;padding:20px 24px;max-width:420px;width:90%;box-shadow:0 20px 40px rgba(0,0,0,0.6);color:#f1f5f9;">' +
      '<div style="font-size:1rem;font-weight:700;color:#f87171;margin-bottom:8px;">' + title + '</div>' +
      '<div style="font-size:0.84rem;color:#cbd5e1;line-height:1.55;margin-bottom:18px;">' + msg + '</div>' +
      '<div style="display:flex;justify-content:flex-end;gap:10px;"><button type="button" id="sysConfCancel" style="padding:7px 16px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#cbd5e1;cursor:pointer;font-size:0.82rem;">ביטול</button><button type="button" id="sysConfOk" style="padding:7px 16px;border-radius:8px;border:none;background:#dc2626;color:#fff;font-weight:600;cursor:pointer;font-size:0.82rem;">אישור וניתוק</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector("#sysConfCancel").onclick = () => { ov.remove(); resolve(false); };
    ov.querySelector("#sysConfOk").onclick = () => { ov.remove(); resolve(true); };
  });
  const setFocus = (key) => {
    const fb = document.getElementById("runFilterBar"); if (fb) fb.style.display = key ? "none" : "flex";
    document.querySelectorAll(".runner-row").forEach(r => { r.style.display = (!key || r.dataset.r === key) ? "flex" : "none"; });
    let bar = document.getElementById("btnExitRunnerFocus");
    if (key && !bar) {
      bar = document.createElement("div"); bar.id = "btnExitRunnerFocus";
      bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;";
      bar.innerHTML = '<button type="button" class="g-btn" style="font-size:0.78rem;background:#1e293b;border-color:#334155;color:#93c5fd;padding:4px 12px;border-radius:999px;">→ חזרה לכל הראנרים</button><span style="font-size:0.74rem;color:#64748b;">מצב הרצה ממוקד</span>';
      bar.querySelector("button").onclick = () => { localStorage.removeItem("lifeos_active_runner"); window.openSystemRunners(); };
      b.firstElementChild.prepend(bar);
    } else if (!key && bar) bar.remove();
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
        if (name === "bind_gdoc_and_sync") { localStorage.setItem("lifeos_drive_wf_step", "5"); localStorage.setItem("lifeos_nblm_key_ok", "1"); localStorage.setItem("lifeos_nb_wf_step", "1"); localStorage.removeItem("lifeos_active_runner"); setTimeout(() => window.openSystemRunners(), 500); }
        if (name === "gdoc_sync_existing") { localStorage.setItem("lifeos_nb_wf_step", "2"); setTimeout(() => window.openSystemRunners(), 400); }
        if (name === "save_brand_config" && d.brandConfig) { window.BRAND_CONFIG = d.brandConfig; localStorage.setItem("lifeos_brand_wf_step", "4"); localStorage.removeItem("lifeos_active_runner"); setTimeout(() => window.openSystemRunners(), 400); }
      } else log("❌ " + d.error);
    } catch (e) { log("❌ " + e.message); }
  }
  document.getElementById("runSearch").oninput = (e) => { const q = e.target.value.toLowerCase(); document.querySelectorAll(".runner-row").forEach(r => r.style.display = r.textContent.toLowerCase().includes(q) ? "flex" : "none"); };
  document.getElementById("btnToggleDriveCfg").onclick = () => { document.getElementById("driveCfgDrawer").style.display = "block"; localStorage.setItem("lifeos_active_runner", "drive"); setFocus("drive"); };
  document.getElementById("btnToggleNbCfg").onclick = () => { document.getElementById("nbCfgDrawer").style.display = "block"; localStorage.setItem("lifeos_active_runner", "nb"); setFocus("nb"); };
  document.getElementById("btnToggleBrCfg").onclick = () => { document.getElementById("brCfgDrawer").style.display = "flex"; localStorage.setItem("lifeos_active_runner", "brand"); setFocus("brand"); };
  document.getElementById("btnRunQa").onclick = () => execRunner("runners_health_qa");
  document.getElementById("btnRunNewUser").onclick = () => execRunner("new_user_setup", { workspaceMode: document.getElementById("runWsMode").value });

  const setDriveWf = (n) => { localStorage.setItem("lifeos_drive_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "drive"); if (n < 5) localStorage.removeItem("lifeos_nblm_key_ok"); window.openSystemRunners(); };
  document.getElementById("btnWfBack")?.addEventListener("click", () => setDriveWf(Math.max(1, wfDrive - 1)));
  document.getElementById("btnWf1")?.addEventListener("click", () => { copySync('PID="ai-life-os-$RANDOM" && gcloud projects create $PID --quiet && gcloud config set project $PID && gcloud services enable drive.googleapis.com && gcloud iam service-accounts create nblm-sync --display-name="NotebookLM Sync" && SA="nblm-sync@' + '$' + '{PID}.iam.gserviceaccount.com" && sleep 3 && gcloud iam service-accounts keys create ~/nblm-key.json --iam-account=$SA && cloudshell download ~/nblm-key.json'); localStorage.setItem("lifeos_json_generated", "1"); window.open("https://shell.cloud.google.com/?show=terminal", "cloudshell_popup"); if (wfDrive === 1) setDriveWf(2); });
  document.getElementById("runJsonInp")?.addEventListener("change", (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { localStorage.setItem("lifeos_nblm_creds", r.result); localStorage.setItem("lifeos_drive_wf_step", "3"); execRunner("save_json_key", { credsJson: r.result }); }; r.readAsText(f); });
  document.getElementById("btnWf3")?.addEventListener("click", () => { copySync(saEmail); window.open("https://docs.google.com/document/create?title=AI_LIFE_OS_ACTIVE_BRAIN", "gdoc_share_popup"); if (wfDrive === 3) setDriveWf(4); });
  document.getElementById("btnWf4")?.addEventListener("click", () => execRunner("bind_gdoc_and_sync", { gdocUrl: "" }));

  const setNbWf = (n) => { localStorage.setItem("lifeos_nb_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "nb"); window.openSystemRunners(); };
  document.getElementById("btnNbBack")?.addEventListener("click", () => setNbWf(Math.max(1, wfNb - 1)));
  document.getElementById("btnNb1")?.addEventListener("click", () => execRunner("gdoc_sync_existing"));
  document.getElementById("btnNb2")?.addEventListener("click", () => { const u = localStorage.getItem("lifeos_gdoc_url") || ""; if (u) copySync(u); window.open("https://notebooklm.google.com/notebook/3bb17c68-4059-4c74-80e4-f8ed7967db86?addSource=true", "notebooklm_popup"); setNbWf(3); });
  document.getElementById("btnNb3")?.addEventListener("click", () => { localStorage.setItem("lifeos_nb_wf_step", "4"); window.openSystemRunners(); setTimeout(() => { localStorage.removeItem("lifeos_active_runner"); window.openSystemRunners(); }, 650); });

  
  b.onclick = async (e) => {
      e.stopPropagation();
      if (!(await window.LifeOSConfirm("⚠️ ניתוק חיבור Google Drive", "פעולה זו תנתק את מפתח השירות (JSON) ואת הקישור למסמך המשותף מהמערכת ותחזיר את האשף לשלב 1. להמשיך?"))) return;
      log("⏏️ מנתק את חיבור Google Drive...");
      ["lifeos_nblm_key_ok","lifeos_sa_email","lifeos_json_generated","lifeos_drive_wf_step","lifeos_nblm_creds","lifeos_gdoc_url","lifeos_active_runner"].forEach(k => localStorage.removeItem(k));
      window.openSystemRunners();
      return;
    }
      e.stopPropagation();
      if (!(await window.LifeOSConfirm("⚠️ איפוס סנכרון קונטקסט", "פעולה זו תאפס את מצב הסנכרון של ה-Workflow (הקובץ בדרייב יישמר אך תידרש הרצת סנכרון מחדש). להמשיך?"))) return;
      log("⏏️ מאפס את מצב סנכרון הקונטקסט...");
      ["lifeos_nb_wf_step","lifeos_active_runner"].forEach(k => localStorage.removeItem(k));
      window.openSystemRunners();
      return;
    }
      e.stopPropagation();
      if (!(await window.LifeOSConfirm("⚠️ איפוס מיתוג (White-Label)", "פעולה זו תחזיר את שם האפליקציה, האייקון והצבעים לברירת המחדל (AI Life OS). להמשיך?"))) return;
      log("⏏️ מאפס מיתוג לברירת מחדל...");
      localStorage.removeItem("lifeos_brand_wf_step"); localStorage.removeItem("lifeos_active_runner");
      execRunner("save_brand_config", { appIcon: "🧠", appName: "AI Life OS", primaryColor: "#2563eb" });
      return;
    }
    if (btnCopy) {
      e.stopPropagation();
      const dHost = ['docs', 'google', 'com'].join('.');
      let u = localStorage.getItem("lifeos_gdoc_url") || "";
      if (!u || !u.includes(dHost + "/document/d/")) {
        btnCopy.textContent = "⏳ שולף קישור...";
        try {
          const res = await fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: "runners_health_qa" }) });
          const d = JSON.parse(await res.text());
          if (d.docId) { u = "https://" + dHost + "/document/d/" + d.docId + "/edit"; localStorage.setItem("lifeos_gdoc_url", u); }
        } catch {}
      }
      if (!u || !u.includes(dHost + "/document/d/")) {
        btnCopy.textContent = "📋 העתק קישור מקור";
        return log("⚠️ לא נמצא מזהה מסמך — בצע תחילה חיבור ב-Google Drive");
      }
      copySync(u);
      btnCopy.textContent = "✅ הקישור הועתק!";
      setTimeout(() => { btnCopy.textContent = "📋 העתק קישור מקור"; }, 2500);
      log("📋 Universal Context URL copied: " + u);
      return;
    }
  };


  const setBrWf = (n) => { localStorage.setItem("lifeos_brand_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "brand"); window.openSystemRunners(); };
  document.getElementById("btnBrBack")?.addEventListener("click", () => setBrWf(Math.max(1, wfBrand - 1)));
  document.getElementById("btnBr1")?.addEventListener("click", () => setBrWf(2));
  document.getElementById("btnBr2")?.addEventListener("click", () => setBrWf(3));
  document.getElementById("btnBr3")?.addEventListener("click", () => execRunner("save_brand_config", { appIcon: document.getElementById("brIconInp").value, appName: document.getElementById("brNameInp").value, primaryColor: document.getElementById("brColorInp").value }));

  fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: "runners_health_qa" }) }).then(r => r.json()).then(d => {
    if (d.docUrl) localStorage.setItem("lifeos_gdoc_url", d.docUrl);
    const dHost = ["docs","google","com"].join("."); if (d.docId) localStorage.setItem("lifeos_gdoc_url", "https://" + dHost + "/document/d/" + d.docId + "/edit"); const m = (d.logs || []).join(" ").match(/(\d+)\s+lines/);
    if (m) { const fmt = Number(m[1]).toLocaleString(); localStorage.setItem("lifeos_live_lines", fmt); const el = document.getElementById("liveBrainLines"); if (el) el.textContent = fmt; }
  }).catch(()=>{});
  
  window.LifeOSConfirm = (title, msg) => new Promise((resolve) => {
    document.getElementById("lifeosSysConfirm")?.remove();
    const ov = document.createElement("div"); ov.id = "lifeosSysConfirm";
    ov.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,0.82);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:99999;font-family:system-ui,sans-serif;";
    ov.innerHTML = '<div style="background:#111827;border:1px solid #334155;border-radius:14px;padding:20px 24px;max-width:420px;width:90%;box-shadow:0 20px 40px rgba(0,0,0,0.65);color:#f1f5f9;">' +
      '<div style="font-size:1rem;font-weight:700;color:#f87171;margin-bottom:8px;">' + title + '</div>' +
      '<div style="font-size:0.84rem;color:#cbd5e1;line-height:1.55;margin-bottom:18px;">' + msg + '</div>' +
      '<div style="display:flex;justify-content:flex-end;gap:10px;"><button type="button" id="sysConfCancel" style="padding:7px 16px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#cbd5e1;cursor:pointer;font-size:0.82rem;">ביטול</button><button type="button" id="sysConfOk" style="padding:7px 16px;border-radius:8px;border:none;background:#dc2626;color:#fff;font-weight:600;cursor:pointer;font-size:0.82rem;">אישור וניתוק</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector("#sysConfCancel").onclick = () => { ov.remove(); resolve(false); };
    ov.querySelector("#sysConfOk").onclick = () => { ov.remove(); resolve(true); };
  });

  b.onclick = async (e) => {
    if (e.target.closest("#btnResetDrive")) {
      e.stopPropagation();
      if (!(await window.LifeOSConfirm("⚠️ ניתוק חיבור Google Drive", "פעולה זו תנתק את מפתח השירות (JSON) ואת הקישור למסמך המשותף מהמערכת ותחזיר את האשף לשלב 1. להמשיך?"))) return;
      ["lifeos_nblm_key_ok","lifeos_sa_email","lifeos_json_generated","lifeos_drive_wf_step","lifeos_nblm_creds","lifeos_gdoc_url","lifeos_active_runner"].forEach(k => localStorage.removeItem(k));
      return window.openSystemRunners();
    }
    if (e.target.closest("#btnResetNb")) {
      e.stopPropagation();
      if (!(await window.LifeOSConfirm("⚠️ איפוס סנכרון קונטקסט", "פעולה זו תאפס את מצב הסנכרון של ה-Workflow (הקובץ בדרייב יישמר אך תידרש הרצת סנכרון מחדש). להמשיך?"))) return;
      ["lifeos_nb_wf_step","lifeos_active_runner"].forEach(k => localStorage.removeItem(k));
      return window.openSystemRunners();
    }
    if (e.target.closest("#btnResetBr")) {
      e.stopPropagation();
      if (!(await window.LifeOSConfirm("⚠️ איפוס מיתוג (White-Label)", "פעולה זו תחזיר את שם האפליקציה, האייקון והצבעים לברירת המחדל (AI Life OS). להמשיך?"))) return;
      localStorage.removeItem("lifeos_brand_wf_step"); localStorage.removeItem("lifeos_active_runner");
      return execRunner("save_brand_config", { appIcon: "🧠", appName: "AI Life OS", primaryColor: "#2563eb" });
    }
    const btnCopy = e.target.closest("#btnCopyDocUrl2");
    if (btnCopy) {
      e.stopPropagation();
      const dHost = ["docs","google","com"].join(".");
      let u = localStorage.getItem("lifeos_gdoc_url") || "";
      if (!u.includes("/document/d/")) {
        btnCopy.textContent = "⏳ שולף...";
        try {
          const res = await fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: "runners_health_qa" }) });
          const d = JSON.parse(await res.text());
          if (d.docId) { u = "https://" + dHost + "/document/d/" + d.docId + "/edit"; localStorage.setItem("lifeos_gdoc_url", u); }
        } catch {}
      }
      if (!u.includes("/document/d/")) { btnCopy.textContent = "📋 העתק קישור מקור"; return log("⚠️ לא נמצא מסמך מחובר — בצע חיבור ב-Drive"); }
      copySync(u);
      btnCopy.textContent = "✅ הקישור הועתק!";
      setTimeout(() => { btnCopy.textContent = "📋 העתק קישור מקור"; }, 2500);
      log("📋 Universal Context URL copied: " + u);
    }
  };

  if (af) setFocus(af);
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

  const log = (m) => { const c = document.getElementById("runnerConsole"); if (c) { c.style.display = "block"; c.textContent += "\n" + m; c.scrollTop = c.scrollHeight; } };
  const copySync = (txt) => {
    const ta = document.createElement("textarea"); ta.value = txt; ta.style.cssText = "position:fixed;top:0;left:0;width:12px;height:12px;opacity:0.01;";
    const host = document.getElementById("gMBody") || document.body; host.appendChild(ta); ta.focus(); ta.select();
    const r = document.execCommand("copy"); host.removeChild(ta);
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(()=>{});
    return r;
  };
  window.LifeOSConfirm = (title, msg) => new Promise((resolve) => {
    document.getElementById("lifeosSysConfirm")?.remove();
    const ov = document.createElement("div"); ov.id = "lifeosSysConfirm";
    ov.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,0.82);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:99999;font-family:system-ui,sans-serif;";
    ov.innerHTML = '<div style="background:#111827;border:1px solid #334155;border-radius:14px;padding:20px 24px;max-width:420px;width:90%;box-shadow:0 20px 40px rgba(0,0,0,0.65);color:#f1f5f9;">' +
      '<div style="font-size:1rem;font-weight:700;color:#f87171;margin-bottom:8px;">' + title + '</div>' +
      '<div style="font-size:0.84rem;color:#cbd5e1;line-height:1.55;margin-bottom:18px;">' + msg + '</div>' +
      '<div style="display:flex;justify-content:flex-end;gap:10px;"><button type="button" id="sysConfCancel" style="padding:7px 16px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#cbd5e1;cursor:pointer;font-size:0.82rem;">ביטול</button><button type="button" id="sysConfOk" style="padding:7px 16px;border-radius:8px;border:none;background:#dc2626;color:#fff;font-weight:600;cursor:pointer;font-size:0.82rem;">אישור וניתוק</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector("#sysConfCancel").onclick = () => { ov.remove(); resolve(false); };
    ov.querySelector("#sysConfOk").onclick = () => { ov.remove(); resolve(true); };
  });
  const setFocus = (key) => {
    const fb = document.getElementById("runFilterBar"); if (fb) fb.style.display = key ? "none" : "flex";
    document.querySelectorAll(".runner-row").forEach(r => { r.style.display = (!key || r.dataset.r === key) ? "flex" : "none"; });
    let bar = document.getElementById("btnExitRunnerFocus");
    if (key && !bar) {
      bar = document.createElement("div"); bar.id = "btnExitRunnerFocus";
      bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;";
      bar.innerHTML = '<button type="button" class="g-btn" style="font-size:0.78rem;background:#1e293b;border-color:#334155;color:#93c5fd;padding:4px 12px;border-radius:999px;">→ חזרה לכל הראנרים</button><span style="font-size:0.74rem;color:#64748b;">מצב הרצה ממוקד</span>';
      bar.querySelector("button").onclick = () => { localStorage.removeItem("lifeos_active_runner"); window.openSystemRunners(); };
      b.firstElementChild.prepend(bar);
    } else if (!key && bar) bar.remove();
  };
  async function execRunner(name, extra = {}) {
    const c = document.getElementById("runnerConsole"); c.style.display = "block"; c.textContent = "▶ " + name + "...";
    try {
      const res = await fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: name, fallbackCreds: localStorage.getItem("lifeos_nblm_creds") || "", ...extra }) });
      const d = JSON.parse(await res.text());
      (d.logs || []).forEach(l => log("  ✓ " + l));
      if (d.ok) {
        log("✅ DONE");
        const dHost = ["docs","google","com"].join(".");
        if (d.docId) localStorage.setItem("lifeos_gdoc_url", "https://" + dHost + "/document/d/" + d.docId + "/edit");
        if ((name === "save_json_key" || name === "gdoc_connect") && d.clientEmail) { localStorage.setItem("lifeos_sa_email", d.clientEmail); setTimeout(() => window.openSystemRunners(), 400); }
        if (name === "bind_gdoc_and_sync") { localStorage.setItem("lifeos_drive_wf_step", "5"); localStorage.setItem("lifeos_nblm_key_ok", "1"); localStorage.setItem("lifeos_nb_wf_step", "1"); localStorage.removeItem("lifeos_active_runner"); setTimeout(() => window.openSystemRunners(), 500); }
        if (name === "gdoc_sync_existing") { localStorage.setItem("lifeos_nb_wf_step", "2"); setTimeout(() => window.openSystemRunners(), 400); }
        if (name === "save_brand_config" && d.brandConfig) { window.BRAND_CONFIG = d.brandConfig; localStorage.setItem("lifeos_brand_wf_step", "4"); localStorage.removeItem("lifeos_active_runner"); setTimeout(() => window.openSystemRunners(), 400); }
      } else log("❌ " + d.error);
    } catch (e) { log("❌ " + e.message); }
  }

  document.getElementById("runSearch").oninput = (e) => { const q = e.target.value.toLowerCase(); document.querySelectorAll(".runner-row").forEach(r => r.style.display = r.textContent.toLowerCase().includes(q) ? "flex" : "none"); };
  document.getElementById("btnToggleDriveCfg").onclick = () => { document.getElementById("driveCfgDrawer").style.display = "block"; localStorage.setItem("lifeos_active_runner", "drive"); setFocus("drive"); };
  document.getElementById("btnToggleNbCfg").onclick = () => { document.getElementById("nbCfgDrawer").style.display = "block"; localStorage.setItem("lifeos_active_runner", "nb"); setFocus("nb"); };
  document.getElementById("btnToggleBrCfg").onclick = () => { document.getElementById("brCfgDrawer").style.display = "flex"; localStorage.setItem("lifeos_active_runner", "brand"); setFocus("brand"); };
  document.getElementById("btnRunQa").onclick = () => execRunner("runners_health_qa");
  document.getElementById("btnRunNewUser").onclick = () => execRunner("new_user_setup", { workspaceMode: document.getElementById("runWsMode").value });

  const setDriveWf = (n) => { localStorage.setItem("lifeos_drive_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "drive"); if (n < 5) localStorage.removeItem("lifeos_nblm_key_ok"); window.openSystemRunners(); };
  document.getElementById("btnWfBack")?.addEventListener("click", () => setDriveWf(Math.max(1, wfDrive - 1)));
  document.getElementById("btnWf1")?.addEventListener("click", () => { copySync('PID="ai-life-os-$RANDOM" && gcloud projects create $PID --quiet && gcloud config set project $PID && gcloud services enable drive.googleapis.com && gcloud iam service-accounts create nblm-sync --display-name="NotebookLM Sync" && SA="nblm-sync@' + '$' + '{PID}.iam.gserviceaccount.com" && sleep 3 && gcloud iam service-accounts keys create ~/nblm-key.json --iam-account=$SA && cloudshell download ~/nblm-key.json'); localStorage.setItem("lifeos_json_generated", "1"); window.open("https://shell.cloud.google.com/?show=terminal", "cloudshell_popup"); if (wfDrive === 1) setDriveWf(2); });
  document.getElementById("runJsonInp")?.addEventListener("change", (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { localStorage.setItem("lifeos_nblm_creds", r.result); localStorage.setItem("lifeos_drive_wf_step", "3"); execRunner("save_json_key", { credsJson: r.result }); }; r.readAsText(f); });
  document.getElementById("btnWf3")?.addEventListener("click", () => { copySync(saEmail); window.open("https://docs.google.com/document/create?title=AI_LIFE_OS_ACTIVE_BRAIN", "gdoc_share_popup"); if (wfDrive === 3) setDriveWf(4); });
  document.getElementById("btnWf4")?.addEventListener("click", () => execRunner("bind_gdoc_and_sync", { gdocUrl: "" }));

  const setNbWf = (n) => { localStorage.setItem("lifeos_nb_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "nb"); window.openSystemRunners(); };
  document.getElementById("btnNbBack")?.addEventListener("click", () => setNbWf(Math.max(1, wfNb - 1)));
  document.getElementById("btnNb1")?.addEventListener("click", () => execRunner("gdoc_sync_existing"));
  document.getElementById("btnNb2")?.addEventListener("click", () => { const u = localStorage.getItem("lifeos_gdoc_url") || ""; if (u) copySync(u); window.open("https://notebooklm.google.com/notebook/3bb17c68-4059-4c74-80e4-f8ed7967db86?addSource=true", "notebooklm_popup"); setNbWf(3); });
  document.getElementById("btnNb3")?.addEventListener("click", () => { localStorage.setItem("lifeos_nb_wf_step", "4"); window.openSystemRunners(); setTimeout(() => { localStorage.removeItem("lifeos_active_runner"); window.openSystemRunners(); }, 650); });

  const setBrWf = (n) => { localStorage.setItem("lifeos_brand_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "brand"); window.openSystemRunners(); };
  document.getElementById("btnBrBack")?.addEventListener("click", () => setBrWf(Math.max(1, wfBrand - 1)));
  document.getElementById("btnBr1")?.addEventListener("click", () => setBrWf(2));
  document.getElementById("btnBr2")?.addEventListener("click", () => setBrWf(3));
  document.getElementById("btnBr3")?.addEventListener("click", () => execRunner("save_brand_config", { appIcon: document.getElementById("brIconInp").value, appName: document.getElementById("brNameInp").value, primaryColor: document.getElementById("brColorInp").value }));

  b.onclick = async (e) => {
    if (e.target.closest("#btnResetDrive")) { e.stopPropagation(); if (!(await window.LifeOSConfirm("⚠️ ניתוק חיבור Google Drive", "פעולה זו תנתק את מפתח השירות (JSON) ואת הקישור למסמך המשותף ותחזיר את האשף לשלב 1. להמשיך?"))) return; ["lifeos_nblm_key_ok","lifeos_sa_email","lifeos_json_generated","lifeos_drive_wf_step","lifeos_nblm_creds","lifeos_gdoc_url","lifeos_active_runner"].forEach(k => localStorage.removeItem(k)); return window.openSystemRunners(); }
    if (e.target.closest("#btnResetNb")) { e.stopPropagation(); if (!(await window.LifeOSConfirm("⚠️ איפוס סנכרון קונטקסט", "פעולה זו תאפס את מצב הסנכרון של ה-Workflow (הקובץ בדרייב יישמר אך תידרש הרצת סנכרון מחדש). להמשיך?"))) return; ["lifeos_nb_wf_step","lifeos_active_runner"].forEach(k => localStorage.removeItem(k)); return window.openSystemRunners(); }
    if (e.target.closest("#btnResetBr")) { e.stopPropagation(); if (!(await window.LifeOSConfirm("⚠️ איפוס מיתוג (White-Label)", "פעולה זו תחזיר את שם האפליקציה, האייקון והצבעים לברירת המחדל (AI Life OS). להמשיך?"))) return; localStorage.removeItem("lifeos_brand_wf_step"); localStorage.removeItem("lifeos_active_runner"); return execRunner("save_brand_config", { appIcon: "🧠", appName: "AI Life OS", primaryColor: "#2563eb" }); }
    const btnCopy = e.target.closest("#btnCopyDocUrl2");
    if (btnCopy) {
      e.stopPropagation(); const dHost = ["docs","google","com"].join("."); let u = localStorage.getItem("lifeos_gdoc_url") || "";
      if (!u.includes("/document/d/")) { btnCopy.textContent = "⏳ שולף..."; try { const res = await fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: "runners_health_qa" }) }); const d = JSON.parse(await res.text()); if (d.docId) { u = "https://" + dHost + "/document/d/" + d.docId + "/edit"; localStorage.setItem("lifeos_gdoc_url", u); } } catch {} }
      if (!u.includes("/document/d/")) { btnCopy.textContent = "📋 העתק קישור מקור"; return log("⚠️ לא נמצא מסמך מחובר — בצע חיבור ב-Drive"); }
      copySync(u); btnCopy.textContent = "✅ הקישור הועתק!"; setTimeout(() => { btnCopy.textContent = "📋 העתק קישור מקור"; }, 2500); log("📋 Universal Context URL copied: " + u);
    }
  };

  fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: "runners_health_qa" }) }).then(r => r.json()).then(d => {
    const dHost = ["docs","google","com"].join(".");
    if (d.docId) localStorage.setItem("lifeos_gdoc_url", "https://" + dHost + "/document/d/" + d.docId + "/edit");
    const m = (d.logs || []).join(" ").match(/(\d+)\s+lines/);
    if (m) { const fmt = Number(m[1]).toLocaleString(); localStorage.setItem("lifeos_live_lines", fmt); const el = document.getElementById("liveBrainLines"); if (el) el.textContent = fmt; }
  }).catch(()=>{});
  if (af) setFocus(af);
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

`;};
setInterval(()=>{const s=document.getElementById("gSide");if(s&&!document.getElementById("gRunnersBtn")){const b=document.createElement("button");b.id="gRunnersBtn";b.type="button";b.className="g-nav";b.textContent="⚡ System Runners";b.onclick=window.openSystemRunners;s.insertBefore(b,s.firstElementChild.nextSibling);}},600);