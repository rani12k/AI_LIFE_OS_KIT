(function() {
  if (window._lifeosGameLobbyLoaded) return;
  window._lifeosGameLobbyLoaded = true;
  window._glState = { view: "game", idx: 0, data: null };
  window._switchLifeOsView = function(mode) {
    window._glState.view = mode;
    var lb = document.getElementById("lifeosGameLobby"), st = document.getElementById("gStage");
    var ft = document.getElementById("taskInput") && document.getElementById("taskInput").closest("div");
    if (lb) lb.style.display = (mode === "game") ? "block" : "none";
    if (st) st.style.display = (mode === "chat") ? "" : "none";
    if (ft && ft.id !== "gStage") ft.style.display = (mode === "chat") ? "" : "none";
    var nav = document.getElementById("sys-225-manual-nav");
    if (nav) nav.querySelectorAll(".sys225-btn").forEach(function(b) { b.classList.toggle("active", b.id === ("nav-" + mode)); });
  };
  /* HOOK_NAV_AND_RENDER */

  var _bootTries = 0;
  var _bootIv = setInterval(function() {
    _bootTries++;
    if (document.getElementById("sys-225-manual-nav") || _bootTries > 30) {
      clearInterval(_bootIv);
      if (window._renderLifeOsLobby) window._renderLifeOsLobby();
      if (window._loadLifeOsLobby) window._loadLifeOsLobby();
    }
  }, 200);
})();
