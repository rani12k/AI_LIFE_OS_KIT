(function(){
  if(window._lifeosUxLoaded)return;window._lifeosUxLoaded=true;
  function css(){
    if(document.getElementById("z-chat-ux-styles"))return;
    var s=document.createElement("style");s.id="z-chat-ux-styles";
    s.textContent="#gStage,#chatThread{max-width:960px!important;width:100%!important;margin-inline:auto!important}.ai-code-card,.ai-code-card pre,.ai-code-card code,#chatThread pre,#chatThread code{direction:ltr!important;text-align:left!important;unicode-bidi:isolate!important;font-family:monospace!important}.ai-code-card{margin:10px 0;border-radius:10px;border:1px solid #334155;background:#090d16;overflow:hidden}.ai-code-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;background:#131b2e;border-bottom:1px solid #263248;direction:rtl;flex-wrap:wrap}.ai-code-lang{direction:ltr;font-size:11px;font-weight:700;color:#38bdf8}.ai-code-actions{display:flex;gap:6px}.ai-code-btn{background:#1e293b;color:#f1f5f9;border:1px solid #475569;border-radius:6px;padding:4px 9px;font-size:11.5px;cursor:pointer}.ai-code-btn.runner-btn{background:rgba(16,185,129,.2);border-color:#10b981;color:#6ee7b7;font-weight:600}.ai-code-card pre{margin:0!important;padding:10px 12px!important;overflow-x:auto!important;white-space:pre!important;font-size:12.5px!important;color:#e2e8f0!important}#sys-225-manual-nav{display:flex;gap:6px;justify-content:center;align-items:center;padding:6px 10px;background:#0f172a;border-bottom:1px solid #1e293b;direction:rtl;flex-wrap:wrap;z-index:900}.sys225-btn{background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:8px;padding:5px 11px;font-size:12px;font-weight:600;cursor:pointer}.sys225-btn.active{background:#0284c7;border-color:#38bdf8;color:#fff}";
    (document.head||document.documentElement).appendChild(s);
  }
  function closeM(){var m=document.getElementById("gMod");if(m){m.classList.remove("open");m.style.setProperty("display","none","important");}var p=document.getElementById("prShotPreviewBox");if(p)p.remove();}
  function openKw(kw){closeM();var hit=Array.from(document.querySelectorAll("button,a,[role=button],.tool-item,.menu-item")).find(function(e){return(e.textContent||"").indexOf(kw)!==-1&&!e.closest("#sys-225-manual-nav");});if(hit)hit.click();else if(window.gToast)window.gToast("פתח תפריט ובחר: "+kw);}
  function navRail(){
    if(document.getElementById("sys-225-manual-nav"))return;
    var hd=document.getElementById("gHead")||document.querySelector("header");if(!hd||!hd.parentNode)return;
    var nav=document.createElement("div");nav.id="sys-225-manual-nav";
    function act(id){nav.querySelectorAll(".sys225-btn").forEach(function(b){b.classList.toggle("active",b.id===id);});}
    [{id:"nav-chat",t:"💬 שיחה",f:function(){closeM();act("nav-chat");}},{id:"nav-runner",t:"⚡ ראנר",f:function(){act("nav-runner");if(window.openPatchRunner)window.openPatchRunner("");else openKw("Patch Runner");}},{id:"nav-tasks",t:"📋 משימות",f:function(){act("nav-tasks");openKw("משימות");}},{id:"nav-pilot",t:"🤖 טייס",f:function(){act("nav-pilot");openKw("טייס");}}].forEach(function(c,i){var b=document.createElement("button");b.type="button";b.id=c.id;b.className="sys225-btn"+(i===0?" active":"");b.textContent=c.t;b.onclick=c.f;nav.appendChild(b);});
    hd.parentNode.insertBefore(nav,hd.nextSibling);
  }
  function refreshDynamicVersion(){
      var vb=document.getElementById("lifeosVersionBadge");if(!vb)return;
      of("/api/tasks").then(function(r){return r.json();}).then(function(d){
        var arr=Array.isArray(d)?d:(d&&Array.isArray(d.tasks)?d.tasks:[]);
        var done=arr.filter(function(t){return t&&(t.status==="הושלם"||t.status==="DONE");}).length;
        /* GAMIFIED_DEV_COCKPIT_V1 */
      if(done>0){
        vb.textContent="v2."+done;
        vb.title="גרסה דינמית: "+done+" משימות הושלמו במערכת";
        var xp=done*10,lvl=Math.floor(xp/200)+1;
        var hd=document.getElementById("gHead")||document.querySelector("header");
        if(hd&&!document.getElementById("lifeosXpBadge")){
          var xb=document.createElement("span");xb.id="lifeosXpBadge";
          xb.style.cssText="font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(245,158,11,.18);border:1px solid rgba(245,158,11,.5);color:#fcd34d;margin-inline:3px;white-space:nowrap;direction:ltr;";
          hd.appendChild(xb);
        }
        var xEl=document.getElementById("lifeosXpBadge");
        if(xEl)xEl.textContent="🏆 LVL "+lvl+" • "+xp+" XP";
      }
      }).catch(function(){});
    }
    function badges(){
    var hd=document.getElementById("gHead")||document.querySelector("header");if(!hd)return;
    if(!document.getElementById("lifeosBackupBadge")){var b=document.createElement("span");b.id="lifeosBackupBadge";b.style.cssText="font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;margin-inline:3px;white-space:nowrap;background:rgba(16,185,129,.18);border:1px solid #10b981;color:#6ee7b7;";b.textContent="☁️ מגובה 100%";hd.appendChild(b);}
    if(!document.getElementById("lifeosVersionBadge")){var v=document.createElement("span");v.id="lifeosVersionBadge";v.style.cssText="font-size:10px;font-weight:700;font-family:monospace;padding:2px 6px;border-radius:6px;background:rgba(56,189,248,.16);border:1px solid rgba(56,189,248,.45);color:#7dd3fc;margin-inline:3px;white-space:nowrap;direction:ltr;";v.textContent="v2.1230.1602";hd.appendChild(v);}
  }
  function cards(){
    css();
    document.querySelectorAll("#chatThread pre").forEach(function(pre){
      if(pre.closest(".ai-code-card"))return;
      var txt=pre.innerText||pre.textContent||"";
      var c=document.createElement("div");c.className="ai-code-card";
      var h=document.createElement("div");h.className="ai-code-header";
      var l=document.createElement("span");l.className="ai-code-lang";l.textContent=txt.trim().startsWith("// NODE")?"NODE-PATCH":"CODE";
      var a=document.createElement("div");a.className="ai-code-actions";
      var cp=document.createElement("button");cp.type="button";cp.className="ai-code-btn";cp.textContent="📋 העתק";cp.onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(txt);cp.textContent="✅";setTimeout(function(){cp.textContent="📋 העתק";},1200);};
      var rn=document.createElement("button");rn.type="button";rn.className="ai-code-btn runner-btn";rn.textContent="⚡ שגר ישירות ל-Patch Runner";rn.onclick=function(){if(window.openPatchRunner)window.openPatchRunner(txt);};
      a.append(rn,cp);h.append(l,a);pre.parentNode.insertBefore(c,pre);c.append(h,pre);
    });
  }
  var of=window.fetch.bind(window);
  window.fetch=function(url,opts){
    var u=String(url||""),w=/apply-patch|tasks|pilot|memory|settings/.test(u)&&opts&&String(opts.method||"").toUpperCase()==="POST",bg=document.getElementById("lifeosBackupBadge");
    if(w&&bg){bg.textContent="⏳ מגבה...";bg.style.color="#fcd34d";}
    if(u.indexOf("/api/pilot/run")!==-1||u.indexOf("/api/autopilot/run")!==-1){
      var th=document.getElementById("chatThread"),pb=null;
      if(th){var d=document.createElement("div");d.className="ai-bubble-raw";d.style.cssText="background:#0f172a;border:1px solid #38bdf8;border-radius:14px;padding:12px;color:#e2e8f0;direction:rtl;align-self:stretch;";d.innerHTML="<div style='font-size:11.5px;color:#38bdf8;font-weight:700;margin-bottom:6px;'>🤖 טייס אוטונומי — דוח ביצוע</div><div class='bubble-body' style='white-space:pre-wrap;font-size:12.5px;'>⏳ הטייס מנתח ומבצע...</div>";th.appendChild(d);th.scrollTop=th.scrollHeight;pb=d.querySelector(".bubble-body");}
      return of(url,opts).then(function(r){return r.clone().json().then(function(j){if(pb){pb.textContent=j.empty?"ℹ️ אין משימות בתור הטייס.":(j.report?("📌 ["+(j.executed||"")+"] "+(j.title||"")+"\n\n"+j.report):("❌ "+(j.error||"שגיאה")));if(th)th.scrollTop=th.scrollHeight;}return r;}).catch(function(){return r;});});
    }
    return of(url,opts).then(function(r){if(w&&bg){bg.textContent="☁️ מגובה 100%";bg.style.color="#6ee7b7";setTimeout(refreshDynamicVersion,450);}setTimeout(cards,120);return r;});
  };
  var ah=0;
  window._onRunnerResultReturned=function(res){
    if(!/ERROR:|GATE:|SyntaxError|ReferenceError|TypeError|ASSERT_FAIL/i.test(String(res||""))){ah=0;return;}
    if(ah>=2)return;ah++;
    var inp=document.getElementById("taskInput"),btn=document.getElementById("runBtn");if(!inp||!btn)return;
    setTimeout(function(){inp.value="🔧 תיקון עצמי אוטומטי ("+ah+"/2):\nהחזר בלוק // NODE תקין בלבד עם // ASSERT: בסוף וללא דריסת קובץ שלם.\n\nשגיאה:\n"+String(res||"").slice(0,600)+"\n\nקוד שנכשל:\n"+String(window._lastRunnerCode||"").slice(0,1400);inp.dispatchEvent(new Event("input",{bubbles:true}));btn.click();},350);
  };
  /* CONTINUOUS_PILOT_CHAT_HOOK */
    /* PILOT_VISUAL_STEPPER_V1 */
  function updatePilotStepper(box, tail, running) {
    var t = String(tail || "");
    var active = "run";
    if (/\[DONE\]|הושלם|אומת בפועל/i.test(t) && !running) active = "done";
    else if (/\[PAUSED\]|\[BLOCKED\]|הושהה|נחסם/i.test(t) && !running) active = "hold";
    else if (/ASSERT|QA|SYNC|בדיק/i.test(t)) active = "test";
    var colors = { run: "#0284c7", test: "#7c3aed", done: "#059669", hold: "#d97706" };
    box.querySelectorAll(".pilot-stepper span").forEach(function(sp) {
      var k = sp.getAttribute("data-st");
      var on = (k === active);
      sp.style.background = on ? colors[k] : "#1e293b";
      sp.style.color = on ? "#ffffff" : "#64748b";
      sp.style.boxShadow = on ? "0 0 8px " + colors[k] : "none";
    });
  }
  function bindContinuousPilotTrigger(){
      var btn=document.getElementById("runBtn"),inp=document.getElementById("taskInput");
      if(!btn||!inp||btn.dataset.pilotHooked)return;btn.dataset.pilotHooked="1";
      btn.addEventListener("click",function(ev){
        var txt=String(inp.value||"").trim();
        if(/הרץ את כל המשימות|עד הסוף|אל תעצור|טייס רציף/i.test(txt)){
          ev.preventDefault();ev.stopImmediatePropagation();inp.value="";
          var th=document.getElementById("chatThread");
          var box=document.createElement("div");box.className="ai-bubble-raw";
          box.style.cssText="background:#0f172a;border:1px solid #10b981;border-radius:14px;padding:12px;color:#e2e8f0;direction:rtl;align-self:stretch;";
          box.innerHTML="<div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;\"><b style=\"color:#34d399;font-size:12px;\">🤖 טייס רציף <span class=\"pilot-timer\" style=\"font-family:monospace;background:#064e3b;color:#6ee7b7;padding:1px 6px;border-radius:5px;margin-inline:4px;\">⏱️ 00:00</span></b><button type=\"button\" id=\"stopPilotBtn\" style=\"background:#dc2626;color:#fff;border:none;border-radius:6px;padding:3px 9px;font-size:11px;cursor:pointer;\">🛑 עצור טייס</button></div><div class=\"pilot-stepper\" style=\"display:flex;gap:4px;margin-bottom:8px;flex-wrap:wrap;font-size:11px;font-weight:700;\"><span data-st=\"run\" style=\"padding:3px 8px;border-radius:6px;background:#0284c7;color:#fff;\">🔄 בתהליך</span><span data-st=\"test\" style=\"padding:3px 8px;border-radius:6px;background:#1e293b;color:#64748b;\">🧪 נבדק</span><span data-st=\"done\" style=\"padding:3px 8px;border-radius:6px;background:#1e293b;color:#64748b;\">✅ הושלם</span><span data-st=\"hold\" style=\"padding:3px 8px;border-radius:6px;background:#1e293b;color:#64748b;\">⏸️ הושהה/נחסם</span></div><div class=\"pilot-human-status\" style=\"font-size:13px;font-weight:600;color:#f8fafc;margin-bottom:8px;padding:8px 10px;background:rgba(15,23,42,.75);border-radius:8px;border:1px solid rgba(56,189,248,.25);\">🚀 מכין את תור המשימות לביצוע...</div><button type=\"button\" class=\"pilot-toggle-log\" style=\"background:rgba(30,41,59,.9);color:#94a3b8;border:1px solid #334155;border-radius:6px;padding:4px 9px;font-size:11px;cursor:pointer;margin-bottom:6px;\">🔍 הצג פרטים טכניים (לוג מלא)</button><div class=\"pilot-live-body\" style=\"display:none;white-space:pre-wrap;font-size:11.5px;line-height:1.45;color:#cbd5e1;background:#020617;padding:8px;border-radius:8px;border:1px solid #1e293b;max-height:210px;overflow-y:auto;\">🚀 משגר תור משימות רציף לשרת...</div>";
          if(th){th.appendChild(box);th.scrollTop=th.scrollHeight;}
          var bodyEl=box.querySelector(".pilot-live-body"),humanEl=box.querySelector(".pilot-human-status"),togBtn=box.querySelector(".pilot-toggle-log"),timerEl=box.querySelector(".pilot-timer"),t0=Date.now();if(togBtn&&bodyEl){togBtn.onclick=function(){var open=bodyEl.style.display!=="none";bodyEl.style.display=open?"none":"block";togBtn.textContent=open?"🔍 הצג פרטים טכניים (לוג מלא)":"🔼 הסתר פרטים טכניים";};}
        var clk=setInterval(function(){var s=Math.floor((Date.now()-t0)/1000),mm=String(Math.floor(s/60)).padStart(2,"0"),ss=String(s%60).padStart(2,"0");if(timerEl)timerEl.textContent="⏱️ "+mm+":"+ss;},1000);
          box.querySelector("#stopPilotBtn").onclick=function(){of("/api/pilot/stop",{method:"POST"});bodyEl.textContent+="\n🛑 נשלחה פקודת עצירה.";};
          of("/api/pilot/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({runAll:true})}).then(function(r){return r.json();}).then(function(d){
            bodyEl.textContent="⚡ הופעלה ריצה רציפה בשרת על "+(d.queuedCount||0)+" משימות פתוחות!\n⏳ עוקב אחר התקדמות...";
            var iv=setInterval(function(){
              of("/api/pilot/status").then(function(r){return r.json();}).then(function(st){
                if(humanEl){humanEl.textContent=st.running?("🎯 עובד כעת על משימה: "+(st.currentTask||"מנתח תור...")):"🏁 ריצת התור הסתיימה — לחץ על 🔍 לפרטים טכניים או המשך למשימה הבאה!";}if(st.tail)bodyEl.textContent=st.tail;updatePilotStepper(box,st.tail,st.running);
                if(th)th.scrollTop=th.scrollHeight;
                if(!st.running){clearInterval(iv);clearInterval(clk);if(timerEl)timerEl.style.background="#1e293b";if(typeof refreshDynamicVersion==="function")refreshDynamicVersion();}
              }).catch(function(){});
            },2500);
          });
        }
      },true);
    }
    setTimeout(function(){css();badges();navRail();cards();refreshDynamicVersion();bindContinuousPilotTrigger();},400);

