
window.LifeOSConfirm = function(title, msg) {
  return new Promise(function(resolve) {
    var old = document.getElementById("lifeosSysConfirm");
    if (old) old.remove();
    var ov = document.createElement("div");
    ov.id = "lifeosSysConfirm";
    ov.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:2147483647;font-family:system-ui,sans-serif;";
    ov.innerHTML = '<div style="background:#111827;border:1px solid #334155;border-radius:14px;padding:20px 24px;max-width:420px;width:90%;box-shadow:0 20px 40px rgba(0,0,0,0.75);color:#f1f5f9;">' +
      '<div style="font-size:1rem;font-weight:700;color:#f87171;margin-bottom:8px;">' + title + '</div>' +
      '<div style="font-size:0.84rem;color:#cbd5e1;line-height:1.55;margin-bottom:18px;">' + msg + '</div>' +
      '<div style="display:flex;justify-content:flex-end;gap:10px;"><button type="button" id="sysConfCancel" style="padding:7px 16px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#cbd5e1;cursor:pointer;font-size:0.82rem;">ביטול</button><button type="button" id="sysConfOk" style="padding:7px 16px;border-radius:8px;border:none;background:#dc2626;color:#fff;font-weight:600;cursor:pointer;font-size:0.82rem;">אישור וניתוק</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector("#sysConfCancel").onclick = function() { ov.remove(); resolve(false); };
    ov.querySelector("#sysConfOk").onclick = function() { ov.remove(); resolve(true); };
  });
};


