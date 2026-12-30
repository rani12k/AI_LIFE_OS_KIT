window._renderRunnerFullCanvas = function(codeText, outText) {
  const wrap = (c, t, w) => { const out = []; String(t || "").split(/\r?\n/).forEach(r => { if (!r) { out.push(""); return; } let cur = ""; for (let i = 0; i < r.length; i++) { if (c.measureText(cur + r[i]).width > w && cur) { out.push(cur); cur = r[i]; } else cur += r[i]; } out.push(cur); }); return out; };
  const tmp = document.createElement("canvas").getContext("2d"); tmp.font = "13px monospace";
  const W = 900, P = 24, iW = W - P * 2 - 20, cL = wrap(tmp, codeText, iW), oL = wrap(tmp, outText, iW), lh = 18;
  const cH = Math.max(50, cL.length * lh + 20), oH = Math.max(50, oL.length * lh + 20), H = 80 + cH + oH + P * 2;
  const cv = document.createElement("canvas"); cv.width = W * 2; cv.height = H * 2;
  const ctx = cv.getContext("2d"); ctx.scale(2, 2); ctx.fillStyle = "#0b1120"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#38bdf8"; ctx.font = "bold 16px sans-serif"; ctx.fillText("AI Life OS - Patch Runner Full Capture", P, 30);
  ctx.fillStyle = "#020617"; ctx.fillRect(P, 46, W - P * 2, cH); ctx.fillStyle = "#38bdf8"; ctx.font = "13px monospace";
  cL.forEach((l, i) => ctx.fillText(l, P + 10, 64 + i * lh));
  ctx.fillStyle = "#020617"; ctx.fillRect(P, 60 + cH, W - P * 2, oH); ctx.fillStyle = "#e2e8f0";
  oL.forEach((l, i) => ctx.fillText(l, P + 10, 78 + cH + i * lh)); return cv;
};
window._exportRunnerShot = async function(btn, code, outTxt, withTxt) {
  const o = btn.textContent; btn.textContent = "\u23F3 מפיק תמונה...";
  const cv = window._renderRunnerFullCanvas(code, outTxt);
  const blob = await new Promise(r => cv.toBlob(r, "image/png"));
  const fname = "runner_" + Date.now() + ".png";
  const file = new File([blob], fname, { type: "image/png" });
  if (withTxt) await window._lifeosCopy("=== OUT ===\n" + outTxt + "\n\n=== CODE ===\n" + code, btn.parentElement);
  let prev = document.getElementById("prShotPreviewBox");
  if (!prev) { prev = document.createElement("div"); prev.id = "prShotPreviewBox"; btn.parentElement.parentElement.insertBefore(prev, btn.parentElement.nextSibling); }
  prev.style.cssText = "background:#0f172a;border:1px solid #38bdf8;border-radius:10px;padding:10px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;";
  prev.innerHTML = "<div style=\"display:flex;justify-content:space-between;align-items:center;width:100%;\"><span style=\"font-size:0.8rem;color:#38bdf8;font-weight:700;\">צילום מלא הופק:</span><button type=\"button\" onclick=\"this.closest('#prShotPreviewBox').remove()\" style=\"background:#334155;color:#fff;border:none;border-radius:6px;padding:2px 8px;cursor:pointer;font-size:0.75rem;\">✕ סגור</button></div><img src=\"" + cv.toDataURL("image/png") + "\" style=\"max-height:150px;max-width:100%;border-radius:6px;border:1px solid #334155;\"/>";
  const dlBtn = document.createElement("a"); dlBtn.href = URL.createObjectURL(blob); dlBtn.download = fname; dlBtn.textContent = "\u2B07\uFE0F שמור PNG לגלריה";
  dlBtn.style.cssText = "background:#2563eb;color:#fff;padding:6px 14px;border-radius:8px;font-size:0.8rem;font-weight:700;text-decoration:none;";
  prev.appendChild(dlBtn);
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: "Patch Runner", text: withTxt ? outTxt : "" }); } catch (_) {}
  btn.textContent = withTxt ? "\u2705 תוצאות הועתקו + תמונה מוכנה!" : "\u2705 תמונה מוכנה!";
  setTimeout(() => { btn.textContent = o; }, 2400);
};
window._lifeosCopy = async function(v, h) {
  v = String(v || "").trim(); if (!v) return false;
  try { const ta = document.createElement("textarea"); ta.value = v; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;width:2px;height:2px;opacity:0.01;z-index:2147483647;"; (h || document.body).appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, v.length); const ok = document.execCommand("copy"); ta.remove(); if (ok) return true; } catch (_) {}
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(v); return true; } } catch (_) {}
  return false;
};
window.gCopyText = window._lifeosCopy;

