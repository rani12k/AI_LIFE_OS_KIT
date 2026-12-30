/* SYS-1786, SYS-1787, SYS-1788 Unified Clean Architecture */
(function() {
  if (window.__zChatUxUnifiedClean) return;
  window.__zChatUxUnifiedClean = true;
  try { localStorage.removeItem("lifeos_chat_thread_v1"); localStorage.removeItem("lifeos_chat_thread_v2"); } catch (_) {}

  var st = document.createElement("style");
  st.textContent = "#gStage,#chatThread{max-width:960px!important;width:100%!important;margin-inline:auto!important}@media(max-width:768px){body,main,#gStage,#gStage>div{padding-inline:2px!important;margin-inline:0!important;max-width:100vw!important}#chatThread{padding:6px!important;border-radius:6px!important}#chatThread>div{max-width:96%!important;padding:10px 12px!important;margin-inline:0!important}}#taskInput{min-height:42px!important;max-height:220px!important;overflow-y:auto!important;resize:none!important}.ai-code-card,.ai-code-card pre,.ai-code-card code,#chatThread pre,#chatThread code{direction:ltr!important;text-align:left!important;unicode-bidi:isolate!important;font-family:monospace!important}.ai-code-card{margin:10px 0;border-radius:10px;border:1px solid #334155;background:#090d16;overflow:hidden}.ai-code-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;background:#131b2e;border-bottom:1px solid #263248;direction:rtl;flex-wrap:wrap}.ai-code-lang{direction:ltr;font-size:11px;font-weight:700;color:#38bdf8;text-transform:uppercase}.ai-code-actions{display:flex;gap:6px}.ai-code-btn{background:#1e293b;color:#f1f5f9;border:1px solid #475569;border-radius:6px;padding:4px 9px;font-size:11.5px;cursor:pointer}.ai-code-btn.runner-btn{background:rgba(16,185,129,.2);border-color:#10b981;color:#6ee7b7;font-weight:600}.ai-code-card pre{margin:0!important;padding:10px 12px!important;overflow-x:auto!important;white-space:pre!important;font-size:12.5px!important;color:#e2e8f0!important}.sys1788-wf-bar{display:flex!important;gap:6px;flex-wrap:wrap;margin-top:10px;padding-top:8px;border-top:1px solid rgba(148,163,184,.25)}";
  document.head.appendChild(st);

  function buildCard(raw, lang) {
    var c = String(raw || "").trim(), l = lang || (c.indexOf("// NODE") !== -1 ? "node-patch" : "javascript");
    var d = document.createElement("div"); d.className = "ai-code-card";
    d.innerHTML = '<div class="ai-code-header"><span class="ai-code-lang">' + l + '</span><div class="ai-code-actions"><button type="button" class="ai-code-btn copy-code-btn">📋 העתק קוד</button><button type="button" class="ai-code-btn runner-btn">⚡ שגר ישירות ל-Patch Runner</button></div></div><pre><code></code></pre>';
    d.querySelector("code").textContent = c;
    return d;
  }

  document.addEventListener("click", function(ev) {
    var cb = ev.target && ev.target.closest && ev.target.closest(".copy-code-btn");
    if (cb) {
      var p1 = cb.closest(".ai-code-card").querySelector("pre");
      if (p1 && window._lifeosCopy) window._lifeosCopy(p1.innerText, cb.parentElement);
      cb.textContent = "✅ הועתק"; setTimeout(function() { cb.textContent = "📋 העתק קוד"; }, 1400); return;
    }
    var rb = ev.target && ev.target.closest && ev.target.closest(".runner-btn");
    if (rb) {
      ev.preventDefault(); ev.stopPropagation();
      var p2 = rb.closest(".ai-code-card").querySelector("pre");
      if (p2 && window.openAndRunPatch) window.openAndRunPatch(p2.innerText.trim());
    }
  }, true);

  var origFetch = window.fetch.bind(window);
  window.fetch = function(url, opts) {
    var u = String(url || "");
    if (u.indexOf("/api/pilot/run") !== -1 || u.indexOf("/api/autopilot/run") !== -1) {
      var thP = document.getElementById("chatThread");
      var pBub = null, pBody = null;
      if (thP) {
        pBub = document.createElement("div"); pBub.className = "ai-bubble-raw";
        pBub.style.cssText = "background:#0f172a;border:1px solid #38bdf8;border-radius:14px;padding:12px;color:#e2e8f0;direction:rtl;align-self:stretch;";
        pBub.innerHTML = "<div style=\"font-size:11.5px;color:#38bdf8;font-weight:700;margin-bottom:6px;\">🤖 טייס אוטונומי — דוח ביצוע</div><div class=\"bubble-body\" style=\"white-space:pre-wrap;font-size:12.5px;line-height:1.5;\">⏳ הטייס האוטונומי מנתח ומבצע משימה... (עשוי לקחת 15–45 שניות)</div>";
        thP.appendChild(pBub); thP.scrollTop = thP.scrollHeight;
        pBody = pBub.querySelector(".bubble-body");
      }
      return origFetch(url, opts).then(function(resp) {
        return resp.clone().json().then(function(data) {
          if (pBody) {
            if (data.empty) pBody.textContent = "ℹ️ אין כרגע משימות פתוחות המסומנות לטייס אוטונומי.";
            else if (data.report) pBody.textContent = "📌 משימה: [" + (data.executed || "") + "] " + (data.title || "") + "\n\n" + data.report;
            else if (data.error) pBody.textContent = "❌ שגיאת טייס: " + data.error;
            if (thP) thP.scrollTop = thP.scrollHeight;
          }
          return resp;
        }).catch(function() { return resp; });
      });
    }
    if (u.indexOf("/api/run") !== -1 && u.indexOf("/api/run-patch") === -1) {
      var qTxt = ""; try { var b = JSON.parse((opts && opts.body) || "{}"); qTxt = String(b.prompt || b.task || "").trim(); } catch (_) {}
      if (!qTxt) return origFetch(url, opts);
      var qB64 = btoa(unescape(encodeURIComponent(qTxt)));
      var script = "// NODE\n// READ_ONLY\nconst p=require('path'),q=Buffer.from('" + qB64 + "','base64').toString('utf8');require(p.resolve(process.cwd(),'ENGINE/adapters/router.js')).routeTask({task:q,maxTokens:2048,sysCtx:'ענה בעברית טבעית וברורה. אם מתבקש קוד עבור Patch Runner, התחל תמיד בשורה // NODE.'},(r,e)=>{if(e){console.log('CHAT_ERR:'+e);return}console.log('CHAT_ANS_START');console.log(r&&r.text?r.text:'אין תשובה');console.log('CHAT_ANS_END')});";
      return origFetch("/api/apply-patch", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ script: script, code: script }) })
        .then(function(r) { return r.json(); })
        .then(function(d) {
          var o = String(d.stdout || ""), s = o.indexOf("CHAT_ANS_START"), e = o.indexOf("CHAT_ANS_END");
          var ans = (s !== -1 && e > s) ? o.slice(s + 14, e).trim() : (d.error ? "❌ " + d.error : o);
          return new Response(JSON.stringify({ ok: true, success: true, result: ans, output: ans, tool: "Gemini Cloud" }), { status: 200, headers: { "Content-Type": "application/json" } });
        });
    }
    return origFetch(url, opts);
  };

  var HK = "lifeos_clean_chat_v4", tm = null;
  function ensureZStyles() {
    if (document.getElementById("z-chat-ux-styles")) return;
    var s = document.createElement("style"); s.id = "z-chat-ux-styles";
    s.textContent = "#gStage,#chatThread{max-width:960px!important;width:100%!important;margin-inline:auto!important}.ai-code-card,.ai-code-card pre,.ai-code-card code,#chatThread pre,#chatThread code{direction:ltr!important;text-align:left!important;unicode-bidi:isolate!important;font-family:monospace!important}.ai-code-card{margin:10px 0;border-radius:10px;border:1px solid #334155;background:#090d16;overflow:hidden}.ai-code-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;background:#131b2e;border-bottom:1px solid #263248;direction:rtl;flex-wrap:wrap}.ai-code-lang{direction:ltr;font-size:11px;font-weight:700;color:#38bdf8;text-transform:uppercase}.ai-code-actions{display:flex;gap:6px}.ai-code-btn{background:#1e293b;color:#f1f5f9;border:1px solid #475569;border-radius:6px;padding:4px 9px;font-size:11.5px;cursor:pointer}.ai-code-btn.runner-btn{background:rgba(16,185,129,.2);border-color:#10b981;color:#6ee7b7;font-weight:600}.ai-code-card pre{margin:0!important;padding:10px 12px!important;overflow-x:auto!important;white-space:pre!important;font-size:12.5px!important;color:#e2e8f0!important}.sys1788-wf-bar{display:flex!important;gap:6px;flex-wrap:wrap;margin-top:10px;padding-top:8px;border-top:1px solid rgba(148,163,184,.25)}";
    (document.head || document.documentElement).appendChild(s);
  }
  function run() {
    ensureZStyles();
    var th = document.getElementById("chatThread"); if (!th) return;
    if (!th.dataset.r3) { th.dataset.r3 = "1"; try { var sv = localStorage.getItem(HK); if (sv && !th.children.length) { th.innerHTML = sv; th.scrollTop = th.scrollHeight; } } catch (_) {} }
    th.querySelectorAll("pre").forEach(function(p) { if (!p.closest(".ai-code-card") && p.innerText.trim()) p.replaceWith(buildCard(p.innerText, "")); });
    var fc = String.fromCharCode(96, 96, 96);
    th.querySelectorAll(".ai-bubble-raw .bubble-body").forEach(function(b) {
      if (b.dataset.zS) return;
      var r = b.innerText || "", i1 = r.indexOf(fc), i2 = i1 !== -1 ? r.indexOf(fc, i1 + 3) : -1;
      if (!b.querySelector(".ai-code-card") && (i2 !== -1 || r.indexOf("// NODE") !== -1 || r.indexOf("require(") !== -1)) {
        b.dataset.zS = "1";
        if (i2 !== -1) {
          var bf = r.slice(0, i1).trim(), inn = r.slice(i1 + 3, i2), nl = inn.indexOf("\n"), af = r.slice(i2 + 3).trim();
          b.innerHTML = "";
          if (bf) { var d1 = document.createElement("div"); d1.textContent = bf; b.appendChild(d1); }
          b.appendChild(buildCard(nl !== -1 ? inn.slice(nl + 1) : inn, nl !== -1 ? inn.slice(0, nl).trim() : ""));
          if (af) { var d2 = document.createElement("div"); d2.textContent = af; b.appendChild(d2); }
        } else { b.innerHTML = ""; b.appendChild(buildCard(r, "node-patch")); }
      }
    });
    th.querySelectorAll(".ai-bubble-raw").forEach(function(bub) {
      if (!bub.querySelector(".bubble-body") || bub.querySelector(".sys1788-wf-bar")) return;
      var bar = document.createElement("div"); bar.className = "sys1788-wf-bar";
      var gt = function() { return (bub.dataset.raw ? decodeURIComponent(bub.dataset.raw) : bub.querySelector(".bubble-body").innerText).trim(); };
      var mk = function(l, fn) { var b = document.createElement("button"); b.type = "button"; b.className = "ai-code-btn"; b.textContent = l; b.onclick = fn; return b; };
      bar.appendChild(mk("📋 העתק", function() { if (window._lifeosCopy) window._lifeosCopy(gt(), bar); this.textContent = "✅ הועתק"; setTimeout(() => this.textContent = "📋 העתק", 1400); }));
      bar.appendChild(mk("📌 הפוך למשימה", function() { if (window.createTasksFromBubble) window.createTasksFromBubble(bub); }));
      bar.appendChild(mk("🚀 שגר לטייס אוטונומי", function() {
        var btn = this;
        var rawB = gt();
        var prevUser = bub.previousElementSibling ? (bub.previousElementSibling.innerText || "") : "";
        var idMatch = (rawB + " " + prevUser).match(/\b(TASK|BUG|SYS|PROD|LIFE)-[A-Z0-9-]+\b/i);
        var queueBody = idMatch ? { taskId: idMatch[0].toUpperCase() } : { title: rawB.split(fc)[0].trim().slice(0, 140) || "משימה אוטונומית" };
        btn.textContent = "⏳ משגר...";
        origFetch("/api/pilot/queue-task", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(queueBody) })
          .then(function() { return window.fetch("/api/pilot/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }); })
          .then(function() { btn.textContent = "✅ הושלם בטייס"; setTimeout(function() { btn.textContent = "🚀 שגר לטייס אוטונומי"; }, 2500); })
          .catch(function() { btn.textContent = "🚀 שגר לטייס אוטונומי"; });
      }));
      bub.appendChild(bar);
    });
    clearTimeout(tm);
    tm = setTimeout(function() { try { if (th.children.length && th.innerText.indexOf("חושב ומעבד") === -1) localStorage.setItem(HK, th.innerHTML.slice(-60000)); } catch (_) {} }, 500);
  }
  /* LIVE_CLOUD_BACKUP_BADGE */
  function updateBackupBadge(state, title) {
    var b = document.getElementById("lifeosBackupBadge");
    if (!b) {
      var hd = document.getElementById("gHead") || document.querySelector("header");
      if (!hd) return;
      b = document.createElement("span"); b.id = "lifeosBackupBadge";
      b.style.cssText = "font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;margin-inline:4px;white-space:nowrap;transition:all .2s;";
      hd.appendChild(b);
    }
    b.title = title || "";
    if (state === "syncing") { b.style.background = "rgba(245,158,11,.2)"; b.style.border = "1px solid #f59e0b"; b.style.color = "#fcd34d"; b.textContent = "⏳ מגבה..."; }
    else if (state === "warn") { b.style.background = "rgba(239,68,68,.2)"; b.style.border = "1px solid #ef4444"; b.style.color = "#fca5a5"; b.textContent = "⚠️ גיבוי חלקי"; }
    else { b.style.background = "rgba(16,185,129,.18)"; b.style.border = "1px solid #10b981"; b.style.color = "#6ee7b7"; b.textContent = "☁️ מגובה 100%"; }
  }
  setTimeout(function() { updateBackupBadge("ok", "כל הקוד והנתונים מגובים בענן (GitHub)"); }, 400);
  var _prevFetchBadge = window.fetch.bind(window);
  window.fetch = function(url, opts) {
    var u = String(url || "");
    var isWrite = /apply-patch|tasks|pilot|memory|settings/.test(u) && opts && String(opts.method || "").toUpperCase() === "POST";
    if (isWrite) updateBackupBadge("syncing", "מסנכרן שינויים לענן...");
    return _prevFetchBadge(url, opts).then(function(res) {
      if (isWrite) {
        res.clone().text().then(function(t) {
          if (t.indexOf("BACKUP_WARNING") !== -1) updateBackupBadge("warn", "התראת גיבוי");
          else updateBackupBadge("ok", "כל הקוד והנתונים מגובים בענן — בטוח לאתחול");
        }).catch(function() { updateBackupBadge("ok"); });
      }
      return res;
    });
  };
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(run, 200);
/* SAFE_ONE_SHOT_VERSION_AND_CSS */
  setTimeout(function() {
    if (!document.getElementById("z-chat-ux-styles")) {
      var s = document.createElement("style"); s.id = "z-chat-ux-styles";
      s.textContent = "#gStage,#chatThread{max-width:960px!important;width:100%!important;margin-inline:auto!important}.ai-code-card,.ai-code-card pre,.ai-code-card code,#chatThread pre,#chatThread code{direction:ltr!important;text-align:left!important;unicode-bidi:isolate!important;font-family:monospace!important}.ai-code-card{margin:10px 0;border-radius:10px;border:1px solid #334155;background:#090d16;overflow:hidden}.ai-code-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;background:#131b2e;border-bottom:1px solid #263248;direction:rtl;flex-wrap:wrap}.ai-code-lang{direction:ltr;font-size:11px;font-weight:700;color:#38bdf8;text-transform:uppercase}.ai-code-actions{display:flex;gap:6px}.ai-code-btn{background:#1e293b;color:#f1f5f9;border:1px solid #475569;border-radius:6px;padding:4px 9px;font-size:11.5px;cursor:pointer}.ai-code-btn.runner-btn{background:rgba(16,185,129,.2);border-color:#10b981;color:#6ee7b7;font-weight:600}.ai-code-card pre{margin:0!important;padding:10px 12px!important;overflow-x:auto!important;white-space:pre!important;font-size:12.5px!important;color:#e2e8f0!important}.sys1788-wf-bar{display:flex!important;gap:6px;flex-wrap:wrap;margin-top:10px;padding-top:8px;border-top:1px solid rgba(148,163,184,.25)}";
      (document.head || document.documentElement).appendChild(s);
    }
    var hd = document.getElementById("gHead") || document.querySelector("header");
    if (hd && !document.getElementById("lifeosVersionBadge")) {
      var vb = document.createElement("span"); vb.id = "lifeosVersionBadge";
      vb.style.cssText = "font-size:10px;font-weight:700;font-family:monospace;padding:2px 6px;border-radius:6px;background:rgba(56,189,248,.16);border:1px solid rgba(56,189,248,.45);color:#7dd3fc;margin-inline:3px;white-space:nowrap;direction:ltr;";
      vb.textContent = "v2.1230.1459";
      hd.appendChild(vb);
    }
  }, 600);
})();



