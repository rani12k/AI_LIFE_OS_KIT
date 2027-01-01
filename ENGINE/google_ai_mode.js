(function(){const st=document.createElement("style");st.textContent="body>*:not(#gRoot){display:none!important}#gRoot{display:flex!important;flex-direction:column;height:100vh!important;max-height:100vh!important;overflow:hidden!important;background:#0f172a;color:#f8fafc;font-family:system-ui,sans-serif;direction:rtl}#gHead{position:sticky;top:0;z-index:900;height:56px;background:rgba(15,23,42,.95);border-bottom:1px solid #1e293b;padding:0 20px;display:flex;align-items:center;justify-content:space-between}.g-btn{background:#1e293b;border:1px solid #334155;color:#e2e8f0;padding:7px 14px;border-radius:999px;font-size:.9rem;cursor:pointer;display:inline-flex;align-items:center;gap:6px;text-decoration:none}.g-badge{background:rgba(59,130,246,.16);border:1px solid rgba(59,130,246,.45);color:#93c5fd;padding:5px 14px;border-radius:999px;font-size:.85rem;font-weight:600;cursor:pointer}";document.head.appendChild(st);const st2=document.createElement("style");st2.textContent="#gSide{position:fixed;top:0;right:0;bottom:0;width:280px;z-index:1200;background:#0b1120;border-left:1px solid #334155;padding:16px;display:flex;flex-direction:column;gap:8px;transform:translateX(100%);transition:transform .25s}#gSide.open{transform:translateX(0)}.g-nav{width:100%;text-align:right;background:#1e293b;border:1px solid #334155;color:#f1f5f9;padding:11px 14px;border-radius:10px;font-size:.92rem;cursor:pointer;display:flex;align-items:center;justify-content:space-between;text-decoration:none}#gMod{position:fixed;inset:0;z-index:1100;background:rgba(2,6,23,.88);display:none;align-items:center;justify-content:center;padding:10px}#gMod.open{display:flex}#gCard{background:#0f172a;border:1px solid #334155;border-radius:14px;width:98vw;height:95vh;max-width:none;max-height:95vh;display:flex;flex-direction:column;overflow:hidden}#gMHead{padding:14px 20px;background:#0b1120;border-bottom:1px solid #334155;display:flex;align-items:center;justify-content:space-between}#gMBody{padding:18px;overflow-y:auto;flex:1}#gMBody>*{display:block!important}#gHero{max-width:960px;width:100%;margin:10px auto 6px;text-align:center;padding:0 16px;flex-shrink:0}#gHero h2{font-size:1.45rem;font-weight:500;margin-bottom:10px}.g-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}#gStage{max-width:960px;width:100%;flex:1;min-height:0;margin:0 auto;padding:0 16px 14px;display:flex;flex-direction:column;gap:10px;overflow:hidden}#gStage #chatThread{flex:1;min-height:0;overflow-y:auto;padding-bottom:96px!important;display:flex;flex-direction:column;gap:10px;background:rgba(15,23,42,.6);border-radius:14px;padding:8px}#gPill{position:fixed!important;bottom:16px!important;left:50%!important;transform:translateX(-50%)!important;width:min(860px,94vw)!important;z-index:850!important;display:flex!important;box-shadow:0 8px 32px rgba(0,0,0,0.6)!important;align-items:center;gap:8px;background:#1e293b;border:1px solid #475569;border-radius:26px;padding:8px 14px}#gPill #taskInput{flex:1;background:transparent!important;border:none!important;color:#f8fafc!important;font-size:1.05rem!important;outline:none!important;padding:6px 8px!important;height:38px!important;resize:none!important;display:block!important}#gPill #runBtn{background:#3b82f6!important;color:#fff!important;border:none!important;border-radius:20px!important;padding:8px 18px!important;font-weight:600!important;cursor:pointer!important;display:inline-block!important}#gToast{position:fixed;bottom:24px;left:24px;z-index:2000;background:#10b981;color:#fff;padding:10px 18px;border-radius:10px;font-weight:600;display:none}";document.head.appendChild(st2);let mEl=null,mPar=null;const el=(t,a,c)=>{const n=document.createElement(t);Object.entries(a||{}).forEach(([k,v])=>{if(k==="class")n.className=v;else if(k==="text")n.textContent=v;else if(k==="onclick")n.onclick=v;else n.setAttribute(k,v)});(c||[]).forEach(x=>n.appendChild(typeof x==="string"?document.createTextNode(x):x));return n};window.gToast=(m,e)=>{const t=document.getElementById("gToast");if(!t)return;t.textContent=m;t.style.background=e?"#ef4444":"#10b981";t.style.display="block";clearTimeout(window._gtm);window._gtm=setTimeout(()=>t.style.display="none",3200)};window.toggleGNav=()=>document.getElementById("gSide")?.classList.toggle("open");window.closeGModal=()=>{document.getElementById("gMod")?.classList.remove("open");if(mEl&&mPar){mEl.style.display="";mPar.appendChild(mEl);mEl=null}};window.openGSection=(id,ti)=>{document.getElementById("gSide")?.classList.remove("open");window.closeGModal();const tg=document.getElementById(id);if(!tg){window.gToast("רכיב לא נמצא: "+id,true);return}mEl=tg;mPar=tg.parentNode;document.getElementById("gMTit").textContent=ti;const b=document.getElementById("gMBody");b.replaceChildren(tg);tg.style.display="block";document.getElementById("gMod").classList.add("open");if(id==="boardPanel"&&typeof refreshBoard==="function")refreshBoard()};window.restartGSystem=()=>{window.gToast("🔄 מאתחל מערכת...");document.getElementById("restartSystemBtn")?.click();fetch("/api/restart",{method:"POST"}).catch(()=>{});setTimeout(()=>location.reload(),1800)};window.openGHa=async()=>{document.getElementById("gSide")?.classList.remove("open");window.closeGModal();document.getElementById("gMTit").textContent="🏠 Home Assistant";const b=document.getElementById("gMBody");b.replaceChildren(el("div",{text:"בודק חיבור..."}));document.getElementById("gMod").classList.add("open");try{const r=await fetch("/api/ha/states"),d=await r.json();if(!r.ok||d.error){const u=el("input",{placeholder:"http://homeassistant.local:8123",style:"width:100%;padding:10px;margin-bottom:10px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr"}),tk=el("input",{type:"password",placeholder:"Token",style:"width:100%;padding:10px;margin-bottom:12px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr"}),sb=el("button",{type:"button",class:"g-btn",style:"background:#10b981;color:#fff;width:100%;justify-content:center",text:"💾 שמור והתחבר",onclick:async()=>{if(!u.value.trim()||!tk.value.trim())return window.gToast("נא למלא פרטים",true);const sr=await fetch("/api/ha/config",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({HA_URL:u.value.trim(),HA_TOKEN:tk.value.trim()})});if(sr.ok){window.gToast("✅ נשמר!");window.openGHa()}else window.gToast("שגיאה",true)}});b.replaceChildren(el("div",{style:"background:#1e293b;padding:18px;border-radius:12px;max-width:500px;margin:0 auto"},[el("h4",{style:"margin-bottom:8px;color:#fbbf24",text:"הגדרת Home Assistant"}),el("div",{style:"font-size:.85rem;color:#cbd5e1;margin-bottom:10px",text:"1. הכנס כתובת (למשל http://localhost:8123 או http://homeassistant.local:8123)  2. פתח פרופיל ליצירת Long-Lived Token:"}),el("button",{type:"button",class:"g-btn",style:"margin-bottom:12px;width:100%;justify-content:center;border-color:#38bdf8;color:#38bdf8",text:"🔗 פתח את דף הטוקנים ב-Home Assistant (/profile)",onclick:()=>{const base=(u.value.trim()||"http://homeassistant.local:8123").replace(/\/$/,"");window.open(base+"/profile","_blank")}}),u,tk,sb]));return}const ls=Array.isArray(d)?d:(d.states||[]);b.replaceChildren(el("div",{style:"margin-bottom:12px;color:#34d399;font-weight:bold",text:"✅ מחובר ("+ls.length+")"}),...ls.slice(0,30).map(e=>el("div",{style:"display:flex;justify-content:space-between;padding:10px;background:#1e293b;margin-bottom:6px;border-radius:8px"},[el("span",{text:e.attributes?.friendly_name||e.entity_id}),el("strong",{style:"color:#38bdf8",text:String(e.state)})])))}catch(_){b.replaceChildren(el("div",{text:"⚠️ שגיאת תקשורת מול השרת."}))}};document.addEventListener("keydown",e=>{if(e.key==="Escape"){window.closeGModal();document.getElementById("gSide")?.classList.remove("open")}});const _initG=()=>{const hd=el("div",{id:"gHead"},[el("div",{style:"display:flex;align-items:center;gap:12px"},[el("button",{type:"button",class:"g-btn",text:"☰ תפריט כלים",onclick:window.toggleGNav}),el("strong",{style:"font-size:1.15rem",text:"AI Life OS"})]),el("div",{style:"display:flex;align-items:center;gap:10px"},[el("span",{class:"g-badge",text:"✨ Gemini Cloud",onclick:()=>window.openGSection("provPanel","🔌 ספקי AI")}),el("button",{type:"button",class:"g-btn",text:"📋 משימות",onclick:()=>window.openGSection("boardPanel","📋 לוח משימות")}),el("button",{type:"button",class:"g-btn",text:"🔌 כלים",onclick:()=>window.openGSection("provPanel","🔌 ספקים וכלים")})])]);const sb=el("aside",{id:"gSide"},[el("div",{style:"display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #334155"},[el("strong",{text:"🧭 ניווט וכלים"}),el("button",{type:"button",class:"g-btn",text:"✕ סגור",onclick:window.toggleGNav})]),el("button",{type:"button",class:"g-nav",text:"💬 חזרה לצאט",onclick:()=>{window.closeGModal();window.toggleGNav()}}),el("button",{type:"button",class:"g-nav",text:"📋 לוח משימות ומסננים",onclick:()=>window.openGSection("boardPanel","📋 לוח משימות ומסננים")}),el("button",{type:"button",class:"g-nav",text:"🤖 טייס אוטונומי ומשילות",onclick:()=>window.openGSection("govKpiStrip","🤖 טייס אוטונומי ומשילות")}),el("button",{type:"button",class:"g-nav",text:"🔌 ספקים וחיבור כלי",onclick:()=>window.openGSection("provPanel","🔌 ספקים וחיבור כלי")}),el("button",{type:"button",class:"g-nav",text:"🏛️ בניית ארגון וצוותים",onclick:()=>window.openGSection("enterpriseControlBar","🏛️ בניית ארגון וצוותים")}),el("button",{type:"button",class:"g-nav",text:"🏠 Home Assistant",onclick:window.openGHa}),el("button",{type:"button",class:"g-nav",text:"🔄 אתחול מערכת",onclick:window.restartGSystem}),el("a",{href:"/DASHBOARD_LEGACY.html",class:"g-nav",style:"margin-top:auto",text:"🖥️ Legacy"})]);const md=el("div",{id:"gMod",onclick:e=>{if(e.target.id==="gMod")window.closeGModal()}},[el("div",{id:"gCard"},[el("div",{id:"gMHead"},[el("h3",{id:"gMTit",style:"margin:0",text:"ניהול"}),el("button",{type:"button",class:"g-btn",style:"background:#ef4444;border-color:#ef4444;color:#fff",text:"✕ חזרה לצאט (ESC)",onclick:window.closeGModal})]),el("div",{id:"gMBody"})])]);const hr=el("div",{id:"gHero"},[el("h2",{text:"היי רני, איך אפשר לעזור לך היום?"}),el("div",{class:"g-pills"},[el("button",{type:"button",class:"g-btn",text:"📋 לוח משימות",onclick:()=>window.openGSection("boardPanel","📋 לוח משימות ומסננים")}),el("button",{type:"button",class:"g-btn",text:"🤖 טייס אוטונומי",onclick:()=>window.openGSection("govKpiStrip","🤖 טייס אוטונומי")}),el("button",{type:"button",class:"g-btn",text:"🔌 חיבור כלי / ספקים",onclick:()=>window.openGSection("provPanel","🔌 ספקים וכלים")}),el("button",{type:"button",class:"g-btn",text:"🏛️ ארגון וצוותים",onclick:()=>window.openGSection("enterpriseControlBar","🏛️ בניית ארגון וצוותים")}),el("button",{type:"button",class:"g-btn",text:"🏠 Home Assistant",onclick:window.openGHa})])]);const stg=el("div",{id:"gStage"}),tst=el("div",{id:"gToast"});document.body.prepend(el("div",{id:"gRoot"},[hd,sb,md,hr,stg,tst]));const t=document.getElementById("chatThread"),p=document.getElementById("chatAttachmentsPreview"),i=document.getElementById("taskInput");
if(t){stg.appendChild(t);if(t.children.length>0)hr.style.display="none";new MutationObserver(()=>{hr.style.display=t.children.length>0?"none":"block"}).observe(t,{childList:true});}
if(p)stg.appendChild(p);
if(i){
  const a=el("button",{type:"button",class:"g-btn",style:"padding:6px 10px",text:"📎",title:"צרף קובץ",onclick:()=>{const cf=document.getElementById("chatFileInput");if(cf){cf.click();window.gToast("📎 בחר קובץ לצירוף...")}}});
  const sendB=el("button",{type:"button",id:"runBtn",text:"שלח ➤",onclick:()=>{if(typeof runTask==="function")runTask()}});
  stg.appendChild(el("div",{id:"gPill"},[a,i,sendB]));
}
};if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",_initG)}else{_initG()}})();
/* WIZARD_ZINDEX_AND_MOBILE_KEY_FIX_V1 */
(function(){
  const st = document.createElement("style");
  st.textContent = "#wizardModal, .modal-backdrop, [id*=wizard i], [id*=keyModal i] { z-index: 999999 !important; }";
  document.head.appendChild(st);
  document.addEventListener("click", function(e) {
    const btn = e.target && e.target.closest("button");
    if (!btn) return;
    const txt = (btn.textContent || "").trim();
    if (false && txt.includes("חבר כלי חדש")) {
      const wm = document.getElementById("wizardModal");
      if (wm) { wm.style.display = "flex"; wm.style.zIndex = "999999"; }
    }
  }, true);
})();

/* MOBILE_SHOW_WIZARD_OVERLAY_V1 */
(function(){
  const origShow = window.showWizard;
  window.showWizard = function(force) {
    if (typeof origShow === "function") origShow(force);
    if (window.closeGModal) window.closeGModal();
    const wiz = document.getElementById("wizard");
    if (wiz) {
      wiz.classList.remove("hidden");
      wiz.style.cssText = "display:block !important;position:fixed !important;inset:0 !important;z-index:999999 !important;background:#0f172a !important;overflow-y:auto !important;padding:18px !important;";
      if (!document.getElementById("btnCloseWizMobile")) {
        const closeBtn = document.createElement("button");
        closeBtn.id = "btnCloseWizMobile"; closeBtn.type = "button"; closeBtn.textContent = "✕ סגור אשף וחזור";
        closeBtn.style.cssText = "background:#ef4444;color:#fff;border:none;border-radius:10px;padding:10px 16px;font-weight:700;margin-bottom:14px;width:100%;cursor:pointer;";
        closeBtn.onclick = () => { wiz.style.display = "none"; wiz.classList.add("hidden"); };
        wiz.prepend(closeBtn);
      }
    }
  };
})();

/* DIRECT_MOBILE_TOOL_CONNECT_V1 */
(function(){
  window.openDirectToolConnect = function(defaultTool) {
    let ov = document.getElementById('directToolOv');
    if (ov) ov.remove();
    ov = document.createElement('div');
    ov.id = 'directToolOv';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999999;background:rgba(2,6,23,0.92);display:flex;align-items:center;justify-content:center;padding:16px;';
    ov.innerHTML = '<div style="background:#1e293b;border:1px solid #38bdf8;border-radius:16px;padding:18px;width:100%;max-width:420px;color:#f8fafc;direction:rtl;font-family:system-ui;">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><h3 style="margin:0;font-size:16px;">🔌 חיבור כלי AI חדש</h3><button type="button" id="dtcClose" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:4px 10px;font-weight:700;cursor:pointer;">✕</button></div>'
      + '<label style="display:block;font-size:13px;margin-bottom:4px;color:#94a3b8;">בחר ספק AI:</label>'
      + '<select id="dtcProv" style="width:100%;padding:10px;border-radius:10px;background:#0f172a;color:#fff;border:1px solid #475569;margin-bottom:12px;font-size:14px;">'
      + '<option value="GROQ_API_KEY">Groq API (חינמי ומהיר — Llama 3.3 70B)</option>'
      + '<option value="OPENROUTER_API_KEY">OpenRouter API (גישה לכל המודלים)</option>'
      + '<option value="GEMINI_API_KEY">Google AI Studio (Gemini API)</option>'
      + '<option value="OPENAI_API_KEY">OpenAI (ChatGPT API)</option>'
      + '</select>'
      + '<label style="display:block;font-size:13px;margin-bottom:4px;color:#94a3b8;">הדבק מפתח API:</label>'
      + '<input id="dtcKey" type="password" placeholder="gsk_... / AIza... / sk-..." style="width:100%;padding:10px;border-radius:10px;background:#0f172a;color:#38bdf8;border:1px solid #475569;margin-bottom:14px;font-size:14px;box-sizing:border-box;">'
      + '<button type="button" id="dtcSave" style="width:100%;padding:12px;border-radius:10px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;font-weight:700;font-size:15px;cursor:pointer;">💾 שמור וחבר כלי עכשיו</button>'
      + '<div id="dtcMsg" style="margin-top:10px;font-size:13px;text-align:center;"></div>'
      + '</div>';
    (document.getElementById('gRoot') || document.body).appendChild(ov);
    document.getElementById('dtcClose').onclick = () => ov.remove();
    document.getElementById('dtcSave').onclick = async () => {
      const kName = document.getElementById('dtcProv').value;
      const kVal = (document.getElementById('dtcKey').value || '').trim();
      const msg = document.getElementById('dtcMsg');
      if (!kVal) { msg.textContent = '⚠️ יש להדביק מפתח תקין'; msg.style.color = '#fbbf24'; return; }
      msg.textContent = '⏳ שומר ומחבר כלי...'; msg.style.color = '#38bdf8';
      try {
        const code = '// NODE\n// USER_CONFIRMED_DONE\nconst fs=require("fs"),p=require("path").resolve(process.cwd(),"MY_DATA/SECRETS.json");let s={};try{s=JSON.parse(fs.readFileSync(p,"utf8"))}catch{};s["' + kName + '"]=' + JSON.stringify(kVal) + ';fs.writeFileSync(p,JSON.stringify(s,null,2),"utf8");const pp=require("path").resolve(process.cwd(),"MY_DATA/PROVIDERS.json");try{const pl=JSON.parse(fs.readFileSync(pp,"utf8"));pl.forEach(x=>{if((kName==="GROQ_API_KEY"&&/groq/i.test(x.name))||(kName==="OPENROUTER_API_KEY"&&/openrouter/i.test(x.name))||(kName==="GEMINI_API_KEY"&&/gemini/i.test(x.name))||(kName==="OPENAI_API_KEY"&&/openai/i.test(x.name)))x.status="🟢 מחובר";});fs.writeFileSync(pp,JSON.stringify(pl,null,2),"utf8");}catch{};console.log("[ASSERT_PASS] Saved " + "' + kName + '");';
        const r = await (await fetch('/api/patch', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }) })).json();
        if (r.ok || r.success) {
          msg.textContent = '✅ הכלי חובר בהצלחה! מרענן רשימה...'; msg.style.color = '#34d399';
          if (window.loadProviders) window.loadProviders();
          setTimeout(() => ov.remove(), 1100);
        } else { msg.textContent = '❌ שגיאה: ' + (r.error || 'נכשל'); msg.style.color = '#f87171'; }
      } catch (e) { msg.textContent = '❌ ' + e.message; msg.style.color = '#f87171'; }
    };
  };
  document.addEventListener('click', function(e) {
    const btn = e.target && e.target.closest('button, a, [role="button"], .g-btn');
    if (!btn) return;
    const txt = (btn.textContent || '').trim();
    if (txt.includes('חבר כלי חדש') || txt.includes('חבר עכשיו:')) {
      e.preventDefault(); e.stopPropagation();
      window.openDirectToolConnect();
    }
  }, true);
})();
