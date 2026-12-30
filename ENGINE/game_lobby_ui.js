(function() {
  if (window._lifeosGameLobbyLoaded) return;
  window._lifeosGameLobbyLoaded = true;
  window._glState = { view: "game", idx: 0, data: null };

  window._switchLifeOsView = function(mode) {
    window._glState.view = mode;
    var lb = document.getElementById("lifeosGameLobby");
    var st = document.getElementById("gStage");
    var inp = document.getElementById("taskInput");
    var ft = inp && inp.closest("div");
    if (lb) lb.style.display = (mode === "game") ? "block" : "none";
    if (st) st.style.display = (mode === "chat") ? "" : "none";
    if (ft && ft.id !== "gStage") ft.style.display = (mode === "chat") ? "" : "none";
    var nav = document.getElementById("sys-225-manual-nav");
    if (nav) nav.querySelectorAll(".sys225-btn").forEach(function(b) {
      b.classList.toggle("active", b.id === ("nav-" + mode));
    });
  };

  window._hookGameNav = function() {
    var nav = document.getElementById("sys-225-manual-nav");
    if (!nav || document.getElementById("nav-game")) return;
    var gb = document.createElement("button");
    gb.type = "button"; gb.id = "nav-game"; gb.className = "sys225-btn active";
    gb.textContent = "🎮 המשחק";
    gb.onclick = function() {
      var m = document.getElementById("gMod");
      if (m) { m.classList.remove("open"); m.style.setProperty("display", "none", "important"); }
      window._switchLifeOsView("game");
      window._loadLifeOsLobby();
    };
    nav.insertBefore(gb, nav.firstChild);
    var cb = document.getElementById("nav-chat");
    if (cb) {
      cb.classList.remove("active");
      var orig = cb.onclick;
      cb.onclick = function() { window._switchLifeOsView("chat"); if (orig) orig(); };
    }
  };

  window._loadLifeOsLobby = function() {
    fetch("/api/game-state").then(function(r) { return r.json(); }).then(function(d) {
      if (d && d.ok) { window._glState.data = d; window._renderLifeOsLobby(); }
    }).catch(function() {});
  };

  window._renderLifeOsLobby = function() {
    window._hookGameNav();
    var nav = document.getElementById("sys-225-manual-nav");
    if (!nav || !nav.parentNode) return;
    var lb = document.getElementById("lifeosGameLobby");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "lifeosGameLobby";
      lb.style.cssText = "max-width:960px;width:calc(100% - 16px);margin:10px auto;padding:14px;border-radius:16px;background:linear-gradient(160deg,#090d16,#0f172a 60%,#1e1b4b);border:1px solid rgba(56,189,248,.35);color:#f8fafc;direction:rtl;overflow-y:auto;max-height:calc(100vh - 125px);";
      nav.parentNode.insertBefore(lb, nav.nextSibling);
    }
    var g = window._glState.data;
    if (!g) {
      lb.innerHTML = "<div style='text-align:center;padding:30px;color:#38bdf8;font-weight:700;'>🎮 טוען את מפת המשחק...</div>";
      window._switchLifeOsView(window._glState.view);
      return;
    }
    var sts = g.stages || [];
    var idx = window._glState.idx >= sts.length ? 0 : window._glState.idx;
    var cur = sts[idx] || null;
    var hero = "<div style='background:rgba(15,23,42,.85);border:1px solid rgba(56,189,248,.25);border-radius:14px;padding:14px;margin-bottom:12px;'><div style='display:flex;justify-content:space-between;font-size:12px;font-weight:800;'><span style='color:#38bdf8;'>🌟 " + g.season + "</span><span style='color:#fcd34d;'>🏆 דרגה " + g.level + " • " + g.xp + " XP</span></div><div style='font-size:13px;font-weight:700;margin:4px 0;'>🎯 " + g.mission + "</div><div style='height:12px;background:#1e293b;border-radius:999px;overflow:hidden;margin:6px 0;'><div style='height:100%;background:linear-gradient(90deg,#0284c7,#10b981,#fbbf24);width:" + g.completionPercent + "%;'></div></div><div style='font-size:11.5px;color:#94a3b8;'>התקדמות: <b style='color:#34d399;'>" + g.completionPercent + "%</b> (" + g.completedCount + " הושלמו • נותרו " + g.openCount + ")</div></div>";
    var card = cur ? ("<div style='background:linear-gradient(135deg,rgba(16,185,129,.14),rgba(2,132,199,.18));border:2px solid #10b981;border-radius:14px;padding:14px;margin-bottom:12px;'><div style='font-size:11.5px;font-weight:800;color:#34d399;'>🔥 שלב פעיל (" + (idx + 1) + "/" + sts.length + ") • +" + cur.xpReward + " XP</div><div style='font-size:15px;font-weight:800;margin:6px 0;'>" + cur.title + "</div><div id='glMsg' style='font-size:12px;color:#93c5fd;margin-bottom:10px;'>🧠 תכנון ➔ 🔨 בנייה ➔ 🛡️ בדיקה ➔ 🏆 ניצחון!</div><div style='display:flex;gap:8px;flex-wrap:wrap;'><button type='button' id='glPlay' style='flex:2;padding:11px;border:none;border-radius:10px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-size:14px;font-weight:800;cursor:pointer;'>🎮 שחק שלב זה עכשיו</button><button type='button' id='glAdd' style='flex:1;background:#1e293b;color:#e2e8f0;border:1px solid #475569;border-radius:10px;padding:10px;font-size:12px;font-weight:700;cursor:pointer;'>➕ שלב עתידי</button></div></div>") : ("<div style='text-align:center;padding:16px;border:2px solid #10b981;border-radius:14px;margin-bottom:12px;'><b style='color:#34d399;font-size:16px;'>🏆 ניצחת את כל שלבי העונה!</b><br><button type='button' id='glAdd' style='margin-top:8px;padding:10px 14px;border-radius:10px;background:#10b981;color:#fff;border:none;font-weight:800;'>➕ הוסף שלב עתידי</button></div>");
    var map = "<div style='font-size:12.5px;font-weight:800;color:#38bdf8;margin-bottom:6px;'>🗺️ מפת העולמות והשלבים (לחץ לבחירה):</div>" + (g.worlds || []).map(function(w) { return "<div style='background:rgba(15,23,42,.65);border:1px solid #1e293b;border-radius:10px;padding:8px 10px;margin-bottom:8px;'><div style='font-size:12px;font-weight:800;margin-bottom:4px;'>🌍 עולם " + w.worldNumber + ": " + w.name + "</div>" + (w.stages || []).map(function(st) { var gi = sts.findIndex(function(x) { return x.id === st.id; }); return "<div class='gl-pick' data-i='" + gi + "' style='padding:7px 9px;margin-top:4px;border-radius:8px;background:" + (gi === idx ? "#172554" : "#0f172a") + ";border:1px solid " + (gi === idx ? "#38bdf8" : "#334155") + ";font-size:12px;cursor:pointer;'>" + (gi === idx ? "▶️ " : "🎯 ") + st.title + "</div>"; }).join("") + "</div>"; }).join("");
    lb.innerHTML = hero + card + map;
    lb.querySelectorAll(".gl-pick").forEach(function(r) { r.onclick = function() { window._glState.idx = parseInt(r.getAttribute("data-i") || "0", 10); window._renderLifeOsLobby(); }; });
    var ab = document.getElementById("glAdd");
    if (ab) ab.onclick = function() { var q = prompt("איזה פיצ׳ר עתידי תרצה להוסיף למשחק?"); if (!q) return; window._switchLifeOsView("chat"); var i = document.getElementById("taskInput"), b = document.getElementById("runBtn"); if (i && b) { i.value = "הוסף משימה חדשה ללוח עבור הרעיון העתידי הבא כדי שיופיע כשלב חדש במשחק: " + q; i.dispatchEvent(new Event("input", { bubbles: true })); b.click(); } };
    var pb = document.getElementById("glPlay");
    if (pb && cur) pb.onclick = function() { pb.disabled = true; pb.textContent = "⏳ מבצע שלב..."; fetch("/api/pilot/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ taskId: cur.id, forceAuto: true }) }).then(function(r) { return r.json(); }).then(function(res) { if (res && res.ok && !res.error && String(res.report || "").indexOf("נחסם") === -1) { window._loadLifeOsLobby(); } else { window._switchLifeOsView("chat"); var i = document.getElementById("taskInput"), b = document.getElementById("runBtn"); if (i && b) { i.value = "בוא נבנה ונשלים יחד את שלב המשחק [" + cur.id + "]: " + cur.title; i.dispatchEvent(new Event("input", { bubbles: true })); b.click(); } } }); };
    window._switchLifeOsView(window._glState.view);
  };

  var _bootTries = 0;
  var _bootIv = setInterval(function() {
    _bootTries++;
    if (document.getElementById("sys-225-manual-nav") || _bootTries > 30) {
      clearInterval(_bootIv);
      window._renderLifeOsLobby();
      window._loadLifeOsLobby();
    }
  }, 200);
})();
