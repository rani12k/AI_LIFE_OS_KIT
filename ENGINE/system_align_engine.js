const fs = require('fs');
const path = require('path');

function runSystemAlignment(cwd) {
  const eng = path.join(cwd, 'ENGINE');
  const dataDir = path.join(cwd, 'MY_DATA');
  const dbPath = path.join(dataDir, 'TASKS_DB.json');
  const rawDb = JSON.parse(fs.readFileSync(dbPath, 'utf8').replace(/^\uFEFF/, ''));
  const list = Array.isArray(rawDb) ? rawDb : (rawDb.tasks || []);

  const readSafe = (rel) => { const p = path.join(cwd, rel); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; };
  const srv = readSafe('ENGINE/server.js');
  const html = readSafe('ENGINE/DASHBOARD.html');
  const dash = readSafe('ENGINE/dashboard.js');
  const sr = readSafe('ENGINE/system_runners_ui.js');
  const pr = readSafe('ENGINE/patch_runner_ui.js');
  const gate = readSafe('ENGINE/atomic_patch_gate.js');
  const cs = readSafe('ENGINE/conflict_scanner.js');

  const proofs = [
    { id: 'BUG-010', type: 'BUG', domain: 'באג מערכת', title: 'מניעת הפעלה אוטומטית של שיחה קולית ונעילה לחלון שיחה בלבד', check: () => html.includes('window._wakeEnabled = false') && !html.includes('startWakeListener(); }, 400)') },
    { id: 'BUG-011', type: 'BUG', domain: 'באג מערכת', title: 'תיקון חפיפות בסרגל העליון ובכפתורים הצפים של תפריט הצד במובייל', check: () => html.includes('g-clean-shell-lock') },
    { id: 'BUG-012', type: 'BUG', domain: 'באג מערכת', title: 'תיקון כפתור חזרה לצאט האדום (closeGModal) והטמעת System Runners בתפריט הצד', check: () => html.includes('md.style.display="none"') && html.includes('gSideRunnersBtn') },
    { id: 'BUG-013', type: 'BUG', domain: 'Patch Runner', title: 'תיקון העתקת תמונת צילום מסך במובייל (Share Sheet + תצוגה מקדימה + שמירת PNG)', check: () => pr.includes('_exportRunnerShot') },
    { id: 'BUG-014', type: 'BUG', domain: 'תשתית ו-Workflow (CORE)', title: 'אימות קבצים אמיתי ב-Patch Runner והפרדת EXECUTED מול VERIFIED/DONE', check: () => pr.includes('VERIFIED_FILES') },
    { id: 'BUG-015', type: 'BUG', domain: 'לוח משימות ואוטומציה', title: 'תיקון תצוגת כרטיס משימה במובייל וסינון מרובה משימות בפסיקים', check: () => dash.includes('qTerms') },
    { id: 'SYS-206', type: 'ADMIN', domain: 'תשתית ואבטחה (CORE)', title: 'הקמה אוטומטית של משימה ב-TASKS_DB.json עבור כל פאץ׳ שמורץ במערכת', check: () => gate.includes('START_LIFE_OS.') },
    { id: 'SYS-1756', type: 'ADMIN', domain: 'ממשק קולי ועוזרים', title: 'הקמת שער קולי אחוד (POST /api/voice/command) ותמיכת /?voice=1', check: () => srv.includes('/api/voice/command') && html.includes('g-voice-deeplink-handler') },
    { id: 'SYS-1757', type: 'ADMIN', domain: 'ממשק קולי ועוזרים', title: 'הטמעת אשף Voice & Assistants Onboarding בתשתית System Runners', check: () => sr.includes('Voice & Assistants Onboarding') },
    { id: 'SYS-1758', type: 'ADMIN', domain: 'תשתית ואבטחה (CORE)', title: 'חיבור שער ההרצה בענן למנוע atomic_patch_gate.js כולל Rollback ו-GitHub Sync', check: () => srv.includes('runAtomicPatch(script, process.cwd()') },
    { id: 'SYS-1759', type: 'ADMIN', domain: 'Patch Runner', title: 'צילום מסך מלא במובייל (כולל גלילה) ופקד צילום+תוצאות בראנר', check: () => pr.includes('_renderRunnerFullCanvas') && pr.includes('צילום + תוצאות') },
    { id: 'SYS-1760', type: 'ADMIN', domain: 'תשתית ו-Workflow (CORE)', title: 'הסרת נתיב כפול /api/apply-patch ולולאת Self-Healing אוטומטית בראנר', check: () => pr.includes('retryAttempt < 2') },
    { id: 'SYS-1761', type: 'ADMIN', domain: 'תשתית ואבטחה (CORE)', title: 'פירוט מלא של סיבות Conflict Guard Rollback לטובת תיקון עצמי', check: () => gate.includes('deepHealthIssues') && cs.includes("m[1].startsWith('api/')") },
    { id: 'SYS-1762', type: 'ADMIN', domain: 'תשתית ו-Workflow (CORE)', title: 'איחוד מוח הפיתוח הקטן (/api/dev-task) והזרקת הקשר קבצים אוטומטית', check: () => srv.includes('extraCtx') },
    { id: 'SYS-1763', type: 'ADMIN', domain: 'לוח משימות ואוטומציה', title: 'הוספת כפתור ביצוע אוטונומי בכל שורת משימה בלוח', check: () => dash.includes('window.runTaskAutonomous') },
    { id: 'SYS-1764', type: 'ADMIN', domain: 'תשתית ואבטחה (CORE)', title: 'הטמעת בדיקת עשן משולבת לממשק (ui-bundle-smoke.js) בשער האטומי', check: () => gate.includes('ui-bundle-smoke.js') },
    { id: 'SYS-1765', type: 'ADMIN', domain: 'מוח מערכת ולמידה', title: 'מנגנון זיכרון לקחים אוטומטי (LESSONS_LEARNED.json) למוח הקטן', check: () => srv.includes('LESSONS_LEARNED.json') },
    { id: 'SYS-1786', type: 'ADMIN', domain: 'חוויית משתמש ועיצוב (UX)', title: 'ניצול מסך מלא ורספונסיבי לחלון השיחה (Full-Bleed)', check: () => fs.existsSync(path.join(cwd, 'ENGINE/z_chat_ux_upgrade_ui.js')) },
    { id: 'SYS-1787', type: 'ADMIN', domain: 'חוויית משתמש ועיצוב (UX)', title: 'בלוקי קוד ברמת Claude Code עם שיגור ל-Patch Runner', check: () => fs.readFileSync(path.join(cwd, 'ENGINE/z_chat_ux_upgrade_ui.js'), 'utf8').includes('dispatchCodeToPatchRunner') },
    { id: 'SYS-1788', type: 'ADMIN', domain: 'אוטומציה ו-Workflow', title: 'WF-על: שיחה -> משימה -> טייס אוטונומי', check: () => fs.readFileSync(path.join(cwd, 'ENGINE/z_chat_ux_upgrade_ui.js'), 'utf8').includes('sys1788-wf-bar') },
    { id: 'SYS-1766', type: 'ADMIN', domain: 'חוויית משתמש ועיצוב (UX)', title: 'שדרוג LifeOSSlimList לתצוגת Adaptive Card רוחבית ללא חיתוך טקסט', check: () => dash.includes('lifeos-adaptive-card') },
    { id: 'SYS-1767', type: 'ADMIN', domain: 'חוויית משתמש ועיצוב (UX)', title: 'פאנל ניווט צדדי קבוע בדסקטופ (Persistent Split-View Sidebar)', check: () => html.includes('g-desktop-split-view') },
    { id: 'SYS-1768', type: 'ADMIN', domain: 'חוויית משתמש ועיצוב (UX)', title: 'תצוגת רשת דו-עמודתית בדסקטופ (lifeos-board-grid) לכרטיסי המשימות', check: () => dash.includes('lifeos-board-grid') },
    { id: 'SYS-1769', type: 'ADMIN', domain: 'חוויית משתמש ועיצוב (UX)', title: 'קיצור מקלדת גלובלי Ctrl+K / Cmd+K לחיפוש מהיר מכל מסך', check: () => dash.includes('_lifeosGlobalSearchBound') },
    { id: 'SYS-1770', type: 'ADMIN', domain: 'מוח מערכת ולמידה', title: 'סנכרון אוטומטי של קטלוג היכולות וגרף המוח החי לאחר כל שינוי', check: () => gate.includes('buildCapabilitiesCatalog(cwd)') },
    { id: 'SYS-1772', type: 'ADMIN', domain: 'חוויית משתמש ועיצוב (UX)', title: 'ניקוי שורשי של סרגל הכותרת (#gHead) ועקירת הזרקות כפולות', check: () => html.includes('g-master-header-css') && !html.includes('mainHead.insertBefore(buildNavBar') },
        { id: 'SYS-1780', type: 'ADMIN', domain: 'תשתית ו-Workflow (CORE)', title: 'מעגל WF סגור בין לוח המשימות, הטייס, הראנר והצ׳אט (LifeOSClosedLoop)', check: () => readSafe('ENGINE/pilot_ux_ui.js').includes('window.LifeOSClosedLoop') },
    { id: 'SYS-1779', type: 'ADMIN', domain: 'טייס אוטונומי ומשילות', title: 'חיווי הרצה אינטואיטיבי חי בקוקפיט הטייס + כפתור העתק לוג + מניעת כפילות לוג', check: () => readSafe('ENGINE/pilot_ux_ui.js').includes('pCopyLog') && (readSafe('ENGINE/pilot_ux_ui.js').match(/Live Execution Log/g) || []).length <= 1 },
    { id: 'SYS-1778', type: 'ADMIN', domain: 'תשתית ואבטחה (CORE)', title: 'איחוד מנוע הביצוע והאיכות של הטייס האוטומטי וה-Patch Runner (unified_code_executor.js)', check: () => fs.existsSync(path.join(eng, 'unified_code_executor.js')) && srv.includes('unified_code_executor.js') },
    { id: 'SYS-1775', type: 'ADMIN', domain: 'תשתית ואבטחה (CORE)', title: 'סיווג יכולות קצה מול תשתית + השבתת קול אוטומטי + החזרת כל כלי הניהול לתפריט הצד', check: () => html.includes('gSideAlignBtn') && html.includes('gSideDiagBtn') && srv.includes('/api/system/align') },
    { id: 'SYS-1774', type: 'ADMIN', domain: 'תשתית ואבטחה (CORE)', title: 'אכיפת חוזים דו-כיוונית (פתיחה מחדש אוטומטית ברגרסיה) + חוזה חלון דיאגנוסטיקה', check: () => (html.includes('openModelDiagnostics') || readSafe('ENGINE/pilot_ux_ui.js').includes('openModelDiagnostics')) && readSafe('ENGINE/system_align_engine.js').includes('reopened') },
        { id: 'SYS-1773', type: 'ADMIN', domain: 'תשתית ואבטחה (CORE)', title: 'הטמעת חוזה הגנת כותרת רוחבי וביקורת הוכחות תלת-שלבית במנוע יישור הקו', check: () => cs.includes('headerIssues') },
        { id: 'SYS-1771', type: 'ADMIN', domain: 'תשתית ואבטחה (CORE)', title: 'יכולת יישור קו רוחבי למערכת (System Alignment & Reconciliation Engine)', check: () => fs.existsSync(path.join(eng, 'system_align_engine.js')) }
  ];

  const reconciled = [];
  const reopened = [];
  const today = new Date().toISOString().split('T')[0];
  const nowIso = new Date().toISOString();

  for (const p of proofs) {
    if (p.check()) {
      const ex = list.find(x => x.id === p.id);
      if (ex) {
        if (ex.status !== 'הושלם' || ex.ownerRole !== 'DONE') {
          ex.status = 'הושלם'; ex.ownerRole = 'DONE'; ex.completedAt = ex.completedAt || nowIso;
          ex.resolution = 'אומת אוטומטית ע״י מנוע יישור הקו הרוחבי (System Alignment Engine).';
          reconciled.push(p.id);
        }
      } else {
        list.unshift({ id: p.id, type: p.type, domain: p.domain, title: p.title, priority: 'גבוה', date: today, completedAt: nowIso, status: 'הושלם', ownerRole: 'DONE', resolution: 'שוחזר ואומת מול הקוד הפעיל ע״י מנוע יישור הקו.' });
        reconciled.push(p.id);
      }
    } else {
      const ex = list.find(x => x.id === p.id);
      if (ex && ex.status === 'הושלם') {
        ex.status = 'בתהליך'; ex.ownerRole = 'QA'; delete ex.completedAt;
        ex.resolution = 'נפתח מחדש אוטומטית ע״י מנוע יישור הקו עקב כשל בבדיקת רגרסיה.';
        reopened.push(p.id);
      }
    }
  }

  fs.writeFileSync(dbPath, JSON.stringify(rawDb, null, 2), 'utf8');
  if (fs.existsSync(path.join(eng, 'capabilities_registry.js'))) { delete require.cache[require.resolve(path.join(eng, 'capabilities_registry.js'))]; require(path.join(eng, 'capabilities_registry')).buildCapabilitiesCatalog(cwd); }
  if (fs.existsSync(path.join(eng, 'living_brain_engine.js'))) { delete require.cache[require.resolve(path.join(eng, 'living_brain_engine.js'))]; require(path.join(eng, 'living_brain_engine')).syncLivingBrain(cwd); }
  const openTasks = list.filter(x => x && x.status !== 'הושלם' && x.status !== 'בוטלה' && x.status !== 'ארכיון');
  return { ok: true, reconciledCount: reconciled.length, reconciledIds: reconciled, reopenedCount: reopened.length, reopenedIds: reopened, totalTasks: list.length, openCount: openTasks.length, openIds: openTasks.map(x => x.id) };
}

module.exports = { runSystemAlignment };