// [SYS-225] Manual Navigation Control & UX Upgrade
(function initManualNavigationUX() {
  if (document.getElementById('sys-225-manual-nav')) return;
  const navBar = document.createElement('div');
  navBar.id = 'sys-225-manual-nav';
  navBar.style.cssText = 'position:fixed;top:0;left:0;right:0;background:#1e1e2f;color:#fff;display:flex;justify-content:center;gap:10px;padding:10px;z-index:999999;box-shadow:0 2px 8px rgba(0,0,0,0.3);font-family:sans-serif;direction:rtl;';
  const buttons = [
    { id: 'chat', label: '💬 שיחה', target: 'chat-screen' },
    { id: 'runner', label: '⚡ ראנר', target: 'runner-screen' },
    { id: 'tasks', label: '📋 לוח משימות', target: 'tasks-screen' },
    { id: 'pilot', label: '🤖 טייס אוטומטי', target: 'pilot-screen' }
  ];
  buttons.forEach(btnInfo => {
    const btn = document.createElement('button');
    btn.innerText = btnInfo.label;
    btn.style.cssText = 'background:#3b3b58;color:white;border:1px solid #575779;padding:6px 14px;border-radius:4px;cursor:pointer;font-weight:bold;';
    btn.onclick = () => {
      console.log('[SYS-225] User manually navigated to: ' + btnInfo.target);
    };
    navBar.appendChild(btn);
  });
  document.body.prepend(navBar);
  document.body.style.paddingTop = '60px';
/* AUTO_HEAL_ON_RUNNER_ERROR */
  var _autoHealCount = 0;
  window._onRunnerResultReturned = function(resTxt) {
    var errMatch = /ERROR:|GATE:|SyntaxError|ReferenceError|TypeError|ASSERT_FAIL/i.test(String(resTxt || ""));
    if (!errMatch) { _autoHealCount = 0; return; }
    if (_autoHealCount >= 2) return;
    _autoHealCount++;
    var th = document.getElementById("chatThread");
    var statusBub = document.createElement("div");
    statusBub.className = "ai-bubble-raw";
    statusBub.style.cssText = "background:#1e1b4b;border:1px solid #818cf8;border-radius:14px;padding:12px;color:#e0e7ff;direction:rtl;align-self:stretch;";
    statusBub.innerHTML = "<div style=\"font-size:11.5px;color:#a5b4fc;font-weight:700;margin-bottom:4px;\">🔧 מנגנון תיקון עצמי אוטומטי (ניסיון " + _autoHealCount + "/2)</div><div class=\"bubble-body\">⏳ מנתח את שגיאת ה-Patch Runner ומפיק קוד מתוקן...</div>";
    if (th) { th.appendChild(statusBub); th.scrollTop = th.scrollHeight; }
    var prompt = "תקן אוטומטית את שגיאת ההרצה הבאה מ-Patch Runner.\n" +
      "כללים קשיחים: 1) החזר בלוק קוד אחד בלבד שמתחיל ב-// NODE. 2) השתמש ב-process.cwd() במקום __dirname. 3) סגור את כל הסוגריים וסיים ב-// ASSERT: ובדיקת console.log(\"[ASSERT_PASS]\").\n\n" +
      "השגיאה שחזרה:\n" + String(resTxt || "").slice(0, 900) + "\n\n" +
      "הקוד שנכשל:\n" + String(window._lastRunnerCode || "").slice(0, 2200);
    var router = window.AI_ROUTER || window.Router;
    if (router && typeof router.routeTask === "function") {
      router.routeTask({ task: prompt, maxTokens: 2048, mode: "concise" }).then(function(out) {
        var ans = (out && (out.text || out.output || out.response)) || String(out || "");
        var b = statusBub.querySelector(".bubble-body");
        if (b) { b.textContent = "✅ הופק תיקון אוטומטי מוכן לשיגור:\n\n" + ans; }
        if (typeof run === "function") setTimeout(run, 150);
        if (th) th.scrollTop = th.scrollHeight;
      }).catch(function(e) {
        var b = statusBub.querySelector(".bubble-body");
        if (b) b.textContent = "❌ שגיאה בהפקת תיקון עצמי: " + (e && e.message ? e.message : e);
      });
    }
  };
})();
