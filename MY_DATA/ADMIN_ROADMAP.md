# 🛠️ AI Life OS - דף ניהול מערכת ומפת דרכים (Admin Roadmap)

## ✅ שלב 1: מנוע מקומי בסיסי (הושלם)
- [x] הקמת שרת מקומי Node.js על פורט 3456 (ENGINE/server.js)
- [x] הפרדת מנוע (ENGINE) מנתונים וסודות (MY_DATA)
- [x] בניית דשבורד One Focal Point + אשף חיבור API Key של 3 שלבים
- [x] מנגנון זיכרון מבוסס קבצים (SYSTEM_STATE.md + CURRENT.md ב-4 תחומים)
- [x] כתיבה אוטומטית לקבצים ותיעוד ב-RUN_LOG.md

## 🔄 שלב 2: ליטוש ממשק וניהול משימות (בביצוע)
- [x] הקמת דף ניהול מרכזי (ADMIN_ROADMAP.md) והצגתו בדשבורד
- [ ] תיקון כיווניות טקסט מעורב עברית/אנגלית (unicode-bidi: plaintext)
- [ ] אפשרות סימון משימות כהושלמו ([x]) ישירות מתוך הדשבורד

## 🧱 שלב 3: פיצול מודולרי ואגנוסטיות לספקים (הבא בתור)
- [ ] שכבת הפשטה ל-Storage (storage-adapter.js): LocalFS / Google Drive / OneDrive / Dropbox
- [ ] שכבת הפשטה ל-AI (i-adapter.js): Gemini / OpenAI / Anthropic / Ollama (מקומי אופליין)
- [ ] ניתוב סוכנים חכם (Multi-Agent Router) לפי סוג משימה ותקציב

## ☁️ שלב 4: מעבר לענן, נייד וסביבות CI/CD (עתידי)
- [ ] העלאת ENGINE ל-GitHub פרטי (עם .gitignore ל-MY_DATA)
- [ ] פריסה לענן חינמי (Cloudflare Workers / Vercel) + PWA לנייד 24/7
- [ ] הקמת סביבות הנדסיות (DEV, TEST, PREPROD, PROD) וערוצי גרסאות למשתמשים

## 🚀 ספרינט אוטונומי (2026-12-17 14:46)
- [x] **משימה 1 (UI/UX):** וידוא סופי של הדשבורד (קישורים, כותרות, מסנן הצעות המשך ואייקון חיווי ב-dashboard.js).
- [ ] **משימה 2 (Core Router):** שדרוג ENGINE\adapters\router.js לניתוב חכם בין Groq/Gemini (קוד/ניתוח) לבין web_agent.js (חיפוש חי).
- [x] **משימה 3 (DevOps/Sync):** הוספת פקודת Auto-Sync אוטומטית לענף local-sync ב-GitHub בסיום כל עדכון.

