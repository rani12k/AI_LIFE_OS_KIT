window._lifeosCopy = async function(v, h) {
  v = String(v || "").trim(); if (!v) return false;
  try { const ta = document.createElement("textarea"); ta.value = v; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;width:2px;height:2px;opacity:0.01;z-index:2147483647;"; (h || document.body).appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, v.length); const ok = document.execCommand("copy"); ta.remove(); if (ok) return true; } catch (_) {}
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(v); return true; } } catch (_) {}
  return false;
};
window.gCopyText = window._lifeosCopy;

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

window.executeGovernedPatch = async function(c, btn, out) {
  c = String(c || "").trim(); if (!c) { if (out) out.textContent = "⚠️ אין קוד להרצה."; return; }
  const orig = btn ? btn.textContent : "Apply Patch / Run Diagnostic ⚡"; let s = 0;
  if (btn) { btn.disabled = true; btn.textContent = "⏳ מריץ... (0s)"; }
  if (out) { out.textContent = "⏳ מריץ פאץ׳ אטומי ומאמת חוזים..."; window._renderLoopAlertBanner(out, ""); }
  const tm = setInterval(() => { s++; if (btn) btn.textContent = "⏳ מריץ... (" + s + "s)"; }, 1000);
  try {
    const r = await (await fetch("/api/apply-patch", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ script: c }) })).json();
    const msg = r.ok ? ("OK! Backup: " + (r.backup || "ATOMIC") + "\n\n" + (r.stdout || "")) : ("ERROR:\n" + (r.error || "Failed") + (r.stdout ? "\n\n" + r.stdout : ""));
    if (out) { out.textContent = msg; window._renderLoopAlertBanner(out, msg); }
  } catch (e) { if (out) out.textContent = "ERROR: " + e.message; }
  finally { clearInterval(tm); if (btn) { btn.disabled = false; btn.textContent = orig; } }
};

