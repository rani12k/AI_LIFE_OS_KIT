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
/* AUTO_HIDE_RUNNER_SUBCHAT */
setInterval(function(){
  var outEl = document.getElementById("prOut") || document.querySelector("#gMod pre");
  var box = Array.from(document.querySelectorAll("#gMod div")).find(function(d){ return (d.textContent||"").indexOf("תת-שיחת Runner") !== -1 && d.querySelector("input,textarea"); });
  if (!box) return;
  var txt = outEl ? (outEl.textContent || "") : "";
  box.style.display = /ERROR:|GATE:|SyntaxError|ReferenceError|TypeError|ASSERT_FAIL/i.test(txt) ? "" : "none";
}, 400);
})();

/* DEDUP_PR_ACTION_BAR */
(function(){
  setInterval(function(){
    var bars = Array.from(document.querySelectorAll("#gMod button")).filter(function(b){ return (b.textContent||"").indexOf("רענן ממשק") !== -1; });
    if (bars.length > 1) {
      bars.slice(1).forEach(function(dup){ var row = dup.parentElement; if (row) row.remove(); });
    }
  }, 350);
})();

/* LIVE_RUNNER_TIMER_V2 */
(function(){
  var t0 = 0, iv = null;
  document.addEventListener("click", function(e){
    var b = e.target && e.target.closest("button");
    if (b && /Apply Patch|Run Diagnostic/i.test(b.textContent || "")) {
      t0 = Date.now();
      var bar = document.getElementById("prLiveTimer");
      if (!bar) { bar = document.createElement("div"); bar.id = "prLiveTimer"; bar.style.cssText = "margin:8px 0;padding:8px 12px;border-radius:10px;background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;font-size:15px;font-weight:800;text-align:center;"; b.parentNode.insertBefore(bar, b.nextSibling); }
      if (iv) clearInterval(iv);
      iv = setInterval(function(){
        var out = document.getElementById("prOut") || document.querySelector("#gMod pre");
        var sec = ((Date.now() - t0) / 1000).toFixed(1);
        if (out && /OK! Backup:|EXECUTED OK|ERROR:|GATE:|ASSERT_FAIL|\[GUARD\]/i.test(out.textContent || "") && (Date.now() - t0) > 800) {
          clearInterval(iv); bar.style.borderColor = "#10b981"; bar.style.color = "#34d399"; bar.textContent = "⏱️ זמן ריצה סופי: " + sec + "s";
        } else { bar.textContent = "⏳ מריץ ומאמת... " + sec + "s"; }
      }, 200);
    }
  }, true);
})();