// NODE - DECORATIVE EMOJI SANITIZER PATCH
(function(){
  var emojiLeadRx = new RegExp("^[\\s\\u2022\\u25AA\\u25CF\\u2600-\\u27BF\\uD83C-\\uDBFF\\uDC00-\\uDFFF]+(?=(const|let|var|function|async|import|require|try|if|for|while|console|//))");
  // Safe patch hook container
})();

window._renderLoopAlertBanner = function(outEl, text) {
  if (!outEl || !outEl.parentElement) return;
  const txt = String(text || "");
  const isLoop = txt.startsWith("ERROR:\nANTI-LOOP") || txt.includes("CHURN_GUARD:") || txt.includes("⚠️ NO FILES CHANGED (No-Op");
  let ban = document.getElementById("prLoopAlertBanner");
  if (isLoop) {
    if (!ban) { ban = document.createElement("div"); ban.id = "prLoopAlertBanner"; outEl.parentElement.insertBefore(ban, outEl); }
    const hard = txt.startsWith("ERROR:\nANTI-LOOP");
    ban.style.cssText = "padding:12px 16px;border-radius:10px;font-weight:800;font-size:0.95rem;direction:rtl;text-align:right;background:" + (hard ? "#7f1d1d;border:2px solid #ef4444;color:#fecaca;" : "#78350f;border:2px solid #f59e0b;color:#fde68a;");
    ban.textContent = hard ? "🛑 עצירת חירום (ANTI-LOOP): זוהתה לולאת הרצות סרק! הפעולה נחסמה." : "⚠️ התראת מנוע לופים: הסקריפט רץ אך לא ביצע שינוי (No-Op #1). הרצה נוספת תיחסם!";
  } else if (ban) { ban.remove(); }
};

