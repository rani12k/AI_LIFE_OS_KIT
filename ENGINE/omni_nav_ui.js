(function () {
  const NAV_ITEMS = [
    { id: 'chat',  label: '\ud83d\udcac \u05e6\u05f3\u05d0\u05d8', action: () => { if (window.closeGModal) window.closeGModal(); setActiveNav('chat'); } },
    { id: 'tasks', label: '\ud83d\udccb \u05de\u05e9\u05d9\u05de\u05d5\u05ea', action: () => { if (window.openGSection) window.openGSection('boardPanel', '\ud83d\udccb \u05dc\u05d5\u05d7 \u05de\u05e9\u05d9\u05de\u05d5\u05ea \u05d5\u05de\u05e1\u05e0\u05e0\u05d9\u05dd'); setActiveNav('tasks'); } },
    { id: 'patch', label: '\u26a1 Patch Runner', action: () => { if (window.openPatchRunnerModal) window.openPatchRunnerModal(''); setActiveNav('patch'); } },
    { id: 'drive', label: '\ud83d\udcc1 AI Drive', action: () => { if (window.openAiDriveModal) window.openAiDriveModal(false); setActiveNav('drive'); } },
    { id: 'tools', label: '\ud83d\udd0c \u05db\u05dc\u05d9\u05dd', action: () => { if (window.openGSection) window.openGSection('provPanel', '\ud83d\udd0c \u05e1\u05e4\u05e7\u05d9\u05dd \u05d5\u05d7\u05d9\u05d1\u05d5\u05e8 \u05db\u05dc\u05d9'); setActiveNav('tools'); } },
    { id: 'pilot', label: '\ud83e\udd16 \u05d8\u05d9\u05d9\u05e1', action: () => { if (window.openGSection) window.openGSection('govKpiStrip', '\ud83e\udd16 \u05d8\u05d9\u05d9\u05e1 \u05d0\u05d5\u05d8\u05d5\u05e0\u05d5\u05de\u05d9 \u05d5\u05de\u05e9\u05d9\u05dc\u05d5\u05ea'); setActiveNav('pilot'); } },
    { id: 'ha',    label: '\ud83c\udfe0 HA', action: () => { if (window.openGHa) window.openGHa(); setActiveNav('ha'); } }
  ];

  window.setActiveNav = function(activeId) {
    document.querySelectorAll('[data-omni-id]').forEach(btn => {
      const isCur = btn.dataset.omniId === activeId;
      btn.disabled = isCur;
      btn.style.background = isCur ? '#2563eb' : '#1e293b';
      btn.style.borderColor = isCur ? '#60a5fa' : '#475569';
      btn.style.color = isCur ? '#ffffff' : '#e2e8f0';
      btn.style.cursor = isCur ? 'default' : 'pointer';
      btn.style.fontWeight = isCur ? '700' : '500';
      btn.style.opacity = isCur ? '1' : '0.88';
    });
  };

  function buildNavBar(id) {
    const bar = document.createElement('div');
    bar.id = id;
    bar.style.cssText = 'display:flex !important;flex-wrap:wrap;gap:6px;align-items:center;margin:0 auto;';
    NAV_ITEMS.forEach(item => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'g-btn';
      b.dataset.omniId = item.id;
      b.style.cssText = 'display:inline-flex !important;padding:4px 11px;font-size:0.8rem;';
      b.textContent = item.label;
      b.onclick = item.action;
      bar.appendChild(b);
    });
    return bar;
  }

  function injectEverywhere() {
    const mainHead = document.getElementById('gHead');
    if (mainHead && !document.getElementById('gMainOmniNav')) {
      mainHead.insertBefore(buildNavBar('gMainOmniNav'), mainHead.lastElementChild || null);
    }
    
    const hero = document.getElementById('gHero');
    if (hero) hero.style.setProperty('display', 'none', 'important');

    // האזנה לסגירת מודאל (ESC או כפתור סגירה) להחזרת הסימון לכפתור הצ'אט
    const mod = document.getElementById('gMod');
    if (mod && !mod._gNavObs) {
      mod._gNavObs = true;
      new MutationObserver(() => {
        if (!mod.classList.contains('open')) window.setActiveNav('chat');
      }).observe(mod, { attributes: true, attributeFilter: ['class'] });
    }
    window.setActiveNav(mod && mod.classList.contains('open') ? 'patch' : 'chat');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(injectEverywhere, 150));
  else setTimeout(injectEverywhere, 150);
  setTimeout(injectEverywhere, 600);
})();