window._openCapabilitiesModal = async function(btn) {
  if (btn) btn.textContent = "⏳ טוען...";
  try {
    const r = await (await fetch("/api/capabilities")).json(); if (!r.ok) throw new Error("API");
    document.getElementById("gSide")?.classList.remove("open");
    const tit = document.getElementById("gMTit"), body = document.getElementById("gMBody"), mod = document.getElementById("gMod");
    tit.textContent = "🧩 קטלוג יכולות המערכת (" + r.catalog.totalCapabilities + ")";
    const box = document.createElement("div"); box.style.cssText = "direction:rtl;display:flex;flex-direction:column;gap:8px;";
    Object.keys(r.catalog.categories || {}).forEach(k => {
      const h = document.createElement("div"); h.textContent = "📌 " + k; h.style.cssText = "color:#34d399;font-weight:700;margin-top:8px;"; box.appendChild(h);
      (r.catalog.categories[k] || []).forEach(it => {
        const d = document.createElement("div"); d.style.cssText = "font-size:0.86rem;color:#e2e8f0;padding:8px 12px;background:#1e293b;border-radius:8px;";
        d.textContent = "• [" + it.id + "] " + it.title; box.appendChild(d);
      });
    });
    body.replaceChildren(box); mod.style.display = "flex"; mod.classList.add("open");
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

window._lifeosCopy = async function(v, h) {
  v = String(v || "").trim(); if (!v) return false;
  try { const ta = document.createElement("textarea"); ta.value = v; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;width:2px;height:2px;opacity:0.01;z-index:2147483647;"; (h || document.body).appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, v.length); const ok = document.execCommand("copy"); ta.remove(); if (ok) return true; } catch (_) {}
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(v); return true; } } catch (_) {}
  return false;
};
window.gCopyText = window._lifeosCopy;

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

window.executeGovernedPatch = async function(c, btn, out) {
  c = String(c || "").trim(); if (!c) { if (out) out.textContent = "⚠️ אין קוד להרצה."; return; }
  const orig = btn ? btn.textContent : "Apply Patch / Run Diagnostic ⚡"; let s = 0;
  if (btn) { btn.disabled = true; btn.textContent = "⏳ מריץ... (0s)"; }
  if (out) { out.textContent = "⏳ מריץ פאץ׳ אטומי ומאמת חוזים..."; window._renderLoopAlertBanner(out, ""); }
  const tm = setInterval(() => { s++; if (btn) btn.textContent = "⏳ מריץ... (" + s + "s)"; }, 1000);
  try {
    const r = await (await fetch("/api/apply-patch", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ script: c }) })).json();
    const msg = r.ok ? ("OK! Backup: " + (r.backup || "ATOMIC") + "\n\n" + (r.stdout || "")) : ("ERROR:\n" + (r.error || "Failed") + (r.stdout ? "\n\n" + r.stdout : ""));
    if (out) { out.textContent = msg; window._renderLoopAlertBanner(out, msg); }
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
    mk("📦 קוד + תוצאות", "#0f172a", "#38bdf8", async b => { if (await window._lifeosCopy("=== CODE ===\n" + txt.value + "\n\n=== OUT ===\n" + out.textContent, card)) { b.textContent = "✅ הועתק!"; setTimeout(() => b.textContent = "📦 קוד + תוצאות", 1500); } }),
    mk("📸 צילום מסך", "#3b0764", "#a855f7", async b => { const o = b.textContent; b.textContent = "⏳ בחר טאב..."; try { const s = await navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: "browser" }, preferCurrentTab: true }); const v = document.createElement("video"); v.srcObject = s; await v.play(); const cv = document.createElement("canvas"); cv.width = v.videoWidth; cv.height = v.videoHeight; cv.getContext("2d").drawImage(v, 0, 0); s.getTracks().forEach(t => t.stop()); const bl = await new Promise(r => cv.toBlob(r, "image/png")); try { await navigator.clipboard.write([new ClipboardItem({ "image/png": bl })]); b.textContent = "✅ הועתק!"; } catch (_) { const a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "runner.png"; a.click(); b.textContent = "✅ נשמר!"; } } catch (_) { b.textContent = "❌ בוטל"; } setTimeout(() => b.textContent = o, 2000); })
  );
  const runB = document.createElement("button"); runB.type = "button"; runB.textContent = "Apply Patch / Run Diagnostic ⚡";
  runB.style.cssText = "width:100%;background:#10b981;border:none;color:#022c22;font-weight:800;font-size:0.98rem;padding:11px;border-radius:10px;cursor:pointer;";
  runB.onclick = () => window.executeGovernedPatch(txt.value, runB, out);
  const sc = document.createElement("div"); sc.id = "prUnifiedSubChat"; sc.style.cssText = "background:#0b1120;border:1px solid #1e293b;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;direction:rtl;";
  sc.innerHTML = "<div style='display:flex;justify-content:space-between;'><strong>🤖 תת-שיחת Runner (ניתוח ותיקון שגיאות)</strong><span style='color:#34d399;font-size:0.8rem;'>● מחובר למוח</span></div><div id='prSubLog' style='font-size:0.82rem;color:#94a3b8;max-height:110px;overflow-y:auto;'>מוכן לניתוח סקריפטים.</div><div style='display:flex;gap:8px;'><input id='prSubInp' placeholder='שאל על שגיאה או בקש תיקון...' style='flex:1;background:#020617;border:1px solid #334155;color:#f8fafc;border-radius:8px;padding:7px 10px;'/><button id='prSubSend' type='button' style='background:#3b82f6;border:none;color:#fff;border-radius:8px;padding:7px 14px;font-weight:700;cursor:pointer;'>שלח</button></div>";
  sc.querySelector("#prSubSend").onclick = async () => {
    const inp = sc.querySelector("#prSubInp"), log = sc.querySelector("#prSubLog"), q = inp.value.trim(); if (!q) return;
    inp.value = ""; log.textContent = "⏳ מנתח...";
    try { const r = await (await fetch("/api/dev-task", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: q + "\nCode:\n" + txt.value + "\nOut:\n" + out.textContent }) })).json(); log.textContent = r.summary || r.error || "הושלם."; } catch (e) { log.textContent = "שגיאה: " + e.message; }
  };
  card.append(bar, txt, runB, out, sc);
  if (body && mod) { body.replaceChildren(card); mod.style.display = "flex"; mod.classList.add("open"); }
  txt.focus();
};