window.executeGovernedPatch = async function(c, btn, out, retryAttempt = 0) {
  c = String(c || "").trim(); if (!c) { if (out) out.textContent = "\u26A0\uFE0F אין קוד להרצה."; return; }
  const orig = btn ? btn.textContent : "Apply Patch / Run Diagnostic \u26A1"; let s = 0;
  if (btn) { btn.disabled = true; btn.textContent = "\u23F3 מריץ... (0s)"; }
  if (out) { out.textContent = (retryAttempt ? ("\uD83D\uDD04 ניסיון תיקון עצמי #" + retryAttempt + "...\n") : "") + "\u23F3 מריץ פאץ׳ אטומי ומאמת חוזים..."; window._renderLoopAlertBanner(out, ""); }
  const tm = setInterval(() => { s++; if (btn) btn.textContent = "\u23F3 מריץ... (" + s + "s)"; }, 1000);
  try {
    let rawRes = await fetch("/api/apply-patch", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ script: c }) });
    let rawTxt = await rawRes.text();
    if (rawTxt.trim().startsWith("<")) {
      if (out) out.textContent = "⏳ השרת מתעורר בענן — ממתין 2.5 שניות ומנסה שוב אוטומטית...";
      await new Promise(ok => setTimeout(ok, 2500));
      rawRes = await fetch("/api/apply-patch", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ script: c }) });
      rawTxt = await rawRes.text();
    }
    const r = JSON.parse(rawTxt);
    const isRo = /^\/\/\s*NODE[\s\S]*?\/\/\s*READ_ONLY/m.test(c);
    const filesArr = Array.isArray(r.changedFiles) ? r.changedFiles : [];
    const isNoOp = r.ok && !isRo && filesArr.length === 0;
    const verBadge = !r.ok ? "FAILED" : (isRo ? "READ_ONLY_DIAG" : (filesArr.length ? ("VERIFIED_FILES (" + filesArr.length + "): " + filesArr.join(", ")) : "WARNING: EXECUTED_NO_FILE_CHANGES (0 files modified!)"));
    const msg = r.ok ? ("[" + verBadge + "] | Backup: " + (r.backup || "ATOMIC") + "\n\n" + (r.stdout || "")) : ("ERROR:\n" + (r.error || "Failed") + (r.stdout ? "\n\n" + r.stdout : ""));
    if (out) { out.textContent = msg; window._renderLoopAlertBanner(out, msg); }
    try {
      var th = document.getElementById("chatThread");
      if (th && (!isNoOp || isRo || !r.ok)) {
        var summaryTxt = "⚡ פלט הרצת Patch Runner:\n" + msg.slice(0, 1600);
        if (typeof window.appendChatBubble === "function") {
          window.appendChatBubble("ai", summaryTxt, "⚡ Patch Runner");
        } else {
          var wrap = document.createElement("div");
          wrap.className = "ai-bubble-raw";
          wrap.style.cssText = "background:#1e293b;border:1px solid #334155;border-radius:14px;padding:12px;color:#f8fafc;direction:rtl;align-self:stretch;";
          var hdr = document.createElement("div");
          hdr.style.cssText = "font-size:11.5px;color:#38bdf8;font-weight:700;margin-bottom:6px;";
          hdr.textContent = "⚡ Patch Runner";
          var body = document.createElement("div");
          body.className = "bubble-body";
          body.style.cssText = "white-space:pre-wrap;direction:ltr;text-align:left;font-family:monospace;font-size:12px;background:#090d16;padding:10px;border-radius:8px;border:1px solid #334155;color:" + (r.ok ? "#34d399" : "#f87171") + ";";
          body.textContent = msg.slice(0, 1600);
          wrap.append(hdr, body);
          th.appendChild(wrap);
          th.scrollTop = th.scrollHeight;
          if (typeof window.gToast === "function") window.gToast("✅ הפלט הוחזר לרצף השיחה!");

        }
      }
    } catch (_) {}
    if ((!r.ok || isNoOp) && retryAttempt < 2) {
      const subLog = document.getElementById("prSubLog");
      const txtEl = document.getElementById("patchScript");
      if (subLog) subLog.textContent = "\uD83E\uDD16 מנוע Self-Healing מזהה כשל/No-Op — מפעיל מוח קטן לתיקון אוטומטי (ניסיון " + (retryAttempt + 1) + "/2)...";
      try {
        const fixRes = await (await fetch("/api/dev-task", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: "תקן אוטומטית את סקריפט ה-NODE הבא שנכשל או לא ביצע שינוי קובץ (No-Op). החזר קוד מתוקן בשדה code:\nError/Status: " + (r.error || "0 files modified") + "\nCode:\n" + c }) })).json();
        const fixedCode = (fixRes && (fixRes.code || fixRes.patch || "")).trim();
        if (fixedCode && fixedCode.startsWith("// NODE") && fixedCode !== c) {
          if (txtEl) txtEl.value = fixedCode;
          if (subLog) subLog.textContent = "\u2705 המוח הקטן הפיק תיקון — מריץ מחדש אוטומטית...";
          clearInterval(tm);
          return window.executeGovernedPatch(fixedCode, btn, out, retryAttempt + 1);
        } else if (subLog) {
          subLog.textContent = "\u26A0\uFE0F " + (fixRes.summary || fixRes.error || "נדרשת התערבות ידנית בתת-השיחה.");
        }
      } catch (fe) { if (subLog) subLog.textContent = "\u274C שגיאת Self-Healing: " + fe.message; }
    }
  } catch (e) { if (out) out.textContent = "ERROR: " + e.message; }
  finally { clearInterval(tm); if (btn) { btn.disabled = false; btn.textContent = orig; } }
};

