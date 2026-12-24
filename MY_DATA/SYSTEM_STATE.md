# AI Life OS - מצב מערכת ומפת דרכים
- **מטרת על:** מערכת ניהול חיים ועבודה אוטונומית בעלות 0 ש"ח, אגנוסטית לספקים (AI + Storage Providers), מוכנה להפצה כ-SaaS/מוצר.
- **הושלם:** שרת מקומי (ENGINE/server.js על פורט 3456), מבנה MY_DATA (01-04 + SECRETS + USER_PROFILE), אשף חיבור 3 שלבים בדשבורד.
- **הושלם:** הוספת `.clineignore`, `.clinerules`, שדרוג Smart Router מודולרי ב-`ENGINE/adapters/router.js` (Task Decomposition, Rolling Context Window, Auto-Fallback), ותיקון הזיות תאריך/שעה באמצעות הזרקת תאריך מדוייק מראש המכונה והנחיית זמן קשיחה.
- **הושלם (SYS-115):** יצירת `MY_DATA/PRODUCT_BIBLE.md` (SSOT), עדכון `.clinerules` לבדיקת ספר המוצר, ושדרוג `ENGINE/adapters/router.js` למצב `#PM` (Product Manager) עם הזרקת זיכרון מוצר מצומצם ופרומפט מנהל מוצר לפלט פרומפטים מוכנים ל-Cline.
- **הושלם (SYS-117):** הגדרת `.vscode/settings.json` (autoCompactThreshold 80000, autoApproveSettings maxRequests 25) ועדכון `.clinerules` להצעת New Task (+) במעבר מ-Plan ל-Act.