/* NAV_MODAL_AND_CONTINUITY_V2 */
  setInterval(function() {
    var m = document.getElementById("gMod");
    if (m && m.classList.contains("open")) {
      m.style.setProperty("display", "flex", "important");
      m.style.setProperty("visibility", "visible", "important");
      m.style.setProperty("opacity", "1", "important");
      m.style.setProperty("z-index", "99999", "important");
    }
    var th = document.getElementById("chatThread");
    if (th && th.lastElementChild && !th.lastElementChild.querySelector(".gl-cont-v2")) {
      var bar = document.createElement("div"); bar.className = "gl-cont-v2";
      bar.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;padding-top:10px;border-top:1px solid rgba(56,189,248,.25);direction:rtl;";
      var b1 = document.createElement("button"); b1.type = "button";
      b1.style.cssText = "flex:1;min-width:140px;min-height:46px;background:#0284c7;color:#fff;border:none;border-radius:10px;padding:8px 12px;font-size:14px;font-weight:700;cursor:pointer;";
      b1.textContent = "⚡ הפק קוד מוכן להרצה";
      b1.onclick = function() { var i = document.getElementById("taskInput"), r = document.getElementById("runBtn"); if (i && r) { i.value = "החזר עכשיו בלוק קוד // NODE מוכן להרצה ב-Patch Runner עם // ASSERT: בסוף עבור המשימה הנוכחית."; i.dispatchEvent(new Event("input", { bubbles: true })); r.click(); } };
      var b2 = document.createElement("button"); b2.type = "button";
      b2.style.cssText = "flex:1;min-width:140px;min-height:46px;background:#10b981;color:#fff;border:none;border-radius:10px;padding:8px 12px;font-size:14px;font-weight:700;cursor:pointer;";
      b2.textContent = "🎮 חזור למפת המשחק";
      b2.onclick = function() { if (window._switchLifeOsView) window._switchLifeOsView("game"); if (window._loadLifeOsLobby) window._loadLifeOsLobby(); };
      bar.append(b1, b2); th.lastElementChild.appendChild(bar);
    }
  }, 600);