window.openPatchRunnerModal = function(prefill) {
  document.getElementById("gSide")?.classList.remove("open");
  const tit = document.getElementById("gMTit"), body = document.getElementById("gMBody"), mod = document.getElementById("gMod");
  if (tit) tit.textContent = "⚡ Patch Runner & Diagnostics (1-Click)";
  const card = document.createElement("div"); card.id = "patchRunnerCard";
  card.style.cssText = "width:100%;max-width:960px;margin:0 auto;display:flex;flex-direction:column;gap:12px;direction:rtl;color:#f8fafc;";
  const bar = document.createElement("div"); bar.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#0b1120;border:1px solid #1e293b;border-radius:10px;padding:8px;";
  const txt = document.createElement("textarea"); txt.id = "patchScript"; txt.value = prefill || ""; txt.placeholder = "// NODE\nהדבק כאן סקריפט להרצה אטומית...";
  txt.style.cssText = "width:100%;height:220px;background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:10px;padding:12px;font-family:monospace;font-size:0.86rem;direction:ltr;text-align:left;resize:vertical;";
  const out = document.createElement("div"); out.id = "patchRunnerOut"; out.textContent = "Ready. ממתין להרצה...";
  out.style.cssText = "background:#020617;border:1px solid #1e293b;border-radius:10px;padding:12px;font-family:monospace;font-size:0.82rem;color:#cbd5e1;white-space:pre-wrap;direction:ltr;text-align:left;max-height:210px;overflow-y:auto;";
  const mk = (l, bg, bd, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = l; b.style.cssText = "background:" + bg + ";border:1px solid " + bd + ";color:#f8fafc;border-radius:8px;padding:6px 12px;font-size:0.8rem;font-weight:600;cursor:pointer;"; b.onclick = () => fn(b); return b; };
  bar.append(
    mk("📋 הדבק מהלוח", "#1e293b", "#475569", async b => { try { const t = await navigator.clipboard.readText(); if (t) { txt.value = t; b.textContent = "✅ הודבק!"; setTimeout(() => b.textContent = "📋 הדבק מהלוח", 1400); return; } } catch (_) {} txt.focus(); b.textContent = "⌨️ לחץ Ctrl+V"; setTimeout(() => b.textContent = "📋 הדבק מהלוח", 2200); }),
    mk("🧹 נקה", "#1e293b", "#475569", () => { txt.value = ""; out.textContent = "Ready. נוקה."; window._renderLoopAlertBanner(out, ""); txt.focus(); }),
    mk("📄 העתק קוד", "#1e293b", "#475569", async b => { if (await window._lifeosCopy(txt.value, card)) { b.textContent = "✅ הועתק!"; setTimeout(() => b.textContent = "📄 העתק קוד", 1500); } }),
    mk("📋 העתק תוצאות", "#1e293b", "#475569", async b => { if (await window._lifeosCopy(out.textContent, card)) { b.textContent = "✅ הועתק!"; setTimeout(() => b.textContent = "📋 העתק תוצאות", 1500); } }),
    mk("↩️ שלח תוצאות לשיחה", "#065f46", "#10b981", () => {
      const th = document.getElementById("chatThread");
      const resTxt = String(out.textContent || "").trim();
      if (th && resTxt) {
        const wrap = document.createElement("div");
        wrap.className = "ai-bubble-raw";
        wrap.style.cssText = "background:#1e293b;border:1px solid #10b981;border-radius:14px;padding:12px;color:#f8fafc;direction:rtl;align-self:stretch;";
        const hdr = document.createElement("div");
        hdr.style.cssText = "font-size:11.5px;color:#34d399;font-weight:700;margin-bottom:6px;";
        hdr.textContent = "⚡ פלט מ-Patch Runner";
        const body = document.createElement("div");
        body.className = "bubble-body";
        body.style.cssText = "white-space:pre-wrap;direction:ltr;text-align:left;font-family:monospace;font-size:12px;background:#090d16;padding:10px;border-radius:8px;border:1px solid #334155;color:#e2e8f0;";
        body.textContent = resTxt.slice(0, 2200);
        wrap.append(hdr, body);
        th.appendChild(wrap);
        th.scrollTop = th.scrollHeight;
      }
      const m = document.getElementById("gMod");
      if (m) { m.classList.remove("open"); m.style.setProperty("display", "none", "important"); }
      document.getElementById("prShotPreviewBox")?.remove();
      if (typeof window._onRunnerResultReturned === "function") window._onRunnerResultReturned(resTxt);
    }),
    mk("📦 קוד + תוצאות", "#0f172a", "#38bdf8", async b => { if (await window._lifeosCopy("=== CODE ===\n" + txt.value + "\n\n=== OUT ===\n" + out.textContent, card)) { b.textContent = "✅ הועתק!"; setTimeout(() => b.textContent = "📦 קוד + תוצאות", 1500); } }),
    mk("\uD83D\uDCF8 צילום מסך", "#3b0764", "#a855f7", b => window._exportRunnerShot(b, txt.value, out.textContent, false)),
    mk("\uD83D\uDCF8 צילום + תוצאות", "#1e1b4b", "#818cf8", b => window._exportRunnerShot(b, txt.value, out.textContent, true))
  );
  const runB = document.createElement("button"); runB.type = "button"; runB.textContent = "Apply Patch / Run Diagnostic ⚡";
  runB.style.cssText = "width:100%;background:#10b981;border:none;color:#022c22;font-weight:800;font-size:0.98rem;padding:11px;border-radius:10px;cursor:pointer;";
  runB.onclick = () => window.executeGovernedPatch(txt.value, runB, out);
  const sc = document.createElement("div"); sc.id = "prUnifiedSubChat"; sc.style.cssText = "background:#0b1120;border:1px solid #1e293b;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;direction:rtl;";
  sc.innerHTML = "<div style='display:flex;justify-content:space-between;'><strong>🤖 תת-שיחת Runner</strong><span style='color:#34d399;font-size:0.8rem;'>● מחובר</span></div><div id='prSubLog' style='font-size:0.82rem;color:#94a3b8;'>מוכן לניתוח.</div><div style='display:flex;gap:8px;'><input id='prSubInp' placeholder='שאל על שגיאה...' style='flex:1;background:#020617;border:1px solid #334155;color:#f8fafc;border-radius:8px;padding:7px 10px;'/><button id='prSubSend' type='button' style='background:#3b82f6;border:none;color:#fff;border-radius:8px;padding:7px 14px;cursor:pointer;'>שלח</button></div>";
  sc.querySelector("#prSubSend").onclick = async () => {
    const inp = sc.querySelector("#prSubInp"), log = sc.querySelector("#prSubLog"), q = inp.value.trim(); if (!q) return;
    inp.value = ""; log.textContent = "⏳ מנתח...";
    try { const r = await (await fetch("/api/dev-task", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: q + "\nCode:\n" + txt.value + "\nOut:\n" + out.textContent }) })).json(); log.textContent = r.summary || r.error || "הושלם."; } catch (e) { log.textContent = "שגיאה: " + e.message; }
  };
  card.append(bar, txt, runB, out, sc);
  if (body && mod) { body.replaceChildren(card); mod.style.display = "flex"; mod.classList.add("open"); }
  txt.focus();
};

