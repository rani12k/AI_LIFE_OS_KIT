(function(){
  if(window._globalMobileUxLoaded) return; window._globalMobileUxLoaded = true;
  var old = document.getElementById("global-mobile-ux-tokens"); if (old) old.remove();
  document.body.classList.remove("gl-game-only");
})();