/* FIX_CLOSE_MOD_ESC_V1 */
  document.addEventListener("click", function(ev) {
    var btn = ev.target && ev.target.closest("button");
    if (btn && /חזרה לצאט|ESC/i.test(btn.textContent || "")) {
      var m = document.getElementById("gMod");
      if (m) { m.classList.remove("open"); m.style.removeProperty("display"); m.style.display = "none"; }
    }
  }, true);

/* ONE_CLICK_CODE_RUNNER_LAUNCH_V1 */
  setInterval(function() {
    var th = document.getElementById("chatThread");
    if (!th || !th.lastElementChild) return;
    var last = th.lastElementChild;
    var txt = last.innerText || "";
    if (txt.indexOf("// NODE") !== -1 && !last.querySelector(".gl-run-code-btn")) {
      var m = txt.match(/(\/\/\s*NODE[\s(S)]*)/);
      if (m) {
        var codeOnly = m[1].replace(/⚡ הפק קוד מוכן להרצה|🎮 חזור למפת המשחק|```/g, "").trim();
        var bar = last.querySelector(".gl-cont-v2") || last;
        var rb = document.createElement("button"); rb.type = "button"; rb.className = "gl-run-code-btn";
        rb.style.cssText = "width:100%;min-height:48px;margin-top:8px;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;border-radius:10px;padding:10px;font-size:15px;font-weight:800;cursor:pointer;";
        rb.textContent = "🚀 שגר קוד זה לראנר עכשיו";
        rb.onclick = function() {
          if (typeof window.openPatchRunner === "function") { window.openPatchRunner(codeOnly); }
          else { var navR = document.getElementById("nav-runner"); if (navR) navR.click(); setTimeout(function(){ var ta = document.querySelector("#gMod textarea"); if (ta) ta.value = codeOnly; }, 350); }
        };
        bar.prepend(rb);
      }
    }
  }, 800);

/* POLISH_CODE_COPY_AND_GAME_VIEW_V1 */
  setInterval(function() {
    var isGame = window._glState && window._glState.view === "game";
    var foot = document.getElementById("gFoot") || (document.getElementById("taskInput") && document.getElementById("taskInput").closest("form, footer, .input-bar, div"));
    if (foot && foot.id !== "gStage" && foot.id !== "lifeosGameLobby") foot.style.display = isGame ? "none" : "";
    var th = document.getElementById("chatThread");
    if (th && th.lastElementChild) {
      var last = th.lastElementChild;
      var rawTxt = last.textContent || "";
      var rb = last.querySelector(".gl-run-code-btn");
      if (rb && rawTxt.indexOf("// NODE") !== -1) {
        rb.onclick = function() {
          var start = rawTxt.indexOf("// NODE");
          var end = rawTxt.indexOf("⚡ הפק קוד");
          var fullCode = (end > start ? rawTxt.slice(start, end) : rawTxt.slice(start)).replace(/```/g, "").trim();
          if (typeof window.openPatchRunner === "function") { window.openPatchRunner(fullCode); }
        };
      }
    }
  }, 500);