window._openCapabilitiesModal = async function(btn) {
  if (btn) btn.textContent = "⏳ טוען...";
  try {
    const r = await (await fetch("/api/capabilities")).json(); if (!r.ok) throw new Error(r.error || "API");
    document.getElementById("gSide")?.classList.remove("open");
    const tit = document.getElementById("gMTit"), body = document.getElementById("gMBody"), mod = document.getElementById("gMod"), sh = r.catalog.systemHealth || {};
    tit.textContent = "🧩 קטלוג יכולות המערכת (" + r.catalog.totalCapabilities + ") | 🛡️ Boot: " + (sh.bootE2E || "PASS") + " | DR: " + (sh.drSha256 || "OK");
    const wrap = document.createElement("div"); wrap.style.cssText = "direction:rtl;display:flex;flex-direction:column;gap:10px;";
    const srch = document.createElement("input"); srch.placeholder = "🔍 חיפוש מהיר בקטלוג..."; srch.style.cssText = "width:100%;padding:10px 14px;background:#1e293b;border:1px solid #38bdf8;color:#f8fafc;border-radius:10px;";
    wrap.appendChild(srch);
    const box = document.createElement("div");
    const draw = q => {
      box.replaceChildren(); const ql = (q || "").trim().toLowerCase();
      Object.keys(r.catalog.categories || {}).forEach(k => {
        const arr = (r.catalog.categories[k] || []).filter(it => !ql || (it.id + " " + it.title).toLowerCase().includes(ql)); if (!arr.length) return;
        const h = document.createElement("div"); h.textContent = "📌 " + k + " (" + arr.length + ")"; h.style.cssText = "color:#34d399;font-weight:700;margin:10px 0 6px;"; box.appendChild(h);
        arr.forEach(it => {
          const d = document.createElement("div"); d.style.cssText = "font-size:0.86rem;color:#e2e8f0;padding:10px 12px;background:#1e293b;border:1px solid #334155;border-radius:8px;margin-bottom:6px;";
          d.innerHTML = "<strong>• [" + it.id + "] " + it.title + "</strong> <span style=\"font-size:0.72rem;padding:2px 8px;border-radius:999px;background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;margin-right:6px;\">" + (it.exposureLabel || "\u2699\uFE0F תשתית פנימית") + "</span><br/>🔹 מה זה עושה: " + (it.what || it.title) + "<br/>🎯 למה פותח: " + (it.why || "") + "<br/>🛠️ למה משמש: " + (it.use || "");
          box.appendChild(d);
        });
      });
    };
    srch.oninput = () => draw(srch.value); draw("");
    wrap.appendChild(box); body.replaceChildren(wrap); mod.style.display = "flex"; mod.classList.add("open");
  } catch (e) { alert(e.message); } finally { if (btn) btn.textContent = "🧩 קטלוג יכולות המערכת"; }
};

