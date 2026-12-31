(function(){
  if(window._lifeosGameLobbyLoaded)return;window._lifeosGameLobbyLoaded=true;
  window._glState={view:"game",idx:0,data:null};
  function cleanT(t){return String(t||"").replace(/^\[[^\]]+\]\s*/,"").replace(/\([^)]+\)/g,"").replace(/[A-Za-z0-9_./-]+\.(js|html|json|md)/g,"").replace(/\s{2,}/g," ").trim()||String(t||"");}
  window._switchLifeOsView=function(m){
    window._glState.view=m;
    var lb=document.getElementById("lifeosGameLobby"),st=document.getElementById("gStage");
    if(lb)lb.style.display=(m==="game")?"block":"none";
    if(st)st.style.display=(m==="chat")?"":"none";
    document.querySelectorAll("footer,#gFoot,.chat-input-wrap").forEach(function(el){el.style.display=(m==="game")?"none":"";});
    var inp=document.getElementById("taskInput");if(inp&&inp.parentElement){var p=inp.parentElement;while(p&&p.parentElement&&p.parentElement!==document.body&&p.id!=="gStage"){if(p.offsetHeight<160)p.style.display=(m==="game")?"none":"";p=p.parentElement;}}
    var nav=document.getElementById("sys-225-manual-nav");if(nav)nav.querySelectorAll(".sys225-btn").forEach(function(b){b.classList.toggle("active",b.id===("nav-"+m));});
  };
  window._hookGameNav=function(){
    var nav=document.getElementById("sys-225-manual-nav");if(!nav||document.getElementById("nav-game"))return;
    var gb=document.createElement("button");gb.type="button";gb.id="nav-game";gb.className="sys225-btn active";gb.textContent="🎮 המשחק";
    gb.onclick=function(){var m=document.getElementById("gMod");if(m){m.classList.remove("open");m.style.display="none";}window._switchLifeOsView("game");window._loadLifeOsLobby();};
    nav.insertBefore(gb,nav.firstChild);
    var cb=document.getElementById("nav-chat");if(cb){cb.classList.remove("active");var o=cb.onclick;cb.onclick=function(){window._switchLifeOsView("chat");if(o)o();};}
  };
  window._loadLifeOsLobby=function(){fetch("/api/game-state").then(function(r){return r.json();}).then(function(d){if(d&&d.ok){window._glState.data=d;window._renderLifeOsLobby();}}).catch(function(){});};
  window._renderLifeOsLobby=function(){
    window._hookGameNav();
    var nav=document.getElementById("sys-225-manual-nav");if(!nav||!nav.parentNode)return;
    var lb=document.getElementById("lifeosGameLobby");if(!lb){lb=document.createElement("div");lb.id="lifeosGameLobby";lb.style.cssText="max-width:720px;width:calc(100% - 16px);margin:10px auto;padding:16px;border-radius:18px;background:#0b1120;border:1px solid #1e293b;color:#f8fafc;direction:rtl;font-size:16px;";nav.parentNode.insertBefore(lb,nav.nextSibling);}
    var g=window._glState.data;if(!g){lb.innerHTML="<div style='text-align:center;padding:30px;font-size:18px;font-weight:800;color:#38bdf8;'>🎮 טוען שלב...</div>";window._switchLifeOsView(window._glState.view);return;}
    var sts=g.stages||[],idx=window._glState.idx>=sts.length?0:window._glState.idx,cur=sts[idx]||null;
    var top="<div style='background:#111827;border-radius:14px;padding:14px;margin-bottom:14px;'><div style='display:flex;justify-content:space-between;font-size:14.5px;font-weight:800;'><span style='color:#38bdf8;'>🌟 "+g.season+"</span><span style='color:#fcd34d;'>🏆 דרגה "+g.level+"</span></div><div style='height:14px;background:#1e293b;border-radius:999px;overflow:hidden;margin:10px 0;'><div style='height:100%;background:linear-gradient(90deg,#0284c7,#10b981,#fbbf24);width:"+g.completionPercent+"%;'></div></div><div style='display:flex;justify-content:space-between;font-size:14px;color:#cbd5e1;'><span>התקדמות: <b style='color:#34d399;'>"+g.completionPercent+"%</b></span><span>נותרו <b>"+g.openCount+"</b> שלבים</span></div></div>";
    var body=cur?("<div style='background:linear-gradient(145deg,#0f2922,#0f172a);border:2px solid #10b981;border-radius:16px;padding:18px;'><div style='display:flex;justify-content:space-between;font-size:14px;font-weight:800;color:#34d399;'><span>🔥 שלב "+(idx+1)+" מתוך "+sts.length+"</span><span style='color:#fcd34d;'>+"+cur.xpReward+" XP</span></div><div style='font-size:19px;font-weight:800;color:#fff;margin:10px 0 12px;line-height:1.4;'>"+cleanT(cur.title)+"</div><div id='glMsg' style='font-size:14.5px;color:#bae6fd;background:rgba(2,132,199,.15);padding:10px 12px;border-radius:10px;margin-bottom:14px;'>מוכן לביצוע בלחיצה אחת — ללא מעבר מסכים</div><button type='button' id='glPlay' style='width:100%;min-height:54px;border:none;border-radius:12px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-size:17.5px;font-weight:800;cursor:pointer;margin-bottom:10px;'>🎮 שחק שלב זה עכשיו</button><div style='display:flex;gap:8px;margin-bottom:8px;'><button type='button' id='glToChat' style='flex:1.2;min-height:48px;background:#0284c7;color:#fff;border:none;border-radius:10px;font-size:14.5px;font-weight:800;cursor:pointer;'>💬 פתח שלב בשיחה</button><button type='button' id='glSkip' style='flex:1;min-height:48px;background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;'>🔀 דלג למשימה אחרת</button></div><button type='button' id='glAdd' style='width:100%;min-height:44px;background:transparent;color:#94a3b8;border:1px dashed #334155;border-radius:10px;font-size:13.5px;font-weight:600;cursor:pointer;'>➕ הוסף משימה חדשה למשחק</button></div>"):("<div style='text-align:center;padding:24px;border:2px solid #10b981;border-radius:16px;'><div style='font-size:20px;font-weight:800;color:#34d399;margin-bottom:12px;'>🏆 ניצחת את כל השלבים!</div><button type='button' id='glAdd' style='width:100%;min-height:52px;border:none;border-radius:12px;background:#10b981;color:#fff;font-size:17px;font-weight:800;'>➕ הוסף שלב עתידי</button></div>");
    lb.innerHTML=top+body;
    var sk=document.getElementById("glSkip");if(sk)sk.onclick=function(){window._glState.idx++;window._renderLifeOsLobby();};var tc=document.getElementById("glToChat");if(tc&&cur)tc.onclick=function(){document.body.classList.remove("gl-game-only");window._switchLifeOsView("chat");var i=document.getElementById("taskInput"),b=document.getElementById("runBtn");if(i&&b){i.value="בוא נבנה ונשלים יחד את המשימה ["+cur.id+"]: "+cleanT(cur.title);i.dispatchEvent(new Event("input",{bubbles:true}));b.click();setTimeout(function(){i.blur();if(document.activeElement)document.activeElement.blur();},80);}};
    var ab=document.getElementById("glAdd");if(ab)ab.onclick=function(){var q=prompt("איזה פיצ׳ר עתידי תרצה להוסיף למשחק?");if(!q)return;window._switchLifeOsView("chat");var i=document.getElementById("taskInput"),b=document.getElementById("runBtn");if(i&&b){i.value="הוסף משימה חדשה ללוח עבור הרעיון העתידי הבא כדי שיופיע כשלב חדש במשחק: "+q;i.dispatchEvent(new Event("input",{bubbles:true}));b.click();}};
    var pb=document.getElementById("glPlay");if(pb&&cur)pb.onclick=function(){
      pb.disabled=true;pb.textContent="⏳ בונה ובודק שלב ברקע...";
      var msg=document.getElementById("glMsg");if(msg)msg.textContent="🔨 הטייס בונה, בודק ומגבה בענן — אנא המתן...";
      fetch("/api/pilot/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({taskId:cur.id,forceAuto:true})}).then(function(r){return r.json();}).then(function(res){
        if(res&&res.ok&&!res.error&&String(res.report||"").indexOf("נחסם")===-1){if(msg){msg.style.color="#34d399";msg.textContent="🎉 ניצחון! השלב הושלם (+10 XP)!";}setTimeout(window._loadLifeOsLobby,1200);}
        else{pb.disabled=false;pb.textContent="🔄 נסה שוב או דלג";if(msg){msg.style.color="#fbbf24";msg.textContent="⚠️ שלב זה דורש אפיון מורחב — לחץ 💬 פתח שלב בשיחה או 🔀 דלג למשימה אחרת";}}
      }).catch(function(){pb.disabled=false;pb.textContent="🎮 נסה שוב";});
    };
    window._switchLifeOsView(window._glState.view);
  };
  var _t=0,_iv=setInterval(function(){_t++;if(document.getElementById("sys-225-manual-nav")||_t>30){clearInterval(_iv);window._renderLifeOsLobby();window._loadLifeOsLobby();}},200);

/* STRICT_GAME_MODE_HIDE_CHAT_V1 */
  (function(){
    var st = document.createElement("style");
    st.textContent = "body.gl-game-only #gStage, body.gl-game-only #gFoot, body.gl-game-only #chatThread, body.gl-game-only #gStage textarea, body.gl-game-only #gStage input[type=text] { display: none !important; }";
    (document.head || document.documentElement).appendChild(st);
    document.body.classList.add("gl-game-only");
    var origSw = window._switchLifeOsView;
    window._switchLifeOsView = function(m) {
      document.body.classList.toggle("gl-game-only", m === "game");
      if (typeof origSw === "function") origSw(m);
    };
  })();
})();