window.LifeOSConfirm = function(title, msg) {
  return new Promise(function(resolve) {
    var old = document.getElementById("lifeosSysConfirm");
    if (old) old.remove();
    var ov = document.createElement("div");
    ov.id = "lifeosSysConfirm";
    ov.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:2147483647;font-family:system-ui,sans-serif;";
    ov.innerHTML = '<div style="background:#111827;border:1px solid #334155;border-radius:14px;padding:20px 24px;max-width:420px;width:90%;box-shadow:0 20px 40px rgba(0,0,0,0.75);color:#f1f5f9;">' +
      '<div style="font-size:1rem;font-weight:700;color:#f87171;margin-bottom:8px;">' + title + '</div>' +
      '<div style="font-size:0.84rem;color:#cbd5e1;line-height:1.55;margin-bottom:18px;">' + msg + '</div>' +
      '<div style="display:flex;justify-content:flex-end;gap:10px;"><button type="button" id="sysConfCancel" style="padding:7px 16px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#cbd5e1;cursor:pointer;font-size:0.82rem;">ביטול</button><button type="button" id="sysConfOk" style="padding:7px 16px;border-radius:8px;border:none;background:#dc2626;color:#fff;font-weight:600;cursor:pointer;font-size:0.82rem;">אישור וניתוק</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector("#sysConfCancel").onclick = function() { ov.remove(); resolve(false); };
    ov.querySelector("#sysConfOk").onclick = function() { ov.remove(); resolve(true); };
  });
};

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
  const driveWf = window.LifeOSWorkflowEngine.render({ currentStep: wfDrive, allowBackStep: true, backBtnId: "btnWfBack", steps: [{ n: 1, id: "btnWf1", lbl: "1. הפק JSON" }, { n: 2, id: "btnWf2", lbl: "2. טען JSON", isFile: true, inputId: "runJsonInp", accept: ".json" }, { n: 3, id: "btnWf3", lbl: "3. צור ושתף Doc" }, { n: 4, id: "btnWf4", lbl: "4. אתר וחבר" }], subFlows: { 1: [{ l: "1.1 הפק JSON", a: true }, { l: "1.2 Ctrl+V + Enter" }, { l: "1.3 Download" }], 2: [{ l: "1.1 Cloud Shell", d: true }, { l: "2.1 בחר nblm-key.json", a: true }], 3: [{ l: "3.1 צור מסמך (המייל הועתק)", a: true }, { l: "3.2 שיתוף ← Ctrl+V ← Editor ← שליחה" }], 4: [{ l: "3.1 מסמך משותף", d: true }, { l: "4.1 לחץ 4. אתר וחבר", a: true }], 5: [{ l: "✓ מפתח מאומת", d: true }, { l: "✓ מסמך משותף ומסונכרן", d: true }] } });
  const nbWf = window.LifeOSWorkflowEngine.render({ currentStep: wfNb, allowBackStep: true, backBtnId: "btnNbBack", steps: [{ n: 1, id: "btnNb1", lbl: "1. סנכרן מוח ל-Doc" }, { n: 2, id: "btnNb2", lbl: "2. פתח NotebookLM" }, { n: 3, id: "btnNb3", lbl: "3. רענן מקור" }], subFlows: { 0: [{ l: "🔒 ממתין להשלמת Google Drive Setup" }], 1: [{ l: "1.1 דחיפת " + liveLines + " שורות למסמך", a: true }], 2: [{ l: "1.1 מסמך מעודכן", d: true }, { l: "2.1 פתיחת NotebookLM (הקישור הועתק)", a: true }], 3: [{ l: "2.1 NotebookLM פתוח", d: true }, { l: "3.1 דרייב ← הדבקה ← Enter ← הוספה", a: true }], 4: [{ l: "✓ סנכרון מלא הושלם", d: true }] } });
  const brandWf = window.LifeOSWorkflowEngine.render({ currentStep: wfBrand, allowBackStep: true, backBtnId: "btnBrBack", steps: [{ n: 1, id: "btnBr1", lbl: "1. זהות מותג" }, { n: 2, id: "btnBr2", lbl: "2. צבע ראשי" }, { n: 3, id: "btnBr3", lbl: "3. שמור וסנכרן" }], subFlows: { 1: [{ l: "1.1 הזן שם ואייקון ולחץ 1. זהות מותג", a: true }], 2: [{ l: "1.1 זהות נשמרה", d: true }, { l: "2.1 בחר צבע ולחץ 2. צבע ראשי", a: true }], 3: [{ l: "2.1 עיצוב מוכן", d: true }, { l: "3.1 לחץ 3. שמור וסנכרן", a: true }], 4: [{ l: "✓ המיתוג הוחל וסונכרן", d: true }] } });
  let wfVoice = Number(localStorage.getItem("lifeos_voice_wf_step") || 1);
  const voiceWf = window.LifeOSWorkflowEngine.render({ currentStep: wfVoice, allowBackStep: true, backBtnId: "btnVcBack", steps: [{ n: 1, id: "btnVc1", lbl: "1. הפק טוקן" }, { n: 2, id: "btnVc2", lbl: "2. העתק לעוזר" }, { n: 3, id: "btnVc3", lbl: "3. בדוק חיבור" }], subFlows: { 1: [{ l: "1.1 בחר פלטפורמה ולחץ 1", a: true }], 2: [{ l: "1.1 טוקן הופק", d: true }, { l: "2.1 העתק והדבק בעוזר", a: true }], 3: [{ l: "2.1 הועתק", d: true }, { l: "3.1 בדוק חיבור חי", a: true }], 4: [{ l: "חיבור עוזר קולי מאומת", d: true }] } });
  const nbBadge = wfNb >= 4 ? "<span style=\"font-size:0.72rem;margin-right:6px;color:#34d399;\">● מסונכרן</span>" : (ok ? "<span style=\"font-size:0.72rem;margin-right:6px;color:#a78bfa;\">● שלב " + wfNb + "/3</span>" : "<span style=\"font-size:0.72rem;margin-right:6px;color:#64748b;\">🔒 נעול</span>");
  b.innerHTML = "<div id=\"runListWrap\" style=\"max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:10px;font-family:system-ui,sans-serif;\"><div id=\"runFilterBar\" style=\"background:#151d2e;border:1px solid #1e293b;border-radius:999px;padding:6px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;\"><input id=\"runSearch\" placeholder=\"🔍 סינון ראנרים...\" style=\"background:transparent;border:none;color:#e2e8f0;font-size:0.84rem;outline:none;flex:1;\"><select id=\"runWsMode\" style=\"background:#0f172a;border:1px solid #334155;color:#94a3b8;border-radius:999px;padding:4px 10px;font-size:0.78rem;\"><option value=\"dual\"" + (cfg.workspaceMode==="dual"?" selected":"") + ">פרטי + ארגוני</option><option value=\"personal\"" + (cfg.workspaceMode==="personal"?" selected":"") + ">פרטי בלבד</option><option value=\"enterprise\"" + (cfg.workspaceMode==="enterprise"?" selected":"") + ">ארגוני בלבד</option></select></div></div>";
  const wrap = document.getElementById("runListWrap");
  const addCard = (key, icon, title, sub, btnsHtml, drawerHtml, extraCss = "") => { const d = document.createElement("div"); d.className = "runner-row"; d.dataset.r = key; d.style.cssText = row + extraCss; d.innerHTML = "<div style=\"display:flex;align-items:center;justify-content:space-between;gap:12px;\"><div style=\"display:flex;align-items:center;gap:12px;\"><span style=\"font-size:1.1rem;\">" + icon + "</span><div><div style=\"font-size:0.9rem;font-weight:600;color:#f1f5f9;\">" + title + "</div><div style=\"font-size:0.76rem;color:#64748b;\">" + sub + "</div></div></div><div style=\"display:flex;align-items:center;gap:6px;\">" + btnsHtml + "</div></div>" + (drawerHtml || ""); wrap.appendChild(d); };
  addCard("qa", "🩺", "<span style=\"color:#6ee7b7;\">System Runners Health & QA</span>", "בדיקת תקינות מלאה לכל הראנרים, הכספות והקונטקסט", "<button type=\"button\" id=\"btnRunQa\" style=\"" + play + "color:#34d399;border-color:#10b981;\">▶</button>", "", "border-color:#065f46;");
  addCard("align", "\uD83E\uDDED", "<span style=\"color:#38bdf8;\">System Alignment & Reconciliation (יישור קו)</span>", "סנכרון כל המשימות, הבאגים, קטלוג היכולות וגרף המוח החי מול הקוד בפועל", "<button type=\"button\" id=\"btnRunAlign\" style=\"" + play + "color:#38bdf8;border-color:#0284c7;\">\u25B6</button>", "", "border-color:#0369a1;");
  addCard("setup", "🚀", "New User Setup Runner", "הקמת סביבות, אימות כספות וסנכרון ל-GitHub", "<button type=\"button\" id=\"btnRunNewUser\" style=\"" + play + "\">▶</button>", "");
  addCard("drive", "🔑", "Google Drive & Key Setup <span style=\"font-size:0.72rem;margin-right:6px;color:" + (ok ? "#34d399" : "#fbbf24") + ";\">" + (ok ? "● מחובר" : "● שלב " + wfDrive + "/4") + "</span>", "הגדרת מפתח JSON וחיבור מסמך קבוע", "<button type=\"button\" id=\"btnResetDrive\" onclick=\"window._resetRunner('drive', event)\" title=\"נתק ואפס\" style=\"" + rst + "\">⏏️</button><button type=\"button\" id=\"btnToggleDriveCfg\" style=\"" + play + "\">▶</button>", "<div id=\"driveCfgDrawer\" style=\"display:" + (!ok || af === "drive" ? "block" : "none") + ";\">" + driveWf + "</div>");
  addCard("nb", "🌐", "Universal Live Context Sync (NotebookLM / AI) " + nbBadge, "סנכרון <span id=\"liveBrainLines\">" + liveLines + "</span> שורות לקישור מקור גנרי (מתאים ל-NotebookLM, Claude, ChatGPT ועוד)", "<button type=\"button\" id=\"btnCopyDocUrl2\" onclick=\"window._copyLiveDocUrl(event)\" style=\"height:34px;padding:0 12px;border-radius:999px;border:1px solid #334155;background:#1e293b;color:#93c5fd;font-size:0.76rem;cursor:pointer;\">📋 העתק קישור מקור</button><button type=\"button\" id=\"btnResetNb\" onclick=\"window._resetRunner('nb', event)\" title=\"נתק ואפס\" style=\"" + rst + "\">⏏️</button><button type=\"button\" id=\"btnToggleNbCfg\" " + (ok ? "" : "disabled ") + "style=\"" + play + "color:#c084fc;border-color:#6b21a8;\">▶</button>", "<div id=\"nbCfgDrawer\" style=\"display:" + (af === "nb" ? "block" : "none") + ";\">" + nbWf + "</div>", "opacity:" + (ok ? "1" : "0.55") + ";");
  addCard("brand", "🎨", "White-Label Branding Wizard <span style=\"font-size:0.72rem;margin-right:6px;color:" + (wfBrand >= 4 ? "#34d399" : "#38bdf8") + ";\">" + (wfBrand >= 4 ? "● מוגדר" : "● שלב " + wfBrand + "/3") + "</span>", "מיתוג מוצר מדף: שם אפליקציה, אייקון וצבע מותג ראשי", "<button type=\"button\" id=\"btnResetBr\" onclick=\"window._resetRunner('brand', event)\" title=\"אפס מיתוג\" style=\"" + rst + "\">⏏️</button><button type=\"button\" id=\"btnToggleBrCfg\" style=\"" + play + "color:#38bdf8;\">▶</button>", "<div id=\"brCfgDrawer\" style=\"display:" + (af === "brand" ? "flex" : "none") + ";flex-direction:column;gap:8px;\"><div style=\"display:flex;gap:8px;flex-wrap:wrap;padding-top:8px;border-top:1px solid #1e293b;\"><input id=\"brIconInp\" value=\"" + (cfg.appIcon || "🧠") + "\" style=\"width:48px;text-align:center;background:#0f172a;border:1px solid #334155;color:#fff;border-radius:8px;padding:6px;\"><input id=\"brNameInp\" value=\"" + (cfg.appName || "AI Life OS") + "\" style=\"flex:1;min-width:140px;background:#0f172a;border:1px solid #334155;color:#fff;border-radius:8px;padding:6px 10px;font-size:0.82rem;\"><input id=\"brColorInp\" type=\"color\" value=\"" + (cfg.primaryColor || "#2563eb") + "\" style=\"width:44px;height:34px;border:none;background:transparent;cursor:pointer;\"></div>" + brandWf + "</div>");
  addCard("voice", "\uD83C\uDF99\uFE0F", "Voice & Assistants Onboarding", "חיבור מהיר ל-Siri, Alexa, Google Assistant ו-Home Assistant", "<button type=\"button\" id=\"btnToggleVcCfg\" style=\"" + play + "color:#a78bfa;\">\u25B6</button>", "<div id=\"vcCfgDrawer\" style=\"display:" + (af === "voice" ? "flex" : "none") + ";flex-direction:column;gap:8px;\"><select id=\"vcPlatform\" style=\"background:#0f172a;border:1px solid #334155;color:#f8fafc;border-radius:8px;padding:6px 10px;font-size:0.82rem;\"><option value=\"siri\">Apple Siri Shortcuts</option><option value=\"google\">Google Assistant</option><option value=\"alexa\">Amazon Alexa</option><option value=\"ha\">Home Assistant Assist</option><option value=\"deeplink\">Chat Deep-Link</option></select>" + voiceWf + "</div>");
  wrap.insertAdjacentHTML("beforeend", "<pre id=\"runnerConsole\" style=\"display:none;background:#090d16;border:1px solid #1e293b;border-radius:10px;padding:10px 14px;color:#34d399;font-size:0.76rem;max-height:140px;overflow:auto;direction:ltr;text-align:left;margin-top:4px;\"></pre>");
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
      const rawTxt = await res.text(); if (rawTxt.trim().startsWith("<")) return log("⏳ השרת מתעדכן כעת בענן — המתן 10 שניות ולחץ שוב על שלב 1"); const d = JSON.parse(rawTxt);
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
  document.getElementById("btnRunAlign").onclick = () => window.openPatchRunnerModal && window.openPatchRunnerModal("// NODE\n// ASSERT: Run System Alignment\nconst r = require('./ENGINE/system_align_engine').runSystemAlignment(process.cwd());\nconsole.log('[ASSERT_PASS]', JSON.stringify(r));");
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
  document.getElementById("btnToggleVcCfg").onclick = () => { document.getElementById("vcCfgDrawer").style.display = "flex"; localStorage.setItem("lifeos_active_runner", "voice"); setFocus("voice"); };
  const setVcWf = (n) => { localStorage.setItem("lifeos_voice_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "voice"); window.openSystemRunners(); };
  document.getElementById("btnVcBack")?.addEventListener("click", () => setVcWf(Math.max(1, wfVoice - 1)));
  document.getElementById("btnVc1")?.addEventListener("click", async () => { const r = await fetch("/api/mcp/config"); const d = await r.json(); if (d.ok && d.token) { localStorage.setItem("lifeos_voice_token", d.token); setVcWf(2); } });
  document.getElementById("btnVc2")?.addEventListener("click", () => { const tok = localStorage.getItem("lifeos_voice_token") || ""; const plat = document.getElementById("vcPlatform")?.value || "siri"; const base = location.origin; const txt = plat === "deeplink" ? (base + "/?voice=1") : ("POST " + base + "/api/voice/command\nAuthorization: Bearer " + tok + "\nBody: {\"text\": \"מה המשימות הפתוחות שלי?\"}"); copySync(txt); setVcWf(3); });
  document.getElementById("btnVc3")?.addEventListener("click", async () => { const tok = localStorage.getItem("lifeos_voice_token") || ""; const r = await fetch("/api/voice/command", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + tok }, body: JSON.stringify({ text: "בדיקה" }) }); const d = await r.json(); if (d.ok) { localStorage.setItem("lifeos_voice_wf_step", "4"); localStorage.removeItem("lifeos_active_runner"); setTimeout(() => window.openSystemRunners(), 500); } });

  b.onclick = (e) => {
    const resetBtn = e.target.closest("#btnResetDrive, #btnResetNb, #btnResetBr");
    if (resetBtn) {
      e.preventDefault(); e.stopPropagation();
      const id = resetBtn.id;
      const info = {
        btnResetDrive: ["⚠️ ניתוק חיבור Google Drive", "פעולה זו תנתק את מפתח השירות (JSON) ואת הקישור למסמך המשותף ותחזיר את האשף לשלב 1. להמשיך?"],
        btnResetNb: ["⚠️ איפוס סנכרון קונטקסט", "פעולה זו תאפס את מצב הסנכרון של ה-Workflow (הקובץ בדרייב יישמר אך תידרש הרצת סנכרון מחדש). להמשיך?"],
        btnResetBr: ["⚠️ איפוס מיתוג (White-Label)", "פעולה זו תחזיר את שם האפליקציה, האייקון והצבעים לברירת המחדל (AI Life OS). להמשיך?"]
      }[id];
      window.LifeOSConfirm(info[0], info[1]).then(ok => {
        if (!ok) return;
        if (id === "btnResetDrive") ["lifeos_nblm_key_ok","lifeos_sa_email","lifeos_json_generated","lifeos_drive_wf_step","lifeos_nblm_creds","lifeos_gdoc_url","lifeos_active_runner"].forEach(k => localStorage.removeItem(k));
        if (id === "btnResetNb") ["lifeos_nb_wf_step","lifeos_active_runner"].forEach(k => localStorage.removeItem(k));
        if (id === "btnResetBr") { localStorage.removeItem("lifeos_brand_wf_step"); localStorage.removeItem("lifeos_active_runner"); execRunner("save_brand_config", { appIcon: "🧠", appName: "AI Life OS", primaryColor: "#2563eb" }); return; }
        window.openSystemRunners();
      });
      return;
    }
    const copyBtn = e.target.closest("#btnCopyDocUrl2");
    if (copyBtn) {
      e.preventDefault(); e.stopPropagation();
      const dHost = ["docs","google","com"].join(".");
      const finishCopy = (url) => {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).catch(()=>{});
        const inp = document.createElement("input"); inp.value = url; inp.style.cssText = "position:fixed;top:0;left:0;width:100px;height:30px;opacity:0.01;z-index:999999;";
        (document.getElementById("gMod") || document.body).appendChild(inp); inp.focus(); inp.select(); inp.setSelectionRange(0, 99999); document.execCommand("copy"); inp.remove();
        copyBtn.textContent = "✅ הקישור הועתק!"; setTimeout(() => { copyBtn.textContent = "📋 העתק קישור מקור"; }, 2500); log("📋 Copied URL: " + url);
      };
      const u = window._cachedLiveDocUrl || localStorage.getItem("lifeos_gdoc_url") || "";
      if (u.includes("/document/d/")) return finishCopy(u);
      copyBtn.textContent = "⏳ שולף...";
      fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: "runners_health_qa" }) }).then(r => r.json()).then(d => {
        if (d.docId) { window._cachedLiveDocUrl = "https://" + dHost + "/document/d/" + d.docId + "/edit"; localStorage.setItem("lifeos_gdoc_url", window._cachedLiveDocUrl); finishCopy(window._cachedLiveDocUrl); }
        else { copyBtn.textContent = "📋 העתק קישור מקור"; log("⚠️ הרץ תחילה סנכרון מסמך ב-Google Drive"); }
      }).catch(() => { copyBtn.textContent = "📋 העתק קישור מקור"; });
    }
  };
  fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: "runners_health_qa" }) }).then(r => r.json()).then(d => {
    const dHost = ["docs","google","com"].join(".");
    if (d.docId) { window._cachedLiveDocUrl = "https://" + dHost + "/document/d/" + d.docId + "/edit"; localStorage.setItem("lifeos_gdoc_url", window._cachedLiveDocUrl); }
    const m = (d.logs || []).join(" ").match(/(\d+)\s+lines/);
    if (m) { const fmt = Number(m[1]).toLocaleString(); localStorage.setItem("lifeos_live_lines", fmt); const el = document.getElementById("liveBrainLines"); if (el) el.textContent = fmt; }
  }).catch(()=>{});
  
  const copyBtnEl = document.getElementById("btnCopyDocUrl2");
  if (copyBtnEl) {
    copyBtnEl.onpointerdown = (e) => {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      if (window._copyLiveDocUrl) window._copyLiveDocUrl(e);
    };
  }

  if (af) setFocus(af);
};
window.LifeOSConfirm = function(title, msg) {
  return new Promise((resolve) => {
    document.getElementById("lifeosTopDialog")?.remove();
    const host = document.getElementById("gMod") || document.getElementById("gRoot") || document.body;
    const ov = document.createElement("div"); ov.id = "lifeosTopDialog";
    ov.style.cssText = "position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,0.88);display:flex!important;align-items:center;justify-content:center;padding:16px;direction:rtl;font-family:system-ui,sans-serif;";
    ov.innerHTML = "<div style=\"background:#111827;border:2px solid #ef4444;border-radius:16px;padding:24px;max-width:440px;width:100%;box-shadow:0 25px 60px rgba(0,0,0,0.9);color:#f1f5f9;\"><div style=\"font-size:1.1rem;font-weight:700;color:#f87171;margin-bottom:10px;\">" + title + "</div><div style=\"font-size:0.88rem;color:#cbd5e1;line-height:1.6;margin-bottom:22px;\">" + msg + "</div><div style=\"display:flex;justify-content:flex-end;gap:12px;\"><button type=\"button\" id=\"dlgNo\" style=\"padding:9px 18px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#e2e8f0;cursor:pointer;font-size:0.85rem;\">ביטול</button><button type=\"button\" id=\"dlgYes\" style=\"padding:9px 20px;border-radius:8px;border:none;background:#dc2626;color:#fff;font-weight:700;cursor:pointer;font-size:0.85rem;\">אישור וניתוק</button></div></div>";
    host.appendChild(ov);
    ov.querySelector("#dlgNo").onclick = (ev) => { ev.stopPropagation(); ov.remove(); resolve(false); };
    ov.querySelector("#dlgYes").onclick = (ev) => { ev.stopPropagation(); ov.remove(); resolve(true); };
  });
};