- **הושלם (SYS-118):** השלמת ניקוי מצב משתמש (הסתרת סוכן פיתוח וכפתורי ניהול באמצעות `.admin-only` והתאמת רשת `body.mode-user .main-grid`), הוספת חיווי שלבים ויזואלי בזמן אמת בצ'אט (`[1/3]` -> `[2/3]` -> `[3/3]`), והעברת נתיב גיבוי מערכת לתיקייה מקומית מאובטחת מחוץ לענן (`AI_LIFE_OS_BACKUPS`).
- **הושלם (SYS-119):** הסתרת כפתור `#PM` (`🎯 מצב מנהל מוצר`) ב-`mode-user` באמצעות הוספת מחלקת `.admin-only`.
- **הושלם (SYS-120):** שדרוג מודל ברירת המחדל בצ'אט ב-`router.js` מ-`flash-lite` למודל חזק מחובר (`llama-3.3-70b-versatile` / `gemini-2.5-pro`), הוספת הנחיות קשיחות נגד תשובות כלליות ובעד מענה חד ומעשי בעברית, והגדרת עומק תגובה ברירת מחדל ל-`משולב` (`tldr_full`) ב-`DASHBOARD.html`.
- **הושלם (SYS-121):** חיבור חיפוש רשת חי (`web_agent.js`) לשאילתות מזג אוויר/חדשות וסריקת תיקיית Google Drive מקומית אמיתית (`G:\האחסון שלי`) ב-`router.js`.
- **הושלם (SYS-122):** אוטומציה מלאה של "הסרט הנע" (#PM) — הוספת הנחיית פירוק משימות אטומיות והפקת בלוק `<QUEUE_TASK>` ב-`router.js`, וזיהוי הבלוק, ניקויו מהצ'אט והוספה אוטומטית למאגר המשימות (`TASKS_DB.json`) בסטטוס ממתין ב-`server.js`.
- **הושלם (SYS-123):** תיקון נתיב Windows עברי ב-`router.js` מ-`G:\האחסון שלי` ל-`G:/האחסון שלי` למניעת בעיות escape בתווים ואימות תקינות סריקת `scanLocalDrive()`.

- **הושלם (SYS-124):** תיקון פונקציית `scanLocalDrive()` ב-`router.js` עם Fallbacks והזרקת הודעות סטטוס מפורטות.
- **הושלם (SYS-125):** הטמעת סרגל רב-תפקידים (Founder Multi-Role Tabs: `#PM`, `#ARCH`, `#QA`, `#DEV`) בדשבורד (`DASHBOARD.html`, `dashboard.js`) ובמנתב החכם (`router.js`).
- **הושלם (SYS-127):** תיקון קריסת שרת ב-`ENGINE/adapters/router.js` (הוספת `const fs` ו-`const path` בראש הקובץ ומיטוב `scanLocalDrive()` לעומק 0/1 בלבד לתגובה מיידית).

- **הושלם (SYS-128):** יצירת `ENGINE/adapters/mcp_tools.js` (רישום כלים אוניברסלי ומפעיל MCP הכולל את `os_files_and_apps` עם מעקב atimeMs/mtimeMs ותוויות עבריות, `smart_home_webhook` ל-Home Assistant, ו־`web_search`), שדרוג מנתב החכם והשרת להפעלת כלים דינמיים ואכיפת פרסונה של עוזר אישי ביצועי (Executive Assistant) חד, חם ותכליתי.
- **הושלם (SYS-130):** הרחבת אשף חיבור 1-Click בדשבורד (`ENGINE/dashboard.js`) ובשרת (`ENGINE/server.js`) עם כרטיסיות חזותיות חדשות ל-Home Assistant ותיקייה מקומית מותאמת אישית.
- **הושלם (SYS-133):** הטמעת מנוע החלטות חכם לעלויות וביצועים (Cost-Performance & 429 Self-Healing) ב-`ENGINE/adapters/router.js` עם מעקב סטטוס ספקים, מנגנון Cooldown אוטומטי לשגיאות 429 וניתוב Failover דינמי לפי ביצועים.

- **מפת דרכים ארכיטקטונית (הבא בתור):**
- **הושלם (SYS-148):** תכנון ארכיטקטוני מקיף ל-Sovereign Virtual Enterprise & Life OS Doctrine (חוקת המערכת, ישויות אוניברסליות, בקרת גישה, וארגונים וירטואליים).
- **הושלם (SYS-153):** תיקון שגיאת תחביר (SyntaxError: Unexpected token else / duplicate identifiers) ב-`ENGINE/dashboard.js` אחרי יישום SYS-150, אימות `node --check` תקין והחזרת HTTP 200 מ-`localhost:3456`.
- **הושלם (SYS-150):** פיתוח והטמעה מלאה של מנוע ניהול ישויות וארגונים, הוספת קצה-ערף בשרת (`/api/vault-data`, `/api/org-structure`), ניקוי ממשק הדשבורד וניקוי גורף של אשפה ויזואלית, הטמעת סרגל צד ובוררי ארגון/צוות/תפקיד דינמיים, היסטוריית צ'אט מבודדת לכל תפקיד ב-`localStorage`, קנבס שיחה נקי בסגנון Google AI, וחלון "הכספת והשליטה שלי" (`showVaultModal`) עם Access Passports (1-Click Revoke), Engagement Dossiers, ו-SHA-256 Audit Log.

- [2026-12-21 02:30:00] הושלם (SYS-137): יישום Vertical Side-Rail ל-Quick Chips וניהול צ'אט דינמי.
- [2026-12-21 10:00:00] הושלם (SYS-143): תיקון פריסת לוח ניהול ב-DASHBOARD.html (השלטת Layout אנכי ב-`display: flex; flex-direction: column` וניקוי רכיבי כפילות).
- [2026-12-21 12:00:00] הושלם (SYS-145): ניקוי ממשק דשבורד: הסרת כפילויות, איחוד ה-sidebar-rail בתוך ה-Chat Card, והבטחת רינדור מיידי של ה-Quick Chips.

    3. Vertical Side-Rail Quick Chips & Chat Management (SYS-137 - הושלם).
    4. Zero-Knowledge Local Document Reader (SYS-138 - הושלם).
    5. Cloud Migration (SYS-139 - ממתין).
    6. Engineering Environments (SYS-140 - ממתין).

   3. כרטיסיות פתיחה מהירות למשתמש קצה (SYS-135).
   4. קורא מסמכים מקומי בשיטת Zero-Knowledge (SYS-134).

  1. מעבר לענן מודרני ב-0 ש"ח (GitHub + Cloudflare Workers / Vercel) לזמינות 24/7 מהנייד ללא תלות במחשב דלוק.
  2. ניהול סביבות הנדסי (DEV / TEST / PREPROD / PROD), תהליכי CI/CD אוטומטיים וערוצי גרסאות למשתמשים.

- [2026-12-17 14:42:55] Auto-Pilot bridge verified and active.

- [2026-12-20 19:30:00] Added `#toolWizardModal` container inside `DASHBOARD.html` and verified full integration with the 1-click preset cards grid (`Groq`, `Ollama Local`, `OpenAI`, `Google Gemini`, `Gmail/Drive`, `Custom`).
- [2026-12-20 20:00:00] Cleaned up duplicate `window.showWizard` functions in `ENGINE/dashboard.js`, ensuring only the single active 1-Click visual preset cards `window.showWizard` remains.
- [2026-12-20 21:15:00] Implemented modular Smart Router in `ENGINE/adapters/router.js` with Task Decomposition, Rolling Context injection, and Auto-Fallback across all configured AI providers.
- [2026-12-20 22:00:00] Upgraded Smart Router in `ENGINE/adapters/router.js` with strict Rolling Context Window (last 4 messages + memory/system summary) and robust multi-provider Auto-Fallback.
- [2026-12-20 22:30:00] Fixed date/time hallucinations in `ENGINE/adapters/router.js` by injecting authoritative local date/time and strict instruction at the top of every system context.
- [2026-12-20 23:00:00] Implemented modular automated local backup with rotation (`ENGINE/adapters/backup.js`) on server startup, added `MY_DATA/BACKUPS/` to `.gitignore`, and added hard security blocklist check in `ENGINE/adapters/github.js`.
- [2026-12-20 23:30:00] Deduplicated `MY_DATA/PROVIDERS.json` into 10 clean records with `connectionMethod` and `connectedAt`, implemented Smart Upsert matching in `ENGINE/server.js`, upgraded dashboard table with 3 distinct sections & method badges, and upgraded 1-Click Wizard (`showWizard`) to 6 preset cards with connected status badges.
- **הושלם (SYS-116):** הוספת בורר מצבים עליון (`👤 מצב משתמש` לעומת `🛠️ מצב יזם וניהול`), מצב משתמש נקי שמסתיר אלמנטים ניהוליים (`.admin-only`), כפתור `"הכלים שלי"`, וכפתור `#PM` מהיר למנהל מוצר בדשבורד.
- [2026-12-20 23:59:59] Created `MY_DATA/PRODUCT_BIBLE.md` and upgraded Smart Router (`ENGINE/adapters/router.js`) with `#PM` persona mode and streamlined context injection.
- [2026-12-21 00:30:00] Implemented Top Mode Switcher (`👤 מצב משתמש` vs `🛠️ מצב יזם וניהול`), End-User clean mode hiding `.admin-only`, My Tools modal, and `#PM` Product Manager toggle button in `ENGINE/DASHBOARD.html` and `ENGINE/dashboard.js`.

- [2026-12-21 02:00:00] Implemented `read_document_zero_knowledge` in `ENGINE/adapters/mcp_tools.js` (SYS-134) and integrated it into the Smart Router (`router.js`) for document summarization queries.
- [2026-12-21 02:15:00] Added 1-click Quick-Prompt chips to `ENGINE/DASHBOARD.html` and implemented `sendQuickPrompt()` in `dashboard.js` (SYS-135).


- [2026-12-21 03:00:00] הושלם (SYS-138): הטמעת אשף 1-Click אוטומטי (Trigger Wizard) למקרים של חוסר גישה לשירותים.
 - [2026-12-21 04:00:00] הושלם (SYS-139, SYS-140): תיקון מנגנון Restart בשרת Windows, שיפור סריקת קבצים אחרונים באמצעות ניתוח .lnk מקומי, וביסוס עמידות מנתב ה-AI למניעת "Failed to fetch" ושיפור ביצועי כלים.- [2026-12-21] הושלם (SYS-141): תיקון רגרסיית פריסה ב-DASHBOARD.html (Admin/User Mode CSS)
- [2026-12-21] הושלם (SYS-141): תיקון רגרסיית פריסה ב-DASHBOARD.html (Admin/User Mode CSS)
- [2026-12-21] הושלם (SYS-142): תיקון פריסת מסך: Vertical Side-Rail וסטיית סעיפים ב-DASHBOARD.html

- [2026-12-21 08:05:00] הושלם (SYS-147): תיקון וביסוס מנגנון אתחול השרת (Restart Logic) ב-Windows ב-ENGINE/server.js באמצעות ייבוא חסר של spawn מ-child_process.

## פרוטוקול הנדסה, בדיקות ובטיחות מערכת (Governance & QA Policy - 2026-12-24)
1. **איסור סגירה ללא אישור משתמש:** לעולם אין להעביר משימה או באג לסטטוס `הושלם` (`DONE`) ללא בדיקה ואישור מפורש של רני.
2. **מסלול פיתוח 7 תחנות:** `PM -> ARCH -> DEV -> QA -> SEC/PT -> OPS -> DONE`.
3. **חלוקת בדיקות אוטומטיות וידניות:**
   - **סיום DEV:** חובה להוסיף ולהריץ בדיקת פיצ'ר אוטומטית + רגרסיה מהירה דרך `ENGINE/test_runner.js` (`/api/tests/run`).
   - **שלב QA:** בדיקה ידנית של רני לוודא בהירות בעברית, נגישות וחוויית משתמש.
   - **שלב SEC/PT:** אימות סינון סודות (`SECRETS.json Redaction`), חסימת `Path Traversal` ורגרסיה מלאה (`7/7 PASS`).
   - **שלב OPS:** וידוא סנכרון לבראנץ' הפעיל `stable-v2-org`, תקינות שרת Safe Mode (`ENGINE/safe_mode_server.js`), וגיבוי מאומת (`ENGINE/backup_manager.js`).
4. **ניהול באגים:** כל תקלה או ממצא ב-QA או SEC/PT נפתח מיד כבאג (`BUG-XXX`) המקושר למשימת-האב וחוסם את סגירתה עד לתיקון מלא.

5. **מדיניות עיצוב אוורירי (Airy UI & Spacing Policy):** חובה לשמור על מראה אוורירי, פרופורציות מאוזנות ומרווחי נשימה (`gap >= 10px`, `margin/padding` ברורים) בכל סרגל וחלונית, ולמנוע צפיפות או הצמדה לקצוות המסך.

6. **ניהול תשתיתי מרכזי של הבדלי סביבות ועקרונות עיצוב (`ENGINE/env_theme_config.js`):**
   - **מעטפת סביבה בלבד** (מסגרת חיצונית, תגית `CLOUD`/`LOCAL`, וכפתור המעבר `Alt+S`) מנוהלת מרכזית: **`CLOUD` = כחול (`#38bdf8`)**, **`LOCAL` = כתום (`#f59e0b`)**, וכפתור המעבר בצבע **סביבת היעד**.
   - **כפתורי פעולה ראשיים (Action CTAs)** כגון `Apply Patch / Run Diagnostic` מוחרגים ממעטפת הסביבה ונשארים תמיד ב**ירוק פעולה (`#10b981`)**.