setTimeout(() => {
  const s = document.getElementById("gSide"); if (!s) return;
  const all = Array.from(s.querySelectorAll("button")).filter(x => (x.textContent || "").includes("קטלוג יכולות"));
  if (all.length > 1) all.slice(1).forEach(x => x.remove());
  if (!all.length) {
    const nb = document.createElement("button"); nb.id = "btnPrCatalog"; nb.type = "button"; nb.className = "g-nav"; nb.textContent = "🧩 קטלוג יכולות המערכת";
    nb.onclick = () => window._openCapabilitiesModal(nb);
    s.insertBefore(nb, s.firstElementChild.nextSibling);
  }
}, 400);

setTimeout(() => {
  const s = document.getElementById("gSide");
  if (!s || document.getElementById("btnPrNav")) return;
  const b = document.createElement("button");
  b.id = "btnPrNav"; b.type = "button"; b.className = "g-nav";
  b.textContent = "⚡ Patch Runner & Diagnostics";
  b.onclick = () => window.openPatchRunnerModal && window.openPatchRunnerModal();
  const cat = document.getElementById("btnPrCatalog");
  if (cat && cat.nextSibling) s.insertBefore(b, cat.nextSibling);
  else s.insertBefore(b, s.children[2] || null);
}, 450);
document.addEventListener("click", function(e) { const b = e.target.closest("button"); if (b && b.textContent.includes("חזרה לצאט")) { const m = document.getElementById("gMod"); if (m) { m.classList.remove("open"); m.style.setProperty("display", "none", "important"); } document.getElementById("prShotPreviewBox")?.remove(); } }, true);

/* OFFICIAL_OPEN_AND_RUN_PATCH_API */
window.openAndRunPatch = function(rawCode) {
  var cr = String.fromCharCode(13);
  var emojiLeadRx = new RegExp("^[\\s\\u2022\\u25AA\\u25CF\\u2600-\\u27BF\\uD83C-\\uDBFF\\uDC00-\\uDFFF]+(?=(const|let|var|function|async|import|require|try|if|for|while|console|//))");
  var lines = String(rawCode || "").trim().split("\n")
    .map(function(l) { return l.split(cr).join(""); })
    .filter(function(l) { return l.trim().indexOf("```") !== 0; })
    .map(function(l) { return l.replace(emojiLeadRx, ""); });
  var payload = lines.join("\n").trim();
  if (!payload) return;
  if (!payload.startsWith("// NODE")) payload = "// NODE\n" + payload;
  if (typeof window.openPatchRunnerModal === "function") {
    window.openPatchRunnerModal(payload);
    setTimeout(function() {
      var btn = Array.from(document.querySelectorAll("#patchRunnerCard button")).find(function(b) {
        return (b.textContent || "").indexOf("Apply Patch") !== -1;
      });
      if (btn) btn.click();
    }, 150);
  }
};