/* FORCE_LTR_CODE_BLOCKS_V1 */
  (function(){
    var s = document.createElement("style");
    s.textContent = "#chatThread pre, #chatThread code { direction: ltr !important; text-align: left !important; unicode-bidi: isolate !important; }";
    (document.head || document.documentElement).appendChild(s);
  })();

/* NO_LITE_AND_STRICT_KBD_LOCK_V1 */
  setInterval(function(){
    var inp = document.getElementById("taskInput");
    if (inp && !inp.dataset.kbdLocked) {
      inp.dataset.kbdLocked = "1";
      inp.setAttribute("inputmode", "none");
      inp.addEventListener("pointerdown", function(){ inp.setAttribute("inputmode", "text"); inp.focus(); });
      inp.addEventListener("blur", function(){ inp.setAttribute("inputmode", "none"); });
    }
    var sel = document.getElementById("modelSelect") || document.querySelector("select[id*=model]");
    if (sel && /lite/i.test(sel.value || "")) {
      var opt = Array.from(sel.options).find(function(o){ return /2.5-flash|flash|pro/i.test(o.value) && !/lite/i.test(o.value); });
      if (opt) { sel.value = opt.value; sel.dispatchEvent(new Event("change", { bubbles: true })); }
    }
  }, 600);

/* STRICT_NO_USER_BTN_V3 */
  setInterval(function(){
    document.querySelectorAll(".gl-run-code-btn").forEach(function(b){
      var box = b.closest("div");
      var full = box && box.parentElement ? (box.parentElement.textContent || "") : "";
      if (full.indexOf("const ") === -1 && full.indexOf("require(") === -1) b.remove();
    });
  }, 300);

/* CLEAN_CHAT_BUBBLES_OBSERVER_V2 */
  const cleanNonDevButtons = () => {
    document.querySelectorAll("button").forEach(btn => {
      const txt = (btn.textContent || "").trim();
      if (txt.includes("חזור למפת המשחק") || txt.includes("הפק קוד מוכן להרצה")) {
        const bubble = btn.closest("div[class], div[style]");
        const bTxt = bubble ? (bubble.textContent || "") : "";
        if (!/\/\/ NODE|BUG-\d+|SYS-\d+|STAB-\d+|\[ASSERT/i.test(bTxt)) {
          btn.style.display = "none";
        }
      }
    });
  };
  new MutationObserver(cleanNonDevButtons).observe(document.body, { childList: true, subtree: true });
  cleanNonDevButtons();
})();
