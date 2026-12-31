(function(){
  if(window._globalMobileUxLoaded) return; window._globalMobileUxLoaded = true;
  var s = document.createElement("style"); s.id = "global-mobile-ux-tokens";
  s.textContent = "html, body { font-size: 16px !important; -webkit-text-size-adjust: 100%; }\n#gMod { padding: 10px !important; }\n#gMod button, .sys225-btn, #runBtn { min-height: 48px !important; font-size: 15.5px !important; border-radius: 12px !important; font-weight: 800 !important; }\n#gMod textarea { font-size: 15px !important; line-height: 1.5 !important; min-height: 180px !important; padding: 12px !important; border-radius: 12px !important; direction: ltr !important; text-align: left !important; }\n#gMod pre, #prOut { font-size: 14.5px !important; line-height: 1.5 !important; padding: 12px !important; border-radius: 12px !important; }\n#gMod select, #gMod input[placeholder*=\"Task ID\"], #gMod button[id*=\"ps\"], #gMod button[id*=\"diag\"] { display: none !important; }";
  (document.head || document.documentElement).appendChild(s);
  document.addEventListener("click", function(e){
    var b = e.target && e.target.closest("button");
    if(b && /חזרה לצאט|ESC/i.test(b.textContent || "")){
      var m = document.getElementById("gMod");
      if(m){ m.classList.remove("open"); m.style.display = "none"; }
      if(window._switchLifeOsView) window._switchLifeOsView("game");
    }
  }, true);
})();
