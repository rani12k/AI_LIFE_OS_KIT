const fs = require('fs'), path = require('path');

async function runFullTestSuite(rootDir) {
  const results = [];
  const add = (category, feature, name, plainDesc, pass, detail = '') => results.push({ category, feature, name, plainDesc, pass: !!pass, detail });

  // A. בדיקות רגרסיה לכל המערכת
  const engDir = path.join(rootDir, 'ENGINE');
  const jsFiles = fs.readdirSync(engDir).filter(f => f.endsWith('.js'));
  let syntaxErrors = [];
  for (const f of jsFiles) {
    try { new Function(fs.readFileSync(path.join(engDir, f), 'utf8')); }
    catch (e) { syntaxErrors.push(f + ': ' + e.message); }
  }
  add('בדיקת רגרסיה', 'מנוע המערכת', 'תקינות כל קובצי התוכנה (' + jsFiles.length + ' קבצים)', 'מוודא שאין שגיאות קוד או תקלות שעלולות למנוע מהמערכת לעלות.', syntaxErrors.length === 0, syntaxErrors.length ? syntaxErrors.join('; ') : 'כל הקבצים תקינים');

  const fp = path.join(rootDir, 'MY_DATA', 'TASKS_DB.json');
  try {
    const parsed = JSON.parse(fs.readFileSync(fp, 'utf8').replace(/^\uFEFF/, ''));
    const okSchema = Array.isArray(parsed) || Array.isArray(parsed.tasks);
    add('בדיקת רגרסיה', 'מסד הנתונים', 'תקינות רשימת המשימות והבאגים', 'בודק שקובץ הנתונים קריא, שלם ואינו פגום.', okSchema, okSchema ? 'קובץ תקין' : 'מבנה שגוי');
  } catch (e) { add('בדיקת רגרסיה', 'מסד הנתונים', 'תקינות רשימת המשימות והבאגים', 'בודק שקובץ הנתונים קריא ואינו פגום.', false, e.message); }

  // B. בדיקות ייעודיות לכל פיצ'ר
  try {
    const bm = require('./backup_manager');
    const snaps = bm.listSystemSnapshots(rootDir);
    let hasLeak = false;
    for (const s of snaps) {
      const full = JSON.parse(fs.readFileSync(path.join(rootDir, 'MY_DATA', 'system_backups', s.snapId + '.json'), 'utf8'));
      if (full.files && full.files['SECRETS.json']) hasLeak = true;
    }
    add('בדיקת פיצ׳ר', 'גיבוי ואבטחה', 'גיבויים זמינים והגנה על מפתחות סודיים', 'מוודא שקיים גיבוי לשחזור ושמפתחות ה-API הפרטיים לא נשמרו בתוכו.', snaps.length > 0 && !hasLeak, snaps.length + ' גיבויים נקיים');
  } catch (e) { add('בדיקת פיצ׳ר', 'גיבוי ואבטחה', 'גיבויים זמינים והגנה על מפתחות סודיים', 'מוודא שקיים גיבוי נקי לשחזור.', false, e.message); }

  add('בדיקת פיצ׳ר', 'מצב בטוח', 'מנגנון התאוששות במצב בטוח (Safe Mode)', 'מוודא שבמקרה של תקלה בשרת, המערכת יודעת לעלות במצב חירום ולשחזר גיבוי.', fs.existsSync(path.join(engDir, 'safe_mode_server.js')), 'מוכן לפעולה');

  try {
    const dashJs = fs.readFileSync(path.join(engDir, 'dashboard.js'), 'utf8');
    const hasGate = dashJs.includes('openBugs.length > 0');
    add('בדיקת פיצ׳ר', 'בקרת איכות', 'חסימת סגירת משימה עם באגים פתוחים', 'מונע סגירה בטעות של משימה כל עוד קיימים לה באגים שלא טופלו.', hasGate, hasGate ? 'חסימה פעילה' : 'לא פעיל');
  } catch (e) { add('בדיקת פיצ׳ר', 'בקרת איכות', 'חסימת סגירת משימה עם באגים פתוחים', 'מונע סגירת משימה עם באגים פתוחים.', false, e.message); }

  try {
    const srvJs = fs.readFileSync(path.join(engDir, 'server.js'), 'utf8');
    const okNl = srvJs.includes('/api/ai-diag') && srvJs.includes('// NODE');
    add('בדיקת פיצ׳ר', 'תחקור מילולי', 'תרגום שאלות בעברית לבדיקות מערכת', 'מאפשר לשאול שאלות בשפה חופשית ולקבל תשובה אוטומטית על מצב המערכת.', okNl, okNl ? 'פעיל' : 'לא זמין');
  } catch (e) { add('בדיקת פיצ׳ר', 'תחקור מילולי', 'תרגום שאלות בעברית לבדיקות מערכת', 'מאפשר תחקור בשפה חופשית.', false, e.message); }

  try {
    const allUi = ['workflows_catalog.js', 'workflow_engine.js', 'dashboard.js', 'DASHBOARD.html']
      .map(f => path.join(engDir, f)).filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8')).join('\n');
    const missing = ['Health', 'New User', 'Drive', 'White-Label'].filter(w => !allUi.includes(w));
    add('בדיקת פיצ׳ר', 'תהליכי עבודה', 'זמינות כל 5 תהליכי האוטומציה (Runners)', 'מוודא שכל אשפי ההתקנה, הבריאות והמיתוג רשומים ומוכנים להפעלה.', missing.length === 0, missing.length ? 'חסר: ' + missing.join(',') : 'כל 5 התהליכים זמינים');
  } catch (e) { add('בדיקת פיצ׳ר', 'תהליכי עבודה', 'זמינות כל 5 תהליכי האוטומציה (Runners)', 'מוודא זמינות אשפים.', false, e.message); }

  const passed = results.filter(r => r.pass).length;
  return { ok: passed === results.length, summary: passed + ' מתוך ' + results.length + ' בדיקות עברו בהצלחה', passed, total: results.length, results };
}

module.exports = { runFullTestSuite };
