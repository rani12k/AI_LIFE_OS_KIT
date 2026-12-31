(function(){
  if(window._globalMobileUxLoaded) return; window._globalMobileUxLoaded = true;
  var old = document.getElementById("global-mobile-ux-tokens"); if (old) old.remove();
  document.body.classList.remove("gl-game-only");

/* NO_KBD_ON_PASTE_BTN */
  document.addEventListener("click", function(e){
    var b = e.target && e.target.closest("button");
    if (b && /הדבק מהלוח/.test(b.textContent || "")) {
      setTimeout(function(){ if (document.activeElement) document.activeElement.blur(); }, 60);
    }
  }, true);
})();