window._resetRunner = function(type, e) {
  if (e) { e.preventDefault(); e.stopPropagation(); }
  const map = {
    drive: ["⚠️ ניתוק חיבור Google Drive", "פעולה זו תנתק את מפתח השירות (JSON) ואת הקישור למסמך המשותף ותחזיר את האשף לשלב 1. להמשיך?"],
    nb: ["⚠️ איפוס סנכרון קונטקסט", "פעולה זו תאפס את מצב הסנכרון של ה-Workflow (הקובץ בדרייב יישמר אך תידרש הרצת סנכרון מחדש). להמשיך?"],
    brand: ["⚠️ איפוס מיתוג (White-Label)", "פעולה זו תחזיר את שם האפליקציה, האייקון והצבעים לברירת המחדל (AI Life OS). להמשיך?"]
  };
  const item = map[type] || map.drive;
  const wrap = document.getElementById("runListWrap") || document.getElementById("gMBody");
  document.getElementById("inlineConfirmBox")?.remove();
  const box = document.createElement("div");
  box.id = "inlineConfirmBox";
  box.style.cssText = "background:#1e1b1e;border:2px solid #ef4444;border-radius:12px;padding:16px 20px;margin-bottom:10px;color:#f8fafc;direction:rtl;box-shadow:0 10px 25px rgba(0,0,0,0.5);";
  box.innerHTML = '<div style="font-weight:700;color:#f87171;font-size:1rem;margin-bottom:6px;">' + item[0] + '</div>' +
    '<div style="font-size:0.86rem;color:#e2e8f0;margin-bottom:14px;line-height:1.5;">' + item[1] + '</div>' +
    '<div style="display:flex;gap:10px;justify-content:flex-end;">' +
      '<button type="button" id="btnCancelInline" style="padding:7px 16px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#e2e8f0;cursor:pointer;">ביטול</button>' +
      '<button type="button" id="btnConfirmInline" style="padding:7px 18px;border-radius:8px;border:none;background:#dc2626;color:#fff;font-weight:700;cursor:pointer;">אישור וניתוק</button>' +
    '</div>';
  wrap.prepend(box);
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  box.querySelector("#btnCancelInline").onclick = () => box.remove();
  box.querySelector("#btnConfirmInline").onclick = () => {
    box.remove();
    if (type === "drive") ["lifeos_nblm_key_ok","lifeos_sa_email","lifeos_json_generated","lifeos_drive_wf_step","lifeos_nblm_creds","lifeos_gdoc_url","lifeos_active_runner"].forEach(k => localStorage.removeItem(k));
    if (type === "nb") ["lifeos_nb_wf_step","lifeos_active_runner"].forEach(k => localStorage.removeItem(k));
    if (type === "brand") {
      localStorage.removeItem("lifeos_brand_wf_step"); localStorage.removeItem("lifeos_active_runner");
      fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: "save_brand_config", appIcon: "🧠", appName: "AI Life OS", primaryColor: "#2563eb" }) }).then(() => window.openSystemRunners());
      return;
    }
    window.openSystemRunners();
  };
};

window._copyLiveDocUrl = function(e) {
  if (e) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
  const btn = document.getElementById("btnCopyDocUrl2");
  const dHost = ["docs","google","com"].join(".");
  const fallbackId = "1bmX3noCk2IWFx8aarhu5DNaxDz0D9ECgcZyQ6rPYEEU";
  const savedUrl = window._cachedLiveDocUrl || localStorage.getItem("lifeos_gdoc_url") || "";
  const match = savedUrl.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  const docId = (match && match[1]) ? match[1] : fallbackId;
  const url = "https://" + dHost + "/document/d/" + docId + "/edit";

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).catch(()=>{});
  }
  const ta = document.createElement("textarea");
  ta.value = url;
  ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;";
  (btn ? btn.parentElement : document.body).appendChild(ta);
  ta.focus(); ta.select();
  document.execCommand("copy");
  ta.remove();

  if (btn) {
    btn.textContent = "✅ הקישור הועתק!";
    btn.style.borderColor = "#10b981";
    btn.style.color = "#34d399";
    setTimeout(() => {
      btn.textContent = "📋 העתק קישור מקור";
      btn.style.borderColor = "#334155";
      btn.style.color = "#93c5fd";
    }, 2500);
  }
};
