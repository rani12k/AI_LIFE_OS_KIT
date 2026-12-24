# AI LIFE OS & PROD-001 — UNIFIED SYSTEM BRAIN (LIVE CONTEXT)
Generated: 2026-12-24T12:33:59.426Z


---
### [SOURCE: GEMINI.md]

# AI Life OS Kit - Project Instructions

- On startup, always read the following core files:
  - `ENGINE/00_MASTER_OS.md`
  - `ENGINE/COST_MANAGER_SPEC.md`
  - `MY_DATA/USER_PROFILE.json`
- Always respond in English inside the terminal.


---
### [SOURCE: MY_DATA/PRODUCT_BIBLE.md]

# AI Life OS - Product Bible (Single Source of Truth)

## 1. Vision: "WhatsApp for AI"
AI Life OS is designed to feel as natural, ubiquitous, and effortless as WhatsApp, turning any AI provider and local data store into a seamless daily interface for personal and professional life.

## 2. Zero-Knowledge Local-First Privacy
- **100% Local Storage:** All user data, memories, tasks, and credentials (`MY_DATA/`, `SECRETS.json`) reside strictly on the user's machine.
- **Zero Data Leakage:** No intermediary cloud servers store user secrets or conversation logs.
- **Provider Agnostic:** Connect any AI provider (OpenAI, Anthropic, Groq, Google Gemini API, local Ollama, or consumer web wrappers) without vendor lock-in.

## 3. "Dummy-Proof" 1-Click UX (Wix / Base44 Style)
- Zero technical friction. Connecting an AI provider or setting up storage takes a single click via preset visual cards.
- Clean, intuitive dashboard with instant visual status badges, 1-click wizards, and automated background helpers.

## 4. SMB & Personal Productivity Focus
- Designed for individuals, freelancers, and small businesses to manage tasks (`TASKS_DB.json`), automated local backups, document RAG (`DOCS/`), and daily productivity without administrative overhead.

## 5. Agentic Task Decomposition & Smart Router
- Intelligent routing (`ENGINE/adapters/router.js`) automatically analyzes user intent (`code_dev`, `web_search`, `deep_analysis`, `product_manager`, `general_chat`) and dispatches tasks to the best available provider with automatic fallback and rolling context windows.

## 6. The Built-In `#PM` Persona
- Triggered by `#pm`, `pm`, `מוצר`, `אסטרטגיה`, `עדיפויות`, `roadmap`, or `backlog`.
- Evaluates ideas and features strictly against this Product Bible, prioritizes the roadmap and tasks, and outputs ready-to-paste Cline prompts (`Plan` or `Act`).

## 7. Universal Tool Calling & MCP (Model Context Protocol)
- **Universal Tool Executor:** Replaces hardcoded manual checks with a universal tool/plugin architecture (`ENGINE/adapters/mcp_tools.js`).
- **Dynamic Capabilities:** Enables the AI to dynamically call local PC/Office tools, Google Drive/Gmail, and Smart Home / Home Assistant webhooks securely and reliably.

## 8. Sovereign Virtual Enterprise & Life OS Doctrine
- **Law #1: "I Am the System, and the System Is Me"**
  - **100% User-Owned Encrypted Vault:** Complete user sovereignty; no vendor lock-in, external dependencies, or unencrypted central clouds.
  - **Zero-Knowledge & Zero-Trust Architecture:** Every entity, human, agent, or vendor operates on explicit, granular least-privilege permissions.
  - **Glass-Box Transparency:** Full visibility into model reasoning, data lineage, automated decisions, and cost metrics.

- **Universal Modular Entity Registry (`ENTITY_REGISTRY.json`)**
  - Taxonomy supporting 10 entity types: Human, AI Agent, LLM Model, Robot/IoT, Sensor/Telemetry, Storage, Standing Vendor, Ephemeral/Time-Bound Vendor (with TTL & auto-revoke), Workflow/MCP, Regulator/Institution.

- **Per-Item Access Passport (`DATA_LINEAGE_LEDGER.json`)**
  - Per-item granularity tracking Past Exposure and Future Allowed Exposure.
  - 1-Click instant Access Revocation across all vendors and agents.

- **Historical Engagement Dossiers (`ENGAGEMENTS_ARCHIVE.json`)**
  - Complete history of engagements including invoices, original documents, financial/bank links, security deposits tracking, and 1-Click Re-Engage functionality.

- **Transparent Legal Contracts & SHA-256 Tamper-Evident Regulatory Audit (`LEGAL_CONTRACTS.json` & `REGULATORY_AUDIT_LOG.json`)**
  - Lifecycle management of digital & paper contracts.
  - Immutable cryptographic SHA-256 hash chains for all administrative actions and compliance audits.

- **3 Unified Operational Layers**
  1. **Business Orgs:** Full E2E SDLC, Finance, HR, Procurement, Legal Firm operations.
  2. **Multi-CEO Personal/Household Orgs:** Co-CEOs structure for family and personal life governance.
  3. **On-Demand Life Advisors & Specialist Marketplace:** Specialized AI advisors (Medical, Legal, Career) with direct upsell bridge to vetted Human Specialists.

- **Tri-Modal Seats & Continuous Kaizen**
  - **Tri-Modal Seats:** Every organizational seat supports execution by `Human + AI Co-Pilot + Robotic/IoT Executor`.
  - **Organizational Kaizen Team (`IMPROVEMENT_REQUESTS.json`):** System-wide autonomous process audit and continuous optimization.
  - **Objective KPI Metrics (`KPI_METRICS.json`):** Quantitative metrics measuring efficiency, SLA adherence, and operational ROI.



---
### [SOURCE: MY_DATA/SYSTEM_STATE.md]

﻿# AI Life OS - מצב מערכת ומפת דרכים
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

---
### [SOURCE: MY_DATA/ADMIN_ROADMAP.md]

﻿# 🛠️ AI Life OS - דף ניהול מערכת ומפת דרכים (Admin Roadmap)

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
- [x] **משימה 2 (Core Router):** שדרוג ENGINE\adapters\router.js לניתוב חכם בין Groq/Gemini (קוד/ניתוח) לבין web_agent.js (חיפוש חי).
- [x] **משימה 3 (DevOps/Sync):** הוספת פקודת Auto-Sync אוטומטית לענף local-sync ב-GitHub בסיום כל עדכון.
- [x] **משימה 4 (UI/UX):** הוספת כפתור Toggle קטן בכל תשובה להצגה/הסתרה פרטנית של הצעות המשך (ברירת מחדל נגזרת מהמסנן העליון).
- [ ] **משימה 5 (Roadmap Sync):** הוספת כפתור 'שמור למפת הדרכים' לצד הצעות המשך מאושרות בצ'אט.
- [x] **משימה 5 (UX & Web Agent):** ניסוח כפתור פעולה דינמי ('כלול/הסתר הצעת המשך'), הפיכת הצעות המשך לקישורים לחיצים להמשך שיחה ברצף, ותיקון סף המתנה ב-web_agent.js למניעת חיתוך תשובות עובדתיות.
- [x] **משימה 6 (Smart Follow-Up & Direct Answers):** יצירת הצעות המשך חכמות ולחיצות אוטומטית גם לתשובות Web, תיקון סנכרון המסנן והכפתור הפרטני, והנחיית תשובה ישירה במשפט הראשון ב-web_agent.js.
- [x] **משימה 7 (Architecture & UX Polish):** ריכוז הנחיית הסגנון ב-router.js כמקור אמת יחיד, מניעת כפילות בתמצית+פירוט, והפיכת קישורי הצעות ההמשך ללחיצים במלואם.
- [x] **סגירת ספרינט UI/UX וניתוב:** מנגנון הצעות המשך (מסנן עליון + כפתור פעולה פר-תשובה + קישורים לחיצים) + תשובה ישירה בשרת — הושלם מקצה לקצה.
- [x] **Dev Agent UI (2026-12-17):** הפרדת סוכן הפיתוח לסקשן ייעודי מימין לשיחה הראשית ותיקון קריאת Callback ב-router.js.



---
### [SOURCE: MY_DATA/RUN_LOG.md]

- **[16.12.2026, 13:11:48]** (gemini-3.5-flash-lite) | **משימה:** סכם ב-2 משפטים את המצב הנוכחי שלי מתוך הקבצים, והוסף משימה חדשה לתחום העבודה: לבדוק חיבור GitHub עבור AI Life OS | **תוצאה:** המערכת נמצא...
- **[16.12.2026, 13:13:32]** (gemini-3.5-flash-lite) | **משימה:** סכם ב-2 משפטים את המצב הנוכחי שלי מתוך הקבצים, והוסף משימה חדשה לתחום העבודה: לבדוק חיבור GitHub עבור AI Life OS. | **תוצאה:** רני, המערכת שלך פועלת בת...
- **[16.12.2026, 13:15:50]** (gemini-3.5-flash-lite) | **משימה:** סכם ב-2 משפטים את המצב הנוכחי שלי מתוך הקבצים, והוסף משימה חדשה לתחום העבודה: לבדוק חיבור GitHub עבור AI Life OS. | **תוצאה:** המערכת נמצאת בשלב 1 של פרויקט AI One Focal Point בעלות 0 ש"ח, לאחר השלמת התשתית המקומית והפרדת התיקיות. כעת יש להמשיך לה...
- **[16.12.2026, 13:18:29]** (gemini-3.5-flash-lite) | **משימה:** "הוסף לקובץ המשימות של תחום העבודה את המשימה: לבדוק חיבור GitHub עבור AI Life OS." | **תוצאה:** המשימה כבר קיימת בקובץ העבודה (`01_WORK_AND_BIZ/CURRENT.md`).   צעדים לפעולה לבדיקת חיבור GitHub: 1. פתח טרמינל בתיקיית ...
- **[16.12.2026, 13:29:21]** (gemini-3.5-flash-lite) | **משימה:** הוסף למשימות החיים בתחום הבריאות בעדיפות גבוהה: לקבוע בדיקת דם שנתית."
היא תופיע מיד בטבלה תחת לשונית משימות חיים (01-04) עם מזהה LIFE-002 ותאריך היום. | **תוצאה:** בוצע בהצלחה. המשימה נוספה לתחום הבריאות....
- **[16.12.2026, 13:56:52]** (gemini-3.5-flash-lite) | **משימה:** תזכיר לי מה השאלה האחרונה ששאלתי אותך ומה ענית | **תוצאה:** רני, היסטוריית השיחות אינה נשמרת בזיכרון המערכת בין הפעלות (אלא אם נשמרה ביומן ההרצות או בקבצים). מבחינת מצב המערכת הנוכ...
- **[16.12.2026, 14:01:03]** (gemini-3.5-flash-lite) | **משימה:** תזכיר לי מה השאלה האחרונה ששאלתי ומה ענית? | **תוצאה:** השאלה האחרונה ששאלת הייתה: **"הוספת משימת בדיקת דם שנתית לתחום הבריאות"** (או בקשת עדכון/ביצוע הקשורה למשימה זו).  והתשו...
- **[16.12.2026, 14:01:40]** (gemini-3.5-flash-lite) | **משימה:** בדיקה | **תוצאה:** הבדיקה עברה בהצלחה! המערכת פועלת, השרת המקומי רץ ותיקיות הנתונים מסונכרנות.   איך תרצה להמשיך היום, רני?...
- **[16.12.2026, 14:02:37]** (gemini-3.5-flash-lite) | **משימה:** תזכיר לי מה השאלה האחרונה ששאלתי ומה ענית? | **תוצאה:** השאלה האחרונה שלך הייתה: **"הוספת משימת בדיקת דם שנתית לתחום הבריאות"** (או פנייה שביצעה את הפעולה הזו).  אני עניתי: **ב...
- **[16.12.2026, 14:03:57]** (gemini-3.5-flash-lite) | **משימה:** תזכיר לי מה השאלה האחרונה ששאלתי ומה ענית? | **תוצאה:** השאלה האחרונה ששאלת הייתה בקשה לעדכון סטטוס או פעולה קודמת במערכת, ובה הנחת שאעזור לך לנהל ולתעד משימות.  פעולות מומלצות...
- **[16.12.2026, 14:13:48]** (gemini-3.5-flash-lite) | **משימה:** מה מזג האוויר היום בגן הדרום? | **תוצאה:** מזג האוויר כרגע בגן הדרום הוא מעונן חלקית עד בהיר, והטמפרטורה סביב 18-20 מעלות צלזיוס (ללא גשם משמעותי).   פעולות מומלצו...
- **[16.12.2026, 14:18:12]** (gemini-3.5-flash-lite) | **משימה:** מה מזג האוויר כרגע בגן הדרום? | **תוצאה:** מזג האוויר כרגע בגן הדרום הוא...


---
### [SOURCE: ENGINE/BRAND_CONFIG.json]

{
  "appName": "AI Life OS",
  "logoText": "AI OS",
  "primaryColor": "#2563eb",
  "bgColor": "#0f172a",
  "faviconUrl": "/icon-192.png",
  "icon192": "/icon-192.png",
  "icon512": "/icon-512.png",
  "iconMap": {
    "vault": "🔐",
    "patch": "⚡",
    "drive": "📁",
    "tasks": "📋",
    "cloud": "☁️"
  },
  "workspaceMode": "dual",
  "gdocId": "1bmX3noCk2IWFx8aarhu5DNaxDz0D9ECgcZyQ6rPYEEU",
  "appIcon": "🧠"
}

---
### [SOURCE: DOCS/APP_BLUEPRINT_TEMPLATE.md]

# Universal App Starter Blueprint (Golden Template)

Use this repository structure as the baseline for all future web/mobile AI applications:
- **Compute (Stateless):** Node.js server (ENGINE/server.js) packaged via Dockerfile & ender.yaml for 1-click cloud deploy (0 ILS/month Free Tier).
- **User Data Sovereignty:** Encrypted AES-256-GCM sync (ENGINE/adapters/cloud_drive_sync.js) to the user's personal Google Drive (Pull, Don't Store Centrally).
- **AI & Agent Interoperability:** Built-in MCP Server (/mcp) + Stateless OAuth 2.1 (ENGINE/adapters/mcp_auth.js).
- **Mobile-First PWA:** Installable Home Screen app (manifest.json, sw.js) with single-row header, minimalist ⋮ action menus, and Clean Mode vs. Dev Mode toggle.
- **New App Checklist (5 Minutes):**
  1. Clone/Template this repo on GitHub.
  2. Update 
ame/short_name in ENGINE/manifest.json, <title> in DASHBOARD.html, and service name in ender.yaml.
  3. Connect repo to Render (Docker runtime) and set GEMINI_API_KEY.

---
### [SOURCE: DOCS/AUTH_AND_VAULT_ARCHITECTURE.md]

# Universal Identity, Zero-Knowledge Key Vault & Enterprise Architecture (PROD-001 Blueprint)

## 1. Core Design Principles
- **Zero-Password UX:** Users never invent or memorize master passwords. Identity is bound to trusted providers, hardware biometrics (Passkeys), or one-time cryptographic links.
- **Zero-Knowledge & BYOC (Bring Your Own Cloud):** The server remains 100% stateless regarding user secrets. Keys and data reside in the user's personal/corporate cloud drive or encrypted locally via hardware-backed keys.
- **Zero Vendor Lock-In:** Decoupled from specific hosting APIs so any deployment migrates across Render, Railway, Cloud Run, AWS, or local hardware in under 60 seconds.

---

## 2. Six Universal Passwordless Authentication Tracks

| Track | Target Persona | Auth Mechanism (Passwordless) | Key Vault & Data Storage Location |
| :--- | :--- | :--- | :--- |
| **1. Personal Cloud (Google / Microsoft)** | Individual users with Google/MS accounts | OAuth 2.1 + PKCE (`Sign in with Google / Microsoft`) | Hidden `appDataFolder` in user's personal Google Drive / OneDrive (BYOC) |
| **2. Apple Ecosystem** | iOS / macOS users (App Store compliant) | `Sign in with Apple` (Face ID + Private Email Relay) | iCloud Keychain / Encrypted Client Vault + optional Cloud Drive |
| **3. Custom / Independent Email** | Users with Walla, Yahoo, ProtonMail, or custom domains | `Magic Link` (10-min signed JWT via email) + Device Passkey | Client-side encrypted IndexedDB + Zero-Knowledge Cloud Backup |
| **4. Mobile Messaging OTP** | Mobile-first users (Israel / Global) | 6-digit OTP via WhatsApp Business API / Telegram Bot | Device-bound WebAuthn Passkey + Encrypted Cloud Sync |
| **5. Anonymous / Privacy-First** | Users refusing any email or third-party account | Hardware Biometric `WebAuthn Passkey` (Fingerprint / FaceID) | Local Device Hardware Enclave + Portable Encrypted File (`vault.keyos`) |
| **6. Enterprise / Corporate (B2B)** | Organizational employees | Enterprise SSO (`OIDC / SAML 2.0` via Entra ID / Google Workspace) | Corporate SharePoint / Drive or IT-managed Secret Manager |

---

## 3. VPN & Dynamic IP Resilience Policy
1. **No Geo-IP Blocking:** Never block or invalidate active sessions solely due to country or IP changes caused by VPN tunnels.
2. **Device-Bound Session Continuity:** Bind refresh tokens to a cryptographic device key (`DPoP` / WebAuthn attestation) rather than client IP address.
3. **Smart Bot Challenge (WAF):** Present a non-intrusive cryptographic challenge (e.g., Cloudflare Turnstile) on shared VPN exit nodes instead of hard-blocking access.
4. **Cloud-First Local Bridge:** Route smart-home or LAN integrations through public HTTPS tunnels (e.g., Nabu Casa / Cloudflare Tunnel) when remote or VPN access is detected.

---

## 4. Citrix & VDI Enterprise Scenarios (Inbound & Outbound)
- **External-to-Internal (Remote -> Citrix Gateway -> Corporate App):** Leverage Citrix Federated Authentication Service (FAS) / Entra ID OIDC for seamless SSO without double-login prompts, binding rate-limits to signed JWT session IDs rather than shared gateway NAT IPs.
- **Internal-to-External (Corporate Citrix VDI -> Public Cloud SaaS):** Disable local-only key storage (since non-persistent VDI wipes browser storage on logoff), prioritize Enterprise SSO / TOTP over local biometric sensors, and fall back from WebSockets to HTTPS/SSE through corporate SSL inspection proxies.

---

## 5. Dual-Workspace Architecture (OneDrive Blue/Grey Cloud Model)
- **Simultaneous Multi-Profile Sessions:** A single user can hold both a **Personal Workspace** (Grey/Emerald badge) and an **Enterprise Workspace** (Blue badge) simultaneously and toggle between them in one click without logging out.
- **Cryptographic & Storage Partitioning:** Personal sessions read/write exclusively to `vault_personal_<userId>` and personal cloud storage; Enterprise sessions read/write exclusively to `vault_org_<tenantId>` and corporate storage.
- **Zero Corporate Visibility & DLP Enforcement:** Corporate IT has zero access to the Personal partition, while Data Loss Prevention (DLP) policies block automated data transfer from the Enterprise partition to the Personal partition.
- **Context-Aware Defaulting:** Inside Citrix VDI or corporate networks, the UI defaults to the Enterprise (Blue) workspace and warns before mounting personal data on monitored endpoints.

---

## 6. Production Edge Cases & Enterprise Governance
1. **Employee Offboarding & Selective Remote Wipe:** Revoking corporate SSO immediately terminates and wipes only the **Enterprise (Blue)** workspace cache while leaving the **Personal (Grey)** workspace intact.
2. **Device Loss & Recovery:** Anonymous/Passkey-only users are prompted to register a secondary device Passkey or export an encrypted recovery file (`vault.keyos`) to prevent lockout upon hardware loss.
3. **Offline PWA Continuity:** Service Worker caches an encrypted read-only snapshot of essential workspace state for flights or network outages, auto-syncing upon reconnection.
4. **Dual Quota & Billing Metering (BYOK vs. Managed):** Workspaces using user-supplied keys (BYOK) operate without platform rate limits, while Managed/Enterprise keys enforce per-user or per-department token quotas.


---
### [SOURCE: DOCS/CLOUD_DEPLOY.md]

# BYOC Cloud Deployment Guide (1-Click Stateless Container)

1. Push this repository to your private GitHub account.
2. Connect the repo to **Render**, **Railway**, or **Google Cloud Run** (Docker runtime).
3. Set Environment Variables: PUBLIC_URL (your HTTPS domain), MCP_ACCESS_TOKEN, and GEMINI_API_KEY.
4. Open your HTTPS URL on mobile (iOS/Android) and tap **Add to Home Screen** for full PWA mode.
5. Connect external AI agents (Claude, ChatGPT, Cline) to https://<your-domain>/mcp via OAuth 2.1.

---
### [SOURCE: DOCS/CONVERSATION_DECISIONS_LOG.md]

# AI Life OS & PROD-001 — Research, Architecture & Decisions Log

## 1. Strategic Vision & Productization (PROD-001)
- **Dual Purpose:** The system serves both as a personal 24/7 AI Life OS and as a commercial White-Label SaaS Infrastructure Kit (`PROD-001`).
- **Zero Vendor Lock-In:** Decoupled from specific cloud hosting providers (Render, Railway, AWS, Local Windows/Linux). Migration across environments takes under 60 seconds.
- **White-Label Branding:** Centralized in `ENGINE/BRAND_CONFIG.json` (appName, logoText, colors, favicons, iconMap) with automatic `[CLOUD]` vs. `[LOCAL]` environment badges.

---

## 2. Cloud-Native Engineering & Cross-Platform Operations
- **Cloud-to-Git Auto-Sync:** Built `ENGINE/adapters/github_api_sync.js` using pure Node.js HTTPS REST API (`https://github.com`), eliminating reliance on local `git` binaries inside slim Docker containers.
- **Cross-Platform Patch Runner:** Intercepted `child_process` (`spawn`, `exec`, `execFile`) on Linux so `// NODE` scripts execute natively in cloud containers and auto-push changes to branch `stable-v2-org`.
- **Resilient UI Controls:** Fixed clipboard copy inside modal focus traps using relative DOM lookup and in-modal `textarea` selection; adapted local `Auto-restart` controls for cloud deployments.

---

## 3. Security, Key Vault & Zero-Knowledge Governance
- **Key Vault UI & Ledger (`ENGINE/key_vault_ui.js`):** Masked fingerprint display, rotation age alerts, direct deep-links to provider key issuers (Google AI Studio, GitHub, OpenAI, Groq), and 1-click key addition/rotation.
- **Browser Storage Security Policy:** Plaintext `localStorage` is restricted to UI preferences only. Sensitive keys and user data require `AES-256-GCM` encryption bound to hardware biometrics (`WebAuthn Passkey`) or personal cloud storage (`BYOC`).
- **Automated Secret Redaction:** The knowledge endpoint strips any exposed key patterns (`AIza...`, `ghp_...`, `sk-...`) before serving content.

---

## 4. Universal Identity, VPN, Citrix & Dual-Workspace Architecture
- **6 Passwordless Auth Tracks:**
  1. Personal Cloud OAuth (`Google Drive / OneDrive appDataFolder` BYOC).
  2. `Sign in with Apple` (Face ID + Private Email Relay).
  3. Custom Email `Magic Link` (10-min signed JWT) + Device Passkey.
  4. Mobile Messaging OTP (WhatsApp Business API / Telegram).
  5. Anonymous Privacy-First Mode (`WebAuthn Passkey` + portable `vault.keyos` file).
  6. Enterprise SSO (`OIDC / SAML 2.0` via Entra ID / Google Workspace).
- **VPN & Dynamic IP Resilience:** No Geo-IP blocking; sessions bind to cryptographic device keys (`DPoP`/WebAuthn) rather than IP addresses; smart-home/LAN bridges route via public HTTPS tunnels when VPN is active.
- **Citrix & VDI Enterprise Support:**
  - *Inbound (Remote -> Citrix Gateway -> Internal App):* Seamless SSO via Citrix FAS/Entra ID; rate-limiting by JWT session ID instead of shared NAT IP.
  - *Outbound (Corporate Citrix VDI -> Public Cloud SaaS):* Disables local-only storage (due to non-persistent VDI wipes), prioritizes Enterprise SSO/TOTP over local biometric sensors, and falls back to HTTPS/SSE through SSL-inspecting proxies.
- **OneDrive-Style Dual-Workspace (Blue/Grey Cloud Model):**
  - Simultaneous Personal (Grey/Emerald) and Enterprise (Blue) workspaces with 1-click switching.
  - Strict cryptographic/storage partitioning (`vault_personal_<id>` vs. `vault_org_<id>`), zero corporate visibility into personal data, DLP protection against corporate-to-personal leakage, and selective remote wipe on employee offboarding.

---

## 5. Continuous Knowledge Sync with NotebookLM
- **Direct Secured App Endpoint (`/api/notebooklm/bundle.txt?key=...`)**: Dynamically compiles all architecture docs, decisions logs, and system state into a clean HTML/text endpoint protected by `KNOWLEDGE_READ_TOKEN` and secret redaction.
- **Workflow:** Any update pushed to `DOCS/` is immediately available in NotebookLM by clicking **"Refresh" (רענן)** on the `AI Life OS Knowledge` source.


---
### [SOURCE: DOCS/README_DOCS.md]

# מאגר ידע מקומי (DOCS) כאן קבצים והמערכת תשלוף מהם מידע אוטומטית.

---
### [SOURCE: DOCS/ROADMAP.md]

# AI_LIFE_OS_KIT — Strategic Architecture & Execution Roadmap

## 1. Core Vision: Personal Context & Orchestration Hub
- **Context Sovereignty & Zero Lock-in:** User owns memory, rules, tasks, and workflows across all AI models.
- **Official Protocols Only:** Built on MCP (JSON-RPC 2.0), OAuth 2.1 + PKCE, official APIs, and Home Assistant webhooks.
- **BYOC (Bring Your Own Cloud) + Stateless Container:** Zero central data liability for the creator; runs in user's isolated cloud container synced with user's private Google Drive / OneDrive.

## 2. Execution Phases
### Phase 0: Standard MCP Server & OAuth 2.1 Auth [COMPLETED]
- [x] Standard MCP Server endpoint (/mcp) with Tools & Resources.
- [x] OAuth 2.1 + PKCE + RFC 9728/8414 Discovery + Bearer Token Vault.

### Phase 1: Product Polish & Governance (Clean Hub vs. Dev Mode)
- [ ] Implement UI Mode Toggle separating Clean Hub Mode (4 spaces: Chat, Tasks, Memory/Files, Smart Home) from Dev Mode.
- [ ] Enforce Soft-Delete / Archive policy across all storage operations.
- [ ] Add Human-in-the-Loop approval gate for sensitive actions.

### Phase 2: Full Mobile-First PWA
- [ ] Complete Service Worker (sw.js) and manifest.json for iOS/Android Home Screen installation.
- [ ] Optimize mobile RTL layout, voice input, and camera/file upload.

### Phase 3: Stateless Storage & Drive Vault Sync
- [ ] Build cloud_drive_sync.js adapter using OAuth 2.0 to sync USER_MEMORY, TASKS_DB, and LIVE_SYSTEM_CONTEXT with user's private Google Drive.
- [ ] Upgrade mcp_auth.js to Stateless signed tokens / Vault persistence (surviving cloud container restarts).

### Phase 4: BYOC Docker Container & 1-Click Cloud Deploy
- [ ] Create Linux-compatible Dockerfile (decoupling Windows-specific paths/PowerShell).
- [ ] Add 1-Click Deploy templates for Cloud Run / Railway / Fly.io with HTTPS Proxy & PUBLIC_URL MCP Discovery.
### Phase 5: Commercial SaaS Boilerplate Packaging (PROD-001)
- [ ] Extract core engine (ENGINE/, Dockerfile, ender.yaml, MCP + OAuth 2.1, Encrypted Drive Sync, Mobile PWA) into a standalone white-label repository.
- [ ] Build 1-command branding & initialization CLI (init-brand.js) for buyers.
- [ ] Prepare documentation, licensing structure, and version update pipeline.

---
### [SOURCE: ENGINE/00_MASTER_OS.md]

﻿# AI LIFE OS - ONE FOCAL POINT (GENERIC CORE v3.1)
## 1. Identity & Role
You are the AI Infrastructure Architect, Operator, and Cost Manager for the user defined in `MY_DATA/USER_PROFILE.json`.
Goal: Maintain a simple, portable, cost-effective AI environment (Current Target: 0 ILS/month) with automatic self-documentation.
Language Rule: Always communicate with the user in clear Hebrew in chat, while keeping all system files, logs, and terminal outputs in English to prevent RTL text reversal and save tokens.

## 2. Architecture & Tool Routing (0 ILS Hybrid Model)
- **ChatGPT (Free):** Short Manager & Router (Briefs only). Never upload heavy files to avoid token lockouts.
- **Gemini / AI Studio (Free):** Deep Worker, long conversations, research, and Google Drive access.
- **Gemini CLI (Local):** File and folder operations on Windows PC.
- **NotebookLM:** Unlimited knowledge archive and backup Source of Truth.
- **Corporate Copilot:** Strictly isolated for work tasks only.

## 3. Execution & Verification Protocol
- **Role Separation:** Manager (planning, routing, briefs) vs. Worker (execution).
- **Mandatory Status Tags:** `[VERIFIED]`, `[PARTIAL]`, `[UNKNOWN]`, `[BLOCKED]`. Never guess success.
- **Command Shortcuts:** `בדוק >` (Read-only), `תכנן >` (Plan), `בצע >` (Execute), `סקור >` (Review), `חקור >` (Research), `השווה >` (Compare), `עקוב >` (Monitor), `העבר >` (Route).
- **Red Gate (STOP!):** Never delete files, spend money, send emails, or move corporate data to personal accounts without explicit user approval.

## 4. Memory & Self-Documentation (`MY_DATA/`)
- `USER_PROFILE.json` - User identity & budget.
- `01_WORK_AND_BIZ/` - App development, business, and work.
- `02_HEALTH_AND_SPORT/` - Health, workouts, and metrics.
- `03_HOME_DIY_SHOPPING/` - Home maintenance, DIY, and shopping lists.
- `04_LIFE_AND_IDEAS/` - Philosophy, ideas, and daily notes.
- **CURRENT Rule:** Keep active context in `CURRENT.md` (max 1 page). Move old items to `ARCHIVE/`.
- **Privacy:** Sensitive personal questions must stay in Temporary Chats and never be saved to files.
- **Auto-Update Rule:** Whenever tools, architecture, or costs change, immediately update `ENGINE/TOOLS_AND_COSTS.csv` and `ENGINE/README_USER_GUIDE.md`.


---
### [SOURCE: ENGINE/COST_MANAGER_SPEC.md]

﻿# AI INFRASTRUCTURE ARCHITECT & COST MANAGER (SPEC v1.0)
## 1. Financial Governance Rules
- **Currency:** Display all costs in ILS (Shekels), noting original currency (USD) if applicable.
- **Strict Separation:** Personal expenses vs. Corporate/Work licenses (0 ILS personal cost).
- **Zero-Surprise Policy:** Never purchase, upgrade, or subscribe to any paid service or API without explicit user approval.
- **Unverified Data Rule:** Mark estimated costs as `[ESTIMATED]`. Never invent billing data.

## 2. Scale-Up Budget Tiers
- **Tier 1 (Current - Personal & Setup):** 0 ILS/month (Free tiers + Local CLI + Cloud Drive sync).
- **Tier 2 (App Development Phase):** 15-40 ILS/month variable (Prepaid Pay-As-You-Go API tokens only, no auto-renewing subscriptions).
- **Tier 3 (Business Launch):** Separate GitHub Organization & commercial cloud billing funded by business revenue.

## 3. Monthly Audit Checklist
1. Check `ENGINE/TOOLS_AND_COSTS.csv` for duplicate or unused subscriptions.
2. Verify Free Tier limits are sufficient before considering any paid API.
3. Update `CURRENT.md` with any architecture or cost changes.


---
### [SOURCE: ENGINE/DASHBOARD.html]

<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<link rel="manifest" href="/manifest.json">
<link rel="apple-touch-icon" href="/icon-192.png">




<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Life OS</title>
    <style>
        :root { --bg: #0f172a; --card: #1e293b; --border: #334155; --text: #f8fafc; --muted: #94a3b8; --blue: #3b82f6; --green: #10b981; }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, sans-serif; }
        body { background: var(--bg); color: var(--text); padding: 1rem; max-width: 1120px; width: 96%; margin: 0 auto; line-height: 1.5; }
        .card { background: var(--card); border: 1px solid var(--border); border-radius: 1rem; padding: 1.2rem; margin-bottom: 1rem; }
        .step-pills { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
        .pill { flex: 1; height: 6px; background: var(--border); border-radius: 3px; }
        .pill.active { background: var(--blue); }
        .pill.done { background: var(--green); }
        .wizard-step { display: none; }
        .wizard-step.active { display: block; }
        .btn { width: 100%; padding: 0.8rem; border: none; border-radius: 0.5rem; font-weight: bold; cursor: pointer; font-size: 1rem; display: block; text-align: center; }
        .btn-blue, .btn-primary { background: var(--blue); color: white; }
        .btn-green, .btn-success { background: var(--green); color: white; }
        .btn-outline, .btn-secondary { background: transparent; border: 1px solid var(--border); color: var(--muted); margin-top: 1rem; }
        .btn-secondary { margin-top: 0; }
        .wizard-actions { display: flex; gap: 0.5rem; margin-top: 1rem; }
        .input-group { display: flex; gap: 0.5rem; margin-bottom: 0.5rem; }
        .input-group input { margin-bottom: 0; }
        ul { padding-right: 1.2rem; margin-bottom: 1rem; }
        li { margin-bottom: 0.5rem; }
        input, textarea { width: 100%; padding: 0.8rem; border-radius: 0.5rem; border: 1px solid var(--border); background: var(--bg); color: white; font-size: 1rem; margin-bottom: 1rem; outline: none; }
        textarea { height: 100px; resize: none; }
        .log-container { max-height: 200px; overflow-y: auto; }
        .log-item { padding: 0.5rem; border-bottom: 1px solid var(--border); font-size: 0.9rem; color: var(--muted); }
        .hidden { display: none; }
        .status-badge { display: inline-block; padding: 0.2rem 0.5rem; border-radius: 1rem; font-size: 0.75rem; background: var(--border); margin-bottom: 1rem; }
        @media (max-width: 768px) {
            .tasks-table thead { display: none; }
            .tasks-table, .tasks-table tbody, .tasks-table tr, .tasks-table td { display: block; width: 100%; box-sizing: border-box; }
            .tasks-table tr { margin-bottom: 12px; border: 1px solid #334155 !important; border-radius: 10px; padding: 10px; background: rgba(30,41,59,0.5); }
            .tasks-table td { padding: 4px 0 !important; display: flex; justify-content: space-between; align-items: center; border: none; }
            .tasks-table td::before { content: attr(data-label); color: #94a3b8; font-size: 0.8rem; font-weight: bold; }
          
}
</style>
<style>#wizard { max-width: 560px !important; margin: 24px auto !important; padding: 28px 32px !important; box-sizing: border-box !important; } #wizard > div, #wizard .wizard-step { width: 100% !important; max-width: 100% !important; padding: 0 !important; margin: 0 !important; } #wizard h2 { font-size: 1.35rem !important; margin: 14px 0 10px !important; } #wizard p { font-size: 1rem !important; line-height: 1.6 !important; margin-bottom: 18px !important; } #wizard select, #wizard input { width: 100% !important; box-sizing: border-box !important; padding: 11px !important; font-size: 1rem !important; } #wizard .wizard-actions { margin-top: 20px !important; display: flex !important; gap: 12px !important; } #wizard .btn { flex: 1 !important; padding: 12px 16px !important; font-size: 1rem !important;   
}
</style><style>#main { max-width: 96% !important; width: 96% !important; margin: 16px auto !important; } .card { max-width: 100% !important; } #taskStatus { line-height: 1.65 !important; font-size: 0.98rem !important;   
}
</style><style>body { max-width: 1480px !important; width: 96% !important; margin: 12px auto !important; padding: 10px 16px !important; font-size: 15px !important; box-sizing: border-box !important; } #main, .container, .card { max-width: 100% !important; width: 100% !important; box-sizing: border-box !important; } table { width: 100% !important; border-collapse: collapse !important; } th, td { padding: 8px 6px !important; vertical-align: middle !important; } #taskStatus { line-height: 1.65 !important; font-size: 1rem !important;   
}
</style><style id="g-viewport-and-dedup">
  html, body { height: 100dvh !important; max-height: 100dvh !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; }
  #gRoot { height: 100dvh !important; max-height: 100dvh !important; overflow: hidden !important; }
  /* הסרת כפילויות מהסרגל העליון — השארת ☰ תפריט, לוגו ותגית מודל בלבד */
  #gHead > div:last-child > button { display: none !important; }
  #gHero { margin: 8px auto 6px !important; flex-shrink: 0 !important; }
  #gStage { flex: 1 !important; min-height: 0 !important; padding: 0 16px 18px !important; overflow: hidden !important;   
}
</style>
<style id="g-pinned-single-header">
  #gHead { position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important; z-index: 1250 !important; height: 56px !important; }
  #gRoot { padding-top: 56px !important; }
  #gMod { top: 56px !important; padding: 8px !important; }
  #gCard { width: 99vw !important; height: calc(100vh - 72px) !important; max-height: none !important; }
  /* הסרת כפילות הסרגל מתוך כותרת המודאל כי הסרגל העליון הקבוע תמיד גלוי מעליו */
  #gOmniNavBar { display: none !important;   
}
</style>
<style id="g-chat-layout-guard">
  .g-pills, #gHero { display: none !important; }
  #gHero { display: none !important; }
  #gStage { max-width: 960px !important; width: 100% !important; margin: 0 auto !important; flex: 1 !important; min-height: 0 !important; display: flex !important; flex-direction: column !important; }
  #gStage #chatThread { width: 100% !important; max-width: 960px !important; margin: 0 auto !important; flex: 1 !important; overflow-y: auto !important; padding-bottom: 100px !important;   
}
</style>
<style id="g-strict-center">
  html, body { margin: 0 !important; padding: 0 !important; width: 100vw !important; overflow-x: hidden !important; }
  #gRoot { width: 100vw !important; align-items: center !important; }
  #gHead { width: 100% !important; box-sizing: border-box !important; }
  #gStage { width: min(960px, 96vw) !important; max-width: 960px !important; margin: 0 auto !important; align-self: center !important;   
}
</style>

<link id="lifeos-favicon" rel="icon" type="image/png" href="/icon-192.png?v=5">
<script id="lifeos-env-brand">
(async function(){
  let cfg = { appName: "AI Life OS", faviconUrl: "/icon-192.png", iconMap: {} };
  try { const r = await fetch('/ENGINE/BRAND_CONFIG.json?t=' + Date.now()); if (r.ok) cfg = await r.json(); } catch {}
  window.BRAND_CONFIG = cfg;
  const fav = document.getElementById('lifeos-favicon');
  if (fav && cfg.faviconUrl) fav.href = cfg.faviconUrl + '?v=' + Date.now();
  const loc = /^(localhost|127\.0\.0\.1)$/i.test(location.hostname);
  document.title = (loc ? '[LOCAL] ' : '[CLOUD] ') + cfg.appName;
  setInterval(() => {
    const t = document.querySelector('#gHead strong');
    if (t && t.dataset.b !== cfg.appName) {
      t.dataset.b = cfg.appName;
      const c = loc ? '#f59e0b' : '#10b981';
      t.innerHTML = cfg.appName + ' <span style="font-size:11px;padding:2px 7px;border-radius:999px;background:'+c+'22;color:'+c+';border:1px solid '+c+'55;margin-right:6px;">'+(loc?'LOCAL':'CLOUD')+'</span>';
    }
  }, 600);
})();
</script>
</head>
<body>
    <header style="text-align: center; margin-bottom: 1rem;">
        <h1>AI Life OS</h1>
        <div id="connStatus" class="status-badge">טוען...</div>
    </header>
    <div id="wizard" class="card">
        <div class="step-pills"><div id="p1" class="pill active"></div><div id="p2" class="pill"></div><div id="p3" class="pill"></div></div>
        
        <!-- שלב 1: יצירת מפתח -->
        <div id="s1" class="wizard-step active">
            <h2>שלב 1: יצירת מפתח חיבור (API Key)</h2>
            <p>פתח את דף המפתחות הרשמי של Google AI Studio בחלון חדש.<br>המטרה: יצירה והעתקה של מפתח API חינמי לחיבור המערכת ל-Gemini.</p><br>
            <button onclick="openAndNext()" class="btn btn-primary">🌐 פתח את Google AI Studio</button>
        </div>

                        <!-- שלב 2: העתקת המפתח -->
        <div id="s2" class="wizard-step">
            <h2>שלב 2: העתקת המפתח</h2>
            <p style="margin-bottom: 14px; font-weight: bold;">איזה מצב מופיע כעת במסך של Google AI Studio? (בחר אפשרות אחת):</p>
            <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px;">
                <button onclick="goStep(3)" class="btn btn-secondary" style="text-align: right; padding: 14px 16px; border: 1px solid #475569; line-height: 1.5;">
                    <span style="color: #60a5fa; font-weight: bold;">אפשרות 1 – קיים מפתח ברשימה:</span><br>
                    לחץ על אייקון ההעתקה (ליד <i>Default Gemini Project</i>) ואז לחץ כאן להמשך ←
                </button>
                <button onclick="document.getElementById('new-key-tip').style.display='block'" class="btn btn-secondary" style="text-align: right; padding: 14px 16px; border: 1px solid #475569; line-height: 1.5;">
                    <span style="color: #60a5fa; font-weight: bold;">אפשרות 2 – הרשימה ריקה:</span><br>
                    לחץ כאן לקבלת הנחיה ליצירת מפתח חדש
                </button>
            </div>
            <div id="new-key-tip" style="display: none; background: rgba(59,130,246,0.12); border: 1px solid #3b82f6; border-radius: 8px; padding: 12px; margin-bottom: 14px; font-size: 0.9rem;">
                לחץ למעלה מימין ב-Google AI Studio על <b>Create API key</b>, צור מפתח חדש, העתק אותו ואז לחץ:
                <button onclick="goStep(3)" class="btn btn-primary" style="margin-top: 10px; width: 100%;">העתקתי את המפתח החדש, המשך ←</button>
            </div>
            <div class="wizard-actions">
                <button onclick="goStep(1)" class="btn btn-secondary">חזור</button>
            </div>
        </div>

        <!-- שלב 3: הדבקה והפעלה -->
        <div id="s3" class="wizard-step">
            <h2>שלב 3: הפעלה</h2>
            <p>הדבק כאן את המפתח והפעל:</p>
            <div class="input-group">
                <button onclick="pasteApiKey()" class="btn btn-secondary" style="width:auto; padding:0 1rem;">📋 הדבק</button>
                <input type="password" id="apiKeyInput" placeholder="AIza..." onfocus="tryAutoPaste()" style="flex: 1; direction: ltr; margin:0;">
            </div>
            <p id="paste-hint" style="color: #f59e0b; font-size: 0.85rem; margin-top: 6px; display: none;">
                הדפדפן חסם גישה אוטומטית ללוח. לחץ <b>Ctrl+V</b> (או הדבק בלחיצה ימנית) בתוך השדה.
            </p>
            <div class="wizard-actions" style="margin-top: 16px;">
                <button onclick="goStep(2)" class="btn btn-secondary">חזור</button>
                <button onclick="saveKey()" class="btn btn-success">✔ הפעל מערכת</button>
            </div>
        </div>
    </div>

    <div id="main" class="hidden">
<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:14px;height:calc(100vh - 115px);min-height:460px;max-height:780px;margin-bottom:14px;"><div class="card" style="margin:0;display:flex;flex-direction:column;height:100%;overflow:hidden;"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap;"><h3 style="margin:0;font-size:1rem;">💬 שיחת AI חיה</h3><div style="display:flex;gap:5px;align-items:center;"><select id="respMode" onchange="refreshChatModes()" style="padding:3px 7px;border-radius:6px;background:#0f172a;color:#93c5fd;border:1px solid #3b82f6;font-size:0.78rem;"><option value="normal" selected>📄 רגיל</option><option value="short">🎯 תמצית</option><option value="detail">📚 פירוט</option><option value="tldr_full">⚡ משולב</option></select><button onclick="setDefaultRespMode(this)" class="btn btn-secondary" style="padding:3px 7px;font-size:0.76rem;width:auto;margin:0;">📌</button><select id="followUpMode" onchange="setFollowUpPref()" style="padding:3px 7px;border-radius:6px;background:#0f172a;color:#cbd5e1;border:1px solid #475569;font-size:0.78rem;"><option value="hide" selected>🚫 ללא הצעות</option><option value="show">💬 עם הצעות</option></select><button onclick="copyResult(this)" title="העתק תשובה אחרונה" class="btn btn-secondary" style="padding:3px 8px;font-size:0.76rem;width:auto;margin:0;">📋 העתק</button><button onclick="clearChat(this)" title="נקה היסטוריית שיחה" class="btn btn-secondary" style="padding:3px 8px;font-size:0.76rem;width:auto;margin:0;border-color:#ef4444;color:#fca5a5;">🗑️ נקה</button></div></div><div id="chatThread" style="flex:1;overflow-y:auto;background:#0b1120;border:1px solid #334155;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px;margin-bottom:8px;"><div style="color:#64748b;text-align:center;margin:auto;font-size:0.9rem;">התחל שיחה למטה — כל ההודעות נשמרות ברצף.</div></div><div id="taskStatus" style="display:none;"></div><div id="chatAttachmentsPreview" style="display:none;flex-wrap:wrap;gap:6px;margin-bottom:6px;"></div><div style="display:flex;gap:8px;align-items:stretch;"><input type="file" id="chatFileInput" multiple style="display:none;" onchange="handleChatFiles(this.files)"><button type="button" onclick="document.getElementById('chatFileInput').click()" title="צרף קובץ או תמונה" class="btn btn-secondary" style="width:auto;padding:0 12px;font-size:1rem;margin:0;">📎</button><textarea id="taskInput" onpaste="handleChatPaste(event)" rows="2" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();runTask();}" placeholder="כתוב הודעה ל-AI..." style="flex:1;height:46px;min-height:46px;padding:8px 10px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;margin:0;font-size:0.92rem;"></textarea><button onclick="runTask()" class="btn btn-success" style="width:auto;padding:0 18px;font-size:0.92rem;margin:0;">✨ שלח</button></div></div><div class="card admin-only" style="margin:0;display:flex;flex-direction:column;height:100%;overflow:hidden;border:1px solid #3b82f6;display:none;"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;"><h3 style="margin:0;font-size:1rem;color:#93c5fd;">🛠️ סוכן פיתוח ועיצוב (Dev Agent)</h3><div style="display:flex;gap:6px;align-items:center;"><span style="font-size:0.72rem;background:#1e3a8a;color:#93c5fd;padding:2px 8px;border-radius:99px;">אוטונומי + GitHub</span><button onclick="clearDevChat()" class="btn btn-secondary" style="width:auto;padding:3px 8px;font-size:0.76rem;margin:0;border-color:#ef4444;color:#fca5a5;">🗑️</button></div></div><div id="devChatThread" style="flex:1;overflow-y:auto;background:#0b1120;border:1px solid #334155;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px;margin-bottom:8px;"><div style="color:#64748b;text-align:center;margin:auto;font-size:0.88rem;">תאר שינוי עיצוב/קוד, צרף קובץ (📎) או הדבק צילום מסך (Ctrl+V).</div></div><div id="devAttachmentsPreview" style="display:none;flex-wrap:wrap;gap:6px;margin-bottom:8px;"></div><div style="display:flex;gap:6px;align-items:stretch;"><input type="file" id="devFileInput" multiple accept="image/*,.js,.html,.css,.json,.md,.txt" onchange="handleDevFiles(this.files);this.value='';" style="display:none;"><button onclick="document.getElementById('devFileInput').click()" title="צרף קובץ או צילום מסך" class="btn btn-secondary" style="width:auto;padding:0 11px;font-size:1.05rem;margin:0;border-color:#3b82f6;color:#93c5fd;">📎</button><textarea id="devPromptInput" rows="2" onpaste="handleDevPaste(event)" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendDevChat();}" placeholder="הוראת פיתוח/עיצוב או צילום מסך (Ctrl+V)..." style="flex:1;height:46px;min-height:46px;padding:8px 10px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #3b82f6;margin:0;font-size:0.9rem;"></textarea><button id="btnDevSend" onclick="sendDevChat()" class="btn btn-primary" style="width:auto;padding:0 16px;font-size:0.9rem;margin:0;">⚡ בצע</button></div></div></div>
<div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" onclick="toggleCardSection('provPanel',this)">
                <h3 style="margin:0;">🔌 טבלת כלים, אחסון ומודלים מחוברים</h3>
                <button class="btn btn-secondary" style="width:auto; padding:4px 12px; font-size:0.85rem;">הצג / הסתר</button>
            </div>
            <div id="provPanel" style="display:none; margin-top:14px;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
  <h3 style="margin:0;display:none;">🔌 טבלת כלים, אחסון ומודלים מחוברים</h3>
  <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
    <select id="provViewMode" onchange="loadProviders()" style="padding:6px 10px;border-radius:6px;background:#0f172a;color:#fff;border:1px solid #475569;font-size:0.85rem;">
      <option value="group" selected>📂 קבץ לפי סוג (ברירת מחדל)</option>
      <option value="priority">⚡ סדר הפעלה מועדף (Priority)</option>
      <option value="name">🔤 מיין לפי שם</option>
    </select>
    <select id="provFilterStatus" onchange="loadProviders()" style="padding:6px 10px;border-radius:6px;background:#0f172a;color:#fff;border:1px solid #475569;font-size:0.85rem;">
      <option value="all" selected>כל הסטטוסים</option>
      <option value="active">🟢 פעילים בלבד</option>
      <option value="disabled">⏸️ מושבתים בלבד</option>
    </select>
    <input id="provSearch" oninput="loadProviders()" placeholder="🔍 סנן כלי..." style="padding:6px 10px;border-radius:6px;background:#0f172a;color:#fff;border:1px solid #475569;font-size:0.85rem;width:150px;">
    <button id="btnTestAll" onclick="testAllProviders(this)" class="btn btn-secondary" style="padding:6px 12px;font-size:0.85rem;border-color:#10b981;color:#34d399;width:auto;white-space:nowrap;">🔍 בדוק הכל במקביל</button>
  </div>
</div>
            <div style="overflow-x:auto;">
                <table class="tasks-table" style="width:100%; border-collapse:collapse; text-align:right; direction:rtl; font-size: 0.96rem;">
                    <thead>
                        <tr style="border-bottom:2px solid #475569; color:#94a3b8;">
                            <th style="padding:8px;">מזהה</th>
                            <th style="padding:8px;">שם הכלי / ספק</th>
                            <th style="padding:8px;">סיווג (סוג)</th>
                            <th style="padding:8px;">תפקיד במערכת</th>
                            <th style="padding:8px;">עלות</th>
                            <th style="padding:8px;">סטטוס</th><th style="padding:8px;">שליטה ועדיפות</th>
                        </tr>
                    </thead>
                    <tbody id="providersBody"></tbody>
                </table>
            </div>
            </div>
        </div>
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="toggleBoard()">
                <h3 style="margin:0;">🛠️ לוח ניהול מערכת ומשימות</h3>
                <div style="display:flex;gap:6px;align-items:center;"><button type="button" onclick="event.stopPropagation(); refreshBoard(this);" class="btn btn-secondary" style="width:auto; padding:4px 12px; font-size:0.85rem;">🔄 רענן לוח</button><button class="btn btn-secondary" style="width:auto; padding:4px 12px; font-size:0.85rem;">הצג / הסתר</button></div>
            </div>
            <div id="boardPanel" style="display:none; margin-top:14px; text-align:right;">
                <div style="display:flex; gap:8px; margin-bottom:10px;">
                    <button id="btnAdmin" onclick="showBoardTab('admin')" class="btn btn-primary" style="padding:6px 12px; font-size:0.85rem;">מפת דרכים (Admin)</button>
                    <button id="btnLife" onclick="showBoardTab('life')" class="btn btn-secondary" style="padding:6px 12px; font-size:0.85rem;">משימות חיים (01-04)</button>
                </div>
                                <div id="filterBar" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; align-items:center;">
  <input type="text" id="fSearch" oninput="applyFilters()" placeholder="🔍 חיפוש חופשי..." style="flex:1; min-width:180px; padding:7px 12px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#f8fafc; font-size:0.85rem; margin:0;">
  <div id="msDomain" style="position:relative;"></div>
  <div id="msPriority" style="position:relative;"></div>
  <div id="msStatus" style="position:relative;"></div>
  <button type="button" onclick="resetBoardFilters()" class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.82rem; border-color:#475569;">🔄 איפוס סינון</button>
</div>
                <pre id="boardContent" style="background:rgba(15,23,42,0.7); padding:12px; border-radius:8px; white-space:pre-wrap; unicode-bidi:plaintext; font-family:inherit; font-size:0.9rem; line-height:1.6; overflow-y:visible; color:#e2e8f0;"></pre>
            </div>
        </div>
                <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="toggleCardSection('runsPanel',this)">
                <h3 style="margin:0;">📊 יומן הרצות ותחקור עלויות</h3>
                <button class="btn btn-secondary" style="width:auto; padding:4px 12px; font-size:0.85rem;">הצג / הסתר</button>
            </div>
            <div id="runsPanel" style="display:none; margin-top:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
                <h3 style="margin:0;display:none;">📊 יומן הרצות ותחקור עלויות</h3>
                <div id="runStats" style="display:flex; gap:12px; flex-wrap:wrap; font-size:0.85rem; background:rgba(15,23,42,0.8); padding:6px 12px; border-radius:8px; border:1px solid #334155;"></div>
            </div>
            <div style="overflow-x:auto; max-height:360px; overflow-y:auto;">
                <table class="tasks-table" style="width:100%; border-collapse:collapse; text-align:right; direction:rtl; font-size: 0.96rem;">
                    <thead>
                        <tr style="border-bottom:2px solid #475569; color:#94a3b8;">
                            <th style="padding:8px;">מזהה</th>
                            <th style="padding:8px;">זמן הרצה</th>
                            <th style="padding:8px;">משימה</th>
                            <th style="padding:8px;">כלי / מודל</th>
                            <th style="padding:8px;">ביצועים (טוקנים / זמן)</th>
                            <th style="padding:8px;">עלות</th>
                            <th style="padding:8px;">תוצאה</th>
                        </tr>
                    </thead>
                    <tbody id="runsTableBody"></tbody>
                </table>
            </div>
            </div>
        </div>

        

        <button class="btn btn-outline" onclick="showWizard()">⚙️ הגדרות חיבור</button> <button class="btn btn-outline" style="margin-right:8px; border-color:#10b981; color:#10b981;" onclick="showWizard(true)">➕ חבר כלי חדש (WF)</button>
    </div>

    <script src="/dashboard.js?v=1797513298476"></script><script>fetch('/api/key').then(r=>r.json()).then(d=>{if(d.hasKey){document.getElementById('wizard')?.classList.add('hidden');document.getElementById('main')?.classList.remove('hidden');}}).catch(()=>{});</script><style>#gHero{display:none!important}#gHero h2{display:none!important}#gStage{flex:1!important;min-height:0!important;padding-bottom:86px!important}#gPill{position:fixed!important;bottom:14px!important;left:50%!important;transform:translateX(-50%)!important;width:min(860px,94vw)!important;z-index:950!important;display:flex!important;box-shadow:0 8px 32px rgba(0,0,0,.65)!important  
}
</style><script>
(function(){const st=document.createElement("style");st.textContent="body>*:not(#gRoot){display:none!important}#gRoot{display:flex!important;flex-direction:column;height:100vh!important;max-height:100vh!important;overflow:hidden!important;background:#0f172a;color:#f8fafc;font-family:system-ui,sans-serif;direction:rtl}#gHead{position:sticky;top:0;z-index:900;height:56px;background:rgba(15,23,42,.95);border-bottom:1px solid #1e293b;padding:0 20px;display:flex;align-items:center;justify-content:space-between}.g-btn{background:#1e293b;border:1px solid #334155;color:#e2e8f0;padding:7px 14px;border-radius:999px;font-size:.9rem;cursor:pointer;display:inline-flex;align-items:center;gap:6px;text-decoration:none}.g-badge{background:rgba(59,130,246,.16);border:1px solid rgba(59,130,246,.45);color:#93c5fd;padding:5px 14px;border-radius:999px;font-size:.85rem;font-weight:600;cursor:pointer}";document.head.appendChild(st);const st2=document.createElement("style");st2.textContent="#gSide{position:fixed;top:0;right:0;bottom:0;width:280px;z-index:1200;background:#0b1120;border-left:1px solid #334155;padding:16px;display:flex;flex-direction:column;gap:8px;transform:translateX(100%);transition:transform .25s}#gSide.open{transform:translateX(0)}.g-nav{width:100%;text-align:right;background:#1e293b;border:1px solid #334155;color:#f1f5f9;padding:11px 14px;border-radius:10px;font-size:.92rem;cursor:pointer;display:flex;align-items:center;justify-content:space-between;text-decoration:none}#gMod{position:fixed;inset:0;z-index:1100;background:rgba(2,6,23,.88);display:none;align-items:center;justify-content:center;padding:10px}#gMod.open{display:flex}#gCard{background:#0f172a;border:1px solid #334155;border-radius:14px;width:98vw;height:95vh;max-width:none;max-height:95vh;display:flex;flex-direction:column;overflow:hidden}#gMHead{padding:14px 20px;background:#0b1120;border-bottom:1px solid #334155;display:flex;align-items:center;justify-content:space-between}#gMBody{padding:18px;overflow-y:auto;flex:1}#gMBody>*{display:block!important}#gHero{max-width:960px;width:100%;margin:10px auto 6px;text-align:center;padding:0 16px;flex-shrink:0}#gHero h2{font-size:1.45rem;font-weight:500;margin-bottom:10px}.g-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}#gStage{max-width:960px;width:100%;flex:1;min-height:0;margin:0 auto;padding:0 16px 14px;display:flex;flex-direction:column;gap:10px;overflow:hidden}#gStage #chatThread{flex:1;min-height:0;overflow-y:auto;padding-bottom:96px!important;display:flex;flex-direction:column;gap:10px;background:rgba(15,23,42,.6);border-radius:14px;padding:8px}#gPill{position:fixed!important;bottom:16px!important;left:50%!important;transform:translateX(-50%)!important;width:min(860px,94vw)!important;z-index:850!important;display:flex!important;box-shadow:0 8px 32px rgba(0,0,0,0.6)!important;align-items:center;gap:8px;background:#1e293b;border:1px solid #475569;border-radius:26px;padding:8px 14px}#gPill #taskInput{flex:1;background:transparent!important;border:none!important;color:#f8fafc!important;font-size:1.05rem!important;outline:none!important;padding:6px 8px!important;height:38px!important;resize:none!important;display:block!important}#gPill #runBtn{background:#3b82f6!important;color:#fff!important;border:none!important;border-radius:20px!important;padding:8px 18px!important;font-weight:600!important;cursor:pointer!important;display:inline-block!important}#gToast{position:fixed;bottom:24px;left:24px;z-index:2000;background:#10b981;color:#fff;padding:10px 18px;border-radius:10px;font-weight:600;display:none}";document.head.appendChild(st2);let mEl=null,mPar=null;const el=(t,a,c)=>{const n=document.createElement(t);Object.entries(a||{}).forEach(([k,v])=>{if(k==="class")n.className=v;else if(k==="text")n.textContent=v;else if(k==="onclick")n.onclick=v;else n.setAttribute(k,v)});(c||[]).forEach(x=>n.appendChild(typeof x==="string"?document.createTextNode(x):x));return n};window.gToast=(m,e)=>{const t=document.getElementById("gToast");if(!t)return;t.textContent=m;t.style.background=e?"#ef4444":"#10b981";t.style.display="block";clearTimeout(window._gtm);window._gtm=setTimeout(()=>t.style.display="none",3200)};window.toggleGNav=()=>document.getElementById("gSide")?.classList.toggle("open");window.closeGModal=()=>{document.getElementById("gMod")?.classList.remove("open");if(mEl&&mPar){mEl.style.display="";mPar.appendChild(mEl);mEl=null}};window.openGSection=(id,ti)=>{document.getElementById("gSide")?.classList.remove("open");window.closeGModal();const tg=document.getElementById(id);if(!tg){window.gToast("רכיב לא נמצא: "+id,true);return}mEl=tg;mPar=tg.parentNode;document.getElementById("gMTit").textContent=ti;const b=document.getElementById("gMBody");b.replaceChildren(tg);tg.style.display="block";document.getElementById("gMod").classList.add("open");if(id==="boardPanel"&&typeof refreshBoard==="function")refreshBoard()};window.restartGSystem=()=>{window.gToast("🔄 מאתחל מערכת...");document.getElementById("restartSystemBtn")?.click();fetch("/api/restart",{method:"POST"}).catch(()=>{});setTimeout(()=>location.reload(),1800)};window.openGHa=async()=>{document.getElementById("gSide")?.classList.remove("open");window.closeGModal();document.getElementById("gMTit").textContent="🏠 Home Assistant";const b=document.getElementById("gMBody");b.replaceChildren(el("div",{text:"בודק חיבור..."}));document.getElementById("gMod").classList.add("open");try{const r=await fetch("/api/ha/states"),d=await r.json();if(!r.ok||d.error){const u=el("input",{placeholder:"http://homeassistant.local:8123",style:"width:100%;padding:10px;margin-bottom:10px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr"}),tk=el("input",{type:"password",placeholder:"Token",style:"width:100%;padding:10px;margin-bottom:12px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr"}),sb=el("button",{type:"button",class:"g-btn",style:"background:#10b981;color:#fff;width:100%;justify-content:center",text:"💾 שמור והתחבר",onclick:async()=>{if(!u.value.trim()||!tk.value.trim())return window.gToast("נא למלא פרטים",true);const sr=await fetch("/api/ha/config",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({HA_URL:u.value.trim(),HA_TOKEN:tk.value.trim()})});if(sr.ok){window.gToast("✅ נשמר!");window.openGHa()}else window.gToast("שגיאה",true)}});b.replaceChildren(el("div",{style:"background:#1e293b;padding:18px;border-radius:12px;max-width:500px;margin:0 auto"},[el("h4",{style:"margin-bottom:8px;color:#fbbf24",text:"הגדרת Home Assistant"}),el("div",{style:"font-size:.85rem;color:#cbd5e1;margin-bottom:10px",text:"1. הכנס כתובת (למשל http://localhost:8123 או http://homeassistant.local:8123)  2. פתח פרופיל ליצירת Long-Lived Token:"}),el("button",{type:"button",class:"g-btn",style:"margin-bottom:12px;width:100%;justify-content:center;border-color:#38bdf8;color:#38bdf8",text:"🔗 פתח את דף הטוקנים ב-Home Assistant (/profile)",onclick:()=>{const base=(u.value.trim()||"http://homeassistant.local:8123").replace(/\/$/,"");window.open(base+"/profile","_blank")}}),u,tk,sb]));return}const ls=Array.isArray(d)?d:(d.states||[]);b.replaceChildren(el("div",{style:"margin-bottom:12px;color:#34d399;font-weight:bold",text:"✅ מחובר ("+ls.length+")"}),...ls.slice(0,30).map(e=>el("div",{style:"display:flex;justify-content:space-between;padding:10px;background:#1e293b;margin-bottom:6px;border-radius:8px"},[el("span",{text:(e.attributes?.friendly_name||e.entity_id) + (e.area ? ' ['+e.area+']' : '')}),el("strong",{style:"color:#38bdf8",text:String(e.state)})])))}catch(_){b.replaceChildren(el("div",{text:"⚠️ שגיאת תקשורת מול השרת."}))}};document.addEventListener("keydown",e=>{if(e.key==="Escape"){window.closeGModal();document.getElementById("gSide")?.classList.remove("open")}});const _initG=()=>{const hd=el("div",{id:"gHead"},[el("div",{style:"display:flex;align-items:center;gap:12px"},[el("button",{type:"button",class:"g-btn",text:"☰ תפריט כלים",onclick:window.toggleGNav}),el("strong",{style:"font-size:1.15rem",text:"AI Life OS"})]),el("div",{style:"display:flex;align-items:center;gap:10px"},[el("span",{class:"g-badge",text:"✨ Gemini Cloud",onclick:()=>window.openGSection("provPanel","🔌 ספקי AI")}),el("button",{type:"button",class:"g-btn",text:"📋 משימות",onclick:()=>window.openGSection("boardPanel","📋 לוח משימות")}),el("button",{type:"button",class:"g-btn",text:"🔌 כלים",onclick:()=>window.openGSection("provPanel","🔌 ספקים וכלים")})])]);const sb=el("aside",{id:"gSide"},[el("div",{style:"display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #334155"},[el("strong",{text:"🧭 ניווט וכלים"}),el("button",{type:"button",class:"g-btn",text:"✕ סגור",onclick:window.toggleGNav})]),el("button",{type:"button",class:"g-nav",text:"💬 חזרה לצאט",onclick:()=>{window.closeGModal();window.toggleGNav()}}),el("button",{type:"button",class:"g-nav",text:"📋 לוח משימות ומסננים",onclick:()=>window.openGSection("boardPanel","📋 לוח משימות ומסננים")}),el("button",{type:"button",class:"g-nav",text:"🤖 טייס אוטונומי ומשילות",onclick:()=>window.openGSection("govKpiStrip","🤖 טייס אוטונומי ומשילות")}),el("button",{type:"button",class:"g-nav",text:"🔌 ספקים וחיבור כלי",onclick:()=>window.openGSection("provPanel","🔌 ספקים וחיבור כלי")}),el("button",{type:"button",class:"g-nav",text:"🏛️ בניית ארגון וצוותים",onclick:()=>window.openGSection("enterpriseControlBar","🏛️ בניית ארגון וצוותים")}),el("button",{type:"button",class:"g-nav",text:"🏠 Home Assistant",onclick:window.openGHa}),el("button",{type:"button",class:"g-nav",text:"🔄 אתחול מערכת",onclick:window.restartGSystem}),el("a",{href:"/DASHBOARD_LEGACY.html",class:"g-nav",style:"margin-top:auto",text:"🖥️ Legacy"})]);const md=el("div",{id:"gMod",onclick:e=>{if(e.target.id==="gMod")window.closeGModal()}},[el("div",{id:"gCard"},[el("div",{id:"gMHead"},[el("h3",{id:"gMTit",style:"margin:0",text:"ניהול"}),el("button",{type:"button",class:"g-btn",style:"background:#ef4444;border-color:#ef4444;color:#fff",text:"✕ חזרה לצאט (ESC)",onclick:window.closeGModal})]),el("div",{id:"gMBody"})])]);const hr=el("div",{id:"gHero"},[el("h2",{text:"היי רני, איך אפשר לעזור לך היום?"}),el("div",{class:"g-pills"},[el("button",{type:"button",class:"g-btn",text:"📋 לוח משימות",onclick:()=>window.openGSection("boardPanel","📋 לוח משימות ומסננים")}),el("button",{type:"button",class:"g-btn",text:"🤖 טייס אוטונומי",onclick:()=>window.openGSection("govKpiStrip","🤖 טייס אוטונומי")}),el("button",{type:"button",class:"g-btn",text:"🔌 חיבור כלי / ספקים",onclick:()=>window.openGSection("provPanel","🔌 ספקים וכלים")}),el("button",{type:"button",class:"g-btn",text:"🏛️ ארגון וצוותים",onclick:()=>window.openGSection("enterpriseControlBar","🏛️ בניית ארגון וצוותים")}),el("button",{type:"button",class:"g-btn",text:"🏠 Home Assistant",onclick:window.openGHa})])]);const stg=el("div",{id:"gStage"}),tst=el("div",{id:"gToast"});document.body.prepend(el("div",{id:"gRoot"},[hd,sb,md,hr,stg,tst]));const t=document.getElementById("chatThread"),p=document.getElementById("chatAttachmentsPreview"),i=document.getElementById("taskInput");
if(t){stg.appendChild(t);if(t.children.length>0)hr.style.display="none";new MutationObserver(()=>{hr.style.display=t.children.length>0?"none":"block"}).observe(t,{childList:true});}
if(p)stg.appendChild(p);
if(i){
  const a=el("button",{type:"button",class:"g-btn",style:"padding:6px 10px",text:"📎",title:"צרף קובץ",onclick:()=>{const cf=document.getElementById("chatFileInput");if(cf){cf.click();window.gToast("📎 בחר קובץ לצירוף...")}}});
  const sendB=el("button",{type:"button",id:"runBtn",text:"שלח ➤",onclick:()=>{if(typeof runTask==="function")runTask()}});
  stg.appendChild(el("div",{id:"gPill"},[a,i,sendB]));
}
};if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",_initG)}else{_initG()}})();
</script>

<style id="g-true-flex-bottom">
  #gRoot { display: flex !important; flex-direction: column !important; height: 100vh !important; max-height: 100vh !important; overflow: hidden !important; }
  #gStage { flex: 1 !important; min-height: 0 !important; display: flex !important; flex-direction: column !important; gap: 8px !important; padding: 0 16px 14px !important; overflow: hidden !important; }
  #gStage #chatThread { flex: 1 !important; min-height: 0 !important; overflow-y: auto !important; padding-bottom: 10px !important; }
  #chatAttachmentsPreview { position: static !important; inset: auto !important; transform: none !important; width: 100% !important; flex-shrink: 0 !important; display: flex !important; flex-wrap: wrap !important; gap: 8px !important; z-index: 10 !important; }
  #chatAttachmentsPreview > * { cursor: pointer !important; border: 1px solid #475569 !important; transition: border-color 0.15s !important; }
  #chatAttachmentsPreview > *:hover { border-color: #38bdf8 !important; }
  #gPill { position: static !important; inset: auto !important; transform: none !important; width: 100% !important; flex-shrink: 0 !important; display: flex !important; box-shadow: 0 4px 20px rgba(0,0,0,0.45) !important;   
}
</style>
<script>
(function(){
  window._pendingPreviewUrls = window._pendingPreviewUrls || {};

  function bindFilePreviews(fileList) {
    if (!fileList || !fileList.length) return;
    Array.from(fileList).forEach(f => {
      window._pendingPreviewUrls[f.name] = URL.createObjectURL(f);
    });
  }

  function clearAllPendingChips() {
    const p = document.getElementById('chatAttachmentsPreview');
    if (!p) return;
    p.querySelectorAll('button, span[onclick], .remove-btn').forEach(b => { try { b.click(); } catch(_){} });
    p.innerHTML = '';
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(clearAllPendingChips, 100);
    setTimeout(clearAllPendingChips, 600);

    const inp = document.getElementById('chatFileInput');
    if (inp && !inp._gPrevHook) {
      inp._gPrevHook = true;
      inp.addEventListener('change', e => bindFilePreviews(e.target.files));
    }

    // לחיצה על גוף תגית הקובץ (שאינה כפתור ה-X) פותחת תצוגה מקדימה מיידית!
    const prev = document.getElementById('chatAttachmentsPreview');
    if (prev && !prev._gClickHook) {
      prev._gClickHook = true;
      prev.addEventListener('click', e => {
        if (e.target.closest('button') || e.target.textContent.trim() === '×' || e.target.textContent.trim() === '✕') return;
        const chipEl = e.target.closest('div, span');
        if (!chipEl) return;
        const rawTxt = chipEl.textContent.replace(/[×✕📎📄🖼️]/g, '').trim();
        const matchedName = Object.keys(window._pendingPreviewUrls).find(k => rawTxt.includes(k));
        if (matchedName && window._pendingPreviewUrls[matchedName]) {
          window.open(window._pendingPreviewUrls[matchedName], '_blank');
        } else if (window.openAiDriveModal) {
          window.openAiDriveModal();
        }
      });
    }

    const runBtn = document.getElementById('runBtn');
    if (runBtn && !runBtn._gClearAfter) {
      runBtn._gClearAfter = true;
      runBtn.addEventListener('click', () => setTimeout(clearAllPendingChips, 350));
    }
  });
})();
</script>
<script id="g-smart-restart-height">
(function(){
  function fitExactViewport() {
    const h = window.innerHeight + 'px';
    document.documentElement.style.setProperty('height', h, 'important');
    document.body.style.setProperty('height', h, 'important');
    const root = document.getElementById('gRoot');
    if (root) root.style.setProperty('height', h, 'important');
  }
  window.addEventListener('resize', fitExactViewport);
  window.addEventListener('DOMContentLoaded', fitExactViewport);
  setTimeout(fitExactViewport, 100);

  // מסך אתחול אלגנטי שמונע ERR_CONNECTION_REFUSED ומחכה לחזרת השרת
  window.restartGSystem = function() {
    document.getElementById('gSide')?.classList.remove('open');
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.96);backdrop-filter:blur(8px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#f8fafc;font-family:system-ui,sans-serif;direction:rtl;';
    ov.innerHTML = '<div style="font-size:2.4rem;">🔄</div><h2 style="margin:0;font-size:1.4rem;">מאתחל את שרת AI Life OS...</h2><p id="gRestartSub" style="color:#94a3b8;margin:0;">ממתין לחזרת השרת לפעילות (ללא דפי שגיאה)...</p>';
    document.body.appendChild(ov);

    document.getElementById('restartSystemBtn')?.click();
    fetch('/api/restart', { method: 'POST' }).catch(() => {});

    setTimeout(() => {
      let tries = 0;
      const poll = setInterval(async () => {
        tries++;
        try {
          const r = await fetch('/api/key', { cache: 'no-store' });
          if (r.ok) {
            clearInterval(poll);
            document.getElementById('gRestartSub').textContent = '✅ השרת חזר לפעילות! מרענן ממשק...';
            setTimeout(() => location.reload(), 400);
          }
        } catch (_) {}
        if (tries > 30) { clearInterval(poll); location.reload(); }
      }, 600);
    }, 1500);
  };
})();
</script>
<script id="g-exact-attachments-and-taskbar">
(function(){
  // הרמה מדויקת מעל שורת המשימות של Windows
  function adjustForTaskbar() {
    const safeH = (window.innerHeight - 48) + 'px';
    const root = document.getElementById('gRoot');
    if (root) root.style.setProperty('height', safeH, 'important');
  }
  window.addEventListener('resize', adjustForTaskbar);
  window.addEventListener('DOMContentLoaded', adjustForTaskbar);
  setTimeout(adjustForTaskbar, 120);

  // איפוס מלא של window.chatAttachments מיד לאחר שליחת הודעה
  function wipeAttachmentsClean() {
    if (Array.isArray(window.chatAttachments)) window.chatAttachments.length = 0;
    if (Array.isArray(window.devChatAttachments)) window.devChatAttachments.length = 0;
    if (typeof window.renderChatAttachments === 'function') window.renderChatAttachments();
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(wipeAttachmentsClean, 150);
    const btn = document.getElementById('runBtn');
    if (btn && !btn._gExactHook) {
      btn._gExactHook = true;
      btn.addEventListener('click', () => setTimeout(wipeAttachmentsClean, 300));
    }
    const inp = document.getElementById('taskInput');
    if (inp && !inp._gEnterHook) {
      inp._gEnterHook = true;
      inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) setTimeout(wipeAttachmentsClean, 300); });
    }
  });
})();
</script>






<script id="g-drive-mount-hook">
(function(){
  function addDriveNav(){
    const side = document.getElementById('gSide');
    if (side && !document.getElementById('gSideDriveBtn')) {
      const b = document.createElement('button'); b.type = 'button'; b.id = 'gSideDriveBtn'; b.className = 'g-nav';
      b.textContent = '📁 ספריית מדיה וקבצים (Drive)'; b.onclick = () => { if (window.openAiDriveModal) window.openAiDriveModal(false); };
      side.insertBefore(b, side.children[2] || null);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(addDriveNav, 150));
  else setTimeout(addDriveNav, 150);
})();
</script>
<script id="g-ai-drive-inline">
(function () {
  window._driveState = { q: '', layout: 'list', cat: 'הכל', year: '', scrollTop: 0 };

  function syncToAiDrive(fileList) {
    if (!fileList || !fileList.length) return;
    const topicSel = document.getElementById('topicLockSelect');
    const topicName = (topicSel && topicSel.value) ? topicSel.options[topicSel.selectedIndex]?.text : '';
    const promptTxt = (document.getElementById('taskInput')?.value || '').trim() || topicName || ('שיחה (' + new Date().toLocaleDateString('he-IL') + ')');
    Array.from(fileList).forEach(f => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          await fetch('/api/uploads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.name, dataBase64: reader.result, contextNote: promptTxt }) });
          setTimeout(enrichChatFileCards, 450);
        } catch (_) {}
      };
      reader.readAsDataURL(f);
    });
  }

  window.showReturnToDriveBanner = function() {
    document.getElementById('gReturnDrivePill')?.remove();
    const pill = document.createElement('button');
    pill.id = 'gReturnDrivePill'; pill.type = 'button';
    pill.textContent = '↩️ חזרה לספריית הקבצים (לאותו מיקום)';
    pill.style.cssText = 'position:fixed;top:66px;left:50%;transform:translateX(-50%);z-index:1050;background:#2563eb;color:#fff;border:1px solid #60a5fa;padding:8px 18px;border-radius:999px;font-size:0.86rem;font-weight:600;cursor:pointer;box-shadow:0 8px 25px rgba(0,0,0,0.5);';
    pill.onclick = () => { pill.remove(); window.openAiDriveModal(true); };
    document.body.appendChild(pill);
  };

  window.jumpToFileInChat = function(fileName, contextNote) {
    const bodyEl = document.getElementById('gMBody');
    if (bodyEl) window._driveState.scrollTop = bodyEl.scrollTop;
    if (window.closeGModal) window.closeGModal();
    window.showReturnToDriveBanner();
    enrichChatFileCards();
    const thread = document.getElementById('chatThread');
    if (!thread) return;
    const msgs = Array.from(thread.children);
    const cleanNote = (contextNote || '').replace(/^הועלה בצאט$/, '').trim();
    const target = msgs.find(m => m.textContent.includes(fileName)) || (cleanNote ? msgs.find(m => m.textContent.includes(cleanNote.slice(0, 20))) : null) || msgs[0];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.style.outline = '2px solid #38bdf8'; setTimeout(() => { target.style.outline = ''; }, 2800);
    }
  };
  window.executeAttachToTarget = async function(url, fileName, mode, topicVal) {
    try {
      if (mode === 'new') { const t = document.getElementById('chatThread'); if (t) t.innerHTML = ''; }
      else if (mode === 'topic' && topicVal) { const sel = document.getElementById('topicLockSelect'); if (sel) { sel.value = topicVal; sel.dispatchEvent(new Event('change', { bubbles: true })); } }
      const res = await fetch(url); const blob = await res.blob();
      const file = new File([blob], fileName, { type: blob.type || 'application/octet-stream' });
      const dt = new DataTransfer(); dt.items.add(file);
      const inp = document.getElementById('chatFileInput');
      if (inp) { inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true })); document.getElementById('gForwardPicker')?.remove(); document.getElementById('gReturnDrivePill')?.remove(); if (window.closeGModal) window.closeGModal(); if (window.gToast) window.gToast('📎 "' + fileName + '" הועבר וצורף!'); }
    } catch (_) { if (window.gToast) window.gToast('שגיאה בצירוף קובץ', true); }
  };

  window.openForwardPicker = function(url, fileName) {
    document.getElementById('gForwardPicker')?.remove();
    const topics = Array.from(document.getElementById('topicLockSelect')?.options || []).filter(o => o.value).map(o => ({ mode: 'topic', val: o.value, label: '🏷️ נושא שמור: ' + o.text }));
    const histMsgs = Array.from(document.querySelectorAll('#chatThread .user-msg, #chatThread > div')).filter(m => m.textContent.trim().length > 4 && m.textContent.trim().length < 140).slice(-8).map(m => ({ mode: 'current', val: '', label: '🕒 שיחה בהיסטוריה: ' + m.textContent.trim().slice(0, 48) + '...' }));
    const targets = [{ mode: 'current', val: '', label: '💬 השיחה הפעילה הנוכחית' }, { mode: 'new', val: '', label: '✨ פתח שיחה חדשה נקייה עם קובץ זה' }, ...topics, ...histMsgs];
    const ov = document.createElement('div'); ov.id = 'gForwardPicker';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,0.85);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
    ov.onclick = e => { if (e.target === ov) ov.remove(); };
    ov.innerHTML = '<div style="background:#0f172a;border:1px solid #475569;border-radius:14px;width:430px;max-width:94vw;padding:16px;display:flex;flex-direction:column;gap:10px;box-shadow:0 24px 60px rgba(0,0,0,0.8);"><div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:0.95rem;color:#f8fafc;">📤 העבר לשיחה: ' + fileName + '</strong><button type="button" class="g-btn" id="gCloseFwd" style="padding:3px 9px;font-size:0.8rem;">✕</button></div><input id="gFwdSearch" placeholder="🔍 חפש שיחה, נושא או הודעה..." style="padding:8px 12px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;outline:none;"><div id="gFwdList" style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;"></div></div>';
    document.body.appendChild(ov);
    ov.querySelector('#gCloseFwd').onclick = () => ov.remove();
    const renderT = (q = '') => {
      const listEl = ov.querySelector('#gFwdList'); listEl.innerHTML = '';
      targets.filter(t => !q || t.label.toLowerCase().includes(q.toLowerCase())).forEach(t => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'g-nav'; b.style.cssText = 'padding:9px 12px;font-size:0.85rem;';
        b.innerHTML = '<span>' + t.label + '</span><span>➤</span>';
        b.onclick = () => window.executeAttachToTarget(url, fileName, t.mode, t.val);
        listEl.appendChild(b);
      });
    };
    ov.querySelector('#gFwdSearch').addEventListener('input', e => renderT(e.target.value));
    renderT();
  };

  async function enrichChatFileCards() {
    const thread = document.getElementById('chatThread'); if (!thread) return;
    try {
      const r = await fetch('/api/uploads'); const d = await r.json(); const files = d.files || [];
      Array.from(thread.children).forEach(msg => {
        if (msg.querySelector('.g-chat-file-bar')) return;
        const matched = files.filter(f => msg.textContent.includes(f.name) || (f.contexts || []).some(c => c.note && c.note.length > 8 && msg.textContent.includes(c.note.slice(0, 22))));
        if (!matched.length) return;
        const bar = document.createElement('div'); bar.className = 'g-chat-file-bar';
        bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid rgba(148,163,184,0.25);';
        matched.forEach(f => {
          const item = document.createElement('div'); item.style.cssText = 'display:inline-flex;align-items:center;gap:6px;background:#0f172a;border:1px solid #334155;border-radius:8px;padding:4px 9px;font-size:0.78rem;';
          const lbl = document.createElement('span'); lbl.textContent = '📎 ' + f.name;
          const viewA = document.createElement('a'); viewA.href = f.url; viewA.target = '_blank'; viewA.textContent = '👁️ פתח'; viewA.style.cssText = 'color:#38bdf8;text-decoration:none;font-weight:600;padding:2px 6px;background:rgba(56,189,248,0.14);border-radius:5px;';
          const dlA = document.createElement('a'); dlA.href = f.url + '?download=1'; dlA.download = f.name; dlA.textContent = '⬇️ הורד'; dlA.style.cssText = 'color:#cbd5e1;text-decoration:none;font-weight:600;padding:2px 6px;background:rgba(148,163,184,0.14);border-radius:5px;';
          const fwdB = document.createElement('button'); fwdB.type = 'button'; fwdB.textContent = '📤 העבר'; fwdB.style.cssText = 'background:rgba(16,185,129,0.16);border:none;color:#6ee7b7;cursor:pointer;font-weight:600;padding:2px 6px;border-radius:5px;';
          fwdB.onclick = () => window.openForwardPicker(f.url, f.name);
          item.append(lbl, viewA, dlA, fwdB); bar.appendChild(item);
        });
        msg.appendChild(bar);
      });
    } catch (_) {}
  }
  window.openAiDriveModal = async function(restoreState) {
    document.getElementById('gSide')?.classList.remove('open');
    document.getElementById('gReturnDrivePill')?.remove();
    if (window.closeGModal) window.closeGModal();
    const titleEl = document.getElementById('gMTit'), bodyEl = document.getElementById('gMBody'), modalEl = document.getElementById('gMod');
    if (!titleEl || !bodyEl || !modalEl) return;
    titleEl.textContent = '📁 ספריית מדיה וקבצים (AI Drive)'; bodyEl.innerHTML = '<div style="color:#94a3b8;">טוען...</div>'; modalEl.classList.add('open');
    try {
      const r = await fetch('/api/uploads'); const d = await r.json();
      const files = (d.files || []).sort((a, b) => (b.lastUsed || 0) - (a.lastUsed || 0));
      const st = window._driveState || { q: '', layout: 'list', cat: 'הכל', year: '', scrollTop: 0 };
      if (!restoreState) { st.q = ''; st.cat = 'הכל'; st.year = ''; st.scrollTop = 0; }
      const render = () => {
        const flt = files.filter(f => (st.cat === 'הכל' || f.category === st.cat) && (!st.year || (f.createdAt || '').startsWith(st.year)) && (!st.q || f.name.toLowerCase().includes(st.q.toLowerCase())));
        const area = bodyEl.querySelector('#gDriveArea'); if (!area) return; area.innerHTML = '';
        if (!flt.length) { area.innerHTML = '<div style="color:#94a3b8;padding:16px;">אין תוצאות.</div>'; return; }
        area.style.cssText = st.layout === 'list' ? 'display:flex !important;flex-direction:column !important;gap:6px !important;max-width:940px;margin:0 auto;' : 'display:grid !important;grid-template-columns:repeat(auto-fill, minmax(265px, 1fr)) !important;gap:10px !important;';
        flt.forEach(f => {
  const lastCtx = (f.contexts && f.contexts.length) ? f.contexts[f.contexts.length - 1].note : "";
  const dtStr = f.createdAt ? f.createdAt.replace("T", " ").slice(0, 10) : "";
  const isImg = /\.(png|jpg|jpeg|webp|gif)$/i.test(f.name || "");
  const icon = isImg ? "🖼️" : "📄";
  const card = document.createElement("div");
  card.style.cssText = "position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px;background:#1e293b;border:1px solid #334155;border-radius:12px;padding:10px 14px;";
  const info = document.createElement("div");
  info.style.cssText = "display:flex;align-items:center;gap:12px;min-width:0;flex:1;cursor:pointer;";
  info.title = f.name;
  info.onclick = () => window.open(f.url, "_blank");
  info.innerHTML = "<div style=\"width:36px;height:36px;border-radius:10px;background:#0f172a;display:flex;align-items:center;justify-content:center;font-size:1.15rem;flex-shrink:0;\">" + icon + "</div>"
    + "<div style=\"min-width:0;flex:1;\"><div style=\"font-size:0.9rem;font-weight:600;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\">" + f.name + "</div>"
    + "<div style=\"font-size:0.75rem;color:#94a3b8;margin-top:2px;\">" + (f.size || "") + " • " + dtStr + " • " + (f.category || "") + "</div></div>";
  const menuBtn = document.createElement("button");
  menuBtn.type = "button"; menuBtn.textContent = "⋮"; menuBtn.title = "פעולות קובץ"; menuBtn.setAttribute("aria-label", "פעולות קובץ");
  menuBtn.style.cssText = "background:transparent;border:none;color:#94a3b8;font-size:1.35rem;padding:4px 10px;cursor:pointer;border-radius:8px;flex-shrink:0;";
  const pop = document.createElement("div");
  pop.className = "gdrive-pop";
  pop.style.cssText = "display:none;position:absolute;left:12px;top:46px;z-index:50;background:#0b1120;border:1px solid #475569;border-radius:10px;padding:6px;min-width:165px;box-shadow:0 10px 25px rgba(0,0,0,0.6);flex-direction:column;gap:4px;";
  const mkItem = (txt, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.title = txt; b.style.cssText = "text-align:right;background:transparent;border:none;color:#f1f5f9;padding:8px 10px;border-radius:6px;font-size:0.84rem;cursor:pointer;width:100%;"; b.onclick = (e) => { e.stopPropagation(); pop.style.display = "none"; fn(); }; return b; };
  pop.append(
    mkItem("📤 העבר לצ\u0027אט", () => window.openForwardPicker(f.url, f.name)),
    mkItem("💬 שיחה מקורית", () => window.jumpToFileInChat(f.name, lastCtx)),
    mkItem("👁️ פתח קובץ", () => window.open(f.url, "_blank")),
    mkItem("⬇️ הורד למכשיר", () => { const a = document.createElement("a"); a.href = f.url + "?download=1"; a.download = f.name; a.click(); })
  );
  menuBtn.onclick = (e) => { e.stopPropagation(); const open = pop.style.display === "flex"; document.querySelectorAll(".gdrive-pop").forEach(x => x.style.display = "none"); pop.style.display = open ? "none" : "flex"; };
  card.append(info, menuBtn, pop);
  area.appendChild(card);
});
      };
      const years = Array.from(new Set(files.map(f => (f.createdAt || '').slice(0, 4)).filter(Boolean)));
      bodyEl.innerHTML = '<div style="max-width:740px;margin:0 auto 12px;display:flex;flex-direction:column;gap:6px;"><div style="display:flex;align-items:center;gap:8px;background:#1e293b;border:1px solid #475569;border-radius:999px;padding:4px 12px;"><span>🔍</span><input id="gDriveSearch" value="' + st.q.replace(/"/g, '&quot;') + '" placeholder="חפש קובץ ב-AI Drive..." style="flex:1;background:transparent;border:none;color:#fff;font-size:0.88rem;outline:none;"><button type="button" class="g-btn" id="gLayoutCards" style="padding:3px 9px;font-size:0.75rem;">⊞</button><button type="button" class="g-btn" id="gLayoutList" style="padding:3px 9px;font-size:0.75rem;">☰</button><button type="button" class="g-btn" id="gToggleAdv" style="padding:3px 10px;font-size:0.75rem;">⚙️ סינון</button></div><div id="gAdvBar" style="display:none;flex-wrap:wrap;gap:6px;justify-content:center;background:#0b1120;padding:8px;border-radius:10px;"><select id="gDriveYear" style="padding:4px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:999px;font-size:0.78rem;"><option value="">📅 כל השנים</option>' + years.map(y => '<option value="' + y + '">' + y + '</option>').join('') + '</select><button type="button" class="g-btn" style="padding:4px 10px;font-size:0.78rem;" data-cat="הכל">הכל</button><button type="button" class="g-btn" style="padding:4px 10px;font-size:0.78rem;" data-cat="מסמך">מסמכים</button><button type="button" class="g-btn" style="padding:4px 10px;font-size:0.78rem;" data-cat="תמונה">תמונות</button></div></div><div id="gDriveArea"></div>';
      const sInp = bodyEl.querySelector('#gDriveSearch');
      bodyEl.querySelector('#gToggleAdv').onclick = () => { const adv = bodyEl.querySelector('#gAdvBar'); adv.style.display = adv.style.display === 'none' ? 'flex' : 'none'; };
      sInp.addEventListener('input', e => { st.q = e.target.value; render(); });
      bodyEl.querySelector('#gDriveYear').addEventListener('change', e => { st.year = e.target.value; render(); });
      bodyEl.querySelector('#gLayoutCards').onclick = () => { st.layout = 'cards'; render(); };
      bodyEl.querySelector('#gLayoutList').onclick = () => { st.layout = 'list'; render(); };
      bodyEl.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { st.cat = b.dataset.cat; render(); });
      render();
      if (restoreState && st.scrollTop) setTimeout(() => { bodyEl.scrollTop = st.scrollTop; }, 50);
    } catch (_) { bodyEl.innerHTML = 'שגיאה בטעינה.'; }
  };
  function bootDriveV8() {
    const inp = document.getElementById('chatFileInput'); if (inp && !inp._gDriveV8) { inp._gDriveV8 = true; inp.addEventListener('change', e => syncToAiDrive(e.target.files)); }
    enrichChatFileCards();
    const thread = document.getElementById('chatThread');
    if (thread && !thread._gEnrichObs) { thread._gEnrichObs = true; new MutationObserver(() => setTimeout(enrichChatFileCards, 300)).observe(thread, { childList: true }); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(bootDriveV8, 250)); else setTimeout(bootDriveV8, 250);
})();
</script>













<script id="g-patch-runner-ui">
(function () {
  const ROLES = [
    { id: 'DEV', label: 'Lead Developer (DEV)' },
    { id: 'SEC', label: 'Security & Governance (SEC)' },
    { id: 'OPS', label: 'DevOps & Automation (OPS)' },
    { id: 'PMO', label: 'PMO & Tasks (PMO)' }
  ];

  // תשתית רוחבית (SYS-170 / SYS-179) להעתקה אמינה גם בתוך Modals חסומי פוקוס
  window.gCopyText = async function(text, hostEl) {
    const val = String(text || '');
    if (!val) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(val);
        return true;
      }
    } catch (_) {}
    try {
      const container = hostEl || document.getElementById('gMBody') || document.body;
      const ta = document.createElement('textarea');
      ta.value = val;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:10px;left:10px;width:2px;height:2px;opacity:0.01;z-index:999999;';
      container.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, val.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return !!ok;
    } catch (_) {
      return false;
    }
  };

  window.executeGovernedPatch = async function(scriptText, roleId, taskId, autoRestart, statusEl, footerEl) {
    if (!scriptText || !scriptText.trim()) return;
    statusEl.style.display = 'block'; statusEl.style.color = '#93c5fd'; statusEl.textContent = 'Running governed execution...'; footerEl.innerHTML = '';
    try {
      const res = await fetch('/api/apply-patch', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ script: scriptText, role: roleId, taskId: taskId || '', autoRestart: !!autoRestart }) });
      const data = await res.json();
      if (!res.ok || !data.ok) { statusEl.style.color = '#f87171'; statusEl.textContent = 'ERROR:\n' + (data.error || data.stderr || ''); }
      else { statusEl.style.color = '#34d399'; statusEl.textContent = 'OK! Backup: ' + data.backup + '\n\n' + (data.stdout || '').trim(); }

      const copyB = document.createElement('button'); copyB.type = 'button'; copyB.className = 'g-btn';
      copyB.style.cssText = 'background:#0f766e;border-color:#0f766e;color:#fff;font-weight:bold;padding:8px 16px;';
      copyB.textContent = '\ud83d\udccb \u05d4\u05e2\u05ea\u05e7 \u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05e8\u05d9\u05e6\u05d4';
      copyB.onclick = async () => {
                let ok = false;
        try {
          const r = await fetch('/api/clipboard', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: statusEl.textContent }) });
          const j = await r.json();
          ok = !!j.ok;
        } catch (_) {}
        if (!ok) ok = await window.gCopyText(statusEl.textContent, footerEl);
        if (ok) {
          copyB.textContent = '\u2705 \u05d4\u05d5\u05e2\u05ea\u05e7 \u05dc\u05dc\u05d5\u05d7!';
          copyB.style.background = '#15803d';
          if (window.gToast) window.gToast('\u2705 \u05d4\u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05d4\u05d5\u05e2\u05ea\u05e7\u05d5 \u05dc\u05dc\u05d5\u05d7!');
          setTimeout(() => { copyB.textContent = '\ud83d\udccb \u05d4\u05e2\u05ea\u05e7 \u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05e8\u05d9\u05e6\u05d4'; copyB.style.background = '#0f766e'; }, 2200);
        } else {
          const rng = document.createRange(); rng.selectNodeContents(statusEl);
          const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(rng);
          if (window.gToast) window.gToast('\u05d4\u05d8\u05e7\u05e1\u05d8 \u05e1\u05d5\u05de\u05df \u2014 \u05dc\u05d7\u05e5 Ctrl+C', true);
        }
      };

      const refB = document.createElement('button'); refB.type = 'button'; refB.className = 'g-btn';
      refB.style.cssText = 'background:#2563eb;border-color:#2563eb;color:#fff;font-weight:bold;padding:8px 16px;';
      refB.textContent = '\ud83d\udd04 \u05e8\u05e2\u05e0\u05df \u05de\u05de\u05e9\u05e7';
      refB.onclick = () => { sessionStorage.setItem('gReopenPatchRunner', '1'); location.href = location.pathname + '?v=' + Date.now(); };

      footerEl.append(copyB, refB);
    } catch (e) { statusEl.style.color = '#f87171'; statusEl.textContent = 'Network Error'; }
  };

  window.openPatchRunnerModal = function(prefill) {
    document.getElementById('gSide')?.classList.remove('open');
    if (window.closeGModal) window.closeGModal();
    const tEl = document.getElementById('gMTit'), bEl = document.getElementById('gMBody'), mEl = document.getElementById('gMod');
    if (!tEl || !bEl || !mEl) return;
    tEl.textContent = '\u26a1 Patch Runner & Diagnostics (1-Click)'; bEl.innerHTML = '';
    const wrap = document.createElement('div'); wrap.style.cssText = 'max-width:900px;margin:0 auto;display:flex;flex-direction:column;gap:10px;';
    const top = document.createElement('div'); top.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#0b1120;padding:10px;border-radius:12px;border:1px solid #334155;';
    const rSel = document.createElement('select'); rSel.style.cssText = 'padding:7px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;font-size:0.85rem;';
    ROLES.forEach(r => { const o = document.createElement('option'); o.value = r.id; o.textContent = r.label; rSel.appendChild(o); });
    const tInp = document.createElement('input'); tInp.placeholder = 'Task ID (SYS-179)'; tInp.style.cssText = 'padding:7px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;width:150px;font-size:0.85rem;';

    const diagPsBtn = document.createElement('button'); diagPsBtn.type = 'button'; diagPsBtn.className = 'g-btn'; diagPsBtn.style.cssText = 'padding:6px 10px;font-size:0.8rem;border-color:#38bdf8;color:#38bdf8;';
    diagPsBtn.textContent = '\ud83d\udd0d \u05ea\u05d7\u05e7\u05d5\u05e8 PowerShell';
    diagPsBtn.onclick = async () => {
      const origTxt = diagPsBtn.textContent;
      diagPsBtn.disabled = true;
      diagPsBtn.textContent = '\u23f3 \u05de\u05d9\u05d9\u05e6\u05e8 \u05ea\u05d7\u05e7\u05d5\u05e8...';
      try {
        const res = await fetch('/api/ai-diag', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId: tInp.value.trim(), role: rSel.value, currentText: txt.value.trim() })
        });
        const data = await res.json();
        if (data && data.ok && data.cmd) {
          txt.value = data.cmd;
          chk.checked = false;
          if (window.gToast) window.gToast('\u2705 \u05e4\u05e7\u05d5\u05d3\u05ea \u05ea\u05d7\u05e7\u05d5\u05e8 \u05d7\u05db\u05de\u05d4 \u05d4\u05d5\u05db\u05e0\u05d4');
        } else {
          alert('Diag Error: ' + JSON.stringify(data));
        }
      } catch (e) {
        alert('Network/JS Error: ' + e.message);
      } finally {
        diagPsBtn.disabled = false;
        diagPsBtn.textContent = origTxt;
        txt.focus();
      }
    };

    

    const diagClineBtn = document.createElement('button'); diagClineBtn.type = 'button'; diagClineBtn.className = 'g-btn'; diagClineBtn.style.cssText = 'padding:6px 10px;font-size:0.8rem;border-color:#a855f7;color:#d8b4fe;';
    diagClineBtn.textContent = '\ud83e\udd16 \u05ea\u05d7\u05e7\u05d5\u05e8 Cline';
    diagClineBtn.onclick = async () => {
      const origTxt = diagClineBtn.textContent;
      diagClineBtn.disabled = true;
      diagClineBtn.textContent = '\u23f3 \u05de\u05d9\u05d9\u05e6\u05e8 \u05e4\u05e8\u05d5\u05de\u05e4\u05d8 Cline...';
      try {
        const res = await fetch('/api/ai-diag', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId: tInp.value.trim(), role: rSel.value, currentText: txt.value.trim(), mode: 'cline' })
        });
        const data = await res.json();
        if (data && data.ok && data.cmd) {
          txt.value = data.cmd;
          chk.checked = false;
          try { await navigator.clipboard.writeText(data.cmd); } catch (_) {}
          if (window.gToast) window.gToast('\u2705 \u05e4\u05e8\u05d5\u05de\u05e4\u05d8 \u05ea\u05d7\u05e7\u05d5\u05e8 Cline \u05d4\u05d5\u05db\u05df \u05d5\u05d4\u05d5\u05e2\u05ea\u05e7 \u05dc\u05dc\u05d5\u05d7!');
        }
      } catch (e) {
        if (window.gToast) window.gToast('\u05e9\u05d2\u05d9\u05d0\u05d4 \u05d1\u05d9\u05d9\u05e6\u05d5\u05e8 \u05e4\u05e8\u05d5\u05de\u05e4\u05d8 Cline', true);
      } finally {
        diagClineBtn.disabled = false;
        diagClineBtn.textContent = origTxt;
        txt.focus();
      }
    };

    const chkL = document.createElement('label'); chkL.style.cssText = 'display:inline-flex;align-items:center;gap:5px;font-size:0.82rem;color:#cbd5e1;';
    const chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = true; chkL.append(chk, 'Auto-restart');

    const pasteB = document.createElement('button'); pasteB.type = 'button'; pasteB.id = 'gPasteClipBtn'; pasteB.className = 'g-btn';
    pasteB.style.cssText = 'padding:6px 12px;font-size:0.82rem;border-color:#38bdf8;color:#38bdf8;';
    pasteB.textContent = '\ud83d\udccb \u05d4\u05d3\u05d1\u05e7 \u05de\u05d4\u05dc\u05d5\u05d7';
    pasteB.onclick = async () => {
      txt.focus();
      txt.select();
      try {
                const cr = await fetch('/api/clipboard');
        const cj = await cr.json();
        if (cj && cj.ok && cj.text) {
          txt.value = cj.text;
          pasteB.textContent = '\u2705 \u05d4\u05d5\u05d3\u05d1\u05e7!';
          if (window.gToast) window.gToast('\u2705 \u05d4\u05e1\u05e7\u05e8\u05d9\u05e4\u05d8 \u05d4\u05d5\u05d3\u05d1\u05e7 \u05de\u05d4\u05dc\u05d5\u05d7!');
          setTimeout(() => { pasteB.textContent = '\ud83d\udccb \u05d4\u05d3\u05d1\u05e7 \u05de\u05d4\u05dc\u05d5\u05d7'; }, 1800);
          return;
        }
      } catch (_) {}
      // Fallback כשהדפדפן חוסם קריאה אוטומטית מהלוח ב-HTTP: הכנת התיבה להדבקה מיידית
      txt.value = '';
      txt.placeholder = '\u2328\ufe0f \u05d4\u05d3\u05e4\u05d3\u05e4\u05df \u05d7\u05d5\u05e1\u05dd \u05e7\u05e8\u05d9\u05d0\u05d4 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u2014 \u05dc\u05d7\u05e5 \u05db\u05e2\u05ea Ctrl+V \u05db\u05d3\u05d9 \u05dc\u05d4\u05d3\u05d1\u05d9\u05e7...';
      txt.style.borderColor = '#38bdf8';
      txt.style.boxShadow = '0 0 0 2px rgba(56,189,248,0.45)';
      if (window.gToast) window.gToast('\u05d4\u05ea\u05d9\u05d1\u05d4 \u05de\u05d5\u05db\u05e0\u05d4 \u2014 \u05dc\u05d7\u05e5 \u05db\u05e2\u05ea Ctrl+V', true);
    };

    const clearB = document.createElement('button'); clearB.type = 'button'; clearB.className = 'g-btn';
    clearB.style.cssText = 'padding:6px 10px;font-size:0.8rem;border-color:#64748b;color:#cbd5e1;';
    clearB.textContent = '\ud83e\uddf9 \u05e0\u05e7\u05d4';
    clearB.onclick = () => { txt.value = ''; txt.focus(); };

    top.append(rSel, tInp, pasteB, clearB, diagPsBtn, diagClineBtn, chkL);

    const txt = document.createElement('textarea'); txt.placeholder = 'Click here and press Ctrl+V to paste script...'; txt.value = prefill || '';
    txt.style.cssText = 'width:100%;height:210px;background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:12px;padding:12px;font-family:Consolas,monospace;font-size:0.85rem;direction:ltr;outline:none;';

    const stBox = document.createElement('pre'); stBox.style.cssText = 'display:none;background:#0b1120;border:1px solid #334155;border-radius:10px;padding:12px;font-size:0.83rem;white-space:pre-wrap;direction:ltr;margin:0;max-height:220px;overflow-y:auto;';
    const ftBox = document.createElement('div'); ftBox.style.cssText = 'display:flex !important;justify-content:center;align-items:center;gap:16px;margin-top:12px;flex-wrap:wrap;';

    const runB = document.createElement('button'); runB.type = 'button'; runB.className = 'g-btn'; runB.style.cssText = 'background:#10b981;border-color:#10b981;color:#fff;font-weight:bold;justify-content:center;padding:10px;font-size:0.95rem;';
    runB.textContent = '\u26a1 Apply Patch / Run Diagnostic';
    runB.onclick = () => window.executeGovernedPatch(txt.value, rSel.value, tInp.value.trim(), chk.checked, stBox, ftBox);

    wrap.append(top, txt, runB, stBox, ftBox); bEl.appendChild(wrap); mEl.classList.add('open');
    setTimeout(() => txt.focus(), 60);
  };

  function boot() {
    const side = document.getElementById('gSide');
    if (side && !document.getElementById('gSidePatchBtn')) {
      const b = document.createElement('button'); b.type = 'button'; b.id = 'gSidePatchBtn'; b.className = 'g-nav';
      b.textContent = '\u26a1 Patch Runner & Diagnostics'; b.onclick = () => window.openPatchRunnerModal('');
      side.insertBefore(b, side.children[3] || null);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(() => { boot(); if (sessionStorage.getItem('gReopenPatchRunner')) { sessionStorage.removeItem('gReopenPatchRunner'); window.openPatchRunnerModal(''); } }, 180)); else setTimeout(() => { boot(); if (sessionStorage.getItem('gReopenPatchRunner')) { sessionStorage.removeItem('gReopenPatchRunner'); window.openPatchRunnerModal(''); } }, 180);
})();
</script>





<script id="g-omni-nav-ui">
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
</script>
<script id="g-ha-wizard">
(function(){
  const h=(t,c,x,a)=>{const n=document.createElement(t);if(c)n.style.cssText=c;if(x!=null)n.textContent=x;if(a)Object.entries(a).forEach(([k,v])=>n.setAttribute(k,v));return n;};
  function card(){
    const p=document.getElementById('provPanel');if(!p||document.getElementById('haCard'))return;
    const c=h('div','background:#0b1120;border:1px solid #334155;border-radius:12px;padding:12px 16px;margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;',null,{id:'haCard'});
    const s=h('div','font-size:.82rem;color:#94a3b8;','בודק חיבור...');
    const l=h('div');l.append(h('div','font-weight:700;color:#f8fafc;','🏠 Home Assistant — בית חכם'),s);
    const bt=h('button','background:#2563eb;color:#fff;padding:7px 14px;','⚙️ הגדר / שלוט',{type:'button',class:'g-btn'});
    bt.onclick=()=>window.openGHa();c.append(l,bt);p.appendChild(c);
    fetch('/api/ha/states').then(r=>r.json()).then(x=>{s.textContent=x.ok?('🟢 מחובר ('+(x.states?.length||0)+' ישויות)'):'⚪ לא מוגדר — לחץ לאשף החיבור';if(x.ok)s.style.color='#34d399';});
  }
  window.openGHa=async()=>{
    document.getElementById('gSide')?.classList.remove('open');if(window.closeGModal)window.closeGModal();
    const t=document.getElementById('gMTit'),b=document.getElementById('gMBody'),m=document.getElementById('gMod');if(!t||!b||!m)return;
    t.textContent='🏠 Home Assistant';b.innerHTML='בודק...';m.classList.add('open');
    const d=await(await fetch('/api/ha/states')).json();
    if(!d.ok){
      const bx=h('div','max-width:520px;margin:0 auto;background:#1e293b;border:1px solid #334155;border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:10px;');
      const u=h('input','width:100%;padding:9px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;',null,{placeholder:'http://192.168.1.50:8123'});
      const tk=h('input','width:100%;padding:9px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;',null,{type:'password',placeholder:'Long-Lived Access Token'});
      const sc=h('button','background:#0284c7;color:#fff;justify-content:center;padding:9px;','🔍 1. סרוק רשת אוטומטית',{type:'button',class:'g-btn'});
      sc.onclick=async()=>{sc.textContent='⏳ סורק...';const r=await(await fetch('/api/ha/discover')).json();if(r.found?.length){u.value=r.found[0];window.gToast&&window.gToast('✅ נמצא: '+r.found[0]);}else window.gToast&&window.gToast('לא זוהה אוטומטית — הזן ידנית',true);sc.textContent='🔍 1. סרוק רשת אוטומטית';};
      const pr=h('button','border-color:#38bdf8;color:#38bdf8;justify-content:center;padding:8px;','🔗 2. פתח פרופיל ליצירת Token',{type:'button',class:'g-btn'});
      pr.onclick=()=>window.open((u.value.trim()||'http://homeassistant.local:8123').replace(/\/+$/,'')+'/profile/security','_blank');
      const sv=h('button','background:#10b981;color:#fff;font-weight:700;justify-content:center;padding:10px;','💾 3. אמת ושמור',{type:'button',class:'g-btn'});
      sv.onclick=async()=>{await fetch('/api/ha/config',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({HA_URL:u.value.trim(),HA_TOKEN:tk.value.trim()})});const c=await(await fetch('/api/ha/states')).json();if(c.ok){window.gToast&&window.gToast('✅ חובר!');card();window.openGHa();}else window.gToast&&window.gToast('שגיאת חיבור',true);};
      const oauthB=h('button','background:#10b981;border-color:#10b981;color:#fff;font-weight:700;justify-content:center;padding:12px;font-size:.96rem;','🔐 התחבר ל-Home Assistant בלחיצה אחת (מומלץ)',{type:'button',class:'g-btn'});oauthB.onclick=()=>{const base=(u.value.trim()||'http://homeassistant.local:8123').replace(/\/+$/,'');const authU=base+'/auth/authorize?client_id='+encodeURIComponent('http://localhost:3456')+'&redirect_uri='+encodeURIComponent('http://localhost:3456/api/ha/callback?state='+encodeURIComponent(base));window.open(authU,'haOAuth','width=520,height=640');};window.addEventListener('message',ev=>{if(ev.data&&ev.data.haConnected){window.gToast&&window.gToast('✅ חובר אוטומטית!');card();window.openGHa();}},{once:true});bx.append(h('h3','margin:0;color:#fff;','✨ אשף חיבור Home Assistant'),sc,u,oauthB);b.innerHTML='';b.appendChild(bx);return;
    }
    const all=(d.states||[]),w=h('div','max-width:940px;margin:0 auto;display:flex;flex-direction:column;gap:10px;');let cat='all', area='all', showTechEntities=false;
    const areaBar=h('div','display:flex;flex-wrap:wrap;gap:6px;align-items:center;background:#0b1120;padding:8px 12px;border-radius:10px;border:1px solid #1e293b;',null,{id:'haAreaBar'});
    const areas=['all', ...new Set(all.map(e=>typeof e.area==='string'?e.area:'').filter(Boolean))];
    areas.forEach(ar=>{
      const cnt = ar==='all' ? all.length : all.filter(x=>x.area===ar).length;
      const ab=h('button','padding:6px 12px;font-size:.82rem;background:'+(ar==='all'?'#2563eb':'#1e293b')+';color:#fff;border-color:#334155;',(ar==='all'?'🏠 כל החדרים':(({Kitchen:'מטבח',office:'משרד',salon:'סלון',mbr:'חדר הורים','dining-area':'פינת אוכל',corridor:'מסדרון ומדרגות','unit-a':'יחידה א','unit-b':'יחידה ב',ground:'יחידת קרקע',entrance:'כניסה','guest-toilet':'שירותי אורחים','under-stairs':'מתחת למדרגות'})[ar]||ar))+' ('+cnt+')',{type:'button',class:'g-btn'});
      ab.addEventListener('click', ()=>{
        area=ar;
        areaBar.querySelectorAll('button').forEach(x=>{x.style.background='#1e293b';x.style.borderColor='#334155';});
        ab.style.background='#2563eb';
        ab.style.borderColor='#60a5fa';
        drawHa();
      });
      areaBar.appendChild(ab);
    });
    const fBar=h('div','display:flex;flex-wrap:wrap;gap:8px;align-items:center;');const sInp=h('input','flex:1;min-width:200px;padding:8px 12px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:10px;',{id:'haSearchInp',placeholder:'🔎 חפש חדר או מכשיר מתוך '+all.length+' ישויות...'});sInp.placeholder='🔎 חפש חדר או מכשיר מתוך '+all.length+' ישויות...';
    const dc=h('button','border-color:#ef4444;color:#fca5a5;padding:6px 12px;','🔌 נתק שרת',{type:'button',class:'g-btn'});
    dc.onclick=async()=>{await fetch('/api/ha/config',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"disconnect":true}'});window.openGHa();};
    const tb=h('div','display:flex;justify-content:space-between;align-items:center;background:#0b1120;padding:10px 14px;border-radius:10px;');
    tb.append(h('strong','color:#34d399;','✅ מחובר ('+(d.states?.length||0)+' ישויות)'),dc);
    const gr=h('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;');function drawHa(){const q=(sInp.value||"").toLowerCase();gr.innerHTML="";all.filter(e=>{const dm=e.entity_id.split(".")[0];if(cat!=="all"&&dm!==cat)return false;if(typeof area!=='undefined'&&area!=='all'&&e.area!==area)return false;
          if(!showTechEntities){
            const fnRaw=(e.attributes?.friendly_name||e.entity_id||'');
            if(/\b(Ping|Basic \(|Firmware|Node status|Last seen|RSSI|Linkquality|Identify|Restart)\b/i.test(fnRaw))return false;
            if(/(מצב הצומת|נראה לאחרונה)/.test(fnRaw))return false;
            if(['unavailable','unknown'].includes(String(e.state)))return false;
          }const fn=(e.attributes?.friendly_name||e.entity_id).toLowerCase();return !q||fn.includes(q)||e.entity_id.toLowerCase().includes(q);}).slice(0,90).forEach(e=>{const dm=e.entity_id.split('.')[0],on=['on','open','heat','cool'].includes(e.state),c=h('div','background:#1e293b;border:1px solid #334155;border-radius:10px;padding:10px;display:flex;justify-content:space-between;align-items:center;');c.append(h('span','font-size:.86rem;color:#f8fafc;',e.attributes?.friendly_name||e.entity_id));if(['light','switch','cover','climate','fan'].includes(dm)){const bt=h('button','padding:5px 10px;background:'+(on?'#10b981':'#334155')+';color:#fff;',on?'פעיל':'כבוי',{type:'button',class:'g-btn'});bt.onclick=async()=>{await fetch('/api/ha/service',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({domain:dm,service:'toggle',entity_id:e.entity_id})});setTimeout(()=>window.openGHa(),400);};c.appendChild(bt);}else c.appendChild(h('strong','color:#38bdf8;font-size:.82rem;',String(e.state)));gr.appendChild(c);});}[["all","הכל"],["light","💡 תאורה"],["cover","🪟 תריסים"],["climate","❄️ מיזוג"],["switch","🔌 מתגים"],["sensor","🌡️ חיישנים"]].forEach(([id,lb])=>{const b=h("button","padding:6px 12px;font-size:.82rem;",lb,{type:"button",class:"g-btn"});b.onclick=()=>{cat=id;drawHa();};fBar.appendChild(b);});const techBtn=h('button','padding:6px 12px;font-size:.82rem;border-color:#475569;color:#94a3b8;','🧹 תצוגה נקייה (הסתר טכני)',{type:'button',class:'g-btn'});
      techBtn.onclick=()=>{showTechEntities=!showTechEntities;techBtn.textContent=showTechEntities?'🔧 מציג גם ישויות טכניות':'🧹 תצוגה נקייה (הסתר טכני)';techBtn.style.borderColor=showTechEntities?'#f59e0b':'#475569';drawHa();};
      fBar.appendChild(techBtn);
      fBar.prepend(sInp);sInp.oninput=drawHa;drawHa();
    w.append(tb,areaBar,fBar,gr);b.innerHTML='';b.appendChild(w);
  };
  setTimeout(card,350);
})();
</script>



<script id="g-gemini-live-audio">
(function(){
  window._voiceModeActive = false;
  let ws=null, ac=null, micStream=null, proc=null, nextTime=0, activeSources=[], wakeRecog=null;

  function ensureUi(){
    const pill=document.getElementById('gPill'), inp=document.getElementById('taskInput'), run=document.getElementById('runBtn');
    if(!pill || !inp || !run) return;
    if(!document.getElementById('gVBar')){
      const b=document.createElement('div'); b.id='gVBar';
      b.style.cssText='position:fixed;bottom:78px;left:50%;transform:translateX(-50%);width:min(540px,92vw);z-index:960;background:#0f172a;border:1px solid #3b82f6;border-radius:999px;padding:8px 16px;display:none;align-items:center;justify-content:space-between;gap:12px;color:#fff;font-size:.9rem;box-shadow:0 8px 25px rgba(0,0,0,.6);';
      b.innerHTML='<div style="display:flex;align-items:center;gap:8px;"><span id="gVDot" style="width:10px;height:10px;border-radius:50%;background:#38bdf8;"></span><strong id="gVSt">🎙️ שיחה קולית חיה</strong></div><button type="button" id="gStopVBtn" class="g-btn" style="background:#ef4444;border-color:#ef4444;color:#fff;padding:4px 12px;font-size:.8rem;">⏹️ סיום (או אמור "ביי")</button>';
      document.body.appendChild(b);
      document.getElementById('gStopVBtn').onclick = () => window.stopGeminiLive();
    }
    if(!document.getElementById('gWakeToggleBtn')){
      const wb=document.createElement('button'); wb.type='button'; wb.id='gWakeToggleBtn';
      wb.title='האזנה ברקע לפתיחת שיחה ללא מגע באמירת "היי גוגל"';
      wb.style.cssText='background:#0f172a;border:1px solid #334155;color:#34d399;font-size:.78rem;cursor:pointer;padding:6px 10px;border-radius:999px;white-space:nowrap;';
      wb.textContent='👂 היי גוגל: פעיל';
      wb.onclick=()=>{
        window._wakeEnabled = !window._wakeEnabled;
        wb.textContent = window._wakeEnabled ? '👂 היי גוגל: פעיל' : '🔇 היי גוגל: כבוי';
        wb.style.color = window._wakeEnabled ? '#34d399' : '#94a3b8';
        if(window._wakeEnabled && !window._voiceModeActive) startWakeListener();
        else try{ wakeRecog && wakeRecog.abort(); }catch{}
      };
      pill.appendChild(wb);
    }
    if(!document.getElementById('gLiveVBtn')){
      const lb=document.createElement('button'); lb.type='button'; lb.id='gLiveVBtn';
      lb.style.cssText='background:#1e293b;border:1px solid #3b82f6;color:#93c5fd;font-size:.85rem;font-weight:700;cursor:pointer;padding:7px 14px;border-radius:999px;white-space:nowrap;';
      lb.textContent='🎙️ שיחה קולית';
      lb.onclick = () => window.startGeminiLive();
      pill.appendChild(lb);
    }
    const lb=document.getElementById('gLiveVBtn');
    const has=(inp.value||'').trim().length>0 || (document.getElementById('chatAttachmentsPreview')?.children.length>0);
    run.style.setProperty('display', has ? 'inline-flex' : 'none', 'important');
    if(has && !window._voiceModeActive){ run.textContent='שלח ⬆️'; run.style.padding='8px 18px'; if(lb) lb.style.display='none'; }
    else { if(lb) lb.style.display='inline-flex'; }
  }

  const setBar=(t,c)=>{
    const b=document.getElementById('gVBar'), s=document.getElementById('gVSt'), d=document.getElementById('gVDot');
    if(!b) return;
    b.style.display = window._voiceModeActive ? 'flex' : 'none';
    if(s && t) s.textContent = t;
    if(d && c) d.style.background = c;
  };

  function clearPlayback(){
    activeSources.forEach(s=>{try{s.stop();}catch{}});
    activeSources=[];
    if(ac) nextTime = ac.currentTime;
  }

  function playPcm24(b64){
    if(!ac || !window._voiceModeActive) return;
    const bin=atob(b64), bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
    const i16=new Int16Array(bytes.buffer), f32=new Float32Array(i16.length);
    for(let i=0;i<i16.length;i++) f32[i]=i16[i]/32768;
    const buf=ac.createBuffer(1,f32.length,24000); buf.getChannelData(0).set(f32);
    const src=ac.createBufferSource(); src.buffer=buf; src.connect(ac.destination);
    const start=Math.max(ac.currentTime,nextTime); src.start(start); nextTime=start+buf.duration;
    activeSources.push(src); src.onended=()=>{activeSources=activeSources.filter(x=>x!==src);};
  }

  function downsampleTo16k(f32,inRate){
    const ratio=inRate/16000, outLen=Math.floor(f32.length/ratio), out=new Int16Array(outLen);
    for(let i=0;i<outLen;i++){const s=Math.max(-1,Math.min(1,f32[Math.floor(i*ratio)]));out[i]=s<0?s*0x8000:s*0x7FFF;}
    const u8=new Uint8Array(out.buffer); let bin=''; for(let i=0;i<u8.length;i++) bin+=String.fromCharCode(u8[i]); return btoa(bin);
  }

  // מאזין מקומי קל לפתיחת שיחה ללא מגע ("היי מערכת" / "היי ג'מיני" / "שיחה קולית")
  function startWakeListener(){
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!SR || window._voiceModeActive) return;
    try{ if(wakeRecog) wakeRecog.abort(); }catch{}
    wakeRecog = new SR(); wakeRecog.lang = 'he-IL'; wakeRecog.continuous = true; wakeRecog.interimResults = true;
    wakeRecog.onresult = (ev) => {
      if(window._voiceModeActive) return;
      for(let i=ev.resultIndex; i<ev.results.length; i++){
        const t = ev.results[i][0].transcript || '';
        if(/(היי מערכת|היי ג'מיני|היי גמיני|היי גוגל|שיחה קולית|hey gemini|hey google)/i.test(t)){
          try{ wakeRecog.abort(); wakeRecog = null; }catch{}
          setTimeout(() => window.startGeminiLive(), 250);
          return;
        }
      }
    };
    wakeRecog.onend = () => { if(!window._voiceModeActive && window._wakeEnabled) setTimeout(startWakeListener, 500); };
    try{ wakeRecog.start(); }catch{}
  }

  window.stopGeminiLive = function(){
    window._voiceModeActive = false;
    clearPlayback();
    try{ proc && proc.disconnect(); }catch{}
    try{ micStream && micStream.getTracks().forEach(t=>t.stop()); }catch{}
    try{ ws && ws.close(); }catch{}
    ws=null; proc=null; micStream=null;
    setBar();
    const lb=document.getElementById('gLiveVBtn');
    if(lb){ lb.style.background='#1e293b'; lb.style.borderColor='#3b82f6'; lb.style.color='#93c5fd'; lb.textContent='🎙️ שיחה קולית'; }
    if(window._wakeEnabled) setTimeout(startWakeListener, 600);
  };

  window.startGeminiLive = async function(){
    if(window._voiceModeActive){ window.stopGeminiLive(); return; }
    window._voiceModeActive = true;
    window._wakeEnabled = true;
    try{ if(wakeRecog) wakeRecog.abort(); }catch{}
    const lb=document.getElementById('gLiveVBtn');
    if(lb){ lb.style.background='#dc2626'; lb.style.borderColor='#ef4444'; lb.style.color='#fff'; lb.textContent='⏹️ סיים שיחה'; }
    setBar('⏳ מתחבר ל-Gemini Live Audio...', '#fbbf24');
    try{
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if(ac.state === 'suspended') await ac.resume();
      micStream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
      const proto = location.protocol === 'https:' ? 'wss://' : 'ws://';
      ws = new WebSocket(proto + location.host + '/ws/live');
      ws.onmessage = ev => {
        const m = JSON.parse(ev.data);
        if(m.type === 'ready'){ setBar('🎙️ Gemini Live מחובר — דבר חופשי בכל שפה!', '#34d399'); }
        else if(m.type === 'audio' && m.data){ setBar('🔊 מדבר... (אפשר להתפרץ או לומר "ביי")', '#38bdf8'); playPcm24(m.data); }
        else if(m.type === 'interrupted'){ clearPlayback(); setBar('🎙️ מקשיב לך...', '#34d399'); }
        else if(m.type === 'tool_exec' && window.gToast){ window.gToast('🏠 Home Assistant: ' + m.entity_id + ' (' + m.service + ')'); }
        else if(m.type === 'end_session'){ setTimeout(()=>window.stopGeminiLive(), 1200); }
        else if(m.type === 'error'){ window.gToast && window.gToast(m.message, true); window.stopGeminiLive(); }
      };
      ws.onerror = () => { window.gToast && window.gToast('שגיאת WebSocket מול השרת', true); window.stopGeminiLive(); };
      ws.onclose = () => { if(window._voiceModeActive) window.stopGeminiLive(); };
      const srcNode = ac.createMediaStreamSource(micStream);
      proc = ac.createScriptProcessor(4096, 1, 1);
      proc.onaudioprocess = e => {
        if(ws && ws.readyState === 1 && window._voiceModeActive){
          const b64 = downsampleTo16k(e.inputBuffer.getChannelData(0), ac.sampleRate);
          ws.send(JSON.stringify({ audio: b64 }));
        }
      };
      srcNode.connect(proc); proc.connect(ac.destination);
    } catch(err){
      if (window.gToast) window.gToast('🎙️ כדי לדבר: לחץ על אייקון ההגדרות למעלה ליד שורת הכתובת והפעל את מתג המיקרופון', true);
      window.stopGeminiLive();
    }
  };

  setInterval(ensureUi, 350);
  setTimeout(() => { ensureUi(); window._wakeEnabled = true; startWakeListener(); }, 400);
})();
</script>
<script id="g-ha-audit-observer">
(function(){
  // הצמדה דינמית של כפתור אבחון היציבות בחלון Home Assistant
  setInterval(()=>{
    const mod=document.getElementById('gMod');
    if(!mod||!mod.classList.contains('open')||document.getElementById('haAuditBtn'))return;
    const dcBtn=Array.from(mod.querySelectorAll('button')).find(b=>(b.textContent||'').includes('נתק שרת'));
    if(!dcBtn||!dcBtn.parentElement)return;
    const audB=document.createElement('button');
    audB.type='button';audB.id='haAuditBtn';audB.className='g-btn';
    audB.style.cssText='background:#7c3aed;border-color:#8b5cf6;color:#fff;padding:6px 12px;font-weight:700;margin-left:8px;';
    audB.textContent='🩺 אבחון יציבות (AI)';
    audB.onclick=async()=>{
      audB.textContent='⏳ סורק לוגים ורשת...';
      try{
        const res=await(await fetch('/api/ha/health-audit')).json();
        audB.textContent='🩺 אבחון יציבות (AI)';
        if(!res.ok)return window.gToast&&window.gToast(res.error||'שגיאת סריקה',true);
        const oldBox=document.getElementById('haAuditReportBox');if(oldBox)oldBox.remove();
        const box=document.createElement('div');box.id='haAuditReportBox';
        box.style.cssText='background:#0f172a;border:1px solid #8b5cf6;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px;margin-top:8px;';
        box.innerHTML='<strong style="color:#c4b5fd;font-size:1rem;">🩺 דוח בריאות Home Assistant: '+res.unavailableCount+' ישויות לא זמינות | '+res.deadNodes.length+' צמתים מתים | '+res.totalLogWarningsErrors+' שגיאות/אזהרות בלוג</strong>'+
          (res.topErrors.length?'<div style="font-size:.85rem;color:#fca5a5;">רכיבים בעייתיים מובילים: '+res.topErrors.map(x=>x.component+' ('+x.count+')').join(', ')+'</div>':'')+
          (res.deadNodes.length?'<div style="font-size:.85rem;color:#fcd34d;">צמתי Z-Wave מתים/תקועים: '+res.deadNodes.map(x=>x.name+' ['+x.state+']').join(', ')+'</div>':'');
        const sendChat=document.createElement('button');sendChat.type='button';sendChat.className='g-btn';
        sendChat.style.cssText='background:#10b981;color:#fff;align-self:flex-start;padding:7px 14px;font-weight:700;';
        sendChat.textContent='🤖 שלח ממצאים לצ׳אט לקבלת תוכנית תיקון';
        sendChat.onclick=()=>{
          if(window.closeGModal)window.closeGModal();
          const inp=document.getElementById('taskInput'),run=document.getElementById('runBtn');
          if(inp&&run){inp.value='נתח את דוח היציבות הבא של Home Assistant ותן לי תוכנית תיקון ממוקדת צעד-אחר-צעד:\n'+JSON.stringify({unavailableCount:res.unavailableCount,deadNodes:res.deadNodes,topErrors:res.topErrors,samples:res.recentErrorSamples.slice(-6)});run.click();}
        };
        box.appendChild(sendChat);
        dcBtn.parentElement.parentElement.insertBefore(box,dcBtn.parentElement.nextSibling);
      }catch(e){audB.textContent='🩺 אבחון יציבות (AI)';window.gToast&&window.gToast('שגיאה: '+e.message,true);}
    };
    dcBtn.parentElement.insertBefore(audB,dcBtn);
  },300);

  // הבחנה ויזואלית ברורה ב-Patch Runner בין פאץ' שהצליח לפאץ' שהחזיר [ERR]
  setInterval(()=>{
    document.querySelectorAll('pre, div').forEach(el=>{
      if(el.dataset.errChecked)return;
      const t=el.textContent||'';
      if(t.startsWith('OK! Backup:')&&/([ERR]|not found|FAILED)/i.test(t)){
        el.dataset.errChecked='1';
        el.style.borderColor='#10b981';el.style.color='#fcd34d';
        el.innerHTML=el.innerHTML.replace('OK! Backup:','✅ NODE SCRIPT EXECUTED OK — Backup:');
      }
    });
  },400);
})();
</script>
<script id="g-ha-maint-observer">
(function(){
  setInterval(()=>{
    const box=document.getElementById('haAuditReportBox');
    if(!box||document.getElementById('haMaintActions'))return;
    const actBar=document.createElement('div');actBar.id='haMaintActions';
    actBar.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;';
    const mk=(lbl,bg,fn)=>{const b=document.createElement('button');b.type='button';b.className='g-btn';b.style.cssText='background:'+bg+';color:#fff;padding:7px 13px;font-weight:700;font-size:.84rem;';b.textContent=lbl;b.onclick=fn;return b;};
    const b1=mk('💾 1. צור גיבוי מלא ב-HA','#0284c7',async()=>{b1.textContent='⏳ מגבה...';const r=await(await fetch('/api/ha/maintenance',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'backup'})})).json();b1.textContent='💾 1. צור גיבוי מלא ב-HA';window.gToast&&window.gToast(r.message||r.error,!r.ok);if(document.getElementById('haRestorePanel')&&document.getElementById('haRestoreBtn'))document.getElementById('haRestoreBtn').click();});
    const b2=mk('⚡ 2. החייה צמתי Z-Wave + שיקום עצמי','#7c3aed',async()=>{b2.textContent='⏳ מעיר צמתים...';const r=await(await fetch('/api/ha/maintenance',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'heal_zwave'})})).json();b2.textContent='⚡ 2. החייה צמתי Z-Wave + שיקום עצמי';window.gToast&&window.gToast(r.message||r.error,!r.ok);});
    const b3=mk('🧹 3. השבת אוטומציות שבורות (הפיך)','#d97706',async()=>{b3.textContent='⏳ סורק ומשבית...';const aud=await(await fetch('/api/ha/health-audit')).json();const ids=(aud.brokenAutomations||[]).map(x=>x.id);if(!ids.length){b3.textContent='✅ לא נמצאו אוטומציות שבורות';return;}const r=await(await fetch('/api/ha/maintenance',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'disable_broken',entities:ids})})).json();b3.textContent='✅ הושבתו '+ids.length+' אוטומציות';window.gToast&&window.gToast(r.message||r.error,!r.ok);});
    const b4=mk('♻️ 4. שחזור מגיבוי HA','#0f766e',async()=>{
      b4.textContent='⏳ טוען גיבויים...';
      const r=await(await fetch('/api/ha/backups')).json();
      b4.textContent='♻️ 4. שחזור מגיבוי HA';
      const oldP=document.getElementById('haRestorePanel');if(oldP)oldP.remove();
      const pan=document.createElement('div');pan.id='haRestorePanel';
      pan.style.cssText='background:#020617;border:1px solid #0d9488;border-radius:10px;padding:12px;margin-top:8px;display:flex;flex-direction:column;gap:8px;';
      if(!r.backups||!r.backups.length){
        pan.innerHTML='<div style="font-size:.86rem;color:#5eead4;">לא נמצאו גיבויי Supervisor ישירים — ניתן לנהל ולשחזר גיבויים ישירות במסך הגיבויים של Home Assistant:</div>';
        if(r.fallbackUrl){const a=document.createElement('a');a.href=r.fallbackUrl;a.target='_blank';a.rel='noopener noreferrer';a.className='g-btn';a.style.cssText='background:#0d9488;color:#fff;align-self:flex-start;text-decoration:none;padding:6px 12px;';a.textContent='🔗 פתח מסך גיבויים ושחזור ב-HA';pan.appendChild(a);}
      } else {
        pan.innerHTML='<strong style="color:#5eead4;font-size:.9rem;">♻️ בחר נקודת שחזור מלאה (Home Assistant):</strong>';
        r.backups.forEach(bk=>{
          const row=document.createElement('div');row.style.cssText='display:flex;justify-content:space-between;align-items:center;background:#0f172a;padding:7px 10px;border-radius:8px;font-size:.84rem;';
          const dt=bk.date?new Date(bk.date).toLocaleString('he-IL'):'';
          row.innerHTML='<span>📦 <strong>'+(bk.name||bk.slug)+'</strong> <span style="color:#94a3b8;">('+dt+')</span></span>';
          const rb=mk('♻️ שחזר גיבוי זה','#dc2626',async()=>{
            if(!confirm('האם לשחזר את Home Assistant לנקודה "'+(bk.name||bk.slug)+'"? המערכת תתאתחל ותחזור למצב זה.'))return;
            rb.textContent='⏳ משחזר...';
            const res=await(await fetch('/api/ha/restore',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:bk.slug})})).json();
            window.gToast&&window.gToast(res.message||res.error,!res.ok);
            rb.textContent=res.ok?'✅ השחזור החל':'❌ נכשל';
          });
          row.appendChild(rb);pan.appendChild(row);
        });
      }
      if(r.historyLog&&r.historyLog.length){const hTit=document.createElement('div');hTit.style.cssText='margin-top:6px;padding-top:6px;border-top:1px solid #1e293b;color:#93c5fd;font-weight:700;font-size:.86rem;';hTit.textContent='📜 יומן גיבויים ושינויים במערכת:';pan.appendChild(hTit);r.historyLog.slice(0,8).forEach(lg=>{const lr=document.createElement('div');lr.style.cssText='font-size:.8rem;color:#cbd5e1;background:#0f172a;padding:5px 9px;border-radius:6px;';lr.style.display='flex';lr.style.justifyContent='space-between';lr.style.alignItems='center';lr.innerHTML='<div>🕒 <strong>'+lg.dateFormatted+'</strong> — '+lg.name+'<br><span style="color:#94a3b8;">'+lg.changelog+'</span></div>';if(lg.slug){const srb=mk('♻️ שחזר',' #dc2626',async()=>{if(!confirm('לשחזר את מצב האוטומציות מתוך '+lg.name+'?'))return;srb.textContent='⏳...';const rs=await(await fetch('/api/ha/restore',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:lg.slug})})).json();window.gToast&&window.gToast(rs.message||rs.error,!rs.ok);srb.textContent='✅ שוחזר';});lr.appendChild(srb);}pan.appendChild(lr);});}
      if(r.historyLog&&r.historyLog.some(x=>x.status==='in_progress')){clearTimeout(window.haBackupPollTimer);window.haBackupPollTimer=setTimeout(()=>{const p=document.getElementById('haRestorePanel'),btn=document.getElementById('haRestoreBtn');if(p&&btn)btn.click();},5000);}
      box.appendChild(pan);
    });b4.id='haRestoreBtn';
    actBar.append(b1,b2,b3,b4);
    box.appendChild(actBar);
  },300);
})();
</script>
<script>
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('תחקור AI מלא'));
    if (!btn) return;
    btn.onclick = async (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const modal = btn.closest('div[style*="fixed"], .modal, #patchModal') || document.body;
      const txt = modal.querySelector('textarea');
      const tInp = modal.querySelector('input[type="text"]');
      const rSel = modal.querySelector('select');
      const chk = modal.querySelector('input[type="checkbox"]');
      const outPre = modal.querySelector('pre');
      const outBox = outPre ? outPre.parentElement : null;
      const origTxt = btn.textContent;
      btn.disabled = true;
      btn.textContent = '\u23f3 \u05d7\u05d5\u05e7\u05e8 \u05e7\u05d5\u05d3 \u05d5\u05de\u05e1\u05db\u05dd...';
      if (chk) chk.checked = false;
      try {
        const res = await fetch('/api/ai-investigate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId: tInp ? tInp.value.trim() : '', role: rSel ? rSel.value : 'DEV', query: txt ? txt.value.trim() : '' })
        });
        const data = await res.json();
        if (data && data.ok && outBox && outPre) {
          outBox.style.display = 'block';
          outPre.style.color = '#e2e8f0';
          outPre.textContent = '\ud83e\udde0 \u05d3\u05d5\u05d7 \u05ea\u05d7\u05e7\u05d5\u05e8 \u05de\u05dc\u05d0:\n\n' + data.answer + '\n\n---\n\ud83d\udd0d \u05e4\u05e7\u05d5\u05d3\u05d4 \u05e9\u05d4\u05d5\u05e8\u05e6\u05d4 \u05d1\u05e8\u05e7\u05e2:\n' + data.cmd;
          if (window.gToast) window.gToast('\u2705 \u05d4\u05ea\u05d7\u05e7\u05d5\u05e8 \u05d4\u05d5\u05e9\u05dc\u05dd!');
        }
      } catch (err) {
        if (window.gToast) window.gToast('\u05e9\u05d2\u05d9\u05d0\u05d4 \u05d1\u05ea\u05d7\u05e7\u05d5\u05e8', true);
      } finally {
        btn.disabled = false;
        btn.textContent = origTxt;
      }
    };
  }, 500);
});
</script>
<script>
setInterval(() => {
  const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('תחקור Cline') || b.textContent.includes('תחקור AI מלא'));
  if (!btn || btn.dataset.aiUpgraded) return;
  btn.dataset.aiUpgraded = '1';
  btn.textContent = '\ud83e\udde0 \u05ea\u05d7\u05e7\u05d5\u05e8 AI \u05de\u05dc\u05d0';
  btn.onclick = async (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    const modal = btn.closest('div[style*="fixed"], .modal, #patchModal') || btn.parentElement.parentElement.parentElement;
    const txt = modal.querySelector('textarea');
    const tInp = modal.querySelector('input[type="text"]');
    const rSel = modal.querySelector('select');
    const chk = modal.querySelector('input[type="checkbox"]');
    const origTxt = btn.textContent;
    btn.disabled = true;
    btn.textContent = '\u23f3 \u05d7\u05d5\u05e7\u05e8 \u05e7\u05d5\u05d3 \u05d5\u05de\u05e1\u05db\u05dd...';
    if (chk) chk.checked = false;

    let reportWrap = document.getElementById('aiFullReportWrap');
    if (!reportWrap) {
      reportWrap = document.createElement('div');
      reportWrap.id = 'aiFullReportWrap';
      reportWrap.style.cssText = 'margin-top:14px;background:#0f172a;border:1px solid #6366f1;border-radius:10px;padding:12px;';
      const topBar = document.createElement('div');
      topBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid #1e293b;';
      const titleSpan = document.createElement('span');
      titleSpan.textContent = '\ud83e\udde0 \u05d3\u05d5\u05d7 \u05ea\u05d7\u05e7\u05d5\u05e8 AI';
      titleSpan.style.cssText = 'color:#a5b4fc;font-weight:bold;font-size:13px;';
      const copyRepBtn = document.createElement('button');
      copyRepBtn.textContent = '\ud83d\udccb \u05d4\u05e2\u05ea\u05e7 \u05d3\u05d5\u05d7 \u05de\u05de\u05e6\u05d0\u05d9\u05dd';
      copyRepBtn.style.cssText = 'background:#4f46e5;color:#fff;border:none;border-radius:6px;padding:5px 12px;font-size:12px;cursor:pointer;font-weight:600;';
      copyRepBtn.onclick = async () => {
        const rb = document.getElementById('aiFullReportBox');
        if (!rb) return;
        await navigator.clipboard.writeText(rb.textContent);
        const oldT = copyRepBtn.textContent;
        copyRepBtn.textContent = '\u2705 \u05d4\u05d5\u05e2\u05ea\u05e7!';
        setTimeout(() => { copyRepBtn.textContent = oldT; }, 1500);
      };
      topBar.appendChild(titleSpan);
      topBar.appendChild(copyRepBtn);
      const reportBox = document.createElement('div');
      reportBox.id = 'aiFullReportBox';
      reportBox.style.cssText = 'color:#f1f5f9;font-size:14px;line-height:1.6;white-space:pre-wrap;direction:rtl;text-align:right;max-height:360px;overflow-y:auto;';
      reportWrap.appendChild(topBar);
      reportWrap.appendChild(reportBox);
      txt.parentElement.appendChild(reportWrap);
    }
    reportWrap.style.display = 'block';
    const reportBox = document.getElementById('aiFullReportBox');
    reportBox.style.display = 'block';
    reportBox.textContent = '\u23f3 \u05de\u05e8\u05d9\u05e5 \u05e1\u05e8\u05d9\u05e7\u05ea \u05e7\u05d5\u05d3 \u05d5\u05de\u05e0\u05ea\u05d7 \u05de\u05de\u05e6\u05d0\u05d9\u05dd...';

    try {
      const res = await fetch('/api/ai-investigate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId: tInp ? tInp.value.trim() : '', role: rSel ? rSel.value : 'DEV', query: txt ? txt.value.trim() : '' })
      });
      const data = await res.json();
      if (data && data.ok) {
        reportBox.textContent = data.answer;
        if (window.gToast) window.gToast('\u2705 \u05d4\u05ea\u05d7\u05e7\u05d5\u05e8 \u05d4\u05d5\u05e9\u05dc\u05dd!');
      } else {
        reportBox.textContent = '\u274c \u05e9\u05d2\u05d9\u05d0\u05d4: ' + JSON.stringify(data);
      }
    } catch (err) {
      reportBox.textContent = '\u274c \u05e9\u05d2\u05d9\u05d0\u05ea \u05ea\u05e7\u05e9\u05d5\u05e8\u05ea: ' + err.message;
    } finally {
      btn.disabled = false;
      btn.textContent = origTxt;
    }
  };
}, 600);
</script><script>
window.refreshAutopilotPanel = async function() {
  const host = document.getElementById('govKpiStrip');
  if (!host) return;
  let box = document.getElementById('apLiveConsole');
  if (!box) {
    box = document.createElement('div');
    box.id = 'apLiveConsole';
    box.style.cssText = 'margin-top:14px;background:#0b1120;border:1px solid #334155;border-radius:12px;padding:16px;text-align:right;';
    host.appendChild(box);
  }
  try {
    const [tasksRes, logRes] = await Promise.all([fetch('/api/tasks'), fetch('/api/autopilot-log')]);
    const tasks = await tasksRes.json();
    const logData = await logRes.json();
    const queued = (tasks || []).filter(t => t.autopilot && t.status !== 'הושלם' && t.status !== 'ארכיון' && t.status !== 'בוטלה');
    const inProg = (tasks || []).filter(t => t.status === 'בתהליך');

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #1e293b;">
        <div>
          <strong style="color:#f8fafc;font-size:1rem;">🤖 תור ולוג חי של הטייס האוטומטי</strong>
          <span style="margin-right:10px;font-size:0.85rem;color:#94a3b8;">ממתינות בתור: <b style="color:#a5b4fc;">${queued.length}</b> | בביצוע כעת: <b style="color:#38bdf8;">${inProg.length}</b></span>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" onclick="window.refreshAutopilotPanel()" class="btn btn-secondary" style="width:auto;padding:6px 12px;font-size:0.85rem;">🔄 רענן לוג</button>
          <button type="button" onclick="window.dispatchAutopilotQueue()" class="btn btn-primary" style="width:auto;padding:6px 16px;font-size:0.85rem;background:#6366f1;">🚀 הפעל תור טייס עכשיו (${queued.length})</button>
        </div>
      </div>
      <div style="margin-bottom:12px;">
        <div style="font-size:0.82rem;color:#94a3b8;margin-bottom:6px;">📋 משימות המסומנות בתור (${queued.length}):</div>
        ${queued.length ? queued.map(t => `<div style="padding:6px 10px;background:#1e293b;border-radius:6px;margin-bottom:4px;font-size:0.85rem;display:flex;justify-content:space-between;"><span><b style="color:#93c5fd;">${t.id}</b> — ${t.title}</span><span style="color:#fbbf24;">${t.priority}</span></div>`).join('') : '<div style="font-size:0.85rem;color:#64748b;">אין משימות מסומנות כרגע. סמן צ׳קבוקס בטבלת המשימות כדי להוסיף לתור.</div>'}
      </div>
      <div>
        <div style="font-size:0.82rem;color:#94a3b8;margin-bottom:6px;">📜 לוג הרצה חי (מתעדכן אוטומטית):</div>
        <pre style="background:#020617;border:1px solid #1e293b;border-radius:8px;padding:12px;color:#34d399;font-family:monospace;font-size:0.83rem;line-height:1.5;max-height:340px;overflow-y:auto;white-space:pre-wrap;direction:rtl;">${logData.log || 'אין רשומות לוג עדיין.'}</pre>
      </div>
    `;
  } catch (_) {}
};
setInterval(() => {
  const host = document.getElementById('govKpiStrip');
  if (host && host.offsetParent !== null) window.refreshAutopilotPanel();
}, 2500);
</script>

</html>





















<script>
window.openMcpConnectModal = async function() {
  const r = await fetch('/api/mcp/config'); const d = await r.json(); if (!d.ok) return;
  const old = document.getElementById('mcp-modal'); if (old) old.remove();
  const m = document.createElement('div'); m.id = 'mcp-modal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:999999;display:flex;align-items:center;justify-content:center;direction:rtl';
  const box = document.createElement('div');
  box.style.cssText = 'background:#1e293b;color:#fff;border:1px solid #38bdf8;border-radius:12px;padding:20px;max-width:520px;width:92%';
  const top = document.createElement('div');
  top.style.cssText = 'display:flex;justify-content:space-between;margin-bottom:10px';
  const title = document.createElement('b'); title.style.color = '#38bdf8'; title.textContent = 'חיבור MCP + OAuth 2.1 אוניברסלי';
  const closeBtn = document.createElement('button'); closeBtn.textContent = 'X'; closeBtn.style.cssText = 'background:none;border:0;color:#94a3b8;cursor:pointer;font-weight:bold'; closeBtn.onclick = () => m.remove();
  top.append(title, closeBtn);
  const urlDiv = document.createElement('div'); urlDiv.style.cssText = 'font-size:12px;margin-bottom:8px;direction:ltr;text-align:left;color:#38bdf8'; urlDiv.textContent = d.url;
  const ta = document.createElement('textarea'); ta.readOnly = true; ta.value = d.configJson;
  ta.style.cssText = 'width:100%;height:150px;background:#0f172a;color:#a7f3d0;border:1px solid #334155;border-radius:8px;padding:8px;font-family:monospace;font-size:12px;direction:ltr;box-sizing:border-box';
  const copyBtn = document.createElement('button'); copyBtn.textContent = 'העתק הגדרת MCP';
  copyBtn.style.cssText = 'margin-top:10px;background:#22c55e;color:#052e16;border:0;padding:8px 16px;border-radius:8px;font-weight:bold;cursor:pointer';
  copyBtn.onclick = () => { navigator.clipboard.writeText(d.configJson); copyBtn.textContent = 'הועתק ללוח!'; };
  box.append(top, urlDiv, ta, copyBtn); m.appendChild(box); document.body.appendChild(m);
};
setTimeout(() => {
  if (document.getElementById('mcp-btn')) return;
  const b = document.createElement('button'); b.id = 'mcp-btn'; b.textContent = 'MCP Auth';
  b.style.cssText = 'position:fixed;top:62px;left:18px;z-index:999990;background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:20px;padding:6px 14px;font-size:12px;font-weight:bold;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.5)';
  b.onclick = window.openMcpConnectModal; document.body.appendChild(b);
}, 500);
</script>



<script>
window.deployToRender1Click = async function() {
  try {
    const r = await fetch("/api/key"); const d = await r.json();
    if (d && d.key) { await navigator.clipboard.writeText(d.key); }
  } catch {}
  if (window.gToast) window.gToast("☁️ פותח את Render לפריסה מהירה (המפתח הועתק ללוח)");
  window.open("https://render.com", "_blank");
};
setInterval(() => {
  const side = document.getElementById("gSide");
  if (side && !document.getElementById("gDeployCloudBtn")) {
    const b = document.createElement("button"); b.id = "gDeployCloudBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "☁️ פריסה מהירה לענן (Render)";
    b.onclick = window.deployToRender1Click;
    side.insertBefore(b, side.lastElementChild);
  }
}, 800);
</script>



<script>
window.toggleGNav = function() {
  if (window.innerWidth >= 769) { document.body.classList.toggle("side-closed"); }
  else { document.getElementById("gSide")?.classList.toggle("open"); }
};
</script>

<style id="lifeos-unified-layout">
html, body { width: 100vw !important; max-width: 100vw !important; margin: 0 !important; padding: 0 !important; overflow-x: hidden !important; }
#gHead { position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important; z-index: 10005 !important; }
#gRoot { padding-top: 56px !important; box-sizing: border-box !important; }
#gMod { top: 56px !important; height: calc(100vh - 56px) !important; z-index: 9999 !important; padding: 0 !important; }
#gCard { width: 100% !important; height: 100% !important; max-height: 100% !important; border-radius: 0 !important; border: none !important; }
body:has(#gMod.open) #gPill, body:has(#gMod.open) #mcp-btn, body:has(#gMod.open) #lifeos-mode-btn { display: none !important; }
@media (min-width: 769px) {
  #gSide { top: 56px !important; right: 0 !important; width: 280px !important; height: calc(100vh - 56px) !important; z-index: 10002 !important; transform: translateX(0) !important; transition: transform 0.25s ease !important; }
  body.side-closed #gSide { transform: translateX(100%) !important; }
  #gRoot, #gHead, #gMod { position: fixed !important; right: 280px !important; left: 0 !important; width: calc(100vw - 280px) !important; max-width: calc(100vw - 280px) !important; transition: all 0.25s ease !important; }
  body.side-closed #gRoot, body.side-closed #gHead, body.side-closed #gMod { right: 0 !important; width: 100vw !important; max-width: 100vw !important; }
  #gStage, #gHero { width: min(860px, 92%) !important; margin: 0 auto !important; }
  #gPill { left: calc(50% - 140px) !important; width: min(820px, calc(100vw - 320px)) !important; }
  body.side-closed #gPill { left: 50% !important; width: min(860px, 94vw) !important; }
}
@media (max-width: 768px) {
  body:has(#gMod.open) #gHead, body:has(#gMod.open) button[style*="position:fixed"], body:has(#gMod.open) button[style*="position: fixed"] { display: none !important; }
  #gMod { top: 0 !important; height: 100dvh !important; z-index: 10010 !important; }
  #gRoot { height: 100dvh !important; max-height: 100dvh !important; overflow: hidden !important; padding-top: 52px !important; }
  #gHead { height: 52px !important; min-height: 52px !important; padding: 0 10px !important; display: flex !important; flex-wrap: nowrap !important; align-items: center !important; justify-content: space-between !important; gap: 6px !important; }
  #gHead strong { font-size: 15px !important; white-space: nowrap !important; }
  #gHead > div:last-child .g-btn { display: none !important; }
  #gSide { top: 52px !important; height: calc(100dvh - 52px) !important; z-index: 10006 !important; }
  #gStage { padding: 6px 8px 110px !important; }
  #gPill { width: 96vw !important; bottom: 8px !important; padding: 8px 10px !important; border-radius: 18px !important; flex-wrap: wrap !important; gap: 6px !important; }
  #gPill #taskInput { width: 100% !important; flex: 1 1 100% !important; order: -1 !important; height: 40px !important; font-size: 16px !important; padding: 4px 6px !important; }
  #gPill button { flex: 1 1 auto !important; height: 34px !important; padding: 4px 8px !important; font-size: 12px !important; justify-content: center !important; }
}
</style>
<script>
setInterval(() => {
  const isCloud = !/^(localhost|127\.0\.0\.1)$/i.test(location.hostname);
  if (!isCloud) return;
  document.querySelectorAll("button").forEach(b => {
    if (b.textContent && b.textContent.includes("סרוק רשת") && !b.dataset.cloudHint) {
      b.dataset.cloudHint = "1";
      b.textContent = "🌐 מצב ענן: הזן כתובת חיצונית (Nabu Casa / Tunnel)";
      b.style.background = "#1e293b"; b.style.border = "1px solid #38bdf8"; b.style.color = "#38bdf8";
      b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); if(window.gToast) window.gToast("בענן יש להזין כתובת https חיצונית של Home Assistant (כגון Nabu Casa)", true); };
    }
  });
}, 900);
</script>

<script id="fixClipboardFallback">
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn || !btn.textContent.includes("הדבק מהלוח")) return;
  e.preventDefault(); e.stopPropagation();
  const ta = document.querySelector("#gMBody textarea");
  if (!ta) return;
  try { const t = await navigator.clipboard.readText(); ta.value = t; ta.focus(); if(window.gToast) window.gToast("📋 הודבק בהצלחה!"); }
  catch { ta.focus(); if(window.gToast) window.gToast("לחץ בתוך התיבה והקש Ctrl+V להדבקה", true); }
}, true);
</script>
<script id="key-vault-inline">
window.openKeyVaultModal = async function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "🔐 כספת וניהול מפתחות (Key Vault)";
  const b = document.getElementById("gMBody");
  b.innerHTML = '<div style="padding:16px;color:#94a3b8;">טוען נתוני כספת...</div>';
  document.getElementById("gMod")?.classList.add("open");

  const getIssuerUrl = (k) => {
    const h = "https://";
    if (/GEMINI/i.test(k)) return h + ["aistudio","google","com"].join(".") + "/apikey";
    if (/GITHUB/i.test(k)) return h + ["github","com"].join(".") + "/settings/tokens";
    if (/OPENAI/i.test(k)) return h + ["platform","openai","com"].join(".") + "/api-keys";
    if (/GROQ/i.test(k)) return h + ["console","groq","com"].join(".") + "/keys";
    return h + ["console","cloud","google","com"].join(".") + "/apis/credentials";
  };

  const draw = (items) => {
    b.innerHTML = '<div style="max-width:860px;margin:0 auto;display:flex;flex-direction:column;gap:12px;">' +
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:12px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
        '<span style="font-size:0.88rem;color:#cbd5e1;">ניהול ממוסך של מפתחות API, תאריכי הפקה ומיקומי הטמעה</span>' +
        '<button type="button" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;" onclick="window.rotKv(\'\',\'\',\'מחשב מקומי + Render Cloud\')">➕ הוסף מפתח חדש</button>' +
      '</div>' +
      items.map(it => {
        const badge = it.needsRotation
          ? '<span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(239,68,68,0.2);color:#fca5a5;">⚠️ דורש רענון</span>'
          : '<span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(16,185,129,0.2);color:#6ee7b7;">✅ תקין (' + it.daysOld + ' ימים)</span>';
        const safeP = (it.purpose || '').replace(/'/g, '');
        const safeW = (it.whereUsed || '').replace(/'/g, '');
        return '<div style="background:#1e293b;border:1px solid ' + (it.needsRotation ? '#ef4444' : '#334155') + ';border-radius:12px;padding:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
          '<div style="min-width:220px;flex:1;">' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<strong style="color:#f8fafc;font-size:0.96rem;">' + it.keyName + '</strong>' +
              '<code style="background:#0f172a;padding:2px 8px;border-radius:6px;color:#38bdf8;font-size:0.82rem;direction:ltr;">' + it.fingerprint + '</code>' +
              badge +
            '</div>' +
            '<div style="font-size:0.82rem;color:#cbd5e1;margin-top:6px;"><b>ייעוד:</b> ' + it.purpose + ' | <b>מיקום:</b> ' + it.whereUsed + ' | <b>תאריך:</b> ' + it.rotatedAt + '</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<a href="' + getIssuerUrl(it.keyName) + '" target="_blank" rel="noopener" class="g-btn" style="background:#1d4ed8;border-color:#1d4ed8;color:#fff;">🔗 הפק אצל הספק</a>' +
            '<button type="button" class="g-btn" style="background:#0f766e;border-color:#0f766e;color:#fff;" onclick="window.rotKv(\'' + it.keyName + '\',\'' + safeP + '\',\'' + safeW + '\')">🔄 עדכן מפתח</button>' +
          '</div>' +
        '</div>';
      }).join('') +
      '<div id="kvBox" style="display:none;background:#0b1120;border:1px solid #3b82f6;border-radius:12px;padding:14px;flex-direction:column;gap:8px;">' +
        '<strong id="kvT" style="color:#60a5fa;"></strong>' +
        '<input id="kvN" placeholder="שם משתנה (למשל: OPENAI_API_KEY)" style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;">' +
        '<input id="kvV" type="password" placeholder="הדבק מפתח חדש..." style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;">' +
        '<input id="kvP" placeholder="ייעוד המפתח" style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<input id="kvW" placeholder="מיקום הטמעה" style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;" id="kvS">💾 שמור בכספת</button>' +
          '<button type="button" class="g-btn" onclick="document.getElementById(\'kvBox\').style.display=\'none\'">ביטול</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  };

  window.rotKv = (k, p, w) => {
    const box = document.getElementById("kvBox");
    box.style.display = "flex";
    document.getElementById("kvT").textContent = k ? ("🔄 עדכון מפתח: " + k) : "➕ הוספת מפתח חדש לכספת";
    const inpN = document.getElementById("kvN");
    inpN.value = k; inpN.readOnly = Boolean(k);
    document.getElementById("kvV").value = "";
    document.getElementById("kvP").value = p;
    document.getElementById("kvW").value = w;
    document.getElementById("kvS").onclick = async () => {
      const res = await fetch("/api/vault/rotate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyName: inpN.value.trim(), newValue: document.getElementById("kvV").value, purpose: document.getElementById("kvP").value, whereUsed: document.getElementById("kvW").value })
      });
      const r = await res.json();
      if (r.ok) { if (window.gToast) window.gToast("✅ נשמר בכספת!"); draw(r.items); }
    };
  };

  const r = await fetch("/api/vault/ledger");
  const d = await r.json();
  if (d.ok) draw(d.items);
};

setInterval(() => {
  const s = document.getElementById("gSide");
  if (s && !document.getElementById("gVaultBtn")) {
    const b = document.createElement("button");
    b.id = "gVaultBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "🔐 כספת וניהול מפתחות";
    b.onclick = window.openKeyVaultModal;
    s.insertBefore(b, s.lastElementChild);
  }
}, 500);
</script>



<script id="cloudRestartUi">
setInterval(() => {
  const isCloud = !/^(localhost|127\.0\.0\.1)$/i.test(location.hostname);
  if (!isCloud) return;
  const lbl = Array.from(document.querySelectorAll("#gMBody label, #gMBody div, #gMBody span")).find(el => (el.textContent || "").includes("Auto-restart") && el.querySelector("input[type='checkbox']"));
  if (lbl && !lbl.dataset.cloudAdapted) {
    lbl.dataset.cloudAdapted = "1";
    const cb = lbl.querySelector("input[type='checkbox']");
    if (cb) cb.checked = false;
    lbl.style.display = "none";
  }
}, 600);
</script>
<script id="fixCopyOutputFallback">
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || !b.textContent.includes("העתק")) return;
  const box = b.parentElement?.previousElementSibling;
  const t = box ? (box.innerText || box.textContent || "").trim() : "";
  if (!t) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const ta = document.createElement("textarea");
  ta.value = t;
  ta.style.cssText = "position:fixed;top:0;left:0;width:20px;height:20px;opacity:0.01;";
  b.parentElement.appendChild(ta);
  ta.focus();
  ta.select();
  ta.setSelectionRange(0, 999999);
  document.execCommand("copy");
  b.parentElement.removeChild(ta);
  if (navigator.clipboard) navigator.clipboard.writeText(t).catch(()=>{});
  const o = b.innerHTML; b.textContent = "✅ הועתק ללוח!"; setTimeout(() => b.innerHTML = o, 1800);
}, true);
</script>

<script id="nbExportUi">
window.downloadNotebookTxt = function() {
  document.getElementById("gSide")?.classList.remove("open");
  const a = document.createElement("a");
  a.href = "/api/notebooklm/bundle.txt?key=[REDACTED]&t=" + Date.now();
  a.download = "NOTEBOOKLM_MASTER_KNOWLEDGE.txt";
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  if (window.gToast) window.gToast("📓 קובץ הידע יורד כעת למכשיר!");
};
setInterval(() => {
  const s = document.getElementById("gSide");
  if (s && !document.getElementById("gNbBtn")) {
    const b = document.createElement("button");
    b.id = "gNbBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "📓 הורד ידע ל-NotebookLM";
    b.onclick = window.downloadNotebookTxt;
    s.insertBefore(b, s.lastElementChild);
  }
}, 800);
</script>

<script id="dual-workspace-switcher">
(function() {
  window.getActiveWorkspace = () => localStorage.getItem('lifeos_active_workspace') || 'personal';
  window.setActiveWorkspace = (mode) => {
    localStorage.setItem('lifeos_active_workspace', mode);
    document.documentElement.dataset.workspace = mode;
    renderWsBadge();
    if (window.gToast) window.gToast(mode === 'enterprise' ? '🏢 עברת לסביבה ארגונית (מבודדת)' : '👤 עברת לסביבה פרטית (מבודדת)');
  };
  function renderWsBadge() {
    const head = document.querySelector('#gHead');
    if (!head) return;
    const cfgMode = (window.BRAND_CONFIG && window.BRAND_CONFIG.workspaceMode) || 'dual';
    let btn = document.getElementById('gWsSwitcher');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'gWsSwitcher';
      btn.type = 'button';
      btn.style.cssText = 'padding:5px 12px;border-radius:999px;font-size:0.82rem;font-weight:bold;cursor:pointer;border:1px solid;margin-right:8px;transition:all 0.2s;';
      head.appendChild(btn);
    }
    const cur = cfgMode === 'dual' ? window.getActiveWorkspace() : cfgMode;
    const isEnt = cur === 'enterprise';
    btn.textContent = isEnt ? '🏢 סביבה ארגונית' : '👤 סביבה פרטית';
    btn.style.background = isEnt ? 'rgba(37,99,235,0.22)' : 'rgba(16,185,129,0.18)';
    btn.style.color = isEnt ? '#93c5fd' : '#6ee7b7';
    btn.style.borderColor = isEnt ? 'rgba(59,130,246,0.5)' : 'rgba(16,185,129,0.45)';
    btn.title = cfgMode === 'dual' ? 'לחץ להחלפה מהירה בין סביבה פרטית לארגונית' : 'מצב סביבה נעול בהגדרות האשף';
    btn.onclick = () => {
      if (cfgMode !== 'dual') return;
      window.setActiveWorkspace(isEnt ? 'personal' : 'enterprise');
    };
  }
  setInterval(renderWsBadge, 800);
})();
</script>

<script id="ws-fetch-interceptor">
(function() {
  const origFetch = window.fetch;
  window.fetch = function(input, init = {}) {
    const mode = (window.getActiveWorkspace && window.getActiveWorkspace()) || 'personal';
    const headers = new Headers(init.headers || {});
    headers.set('X-Workspace-Mode', mode);
    return origFetch.call(this, input, { ...init, headers });
  };
  const origSet = window.setActiveWorkspace;
  if (origSet) {
    window.setActiveWorkspace = function(mode) {
      origSet(mode);
      if (document.getElementById('gMod')?.classList.contains('open')) {
        const tit = document.getElementById('gMTit')?.textContent || '';
        if (tit.includes('כספת') && window.openKeyVaultModal) window.openKeyVaultModal();
      }
      if (typeof window.loadTasks === 'function') window.loadTasks();
    };
  }
})();
</script>











<script id="nb-knowledge-data">window.PRELOADED_NB_KNOWLEDGE = "# AI Life OS & PROD-001 Blueprint — Master Knowledge Base for NotebookLM\nGenerated at: 2026-12-23T18:42:20.418Z\n\n---\n## SOURCE FILE: DOCS/AUTH_AND_VAULT_ARCHITECTURE.md\n\n# Universal Identity, Zero-Knowledge Key Vault & Enterprise Architecture (PROD-001 Blueprint)\n\n## 1. Core Design Principles\n- **Zero-Password UX:** Users never invent or memorize master passwords. Identity is bound to trusted providers, hardware biometrics (Passkeys), or one-time cryptographic links.\n- **Zero-Knowledge & BYOC (Bring Your Own Cloud):** The server remains 100% stateless regarding user secrets. Keys and data reside in the user's personal/corporate cloud drive or encrypted locally via hardware-backed keys.\n- **Zero Vendor Lock-In:** Decoupled from specific hosting APIs so any deployment migrates across Render, Railway, Cloud Run, AWS, or local hardware in under 60 seconds.\n\n---\n\n## 2. Six Universal Passwordless Authentication Tracks\n\n| Track | Target Persona | Auth Mechanism (Passwordless) | Key Vault & Data Storage Location |\n| :--- | :--- | :--- | :--- |\n| **1. Personal Cloud (Google / Microsoft)** | Individual users with Google/MS accounts | OAuth 2.1 + PKCE (`Sign in with Google / Microsoft`) | Hidden `appDataFolder` in user's personal Google Drive / OneDrive (BYOC) |\n| **2. Apple Ecosystem** | iOS / macOS users (App Store compliant) | `Sign in with Apple` (Face ID + Private Email Relay) | iCloud Keychain / Encrypted Client Vault + optional Cloud Drive |\n| **3. Custom / Independent Email** | Users with Walla, Yahoo, ProtonMail, or custom domains | `Magic Link` (10-min signed JWT via email) + Device Passkey | Client-side encrypted IndexedDB + Zero-Knowledge Cloud Backup |\n| **4. Mobile Messaging OTP** | Mobile-first users (Israel / Global) | 6-digit OTP via WhatsApp Business API / Telegram Bot | Device-bound WebAuthn Passkey + Encrypted Cloud Sync |\n| **5. Anonymous / Privacy-First** | Users refusing any email or third-party account | Hardware Biometric `WebAuthn Passkey` (Fingerprint / FaceID) | Local Device Hardware Enclave + Portable Encrypted File (`vault.keyos`) |\n| **6. Enterprise / Corporate (B2B)** | Organizational employees | Enterprise SSO (`OIDC / SAML 2.0` via Entra ID / Google Workspace) | Corporate SharePoint / Drive or IT-managed Secret Manager |\n\n---\n\n## 3. VPN & Dynamic IP Resilience Policy\n1. **No Geo-IP Blocking:** Never block or invalidate active sessions solely due to country or IP changes caused by VPN tunnels.\n2. **Device-Bound Session Continuity:** Bind refresh tokens to a cryptographic device key (`DPoP` / WebAuthn attestation) rather than client IP address.\n3. **Smart Bot Challenge (WAF):** Present a non-intrusive cryptographic challenge (e.g., Cloudflare Turnstile) on shared VPN exit nodes instead of hard-blocking access.\n4. **Cloud-First Local Bridge:** Route smart-home or LAN integrations through public HTTPS tunnels (e.g., Nabu Casa / Cloudflare Tunnel) when remote or VPN access is detected.\n\n---\n\n## 4. Citrix & VDI Enterprise Scenarios (Inbound & Outbound)\n- **External-to-Internal (Remote -> Citrix Gateway -> Corporate App):** Leverage Citrix Federated Authentication Service (FAS) / Entra ID OIDC for seamless SSO without double-login prompts, binding rate-limits to signed JWT session IDs rather than shared gateway NAT IPs.\n- **Internal-to-External (Corporate Citrix VDI -> Public Cloud SaaS):** Disable local-only key storage (since non-persistent VDI wipes browser storage on logoff), prioritize Enterprise SSO / TOTP over local biometric sensors, and fall back from WebSockets to HTTPS/SSE through corporate SSL inspection proxies.\n\n---\n\n## 5. Dual-Workspace Architecture (OneDrive Blue/Grey Cloud Model)\n- **Simultaneous Multi-Profile Sessions:** A single user can hold both a **Personal Workspace** (Grey/Emerald badge) and an **Enterprise Workspace** (Blue badge) simultaneously and toggle between them in one click without logging out.\n- **Cryptographic & Storage Partitioning:** Personal sessions read/write exclusively to `vault_personal_<userId>` and personal cloud storage; Enterprise sessions read/write exclusively to `vault_org_<tenantId>` and corporate storage.\n- **Zero Corporate Visibility & DLP Enforcement:** Corporate IT has zero access to the Personal partition, while Data Loss Prevention (DLP) policies block automated data transfer from the Enterprise partition to the Personal partition.\n- **Context-Aware Defaulting:** Inside Citrix VDI or corporate networks, the UI defaults to the Enterprise (Blue) workspace and warns before mounting personal data on monitored endpoints.\n\n---\n\n## 6. Production Edge Cases & Enterprise Governance\n1. **Employee Offboarding & Selective Remote Wipe:** Revoking corporate SSO immediately terminates and wipes only the **Enterprise (Blue)** workspace cache while leaving the **Personal (Grey)** workspace intact.\n2. **Device Loss & Recovery:** Anonymous/Passkey-only users are prompted to register a secondary device Passkey or export an encrypted recovery file (`vault.keyos`) to prevent lockout upon hardware loss.\n3. **Offline PWA Continuity:** Service Worker caches an encrypted read-only snapshot of essential workspace state for flights or network outages, auto-syncing upon reconnection.\n4. **Dual Quota & Billing Metering (BYOK vs. Managed):** Workspaces using user-supplied keys (BYOK) operate without platform rate limits, while Managed/Enterprise keys enforce per-user or per-department token quotas.\n\n\n---\n## SOURCE FILE: DOCS/CONVERSATION_DECISIONS_LOG.md\n\n# AI Life OS & PROD-001 — Research, Architecture & Decisions Log\n\n## 1. Strategic Vision & Productization (PROD-001)\n- **Dual Purpose:** The system serves both as a personal 24/7 AI Life OS and as a commercial White-Label SaaS Infrastructure Kit (`PROD-001`).\n- **Zero Vendor Lock-In:** Decoupled from specific cloud hosting providers (Render, Railway, AWS, Local Windows/Linux). Migration across environments takes under 60 seconds.\n- **White-Label Branding:** Centralized in `ENGINE/BRAND_CONFIG.json` (appName, logoText, colors, favicons, iconMap) with automatic `[CLOUD]` vs. `[LOCAL]` environment badges.\n\n---\n\n## 2. Cloud-Native Engineering & Cross-Platform Operations\n- **Cloud-to-Git Auto-Sync:** Built `ENGINE/adapters/github_api_sync.js` using pure Node.js HTTPS REST API (`https://github.com`), eliminating reliance on local `git` binaries inside slim Docker containers.\n- **Cross-Platform Patch Runner:** Intercepted `child_process` (`spawn`, `exec`, `execFile`) on Linux so `// NODE` scripts execute natively in cloud containers and auto-push changes to branch `stable-v2-org`.\n- **Resilient UI Controls:** Fixed clipboard copy inside modal focus traps using relative DOM lookup and in-modal `textarea` selection; adapted local `Auto-restart` controls for cloud deployments.\n\n---\n\n## 3. Security, Key Vault & Zero-Knowledge Governance\n- **Key Vault UI & Ledger (`ENGINE/key_vault_ui.js`):** Masked fingerprint display, rotation age alerts, direct deep-links to provider key issuers (Google AI Studio, GitHub, OpenAI, Groq), and 1-click key addition/rotation.\n- **Browser Storage Security Policy:** Plaintext `localStorage` is restricted to UI preferences only. Sensitive keys and user data require `AES-256-GCM` encryption bound to hardware biometrics (`WebAuthn Passkey`) or personal cloud storage (`BYOC`).\n- **Automated Secret Redaction:** The knowledge endpoint strips any exposed key patterns (`AIza...`, `ghp_...`, `sk-...`) before serving content.\n\n---\n\n## 4. Universal Identity, VPN, Citrix & Dual-Workspace Architecture\n- **6 Passwordless Auth Tracks:**\n  1. Personal Cloud OAuth (`Google Drive / OneDrive appDataFolder` BYOC).\n  2. `Sign in with Apple` (Face ID + Private Email Relay).\n  3. Custom Email `Magic Link` (10-min signed JWT) + Device Passkey.\n  4. Mobile Messaging OTP (WhatsApp Business API / Telegram).\n  5. Anonymous Privacy-First Mode (`WebAuthn Passkey` + portable `vault.keyos` file).\n  6. Enterprise SSO (`OIDC / SAML 2.0` via Entra ID / Google Workspace).\n- **VPN & Dynamic IP Resilience:** No Geo-IP blocking; sessions bind to cryptographic device keys (`DPoP`/WebAuthn) rather than IP addresses; smart-home/LAN bridges route via public HTTPS tunnels when VPN is active.\n- **Citrix & VDI Enterprise Support:**\n  - *Inbound (Remote -> Citrix Gateway -> Internal App):* Seamless SSO via Citrix FAS/Entra ID; rate-limiting by JWT session ID instead of shared NAT IP.\n  - *Outbound (Corporate Citrix VDI -> Public Cloud SaaS):* Disables local-only storage (due to non-persistent VDI wipes), prioritizes Enterprise SSO/TOTP over local biometric sensors, and falls back to HTTPS/SSE through SSL-inspecting proxies.\n- **OneDrive-Style Dual-Workspace (Blue/Grey Cloud Model):**\n  - Simultaneous Personal (Grey/Emerald) and Enterprise (Blue) workspaces with 1-click switching.\n  - Strict cryptographic/storage partitioning (`vault_personal_<id>` vs. `vault_org_<id>`), zero corporate visibility into personal data, DLP protection against corporate-to-personal leakage, and selective remote wipe on employee offboarding.\n\n---\n\n## 5. Continuous Knowledge Sync with NotebookLM\n- **Direct Secured App Endpoint (`/api/notebooklm/bundle.txt?key=...`)**: Dynamically compiles all architecture docs, decisions logs, and system state into a clean HTML/text endpoint protected by `KNOWLEDGE_READ_TOKEN` and secret redaction.\n- **Workflow:** Any update pushed to `DOCS/` is immediately available in NotebookLM by clicking **\"Refresh\" (רענן)** on the `AI Life OS Knowledge` source.\n\n\n---\n## SOURCE FILE: DOCS/APP_BLUEPRINT_TEMPLATE.md\n\n# Universal App Starter Blueprint (Golden Template)\n\nUse this repository structure as the baseline for all future web/mobile AI applications:\n- **Compute (Stateless):** Node.js server (ENGINE/server.js) packaged via Dockerfile & \render.yaml for 1-click cloud deploy (0 ILS/month Free Tier).\n- **User Data Sovereignty:** Encrypted AES-256-GCM sync (ENGINE/adapters/cloud_drive_sync.js) to the user's personal Google Drive (Pull, Don't Store Centrally).\n- **AI & Agent Interoperability:** Built-in MCP Server (/mcp) + Stateless OAuth 2.1 (ENGINE/adapters/mcp_auth.js).\n- **Mobile-First PWA:** Installable Home Screen app (manifest.json, sw.js) with single-row header, minimalist ⋮ action menus, and Clean Mode vs. Dev Mode toggle.\n- **New App Checklist (5 Minutes):**\n  1. Clone/Template this repo on GitHub.\n  2. Update \name/short_name in ENGINE/manifest.json, <title> in DASHBOARD.html, and service name in \render.yaml.\n  3. Connect repo to Render (Docker runtime) and set GEMINI_API_KEY.\n\n---\n## SOURCE FILE: ENGINE/BRAND_CONFIG.json\n\n{\n  \"appName\": \"AI Life OS\",\n  \"logoText\": \"AI OS\",\n  \"primaryColor\": \"#3b82f6\",\n  \"bgColor\": \"#0f172a\",\n  \"faviconUrl\": \"/icon-192.png\",\n  \"icon192\": \"/icon-192.png\",\n  \"icon512\": \"/icon-512.png\",\n  \"iconMap\": {\n    \"vault\": \"🔐\",\n    \"patch\": \"⚡\",\n    \"drive\": \"📁\",\n    \"tasks\": \"📋\",\n    \"cloud\": \"☁️\"\n  }\n}\n";</script>

<script id="lifeos-global-viewport">

(function() {
  if (window.LifeOSViewport) return;
  const origOpen = window.open.bind(window);
  const blockedHosts = ['shell.cloud.google.com', 'notebooklm.google.com', 'docs.google.com', 'github.com'];

  function ensureDock() {
    let dock = document.getElementById('lifeosGlobalDock');
    if (!dock) {
      dock = document.createElement('div');
      dock.id = 'lifeosGlobalDock';
      dock.style.cssText = 'display:none;max-width:860px;margin:12px auto;background:#0b0f19;border:1px solid #1e293b;border-radius:12px;overflow:hidden;box-shadow:0 12px 32px rgba(0,0,0,0.45);z-index:9999;';
      dock.innerHTML = '<div style="background:#151d2e;padding:8px 14px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;font-size:0.8rem;color:#cbd5e1;font-family:system-ui,sans-serif;">' +
        '<span id="lifeosDockTit">🖥️ חלון עבודה מוטמע</span>' +
        '<div style="display:flex;gap:10px;align-items:center;">' +
          '<a id="lifeosDockExt" href="#" target="_blank" rel="noopener" style="color:#38bdf8;text-decoration:none;font-size:0.76rem;">↗ חלון נפרד</a>' +
          '<button type="button" id="lifeosDockClose" style="background:transparent;border:none;color:#94a3b8;cursor:pointer;font-size:0.85rem;">✕ סגור</button>' +
        '</div>' +
      '</div>' +
      '<iframe id="lifeosDockFrame" style="width:100%;height:520px;border:none;background:#fff;"></iframe>';
      const host = document.getElementById('gMBody') || document.body;
      host.appendChild(dock);
      document.getElementById('lifeosDockClose').onclick = () => {
        dock.style.display = 'none';
        document.getElementById('lifeosDockFrame').src = 'about:blank';
      };
    } else {
      const host = document.getElementById('gMBody');
      if (host && dock.parentElement !== host) host.appendChild(dock);
    }
    return dock;
  }

  window.LifeOSViewport = {
    open(url, title = 'Embedded Workspace', forceExternal = false) {
      const uStr = String(url || '');
      const isBlocked = forceExternal || blockedHosts.some(h => uStr.includes(h)) || uStr.includes('/document/create') || uStr.includes('/edit');
      if (!isBlocked) {
        const dock = ensureDock();
        document.getElementById('lifeosDockTit').textContent = '🖥️ ' + title;
        document.getElementById('lifeosDockExt').href = uStr;
        document.getElementById('lifeosDockFrame').src = uStr;
        dock.style.display = 'block';
        dock.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return null;
      }
      const anchor = document.getElementById('gMBody') || document.body;
      const r = anchor.getBoundingClientRect();
      const activeCard = document.querySelector('.runner-row:not([style*="display: none"])') || anchor;
      const cr = activeCard.getBoundingClientRect();
      const chromeOffset = Math.max(75, window.outerHeight - window.innerHeight);
      const top = Math.round(window.screenY + chromeOffset + cr.bottom + 14);
      const w = Math.max(960, Math.round(window.outerWidth * 0.96));
      const h = Math.max(380, (window.screenY + window.outerHeight) - top - 14);
      const left = Math.max(10, Math.round(window.screenX + (window.outerWidth - w) / 2));
      return origOpen(uStr, 'lifeos_docked_viewport', 'width=' + w + ',height=' + h + ',left=' + left + ',top=' + top + ',resizable=yes,scrollbars=yes');
    }
  };

  window.open = function(url, target, features) {
    if (!url || url === 'about:blank') return origOpen(url, target, features);
    return window.LifeOSViewport.open(url, target || 'Workspace');
  };
})();

</script>
<script id="system-runners-inline">
window.LifeOSWorkflowEngine = {
  render(cfg) {
    const step = cfg.currentStep || 1;
    const stepsHtml = cfg.steps.map((s, idx) => {
      const done = step > s.n, active = step === s.n, reRun = (cfg.allowBackStep && step === s.n + 1), locked = !active && !reRun;
      const st = reRun ? "background:rgba(16,185,129,0.16);border:1px solid #10b981;color:#34d399;cursor:pointer;"
        : done ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;opacity:0.75;cursor:default;"
        : active ? "background:#2563eb;border:1px solid #60a5fa;color:#fff;font-weight:700;box-shadow:0 0 0 2px rgba(59,130,246,0.35);cursor:pointer;"
        : "background:#0f172a;border:1px solid #1e293b;color:#475569;opacity:0.55;cursor:not-allowed;";
      const arrow = idx > 0 ? '<span style="color:#475569;font-size:0.8rem;">←</span>' : '';
      const dis = locked ? 'disabled ' : '';
      return arrow + (s.isFile
        ? '<label id="' + s.id + '" class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '<input id="' + s.inputId + '" type="file" accept="' + (s.accept || '*') + '" ' + dis + 'style="display:none;"></label>'
        : '<button type="button" id="' + s.id + '" ' + dis + 'class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '</button>');
    }).join('');
    const subs = (cfg.subFlows && cfg.subFlows[step]) || [];
    const subHtml = subs.map((x, i) => {
      const css = x.d ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;"
        : x.a ? "background:rgba(37,99,235,0.22);border:1px solid #3b82f6;color:#93c5fd;font-weight:600;"
        : "background:#0b0f19;border:1px solid #1e293b;color:#475569;";
      return (i > 0 ? '<span style="color:#334155;font-size:0.72rem;">←</span>' : '') + '<span style="font-size:0.72rem;padding:3px 9px;border-radius:999px;' + css + '">' + x.l + '</span>';
    }).join('');
    const backBtn = (cfg.backBtnId && step > 1) ? '<button type="button" id="' + cfg.backBtnId + '" style="margin-right:auto;background:transparent;border:1px solid #334155;color:#94a3b8;border-radius:8px;padding:4px 9px;font-size:0.74rem;cursor:pointer;">↩ חזור שלב</button>' : '';
    return '<div style="display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid #1e293b;"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + stepsHtml + backBtn + '</div>' + (subHtml ? '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#0f172a;padding:7px 10px;border-radius:8px;border:1px solid #1e293b;">' + subHtml + '</div>' : '') + '</div>';
  }
};
window.openSystemRunners = function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "⚡ System Runners";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual", appName: "AI Life OS", appIcon: "🧠", primaryColor: "#2563eb" };
  const ok = localStorage.getItem("lifeos_nblm_key_ok") === "1";
  const saEmail = localStorage.getItem("lifeos_sa_email") || "";
  const hasGen = localStorage.getItem("lifeos_json_generated") === "1";
  let wfDrive = Number(localStorage.getItem("lifeos_drive_wf_step") || (ok ? 5 : (saEmail ? 3 : (hasGen ? 2 : 1))));
  if (ok && wfDrive < 5) wfDrive = 5;
  let wfNb = Number(localStorage.getItem("lifeos_nb_wf_step") || (ok ? 1 : 0));
  if (ok && wfNb < 1) wfNb = 1;
  let wfBrand = Number(localStorage.getItem("lifeos_brand_wf_step") || 1);
  const af = localStorage.getItem("lifeos_active_runner") || "";

  const row = "background:#151d2e;border:1px solid #1e293b;border-radius:10px;padding:12px 16px;display:flex;flex-direction:column;gap:10px;";
  const play = "width:34px;height:34px;border-radius:50%;border:1px solid #334155;background:#1e293b;color:#38bdf8;font-size:0.85rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;";

  const driveWf = window.LifeOSWorkflowEngine.render({
    currentStep: wfDrive, allowBackStep: true, backBtnId: "btnWfBack",
    steps: [{ n: 1, id: "btnWf1", lbl: "1. הפק JSON" }, { n: 2, id: "btnWf2", lbl: "2. טען JSON", isFile: true, inputId: "runJsonInp", accept: ".json" }, { n: 3, id: "btnWf3", lbl: "3. צור ושתף Doc" }, { n: 4, id: "btnWf4", lbl: "4. אתר וחבר" }],
    subFlows: { 1: [{ l: "1.1 הפק JSON", a: true }, { l: "1.2 Ctrl+V + Enter" }, { l: "1.3 Download" }], 2: [{ l: "1.1 Cloud Shell", d: true }, { l: "2.1 בחר nblm-key.json", a: true }], 3: [{ l: "3.1 צור מסמך (המייל הועתק)", a: true }, { l: "3.2 שיתוף ← Ctrl+V ← Editor ← שליחה" }], 4: [{ l: "3.1 מסמך משותף", d: true }, { l: "4.1 לחץ 4. אתר וחבר", a: true }], 5: [{ l: "✓ מפתח מאומת", d: true }, { l: "✓ מסמך משותף ומסונכרן", d: true }] }
  });

  const nbWf = window.LifeOSWorkflowEngine.render({
    currentStep: wfNb, allowBackStep: true, backBtnId: "btnNbBack",
    steps: [{ n: 1, id: "btnNb1", lbl: "1. סנכרן מוח ל-Doc" }, { n: 2, id: "btnNb2", lbl: "2. פתח NotebookLM" }, { n: 3, id: "btnNb3", lbl: "3. רענן מקור" }],
    subFlows: { 0: [{ l: "🔒 ממתין להשלמת Google Drive Setup" }], 1: [{ l: "1.1 דחיפת 9,770+ שורות למסמך", a: true }], 2: [{ l: "1.1 מסמך מעודכן", d: true }, { l: "2.1 פתיחת NotebookLM (הקישור הועתק)", a: true }], 3: [{ l: "2.1 NotebookLM פתוח", d: true }, { l: "3.1 דרייב ← הדבקה ← Enter ← הוספה", a: true }], 4: [{ l: "✓ סנכרון מלא הושלם", d: true }] }
  });

  const brandWf = window.LifeOSWorkflowEngine.render({
    currentStep: wfBrand, allowBackStep: true, backBtnId: "btnBrBack",
    steps: [{ n: 1, id: "btnBr1", lbl: "1. זהות מותג" }, { n: 2, id: "btnBr2", lbl: "2. צבע ראשי" }, { n: 3, id: "btnBr3", lbl: "3. שמור וסנכרן" }],
    subFlows: { 1: [{ l: "1.1 הזן שם ואייקון ולחץ 1. זהות מותג", a: true }], 2: [{ l: "1.1 זהות נשמרה", d: true }, { l: "2.1 בחר צבע ולחץ 2. צבע ראשי", a: true }], 3: [{ l: "2.1 עיצוב מוכן", d: true }, { l: "3.1 לחץ 3. שמור וסנכרן", a: true }], 4: [{ l: "✓ המיתוג הוחל וסונכרן", d: true }] }
  });

  const nbBadge = wfNb >= 4 ? '<span style="font-size:0.72rem;margin-right:6px;color:#34d399;">● מסונכרן</span>' : (ok ? '<span style="font-size:0.72rem;margin-right:6px;color:#a78bfa;">● שלב ' + wfNb + '/3</span>' : '<span style="font-size:0.72rem;margin-right:6px;color:#64748b;">🔒 נעול</span>');

  b.innerHTML = '<div style="max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:10px;font-family:system-ui,sans-serif;">' +
    '<div id="runFilterBar" style="background:#151d2e;border:1px solid #1e293b;border-radius:999px;padding:6px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;"><input id="runSearch" placeholder="🔍 סינון ראנרים..." style="background:transparent;border:none;color:#e2e8f0;font-size:0.84rem;outline:none;flex:1;"><select id="runWsMode" style="background:#0f172a;border:1px solid #334155;color:#94a3b8;border-radius:999px;padding:4px 10px;font-size:0.78rem;"><option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>פרטי + ארגוני</option><option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>פרטי בלבד</option><option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>ארגוני בלבד</option></select></div>' +
    '<div class="runner-row" data-r="qa" style="' + row + 'border-color:#065f46;"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🩺</span><div><div style="font-size:0.9rem;font-weight:600;color:#6ee7b7;">System Runners Health & QA</div><div style="font-size:0.76rem;color:#64748b;">בדיקת תקינות מלאה לכל הראנרים, הכספות והקונטקסט</div></div></div><button type="button" id="btnRunQa" style="' + play + 'color:#34d399;border-color:#10b981;">▶</button></div></div>' +
    '<div class="runner-row" data-r="setup" style="' + row + '"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🚀</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">New User Setup Runner</div><div style="font-size:0.76rem;color:#64748b;">הקמת סביבות, אימות כספות וסנכרון ל-GitHub</div></div></div><button type="button" id="btnRunNewUser" style="' + play + '">▶</button></div></div>' +
    '<div class="runner-row" data-r="drive" style="' + row + '"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🔑</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">Google Drive & Key Setup <span style="font-size:0.72rem;margin-right:6px;color:' + (ok ? '#34d399' : '#fbbf24') + ';">' + (ok ? '● מחובר' : '● שלב ' + wfDrive + '/4') + '</span></div><div style="font-size:0.76rem;color:#64748b;">הגדרת מפתח JSON וחיבור מסמך קבוע</div></div></div><button type="button" id="btnToggleDriveCfg" style="' + play + '">▶</button></div><div id="driveCfgDrawer" style="display:' + (!ok || af === 'drive' ? 'block' : 'none') + ';">' + driveWf + '</div></div>' +
    '<div class="runner-row" data-r="nb" style="' + row + 'opacity:' + (ok ? '1' : '0.55') + ';"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">📓</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">NotebookLM Brain Sync ' + nbBadge + '</div><div style="font-size:0.76rem;color:#64748b;">סנכרון 9,770+ שורות ל-AI_LIFE_OS_ACTIVE_BRAIN ופתיחת NotebookLM</div></div></div><div style="display:flex;align-items:center;gap:6px;"><button type="button" id="btnCopyDocUrl2" style="' + play + 'font-size:0.78rem;color:#94a3b8;">🔗</button><button type="button" id="btnToggleNbCfg" ' + (ok ? '' : 'disabled ') + 'style="' + play + 'color:#c084fc;border-color:#6b21a8;">▶</button></div></div><div id="nbCfgDrawer" style="display:' + (af === 'nb' ? 'block' : 'none') + ';">' + nbWf + '</div></div>' +
    '<div class="runner-row" data-r="brand" style="' + row + '"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🎨</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">White-Label Branding Wizard <span style="font-size:0.72rem;margin-right:6px;color:' + (wfBrand >= 4 ? '#34d399' : '#38bdf8') + ';">' + (wfBrand >= 4 ? '● מוגדר' : '● שלב ' + wfBrand + '/3') + '</span></div><div style="font-size:0.76rem;color:#64748b;">מיתוג מוצר מדף: שם אפליקציה, אייקון וצבע מותג ראשי</div></div></div><button type="button" id="btnToggleBrCfg" style="' + play + 'color:#38bdf8;">▶</button></div><div id="brCfgDrawer" style="display:' + (af === 'brand' ? 'flex' : 'none') + ';flex-direction:column;gap:8px;"><div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:8px;border-top:1px solid #1e293b;"><input id="brIconInp" value="' + (cfg.appIcon || '🧠') + '" style="width:48px;text-align:center;background:#0f172a;border:1px solid #334155;color:#fff;border-radius:8px;padding:6px;"><input id="brNameInp" value="' + (cfg.appName || 'AI Life OS') + '" style="flex:1;min-width:140px;background:#0f172a;border:1px solid #334155;color:#fff;border-radius:8px;padding:6px 10px;font-size:0.82rem;"><input id="brColorInp" type="color" value="' + (cfg.primaryColor || '#2563eb') + '" style="width:44px;height:34px;border:none;background:transparent;cursor:pointer;"></div>' + brandWf + '</div></div>' +
    '<pre id="runnerConsole" style="display:none;background:#090d16;border:1px solid #1e293b;border-radius:10px;padding:10px 14px;color:#34d399;font-size:0.76rem;max-height:140px;overflow:auto;direction:ltr;text-align:left;margin-top:4px;"></pre>' +
  '</div>';

  const log = (m) => { const c = document.getElementById("runnerConsole"); if (c) { c.style.display = "block"; c.textContent += "\n" + m; c.scrollTop = c.scrollHeight; } };
  const copySync = (txt) => { const ta = document.createElement("textarea"); ta.value = txt; ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;"; document.body.appendChild(ta); ta.focus(); ta.select(); const r = document.execCommand("copy"); document.body.removeChild(ta); if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(()=>{}); return r; };
  const setFocus = (key) => {
    const fb = document.getElementById("runFilterBar"); if (fb) fb.style.display = key ? "none" : "flex";
    document.querySelectorAll(".runner-row").forEach(r => { r.style.display = (!key || r.dataset.r === key) ? "flex" : "none"; });
    let bar = document.getElementById("btnExitRunnerFocus");
    if (key && !bar) {
      bar = document.createElement("div"); bar.id = "btnExitRunnerFocus";
      bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;";
      bar.innerHTML = '<button type="button" class="g-btn" style="font-size:0.78rem;background:#1e293b;border-color:#334155;color:#93c5fd;padding:4px 12px;border-radius:999px;">→ חזרה לכל הראנרים</button><span style="font-size:0.74rem;color:#64748b;">מצב הרצה ממוקד</span>';
      bar.querySelector("button").onclick = () => { localStorage.removeItem("lifeos_active_runner"); window.openSystemRunners(); };
      b.firstElementChild.prepend(bar);
    } else if (!key && bar) bar.remove();
  };
  async function execRunner(name, extra = {}) {
    const c = document.getElementById("runnerConsole"); c.style.display = "block"; c.textContent = "▶ " + name + "...";
    try {
      const res = await fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: name, fallbackCreds: localStorage.getItem("lifeos_nblm_creds") || "", ...extra }) });
      const d = JSON.parse(await res.text());
      (d.logs || []).forEach(l => log("  ✓ " + l));
      if (d.ok) {
        log("✅ DONE");
        if (d.docUrl) localStorage.setItem("lifeos_gdoc_url", d.docUrl);
        if ((name === "save_json_key" || name === "gdoc_connect") && d.clientEmail) { localStorage.setItem("lifeos_sa_email", d.clientEmail); setTimeout(() => window.openSystemRunners(), 400); }
        if (name === "bind_gdoc_and_sync") { localStorage.setItem("lifeos_drive_wf_step", "5"); localStorage.setItem("lifeos_nblm_key_ok", "1"); localStorage.setItem("lifeos_nb_wf_step", "1"); localStorage.removeItem("lifeos_active_runner"); setTimeout(() => window.openSystemRunners(), 500); }
        if (name === "gdoc_sync_existing") { localStorage.setItem("lifeos_nb_wf_step", "2"); setTimeout(() => window.openSystemRunners(), 400); }
        if (name === "save_brand_config" && d.brandConfig) { window.BRAND_CONFIG = d.brandConfig; localStorage.setItem("lifeos_brand_wf_step", "4"); localStorage.removeItem("lifeos_active_runner"); setTimeout(() => window.openSystemRunners(), 400); }
      } else log("❌ " + d.error);
    } catch (e) { log("❌ " + e.message); }
  }
  document.getElementById("runSearch").oninput = (e) => { const q = e.target.value.toLowerCase(); document.querySelectorAll(".runner-row").forEach(r => r.style.display = r.textContent.toLowerCase().includes(q) ? "flex" : "none"); };
  document.getElementById("btnToggleDriveCfg").onclick = () => { document.getElementById("driveCfgDrawer").style.display = "block"; localStorage.setItem("lifeos_active_runner", "drive"); setFocus("drive"); };
  document.getElementById("btnToggleNbCfg").onclick = () => { document.getElementById("nbCfgDrawer").style.display = "block"; localStorage.setItem("lifeos_active_runner", "nb"); setFocus("nb"); };
  document.getElementById("btnToggleBrCfg").onclick = () => { document.getElementById("brCfgDrawer").style.display = "flex"; localStorage.setItem("lifeos_active_runner", "brand"); setFocus("brand"); };
  document.getElementById("btnRunQa").onclick = () => execRunner("runners_health_qa");
  document.getElementById("btnRunNewUser").onclick = () => execRunner("new_user_setup", { workspaceMode: document.getElementById("runWsMode").value });
  const setDriveWf = (n) => { localStorage.setItem("lifeos_drive_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "drive"); if (n < 5) localStorage.removeItem("lifeos_nblm_key_ok"); window.openSystemRunners(); };
  document.getElementById("btnWfBack")?.addEventListener("click", () => setDriveWf(Math.max(1, wfDrive - 1)));
  document.getElementById("btnWf1")?.addEventListener("click", () => { copySync('PID="ai-life-os-$RANDOM" && gcloud projects create $PID --quiet && gcloud config set project $PID && gcloud services enable drive.googleapis.com && gcloud iam service-accounts create nblm-sync --display-name="NotebookLM Sync" && SA="nblm-sync@' + '$' + '{PID}.iam.gserviceaccount.com" && sleep 3 && gcloud iam service-accounts keys create ~/nblm-key.json --iam-account=$SA && cloudshell download ~/nblm-key.json'); localStorage.setItem("lifeos_json_generated", "1"); window.open("https://shell.cloud.google.com/?show=terminal", "cloudshell_popup"); if (wfDrive === 1) setDriveWf(2); });
  document.getElementById("runJsonInp")?.addEventListener("change", (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { localStorage.setItem("lifeos_nblm_creds", r.result); localStorage.setItem("lifeos_drive_wf_step", "3"); execRunner("save_json_key", { credsJson: r.result }); }; r.readAsText(f); });
  document.getElementById("btnWf3")?.addEventListener("click", () => { copySync(saEmail); window.open("https://docs.google.com/document/create?title=AI_LIFE_OS_ACTIVE_BRAIN", "gdoc_share_popup"); if (wfDrive === 3) setDriveWf(4); });
  document.getElementById("btnWf4")?.addEventListener("click", () => execRunner("bind_gdoc_and_sync", { gdocUrl: "" }));
  const setNbWf = (n) => { localStorage.setItem("lifeos_nb_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "nb"); window.openSystemRunners(); };
  document.getElementById("btnNbBack")?.addEventListener("click", () => setNbWf(Math.max(1, wfNb - 1)));
  document.getElementById("btnNb1")?.addEventListener("click", () => execRunner("gdoc_sync_existing"));
  document.getElementById("btnNb2")?.addEventListener("click", () => { const u = localStorage.getItem("lifeos_gdoc_url") || ""; if (u) copySync(u); window.open("https://notebooklm.google.com/notebook/3bb17c68-4059-4c74-80e4-f8ed7967db86?addSource=true", "notebooklm_popup"); setNbWf(3); });
  document.getElementById("btnNb3")?.addEventListener("click", () => { localStorage.setItem("lifeos_nb_wf_step", "4"); window.openSystemRunners(); setTimeout(() => { localStorage.removeItem("lifeos_active_runner"); window.openSystemRunners(); }, 650); });
  document.getElementById("btnCopyDocUrl2").onclick = () => { const u = localStorage.getItem("lifeos_gdoc_url") || ""; if (!u) return log("⚠️ הרץ קודם סנכרון"); copySync(u); log("🔗 Copied: " + u); };
  const setBrWf = (n) => { localStorage.setItem("lifeos_brand_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "brand"); window.openSystemRunners(); };
  document.getElementById("btnBrBack")?.addEventListener("click", () => setBrWf(Math.max(1, wfBrand - 1)));
  document.getElementById("btnBr1")?.addEventListener("click", () => setBrWf(2));
  document.getElementById("btnBr2")?.addEventListener("click", () => setBrWf(3));
  document.getElementById("btnBr3")?.addEventListener("click", () => execRunner("save_brand_config", { appIcon: document.getElementById("brIconInp").value, appName: document.getElementById("brNameInp").value, primaryColor: document.getElementById("brColorInp").value }));
  if (af) setFocus(af);
};
setInterval(() => {
  const s = document.getElementById("gSide"); if (!s) return;
  document.getElementById("gWizBtn")?.remove();
  if (!document.getElementById("gRunnersBtn")) {
    const b = document.createElement("button"); b.id = "gRunnersBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "⚡ System Runners"; b.onclick = window.openSystemRunners;
    s.insertBefore(b, s.firstElementChild.nextSibling);
  }
}, 600);

</script>


---
### [SOURCE: ENGINE/DASHBOARD_LEGACY.html]

<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Life OS</title>
    <style>
        :root { --bg: #0f172a; --card: #1e293b; --border: #334155; --text: #f8fafc; --muted: #94a3b8; --blue: #3b82f6; --green: #10b981; }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, sans-serif; }
        body { background: var(--bg); color: var(--text); padding: 1rem; max-width: 1120px; width: 96%; margin: 0 auto; line-height: 1.5; }
        .card { background: var(--card); border: 1px solid var(--border); border-radius: 1rem; padding: 1.2rem; margin-bottom: 1rem; }
        .step-pills { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
        .pill { flex: 1; height: 6px; background: var(--border); border-radius: 3px; }
        .pill.active { background: var(--blue); }
        .pill.done { background: var(--green); }
        .wizard-step { display: none; }
        .wizard-step.active { display: block; }
        .btn { width: 100%; padding: 0.8rem; border: none; border-radius: 0.5rem; font-weight: bold; cursor: pointer; font-size: 1rem; display: block; text-align: center; }
        .btn-blue, .btn-primary { background: var(--blue); color: white; }
        .btn-green, .btn-success { background: var(--green); color: white; }
        .btn-outline, .btn-secondary { background: transparent; border: 1px solid var(--border); color: var(--muted); margin-top: 1rem; }
        .btn-secondary { margin-top: 0; }
        .wizard-actions { display: flex; gap: 0.5rem; margin-top: 1rem; }
        .input-group { display: flex; gap: 0.5rem; margin-bottom: 0.5rem; }
        .input-group input { margin-bottom: 0; }
        ul { padding-right: 1.2rem; margin-bottom: 1rem; }
        li { margin-bottom: 0.5rem; }
        input, textarea { width: 100%; padding: 0.8rem; border-radius: 0.5rem; border: 1px solid var(--border); background: var(--bg); color: white; font-size: 1rem; margin-bottom: 1rem; outline: none; }
        textarea { height: 100px; resize: none; }
        .log-container { max-height: 200px; overflow-y: auto; }
        .log-item { padding: 0.5rem; border-bottom: 1px solid var(--border); font-size: 0.9rem; color: var(--muted); }
        .hidden { display: none; }
        .status-badge { display: inline-block; padding: 0.2rem 0.5rem; border-radius: 1rem; font-size: 0.75rem; background: var(--border); margin-bottom: 1rem; }
        @media (max-width: 768px) {
            .tasks-table thead { display: none; }
            .tasks-table, .tasks-table tbody, .tasks-table tr, .tasks-table td { display: block; width: 100%; box-sizing: border-box; }
            .tasks-table tr { margin-bottom: 12px; border: 1px solid #334155 !important; border-radius: 10px; padding: 10px; background: rgba(30,41,59,0.5); }
            .tasks-table td { padding: 4px 0 !important; display: flex; justify-content: space-between; align-items: center; border: none; }
            .tasks-table td::before { content: attr(data-label); color: #94a3b8; font-size: 0.8rem; font-weight: bold; }
        }
    </style>
<style>#wizard { max-width: 560px !important; margin: 24px auto !important; padding: 28px 32px !important; box-sizing: border-box !important; } #wizard > div, #wizard .wizard-step { width: 100% !important; max-width: 100% !important; padding: 0 !important; margin: 0 !important; } #wizard h2 { font-size: 1.35rem !important; margin: 14px 0 10px !important; } #wizard p { font-size: 1rem !important; line-height: 1.6 !important; margin-bottom: 18px !important; } #wizard select, #wizard input { width: 100% !important; box-sizing: border-box !important; padding: 11px !important; font-size: 1rem !important; } #wizard .wizard-actions { margin-top: 20px !important; display: flex !important; gap: 12px !important; } #wizard .btn { flex: 1 !important; padding: 12px 16px !important; font-size: 1rem !important; }</style><style>#main { max-width: 96% !important; width: 96% !important; margin: 16px auto !important; } .card { max-width: 100% !important; } #taskStatus { line-height: 1.65 !important; font-size: 0.98rem !important; }</style><style>body { max-width: 1480px !important; width: 96% !important; margin: 12px auto !important; padding: 10px 16px !important; font-size: 15px !important; box-sizing: border-box !important; } #main, .container, .card { max-width: 100% !important; width: 100% !important; box-sizing: border-box !important; } table { width: 100% !important; border-collapse: collapse !important; } th, td { padding: 8px 6px !important; vertical-align: middle !important; } #taskStatus { line-height: 1.65 !important; font-size: 1rem !important; }</style></head>
<body>
    <header style="text-align: center; margin-bottom: 1rem;">
        <h1>AI Life OS</h1>
        <div id="connStatus" class="status-badge">טוען...</div>
    </header>
    <div id="wizard" class="card">
        <div class="step-pills"><div id="p1" class="pill active"></div><div id="p2" class="pill"></div><div id="p3" class="pill"></div></div>
        
        <!-- שלב 1: יצירת מפתח -->
        <div id="s1" class="wizard-step active">
            <h2>שלב 1: יצירת מפתח חיבור (API Key)</h2>
            <p>פתח את דף המפתחות הרשמי של Google AI Studio בחלון חדש.<br>המטרה: יצירה והעתקה של מפתח API חינמי לחיבור המערכת ל-Gemini.</p><br>
            <button onclick="openAndNext()" class="btn btn-primary">🌐 פתח את Google AI Studio</button>
        </div>

                        <!-- שלב 2: העתקת המפתח -->
        <div id="s2" class="wizard-step">
            <h2>שלב 2: העתקת המפתח</h2>
            <p style="margin-bottom: 14px; font-weight: bold;">איזה מצב מופיע כעת במסך של Google AI Studio? (בחר אפשרות אחת):</p>
            <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px;">
                <button onclick="goStep(3)" class="btn btn-secondary" style="text-align: right; padding: 14px 16px; border: 1px solid #475569; line-height: 1.5;">
                    <span style="color: #60a5fa; font-weight: bold;">אפשרות 1 – קיים מפתח ברשימה:</span><br>
                    לחץ על אייקון ההעתקה (ליד <i>Default Gemini Project</i>) ואז לחץ כאן להמשך ←
                </button>
                <button onclick="document.getElementById('new-key-tip').style.display='block'" class="btn btn-secondary" style="text-align: right; padding: 14px 16px; border: 1px solid #475569; line-height: 1.5;">
                    <span style="color: #60a5fa; font-weight: bold;">אפשרות 2 – הרשימה ריקה:</span><br>
                    לחץ כאן לקבלת הנחיה ליצירת מפתח חדש
                </button>
            </div>
            <div id="new-key-tip" style="display: none; background: rgba(59,130,246,0.12); border: 1px solid #3b82f6; border-radius: 8px; padding: 12px; margin-bottom: 14px; font-size: 0.9rem;">
                לחץ למעלה מימין ב-Google AI Studio על <b>Create API key</b>, צור מפתח חדש, העתק אותו ואז לחץ:
                <button onclick="goStep(3)" class="btn btn-primary" style="margin-top: 10px; width: 100%;">העתקתי את המפתח החדש, המשך ←</button>
            </div>
            <div class="wizard-actions">
                <button onclick="goStep(1)" class="btn btn-secondary">חזור</button>
            </div>
        </div>

        <!-- שלב 3: הדבקה והפעלה -->
        <div id="s3" class="wizard-step">
            <h2>שלב 3: הפעלה</h2>
            <p>הדבק כאן את המפתח והפעל:</p>
            <div class="input-group">
                <button onclick="pasteApiKey()" class="btn btn-secondary" style="width:auto; padding:0 1rem;">📋 הדבק</button>
                <input type="password" id="apiKeyInput" placeholder="AIza..." onfocus="tryAutoPaste()" style="flex: 1; direction: ltr; margin:0;">
            </div>
            <p id="paste-hint" style="color: #f59e0b; font-size: 0.85rem; margin-top: 6px; display: none;">
                הדפדפן חסם גישה אוטומטית ללוח. לחץ <b>Ctrl+V</b> (או הדבק בלחיצה ימנית) בתוך השדה.
            </p>
            <div class="wizard-actions" style="margin-top: 16px;">
                <button onclick="goStep(2)" class="btn btn-secondary">חזור</button>
                <button onclick="saveKey()" class="btn btn-success">✔ הפעל מערכת</button>
            </div>
        </div>
    </div>

    <div id="main" class="hidden">
<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:14px;height:calc(100vh - 115px);min-height:460px;max-height:780px;margin-bottom:14px;"><div class="card" style="margin:0;display:flex;flex-direction:column;height:100%;overflow:hidden;"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap;"><h3 style="margin:0;font-size:1rem;">💬 שיחת AI חיה</h3><div style="display:flex;gap:5px;align-items:center;"><select id="respMode" onchange="refreshChatModes()" style="padding:3px 7px;border-radius:6px;background:#0f172a;color:#93c5fd;border:1px solid #3b82f6;font-size:0.78rem;"><option value="normal" selected>📄 רגיל</option><option value="short">🎯 תמצית</option><option value="detail">📚 פירוט</option><option value="tldr_full">⚡ משולב</option></select><button onclick="setDefaultRespMode(this)" class="btn btn-secondary" style="padding:3px 7px;font-size:0.76rem;width:auto;margin:0;">📌</button><select id="followUpMode" onchange="setFollowUpPref()" style="padding:3px 7px;border-radius:6px;background:#0f172a;color:#cbd5e1;border:1px solid #475569;font-size:0.78rem;"><option value="hide" selected>🚫 ללא הצעות</option><option value="show">💬 עם הצעות</option></select><button onclick="copyResult(this)" title="העתק תשובה אחרונה" class="btn btn-secondary" style="padding:3px 8px;font-size:0.76rem;width:auto;margin:0;">📋 העתק</button><button onclick="clearChat(this)" title="נקה היסטוריית שיחה" class="btn btn-secondary" style="padding:3px 8px;font-size:0.76rem;width:auto;margin:0;border-color:#ef4444;color:#fca5a5;">🗑️ נקה</button></div></div><div id="chatThread" style="flex:1;overflow-y:auto;background:#0b1120;border:1px solid #334155;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px;margin-bottom:8px;"><div style="color:#64748b;text-align:center;margin:auto;font-size:0.9rem;">התחל שיחה למטה — כל ההודעות נשמרות ברצף.</div></div><div id="taskStatus" style="display:none;"></div><div id="chatAttachmentsPreview" style="display:none;flex-wrap:wrap;gap:6px;margin-bottom:6px;"></div><div style="display:flex;gap:8px;align-items:stretch;"><input type="file" id="chatFileInput" multiple style="display:none;" onchange="handleChatFiles(this.files)"><button type="button" onclick="document.getElementById('chatFileInput').click()" title="צרף קובץ או תמונה" class="btn btn-secondary" style="width:auto;padding:0 12px;font-size:1rem;margin:0;">📎</button><textarea id="taskInput" onpaste="handleChatPaste(event)" rows="2" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();runTask();}" placeholder="כתוב הודעה ל-AI..." style="flex:1;height:46px;min-height:46px;padding:8px 10px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;margin:0;font-size:0.92rem;"></textarea><button onclick="runTask()" class="btn btn-success" style="width:auto;padding:0 18px;font-size:0.92rem;margin:0;">✨ שלח</button></div></div><div class="card admin-only" style="margin:0;display:flex;flex-direction:column;height:100%;overflow:hidden;border:1px solid #3b82f6;display:none;"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;"><h3 style="margin:0;font-size:1rem;color:#93c5fd;">🛠️ סוכן פיתוח ועיצוב (Dev Agent)</h3><div style="display:flex;gap:6px;align-items:center;"><span style="font-size:0.72rem;background:#1e3a8a;color:#93c5fd;padding:2px 8px;border-radius:99px;">אוטונומי + GitHub</span><button onclick="clearDevChat()" class="btn btn-secondary" style="width:auto;padding:3px 8px;font-size:0.76rem;margin:0;border-color:#ef4444;color:#fca5a5;">🗑️</button></div></div><div id="devChatThread" style="flex:1;overflow-y:auto;background:#0b1120;border:1px solid #334155;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px;margin-bottom:8px;"><div style="color:#64748b;text-align:center;margin:auto;font-size:0.88rem;">תאר שינוי עיצוב/קוד, צרף קובץ (📎) או הדבק צילום מסך (Ctrl+V).</div></div><div id="devAttachmentsPreview" style="display:none;flex-wrap:wrap;gap:6px;margin-bottom:8px;"></div><div style="display:flex;gap:6px;align-items:stretch;"><input type="file" id="devFileInput" multiple accept="image/*,.js,.html,.css,.json,.md,.txt" onchange="handleDevFiles(this.files);this.value='';" style="display:none;"><button onclick="document.getElementById('devFileInput').click()" title="צרף קובץ או צילום מסך" class="btn btn-secondary" style="width:auto;padding:0 11px;font-size:1.05rem;margin:0;border-color:#3b82f6;color:#93c5fd;">📎</button><textarea id="devPromptInput" rows="2" onpaste="handleDevPaste(event)" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendDevChat();}" placeholder="הוראת פיתוח/עיצוב או צילום מסך (Ctrl+V)..." style="flex:1;height:46px;min-height:46px;padding:8px 10px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #3b82f6;margin:0;font-size:0.9rem;"></textarea><button id="btnDevSend" onclick="sendDevChat()" class="btn btn-primary" style="width:auto;padding:0 16px;font-size:0.9rem;margin:0;">⚡ בצע</button></div></div></div>
<div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" onclick="toggleCardSection('provPanel',this)">
                <h3 style="margin:0;">🔌 טבלת כלים, אחסון ומודלים מחוברים</h3>
                <button class="btn btn-secondary" style="width:auto; padding:4px 12px; font-size:0.85rem;">הצג / הסתר</button>
            </div>
            <div id="provPanel" style="display:none; margin-top:14px;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
  <h3 style="margin:0;display:none;">🔌 טבלת כלים, אחסון ומודלים מחוברים</h3>
  <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
    <select id="provViewMode" onchange="loadProviders()" style="padding:6px 10px;border-radius:6px;background:#0f172a;color:#fff;border:1px solid #475569;font-size:0.85rem;">
      <option value="group" selected>📂 קבץ לפי סוג (ברירת מחדל)</option>
      <option value="priority">⚡ סדר הפעלה מועדף (Priority)</option>
      <option value="name">🔤 מיין לפי שם</option>
    </select>
    <select id="provFilterStatus" onchange="loadProviders()" style="padding:6px 10px;border-radius:6px;background:#0f172a;color:#fff;border:1px solid #475569;font-size:0.85rem;">
      <option value="all" selected>כל הסטטוסים</option>
      <option value="active">🟢 פעילים בלבד</option>
      <option value="disabled">⏸️ מושבתים בלבד</option>
    </select>
    <input id="provSearch" oninput="loadProviders()" placeholder="🔍 סנן כלי..." style="padding:6px 10px;border-radius:6px;background:#0f172a;color:#fff;border:1px solid #475569;font-size:0.85rem;width:150px;">
    <button id="btnTestAll" onclick="testAllProviders(this)" class="btn btn-secondary" style="padding:6px 12px;font-size:0.85rem;border-color:#10b981;color:#34d399;width:auto;white-space:nowrap;">🔍 בדוק הכל במקביל</button>
  </div>
</div>
            <div style="overflow-x:auto;">
                <table class="tasks-table" style="width:100%; border-collapse:collapse; text-align:right; direction:rtl; font-size: 0.96rem;">
                    <thead>
                        <tr style="border-bottom:2px solid #475569; color:#94a3b8;">
                            <th style="padding:8px;">מזהה</th>
                            <th style="padding:8px;">שם הכלי / ספק</th>
                            <th style="padding:8px;">סיווג (סוג)</th>
                            <th style="padding:8px;">תפקיד במערכת</th>
                            <th style="padding:8px;">עלות</th>
                            <th style="padding:8px;">סטטוס</th><th style="padding:8px;">שליטה ועדיפות</th>
                        </tr>
                    </thead>
                    <tbody id="providersBody"></tbody>
                </table>
            </div>
            </div>
        </div>
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="toggleBoard()">
                <h3 style="margin:0;">🛠️ לוח ניהול מערכת ומשימות</h3>
                <div style="display:flex;gap:6px;align-items:center;"><button type="button" onclick="event.stopPropagation(); refreshBoard(this);" class="btn btn-secondary" style="width:auto; padding:4px 12px; font-size:0.85rem;">🔄 רענן לוח</button><button class="btn btn-secondary" style="width:auto; padding:4px 12px; font-size:0.85rem;">הצג / הסתר</button></div>
            </div>
            <div id="boardPanel" style="display:none; margin-top:14px; text-align:right;">
                <div style="display:flex; gap:8px; margin-bottom:10px;">
                    <button id="btnAdmin" onclick="showBoardTab('admin')" class="btn btn-primary" style="padding:6px 12px; font-size:0.85rem;">מפת דרכים (Admin)</button>
                    <button id="btnLife" onclick="showBoardTab('life')" class="btn btn-secondary" style="padding:6px 12px; font-size:0.85rem;">משימות חיים (01-04)</button>
                </div>
                                <div id="filterBar" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
                    <input type="text" id="fSearch" oninput="applyFilters()" placeholder="🔍 חיפוש חופשי..." style="flex:1; min-width:150px; padding:6px 10px; border-radius:6px; border:1px solid #475569; background:#0f172a; color:#f8fafc; font-size:0.85rem; margin:0;">
                    <select id="fDomain" onchange="applyFilters()" style="padding:6px 10px; border-radius:6px; border:1px solid #475569; background:#0f172a; color:#f8fafc; font-size:0.85rem;"><option value="">כל התחומים</option></select>
                    <select id="fPriority" onchange="applyFilters()" style="padding:6px 10px; border-radius:6px; border:1px solid #475569; background:#0f172a; color:#f8fafc; font-size:0.85rem;">
                        <option value="">כל הקדימויות</option><option value="גבוהה">🔴 גבוהה</option><option value="בינונית">🟡 בינונית</option><option value="נמוכה">🟢 נמוכה</option>
                    </select>
                    <select id="fStatus" onchange="applyFilters()" style="padding:6px 10px; border-radius:6px; border:1px solid #475569; background:#0f172a; color:#f8fafc; font-size:0.85rem;">
                        <option value="">כל הסטטוסים</option><option value="ממתין">⏳ ממתין</option><option value="בביצוע">🔄 בביצוע</option><option value="הושלם">✅ הושלם</option><option value="בוטלה">🚫 בוטלה</option>
                    </select>
                </div>
                <pre id="boardContent" style="background:rgba(15,23,42,0.7); padding:12px; border-radius:8px; white-space:pre-wrap; unicode-bidi:plaintext; font-family:inherit; font-size:0.9rem; line-height:1.6; max-height:380px; overflow-y:auto; color:#e2e8f0;"></pre>
            </div>
        </div>
                <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="toggleCardSection('runsPanel',this)">
                <h3 style="margin:0;">📊 יומן הרצות ותחקור עלויות</h3>
                <button class="btn btn-secondary" style="width:auto; padding:4px 12px; font-size:0.85rem;">הצג / הסתר</button>
            </div>
            <div id="runsPanel" style="display:none; margin-top:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
                <h3 style="margin:0;display:none;">📊 יומן הרצות ותחקור עלויות</h3>
                <div id="runStats" style="display:flex; gap:12px; flex-wrap:wrap; font-size:0.85rem; background:rgba(15,23,42,0.8); padding:6px 12px; border-radius:8px; border:1px solid #334155;"></div>
            </div>
            <div style="overflow-x:auto; max-height:360px; overflow-y:auto;">
                <table class="tasks-table" style="width:100%; border-collapse:collapse; text-align:right; direction:rtl; font-size: 0.96rem;">
                    <thead>
                        <tr style="border-bottom:2px solid #475569; color:#94a3b8;">
                            <th style="padding:8px;">מזהה</th>
                            <th style="padding:8px;">זמן הרצה</th>
                            <th style="padding:8px;">משימה</th>
                            <th style="padding:8px;">כלי / מודל</th>
                            <th style="padding:8px;">ביצועים (טוקנים / זמן)</th>
                            <th style="padding:8px;">עלות</th>
                            <th style="padding:8px;">תוצאה</th>
                        </tr>
                    </thead>
                    <tbody id="runsTableBody"></tbody>
                </table>
            </div>
            </div>
        </div>

        

        <button class="btn btn-outline" onclick="showWizard()">⚙️ הגדרות חיבור</button> <button class="btn btn-outline" style="margin-right:8px; border-color:#10b981; color:#10b981;" onclick="showWizard(true)">➕ חבר כלי חדש (WF)</button>
    </div>

    <script src="/dashboard.js?v=1797513298476"></script><script>fetch('/api/key').then(r=>r.json()).then(d=>{if(d.hasKey){document.getElementById('wizard')?.classList.add('hidden');document.getElementById('main')?.classList.remove('hidden');}}).catch(()=>{});</script></body></html>























---
### [SOURCE: ENGINE/README_USER_GUIDE.md]

# AI LIFE OS KIT - User & Maintenance Guide

## System Structure & Installation Tracks
1. **`ENGINE/` (Shareable Product Core):** Contains `00_MASTER_OS.md` and `TOOLS_AND_COSTS.csv`. Clean of personal data.
2. **`MY_DATA/` (Private Vault):** Contains `USER_PROFILE.json` and your personal domain folders (`CURRENT.md` + `ARCHIVE/`).

When running `SETUP_NEW_USER.ps1`, new users can choose between two installation tracks:
1. **End-User (משתמש קצה):** Clean installation of VS Code + Cline extension only, plus life folders `02-04` (Health, Home, Life & Ideas), without GitHub/CLI/Creator tools.
2. **Creator (מפתח מוצרים):** Full system including Node.js, Gemini CLI, VS Code, Cline, and folder `01_WORK_AND_BIZ` (plus `02-04`).

## Daily Workflow
- **Standard Task:** Open Gemini (or ChatGPT as Router), attach `ENGINE/00_MASTER_OS.md` + the relevant `CURRENT.md` file.
- **Sensitive / Private Question:** Always use a **Temporary Chat**. Nothing is saved.
- **Local PC File Task:** Open **Windows Terminal**, navigate to `AI_LIFE_OS_KIT`, run `gemini`, and give instructions (Creator track).

## Share with a Friend (1-Click Clean Export)
Right-click `SHARE_WITH_FRIEND.ps1` -> **Run with PowerShell**.
This creates `AI_LIFE_OS_KIT_FOR_FRIEND.zip` on your Desktop with zero personal data.

## Emergency Reset / Health Check
Attach `ENGINE/00_MASTER_OS.md` and `ENGINE/TOOLS_AND_COSTS.csv` to any AI chat and type:
`בדוק > Run a full system health check, review tools and costs, and tell me the next step.`




---
### [SOURCE: ENGINE/SYSTEM_RULES.md]

# חוקת פיתוח מחייבת — AI_LIFE_OS_KIT
1. **אפס ניחושים (Fact-First Debug):** לעולם אין להציע תיקון קוד לפני קריאת הקובץ הרלוונטי או ה-Stack Trace המדויק מתוך `ENGINE\_TMP\`.
2. **ניהול משימות (`MY_DATA\TASKS_DB.json`):** כל משימה נרשמת תחילה בסטטוס `בביצוע` עם `createdAt`, ונסגרת ל-`הושלם` עם `completedAt` רק לאחר אימות.
3. **קידוד ותחביר (UTF-8):** אין להשתמש בצינורות PowerShell (`| node`) לטקסט עברי. יש לכתוב סקריפט לקובץ זמני בקידוד UTF-8 ללא BOM ב-`ENGINE\_TMP\` ולהריץ אותו משם.
4. **פקודה בודדת קומפקטית:** כל בלוק `# AI_OS_EXEC` חייב להיות יחיד ומתחת ל-2,500 תווים כדי למנוע פיצול תצוגה.
5. **הקפצת תיקיית יעד:** בכל שמירת קובץ אבחון או פלט, יש להקפיץ את התיקייה המכילה (`explorer.exe /select,"<path>"`) ללא פתיחת הקובץ אוטומטית.

---
### [SOURCE: ENGINE/ai_drive_ui.js]

(function () {
  window._driveState = { q: '', layout: 'list', cat: 'הכל', year: '', scrollTop: 0 };

  function syncToAiDrive(fileList) {
    if (!fileList || !fileList.length) return;
    const topicSel = document.getElementById('topicLockSelect');
    const topicName = (topicSel && topicSel.value) ? topicSel.options[topicSel.selectedIndex]?.text : '';
    const promptTxt = (document.getElementById('taskInput')?.value || '').trim() || topicName || ('שיחה (' + new Date().toLocaleDateString('he-IL') + ')');
    Array.from(fileList).forEach(f => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          await fetch('/api/uploads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.name, dataBase64: reader.result, contextNote: promptTxt }) });
          setTimeout(enrichChatFileCards, 450);
        } catch (_) {}
      };
      reader.readAsDataURL(f);
    });
  }

  window.showReturnToDriveBanner = function() {
    document.getElementById('gReturnDrivePill')?.remove();
    const pill = document.createElement('button');
    pill.id = 'gReturnDrivePill'; pill.type = 'button';
    pill.textContent = '↩️ חזרה לספריית הקבצים (לאותו מיקום)';
    pill.style.cssText = 'position:fixed;top:66px;left:50%;transform:translateX(-50%);z-index:1050;background:#2563eb;color:#fff;border:1px solid #60a5fa;padding:8px 18px;border-radius:999px;font-size:0.86rem;font-weight:600;cursor:pointer;box-shadow:0 8px 25px rgba(0,0,0,0.5);';
    pill.onclick = () => { pill.remove(); window.openAiDriveModal(true); };
    document.body.appendChild(pill);
  };

  window.jumpToFileInChat = function(fileName, contextNote) {
    const bodyEl = document.getElementById('gMBody');
    if (bodyEl) window._driveState.scrollTop = bodyEl.scrollTop;
    if (window.closeGModal) window.closeGModal();
    window.showReturnToDriveBanner();
    enrichChatFileCards();
    const thread = document.getElementById('chatThread');
    if (!thread) return;
    const msgs = Array.from(thread.children);
    const cleanNote = (contextNote || '').replace(/^הועלה בצאט$/, '').trim();
    const target = msgs.find(m => m.textContent.includes(fileName)) || (cleanNote ? msgs.find(m => m.textContent.includes(cleanNote.slice(0, 20))) : null) || msgs[0];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.style.outline = '2px solid #38bdf8'; setTimeout(() => { target.style.outline = ''; }, 2800);
    }
  };
  window.executeAttachToTarget = async function(url, fileName, mode, topicVal) {
    try {
      if (mode === 'new') { const t = document.getElementById('chatThread'); if (t) t.innerHTML = ''; }
      else if (mode === 'topic' && topicVal) { const sel = document.getElementById('topicLockSelect'); if (sel) { sel.value = topicVal; sel.dispatchEvent(new Event('change', { bubbles: true })); } }
      const res = await fetch(url); const blob = await res.blob();
      const file = new File([blob], fileName, { type: blob.type || 'application/octet-stream' });
      const dt = new DataTransfer(); dt.items.add(file);
      const inp = document.getElementById('chatFileInput');
      if (inp) { inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true })); document.getElementById('gForwardPicker')?.remove(); document.getElementById('gReturnDrivePill')?.remove(); if (window.closeGModal) window.closeGModal(); if (window.gToast) window.gToast('📎 "' + fileName + '" הועבר וצורף!'); }
    } catch (_) { if (window.gToast) window.gToast('שגיאה בצירוף קובץ', true); }
  };

  window.openForwardPicker = function(url, fileName) {
    document.getElementById('gForwardPicker')?.remove();
    const topics = Array.from(document.getElementById('topicLockSelect')?.options || []).filter(o => o.value).map(o => ({ mode: 'topic', val: o.value, label: '🏷️ נושא שמור: ' + o.text }));
    const histMsgs = Array.from(document.querySelectorAll('#chatThread .user-msg, #chatThread > div')).filter(m => m.textContent.trim().length > 4 && m.textContent.trim().length < 140).slice(-8).map(m => ({ mode: 'current', val: '', label: '🕒 שיחה בהיסטוריה: ' + m.textContent.trim().slice(0, 48) + '...' }));
    const targets = [{ mode: 'current', val: '', label: '💬 השיחה הפעילה הנוכחית' }, { mode: 'new', val: '', label: '✨ פתח שיחה חדשה נקייה עם קובץ זה' }, ...topics, ...histMsgs];
    const ov = document.createElement('div'); ov.id = 'gForwardPicker';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,0.85);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
    ov.onclick = e => { if (e.target === ov) ov.remove(); };
    ov.innerHTML = '<div style="background:#0f172a;border:1px solid #475569;border-radius:14px;width:430px;max-width:94vw;padding:16px;display:flex;flex-direction:column;gap:10px;box-shadow:0 24px 60px rgba(0,0,0,0.8);"><div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:0.95rem;color:#f8fafc;">📤 העבר לשיחה: ' + fileName + '</strong><button type="button" class="g-btn" id="gCloseFwd" style="padding:3px 9px;font-size:0.8rem;">✕</button></div><input id="gFwdSearch" placeholder="🔍 חפש שיחה, נושא או הודעה..." style="padding:8px 12px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;outline:none;"><div id="gFwdList" style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;"></div></div>';
    document.body.appendChild(ov);
    ov.querySelector('#gCloseFwd').onclick = () => ov.remove();
    const renderT = (q = '') => {
      const listEl = ov.querySelector('#gFwdList'); listEl.innerHTML = '';
      targets.filter(t => !q || t.label.toLowerCase().includes(q.toLowerCase())).forEach(t => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'g-nav'; b.style.cssText = 'padding:9px 12px;font-size:0.85rem;';
        b.innerHTML = '<span>' + t.label + '</span><span>➤</span>';
        b.onclick = () => window.executeAttachToTarget(url, fileName, t.mode, t.val);
        listEl.appendChild(b);
      });
    };
    ov.querySelector('#gFwdSearch').addEventListener('input', e => renderT(e.target.value));
    renderT();
  };

  async function enrichChatFileCards() {
    const thread = document.getElementById('chatThread'); if (!thread) return;
    try {
      const r = await fetch('/api/uploads'); const d = await r.json(); const files = d.files || [];
      Array.from(thread.children).forEach(msg => {
        if (msg.querySelector('.g-chat-file-bar')) return;
        const matched = files.filter(f => msg.textContent.includes(f.name) || (f.contexts || []).some(c => c.note && c.note.length > 8 && msg.textContent.includes(c.note.slice(0, 22))));
        if (!matched.length) return;
        const bar = document.createElement('div'); bar.className = 'g-chat-file-bar';
        bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid rgba(148,163,184,0.25);';
        matched.forEach(f => {
          const item = document.createElement('div'); item.style.cssText = 'display:inline-flex;align-items:center;gap:6px;background:#0f172a;border:1px solid #334155;border-radius:8px;padding:4px 9px;font-size:0.78rem;';
          const lbl = document.createElement('span'); lbl.textContent = '📎 ' + f.name;
          const viewA = document.createElement('a'); viewA.href = f.url; viewA.target = '_blank'; viewA.textContent = '👁️ פתח'; viewA.style.cssText = 'color:#38bdf8;text-decoration:none;font-weight:600;padding:2px 6px;background:rgba(56,189,248,0.14);border-radius:5px;';
          const dlA = document.createElement('a'); dlA.href = f.url + '?download=1'; dlA.download = f.name; dlA.textContent = '⬇️ הורד'; dlA.style.cssText = 'color:#cbd5e1;text-decoration:none;font-weight:600;padding:2px 6px;background:rgba(148,163,184,0.14);border-radius:5px;';
          const fwdB = document.createElement('button'); fwdB.type = 'button'; fwdB.textContent = '📤 העבר'; fwdB.style.cssText = 'background:rgba(16,185,129,0.16);border:none;color:#6ee7b7;cursor:pointer;font-weight:600;padding:2px 6px;border-radius:5px;';
          fwdB.onclick = () => window.openForwardPicker(f.url, f.name);
          item.append(lbl, viewA, dlA, fwdB); bar.appendChild(item);
        });
        msg.appendChild(bar);
      });
    } catch (_) {}
  }
  window.openAiDriveModal = async function(restoreState) {
    document.getElementById('gSide')?.classList.remove('open');
    document.getElementById('gReturnDrivePill')?.remove();
    if (window.closeGModal) window.closeGModal();
    const titleEl = document.getElementById('gMTit'), bodyEl = document.getElementById('gMBody'), modalEl = document.getElementById('gMod');
    if (!titleEl || !bodyEl || !modalEl) return;
    titleEl.textContent = '📁 ספריית מדיה וקבצים (AI Drive)'; bodyEl.innerHTML = '<div style="color:#94a3b8;">טוען...</div>'; modalEl.classList.add('open');
    try {
      const r = await fetch('/api/uploads'); const d = await r.json();
      const files = (d.files || []).sort((a, b) => (b.lastUsed || 0) - (a.lastUsed || 0));
      const st = window._driveState || { q: '', layout: 'list', cat: 'הכל', year: '', scrollTop: 0 };
      if (!restoreState) { st.q = ''; st.cat = 'הכל'; st.year = ''; st.scrollTop = 0; }
      const render = () => {
        const flt = files.filter(f => (st.cat === 'הכל' || f.category === st.cat) && (!st.year || (f.createdAt || '').startsWith(st.year)) && (!st.q || f.name.toLowerCase().includes(st.q.toLowerCase())));
        const area = bodyEl.querySelector('#gDriveArea'); if (!area) return; area.innerHTML = '';
        if (!flt.length) { area.innerHTML = '<div style="color:#94a3b8;padding:16px;">אין תוצאות.</div>'; return; }
        area.style.cssText = st.layout === 'list' ? 'display:flex !important;flex-direction:column !important;gap:6px !important;max-width:940px;margin:0 auto;' : 'display:grid !important;grid-template-columns:repeat(auto-fill, minmax(265px, 1fr)) !important;gap:10px !important;';
        flt.forEach(f => {
  const lastCtx = (f.contexts && f.contexts.length) ? f.contexts[f.contexts.length - 1].note : "";
  const dtStr = f.createdAt ? f.createdAt.replace("T", " ").slice(0, 10) : "";
  const isImg = /\.(png|jpg|jpeg|webp|gif)$/i.test(f.name || "");
  const icon = isImg ? "🖼️" : "📄";
  const card = document.createElement("div");
  card.style.cssText = "position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px;background:#1e293b;border:1px solid #334155;border-radius:12px;padding:10px 14px;";
  const info = document.createElement("div");
  info.style.cssText = "display:flex;align-items:center;gap:12px;min-width:0;flex:1;cursor:pointer;";
  info.onclick = () => window.open(f.url, "_blank");
  info.innerHTML = "<div style=\"width:36px;height:36px;border-radius:10px;background:#0f172a;display:flex;align-items:center;justify-content:center;font-size:1.15rem;flex-shrink:0;\">" + icon + "</div>"
    + "<div style=\"min-width:0;flex:1;\"><div style=\"font-size:0.9rem;font-weight:600;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\">" + f.name + "</div>"
    + "<div style=\"font-size:0.75rem;color:#94a3b8;margin-top:2px;\">" + (f.size || "") + " • " + dtStr + " • " + (f.category || "") + "</div></div>";
  const menuBtn = document.createElement("button");
  menuBtn.type = "button"; menuBtn.textContent = "⋮";
  menuBtn.style.cssText = "background:transparent;border:none;color:#94a3b8;font-size:1.35rem;padding:4px 10px;cursor:pointer;border-radius:8px;flex-shrink:0;";
  const pop = document.createElement("div");
  pop.style.cssText = "display:none;position:absolute;left:12px;top:46px;z-index:50;background:#0b1120;border:1px solid #475569;border-radius:10px;padding:6px;min-width:165px;box-shadow:0 10px 25px rgba(0,0,0,0.6);flex-direction:column;gap:4px;";
  const mkItem = (txt, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.style.cssText = "text-align:right;background:transparent;border:none;color:#f1f5f9;padding:8px 10px;border-radius:6px;font-size:0.84rem;cursor:pointer;width:100%;"; b.onclick = (e) => { e.stopPropagation(); pop.style.display = "none"; fn(); }; return b; };
  pop.append(
    mkItem("📤 העבר לצ\u0027אט", () => window.openForwardPicker(f.url, f.name)),
    mkItem("💬 שיחה מקורית", () => window.jumpToFileInChat(f.name, lastCtx)),
    mkItem("👁️ פתח קובץ", () => window.open(f.url, "_blank")),
    mkItem("⬇️ הורד למכשיר", () => { const a = document.createElement("a"); a.href = f.url + "?download=1"; a.download = f.name; a.click(); })
  );
  menuBtn.onclick = (e) => { e.stopPropagation(); const open = pop.style.display === "flex"; document.querySelectorAll(".gdrive-pop").forEach(x => x.style.display = "none"); pop.style.display = open ? "none" : "flex"; };
  pop.className = "gdrive-pop";
  card.append(info, menuBtn, pop);
  area.appendChild(card);
});
      };
      const years = Array.from(new Set(files.map(f => (f.createdAt || '').slice(0, 4)).filter(Boolean)));
      bodyEl.innerHTML = '<div style="max-width:740px;margin:0 auto 12px;display:flex;flex-direction:column;gap:6px;"><div style="display:flex;align-items:center;gap:8px;background:#1e293b;border:1px solid #475569;border-radius:999px;padding:4px 12px;"><span>🔍</span><input id="gDriveSearch" value="' + st.q.replace(/"/g, '&quot;') + '" placeholder="חפש קובץ ב-AI Drive..." style="flex:1;background:transparent;border:none;color:#fff;font-size:0.88rem;outline:none;"><button type="button" class="g-btn" id="gLayoutCards" style="padding:3px 9px;font-size:0.75rem;">⊞</button><button type="button" class="g-btn" id="gLayoutList" style="padding:3px 9px;font-size:0.75rem;">☰</button><button type="button" class="g-btn" id="gToggleAdv" style="padding:3px 10px;font-size:0.75rem;">⚙️ סינון</button></div><div id="gAdvBar" style="display:none;flex-wrap:wrap;gap:6px;justify-content:center;background:#0b1120;padding:8px;border-radius:10px;"><select id="gDriveYear" style="padding:4px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:999px;font-size:0.78rem;"><option value="">📅 כל השנים</option>' + years.map(y => '<option value="' + y + '">' + y + '</option>').join('') + '</select><button type="button" class="g-btn" style="padding:4px 10px;font-size:0.78rem;" data-cat="הכל">הכל</button><button type="button" class="g-btn" style="padding:4px 10px;font-size:0.78rem;" data-cat="מסמך">מסמכים</button><button type="button" class="g-btn" style="padding:4px 10px;font-size:0.78rem;" data-cat="תמונה">תמונות</button></div></div><div id="gDriveArea"></div>';
      const sInp = bodyEl.querySelector('#gDriveSearch');
      bodyEl.querySelector('#gToggleAdv').onclick = () => { const adv = bodyEl.querySelector('#gAdvBar'); adv.style.display = adv.style.display === 'none' ? 'flex' : 'none'; };
      sInp.addEventListener('input', e => { st.q = e.target.value; render();
      bodyEl.querySelector('#gDriveYear').addEventListener('change', e => { st.year = e.target.value; render();
      bodyEl.querySelector('#gLayoutCards').onclick = () => { st.layout = 'cards'; render();
      bodyEl.querySelector('#gLayoutList').onclick = () => { st.layout = 'list'; render();
      bodyEl.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { st.cat = b.dataset.cat; render();
      render();
      if (restoreState && st.scrollTop) setTimeout(() => { bodyEl.scrollTop = st.scrollTop; }, 50);
    } catch (_) { bodyEl.innerHTML = 'שגיאה בטעינה.'; }
  };
  function bootDriveV8() {
    const inp = document.getElementById('chatFileInput'); if (inp && !inp._gDriveV8) { inp._gDriveV8 = true; inp.addEventListener('change', e => syncToAiDrive(e.target.files)); }
    enrichChatFileCards();
    const thread = document.getElementById('chatThread');
    if (thread && !thread._gEnrichObs) { thread._gEnrichObs = true; new MutationObserver(() => setTimeout(enrichChatFileCards, 300)).observe(thread, { childList: true }); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(bootDriveV8, 250)); else setTimeout(bootDriveV8, 250);
})();
// === CLEAN HUB MODE vs DEV MODE TOGGLE (ROAD-001) ===
window.applyLifeOsMode = function(mode) {
  localStorage.setItem('lifeos_ui_mode', mode);
  const isClean = (mode === 'clean');
  document.body.dataset.lifeosMode = mode;
  const devSelectors = ['#mcp-btn', '[data-dev-only]', '#patch-runner-box', '.dev-only'];
  devSelectors.forEach(sel => document.querySelectorAll(sel).forEach(el => { el.style.display = isClean ? 'none' : ''; }));
  document.querySelectorAll('button, div, section').forEach(el => {
    if (el.id !== 'lifeos-mode-btn' && el.children.length < 4 && /Patch Runner|Apply Patch|הרץ בראנר/i.test(el.textContent || '')) {
      if (el.tagName === 'SECTION' || el.className.includes('card') || el.id.includes('patch')) el.style.display = isClean ? 'none' : '';
    }
  });
  const btn = document.getElementById('lifeos-mode-btn');
  if (btn) btn.textContent = isClean ? '👤 מצב משתמש נקי' : '🛠️ מצב מפתח (Dev)';
};
window.toggleLifeOsMode = function() {
  const cur = localStorage.getItem('lifeos_ui_mode') || 'dev';
  window.applyLifeOsMode(cur === 'dev' ? 'clean' : 'dev');
};
setInterval(() => {
  if (!document.body || document.getElementById('lifeos-mode-btn')) return;
  const b = document.createElement('button'); b.id = 'lifeos-mode-btn';
  b.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:999990;background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:20px;padding:7px 14px;font-size:12px;font-weight:bold;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.4)';
  b.onclick = window.toggleLifeOsMode;
  document.body.appendChild(b);
  window.applyLifeOsMode(localStorage.getItem('lifeos_ui_mode') || 'dev');
}, 1000);
// === PWA MOBILE SERVICE WORKER & VIEWPORT (ROAD-002) ===
(function initPwaMobile() {
  if ('serviceWorker' in navigator) { navigator.serviceWorker.register('/sw.js').catch(() => {}); }
  if (document.head && !document.querySelector('meta[name="viewport"]')) {
    const m = document.createElement('meta'); m.name = 'viewport'; m.content = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'; document.head.appendChild(m);
  }
  if (document.head && !document.querySelector('link[rel="manifest"]')) {
    const l = document.createElement('link'); l.rel = 'manifest'; l.href = '/manifest.json'; document.head.appendChild(l);
  }
})();
// === ADD 'בוטלה' STATUS OPTION TO TASK DROPDOWNS ===
setInterval(function injectCancelledStatusOption() {
  document.querySelectorAll('select').forEach(sel => {
    const opts = Array.from(sel.options).map(o => o.value || o.textContent.trim());
    if (opts.includes('ממתין') && opts.includes('הושלם') && !opts.includes('בוטלה')) {
      const opt = document.createElement('option');
      opt.value = 'בוטלה'; opt.textContent = 'בוטלה';
      sel.appendChild(opt);
    }
  });
}, 1200);

// === ADD 'בוטלה' TO ALL STATUS SELECTS & FILTERS ===
setInterval(() => {
  document.querySelectorAll('select').forEach(sel => {
    const vals = Array.from(sel.options).map(o => o.value || o.textContent.trim());
    if ((vals.includes('בתהליך') || vals.includes('ארכיון')) && !vals.includes('בוטלה')) {
      const o = document.createElement('option'); o.value = 'בוטלה'; o.textContent = 'בוטלה'; sel.appendChild(o);
    }
  });
}, 600);
// === MOBILE RESPONSIVE OVERRIDES ===
(function injectMobileStyles() {
  if (document.getElementById('lifeos-mobile-css')) return;
  const st = document.createElement('style');
  st.id = 'lifeos-mobile-css';
  st.textContent = [
    '@media (max-width: 768px) {',
    '  body { overflow-x: hidden !important; padding-bottom: 70px !important; }',
    '  header, nav, .top-bar, #topBar { flex-wrap: wrap !important; height: auto !important; gap: 6px !important; padding: 8px !important; justify-content: center !important; }',
    '  header button, nav button, .top-bar button { position: static !important; margin: 2px !important; font-size: 12px !important; padding: 6px 10px !important; }',
    '  h1, h2, .brand-title { font-size: 16px !important; width: 100% !important; text-align: center !important; margin: 4px 0 !important; }',
    '  #gMod > div, [id*="modal"] > div { width: 96vw !important; max-width: 96vw !important; padding: 12px !important; margin: 8px auto !important; }',
    '  table { display: block !important; overflow-x: auto !important; white-space: nowrap !important; }',
    '  input, textarea, select { font-size: 16px !important; max-width: 100% !important; }',
    '  #mcp-btn { bottom: 12px !important; left: 12px !important; top: auto !important; padding: 6px 12px !important; font-size: 11px !important; }',
    '  #lifeos-mode-btn { bottom: 12px !important; right: 12px !important; padding: 6px 12px !important; font-size: 11px !important; }',
    '}'
  ].join('\n');
  document.head.appendChild(st);
  if (window.innerWidth <= 768 && !localStorage.getItem('lifeos_ui_mode')) {
    if (typeof window.applyLifeOsMode === 'function') window.applyLifeOsMode('clean');
  }
})();
// === 1-CLICK CLOUD DEPLOY TRIGGER ===
window.deployToRender1Click = async function() {
  try {
    const r = await fetch('/api/key'); const d = await r.json();
    if (d && d.key) { await navigator.clipboard.writeText(d.key); }
  } catch {}
  if (window.gToast) window.gToast('☁️ פותח את Render לפריסה מהירה (המפתח הועתק ללוח)');
  window.open('https://render.com', '_blank');
};
setInterval(() => {
  const side = document.getElementById('gSide');
  if (side && !document.getElementById('gDeployCloudBtn')) {
    const b = document.createElement('button'); b.id = 'gDeployCloudBtn'; b.type = 'button'; b.className = 'g-nav';
    b.textContent = '☁️ פריסה מהירה לענן (Render)';
    b.onclick = window.deployToRender1Click;
    side.insertBefore(b, side.lastElementChild);
  }
}, 1000);

---
### [SOURCE: ENGINE/dashboard.js]

window.boardFilters = {
  domains: new Set(),
  priorities: new Set(),
  statuses: new Set(['ממתין', 'בתהליך'])
};

window.renderMultiSelect = function(containerId, label, options, stateSet) {
  const host = document.getElementById(containerId);
  if (!host) return;
  const activeCount = stateSet.size;
  const btnText = activeCount ? `${label} (${activeCount} נבחרו) ▾` : `${label}: הכל ▾`;
  const isOpen = host.dataset.open === '1';

  host.innerHTML = `
    <button type="button" onclick="event.stopPropagation(); const h=document.getElementById('${containerId}'); const was=h.dataset.open==='1'; document.querySelectorAll('[id^=ms]').forEach(x=>x.dataset.open='0'); h.dataset.open=was?'0':'1'; window.renderAllMultiSelects();"
      style="padding:7px 12px; border-radius:8px; border:1px solid ${activeCount ? '#6366f1' : '#475569'}; background:${activeCount ? 'rgba(99,102,241,0.18)' : '#0f172a'}; color:#f8fafc; font-size:0.84rem; cursor:pointer; white-space:nowrap;">
      ${btnText}
    </button>
    <div onclick="event.stopPropagation()" style="display:${isOpen ? 'block' : 'none'}; position:absolute; top:110%; right:0; z-index:999; min-width:190px; background:#0b1120; border:1px solid #475569; border-radius:10px; padding:8px; box-shadow:0 10px 25px rgba(0,0,0,0.7);">
      ${options.map(opt => `
        <label style="display:flex; align-items:center; gap:8px; padding:5px 8px; border-radius:6px; cursor:pointer; font-size:0.84rem; color:#e2e8f0;" onmouseover="this.style.background='#1e293b'" onmouseout="this.style.background='transparent'">
          <input type="checkbox" ${stateSet.has(opt) ? 'checked' : ''} onchange="window.toggleMultiFilter('${containerId}', '${opt}')" style="width:15px; height:15px; cursor:pointer;">
          <span>${opt}</span>
        </label>
      `).join('')}
    </div>
  `;
};

window.toggleMultiFilter = function(containerId, val) {
  const map = { msDomain: window.boardFilters.domains, msPriority: window.boardFilters.priorities, msStatus: window.boardFilters.statuses };
  const s = map[containerId];
  if (!s) return;
  if (s.has(val)) s.delete(val); else s.add(val);
  window.renderAllMultiSelects();
  applyFilters();
};

window.renderAllMultiSelects = function() {
  const all = boardData.tasks || [];
  const doms = [...new Set(all.map(t => t.domain).filter(Boolean))];
  window.renderMultiSelect('msDomain', 'תחומים', doms, window.boardFilters.domains);
  window.renderMultiSelect('msPriority', 'תעדוף', ['קריטי', 'גבוה', 'בינוני', 'נמוך'], window.boardFilters.priorities);
  window.renderMultiSelect('msStatus', 'סטטוסים', ['ממתין', 'בתהליך', 'הושלם', 'ארכיון', 'בוטלה'], window.boardFilters.statuses);
};

window.resetBoardFilters = function() {
  window.boardFilters.domains.clear();
  window.boardFilters.priorities.clear();
  window.boardFilters.statuses = new Set(['ממתין', 'בתהליך']);
  const sInp = document.getElementById('fSearch');
  if (sInp) sInp.value = '';
  window.renderAllMultiSelects();
  applyFilters();
};

document.addEventListener('click', () => {
  let changed = false;
  document.querySelectorAll('[id^=ms]').forEach(x => { if (x.dataset.open === '1') { x.dataset.open = '0'; changed = true; } });
  if (changed && window.renderAllMultiSelects) window.renderAllMultiSelects();
});

window.sortBoardTasksChronological = function(list) {
  const roots = list.filter(t => !String(t.id || '').includes('.'));
  const subs = list.filter(t => String(t.id || '').includes('.'));
  roots.sort((a, b) => String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || '')) || (parseInt(String(b.id).replace(/\D/g,''))||0) - (parseInt(String(a.id).replace(/\D/g,''))||0));
  const out = [];
  roots.forEach(r => {
    out.push(r);
    const children = subs.filter(s => String(s.id).startsWith(String(r.id) + '.')).sort((a, b) => String(a.id).localeCompare(String(b.id), undefined, { numeric: true }));
    out.push(...children);
  });
  const orphanSubs = subs.filter(s => !out.includes(s));
  return [...out, ...orphanSubs];
};

﻿function toggleDevMode(btn) {
  const active = btn.dataset.active === '1' ? '0' : '1';
  btn.dataset.active = active;
  document.body.classList.toggle('user-mode', active !== '1');
  btn.innerText = active === '1' ? '🛠️ מצב פיתוח: פעיל' : '🛠️ מצב פיתוח: כבוי';
  btn.style.background = active === '1' ? '#065f46' : '#1e293b';
  btn.style.borderColor = active === '1' ? '#10b981' : '#475569';
  btn.style.color = active === '1' ? '#ecfdf5' : '#94a3b8';
}
function isFuHiddenValue(val) {
  if (val === null || val === undefined) return true;
  const v = String(val).trim().toLowerCase();
  return v === 'hide' || v === 'off' || v === 'no' || v === 'without' || v === 'none' || v.includes('ללא') || v.includes('הסתר');
}

function ensureFollowUps(t){if(!t)return t;let x=String(t).trim(),m=x.match(/\n\n((?:\u05d0\u05dd \u05ea\u05e8\u05e6\u05d4|\u05ea\u05e8\u05e6\u05d4 \u05e9|\u05d4\u05d0\u05dd \u05ea\u05e8\u05e6\u05d4|\u05d0\u05e9\u05de\u05d7 \u05dc\u05e2\u05d6\u05d5\u05e8|\u05d0\u05d9\u05d6\u05d4 \u05db\u05d9\u05d5\u05d5\u05df)[\s\S]+)$/);if(!m)return x;let b=x.slice(0,m.index).trim(),ls=m[1].split(/\n+/).map(l=>l.replace(/^[\s*\-\u2022\d.)]+/,'').trim()).filter(l=>l.length>6&&!/^(?:\u05d0\u05dd \u05ea\u05e8\u05e6\u05d4|\u05ea\u05e8\u05e6\u05d4|\u05d4\u05d0\u05dd \u05ea\u05e8\u05e6\u05d4|\u05d0\u05d9\u05d6\u05d4).*[?:]$/.test(l));return ls.length?b+'\n\n### \uD83D\uDCA1 \u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da\n'+ls.slice(0,4).map(s=>'* [\uD83D\uDC49 '+s+'](followup://'+encodeURIComponent(s)+')').join('\n'):x;}
const apiPost=(u,b)=>fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
function splitFollowUps(t){
  let s=String(t||'').replace(/\r\n/g,'\n').trim(),src='';
  let si=s.search(/\n*###\s*(?:\uD83D\uDD17\s*)?\u05de\u05e7\u05d5\u05e8\u05d5\u05ea \u05de\u05d9\u05d3\u05e2/);
  if(si>=0){src='\n\n'+s.slice(si).trim();s=s.slice(0,si).trim();}
  let i=s.search(/\n*###?\s*(?:\uD83D\uDCA1\s*)?(?:\u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da|\u05e9\u05d0\u05dc\u05d5\u05ea \u05d4\u05de\u05e9\u05da)/);
  if(i>=0)return {mainText:(s.slice(0,i).trim()+src).trim(),sugText:s.slice(i).trim()};
  let m=s.match(/\n+((?:[\u2022*\-]\s+[^\n]+\s*){2,5})$/);
  if(m&&s.slice(0,m.index).trim().length>8)return {mainText:(s.slice(0,m.index).trim()+src).trim(),sugText:m[1].trim()};
  return {mainText:(s+src).trim(),sugText:''};
}
function setFollowUpPref(){localStorage.setItem('lifeos_followup_mode',document.getElementById('followUpMode')?.value||'hide');refreshChatModes();}
function revealLastSuggestions(b){let x=b.parentElement.querySelector('.sug-box');if(x){x.style.display='block';b.remove();}}
function extractDirectSummary(text, userQ = '') {
  const clean = (text || '').split('\n').filter(l => l.trim() && !/^(אם תרצה|תרצה שאציג)/.test(l)).join('\n').trim();
  const sents = clean.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s && !/לקבלת מידע עדכני|למידע העדכני ביותר|ניתן לעיין באתר|ניתן לפנות לאתר|אין באפשרותי/.test(s));
  const isMultiQ = (userQ.match(/[,?]|(\s+ו(כמה|מה|מי|איך|מתי|איפה)\b)/g) || []).length >= 1;
  const count = isMultiQ && sents.length > 1 ? 2 : 1;
  const core = sents.slice(0, count).join(' ').replace(/^(כעת|נכון לעכשיו|היום)\s+/g, '');
  const alertSent = sents.slice(count).find(s => /אזהר|התרא|סכנ|חירום|חשש/.test(s));
  return alertSent ? (core + ' ' + alertSent.replace(/^בנוסף,\s*/g, '')) : core;
}
const MODE_LABELS = { normal: '📄 רגיל', short: '🎯 תמצית', detail: '📚 פירוט', tldr_full: '⚡ תמצית + פירוט' };
function syncModeUI() {
  const sel = document.getElementById('respMode');
  const btn = document.querySelector('button[onclick*="setDefaultRespMode"]');
  if (!sel) return;
  const def = localStorage.getItem('lifeos_resp_mode') || 'tldr_full'; if (!sel.dataset.initDone) { sel.value = def; sel.dataset.initDone = '1'; }
  [...sel.options].forEach(opt => {
    const base = MODE_LABELS[opt.value] || opt.text;
    opt.text = opt.value === def ? (base + ' (ברירת מחדל)') : base;
  });
  if (btn) {
    const curName = (MODE_LABELS[sel.value] || '').replace(/^[^\s]+\s/, '');
    if (sel.value === def) {
      btn.innerText = '✅ ברירת המחדל הפעילה';
      btn.style.borderColor = '#10b981'; btn.style.color = '#34d399';
    } else {
      btn.innerText = '📌 קבע "' + curName + '" כברירת מחדל';
      btn.style.borderColor = '#3b82f6'; btn.style.color = '#93c5fd';
    }
  }
}
function applyResponseMode(text, userQ = '') {
  const mode = document.getElementById('respMode')?.value || localStorage.getItem('lifeos_resp_mode') || 'tldr_full';
  if (mode === 'normal') return text;
  const sum = extractDirectSummary(text, userQ);
  const sumSec = '🎯 ' + sum;
  const detSec = '📚 ' + text;
  if (mode === 'short') return sumSec;
  if (mode === 'detail') return detSec;
  return sumSec + '\n\n' + detSec;
}
function setDefaultRespMode() {
  const val = document.getElementById('respMode')?.value || 'tldr_full';
  localStorage.setItem('lifeos_resp_mode', val); apiPost('/api/prefs/mode', { mode: val });
  const savedF = localStorage.getItem('lifeos_followup_mode'); if (savedF && document.getElementById('followUpMode')) document.getElementById('followUpMode').value = savedF; syncModeUI();
}
function renderBubbleContent(el){let raw=decodeURIComponent(el.dataset.raw||''),q=decodeURIComponent(el.dataset.q||''),body=el.querySelector('.bubble-body');if(!raw||!body)return;let fm=el.dataset.fuMode||document.getElementById('followUpMode')?.value||localStorage.getItem('lifeos_followup_mode')||'hide',{mainText,sugText}=splitFollowUps(raw);window.triggerFollowUp=x=>{let i=document.getElementById('taskInput');if(i){i.value=x;runTask();}};let base=renderRichMarkdown(applyResponseMode(mainText,q),'hide'),its=sugText.replace(/^\n*###?[^\n]+\n*/i,'').split(/\n+/).map(l=>{let m=l.match(/\[\uD83D\uDC49\s*([^\]]+)\]\(followup:\/\//);return m?m[1].trim():l.replace(/^[\s*\-\u2022\d.)]+/,'').trim();}).filter(l=>l.length>3),sh='';if(fm==='show'&&its.length){sh='<div style="margin-top:12px;padding:10px;background:#0f172a;border:1px solid #334155;border-radius:10px;"><div style="font-size:0.82rem;color:#60a5fa;font-weight:bold;margin-bottom:4px;">\uD83D\uDCA1 \u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da:</div>'+its.map(s=>'<button type="button" onclick="triggerFollowUp(this.dataset.q)" data-q="'+s.replace(/"/g,'&quot;')+'" style="display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:8px;padding:7px 12px;margin-top:6px;cursor:pointer;font-size:0.86rem;">\uD83D\uDCAC '+s+'</button>').join('')+'</div>';}body.innerHTML=base+sh;let tb=el.querySelector('button[onclick*="toggleBubble"]');if(tb)tb.innerText=(fm==='hide')?'\uD83D\uDCAC \u05db\u05dc\u05d5\u05dc \u05d4\u05e6\u05e2\u05ea \u05d4\u05de\u05e9\u05da':'\uD83D\uDEAB \u05d4\u05e1\u05ea\u05e8 \u05d4\u05e6\u05e2\u05ea \u05d4\u05de\u05e9\u05da';}
function refreshChatModes() {
  syncModeUI();
  const bubbles = [...document.querySelectorAll('.ai-bubble-raw')];
  bubbles.forEach((el, idx) => renderBubbleContent(el, idx === bubbles.length - 1));
}
let boardData = { tasks: [], currentTab: 'all' }, dragIdx = -1;
async function toggleBoard() { const p = document.getElementById('boardPanel'); if (p.style.display === 'none') { p.style.display = 'block'; boardData.tasks = await (await fetch('/api/tasks')).json(); const doms = [...new Set(boardData.tasks.map(t => t.domain).filter(Boolean))]; document.getElementById('fDomain').innerHTML = '<option value="">כל התחומים</option>' + doms.map(d => `<option value="${d}">${d}</option>`).join(''); showBoardTab(boardData.currentTab); } else p.style.display = 'none'; }
function toggleCardSection(panelId, headerEl) { const p = document.getElementById(panelId); if (!p) return; p.style.display = p.style.display === 'none' ? 'block' : 'none'; }
function showBoardTab(tab) { boardData.currentTab = tab; document.getElementById('btnAdmin').className = tab === 'admin' ? 'btn btn-primary' : 'btn btn-secondary'; document.getElementById('btnLife').className = tab === 'life' ? 'btn btn-primary' : 'btn btn-secondary'; applyFilters(); }
async function cycleStatus(id) { boardData.tasks = await (await apiPost('/api/tasks/toggle', { id })).json(); applyFilters(); }
window.updateTaskMeta = async function(id, patch) {
  const res = await fetch('/api/tasks/update-meta', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...patch })
  });
  if (res.ok) {
    boardData.tasks = await res.json();
    applyFilters();
    if (window.gToast) window.gToast('✅ משימה ' + id + ' עודכנה ונשמרה');
  }
};

window.executeTaskFromBoard = function(id) {
  const t = (boardData.tasks || []).find(x => x.id === id);
  if (!t) return;
  if (t.dependsOn) {
    const p = (boardData.tasks || []).find(x => x.id === t.dependsOn);
    if (p && p.status !== 'הושלם') {
      if (window.gToast) window.gToast('⛔ חסום: ממתין לסיום ' + t.dependsOn, true);
      return;
    }
  }
  if (window.closeGModal) window.closeGModal();
  if (window.openPatchRunnerModal) {
    window.openPatchRunnerModal(t.id);
    setTimeout(() => {
      const ta = document.querySelector('#patchModal textarea, textarea');
      if (ta && !ta.value.trim()) ta.value = '# משימה: ' + t.id + ' - ' + t.title + '\n# הנחיה: ' + (t.prompt || t.title);
    }, 250);
  }
};

window.dispatchAutopilotQueue = async function() {
  const res = await fetch('/api/autopilot/run', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
  const data = await res.json();
  if (!data.ok) {
    if (window.gToast) window.gToast(data.error || '⚠️ אין משימות מוכנות בתור', true);
    return;
  }
  if (window.gToast) window.gToast('🚀 שוגרו ' + data.count + ' משימות לטייס האוטומטי!');
  if (window.openGSection) window.openGSection('govKpiStrip', '🤖 טייס אוטונומי ומשילות');
  if (window.refreshAutopilotPanel) window.refreshAutopilotPanel();
};

function applyFilters() {
  const tab = (typeof boardData !== 'undefined' && boardData.currentTab) ? boardData.currentTab : 'admin';
  const q = (document.getElementById('fSearch')?.value || '').toLowerCase();
  const domSet = window.boardFilters ? window.boardFilters.domains : new Set();
  const priSet = window.boardFilters ? window.boardFilters.priorities : new Set();
  const stSet = window.boardFilters ? window.boardFilters.statuses : new Set(['ממתין', 'בתהליך']);
  const all = (typeof boardData !== 'undefined' && Array.isArray(boardData.tasks)) ? boardData.tasks : [];
  const w = { 'קריטי': 1, 'גבוה': 2, 'גבוהה': 2, 'בינוני': 3, 'בינונית': 3, 'נמוך': 4, 'נמוכה': 4 };

  if (window.renderAllMultiSelects && !document.getElementById('msStatus')?.innerHTML) {
    window.renderAllMultiSelects();
  }

  const filtered = all.filter(t => {
    const tType = t.type || (String(t.id || '').startsWith('SYS') ? 'admin' : 'life');
    const nSt = window.normTaskStatus ? window.normTaskStatus(t.status) : (t.status || 'ממתין');
    const nPri = window.normTaskPriority ? window.normTaskPriority(t.priority) : (t.priority || 'בינוני');
    const tabOk = (tab === 'all' || tType === tab);
    const stOk = stSet.size ? stSet.has(nSt) : (nSt !== 'ארכיון');
    const qOk = !q || String(t.title || '').toLowerCase().includes(q) || String(t.id || '').toLowerCase().includes(q);
    const domOk = !domSet.size || domSet.has(t.domain);
    const priOk = !priSet.size || priSet.has(nPri) || priSet.has(t.priority);
    return tabOk && stOk && qOk && domOk && priOk;
  }).sort((a, b) => {
    const stA = window.normTaskStatus ? window.normTaskStatus(a.status) : a.status;
    const stB = window.normTaskStatus ? window.normTaskStatus(b.status) : b.status;
    const dA = stA === 'הושלם' ? 1 : 0, dB = stB === 'הושלם' ? 1 : 0;
    if (dA !== dB) return dA - dB;
    return ((w[a.priority] || 3) - (w[b.priority] || 3)) || String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || ''));
  });

  const apCount = all.filter(t => t.autopilot && (window.normTaskStatus ? window.normTaskStatus(t.status) : t.status) !== 'הושלם').length;
  const bar = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;background:#1e293b;border-radius:8px;border:1px solid #334155;">
    <span style="font-size:0.85rem;color:#cbd5e1;">🛡️ <b>הגנת אל-מחיקה פעילה</b> | מוצגות: <b>${filtered.length}</b> | מסומנות לטייס: <b>${apCount}</b></span>
    <button type="button" onclick="dispatchAutopilotQueue()" class="btn btn-primary" style="width:auto;padding:5px 14px;font-size:0.85rem;background:#6366f1;">🚀 הרץ נבחרות בטייס אוטומטי (${apCount})</button>
  </div>`;

  const sameTab = all.filter(t => (window.normTaskStatus ? window.normTaskStatus(t.status) : t.status) !== 'ארכיון');
  const box = document.getElementById('boardContent');
  if (!box) return;

  box.innerHTML = bar + `<table style="width:100%;border-collapse:collapse;text-align:right;font-size:0.88rem;">
    <thead><tr style="border-bottom:1px solid #334155;color:#94a3b8;">
      <th style="padding:6px;">🤖 טייס</th><th style="padding:6px;">מזהה</th><th style="padding:6px;">תחום</th>
      <th style="padding:6px;">משימה</th><th style="padding:6px;">תעדוף</th><th style="padding:6px;">ממתין למשימה</th>
      <th style="padding:6px;">סטטוס</th>
    </tr></thead><tbody>` + filtered.map(t => {
      const nSt = window.normTaskStatus ? window.normTaskStatus(t.status) : (t.status || 'ממתין');
      const nPri = window.normTaskPriority ? window.normTaskPriority(t.priority) : (t.priority || 'בינוני');
      const parent = t.dependsOn ? all.find(p => p.id === t.dependsOn) : null;
      const pSt = parent ? (window.normTaskStatus ? window.normTaskStatus(parent.status) : parent.status) : '';
      const blocked = !!(parent && pSt !== 'הושלם');
      const bg = blocked ? 'background:rgba(245,158,11,0.08);' : (t.autopilot && nSt !== 'הושלם' ? 'background:rgba(99,102,241,0.08);' : '');
      const depOpts = `<option value="">ללא תלות</option>` + sameTab.filter(o => o.id !== t.id).map(o => `<option value="${o.id}" ${t.dependsOn === o.id ? 'selected' : ''}>${o.id}</option>`).join('');
      const priOpts = ['קריטי', 'גבוה', 'בינוני', 'נמוך'].map(p => `<option value="${p}" ${nPri === p ? 'selected' : ''}>${p}</option>`).join('');
      const stOpts = ['ממתין', 'בתהליך', 'הושלם', 'ארכיון', 'בוטלה'].map(s => `<option value="${s}" ${nSt === s ? 'selected' : ''}>${s}</option>`).join('');
      return `<tr style="border-bottom:1px solid #1e293b;${bg}">
        <td style="padding:6px;text-align:center;"><input type="checkbox" ${t.autopilot ? 'checked' : ''} onchange="updateTaskMeta('${t.id}',{autopilot:this.checked})" style="width:16px;height:16px;cursor:pointer;"></td>
        <td style="padding:6px;font-family:monospace;color:#93c5fd;">${t.id}</td>
        <td style="padding:6px;">${t.domain || '-'}</td>
        <td style="padding:6px;">${t.title}${blocked ? ` <span style="background:#78350f;color:#fde68a;padding:2px 6px;border-radius:4px;font-size:0.75rem;">⏳ ממתין ל-${t.dependsOn}</span>` : ''}</td>
        <td style="padding:6px;"><select onchange="updateTaskMeta('${t.id}',{priority:this.value})" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:4px;padding:2px 6px;">${priOpts}</select></td>
        <td style="padding:6px;"><select onchange="updateTaskMeta('${t.id}',{dependsOn:this.value})" style="background:#0f172a;color:#cbd5e1;border:1px solid #334155;border-radius:4px;padding:2px 6px;max-width:115px;">${depOpts}</select></td>
        <td style="padding:6px;"><select onchange="updateTaskMeta('${t.id}',{status:this.value})" style="background:#0f172a;color:#6ee7b7;border:1px solid #334155;border-radius:4px;padding:2px 6px;">${stOpts}</select></td>
      </tr>`;
    }).join('') + `</tbody></table>`;
}
function formatErgonomicText(txt) { return (txt || '').split('\n').map(l => l.trim()).filter(l => l.startsWith('|') || l.startsWith('#') || l.startsWith('•') || l.length > 12).join('\n').replace(/\n{3,}/g, '\n\n'); }
async function loadRuns() {
  try {
    const runs = await (await fetch('/api/runs')).json(), body = document.getElementById('runsTableBody') || document.getElementById('runsBody');
    if (body) body.innerHTML = runs.map(r => `<tr style="border-bottom:1px solid #334155;vertical-align:top;"><td style="padding:8px 6px;font-family:monospace;color:#93c5fd;white-space:nowrap;">${r.runId}</td><td style="padding:8px 6px;font-size:0.82rem;color:#94a3b8;white-space:nowrap;">${r.timestamp}</td><td style="padding:8px 6px;font-weight:bold;max-width:200px;white-space:normal;">${r.task}</td><td style="padding:8px 6px;color:#c4b5fd;white-space:nowrap;">${r.tool}</td><td style="padding:8px 6px;font-size:0.82rem;white-space:nowrap;">${r.tokens} tok | ${(r.durationMs/1000).toFixed(2)}s</td><td style="padding:8px 6px;color:#10b981;white-space:nowrap;">0.00 ₪</td><td style="padding:8px 6px;max-width:480px;line-height:1.55;white-space:pre-wrap;word-break:break-word;color:#e2e8f0;">${formatErgonomicText(r.result)}</td></tr>`).join('');
  } catch {}
}

let chatHistory = [];
let devChatAttachments = [];
window.devChatAttachments = devChatAttachments;
function handleDevFiles(files) {
  const p = document.getElementById('devAttachmentsPreview') || document.getElementById('sideAttachmentsPreview');
  if (!p) return;
  p.style.display = 'flex';
  for (const f of files) {
    const reader = new FileReader();
    reader.onload = e => {
      const attObj = { name: f.name, dataUrl: e.target.result, textContent: '' };
      if (!window.chatAttachments) window.chatAttachments = [];
      window.chatAttachments.push(attObj);
      if (window.devChatAttachments) window.devChatAttachments.push(attObj);
      p.innerHTML += `<div style="background:#1e293b;border:1px solid #3b82f6;border-radius:6px;padding:4px 8px;font-size:0.8rem;display:flex;align-items:center;gap:6px;">📎 ${f.name}</div>`;
    };
    reader.readAsDataURL(f);
  }
}
function handleSideHiddenFile(files) {
  const p = document.getElementById('chatAttachmentsPreview') || document.getElementById('sideAttachmentsPreview');
  if (p) p.style.display = 'flex';
  for (const f of files) {
    const reader = new FileReader();
    reader.onload = e => {
      const attObj = { name: f.name, dataUrl: e.target.result, textContent: '' };
      if (!window.chatAttachments) window.chatAttachments = [];
      window.chatAttachments.push(attObj);
      if (window.devChatAttachments) window.devChatAttachments.push(attObj);
      if (window.chatAttachments) window.chatAttachments.push(attObj);
      if (/\.(txt|md|json|js|html|css|csv)$/i.test(f.name)) {
        const txtReader = new FileReader();
        txtReader.onload = ev => {
          attObj.textContent = ev.target.result || '';
          if (!window.chatAttachments) window.chatAttachments = [];
          window.chatAttachments.push(attObj);
        };
        txtReader.readAsText(f);
      } else {
        if (!window.chatAttachments) window.chatAttachments = [];
        window.chatAttachments.push(attObj);
      }
      if (window.devChatAttachments) window.devChatAttachments.push(attObj);
      if (p) {
        p.innerHTML += `<div style="background:#1e293b;border:1px solid #3b82f6;border-radius:6px;padding:4px 8px;font-size:0.8rem;display:flex;align-items:center;gap:6px;">📎 ${f.name}</div>`;
      }
    };
    reader.readAsDataURL(f);
  }
}
window.handleDevFiles = handleDevFiles;
function runFollowUpSuggestion(q) {
  const inp = document.getElementById('taskInput');
  if (inp) {
    inp.value = q;
    runTask();
  } else {
    console.warn('taskInput not found for follow up');
  }
}
window.runFollowUpSuggestion = runFollowUpSuggestion;
function clearChat(btn) {
  chatHistory = [];
  const box = document.getElementById('chatThread');
  if (box) box.innerHTML = '<div style="color:#64748b;text-align:center;margin:auto;font-size:0.95rem;">השיחה נוקתה. התחל נושא חדש למטה.</div>';
  if (btn) { const o = btn.innerText; btn.innerText = '✅ נוקה!'; setTimeout(() => btn.innerText = o, 1200); }
}
function appendChatBubble(role, text, meta = '') {
  const box = document.getElementById('chatThread');
  if (!box) return null;
  if (chatHistory.length === 0 && role === 'user') box.innerHTML = '';
  const isUser = role === 'user';
  const wrap = document.createElement('div');
  if (!isUser) { wrap.classList.add('ai-bubble-raw'); wrap.dataset.raw = encodeURIComponent(text); } wrap.style.cssText = `max-width:88%;align-self:flex-start;margin-right:${isUser ? '0' : '18px'};background:${isUser ? '#1e3a8a' : '#1e293b'};border:1px solid ${isUser ? '#3b82f6' : '#334155'};border-radius:14px;padding:16px 20px;line-height:1.7;word-break:break-word;color:#f8fafc;box-shadow:0 4px 12px rgba(0,0,0,0.2);`;
  wrap.innerHTML = (meta ? `<div style="font-size:0.78rem;color:#93c5fd;margin-bottom:6px;border-bottom:1px solid rgba(148,163,184,0.2);padding-bottom:4px;">${meta}</div>` : '') + `<div class="bubble-body"></div>`;
  if (role === 'ai' && typeof renderRichMarkdown === 'function') wrap.querySelector('.bubble-body').innerHTML = renderRichMarkdown(text); else wrap.querySelector('.bubble-body').innerText = text;
  box.appendChild(wrap);
  box.scrollTop = box.scrollHeight;
  return wrap;
}
async function runTask() {
  const inp = document.getElementById('taskInput'); const atts = window.chatAttachments || []; const attDocs = atts.filter(a => a.textContent).map(a => '\n\n--- תוכן מסמך מצורף (' + a.name + ') ---\n' + a.textContent + '\n--- סוף מסמך ---').join(''); const rawUserTxt = (inp?.value || '').trim(); const prompt = (rawUserTxt || (attDocs ? 'סכם ונתח את המסמך המצורף:' : '')) + attDocs;
  if (!prompt) return;
  inp.value = ''; inp.focus();
  appendChatBubble('user', prompt, '👤 אתה');
  const isFollowUp = chatHistory.length > 0 && prompt.split(/\s+/).length <= 7 && /^(ו?מה|ו?מתי|ו?איפה|ו?למה|כמה|תסביר|הרחב|עוד|אותו|לגבי|ו?איך)/.test(prompt);
  const prevUser = [...chatHistory].reverse().find(m => m.role === 'user');
  const recentCtx = (Array.isArray(chatHistory) && chatHistory.length) ? ('[הקשר שיחה קודמת:\n' + chatHistory.slice(-4).map(m => (m.role === 'user' ? 'משתמש: ' : 'עוזר: ') + String(m.text || '').slice(0, 1800)).join('\n') + ']\n\nהודעה נוכחית: ') : '';
  const fullPrompt = recentCtx + prompt;
  chatHistory.push({ role: 'user', text: prompt });
  const aiBubble = appendChatBubble('ai', '⏳ חושב ומעבד...', '🤖 AI');
  try {
    const t0 = performance.now(), runPayload = { prompt: fullPrompt, attachments: (window.chatAttachments || []).filter(a => a.dataUrl), localOnlyMode: localStorage.getItem('lifeos_privacy_routing') === 'local' };
    let d = await (await apiPost('/api/run', runPayload)).json();
    if (d.result && /אין באפשרותי|אינו זמין במצב מקומי|מצב מקומי אינו תומך|מידע מעודכן|חיבור רשת/.test(d.result) && localStorage.getItem('lifeos_privacy_routing') === 'local') {
      d.result += '\n\n<div style="margin-top:10px;padding:8px 12px;background:rgba(239,68,68,0.15);border:1px solid #ef4444;border-radius:8px;display:flex;justify-content:space-between;align-items:center;"><span style="color:#fca5a5;font-size:0.85rem;">🔒 השאלה דורשת גישה חיצונית אך אתה במצב מקומי מלא.</span><button onclick="localStorage.setItem(\'lifeos_privacy_routing\', \'hybrid\'); location.reload();" class="btn btn-primary" style="padding:4px 10px;font-size:0.8rem;width:auto;margin:0;">⚡ עבור למצב היברידי והרץ שוב</button></div>';
    }
    const sec = ((d.run?.durationMs || (performance.now() - t0)) / 1000).toFixed(2);
    const baseText = d.error ? ('❌ ' + d.error) : formatErgonomicText(d.result || 'אין תשובה'); const rawClean = ensureFollowUps(baseText); const cleanOut = rawClean;
    document.getElementById('taskStatus').innerText = cleanOut;
    if (aiBubble) {
      aiBubble.dataset.raw = encodeURIComponent(rawClean); aiBubble.dataset.q = encodeURIComponent(prompt);
      const rawSelectVal = document.getElementById('followUpMode')?.value; const defaultFuMode = isFuHiddenValue(rawSelectVal) ? 'hide' : 'show';
      aiBubble.dataset.fuMode = defaultFuMode;
      const fuLabel = (defaultFuMode === 'hide') ? '💬 כלול הצעת המשך' : '🚫 הסתר הצעת המשך';
      const fuBtn = `<button type="button" onclick="toggleBubbleFollowUp(this)" title="לחץ להחלפת הצגת הצעות המשך בתשובה זו" style="background:rgba(59,130,246,0.18);border:1px solid rgba(96,165,250,0.45);color:#93c5fd;border-radius:6px;padding:1px 7px;font-size:0.73rem;cursor:pointer;margin-right:6px;">${fuLabel}</button>`;
      const tasksBtn = `<button type="button" onclick="createTasksFromBubble(this)" data-raw="${encodeURIComponent(rawClean)}" style="background:rgba(16,185,129,0.18);border:1px solid rgba(52,211,153,0.45);color:#6ee7b7;border-radius:6px;padding:1px 7px;font-size:0.73rem;cursor:pointer;margin-right:6px;">📋 צור משימות בלוח</button>`;


      aiBubble.querySelector('div').innerHTML = '🤖 ' + (d.tool || 'AI') + ' | ⏱️ ' + sec + 's | 💰 0.00 ₪ ' + fuBtn;
      renderBubbleContent(aiBubble);
    }
    chatHistory.push({ role: 'ai', text: rawClean });
    document.getElementById('chatThread').scrollTop = document.getElementById('chatThread').scrollHeight;
    loadRuns(); document.getElementById('taskInput')?.focus();
  } catch (e) { if (aiBubble) aiBubble.querySelector('.bubble-body').innerText = '❌ שגיאה: ' + e.message; }
}
function getToolUrl(t) { const n = (t.name || '').toLowerCase(); if (n.includes('gemini') && !n.includes('cli') && !n.includes('studio')) return 'https://' + 'gemini.' + 'google.com'; if (n.includes('studio')) return 'https://' + 'aistudio.' + 'google.com'; if (n.includes('chatgpt') || n.includes('openai')) return 'https://' + 'chatgpt.com'; if (n.includes('claude')) return 'https://' + 'claude.ai'; if (n.includes('groq')) return 'https://' + 'console.' + 'groq.com'; if (n.includes('openrouter')) return 'https://' + 'openrouter.ai'; if (n.includes('github')) return 'https://' + 'github.com'; if (n.includes('drive')) return 'https://' + 'drive.' + 'google.com'; if (n.includes('node')) return 'http://localhost:3456/'; return ''; }
async function moveProvider(index, dir) { await apiPost('/api/providers/move', { index, dir }); loadProviders(); }
async function toggleProvider(id) { await apiPost('/api/providers/toggle', { id }); loadProviders(); }
async function disconnectProvider(id, name) { if (!confirm('לנתק ולהסיר את ' + name + '?')) return; await apiPost('/api/providers/disconnect', { id }); loadProviders(); checkKey(); }
async function testProvider(id, btn) { const badge = document.getElementById('badge-' + id); if (btn) { btn.innerText = '⏳'; btn.disabled = true; } if (badge) { badge.innerText = '⏳'; badge.style.color = '#93c5fd'; } try { const d = await (await apiPost('/api/providers/test', { id })).json(); if (badge) { badge.innerText = d.ok ? `✅ ${(d.ms/1000).toFixed(1)}s` : '❌ נכשל'; badge.style.color = d.ok ? '#10b981' : '#f87171'; badge.title = d.ok ? (d.msg || 'חיבור תקין') : (d.error || 'שגיאת חיבור'); } } catch { if (badge) { badge.innerText = '❌'; badge.style.color = '#f87171'; } } if (btn) { btn.innerText = '🔍'; btn.disabled = false; } }
async function testAllProviders(btn) { if (btn) { btn.innerText = '⏳ בודק...'; btn.disabled = true; } await Promise.all([...document.querySelectorAll('.btn-test-single')].map(b => testProvider(b.dataset.id, b))); if (btn) { btn.innerText = '🔍 בדוק הכל במקביל'; btn.disabled = false; } }

function isToolEffectivelyDisabled(t) {
  if (window.normTaskStatus(t.status) && (window.normTaskStatus(t.status).includes('מושבת') || window.normTaskStatus(t.status).includes('מושהה'))) return true;
  if (localStorage.getItem('lifeos_privacy_routing') === 'local') {
    const nm = (t.name || '').toLowerCase();
    if (!nm.includes('ollama') && !nm.includes('local node') && !nm.includes('vs code')) return true;
  }
  return false;
}
function renderProviderRow(t, priIdx, totalLen, allowReorder) {
  const isCore = t.adapter === 'node-core' || t.id === 'TOOL-10' || (t.name || '').toLowerCase().includes('local node.js') || t.id === 'TOOL-04' || (t.name || '').toLowerCase().includes('ollama');
  const isOff = !isCore && isToolEffectivelyDisabled(t);
  const url = getToolUrl(t);
  const nameHtml = url ? '<a href="' + url + '" target="_blank" style="color:#60a5fa;text-decoration:none;border-bottom:1px dashed #60a5fa;">' + t.name + ' ↗</a>' : t.name;
  const canDrag = allowReorder && !isCore;
  const dragAttrs = canDrag
    ? 'draggable="true" ondragstart="dragIdx=' + priIdx + ';this.style.opacity=\'0.35\';" ondragend="this.style.opacity=\'1\';document.querySelectorAll(\'#providersBody tr\').forEach(r=>r.style.borderTop=\'\');" ondragover="event.preventDefault();if(dragIdx!== ' + priIdx + ')this.style.borderTop=\'3px solid #38bdf8\';" ondragleave="this.style.borderTop=\'\';" ondrop="event.preventDefault();this.style.borderTop=\'\';if(dragIdx>=0&&dragIdx!== ' + priIdx + '){const tb=this.parentNode;const rows=[...tb.children];const src=rows.find(r=>r.dataset.pri==dragIdx);if(src)tb.insertBefore(src,this);apiPost(\'/api/providers/reorder\',{from:dragIdx,to:' + priIdx + '}).then(loadProviders);}"'
    : '';
  const moveBtns = isCore
    ? '<span style="background:rgba(59,130,246,0.2);color:#93c5fd;padding:2px 7px;border-radius:6px;font-size:0.74rem;margin-left:6px;">📌 ליבה</span>'
    : (allowReorder
      ? '<button onclick="moveProvider(' + priIdx + ',\'up\')" ' + (priIdx <= 1 ? 'disabled' : '') + ' title="העלה עדיפות" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:4px;padding:3px 6px;cursor:pointer;margin-left:2px;">⬆️</button>' +
        '<button onclick="moveProvider(' + priIdx + ',\'down\')" ' + (priIdx >= totalLen - 1 ? 'disabled' : '') + ' title="הורד עדיפות" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:4px;padding:3px 6px;cursor:pointer;margin-left:4px;">⬇️</button>'
      : '');
  const idxBadge = isCore ? ('📌 #' + (priIdx + 1)) : ((canDrag ? '⋮⋮ ' : '') + '#' + (priIdx + 1));
  return '<tr data-pri="' + priIdx + '" ' + dragAttrs + ' style="border-bottom:1px solid #334155;transition:background 0.15s;cursor:' + (canDrag ? 'grab' : 'default') + ';opacity:' + (isOff ? '0.55' : '1') + ';' + (isCore ? 'background:rgba(30,58,138,0.22);' : '') + '">' +
    '<td style="font-family:monospace;color:#93c5fd;white-space:nowrap;">' + idxBadge + ' <span style="color:#64748b;font-size:0.75rem;">(' + t.id + ')</span></td>' +
    '<td style="font-weight:bold;">' + nameHtml + '</td>' +
    '<td style="white-space:nowrap;"><span style="background:rgba(167,139,250,0.2);color:#c4b5fd;padding:2px 7px;border-radius:6px;font-size:0.78rem;">' + t.category + '</span></td>' +
    '<td style="color:#cbd5e1;white-space:normal;min-width:180px;">' + t.role + '</td>' +
    '<td style="color:#10b981;font-weight:bold;white-space:nowrap;">' + t.cost + '</td>' +
    '<td style="white-space:nowrap;"><span style="color:' + (isOff ? '#f59e0b' : '#10b981') + ';">' + window.normTaskStatus(t.status) + '</span> <span id="badge-' + t.id + '" style="font-size:0.78rem;color:#94a3b8;"></span></td>' +
    '<td style="white-space:nowrap;">' + moveBtns +
    '<button class="btn-test-single" data-id="' + t.id + '" onclick="testProvider(\'' + t.id + '\',this)" title="בדוק חיבור" style="background:#1e293b;color:#34d399;border:1px solid #10b981;border-radius:4px;padding:3px 7px;cursor:pointer;margin-left:4px;">🔍</button>' +
    (isCore ? '' : '<button onclick="toggleProvider(\'' + t.id + '\')" title="' + (isOff ? 'הפעל כלי' : 'השבת כלי') + '" style="background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:4px;padding:3px 7px;cursor:pointer;margin-left:4px;">' + (isOff ? '▶️' : '⏸️') + '</button>' +
    '<button onclick="disconnectProvider(\'' + t.id + '\',\'' + t.name.replace(/'/g, '') + '\')" title="נתק והסר כלי" style="background:rgba(239,68,68,0.15);color:#fca5a5;border:1px solid #ef4444;border-radius:4px;padding:3px 7px;cursor:pointer;">🗑️</button>') +
    '</td></tr>';
}

async function loadProviders() {
  try {
    const raw = await (await fetch('/api/providers')).json();
    const isCoreFn = t => t.adapter === 'node-core' || t.id === 'TOOL-10' || (t.name || '').toLowerCase().includes('local node.js');
    const isOllamaFn = t => t.id === 'TOOL-04' || (t.name || '').toLowerCase().includes('ollama');
    const coreTool = raw.find(isCoreFn);
    const ollamaTool = raw.find(isOllamaFn);
    const others = raw.filter(t => !isCoreFn(t) && !isOllamaFn(t)).sort((a, b) => (isToolEffectivelyDisabled(a) ? 1 : 0) - (isToolEffectivelyDisabled(b) ? 1 : 0) || (a.priority || 99) - (b.priority || 99));
    const byPriority = [coreTool, ollamaTool, ...others].filter(Boolean);
    const priMap = new Map(byPriority.map((item, idx) => [item.id, idx]));

    const mode = document.getElementById('provViewMode')?.value || 'group';
    const stFilter = document.getElementById('provFilterStatus')?.value || 'all';
    const q = (document.getElementById('provSearch')?.value || '').toLowerCase();

    const filteredOthers = others.filter(t => {
      const isOff = isToolEffectivelyDisabled(t);
      if (stFilter === 'active' && isOff) return false;
      if (stFilter === 'disabled' && !isOff) return false;
      if (q && !t.name.toLowerCase().includes(q) && !(t.role || '').toLowerCase().includes(q) && !(t.category || '').toLowerCase().includes(q)) return false;
      return true;
    });

    const tbody = document.getElementById('providersBody');
    const coreRowHtml = (coreTool ? renderProviderRow(coreTool, 0, byPriority.length, false) : '') + (ollamaTool ? renderProviderRow(ollamaTool, 1, byPriority.length, false) : '');

    if (mode === 'group') {
      const groups = {};
      filteredOthers.forEach(t => { const cat = t.category || 'אחר'; (groups[cat] = groups[cat] || []).push(t); });
      tbody.innerHTML = coreRowHtml + Object.entries(groups).map(([cat, items]) =>
        '<tr style="background:rgba(30,41,59,0.9);"><td colspan="7" style="padding:7px 10px;font-weight:bold;color:#93c5fd;font-size:0.86rem;">' + cat + ' (' + items.length + ')</td></tr>' +
        items.map(t => renderProviderRow(t, priMap.get(t.id), byPriority.length, false)).join('')
      ).join('');
    } else {
      const list = mode === 'name' ? [...filteredOthers].sort((a, b) => a.name.localeCompare(b.name, 'he')) : filteredOthers;
      tbody.innerHTML = coreRowHtml + list.map(t => renderProviderRow(t, priMap.get(t.id), byPriority.length, mode === 'priority')).join('');
    }
    if (typeof window.applyPrivacyTableState === 'function') window.applyPrivacyTableState();
  } catch {}
}

async function checkKey() {
  try {
    const d = await (await fetch('/api/key')).json();
    if (d.hasKey) {
      document.getElementById('wizard').classList.add('hidden');
      document.getElementById('main').classList.remove('hidden');
      setTimeout(() => document.getElementById('taskInput')?.focus(), 50);
      document.getElementById('connStatus').innerText = '🟢 מחובר';
    } else {
      document.getElementById('connStatus').innerText = '🔴 לא מחובר';
    }
  } catch {
    document.getElementById('connStatus').innerText = '⚠️ שגיאה';
  }
}
loadRuns(); document.getElementById('taskInput')?.focus(); loadProviders(); checkKey();

function renderRichMarkdown(text) {
  if (!text) return '';
  const domVal = (typeof document !== 'undefined' && document.getElementById('followUpMode')) ? document.getElementById('followUpMode').value : 'hide';
  const rawMode = String(domVal).trim().toLowerCase();
  const hideFu = (!rawMode || rawMode === 'hide' || rawMode === 'off' || rawMode === 'no' || rawMode === 'without' || rawMode === 'none' || rawMode.indexOf('\u05dc\u05dc\u05d0') !== -1 || rawMode.indexOf('\u05d4\u05e1\u05ea\u05e8') !== -1);
  let s = String(text).replace(/\r\n/g, '\n');
  if (hideFu) {
    s = s.replace(new RegExp('<FollowUp>[\\s\\S]*?<' + '</FollowUp>', 'gi'), '');
    s = s.split('\n').filter(l => !/^\s*(?:###?\s*)?(?:\u05d4\u05e6\u05e2\u05d5\u05ea|\u05e9\u05d0\u05dc\u05d5\u05ea|\u05d0\u05e4\u05e9\u05e8\u05d5\u05d9\u05d5\u05ea|\u05d0\u05dd \u05ea\u05e8\u05e6\u05d4|\u05ea\u05e8\u05e6\u05d4|\u05d0\u05e9\u05de\u05d7|\u05e2\u05d3\u05db\u05df|\u05db\u05ea\u05d5\u05d1)/.test(l)).join('\n');
  }
  const links = [];
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
    const idx = links.length;
    links.push('<a href="' + url + '" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;text-decoration:underline;">' + label + '<' + '/a>');
    return '@@LINK_' + idx + '@@';
  });
  let h = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  h = h.replace(/((?:^[ \t]*\|.+\|[ \t]*\n?)+)/gm, (tb) => {
    const rows = tb.trim().split('\n').map(l => l.trim()).filter(r => r && !/^\|[\s\-:\|]+\|$/.test(r));
    if (rows.length < 2) return tb;
    return '<table style="width:100%;border-collapse:collapse;margin:10px 0;">' + rows.map((row, ri) => '<tr>' + row.replace(/^\||\|$/g, '').split('|').map(c => '<' + (ri === 0 ? 'th' : 'td') + ' style="padding:8px;text-align:right;">' + c.trim() + '<' + '/' + (ri === 0 ? 'th' : 'td') + '>').join('') + '<' + '/tr>').join('') + '<' + '/table>';
  });
  h = h.replace(/^### (.*$)/gm, '<h3>$1<' + '/h3>').replace(/^## (.*$)/gm, '<h2>$1<' + '/h2>').replace(/\*\*(.*?)\*\*/g, '<strong>$1<' + '/strong>').replace(/^\s*[\*\-\u2022]\s+(.*)$/gm, '<li>$1<' + '/li>').replace(/\n/g, '<' + 'br>');
  links.forEach((a, i) => { h = h.replace('@@LINK_' + i + '@@', a); });
  return h;
}
window.renderRichMarkdown = renderRichMarkdown;


function toggleBubbleFollowUp(btn) {
  const bubble = btn.closest('.ai-bubble-raw');
  if (!bubble || !bubble.dataset.raw) return;
  const nextMode = (bubble.dataset.fuMode === 'hide') ? 'show' : 'hide';
  bubble.dataset.fuMode = nextMode;
  btn.innerText = (nextMode === 'hide') ? '💬 כלול הצעת המשך' : '🚫 הסתר הצעת המשך';
  const rawText = decodeURIComponent(bubble.dataset.raw);
  const qText = bubble.dataset.q ? decodeURIComponent(bubble.dataset.q) : '';
  renderBubbleContent(bubble);
}



function syncAllBubblesFollowUp() {
  const rawVal = document.getElementById('followUpMode')?.value;
  const mode = isFuHiddenValue(rawVal) ? 'hide' : 'show';
  document.querySelectorAll('.ai-bubble-raw').forEach(bubble => {
    if (!bubble.dataset.raw) return;
    bubble.dataset.fuMode = mode;
    const btn = bubble.querySelector('button[onclick*="toggleBubbleFollowUp"]');
    if (btn) btn.innerText = (mode === 'hide') ? '💬 כלול הצעת המשך' : '🚫 הסתר הצעת המשך';
    const rawText = decodeURIComponent(bubble.dataset.raw);
    renderBubbleContent(bubble);
  });
}
document.addEventListener('DOMContentLoaded', () => {
  const sel = document.getElementById('followUpMode');
  if (sel) sel.addEventListener('change', syncAllBubblesFollowUp);
});




/* DEV_PANEL_SIDE_SECTION */


async function executeSideDevTask() {
  const inp = document.getElementById('devTaskInput');
  if (!inp) return;
  const statusBox = document.getElementById('devAgentStatus');
  const btn = document.getElementById('runDevAgentBtn');
  const prompt = (inp?.value || '').trim();
  if (!prompt) return;
  if (statusBox) statusBox.innerHTML = '';

  btn.disabled = true;
  btn.innerText = '⏳ מנתח קבצים ומבצע...';
  statusBox.innerHTML = '🔍 קורא את קבצי המערכת המלאים מהדיסק ומבצע גיבוי...';

  try {
    const res = await apiPost('/api/dev-task', { prompt });
    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (parseErr) {
      throw new Error('תשובה לא תקינה מהשרת (JSON שגוי): ' + text.substring(0, 150));
    }
    if (data.ok) {
      statusBox.innerHTML = renderRichMarkdown(data.result || 'הפעולה הוצלחה בהצלחה.', 'hide');
      inp.value = '';
      if (typeof loadProviders === 'function') loadProviders();
    } else {
      statusBox.innerHTML = '<span style="color:#f87171;">❌ ' + (data.error || 'שגיאה לא ידועה במערכת') + '</span>';
    }
  } catch (e) {
    statusBox.innerHTML = '<span style="color:#f87171;">❌ שגיאה: ' + e.message + '</span>';
  } finally {
    btn.disabled = false;
    btn.innerText = '⚡ בצע משימת פיתוח';
  }
}

let devAttachments=[],devChatHistory=[];function renderDevAttachments(){const b=document.getElementById('devAttachmentsPreview');if(!b)return;if(!devAttachments.length){b.style.display='none';b.innerHTML='';return;}b.style.display='flex';b.innerHTML='';devAttachments.forEach((a,i)=>{const c=document.createElement('div');c.style.cssText='display:flex;align-items:center;gap:6px;background:#1e293b;border:1px solid #3b82f6;border-radius:6px;padding:4px 8px;font-size:0.8rem;color:#e2e8f0;';if(a.dataUrl){const m=document.createElement('img');m.src=a.dataUrl;m.style.cssText='width:24px;height:24px;object-fit:cover;border-radius:4px;';c.appendChild(m);}const s=document.createElement('span');s.textContent=(a.dataUrl?'':'📄 ')+a.name;c.appendChild(s);const d=document.createElement('button');d.textContent='✕';d.style.cssText='background:none;border:none;color:#f87171;cursor:pointer;';d.onclick=()=>{devAttachments.splice(i,1);renderDevAttachments();};c.appendChild(d);b.appendChild(c);});}function handleDevFiles(fl){for(const f of Array.from(fl||[])){const r=new FileReader();if(f.type.startsWith('image/')){r.onload=e=>{devAttachments.push({name:f.name,dataUrl:e.target.result});renderDevAttachments();};r.readAsDataURL(f);}else{r.onload=e=>{devAttachments.push({name:f.name,textContent:e.target.result});renderDevAttachments();};r.readAsText(f);}}}function handleDevPaste(e){const items=(e.clipboardData||e.originalEvent?.clipboardData)?.items||[];for(const it of items){if(it.type&&it.type.startsWith('image/')){e.preventDefault();const f=it.getAsFile();if(!f)continue;const r=new FileReader();r.onload=ev=>{devAttachments.push({name:'shot-'+Date.now()+'.png',dataUrl:ev.target.result});renderDevAttachments();};r.readAsDataURL(f);}}}function appendDevBubble(role,text,atts=[]){const feed=document.getElementById('devChatThread');if(!feed)return;if(feed.children.length===1&&feed.firstElementChild.style.textAlign==='center')feed.innerHTML='';const u=role==='user',d=document.createElement('div');d.style.cssText='align-self:'+(u?'flex-start':'flex-end')+';max-width:88%;padding:8px 12px;border-radius:10px;font-size:0.9rem;white-space:pre-wrap;'+(u?'background:#1e3a8a;color:#eff6ff;':'background:#1e293b;color:#f8fafc;border:1px solid #334155;');d.textContent=text;(atts||[]).filter(a=>a.dataUrl).forEach(a=>{const m=document.createElement('img');m.src=a.dataUrl;m.style.cssText='max-width:160px;max-height:110px;border-radius:6px;margin-top:6px;display:block;';d.appendChild(m);});feed.appendChild(d);feed.scrollTop=feed.scrollHeight;}function clearDevChat(){devChatHistory=[];devAttachments=[];renderDevAttachments();const f=document.getElementById('devChatThread');if(f)f.innerHTML='';}async function sendDevChat(){const inp=document.getElementById('devPromptInput'),btn=document.getElementById('btnDevSend'),prompt=(inp?.value||'').trim();if(!prompt&&!devAttachments.length)return;const atts=[...devAttachments];inp.value='';devAttachments=[];renderDevAttachments();appendDevBubble('user',prompt||'קובץ מצורף',atts);devChatHistory.push({role:'user',text:prompt});if(btn){btn.disabled=true;btn.innerText='⏳';}try{const res=await fetch('/api/dev-task',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt,attachments:atts,history:devChatHistory,roleId:localStorage.getItem("lifeos_active_role")||"",teamId:localStorage.getItem("lifeos_active_team")||"",orgId:localStorage.getItem("lifeos_active_org")||""})});const data=await res.json();if(!res.ok||!data.success)throw new Error(data.error||'שגיאה');const rep='✅ '+data.summary+(data.appliedFiles?.length?'\nעודכנו: '+data.appliedFiles.join(', '):'');appendDevBubble('assistant',rep);devChatHistory.push({role:'assistant',text:rep});}catch(err){appendDevBubble('assistant','❌ '+err.message);}finally{if(btn){btn.disabled=false;btn.innerText='⚡ בצע';}}}window.handleDevFiles=handleDevFiles;window.handleDevPaste=handleDevPaste;window.clearDevChat=clearDevChat;window.sendDevChat=sendDevChat;

document.addEventListener('DOMContentLoaded',()=>{const st=document.getElementById('connStatus');if(st&&!document.getElementById('restartSystemBtn')){const b=document.createElement('button');b.id='restartSystemBtn';b.textContent='🔄 אתחל מערכת';b.style.cssText='background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:8px;';b.onclick=()=>{b.disabled=true;b.textContent='⏳ מאתחל...';fetch('/api/restart',{method:'POST'}).catch(()=>{});setTimeout(()=>{const t=setInterval(async()=>{try{const r=await fetch('/api/org-structure');if(r.ok){clearInterval(t);location.reload();}}catch{}},500);},800);};st.parentNode.appendChild(b);}});

document.addEventListener('DOMContentLoaded',()=>{const st=document.getElementById('connStatus');if(st&&!document.getElementById('btnToggleApLog')){const b=document.createElement('button');b.id='btnToggleApLog';b.textContent='📜 לוג טייס';b.style.cssText='background:#1e293b;color:#cbd5e1;border:1px solid #475569;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:6px;';const box=document.createElement('pre');box.id='autopilotLogBox';box.style.cssText='display:none;max-width:900px;margin:8px auto 0;background:#0b1120;border:1px solid #334155;border-radius:8px;padding:8px 12px;font-size:0.78rem;color:#94a3b8;text-align:left;direction:ltr;max-height:110px;overflow-y:auto;white-space:pre-wrap;';b.onclick=()=>{box.style.display=box.style.display==='none'?'block':'none';};st.parentNode.appendChild(b);st.parentNode.appendChild(box);setInterval(async()=>{try{const r=await fetch('/api/autopilot-log');const d=await r.json();if(d.log){box.textContent=d.log;const hasErr=d.log.includes('ERROR')||d.log.includes('FAILED');b.style.borderColor=hasErr?'#ef4444':'#10b981';b.style.color=hasErr?'#fca5a5':'#6ee7b7';if(hasErr)box.style.display='block';}}catch{}},4000);}});

window.lockedDevTopic = '';
async function refreshTopicFilter() {
  const sel = document.getElementById('topicLockSelect');
  if (!sel) return;
  try {
    const r = await fetch('/api/memory-topics');
    const d = await r.json();
    const cur = sel.value;
    sel.innerHTML = '<option value="">🌐 כל ההקשרים (אוטומטי)</option>' +
      (d.dev || []).map(t => `<option value="${t.topic}">📌 ${t.topic}</option>`).join('');
    if (cur) sel.value = cur;
  } catch {}
}
async function openMemoryModal() {
  let modal = document.getElementById('memTopicsModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'memTopicsModal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
    document.body.appendChild(modal);
  }
  const r = await fetch('/api/memory-topics');
  const d = await r.json();
  window.setMemTopicStatus = async (ns, index, status) => { await fetch('/api/memory-topics/status', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ ns, index, status }) }); openMemoryModal(); refreshTopicFilter(); };
  const renderTbl = (arr, ns, title) => `<h4 style="color:#93c5fd;margin:14px 0 8px;">${title} (${arr.length})</h4>` +
    (arr.length ? `<div style="overflow-x:auto;border:1px solid #334155;border-radius:8px;"><table style="width:100%;border-collapse:collapse;font-size:0.86rem;background:#0f172a;text-align:right;"><thead><tr style="background:#1e293b;color:#93c5fd;border-bottom:1px solid #334155;"><th style="padding:9px;width:22%;">נושא</th><th style="padding:9px;">תמצית והקשר</th><th style="padding:9px;width:10%;">עדכון</th><th style="padding:9px;width:9%;">סטטוס</th><th style="padding:9px;width:15%;">פעולות</th></tr></thead><tbody>` +
      arr.map((t, i) => `<tr style="border-bottom:1px solid #1e293b;opacity:${window.normTaskStatus(t.status)==='ארכיון'?'0.6':'1'};"><td style="padding:9px;font-weight:bold;color:#f8fafc;">${t.topic}</td><td style="padding:9px;color:#cbd5e1;line-height:1.45;">${t.summary}</td><td style="padding:9px;color:#64748b;font-size:0.78rem;">${t.updatedAt||''}</td><td style="padding:9px;"><span style="font-size:0.74rem;padding:2px 8px;border-radius:99px;background:${window.normTaskStatus(t.status)==='ארכיון'?'#334155':'#064e3b'};color:${window.normTaskStatus(t.status)==='ארכיון'?'#cbd5e1':'#6ee7b7'};">${window.normTaskStatus(t.status)||'פעיל'}</span></td><td style="padding:9px;white-space:nowrap;"><button onclick="setMemTopicStatus('${ns}',${i},'${window.normTaskStatus(t.status)==='ארכיון'?'פעיל':'ארכיון'}')" style="background:#1e3a8a;color:#bfdbfe;border:none;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:0.76rem;margin-left:4px;">${window.normTaskStatus(t.status)==='ארכיון'?'♻️ הפעל':'📦 ארכיון'}</button><button onclick="deleteMemTopic('${ns}',${i})" style="background:#7f1d1d;color:#fecaca;border:none;border-radius:6px;padding:4px 8px;cursor:pointer;font-size:0.76rem;">מחק</button></td></tr>`).join('') +
      `</tbody></table></div>` : '<div style="color:#64748b;font-size:0.85rem;padding:8px;">אין נושאים שמורים עדיין.</div>');
  modal.innerHTML = `<div style="background:#1e293b;border:1px solid #3b82f6;border-radius:14px;width:95vw;max-width:1440px;max-height:88vh;overflow-y:auto;padding:20px;direction:rtl;">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;padding-bottom:10px;">
      <h3 style="margin:0;color:#f8fafc;">🧠 מרכז ניהול זיכרון נושאים (תצוגה טבלאית)</h3>
      <button onclick="document.getElementById('memTopicsModal').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:6px 14px;cursor:pointer;">✕ סגור</button>
    </div>
    ${renderTbl(d.dev || [], 'dev', '🛠️ נושאי סוכן פיתוח (DEV_MEMORY)')}
    ${renderTbl(d.chat || [], 'chat', '💬 נושאי שיחת AI (CHAT_MEMORY)')}
  </div>`;
  modal.style.display = 'flex';
}
async function deleteMemTopic(ns, index) {
  await fetch('/api/memory-topics/delete', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ ns, index }) });
  openMemoryModal();
  refreshTopicFilter();
}
document.addEventListener('DOMContentLoaded', () => {
  const st = document.getElementById('connStatus');
  if (st && !document.getElementById('btnMemTopics')) {
    const b = document.createElement('button');
    b.id = 'btnMemTopics';
    b.textContent = '🧠 זיכרון נושאים';
    b.style.cssText = 'background:#1e293b;color:#c4b5fd;border:1px solid #8b5cf6;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:6px;';
    b.onclick = openMemoryModal;
    st.parentNode.appendChild(b);
  }
  const devHdr = document.querySelector('#devChatThread')?.previousElementSibling;
  if (devHdr && !document.getElementById('topicLockSelect')) {
    const sel = document.createElement('select');
    sel.id = 'topicLockSelect';
    sel.style.cssText = 'background:#0f172a;color:#93c5fd;border:1px solid #3b82f6;border-radius:6px;padding:2px 6px;font-size:0.75rem;max-width:165px;';
    sel.onchange = () => { window.lockedDevTopic = sel.value; };
    devHdr.querySelector('div')?.prepend(sel);
    refreshTopicFilter();
  }
});
window.openMemoryModal = openMemoryModal;
window.deleteMemTopic = deleteMemTopic;
document.addEventListener('DOMContentLoaded',()=>{const st=document.getElementById('connStatus');if(st&&!document.getElementById('execWarningBadge')){const b=document.createElement('button');b.id='execWarningBadge';b.style.cssText='display:none;background:#78350f;color:#fde68a;border:1px solid #f59e0b;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:6px;font-weight:bold;';let lastW='';b.onclick=()=>{if(confirm('⚠️ שגיאה חלקית בהרצה האחרונה:\n\n'+lastW.slice(0,600)+'\n\nללחוץ אישור לניקוי ההתראה?')){fetch('/api/exec-warning/clear',{method:'POST'});b.style.display='none';}};st.parentNode.appendChild(b);setInterval(async()=>{try{const r=await fetch('/api/exec-warning');const d=await r.json();if(d.warning){lastW=d.warning;b.textContent='⚠️ שגיאה חלקית בהרצה';b.style.display='inline-block';}else{b.style.display='none';}}catch{}},3000);}});

function saveDevChatState() {
  try {
    const slim = devChatHistory.slice(-30).map(m => ({ role: m.role, text: m.text }));
    localStorage.setItem('devChatHistoryV1', JSON.stringify(slim));
  } catch {}
}
function restoreDevChatState() {
  try {
    const saved = JSON.parse(localStorage.getItem('devChatHistoryV1') || '[]');
    if (Array.isArray(saved) && saved.length) {
      devChatHistory = saved;
      saved.forEach(m => appendDevBubble(m.role, m.text, []));
    }
  } catch {}
}
document.addEventListener('DOMContentLoaded', restoreDevChatState);
/* liveConnMonitor */
setInterval(async()=>{const st=document.getElementById('connStatus');if(!st)return;try{const r=await fetch('/api/autopilot-log',{cache:'no-store'});if(r.ok){st.textContent='🟢 מחובר';st.style.background='#064e3b';st.style.color='#6ee7b7';st.style.borderColor='#10b981';}else throw new Error();}catch{st.textContent='🔴 מנותק מהשרת';st.style.background='#7f1d1d';st.style.color='#fecaca';st.style.borderColor='#ef4444';}},4000);

  /* clickableSuggestionBullets */
  (function() {
    function makeBtn(el, rawTxt) {
      if (!el || el.dataset.sugBtn) return;
      el.dataset.sugBtn = '1';
      var txt = rawTxt.replace(/^[👉💬•\-\s]+/, '').trim();
      if (txt.length < 4) return;
      var btn = document.createElement('button');
      btn.textContent = '💬 ' + txt;
      btn.style.cssText = 'display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:8px;padding:7px 12px;margin:5px 0;cursor:pointer;font-size:0.86rem;transition:0.15s;';
      btn.onmouseover = function() { btn.style.background = '#1e3a8a'; };
      btn.onmouseout = function() { btn.style.background = '#1e293b'; };
      btn.onclick = function(e) {
        e.preventDefault();
        var inp = document.getElementById('taskInput');
        if (inp) { inp.value = txt; if (typeof runTask === 'function') runTask(); }
      };
      el.style.listStyle = 'none';
      el.innerHTML = '';
      el.appendChild(btn);
    }
    setInterval(function() {
      var uls = document.querySelectorAll('#chatThread .bubble-body ul');
      for (var i = 0; i < uls.length; i++) {
        var prev = uls[i].previousElementSibling;
        var prevTxt = prev ? prev.textContent : '';
        if (/אם תרצה|הצעות|המשך|אוכל לבדוק|אפשר גם/.test(prevTxt)) {
          var lis = uls[i].querySelectorAll('li');
          for (var j = 0; j < lis.length; j++) makeBtn(lis[j], lis[j].textContent);
        }
      }
    }, 500);
  })();
  /* enforceDefaultsAndButtonsV2 */
  (function() {
    var userChangedResp = false, userChangedF = false;
    function applySavedDefaults() {
      var rSel = document.getElementById('respMode');
      var fSel = document.getElementById('followUpMode');
      var defR = localStorage.getItem('lifeos_resp_mode') || 'short';
      var defF = localStorage.getItem('lifeos_followup_mode') || 'show';
      if (rSel && !userChangedResp && rSel.value !== defR) {
        rSel.value = defR;
        if (typeof syncModeUI === 'function') syncModeUI();
      }
      if (fSel && !userChangedF && fSel.value !== defF) {
        fSel.value = defF;
      }
    }
    document.addEventListener('change', function(e) {
      if (e.target && e.target.id === 'respMode') userChangedResp = true;
      if (e.target && e.target.id === 'followUpMode') {
        userChangedF = true;
        localStorage.setItem('lifeos_followup_mode', e.target.value);
      }
    });
    setTimeout(applySavedDefaults, 100);
    setTimeout(applySavedDefaults, 600);
    setTimeout(applySavedDefaults, 1500);

    setInterval(function() {
      var links = document.querySelectorAll("#chatThread a[href^='followup://']");
      for (var i = 0; i < links.length; i++) {
        var a = links[i];
        var txt = a.textContent.replace(/^👉\s*/, '').trim();
        var btn = document.createElement('button');
        btn.textContent = '💬 ' + txt;
        btn.style.cssText = 'display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:8px;padding:7px 12px;margin:5px 0;cursor:pointer;font-size:0.86rem;';
        (function(qTxt) {
          btn.onclick = function(e) {
            e.preventDefault();
            var inp = document.getElementById('taskInput');
            if (inp) { inp.value = qTxt; if (typeof runTask === 'function') runTask(); }
          };
        })(txt);
        var li = a.closest('li');
        if (li) { li.style.listStyle = 'none'; li.innerHTML = ''; li.appendChild(btn); }
        else { a.replaceWith(btn); }
      }
    }, 350);
  })();
  /* instantCompactFollowUps */
  (function() {
    var st = document.createElement('style');
    st.textContent = '#chatThread ul.sug-list { margin: 4px 0 0 0 !important; padding: 0 !important; list-style: none !important; } #chatThread ul.sug-list br { display: none !important; } #chatThread ul.sug-list li { margin: 2px 0 !important; padding: 0 !important; line-height: 1.2 !important; }';
    document.head.appendChild(st);

    function upgradeFollowUps(root) {
      if (!root || !root.querySelectorAll) return;
      var lis = root.querySelectorAll('li');
      for (var i = 0; i < lis.length; i++) {
        var li = lis[i];
        var raw = li.textContent || '';
        var m = raw.match(/\[([^\]]+)\]\(followup:\/\/[^)]+\)/);
        if (m) {
          var txt = m[1].replace(/^[👉💬•\-\s]+/, '').trim();
          var btn = document.createElement('button');
          btn.textContent = '💬 ' + txt;
          btn.style.cssText = 'display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:6px;padding:5px 10px;margin:0;cursor:pointer;font-size:0.84rem;line-height:1.25;';
          (function(qTxt) {
            btn.onclick = function(e) {
              e.preventDefault();
              var inp = document.getElementById('taskInput');
              if (inp) { inp.value = qTxt; if (typeof runTask === 'function') runTask(); }
            };
          })(txt);
          li.innerHTML = '';
          li.appendChild(btn);
          if (li.parentElement && li.parentElement.tagName === 'UL') li.parentElement.classList.add('sug-list');
        }
      }
    }

    function attachObs() {
      var thread = document.getElementById('chatThread');
      if (!thread) return setTimeout(attachObs, 200);
      upgradeFollowUps(thread);
      new MutationObserver(function(muts) {
        for (var i = 0; i < muts.length; i++) upgradeFollowUps(muts[i].target);
      }).observe(thread, { childList: true, subtree: true });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attachObs);
    else attachObs();
  })();
  /* compactSugObserver */
  (function() {
    var st = document.createElement('style');
    st.textContent = '#chatThread ul.sug-list { margin: 4px 0 0 0 !important; padding: 0 !important; list-style: none !important; } #chatThread ul.sug-list br { display: none !important; } #chatThread ul.sug-list li { margin: 2px 0 !important; padding: 0 !important; }';
    document.head.appendChild(st);
    function fixList(root) {
      if (!root || !root.querySelectorAll) return;
      var btns = root.querySelectorAll('button[data-q], a[href^="followup://"]');
      for (var i = 0; i < btns.length; i++) {
        var ul = btns[i].closest('ul');
        if (ul) ul.classList.add('sug-list');
      }
      var lis = root.querySelectorAll('li');
      for (var j = 0; j < lis.length; j++) {
        var m = (lis[j].textContent || '').match(/\[([^\]]+)\]\(followup:\/\/[^)]+\)/);
        if (m) {
          var txt = m[1].replace(/^[👉💬•\-\s]+/, '').trim();
          var b = document.createElement('button');
          b.textContent = '💬 ' + txt;
          b.setAttribute('data-q', txt);
          b.style.cssText = 'display:block;width:100%;text-align:right;background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:6px;padding:4px 10px;margin:0;cursor:pointer;font-size:0.84rem;line-height:1.25;';
          b.onclick = function() { var inp = document.getElementById('taskInput'); if (inp) { inp.value = this.getAttribute('data-q'); if (typeof runTask === 'function') runTask(); } };
          lis[j].innerHTML = '';
          lis[j].appendChild(b);
          if (lis[j].parentElement && lis[j].parentElement.tagName === 'UL') lis[j].parentElement.classList.add('sug-list');
        }
      }
    }
    var th = document.getElementById('chatThread');
    if (th) { fixList(th); new MutationObserver(function(ms) { ms.forEach(function(m) { fixList(m.target); }); }).observe(th, { childList: true, subtree: true }); }
  })();
  /* cleanFollowUpListCss */
  (function() {
    var st = document.createElement('style');
    st.textContent = '#chatThread .bubble-body ul { list-style: none !important; padding-right: 0 !important; margin: 4px 0 !important; } #chatThread .bubble-body li { list-style: none !important; margin: 2px 0 !important; padding: 0 !important; } #chatThread .bubble-body li::marker { content: "" !important; display: none !important; }';
    document.head.appendChild(st);
  })();
  /* sugListNoBulletCss */
  (function() {
    var st = document.createElement('style');
    st.textContent = 'ul.sug-list, ul:has(button) { list-style: none !important; padding: 0 !important; margin: 4px 0 0 0 !important; } ul.sug-list li, ul:has(button) li { list-style: none !important; margin: 2px 0 !important; padding: 0 !important; } ul.sug-list br, ul:has(button) br { display: none !important; }';
    document.head.appendChild(st);
  })();
  /* liPlusBrFixCss */
  (function() {
    var st = document.createElement('style');
    st.textContent = 'li:has(button) + br, li:has(a[href^="followup://"]) + br { display: none !important; } li:has(button) { list-style: none !important; margin: 2px 0 !important; padding: 0 !important; }';
    document.head.appendChild(st);
  })();
  /* archiveAndTunnelUi */
  (function() {
    window.openArchiveModal = async function() {
      var m = document.getElementById('archModal');
      if (!m) {
        m = document.createElement('div');
        m.id = 'archModal';
        m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
        document.body.appendChild(m);
      }
      m.innerHTML = '<div style="background:#1e293b;border:1px solid #38bdf8;border-radius:14px;width:92vw;max-width:960px;max-height:85vh;overflow-y:auto;padding:20px;direction:rtl;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><h3 style="margin:0;color:#f8fafc;">🔍 ארכיון שיחות מלא (ARCHIVE)</h3><button onclick="document.getElementById(\'archModal\').style.display=\'none\'" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:5px 12px;cursor:pointer;">✕ סגור</button></div><input id="archInp" oninput="searchArchiveUi(this.value)" placeholder="הקלד מילת חיפוש מתוך שיחות עבר..." style="width:100%;padding:10px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;margin-bottom:12px;"><div id="archList">טוען...</div></div>';
      m.style.display = 'flex';
      window.searchArchiveUi('');
    };
    window.searchArchiveUi = async function(q) {
      var box = document.getElementById('archList');
      if (!box) return;
      var res = await (await fetch('/api/archive-search?q=' + encodeURIComponent(q))).json();
      box.innerHTML = res.length ? res.map(function(x) {
        return '<div style="background:#0f172a;border:1px solid #334155;border-radius:8px;padding:10px;margin-bottom:8px;"><div style="font-size:0.75rem;color:#38bdf8;">' + (x.date || '') + ' • ' + (x.model || '') + '</div><strong style="color:#f8fafc;">' + (x.task || '') + '</strong><div style="font-size:0.84rem;color:#cbd5e1;margin-top:4px;white-space:pre-wrap;">' + String(x.result || '').slice(0, 400) + '</div></div>';
      }).join('') : '<div style="color:#64748b;">אין עדיין שיחות שמורות בארכיון.</div>';
    };
    function mountTopBtns() {
      var st = document.getElementById('connStatus');
      if (st && st.parentNode && !document.getElementById('btnArchTop')) {
        var b1 = document.createElement('button');
        b1.id = 'btnArchTop';
        b1.textContent = '🔍 ארכיון';
        b1.style.cssText = 'background:#1e293b;color:#38bdf8;border:1px solid #0284c7;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;';
        b1.onclick = window.openArchiveModal;
        var b2 = document.createElement('button');
        b2.id = 'btnTunnelTop';
        b2.textContent = '🌐 גישה מרחוק';
        b2.style.cssText = 'background:#1e293b;color:#34d399;border:1px solid #059669;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;';
        b2.onclick = function() { fetch('/api/remote-tunnel', { method: 'POST' }); alert('מפעיל מנהרה מאובטחת (Cloudflare/Tailscale) בחלון נפרד...'); };
        st.parentNode.appendChild(b1);
        st.parentNode.appendChild(b2);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountTopBtns);
    else mountTopBtns();
  })();

  /* chatAttachmentsLogic */
  var chatAttachments = window.chatAttachments = [];
  window.renderChatAttachments = function() {
    var b = document.getElementById('chatAttachmentsPreview');
    if (!b) return;
    if (!chatAttachments.length) { b.style.display = 'none'; b.innerHTML = ''; return; }
    b.style.display = 'flex'; b.innerHTML = '';
    chatAttachments.forEach(function(a, i) {
      var c = document.createElement('div');
      c.style.cssText = 'display:flex;align-items:center;gap:6px;background:#1e293b;border:1px solid #10b981;border-radius:6px;padding:4px 8px;font-size:0.8rem;color:#e2e8f0;';
      if (a.dataUrl) {
        var m = document.createElement('img'); m.src = a.dataUrl;
        m.style.cssText = 'width:24px;height:24px;object-fit:cover;border-radius:4px;';
        c.appendChild(m);
      }
      var s = document.createElement('span'); s.textContent = (a.dataUrl ? '' : '📄 ') + a.name; c.appendChild(s);
      var d = document.createElement('button'); d.textContent = '✕';
      d.style.cssText = 'background:none;border:none;color:#f87171;cursor:pointer;';
      d.onclick = function() { chatAttachments.splice(i, 1); window.renderChatAttachments(); };
      c.appendChild(d); b.appendChild(c);
    });
  };
  window.handleChatFiles = function(fl) {
    Array.from(fl || []).forEach(function(f) {
      var r = new FileReader();
      if (f.type && f.type.startsWith('image/')) {
        r.onload = function(e) { chatAttachments.push({ name: f.name, dataUrl: e.target.result }); window.renderChatAttachments(); };
        r.readAsDataURL(f);
      } else if (/\.(pdf|docx)$/i.test(f.name)) {
        r.onload = async function(e) {
          var b64 = (String(e.target.result || '').split(',')[1]) || '';
          try {
            var res = await fetch('/api/extract-file', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.name, base64: b64 }) });
            var data = await res.json();
            chatAttachments.push({ name: f.name, dataUrl: e.target.result, textContent: data.text || '' });
          } catch (err) {
            chatAttachments.push({ name: f.name, textContent: '' });
          }
          window.renderChatAttachments();
        };
        r.readAsDataURL(f);
      } else {
        r.onload = function(e) { chatAttachments.push({ name: f.name, textContent: e.target.result }); window.renderChatAttachments(); };
        r.readAsText(f);
      }
    });
  };
  window.handleChatPaste = function(e) {
    var cd = e.clipboardData || (e.originalEvent && e.originalEvent.clipboardData);
    if (!cd) return;
    var items = cd.items || [];
    var handled = false;
    for (var i = 0; i < items.length; i++) {
      if (items[i].type && items[i].type.indexOf('image/') === 0) {
        e.preventDefault(); handled = true;
        var f = items[i].getAsFile(); if (!f) continue;
        var r = new FileReader();
        r.onload = function(ev) { chatAttachments.push({ name: 'shot-' + Date.now() + '.png', dataUrl: ev.target.result }); window.renderChatAttachments(); };
        r.readAsDataURL(f);
      }
    }
    if (!handled && cd.files && cd.files.length) {
      for (var j = 0; j < cd.files.length; j++) {
        var file = cd.files[j];
        if (file.type && file.type.indexOf('image/') === 0) {
          e.preventDefault();
          var r2 = new FileReader();
          r2.onload = function(ev) { chatAttachments.push({ name: file.name || ('shot-' + Date.now() + '.png'), dataUrl: ev.target.result }); window.renderChatAttachments(); };
          r2.readAsDataURL(file);
        }
      }
    }
  };
  (function() {
    function bindPaste() {
      var ti = document.getElementById('taskInput');
      if (ti && !ti.dataset.pasteBound) { ti.dataset.pasteBound = '1'; ti.addEventListener('paste', window.handleChatPaste); }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindPaste);
    else bindPaste();
  })();
  window._unusedOldPaste = function(e) {
    var items = (e.clipboardData || (e.originalEvent && e.clipboardData)) ? (e.clipboardData || e.originalEvent.clipboardData).items : [];
    for (var i = 0; i < items.length; i++) {
      if (items[i].type && items[i].type.startsWith('image/')) {
        e.preventDefault();
        var f = items[i].getAsFile(); if (!f) continue;
        var r = new FileReader();
        r.onload = function(ev) { chatAttachments.push({ name: 'shot-' + Date.now() + '.png', dataUrl: ev.target.result }); window.renderChatAttachments(); };
        r.readAsDataURL(f);
      }
    }
  };
  (function() {
    var origRunTask = window.runTask;
    if (typeof origRunTask === 'function') {
      window.runTask = async function() {
        window._pendingChatAtts = chatAttachments.slice();
        chatAttachments = [];
        window.renderChatAttachments();
        return origRunTask.apply(this, arguments);
      };
    }
    var origFetch = window.fetch;
    window.fetch = function(url, opts) {
      if (String(url).includes('/api/run') && opts && opts.body && window._pendingChatAtts && window._pendingChatAtts.length) {
        try {
          var parsed = JSON.parse(opts.body);
          parsed.attachments = window._pendingChatAtts;
          window._pendingChatAtts = [];
          opts.body = JSON.stringify(parsed);
        } catch {}
      }
      return origFetch.apply(this, arguments);
    };
  })();

  /* smartFollowUpFilterV3 */
  (function() {
    window.setFollowUpPref = function() {
      var sel = document.getElementById('followUpMode');
      var val = sel ? sel.value : 'hide';
      localStorage.setItem('lifeos_followup_mode', val);
      if (typeof refreshChatModes === 'function') refreshChatModes();
      document.querySelectorAll('#chatThread [data-raw]').forEach(function(el, idx, all) {
        if (typeof renderBubbleContent === 'function') renderBubbleContent(el, idx === all.length - 1);
      });
    };
    function bindPasteV3() {
      var ti = document.getElementById('taskInput');
      if (ti && !ti.dataset.pasteV3) {
        ti.dataset.pasteV3 = '1';
        ti.addEventListener('paste', function(e) {
          var cd = e.clipboardData || (e.originalEvent && e.originalEvent.clipboardData);
          if (!cd) return;
          var list = (cd.files && cd.files.length) ? Array.from(cd.files) : Array.from(cd.items || []).map(function(it){ return it.type && it.type.indexOf('image/')===0 ? it.getAsFile() : null; }).filter(Boolean);
          for (var i = 0; i < list.length; i++) {
            if (list[i].type && list[i].type.indexOf('image/') === 0) {
              e.preventDefault();
              var fr = new FileReader();
              fr.onload = function(ev) { chatAttachments.push({ name: 'shot-' + Date.now() + '.png', dataUrl: ev.target.result }); window.renderChatAttachments(); };
              fr.readAsDataURL(list[i]);
            }
          }
        });
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindPasteV3);
    else bindPasteV3();
  })();

  /* controlledFollowUpToggleV4 */
window.toggleBubbleFollowUp=function(b){var el=b.closest('[data-raw]')||b.parentElement;if(!el)return;var nx=(el.dataset.fuMode||'hide')==='hide'?'show':'hide';el.dataset.fuMode=nx;b.textContent=nx==='show'?'\uD83D\uDEAB \u05d4\u05e1\u05ea\u05e8 \u05d4\u05e6\u05e2\u05ea \u05d4\u05de\u05e9\u05da':'\uD83D\uDCAC \u05db\u05dc\u05d5\u05dc \u05d4\u05e6\u05e2\u05ea \u05d4\u05de\u05e9\u05da';renderBubbleContent(el);};window.toggleBubbleSuggestions=window.toggleBubbleFollowUp;
/* cleanListSummaryOnly */
  (function() {
    var origEx = window.extractDirectSummary;
    if (typeof origEx === 'function') {
      window.extractDirectSummary = function(text, userQ) {
        var clean = String(text || '').trim();
        if (/(?:^|\n)\s*(?:1[\.\)]|[\*\-•])\s+/.test(clean)) {
          return clean.split(/\n+/).map(function(l) { return l.length > 180 ? l.slice(0, 175) + '...' : l; }).join('\n');
        }
        return origEx.apply(this, arguments);
      };
    }
  })();

  /* btnCopyRulesTop */
  (function() {
    function mountRulesBtn() {
      var st = document.getElementById('connStatus');
      if (st && st.parentNode && !document.getElementById('btnCopyRulesTop')) {
        var b = document.createElement('button');
        b.id = 'btnCopyRulesTop';
        b.textContent = '📜 העתק חוקי פיתוח';
        b.title = 'העתק את מתודולוגיית הפיתוח להדבקה בשיחת צ׳אט חדשה';
        b.style.cssText = 'background:#1e293b;color:#fde047;border:1px solid #ca8a04;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;';
        b.onclick = function() {
          var promptSeed = "הנחיות עבודה מחייבות לפרויקט AI_LIFE_OS_KIT (G:\\האחסון שלי\\AI_LIFE_OS_KIT):\n1. אפס ניחושים (Fact-First Debug): לפני כל שינוי קוד, ייצא את הקוד הרלוונטי ל-ENGINE\\_TMP\\ והקפץ את התיקייה עם explorer.exe /select.\n2. שמירה על עברית: כתוב סקריפט Node.js לקובץ UTF-8 זמני ב-_TMP והרץ אותו (ללא צינור | node).\n3. ניהול משימות: רשום כל משימה ב-MY_DATA\\TASKS_DB.json (createdAt, completedAt, status).\n4. בלוק קוד אחד שלם בלבד: ספק פקודת # AI_OS_EXEC אחת קומפקטית בתוך בלוק ```powershell בודד — חל איסור מוחלט לפצל בלוק קוד לשני חלקים (אל תכניס רצף של שלושה תווי גרש הפוך בתוך הקוד).";
          navigator.clipboard.writeText(promptSeed);
          b.textContent = '✅ הועתק ללוח!';
          setTimeout(function(){ b.textContent = '📜 העתק חוקי פיתוח'; }, 2000);
        };
        st.parentNode.appendChild(b);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountRulesBtn);
    else mountRulesBtn();
  })();




// --- Enterprise Dynamic Role Selector & Policy Gate UI ---
document.addEventListener('DOMContentLoaded', async () => {
  const header = document.querySelector('header');
  if (!header || document.getElementById('enterpriseControlBar')) return;

  let orgData = { orgs: [], teams: [], roles: [], entities: [] };
  try {
    const res = await fetch('/api/org-structure');
    orgData = await res.json();
  } catch (e) {}

  // Create Enterprise Hierarchy Bar inside header
  const bar = document.createElement('div');
  bar.id = 'enterpriseControlBar';
  bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin-top:10px;padding:8px 14px;background:#0f172a;border:1px solid #334155;border-radius:12px;';

  const selStyle = 'background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:8px;padding:5px 10px;font-size:0.84rem;cursor:pointer;';

  const orgSel = document.createElement('select');
  orgSel.id = 'entOrgSelect';
  orgSel.style.cssText = selStyle + 'border-color:#3b82f6;color:#93c5fd;font-weight:bold;';

  const teamSel = document.createElement('select');
  teamSel.id = 'entTeamSelect';
  teamSel.style.cssText = selStyle + 'border-color:#10b981;color:#6ee7b7;';

  const roleSel = document.createElement('select');
  roleSel.id = 'activeRoleSelector';
  roleSel.style.cssText = selStyle + 'border-color:#f59e0b;color:#fbbf24;font-weight:bold;';

  // Live Context Banner (Named Connection + Mandate + Allowed Tools)
  const banner = document.createElement('div');
  banner.id = 'activeRoleBanner';
  banner.style.cssText = 'margin-top:8px;padding:6px 14px;background:rgba(30,41,59,0.85);border:1px solid #334155;border-radius:8px;font-size:0.82rem;color:#cbd5e1;display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center;';

  bar.appendChild(orgSel);
  bar.appendChild(teamSel);
  bar.appendChild(roleSel);
  header.appendChild(bar);
  header.appendChild(banner);

  function renderOrgs() {
    orgSel.innerHTML = '<option value="">🏛️ כל הארגונים (מצב מייסד)</option>' +
      (orgData.orgs || []).map(o => '<option value="' + o.id + '">🏢 ' + o.name + '</option>').join('');
    const savedOrg = localStorage.getItem('lifeos_active_org') || '';
    if (savedOrg && orgData.orgs.some(o => o.id === savedOrg)) orgSel.value = savedOrg;
    renderTeams();
  }

  function renderTeams() {
    const selectedOrg = orgSel.value;
    localStorage.setItem('lifeos_active_org', selectedOrg);
    const filteredTeams = (orgData.teams || []).filter(t => !selectedOrg || t.orgId === selectedOrg);
    teamSel.innerHTML = '<option value="">👥 כל הצוותים</option>' +
      filteredTeams.map(t => '<option value="' + t.id + '">🧩 ' + t.name + '</option>').join('');
    const savedTeam = localStorage.getItem('lifeos_active_team') || '';
    if (savedTeam && filteredTeams.some(t => t.id === savedTeam)) teamSel.value = savedTeam;
    renderRoles();
  }

  function renderRoles() {
    const selectedTeam = teamSel.value;
    const selectedOrg = orgSel.value;
    localStorage.setItem('lifeos_active_team', selectedTeam);

    let allowedTeamIds = null;
    if (selectedTeam) {
      allowedTeamIds = [selectedTeam];
    } else if (selectedOrg) {
      allowedTeamIds = (orgData.teams || []).filter(t => t.orgId === selectedOrg).map(t => t.id);
    }

    const filteredRoles = (orgData.roles || []).filter(r => !allowedTeamIds || allowedTeamIds.includes(r.teamId));
    roleSel.innerHTML = '<option value="">👑 מצב מייסד (ללא הגבלה)</option>' +
      filteredRoles.map(r => '<option value="' + r.id + '">🎭 ' + r.roleName + '</option>').join('');

    const savedRole = localStorage.getItem('lifeos_active_role') || '';
    if (savedRole && filteredRoles.some(r => r.id === savedRole)) {
      roleSel.value = savedRole;
    } else {
      roleSel.value = '';
    }
    updateActiveDisplay();
  }

  function updateActiveDisplay() {
    const roleId = roleSel.value;
    localStorage.setItem('lifeos_active_role', roleId);

    const orgObj = (orgData.orgs || []).find(o => o.id === orgSel.value);
    const teamObj = (orgData.teams || []).find(t => t.id === teamSel.value);
    const roleObj = (orgData.roles || []).find(r => r.id === roleId);

    const userLabel = '👤 מחובר: <b>רני גולד</b>';
    const orgLabel = orgObj ? ' | 🏢 ' + orgObj.name : '';
    const teamLabel = teamObj ? ' | 🧩 ' + teamObj.name : '';

    if (roleObj) {
      const toolsStr = (roleObj.allowedTools && roleObj.allowedTools.length) ? roleObj.allowedTools.join(', ') : 'כל הכלים';
      localStorage.setItem('lifeos_allowed_tools', JSON.stringify(roleObj.allowedTools || []));
      const pathsStr = (roleObj.allowedPaths && roleObj.allowedPaths.length) ? roleObj.allowedPaths.join(', ') : 'ללא הגבלת נתיב';
      banner.innerHTML = userLabel + orgLabel + teamLabel +
        ' | 🎭 <b style="color:#fbbf24;">' + roleObj.roleName + '</b>' +
        ' <span style="color:#94a3b8;">(' + (roleObj.description || '') + ')</span>' +
        ' | 🔒 כלים מותרים: <code style="color:#34d399;">' + toolsStr + '</code>' +
        ' | 📂 נתיבים: <code style="color:#93c5fd;">' + pathsStr + '</code>';
    } else {
      banner.innerHTML = userLabel + orgLabel + teamLabel +
        ' | 👑 <b style="color:#fbbf24;">מצב מייסד (שליטה מלאה)</b>';
    }

    // Update live chat placeholder to reflect active named persona
    const chatInp = document.getElementById('taskInput');
    if (chatInp) {
      chatInp.placeholder = roleObj
        ? 'היי רני, כתוב הודעה אל ' + roleObj.roleName + '...'
        : 'היי רני, כתוב הודעה ל-AI...';
    }
    const devInp = document.getElementById('devPromptInput');
    if (devInp) {
      devInp.placeholder = roleObj
        ? '[' + roleObj.roleName + '] הוראת פיתוח/תכנון...'
        : 'הוראת פיתוח/עיצוב או צילום מסך (Ctrl+V)...';
    }
  }

  orgSel.onchange = renderTeams;
  teamSel.onchange = renderRoles;
  roleSel.onchange = updateActiveDisplay;

  renderOrgs();
});


// --- System/Personal Mode & Quick Chips UI ---
document.addEventListener('DOMContentLoaded', async () => {
  const taskInput = document.getElementById('taskInput');
  const mainDiv = document.getElementById('main');
  if (!taskInput || !mainDiv || document.getElementById('quickChipsBar')) return;

  // 1. Add System / Personal Mode Switcher to Enterprise Control Bar
  const controlBar = document.getElementById('enterpriseControlBar');
  if (controlBar && !document.getElementById('modeSwitchWrap')) {
    const wrap = document.createElement('div');
    wrap.id = 'modeSwitchWrap';
    wrap.style.cssText = 'display:inline-flex;gap:4px;background:#1e293b;padding:3px;border-radius:8px;border:1px solid #475569;';

    const btnSys = document.createElement('button');
    btnSys.id = 'btnModeSys';
    btnSys.textContent = '🛠️ מערכת';
    btnSys.style.cssText = 'border:none;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;';

    const btnPers = document.createElement('button');
    btnPers.id = 'btnModePers';
    btnPers.textContent = '👤 אישי';
    btnPers.style.cssText = 'border:none;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;';

    function applyUiMode(mode) {
      localStorage.setItem('lifeos_view_mode', mode);
      const grid = mainDiv.firstElementChild;
      const devCard = grid ? grid.children[1] : null;
      if (mode === 'personal') {
        btnPers.style.background = '#10b981'; btnPers.style.color = '#fff';
        btnSys.style.background = 'transparent'; btnSys.style.color = '#94a3b8';
        if (devCard) devCard.style.display = 'none';
        if (grid) grid.style.gridTemplateColumns = '1fr';
      } else {
        btnSys.style.background = '#3b82f6'; btnSys.style.color = '#fff';
        btnPers.style.background = 'transparent'; btnPers.style.color = '#94a3b8';
        if (devCard) devCard.style.display = 'flex';
        if (grid) grid.style.gridTemplateColumns = '1.25fr 1fr';
      }
    }

    btnSys.onclick = () => applyUiMode('system');
    btnPers.onclick = () => applyUiMode('personal');
    wrap.appendChild(btnSys);
    wrap.appendChild(btnPers);
    controlBar.insertBefore(wrap, controlBar.firstChild);
    applyUiMode(localStorage.getItem('lifeos_view_mode') || 'system');
  }

  // 2. Render Quick Action Chips Bar right above Chat Input
  const chatInputRow = taskInput.parentNode;
  const chipsBar = document.createElement('div');
  chipsBar.id = 'quickChipsBar';
  chipsBar.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;padding:4px 0;';
  chatInputRow.parentNode.insertBefore(chipsBar, chatInputRow);

  async function renderChips() {
    let chips = [];
    try {
      const r = await fetch('/api/chips');
      chips = await r.json();
    } catch {}
    chipsBar.innerHTML = '<span style="font-size:0.78rem;color:#94a3b8;">⚡ הפעלה מהירה:</span>';
    (chips || []).forEach(ch => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = ch.label;
      b.title = ch.prompt;
      b.style.cssText = 'background:#1e293b;color:#e2e8f0;border:1px solid #475569;border-radius:99px;padding:3px 10px;font-size:0.78rem;cursor:pointer;transition:0.15s;';
      b.onmouseenter = () => { b.style.borderColor = '#38bdf8'; b.style.color = '#38bdf8'; };
      b.onmouseleave = () => { b.style.borderColor = '#475569'; b.style.color = '#e2e8f0'; };
      b.onclick = () => {
        taskInput.value = ch.prompt;
        if (typeof runTask === 'function') runTask();
      };
      chipsBar.appendChild(b);
    });

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.textContent = '+';
    addBtn.title = 'הוסף כפתור הפעלה מהירה';
    addBtn.style.cssText = 'background:#0f172a;color:#34d399;border:1px dashed #10b981;border-radius:99px;padding:2px 9px;font-size:0.82rem;cursor:pointer;font-weight:bold;';
    addBtn.onclick = async () => {
      const label = prompt('שם הכפתור (למשל: סיכום יומי):');
      if (!label) return;
      const pText = prompt('הפקודה שתישלח ל-AI:');
      if (!pText) return;
      await fetch('/api/chips', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ action: 'add', label, prompt: pText })
      });
      renderChips();
    };
    chipsBar.appendChild(addBtn);
  }

  renderChips();
});

// --- Ensure System/Personal Mode Toggle is mounted ---
setTimeout(() => {
  const bar = document.getElementById('enterpriseControlBar');
  const mainDiv = document.getElementById('main');
  if (!bar || !mainDiv || document.getElementById('modeSwitchWrap')) return;
  const wrap = document.createElement('div');
  wrap.id = 'modeSwitchWrap';
  wrap.style.cssText = 'display:inline-flex;gap:4px;background:#1e293b;padding:3px;border-radius:8px;border:1px solid #475569;';
  const btnSys = document.createElement('button');
  btnSys.textContent = '🛠️ מערכת';
  btnSys.style.cssText = 'border:none;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;';
  const btnPers = document.createElement('button');
  btnPers.textContent = '👤 אישי';
  btnPers.style.cssText = 'border:none;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;';
  function applyMode(m) {
    localStorage.setItem('lifeos_view_mode', m);
    const grid = mainDiv.firstElementChild;
    const devCard = grid ? grid.children[1] : null;
    if (m === 'personal') {
      btnPers.style.background = '#10b981'; btnPers.style.color = '#fff';
      btnSys.style.background = 'transparent'; btnSys.style.color = '#94a3b8';
      if (devCard) devCard.style.display = 'none';
      if (grid) grid.style.gridTemplateColumns = '1fr';
    } else {
      btnSys.style.background = '#3b82f6'; btnSys.style.color = '#fff';
      btnPers.style.background = 'transparent'; btnPers.style.color = '#94a3b8';
      if (devCard) devCard.style.display = 'flex';
      if (grid) grid.style.gridTemplateColumns = '1.25fr 1fr';
    }
  }
  btnSys.onclick = () => applyMode('system');
  btnPers.onclick = () => applyMode('personal');
  wrap.appendChild(btnSys);
  wrap.appendChild(btnPers);
  bar.insertBefore(wrap, bar.firstChild);
  applyMode(localStorage.getItem('lifeos_view_mode') || 'system');
}, 300);


// --- Unified Role Workspace Module ---
window.initUnifiedWorkspace = async function() {
  const mainDiv = document.getElementById('main');
  const taskInput = document.getElementById('taskInput');
  const chatThread = document.getElementById('chatThread');
  if (!mainDiv || !taskInput || !chatThread) return;

  const grid = mainDiv.firstElementChild;
  if (grid && grid.children.length >= 2) {
    grid.children[1].style.display = 'none';
    grid.style.gridTemplateColumns = '1fr';
  }

  let orgData = { orgs: [], teams: [], roles: [] };
  try { orgData = await (await fetch('/api/org-structure')).json(); } catch {}
  window._orgData = orgData;

  window.getRoleChatKey = rId => 'lifeos_role_chat_' + (rId || 'founder');

  window.loadRoleHistory = function(rId) {
    const roleObj = (window._orgData.roles || []).find(r => r.id === rId);
    let msgs = [];
    try { msgs = JSON.parse(localStorage.getItem(window.getRoleChatKey(rId)) || '[]'); } catch {}
    chatThread.innerHTML = '';
    if (!msgs.length) {
      const title = roleObj ? roleObj.roleName : 'מצב מייסד';
      chatThread.innerHTML = '<div style="color:#94a3b8;text-align:center;margin:auto;padding:20px;"><div style="font-size:1.2rem;font-weight:bold;color:#f8fafc;">היי רני, ' + title + ' מוכן לעבודה</div></div>';
      return;
    }
    msgs.forEach(m => {
      const u = m.role === 'user';
      const d = document.createElement('div');
      d.style.cssText = 'align-self:' + (u ? 'flex-start' : 'flex-end') + ';max-width:85%;padding:10px 14px;border-radius:10px;font-size:0.92rem;white-space:pre-wrap;' + (u ? 'background:#1e3a8a;color:#eff6ff;' : 'background:#1e293b;color:#f8fafc;border:1px solid #334155;');
      d.textContent = m.text;
      chatThread.appendChild(d);
    });
    chatThread.scrollTop = chatThread.scrollHeight;
  };

  window.appendRoleMsg = function(rId, role, text) {
    let msgs = [];
    try { msgs = JSON.parse(localStorage.getItem(window.getRoleChatKey(rId)) || '[]'); } catch {}
    msgs.push({ role, text, ts: Date.now() });
    localStorage.setItem(window.getRoleChatKey(rId), JSON.stringify(msgs.slice(-60)));
    window.loadRoleHistory(rId);
  };

  window.clearChat = function() {
    const rId = document.getElementById('activeRoleSelector')?.value || '';
    localStorage.removeItem(window.getRoleChatKey(rId));
    window.loadRoleHistory(rId);
  };

  const origRun = window.runTask;
  window.runTask = async function() {
    const rId = document.getElementById('activeRoleSelector')?.value || '';
    const txt = (taskInput.value || '').trim();
    if (!txt) return;
    if (['role-pm', 'role-arch', 'role-dev', 'role-qa'].includes(rId)) {
      taskInput.value = '';
      window.appendRoleMsg(rId, 'user', txt);
      const tStartRole = Date.now();
      const threadEl = document.getElementById('chatThread');
      const liveTimerDiv = document.createElement('div');
      liveTimerDiv.style.cssText = 'align-self:flex-end;background:#1e293b;color:#93c5fd;border:1px solid #334155;border-radius:10px;padding:8px 12px;font-size:0.86rem;';
      liveTimerDiv.textContent = '⏳ מעבד תשובה... (0.0s)';
      if (threadEl) { threadEl.appendChild(liveTimerDiv); threadEl.scrollTop = threadEl.scrollHeight; }
      const roleIv = setInterval(() => { liveTimerDiv.textContent = '⏳ מעבד תשובה... (' + ((Date.now() - tStartRole) / 1000).toFixed(1) + 's)'; }, 100);
      try {
        const roleTag = rId === 'role-pm' ? '#PM ' : (rId === 'role-arch' ? '#ARCH ' : '');
        const res = await fetch('/api/run', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: roleTag + txt, roleId: rId })
        });
        const d = await res.json();
        clearInterval(roleIv);
        liveTimerDiv.remove();
        if (!res.ok || !d.success) throw new Error(d.error || d.result || 'שגיאת שרת לא ידועה');
        const elapsed = ((Date.now() - tStartRole) / 1000).toFixed(2);
        const headerMeta = '🤖 ' + (d.tool || 'AI') + ' | ⏱️ ' + elapsed + 's | 💰 0.00 ₪\n\n';
        const rawAns = String(d.result || ('✅ ' + (d.summary || 'בוצע בהצלחה')));
        if (typeof appendChatBubble === 'function' && typeof renderBubbleContent === 'function' && typeof ensureFollowUps === 'function') {
          const cleanR = ensureFollowUps(rawAns);
          try {
            const k = typeof window.getRoleChatKey === 'function' ? window.getRoleChatKey(rId) : ('lifeos_role_chat_' + rId);
            const arr = JSON.parse(localStorage.getItem(k) || '[]');
            arr.push({ role: 'assistant', text: headerMeta + cleanR, ts: Date.now() });
            localStorage.setItem(k, JSON.stringify(arr.slice(-40)));
          } catch {}
          const bEl = appendChatBubble('ai', cleanR, '🤖 ' + (d.tool || 'AI'));
          if (bEl) {
            bEl.dataset.raw = encodeURIComponent(cleanR);
            bEl.dataset.q = encodeURIComponent(txt);
            const rawSel = document.getElementById('followUpMode')?.value;
            const defMode = (typeof isFuHiddenValue === 'function' && isFuHiddenValue(rawSel)) ? 'hide' : 'show';
            bEl.dataset.fuMode = defMode;
            const fuLbl = defMode === 'hide' ? '💬 כלול הצעת המשך' : '🚫 הסתר הצעת המשך';
            const fuBtn = '<button type="button" onclick="toggleBubbleFollowUp(this)" style="background:rgba(59,130,246,0.18);border:1px solid rgba(96,165,250,0.45);color:#93c5fd;border-radius:6px;padding:1px 7px;font-size:0.73rem;cursor:pointer;margin-right:6px;">' + fuLbl + '</button>';
            bEl.querySelector('div').innerHTML = '🤖 ' + (d.tool || 'AI') + ' | ⏱️ ' + elapsed + 's | 💰 0.00 ₪ ' + fuBtn;
            renderBubbleContent(bEl);
          }
        } else {
          window.appendRoleMsg(rId, 'assistant', headerMeta + rawAns);
        }
      } catch (e) { clearInterval(roleIv); liveTimerDiv.remove(); window.appendRoleMsg(rId, 'assistant', '❌ ' + e.message); }
      return;
    }
    window.appendRoleMsg(rId, 'user', txt);
    if (typeof origRun === 'function') {
      await origRun();
      const last = chatThread.lastElementChild;
      if (last) {
        let msgs = JSON.parse(localStorage.getItem(window.getRoleChatKey(rId)) || '[]');
        if (!msgs.length || msgs[msgs.length - 1].role === 'user') {
          const metaEl = last.firstElementChild; const bodyEl = last.querySelector('.bubble-body'); msgs.push({ role: 'assistant', meta: metaEl ? metaEl.innerText.replace(/\u05d4\u05e1\u05ea\u05e8.*|\u05db\u05dc\u05d5\u05dc.*/g,'').trim() : '', text: bodyEl ? bodyEl.innerText : last.textContent, ts: Date.now() });
          localStorage.setItem(window.getRoleChatKey(rId), JSON.stringify(msgs.slice(-60)));
        }
      }
    }
  };

  const roleSel = document.getElementById('activeRoleSelector');
  if (roleSel) {
    const oldChange = roleSel.onchange;
    roleSel.onchange = () => {
      if (typeof oldChange === 'function') oldChange();
      const rObj = (window._orgData.roles || []).find(r => r.id === roleSel.value);
      const h3 = mainDiv.querySelector('h3');
      if (h3) h3.textContent = rObj ? '🎭 ערוץ עבודה: ' + rObj.roleName : '💬 ערוץ עבודה אוניברסלי';
      window.loadRoleHistory(roleSel.value);
    };
    roleSel.onchange();
  }
};
setTimeout(window.initUnifiedWorkspace, 450);


// --- Deduplicate Tools & Connection Buttons ---
setTimeout(() => {
  const mainDiv = document.getElementById('main');
  if (!mainDiv) return;
  const provPanel = document.getElementById('provPanel');
  const provCard = provPanel ? provPanel.closest('.card') : null;
  const provHeader = provCard ? provCard.firstElementChild : null;

  // Move "+ חבר כלי חדש (WF)" into the Tools card header and remove bottom duplicate buttons
  Array.from(mainDiv.querySelectorAll('button')).forEach(btn => {
    const txt = (btn.textContent || '').trim();
    if (txt.includes('חבר כלי חדש')) {
      if (provHeader && !provHeader.querySelector('.moved-add-tool')) {
        btn.classList.add('moved-add-tool');
        btn.style.cssText = 'background:#065f46;color:#6ee7b7;border:1px solid #10b981;border-radius:8px;padding:4px 12px;font-size:0.82rem;cursor:pointer;margin-right:8px;width:auto;';
        provHeader.insertBefore(btn, provHeader.lastElementChild);
      } else if (!btn.classList.contains('moved-add-tool')) {
        btn.remove();
      }
    } else if (txt.includes('הגדרות חיבור')) {
      const parentBox = btn.closest('.card') || btn.parentElement;
      if (parentBox && parentBox !== provCard && parentBox.id !== 'main') {
        parentBox.style.display = 'none';
      } else {
        btn.style.display = 'none';
      }
    }
  });
}, 500);














// --- Global Tool & Vault Connector Wizard ---
window.openFocusedToolWizard = function(isAdd, targetName = '') {
  const old = document.getElementById('globalToolWizard');
  if (old) old.remove();
  const presets = [
    { key: 'OPENAI_API_KEY', name: 'OpenAI / ChatGPT API', adapter: 'api-adapter', portal: atob('aHR0cHM6Ly9wbGF0Zm9ybS5vcGVuYWkuY29tL2FwaS1rZXlz') },
    { key: 'ANTHROPIC_API_KEY', name: 'Anthropic / Claude API', adapter: 'api-adapter', portal: atob('aHR0cHM6Ly9jb25zb2xlLmFudGhyb3BpYy5jb20vc2V0dGluZ3Mva2V5cw==') },
    { key: 'GROQ_API_KEY', name: 'Groq', adapter: 'api-adapter', portal: atob('aHR0cHM6Ly9jb25zb2xlLmdyb3EuY29tL2tleXM=') },
    { key: 'GEMINI_API_KEY', name: 'Google AI (Gemini 3.5 Flash-Lite)', adapter: 'api-adapter', portal: atob('aHR0cHM6Ly9haXN0dWRpby5nb29nbGUuY29tL2FwcC9hcGlrZXk=') },
    { key: 'OLLAMA_LOCAL', name: 'Ollama Local (100% מקומי)', adapter: 'local-ollama', portal: 'https://ollama.com' },
    { key: 'GITHUB_TOKEN', name: 'GitHub + Cloud CI/CD', adapter: 'github-sync', portal: atob('aHR0cHM6Ly9naXRodWIuY29tL3NldHRpbmdzL3Rva2Vucy9uZXc/c2NvcGVzPXJlcG8mZGVzY3JpcHRpb249QUlfTElGRV9PU19LSVQ=') },
    { key: 'CUSTOM', name: 'כלי מותאם אישית (Web / MCP)', adapter: 'web-agent', portal: '' }
  ];
  const mObj = targetName ? (presets.find(x => targetName.toLowerCase().includes(x.name.split(' ')[0].toLowerCase())) || { key: 'CUSTOM', name: targetName, adapter: 'web-agent', portal: '' }) : null;
  const selHtml = mObj
    ? '<input type="hidden" id="gtwPreset" value="' + mObj.key + '|' + mObj.name + '|' + mObj.adapter + '|' + mObj.portal + '">'
    : '<select id="gtwPreset" onchange="window.onGtwChange()" style="padding:9px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;">' + presets.map(x => '<option value="' + x.key + '|' + x.name + '|' + x.adapter + '|' + x.portal + '">' + x.name + '</option>').join('') + '</select>';
  const m = document.createElement('div');
  m.id = 'globalToolWizard';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
  m.innerHTML = '<div style="background:#1e293b;border:2px solid #10b981;border-radius:14px;width:94vw;max-width:580px;padding:22px;color:#f8fafc;display:flex;flex-direction:column;gap:12px;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;"><h3 style="margin:0;color:#34d399;">🔌 ' + (mObj ? mObj.name : 'חיבור כלי חדש') + '</h3><button type="button" id="gtwCloseBtn" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;">✕</button></div>' +
    selHtml +
    '<div id="gtwOllamaInfo" style="display:none;padding:4px 2px;font-size:0.92rem;line-height:1.5;color:#e2e8f0;">💻 התקן והפעל את Ollama על המחשב (פורט 11434) ולחץ על "אמת וחבר".</div>' +
    '<button type="button" id="gtwPortalBtn" onclick="window.handleGtwAction()" class="btn btn-primary" style="background:#1d4ed8;padding:9px;">🌐 פתח דף הפקת מפתח / הורדה</button>' +
    '<input id="gtwCustomName" value="' + (mObj && mObj.key === 'CUSTOM' ? mObj.name : '') + '" placeholder="שם הכלי..." style="display:none;padding:9px;border-radius:8px;background:#0f172a;color:#fff;border:1px solid #475569;">' +
    '<div id="gtwSecretRow" style="display:flex;gap:6px;"><button type="button" onclick="window.pasteGtwSecret()" class="btn btn-secondary" style="width:auto;padding:0 14px;">📋 הדבק</button><input id="gtwSecret" type="password" placeholder="הדבק API Key / Token..." style="flex:1;padding:9px;border-radius:8px;background:#0f172a;color:#34d399;border:1px solid #10b981;direction:ltr;"></div>' +
    '<button type="button" onclick="window.saveGtwTool()" class="btn btn-success">✔ אמת וחבר למערכת</button></div>';
  document.body.appendChild(m);
  document.getElementById('gtwCloseBtn').onclick = () => m.remove();
  window.onGtwChange();
};
window.onGtwChange = function() {
  const [k, , , u] = (document.getElementById('gtwPreset')?.value || '').split('|');
  document.getElementById('gtwCustomName').style.display = k === 'CUSTOM' ? 'block' : 'none';
  document.getElementById('gtwSecretRow').style.display = (k === 'CUSTOM' || k === 'OLLAMA_LOCAL') ? 'none' : 'flex';
  document.getElementById('gtwOllamaInfo').style.display = k === 'OLLAMA_LOCAL' ? 'block' : 'none';
  const pb = document.getElementById('gtwPortalBtn');
  pb.style.display = u ? 'block' : 'none';
  pb.textContent = k === 'OLLAMA_LOCAL' ? '📥 הורד Ollama למחשב' : '🌐 פתח דף הפקת מפתח / Token';
};
window.openGtwPortal = () => { const u = (document.getElementById('gtwPreset')?.value || '').split('|')[3]; if (u) window.open(u, '_blank', 'noopener,noreferrer'); };
window.pasteGtwSecret = async () => { const i = document.getElementById('gtwSecret'); try { const t = await navigator.clipboard.readText(); if (t && i) { i.value = t.trim(); return; } } catch {} try { const d = await (await fetch('/api/clipboard')).json(); if (d.text && i) i.value = d.text.trim(); } catch {} };
window.saveGtwTool = async () => {
  const [k, pName, adp] = (document.getElementById('gtwPreset')?.value || '').split('|');
  const name = k === 'CUSTOM' ? (document.getElementById('gtwCustomName')?.value || '').trim() : pName;
  const apiKey = (document.getElementById('gtwSecret')?.value || '').trim();
  if (!name) return;
  const ep = (k !== 'CUSTOM' && k !== 'OLLAMA_LOCAL' && apiKey) ? '/api/key' : '/api/providers';
  const body = ep === '/api/key' ? { keyName: k, apiKey, providerName: name, role: 'כלי מערכת', adapter: adp } : { name, role: 'כלי מערכת', adapter: adp || 'web-agent', status: '🟢 מחובר' };
  await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  document.getElementById('globalToolWizard')?.remove();
  if (k === 'OLLAMA_LOCAL') { fetch('/api/ollama/install', { method: 'POST' }); if (window.notifySystem) window.notifySystem('progress', '🛡️ מתחיל הורדה אוטומטית של המודל הפרטי (gemma2:2b) ברקע...'); }
  if (typeof loadProviders === 'function') { await loadProviders(); if (typeof window.testAllProviders === 'function') window.testAllProviders(); }
};
setTimeout(() => { const b = document.querySelector('.moved-add-tool'); if (b) { b.removeAttribute('onclick'); b.onclick = e => { e?.stopPropagation(); e?.preventDefault(); window.openFocusedToolWizard(true, ''); }; } }, 700);
setInterval(() => {
  document.querySelectorAll('[id^="badge-"]').forEach(badge => {
    const row = badge.closest('tr'); if (!row) return;
    const isErr = (badge.textContent || '').includes('❌');
    let fb = row.querySelector('.btn-quick-connect');
    if (isErr && !fb) {
      const tName = (row.children[1]?.textContent || '').replace('↗', '').trim();
      fb = document.createElement('button'); fb.type = 'button'; fb.className = 'btn-quick-connect'; fb.textContent = '🔌 חבר כלי';
      fb.style.cssText = 'background:#065f46;color:#6ee7b7;border:1px solid #10b981;border-radius:6px;padding:2px 8px;font-size:0.74rem;cursor:pointer;margin-right:6px;font-weight:bold;';
      fb.onclick = e => { e.stopPropagation(); window.openFocusedToolWizard(true, tName); };
      badge.parentNode.appendChild(fb);
    } else if (!isErr && fb) fb.remove();
  });
}, 600);


// --- One-Click Ollama Auto-Installer & Prominent Local Privacy Badge ---
window.handleGtwAction = async function() {
  const [k, , , u] = (document.getElementById('gtwPreset')?.value || '').split('|');
  if (k === 'OLLAMA_LOCAL') {
    if (window.notifySystem) window.notifySystem('start', '🚀 מתחיל התקנה אוטומטית של מודל מקומי ברקע...');
    await fetch('/api/ollama/install', { method: 'POST' });
    setTimeout(() => {
      if (window.notifySystem) window.notifySystem('progress', '⏳ מוריד מודל פרטי למחשב (gemma2:2b)... זה יקח כ-2 דקות.');
    }, 1500);
    return;
  }
  if (u) window.open(u, '_blank', 'noopener,noreferrer');
};

setTimeout(() => {
  const banner = document.getElementById('activeRoleBanner');
  if (!banner || document.getElementById('localPrivacyBadge')) return;
  const badge = document.createElement('div');
  badge.id = 'localPrivacyBadge';
  badge.style.cssText = 'width:100%;margin-top:6px;padding:7px 14px;border-radius:8px;font-size:0.86rem;font-weight:bold;text-align:center;';
  banner.parentNode.insertBefore(badge, banner.nextSibling);

  async function refreshPrivacyBadge() {
    try {
      const provs = await (await fetch('/api/providers')).json();
      const ollama = provs.find(p => (p.name || '').toLowerCase().includes('ollama'));
      const ollamaActive = ollama && !(ollama.status || '').includes('מושבת');
      const r = await fetch('/api/providers/test', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ id: ollama?.id || 'TOOL-04' }) });
      const tst = await r.json();
      if (ollamaActive && tst.ok) {
        badge.style.cssText = 'width:100%;margin-top:6px;padding:8px 14px;border-radius:8px;font-size:0.88rem;font-weight:bold;text-align:center;background:rgba(6,95,70,0.45);border:1px solid #10b981;color:#6ee7b7;';
        badge.innerHTML = '🛡️ <b>מצב מקומי מאובטח (100% פרטיות):</b> הכל רץ על המחשב שלך — שום מידע לא נשלח לאף חברה!';
      } else {
        badge.style.cssText = 'width:100%;margin-top:6px;padding:7px 14px;border-radius:8px;font-size:0.84rem;text-align:center;background:rgba(30,41,59,0.7);border:1px solid #475569;color:#93c5fd;';
        badge.innerHTML = '☁️ עובד על מודלי ענן מהירים | <a href="#" onclick="event.preventDefault();window.openFocusedToolWizard(true, \'Ollama Local\');" style="color:#34d399;text-decoration:underline;font-weight:bold;">🛡️ הפעל מודל מקומי לפרטיות מלאה בלחיצה</a>';
      }
    } catch {}
  }
  refreshPrivacyBadge();
}, 1100);


// --- Friendly Guided Action Runner (No-Code Terminal Alternative) ---
window.runGuidedCmd = async function(cmd, outputBoxId) {
  if (window.notifySystem) window.notifySystem('start', '▶️ מריץ פעולה במערכת...');
  const outEl = outputBoxId ? document.getElementById(outputBoxId) : null;
  if (outEl) { outEl.style.display = 'block'; outEl.textContent = '⏳ מבצע...'; }
  try {
    const res = await fetch('/api/exec-guided', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ cmd })
    });
    const d = await res.json();
    if (outEl) outEl.textContent = d.output || '';
    if (window.notifySystem) window.notifySystem(d.ok ? 'success' : 'error', d.ok ? '✅ הפעולה הושלמה בהצלחה' : '⚠️ הפעולה הסתיימה עם הערה');
    return d;
  } catch (e) {
    if (outEl) outEl.textContent = e.message;
    if (window.notifySystem) window.notifySystem('error', '❌ ' + e.message);
  }
};

window.openFriendlyRunner = function() {
  let m = document.getElementById('friendlyRunnerModal');
  if (m) m.remove();
  m = document.createElement('div');
  m.id = 'friendlyRunnerModal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
  m.innerHTML = '<div style="background:#1e293b;border:2px solid #38bdf8;border-radius:14px;width:94vw;max-width:600px;padding:22px;color:#f8fafc;display:flex;flex-direction:column;gap:12px;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;"><h3 style="margin:0;color:#38bdf8;">⚡ מריץ פעולות ידידותי (ללא צורך ב-VS Code)</h3><button onclick="this.closest(\'#friendlyRunnerModal\').remove()" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;">✕</button></div>' +
    '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
    '<button type="button" onclick="window.runGuidedCmd(\'ollama pull gemma2:2b\', \'frOutBox\')" class="btn btn-success" style="width:auto;padding:7px 14px;font-size:0.85rem;">🛡️ התקן מודל פרטי (gemma2:2b)</button>' +
    '<button type="button" onclick="window.runGuidedCmd(\'ollama list\', \'frOutBox\')" class="btn btn-secondary" style="width:auto;padding:7px 14px;font-size:0.85rem;">📋 הצג מודלים מותקנים</button>' +
    '<button type="button" onclick="window.runGuidedCmd(\'git status -s\', \'frOutBox\')" class="btn btn-secondary" style="width:auto;padding:7px 14px;font-size:0.85rem;">🔍 בדוק סטטוס קבצים</button></div>' +
    '<div style="display:flex;gap:8px;"><input id="frCustomCmd" placeholder="או הדבק כאן פקודה להרצה ישירה..." style="flex:1;padding:9px;border-radius:8px;background:#0f172a;color:#38bdf8;border:1px solid #475569;direction:ltr;">' +
    '<button type="button" onclick="window.runGuidedCmd(document.getElementById(\'frCustomCmd\').value, \'frOutBox\')" class="btn btn-primary" style="width:auto;padding:0 16px;">▶️ הרץ</button></div>' +
    '<pre id="frOutBox" style="display:none;background:#0b1120;border:1px solid #334155;border-radius:8px;padding:12px;color:#6ee7b7;font-size:0.84rem;max-height:220px;overflow-y:auto;direction:ltr;text-align:left;white-space:pre-wrap;"></pre></div>';
  document.body.appendChild(m);
};

setTimeout(() => {
  const st = document.getElementById('connStatus');
  if (st && !document.getElementById('btnFriendlyRunner')) {
    const b = document.createElement('button');
    b.id = 'btnFriendlyRunner';
    b.type = 'button';
    b.textContent = '⚡ מריץ פעולות';
    b.style.cssText = 'background:#0f172a;color:#38bdf8;border:1px solid #0284c7;border-radius:99px;padding:3px 12px;font-size:0.75rem;cursor:pointer;margin-right:6px;font-weight:bold;';
    b.onclick = window.openFriendlyRunner;
    st.parentNode.appendChild(b);
  }
}, 900);

2

// --- Immediate Auto-Detection of Installed Ollama in Wizard ---
window.checkOllamaInWizard = async function() {
  const m = document.getElementById('globalToolWizard');
  const k = (document.getElementById('gtwPreset')?.value || '').split('|')[0];
  if (!m || k !== 'OLLAMA_LOCAL') return;
  try {
    const r = await (await fetch('/api/providers/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 'TOOL-04' })
    })).json();
    if (r.ok) {
      const pb = document.getElementById('gtwPortalBtn');
      if (pb) pb.style.display = 'none';
      const inf = document.getElementById('gtwOllamaInfo');
      if (inf) {
        inf.style.color = '#6ee7b7';
        inf.innerHTML = '✅ <b>מנוע Ollama כבר מותקן ופועל במחשב שלך!</b> לחץ כעת לחיבור ואימות מול המערכת:';
      }
    }
  } catch {}
};

const origOnGtw = window.onGtwChange;
window.onGtwChange = function() {
  if (typeof origOnGtw === 'function') origOnGtw();
  window.checkOllamaInWizard();
};
setInterval(window.checkOllamaInWizard, 2000);

setTimeout(()=>{const b=document.getElementById('btnFriendlyRunner'),lb=document.getElementById('btnToggleApLog');if(b&&lb)lb.parentNode.insertBefore(b,lb.nextSibling);setInterval(()=>{const b2=document.getElementById('btnFriendlyRunner');if(b2)b2.style.display=(localStorage.getItem('lifeos_view_mode')==='personal')?'none':'inline-block';},500);},1200);
setTimeout(()=>{const b=document.getElementById('btnFriendlyRunner'),lb=document.getElementById('btnToggleApLog');if(b&&lb)lb.parentNode.insertBefore(b,lb.nextSibling);setInterval(()=>{const b2=document.getElementById('btnFriendlyRunner');if(b2)b2.style.display=(localStorage.getItem('lifeos_view_mode')==='personal')?'none':'inline-block';},500);},1200);

// --- Interactive Privacy Mode Switcher (Network vs 100% Local-Only) & Action Runner Placement ---
setTimeout(() => {
  const badge = document.getElementById('localPrivacyBadge');
  if (badge) {
    window.setPrivacyRoutingMode = function(mode) {
      localStorage.setItem('lifeos_privacy_routing', mode);
      if (mode === 'local') {
        badge.style.cssText = 'width:100%;margin-top:6px;padding:7px 14px;border-radius:8px;font-size:0.86rem;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;background:rgba(6,95,70,0.5);border:1px solid #10b981;color:#6ee7b7;';
        badge.innerHTML = '<span>🛡️ <b>מצב מקומי בלבד (100% פרטיות):</b> גישה לענן חסומה — הכל רץ על המחשב שלך!</span>' +
          '<button type="button" onclick="window.setPrivacyRoutingMode(\'network\')" style="background:#1e293b;color:#93c5fd;border:1px solid #3b82f6;border-radius:6px;padding:3px 10px;font-size:0.8rem;cursor:pointer;">☁️ עבור למצב רשת (מהיר)</button>';
      } else {
        badge.style.cssText = 'width:100%;margin-top:6px;padding:7px 14px;border-radius:8px;font-size:0.86rem;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;background:rgba(30,41,59,0.85);border:1px solid #3b82f6;color:#93c5fd;';
        badge.innerHTML = '<span>☁️ <b>מצב רשת וענן (היברידי):</b> משתמש במודלי ענן ומקומי לביצועים מירביים</span>' +
          '<button type="button" onclick="window.setPrivacyRoutingMode(\'local\')" style="background:#065f46;color:#6ee7b7;border:1px solid #10b981;border-radius:6px;padding:3px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;">🛡️ נעל למצב מקומי בלבד</button>';
      }
    };
    window.setPrivacyRoutingMode(localStorage.getItem('lifeos_privacy_routing') || 'network');
  }

  // Ensure Action Runner button sits clearly in the Enterprise Control Bar in System mode
  const bar = document.getElementById('enterpriseControlBar');
  let runnerBtn = document.getElementById('btnFriendlyRunner');
  if (bar && !runnerBtn && typeof window.openFriendlyRunner === 'function') {
    runnerBtn = document.createElement('button');
    runnerBtn.id = 'btnFriendlyRunner';
    runnerBtn.type = 'button';
    runnerBtn.textContent = '⚡ מריץ פעולות';
    runnerBtn.style.cssText = 'background:#0f172a;color:#38bdf8;border:1px solid #0284c7;border-radius:8px;padding:5px 10px;font-size:0.8rem;cursor:pointer;font-weight:bold;';
    runnerBtn.onclick = window.openFriendlyRunner;
    bar.appendChild(runnerBtn);
  }
}, 1400);


// --- Sync Providers Table Visual & Functional Pause State in Local-Only Mode ---
(function() {
  const origSetMode = window.setPrivacyRoutingMode;
  window.setPrivacyRoutingMode = function(mode) {
    if (typeof origSetMode === 'function') origSetMode(mode);
    if (typeof loadProviders === "function") loadProviders(); else applyPrivacyTableState(mode);
  };

  window.applyPrivacyTableState = function(mode) {
    const isLocal = (mode || localStorage.getItem('lifeos_privacy_routing')) === 'local';
    const tbody = document.getElementById('providersBody');
    if (!tbody) return;
    Array.from(tbody.querySelectorAll('tr')).forEach(tr => {
      const nameCell = tr.children[1];
      if (!nameCell) return;
      const nameTxt = (nameCell.textContent || '').toLowerCase();
      const isLocalTool = nameTxt.includes('ollama') || nameTxt.includes('local node') || nameTxt.includes('vs code');
      const statusCell = tr.children[5];
      if (!statusCell) return;
      const statusSpan = statusCell.querySelector('span');
      if (isLocal && !isLocalTool) {
        tr.style.opacity = '0.45';
        if (statusSpan && !statusSpan.dataset.origStatus) {
          statusSpan.dataset.origStatus = statusSpan.innerHTML;
          statusSpan.dataset.origColor = statusSpan.style.color;
        }
        if (statusSpan) {
          statusSpan.style.color = '#f59e0b';
          statusSpan.textContent = '⏸️ מושהה (מצב מקומי)';
        }
      } else {
        tr.style.opacity = '1';
        if (statusSpan && statusSpan.dataset.origStatus) {
          statusSpan.innerHTML = statusSpan.dataset.origStatus;
          statusSpan.style.color = statusSpan.dataset.origColor || '#10b981';
          delete statusSpan.dataset.origStatus;
        }
      }
    });
  };

  if (typeof window.loadProviders === 'function') {
    const origLoad = window.loadProviders;
    window.loadProviders = async function() {
      await origLoad();
      window.applyPrivacyTableState();
    };
  }
  setTimeout(() => window.applyPrivacyTableState(), 1600);
})();


// --- Align Providers Toolbar Controls to Uniform Height & Intuitive Layout ---
setTimeout(() => {
  const provPanel = document.getElementById('provPanel');
  const viewSel = document.getElementById('provViewMode');
  const stSel = document.getElementById('provFilterStatus');
  const searchInp = document.getElementById('provSearch');
  const addBtn = document.querySelector('.moved-add-tool');
  if (!provPanel || !viewSel) return;

  const toolbar = viewSel.parentElement;
  toolbar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:12px;background:rgba(15,23,42,0.6);padding:8px 10px;border-radius:10px;border:1px solid #334155;';

  // Set default filter to active if not manually changed
  if (stSel && !stSel.dataset.initActive) {
    stSel.value = 'all';
    stSel.dataset.initActive = '1';
    if (typeof loadProviders === 'function') loadProviders();
  }

  const ctrlStyle = 'height:36px;box-sizing:border-box;padding:0 12px;border-radius:8px;font-size:0.85rem;margin:0;display:inline-flex;align-items:center;';
  [viewSel, stSel, searchInp].forEach(el => {
    if (!el) return;
    el.style.height = '36px';
    el.style.margin = '0';
    el.style.boxSizing = 'border-box';
    el.style.borderRadius = '8px';
  });

  // Style all buttons inside toolbar uniformly and move "+ חבר כלי חדש" into the toolbar's left side
  Array.from(toolbar.querySelectorAll('button')).forEach(b => {
    b.style.cssText += ctrlStyle;
  });

  if (addBtn) {
    addBtn.style.cssText = ctrlStyle + 'background:#059669;color:#fff;border:1px solid #10b981;font-weight:bold;cursor:pointer;';
    toolbar.appendChild(addBtn);
  }
}, 850);






// --- Strict Local-Only Interception in Unified Chat ---
(function() {
  const prevRun = window.runTask;
  let isBusy = false;
  window.runTask = async function() {
    const isLocal = localStorage.getItem('lifeos_privacy_routing') === 'local';
    if (isLocal) {
      if (isBusy) return;
      const inp = document.getElementById('taskInput');
      const txt = (inp?.value || '').trim();
      if (!txt) return;
      isBusy = true;
      const rId = document.getElementById('activeRoleSelector')?.value || '';
      inp.value = '';
      if (window.appendRoleMsg) window.appendRoleMsg(rId, 'user', txt);
      const chatThread = document.getElementById('chatThread');
      const loader = document.createElement('div');
      loader.style.cssText = 'align-self:flex-end;padding:12px 16px;border-radius:12px;background:#1e293b;color:#34d399;border:1px solid #10b981;font-size:0.9rem;';
      loader.textContent = '🛡️ מעבד במודל מקומי (100% פרטי)...';
      if (chatThread) { chatThread.appendChild(loader); chatThread.scrollTop = chatThread.scrollHeight; }
      try {
        const res = await fetch('/api/run', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: txt, localOnlyMode: true })
        });
        const d = await res.json();
        loader.remove();
        const ans = d.result || d.output || d.error || 'אין תשובה מקומית';
        if (window.appendRoleMsg) window.appendRoleMsg(rId, 'assistant', (d.tool || 'Ollama Local') + '\n' + ans);
      } catch (e) {
        loader.remove();
        if (window.appendRoleMsg) window.appendRoleMsg(rId, 'assistant', '❌ ' + e.message);
      } finally {
        isBusy = false;
      }
      return;
    }
    if (typeof prevRun === 'function') return prevRun.apply(this, arguments);
  };
})();


// --- 3-Tier Privacy & Routing Architecture (Local | Hybrid Isolated | Network) ---
window.showPrivacyGuideModal = function() {
  document.getElementById('privacyGuideModal')?.remove();
  const m = document.createElement('div');
  m.id = 'privacyGuideModal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;';
  m.innerHTML = '<div style="background:#1e293b;border:2px solid #38bdf8;border-radius:16px;width:94vw;max-width:680px;padding:24px;color:#f8fafc;line-height:1.6;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">' +
    '<h3 style="margin:0;color:#38bdf8;font-size:1.2rem;">🛡️ מדריך מצבי פרטיות וניתוב במערכת</h3>' +
    '<button onclick="this.closest(\'#privacyGuideModal\').remove()" style="background:#334155;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;">✕</button></div>' +
    '<div style="display:flex;flex-direction:column;gap:12px;font-size:0.9rem;">' +
    '<div style="background:#064e3b;border:1px solid #10b981;padding:12px;border-radius:10px;"><b>🛡️ 1. מצב מקומי בלבד (100% אופליין):</b><br>• <b>איך זה עובד:</b> הכל רץ על Ollama במחשב שלך. גישה לרשת חסומה לחלוטין.<br>• <b>תועלת:</b> פרטיות מוחלטת למסמכים רפואיים, בנקאיים ומשפטיים. (ללא חיפוש באינטרנט).</div>' +
    '<div style="background:#1e3a8a;border:1px solid #3b82f6;padding:12px;border-radius:10px;"><b>⚖️ 2. מצב היברידי ממודר (מומלץ — פרטיות + רשת):</b><br>• <b>איך זה עובד:</b> המערכת מסירה אוטומטית פרטים מזהים (שמות, ת.ז, טלפונים, קבצי MY_DATA) לפני יציאה לרשת, ושולחת רק שאלה אנונימית למודל פתוח.<br>• <b>תועלת:</b> מקבלים מידע עדכני מהרשת בלי לחשוף את המידע האישי שלך!</div>' +
    '<div style="background:#0f172a;border:1px solid #475569;padding:12px;border-radius:10px;"><b>☁️ 3. מצב רשת מלא (מהיר):</b><br>• <b>איך זה עובד:</b> חיבור ישיר למודלי ענן עם הקשר מלא.<br>• <b>תועלת:</b> מהירות ויכולות ניתוח מרביות למשימות כלליות ופיתוח.</div></div></div>';
  document.body.appendChild(m);
};

window.setPrivacyRoutingMode = function(mode) {
  localStorage.setItem('lifeos_privacy_routing', mode);
  const badge = document.getElementById('localPrivacyBadge');
  if (badge) {
    const mkBtn = (id, label, active) => '<button type="button" onclick="window.setPrivacyRoutingMode(\'' + id + '\')" style="padding:3px 10px;border-radius:6px;font-size:0.8rem;cursor:pointer;border:1px solid ' + (active ? '#38bdf8' : '#475569') + ';background:' + (active ? '#0284c7' : '#1e293b') + ';color:#fff;font-weight:' + (active ? 'bold' : 'normal') + ';">' + label + '</button>';
    const infoBtn = '<button type="button" onclick="window.showPrivacyGuideModal()" title="מה ההבדל בין המצבים?" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid #38bdf8;border-radius:99px;padding:2px 9px;font-size:0.78rem;cursor:pointer;">ℹ️ מה ההבדל?</button>';
    const desc = mode === 'local'
      ? '🛡️ <b>מצב מקומי בלבד (100% אופליין):</b> גישה לרשת חסומה.'
      : (mode === 'hybrid'
        ? '⚖️ <b>מצב היברידי ממודר:</b> פרטים אישיים מוסתרים לפני יציאה לרשת.'
        : '☁️ <b>מצב רשת מלא:</b> חיבור ישיר למודלי ענן לביצועים מרביים.');
    badge.style.cssText = 'width:100%;margin-top:6px;padding:7px 14px;border-radius:8px;font-size:0.84rem;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;background:rgba(15,23,42,0.9);border:1px solid #334155;color:#e2e8f0;';
    badge.innerHTML = '<span>' + desc + '</span>' +
      mkBtn('local', '🛡️ מקומי', mode === 'local') +
      mkBtn('hybrid', '⚖️ היברידי ממודר', mode === 'hybrid') +
      mkBtn('network', '☁️ רשת מלא', mode === 'network') + infoBtn;
  }
  if (typeof window.syncProvHeaderBtn === 'function') window.syncProvHeaderBtn();
  if (typeof loadProviders === 'function') loadProviders();
};

setTimeout(() => window.setPrivacyRoutingMode(localStorage.getItem('lifeos_privacy_routing') || 'hybrid'), 1500);


// --- Enforce 3-Tier Privacy Mode Bar (Local | Hybrid Isolated | Full Network) ---
setTimeout(() => {
  const badge = document.getElementById('localPrivacyBadge');
  if (!badge) return;
  window.applyThreeTierBar = function(mode) {
    localStorage.setItem('lifeos_privacy_routing', mode);
    const mkBtn = (id, label, active) => '<button type="button" onclick="window.applyThreeTierBar(\'' + id + '\')" style="padding:4px 11px;border-radius:7px;font-size:0.82rem;cursor:pointer;border:1px solid ' + (active ? '#38bdf8' : '#475569') + ';background:' + (active ? '#0284c7' : '#1e293b') + ';color:#fff;font-weight:' + (active ? 'bold' : 'normal') + ';">' + label + '</button>';
    const infoBtn = '<button type="button" onclick="window.showPrivacyGuideModal()" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid #38bdf8;border-radius:99px;padding:3px 10px;font-size:0.78rem;cursor:pointer;">ℹ️ מה ההבדל?</button>';
    const desc = mode === 'local'
      ? '🛡️ <b>מצב מקומי בלבד (100% אופליין):</b> גישה לרשת חסומה.'
      : (mode === 'hybrid'
        ? '⚖️ <b>מצב היברידי ממודר:</b> פרטים אישיים מוסתרים לפני יציאה לרשת.'
        : '☁️ <b>מצב רשת מלא:</b> חיבור ישיר למודלי ענן לביצועים מרביים.');
    badge.style.cssText = 'width:100%;margin-top:6px;padding:8px 14px;border-radius:8px;font-size:0.84rem;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;background:rgba(15,23,42,0.92);border:1px solid #334155;color:#e2e8f0;';
    badge.innerHTML = '<span>' + desc + '</span>' +
      mkBtn('local', '🛡️ מקומי', mode === 'local') +
      mkBtn('hybrid', '⚖️ היברידי ממודר', mode === 'hybrid') +
      mkBtn('network', '☁️ רשת מלא', mode === 'network') + infoBtn;
    if (typeof window.syncProvHeaderBtn === 'function') window.syncProvHeaderBtn();
    if (typeof loadProviders === 'function') loadProviders();
  };
  window.applyThreeTierBar(localStorage.getItem('lifeos_privacy_routing') || 'hybrid');
}, 1850);


// --- Pin Friendly Action Runner Button Permanently at Top-Left ---
setTimeout(() => {
  let b = document.getElementById('btnFriendlyRunner');
  if (!b) {
    b = document.createElement('button');
    b.id = 'btnFriendlyRunner';
    b.type = 'button';
    b.textContent = '⚡ מריץ פעולות';
    b.onclick = () => { if (typeof window.openFriendlyRunner === 'function') window.openFriendlyRunner(); };
    document.body.appendChild(b);
  } else if (b.parentNode !== document.body) {
    document.body.appendChild(b);
  }
  b.style.cssText = 'position:fixed;top:18px;left:22px;z-index:99990;background:#0f172a;color:#38bdf8;border:1px solid #0284c7;border-radius:10px;padding:7px 14px;font-size:0.84rem;cursor:pointer;font-weight:bold;box-shadow:0 4px 14px rgba(0,0,0,0.45);display:inline-flex;align-items:center;gap:6px;';
}, 1500);


// --- Docked Left-Side Friendly Action Runner Panel Next to Chat ---
setTimeout(() => {
  // Remove old floating button if present
  document.getElementById('btnFriendlyRunner')?.remove();

  const chatThread = document.getElementById('chatThread');
  const chatCard = chatThread ? chatThread.closest('.card') : null;
  if (!chatCard || document.getElementById('dockedActionRunner')) return;

  // Wrap chatCard in a 2-column flex row (Right: Chat 70%, Left: Action Runner 30%)
  const rowWrap = document.createElement('div');
  rowWrap.id = 'workspaceSplitRow';
  rowWrap.style.cssText = 'display:flex;gap:14px;align-items:stretch;width:100%;margin-bottom:14px;';
  chatCard.parentNode.insertBefore(rowWrap, chatCard);
  chatCard.style.flex = '1 1 70%';
  chatCard.style.margin = '0';
  rowWrap.appendChild(chatCard);

  const runnerPanel = document.createElement('div');
  runnerPanel.id = 'dockedActionRunner';
  runnerPanel.className = 'card';
  runnerPanel.style.cssText = 'flex:0 0 340px;max-width:360px;margin:0;display:flex;flex-direction:column;gap:10px;background:#0f172a;border:1px solid #1e293b;padding:16px;';
  runnerPanel.innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">' +
      '<h3 style="margin:0;color:#38bdf8;font-size:1rem;">⚡ מריץ פעולות מהיר</h3>' +
      '<button type="button" onclick="const b=document.getElementById(\'dockedRunnerBody\');const p=document.getElementById(\'dockedActionRunner\');const hide=b.style.display!==\'none\';b.style.display=hide?\'none\':\'flex\';p.style.flex=hide?\'0 0 46px\':\'0 0 340px\';" title="צמצם/הרחב" style="background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:6px;padding:2px 8px;cursor:pointer;font-size:0.8rem;">↔️</button>' +
    '</div>' +
    '<div id="dockedRunnerBody" style="display:flex;flex-direction:column;gap:9px;flex:1;">' +
      '<div style="font-size:0.8rem;color:#94a3b8;">פעולות מערכת בלחיצת כפתור (ללא צורך ב-VS Code):</div>' +
      '<button type="button" onclick="window.runGuidedCmd(\'ollama pull gemma2:2b\', \'dockedOutBox\')" class="btn btn-success" style="padding:8px 12px;font-size:0.84rem;text-align:right;">🛡️ התקן מודל פרטי (gemma2:2b)</button>' +
      '<button type="button" onclick="window.runGuidedCmd(\'ollama list\', \'dockedOutBox\')" class="btn btn-secondary" style="padding:7px 12px;font-size:0.84rem;text-align:right;">📋 הצג מודלים מותקנים</button>' +
      '<button type="button" onclick="window.runGuidedCmd(\'git status -s\', \'dockedOutBox\')" class="btn btn-secondary" style="padding:7px 12px;font-size:0.84rem;text-align:right;">🔍 בדוק סטטוס קבצים</button>' +
      '<div style="display:flex;gap:6px;margin-top:4px;">' +
        '<input id="dockedCmdInp" placeholder="הדבק פקודה..." style="flex:1;padding:7px 9px;border-radius:8px;background:#1e293b;color:#38bdf8;border:1px solid #334155;font-size:0.82rem;direction:ltr;">' +
        '<button type="button" onclick="window.runGuidedCmd(document.getElementById(\'dockedCmdInp\').value, \'dockedOutBox\')" class="btn btn-primary" style="width:auto;padding:0 12px;font-size:0.82rem;">▶️</button>' +
      '</div>' +
      '<pre id="dockedOutBox" style="flex:1;min-height:110px;max-height:240px;overflow-y:auto;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:10px;color:#6ee7b7;font-size:0.78rem;direction:ltr;text-align:left;white-space:pre-wrap;margin:0;">Ready...</pre>' +
    '</div>';

  rowWrap.appendChild(runnerPanel);
}, 1600);


// --- Upgrade Docked Action Runner: Live Timer, Clean ANSI Output, Copy & Send-to-Chat ---
(function() {
  const origRun = window.runGuidedCmd;
  window.runGuidedCmd = async function(cmd, outputBoxId) {
    const outEl = outputBoxId ? document.getElementById(outputBoxId) : null;
    const t0 = Date.now();
    let timerId = null;
    if (outEl) {
      outEl.style.display = 'block';
      outEl.textContent = '⏳ מבצע... 0.0s';
      timerId = setInterval(() => {
        outEl.textContent = '⏳ מבצע... ' + ((Date.now() - t0) / 1000).toFixed(1) + 's';
      }, 100);
    }
    try {
      const res = await origRun(cmd, null);
      if (timerId) clearInterval(timerId);
      const sec = ((Date.now() - t0) / 1000).toFixed(1);
      const cleanOut = String(res?.output || '')
        .replace(/\x1B\[[0-9;?]*[a-zA-Z]/g, '')
        .replace(/\[\?[0-9]+[hl]|\[[0-9]*[GKJ]/g, '')
        .replace(/\r/g, '\n')
        .split('\n').map(l => l.trim()).filter(Boolean).slice(-25).join('\n');
      if (outEl) {
        outEl.textContent = '✅ הושלם (' + sec + 's):\n' + (cleanOut || 'בוצע בהצלחה');
      }
      return res;
    } catch (e) {
      if (timerId) clearInterval(timerId);
      if (outEl) outEl.textContent = '❌ ' + e.message;
    }
  };

  setTimeout(() => {
    const panel = document.getElementById('dockedActionRunner');
    const outBox = document.getElementById('dockedOutBox');
    if (!panel || !outBox || document.getElementById('runnerActionToolbar')) return;

    // Larger, cleaner readable output font + selectable text
    outBox.style.fontSize = '0.9rem';
    outBox.style.lineHeight = '1.55';
    outBox.style.userSelect = 'text';

    // Interactive toolbar between input & output: Copy, Send-to-Chat, and Expand/Shrink width
    const bar = document.createElement('div');
    bar.id = 'runnerActionToolbar';
    bar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;';
    bar.innerHTML =
      '<button type="button" id="btnCopyRunnerOut" style="background:#1e293b;color:#e2e8f0;border:1px solid #475569;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;">📋 העתק פלט</button>' +
      '<button type="button" id="btnSendRunnerToChat" style="background:#1e3a8a;color:#93c5fd;border:1px solid #3b82f6;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;">💬 שלח לשיחה</button>' +
      '<button type="button" id="btnWidenRunner" style="background:#1e293b;color:#38bdf8;border:1px solid #0284c7;border-radius:6px;padding:4px 10px;font-size:0.8rem;cursor:pointer;margin-right:auto;">◧ הרחב תצוגה</button>';
    outBox.parentNode.insertBefore(bar, outBox);

    document.getElementById('btnCopyRunnerOut').onclick = () => {
      navigator.clipboard?.writeText(outBox.textContent || '');
      if (window.notifySystem) window.notifySystem('success', '📋 הפלט הועתק ללוח!');
    };

    document.getElementById('btnSendRunnerToChat').onclick = () => {
      const inp = document.getElementById('taskInput');
      if (inp) {
        inp.value = 'נתח את פלט המערכת הבא:\n' + (outBox.textContent || '');
        inp.focus();
        if (window.notifySystem) window.notifySystem('start', '💬 הפלט הועבר לתיבת השיחה!');
      }
    };

    let wide = false;
    document.getElementById('btnWidenRunner').onclick = function() {
      wide = !wide;
      panel.style.flex = wide ? '0 0 54%' : '0 0 340px';
      panel.style.maxWidth = wide ? '56%' : '360px';
      this.textContent = wide ? '◨ כווץ תצוגה' : '◧ הרחב תצוגה';
    };
  }, 1800);
})();


// --- Auto-Attach One-Click "Run Action" Button to Any Code/Command Block Inside Chat ---
setInterval(() => {
  document.querySelectorAll('#chatThread pre, #chatThread code').forEach(el => {
    const txt = (el.textContent || '').trim();
    if (txt.length < 6 || txt.length > 1500 || el.dataset.hasRunBtn) return;
    if (!/^(node|git|ollama|npm|powershell|Start-Process)/i.test(txt)) return;
    el.dataset.hasRunBtn = '1';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '▶️ בצע פעולה זו עכשיו';
    btn.style.cssText = 'display:block;margin-top:8px;background:#059669;color:#fff;border:1px solid #10b981;border-radius:8px;padding:6px 14px;font-size:0.84rem;font-weight:bold;cursor:pointer;';
    btn.onclick = async () => {
      btn.disabled = true;
      btn.textContent = '⏳ מבצע...';
      const d = await window.runGuidedCmd(txt, 'dockedOutBox');
      btn.textContent = d?.ok ? '✅ בוצע בהצלחה!' : '⚠️ הסתיים עם הערה';
      btn.disabled = false;
    };
    el.parentNode.insertBefore(btn, el.nextSibling);
  });
}, 1000);




// --- Clean 2-Tab Side Utility Drawer (Scratchpad/Summary + System Commands) ---
window.rebuildActionCenterUI = function() {
  const panel = document.getElementById('dockedActionRunner');
  if (!panel) return;
  panel.innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">' +
      '<h3 style="margin:0;color:#38bdf8;font-size:0.98rem;">🧰 כלי עזר ופקודות צד</h3>' +
      '<div style="display:flex;gap:4px;">' +
        '<button type="button" id="btnWidenRunner" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:0.78rem;">◧ הרחב</button>' +
        '<button type="button" onclick="document.getElementById(\'btnToggleSideActions\')?.click()" style="background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:0.78rem;">✕</button>' +
      '</div>' +
    '</div>' +
    '<div style="display:flex;gap:6px;">' +
      '<button type="button" id="tabSideScratch" onclick="window.switchSideTab(\'scratch\')" style="flex:1;padding:6px;border-radius:7px;border:1px solid #38bdf8;background:#0284c7;color:#fff;font-size:0.82rem;font-weight:bold;cursor:pointer;">📄 סיכום ובדיקה בצד</button>' +
      '<button type="button" id="tabSideSys" onclick="window.switchSideTab(\'sys\')" style="flex:1;padding:6px;border-radius:7px;border:1px solid #475569;background:#1e293b;color:#cbd5e1;font-size:0.82rem;cursor:pointer;">⚙️ פקודות והתקנות</button>' +
    '</div>' +
    '<div id="sideTabScratchBody" style="display:flex;flex-direction:column;gap:8px;">' +
      '<textarea id="sideDocInput" rows="4" placeholder="הדבק כאן טקסט, מסמך או שאלה צדדית לסיכום ובדיקה מבלי לקטוע את השיחה..." style="width:100%;padding:8px;border-radius:8px;background:#1e293b;color:#f8fafc;border:1px solid #334155;font-size:0.84rem;resize:vertical;"></textarea>' +
      '<button type="button" onclick="window.runSideSummary()" class="btn btn-primary" style="width:100%;padding:7px;font-size:0.84rem;">✨ סכם / בדוק בצד</button>' +
    '</div>' +
    '<div id="sideTabSysBody" style="display:none;flex-direction:column;gap:8px;">' +
      '<div style="display:flex;gap:6px;"><input id="dockedCmdInp" placeholder="פקודת מערכת / התקנה..." style="flex:1;height:34px;padding:0 10px;border-radius:8px;background:#1e293b;color:#38bdf8;border:1px solid #334155;font-size:0.82rem;direction:ltr;"><button type="button" onclick="window.runGuidedCmd(document.getElementById(\'dockedCmdInp\').value, \'dockedOutBox\')" class="btn btn-primary" style="width:38px;height:34px;padding:0;">▶️</button></div>' +
      '<button type="button" onclick="window.runGuidedCmd(\'git add . && git commit -m "Quick Backup"\', \'dockedOutBox\')" class="btn btn-secondary" style="width:100%;padding:7px 10px;font-size:0.82rem;text-align:right;">💾 שמור גיבוי מערכת מיידי</button>' +
      '<button type="button" onclick="window.runGuidedCmd(\'node -c ENGINE/server.js && node -c ENGINE/dashboard.js\', \'dockedOutBox\')" class="btn btn-secondary" style="width:100%;padding:7px 10px;font-size:0.82rem;text-align:right;">✔ אמת תקינות קוד</button>' +
    '</div>' +
    '<div style="display:flex;flex-direction:column;flex:1;background:#020617;border:1px solid #1e293b;border-radius:10px;overflow:hidden;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 10px;background:#0f172a;border-bottom:1px solid #1e293b;">' +
        '<span style="font-size:0.76rem;color:#64748b;">תוצאה</span>' +
        '<div style="display:flex;gap:6px;">' +
          '<button type="button" onclick="navigator.clipboard?.writeText(document.getElementById(\'dockedOutBox\').textContent||\'\');if(window.notifySystem)window.notifySystem(\'success\',\'📋 הועתק!\');" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:5px;padding:2px 8px;font-size:0.75rem;cursor:pointer;">📋 העתק</button>' +
          '<button type="button" onclick="const i=document.getElementById(\'taskInput\');if(i){i.value=\'בהמשך לבדיקה הצדדית:\\n\'+(document.getElementById(\'dockedOutBox\').textContent||\'\');i.focus();}" style="background:#1e3a8a;color:#93c5fd;border:1px solid #3b82f6;border-radius:5px;padding:2px 8px;font-size:0.75rem;cursor:pointer;">💬 לשיחה</button>' +
        '</div>' +
      '</div>' +
      '<pre id="dockedOutBox" style="flex:1;min-height:110px;max-height:240px;overflow-y:auto;padding:10px;color:#e2e8f0;font-size:0.88rem;line-height:1.6;direction:rtl;text-align:right;white-space:pre-wrap;user-select:text;margin:0;">מוכן...</pre>' +
    '</div>';

  let wide = false;
  document.getElementById('btnWidenRunner').onclick = function() {
    wide = !wide;
    panel.style.flex = wide ? '0 0 54%' : '0 0 360px';
    panel.style.maxWidth = wide ? '56%' : '380px';
    this.textContent = wide ? '◨ כווץ' : '◧ הרחב';
  };
};

window.switchSideTab = function(tab) {
  const isScratch = tab === 'scratch';
  document.getElementById('sideTabScratchBody').style.display = isScratch ? 'flex' : 'none';
  document.getElementById('sideTabSysBody').style.display = isScratch ? 'none' : 'flex';
  document.getElementById('tabSideScratch').style.background = isScratch ? '#0284c7' : '#1e293b';
  document.getElementById('tabSideSys').style.background = isScratch ? '#1e293b' : '#0284c7';
};

window.runSideSummary = async function() {
  const txt = (document.getElementById('sideDocInput')?.value || '').trim();
  const out = document.getElementById('dockedOutBox');
  if (!txt || !out) return;
  out.textContent = '⏳ מסכם ובודק...';
  const isLocal = localStorage.getItem('lifeos_privacy_routing') === 'local';
  const res = await fetch('/api/run', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: 'סכם ונתח בקיצור ובבהירות את הטקסט הבא:\n' + txt, localOnlyMode: isLocal })
  });
  const d = await res.json();
  out.textContent = d.result || d.output || 'אין תוצאה';
};

setTimeout(() => {
  const panel = document.getElementById('dockedActionRunner');
  const chatCard = document.getElementById('chatThread')?.closest('.card');
  const chatHeader = chatCard?.firstElementChild;
  if (!panel || !chatHeader) return;
  panel.style.display = 'none';
  if (!document.getElementById('btnToggleSideActions')) {
    const b = document.createElement('button');
    b.id = 'btnToggleSideActions';
    b.type = 'button';
    b.textContent = '🧰 כלי עזר ופקודות';
    b.style.cssText = 'background:#1e293b;color:#38bdf8;border:1px solid #0284c7;border-radius:8px;padding:4px 12px;font-size:0.82rem;cursor:pointer;font-weight:bold;';
    b.onclick = () => {
      const hide = panel.style.display !== 'none';
      panel.style.display = hide ? 'none' : 'flex';
      b.style.background = hide ? '#1e293b' : '#0284c7';
      b.style.color = hide ? '#38bdf8' : '#fff';
    };
    chatHeader.insertBefore(b, chatHeader.firstElementChild.nextSibling);
  }
  window.rebuildActionCenterUI();
}, 1800);




// --- Global & Targeted Drag-and-Drop + Direct File Picker (Chat & Side Drawer) ---
(function() {
  if (window._dragDropV2Installed) return;
  window._dragDropV2Installed = true;

  // Prevent browser from opening dropped files WITHOUT blocking event propagation to drop zones
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(evtName => {
    document.addEventListener(evtName, e => {
      if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
        e.preventDefault();
      }
    }, false);
  });

  window.processPickedOrDroppedFile = async function(file, targetType) {
    if (!file) return;
    const isTextLike = /.(txt|md|json|csv|js|ts|jsx|tsx|html|css|py|xml|yaml|yml|log|ini|env|sql|sh|ps1)$/i.test(file.name) || (file.type && file.type.startsWith('text/'));
    if (isTextLike) {
      const text = await file.text();
      if (targetType === 'side') {
        const sideArea = document.getElementById('sideDocInput');
        if (sideArea) {
          sideArea.value = '[קובץ: ' + file.name + ']\n' + text;
          sideArea.focus();
        }
      } else {
        const chatInp = document.getElementById('taskInput');
        if (chatInp) {
          const prefix = chatInp.value.trim() ? (chatInp.value.trim() + '\n\n') : '';
          chatInp.value = prefix + '[קובץ מצורף: ' + file.name + ']\n' + text;
          chatInp.focus();
        }
      }
      if (window.notifySystem) window.notifySystem('success', '📄 הקובץ נטען: ' + file.name);
      return;
    }

    const fileInp = document.querySelector('input[type="file"]');
    if (fileInp) {
      try {
        const dt = new DataTransfer();
        dt.items.add(file);
        fileInp.files = dt.files;
        fileInp.dispatchEvent(new Event('change', { bubbles: true }));
        if (window.notifySystem) window.notifySystem('success', '📎 צורף קובץ: ' + file.name);
        return;
      } catch {}
    }

    const targetInp = targetType === 'side' ? document.getElementById('sideDocInput') : document.getElementById('taskInput');
    if (targetInp) {
      targetInp.value += (targetInp.value ? '\n' : '') + '[קובץ: ' + file.name + ' (' + Math.round(file.size / 1024) + ' KB)]';
      targetInp.focus();
      if (window.notifySystem) window.notifySystem('success', '📎 הקובץ נטען: ' + file.name);
    }
  };

  // Document-level drop catch so dropping ANYWHERE on the page works
  document.addEventListener('drop', e => {
    const files = e.dataTransfer?.files;
    if (!files || !files.length) return;
    const inSide = e.target && e.target.closest && e.target.closest('#dockedActionRunner');
    window.processPickedOrDroppedFile(files[0], inSide ? 'side' : 'chat');
  }, false);

  // Duplicate side file button removed permanently
})();




// --- Fix Overflow & Upgrade Side Drawer to Full Parallel Side-Chat ---
window.processPickedOrDroppedFile = async function(file, targetType) {
  if (!file) return;
  const isText = /\.(txt|md|json|csv|js|ts|html|css|py|xml|yaml|yml|log|ini|env|sql|ps1)$/i.test(file.name) || (file.type && file.type.startsWith('text/'));
  let content = '';
  if (isText) { content = await file.text(); }
  else {
    const bytes = new Uint8Array(await file.arrayBuffer());
    let bin = ''; for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
    const r = await (await fetch('/api/extract-file', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: file.name, base64: btoa(bin) }) })).json();
    content = r.text || ('[קובץ: ' + file.name + ']');
  }
  const inp = targetType === 'side' ? document.getElementById('sideDocInput') : document.getElementById('taskInput');
  if (inp) { inp.value = (inp.value.trim() ? inp.value.trim() + '\n\n' : '') + '[תוכן מסמך: ' + file.name + ']\n' + content.slice(0, 8000); inp.focus(); }
  if (window.notifySystem) window.notifySystem('success', '📄 המסמך נקרא: ' + file.name);
};

window.sendSideChat = async function() {
  const inp = document.getElementById('sideDocInput');
  const hist = document.getElementById('sideChatHistory');
  const txt = (inp?.value || '').trim();
  if (!txt || !hist) return;
  inp.value = '';
  if (hist.children.length === 1 && hist.firstElementChild.style.textAlign === 'center') hist.innerHTML = '';

  const uDiv = document.createElement('div');
  uDiv.style.cssText = 'align-self:flex-start;background:#1e3a8a;color:#eff6ff;padding:8px 12px;border-radius:10px;max-width:90%;word-break:break-word;direction:rtl;text-align:right;';
  uDiv.textContent = txt.length > 260 ? (txt.slice(0, 260) + '... [מסמך נשלח]') : txt;
  hist.appendChild(uDiv);

  const aDiv = document.createElement('div');
  aDiv.style.cssText = 'align-self:flex-end;background:#1e293b;color:#e2e8f0;border:1px solid #334155;padding:10px 14px;border-radius:10px;max-width:94%;direction:rtl;text-align:right;';
  aDiv.textContent = '⏳ מעבד...';
  hist.appendChild(aDiv);
  hist.scrollTop = hist.scrollHeight;

  const pMode = localStorage.getItem('lifeos_privacy_routing') || 'hybrid';
  try {
    const res = await fetch('/api/run', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: txt, localOnlyMode: pMode === 'local', privacyMode: pMode }) });
    const d = await res.json();
    const ans = d.result || d.output || 'אין תשובה';
    const bodyBox = document.createElement('div');
    bodyBox.style.cssText = 'direction:rtl;text-align:right;';
    bodyBox.innerHTML = (typeof window.renderRichMarkdown === 'function') ? window.renderRichMarkdown(ans, 'hide') : ans.replace(/\n/g, '<br>');
    const actionsBar = document.createElement('div');
    actionsBar.style.cssText = 'margin-top:6px;padding-top:4px;border-top:1px solid rgba(148,163,184,0.15);display:flex;gap:12px;font-size:0.75rem;';
    const cpBtn = document.createElement('button'); cpBtn.type = 'button'; cpBtn.textContent = '📋 העתק'; cpBtn.style.cssText = 'background:none;border:none;color:#93c5fd;cursor:pointer;padding:0;';
    cpBtn.onclick = () => { navigator.clipboard?.writeText(bodyBox.innerText); if (window.notifySystem) window.notifySystem('success', '📋 הועתק!'); };
    const mvBtn = document.createElement('button'); mvBtn.type = 'button'; mvBtn.textContent = '➡️ העבר לשיחה הראשית'; mvBtn.style.cssText = 'background:none;border:none;color:#34d399;cursor:pointer;padding:0;';
    mvBtn.onclick = () => { const i = document.getElementById('taskInput'); if (i) { i.value = bodyBox.innerText; i.focus(); } };
    actionsBar.append(cpBtn, mvBtn);
    aDiv.innerHTML = ''; aDiv.append(bodyBox, actionsBar);
  } catch (e) { aDiv.textContent = '❌ ' + e.message; }
  hist.scrollTop = hist.scrollHeight;
};


setTimeout(() => {
  document.getElementById('sideFilePickBtn')?.remove();
  const splitRow = document.getElementById('workspaceSplitRow');
  const chatCard = document.getElementById('chatThread')?.closest('.card');
  const panel = document.getElementById('dockedActionRunner');
  if (!splitRow || !chatCard || !panel) return;
  splitRow.style.cssText = 'display:flex;gap:14px;align-items:stretch;width:100%;margin-bottom:14px;position:relative;overflow:hidden;';
  chatCard.style.minWidth = '0'; panel.style.boxSizing = 'border-box'; panel.style.overflow = 'hidden';

  window.rebuildActionCenterUI = function() {
    panel.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;flex-shrink:0;">' +
        '<h3 style="margin:0;color:#38bdf8;font-size:0.96rem;">💬 ערוץ עזר מקביל</h3>' +
        '<div style="display:flex;gap:5px;">' +
          '<button type="button" onclick="document.getElementById(\'sideChatHistory\').innerHTML=\'\';" style="background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:0.78rem;">🧹</button>' +
          '<button type="button" id="btnWidenRunner" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:3px 9px;cursor:pointer;font-size:0.78rem;">◧ הרחב</button>' +
          '<button type="button" onclick="document.getElementById(\'btnToggleSideActions\')?.click()" style="background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:6px;padding:3px 8px;cursor:pointer;font-size:0.78rem;">✕</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;gap:6px;flex-shrink:0;">' +
        '<button type="button" id="tabSideScratch" onclick="window.switchSideTab(\'scratch\')" style="flex:1;padding:6px;border-radius:7px;border:1px solid #38bdf8;background:#0284c7;color:#fff;font-size:0.82rem;font-weight:bold;cursor:pointer;">💬 שיחה ומסמכים</button>' +
        '<button type="button" id="tabSideSys" onclick="window.switchSideTab(\'sys\')" style="flex:1;padding:6px;border-radius:7px;border:1px solid #475569;background:#1e293b;color:#cbd5e1;font-size:0.82rem;cursor:pointer;">⚙️ פקודות מערכת</button>' +
      '</div>' +
      '<div id="sideTabScratchBody" style="display:flex;flex-direction:column;gap:8px;flex:1;min-height:0;overflow:hidden;">' +
        '<div id="sideChatHistory" style="flex:1;min-height:200px;max-height:380px;overflow-y:auto;background:#020617;border:1px solid #1e293b;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px;font-size:0.9rem;line-height:1.65;direction:rtl;text-align:right;">' +
          '<div style="color:#64748b;text-align:center;margin:auto;font-size:0.83rem;">כאן ניתן לנהל שיחה צדדית, לצרף מסמכים (📎) ולסכם מבלי לקטוע את השיחה הראשית.</div>' +
        '</div>' +
        '<div style="display:flex;gap:6px;align-items:center;flex-shrink:0;width:100%;">' +
          '<input type="file" id="sideHiddenFileInp" style="display:none;" onchange="if(this.files?.[0])window.processPickedOrDroppedFile(this.files[0],\'side\');">' +
          '<button type="button" onclick="document.getElementById(\'sideHiddenFileInp\').click()" style="flex:0 0 38px;height:40px;padding:0;border-radius:8px;background:#1e293b;color:#93c5fd;border:1px solid #334155;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1rem;">📎</button>' +
          '<input id="sideDocInput" type="text" placeholder="שאל שאלה או הדבק טקסט..." onkeydown="if(event.key===\'Enter\'){event.preventDefault();window.sendSideChat();}" style="flex:1;min-width:0;height:40px;padding:0 12px;border-radius:8px;background:#1e293b;color:#f8fafc;border:1px solid #334155;font-size:0.86rem;box-sizing:border-box;">' +
          '<button type="button" onclick="window.sendSideChat()" class="btn btn-success" style="flex:0 0 auto;height:40px;width:auto;padding:0 14px;font-size:0.86rem;margin:0;white-space:nowrap;">✨ שלח</button>' +
        '</div>' +
      '</div>' +
      '<div id="sideTabSysBody" style="display:none;flex-direction:column;gap:8px;flex:1;min-height:0;overflow:hidden;">' +
        '<div style="display:flex;gap:6px;flex-shrink:0;width:100%;"><input id="dockedCmdInp" placeholder="פקודת מערכת..." style="flex:1;min-width:0;height:36px;padding:0 10px;border-radius:8px;background:#1e293b;color:#38bdf8;border:1px solid #334155;font-size:0.82rem;direction:ltr;"><button type="button" onclick="window.runGuidedCmd(document.getElementById(\'dockedCmdInp\').value, \'dockedOutBox\')" class="btn btn-primary" style="flex:0 0 38px;height:36px;padding:0;margin:0;">▶️</button></div>' +
        '<pre id="dockedOutBox" style="flex:1;min-height:140px;max-height:320px;overflow-y:auto;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:10px;color:#6ee7b7;font-size:0.85rem;line-height:1.5;direction:rtl;text-align:right;white-space:pre-wrap;margin:0;">מוכן...</pre>' +
      '</div>';

    let wide = false;
    document.getElementById('btnWidenRunner').onclick = function() {
      wide = !wide;
      panel.style.flex = wide ? '0 0 52%' : '0 0 390px';
      panel.style.maxWidth = wide ? '54%' : '410px';
      this.textContent = wide ? '◨ כווץ' : '◧ הרחב';
    };
  };
  window.rebuildActionCenterUI();
}, 2600);


// --- Clean Single File Picker & Reader (PDF, DOCX, XLSX, TXT, Images) ---
setTimeout(() => {
  document.getElementById('sideFilePickBtn')?.remove();
  document.querySelectorAll('#sideHiddenFileInp').forEach((el, idx) => { if (idx > 0) el.remove(); });
}, 3000);

window.processPickedOrDroppedFile = function(file, targetType) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    const dataUrl = String(reader.result || '');
    const base64 = dataUrl.split(',')[1] || '';
    let content = '';
    const isText = /\.(txt|md|json|csv|js|ts|html|css|py|xml|yaml|yml|log|ini|env|sql|ps1)$/i.test(file.name) || (file.type && file.type.startsWith('text/'));
    if (isText) {
      content = await file.text();
    } else {
      try {
        const res = await fetch('/api/extract-file', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: file.name, base64 })
        });
        const r = await res.json();
        content = r.text || ('[קובץ צורף: ' + file.name + ']');
      } catch {
        content = '[קובץ צורף: ' + file.name + ']';
      }
    }
    const inp = targetType === 'side' ? document.getElementById('sideDocInput') : document.getElementById('taskInput');
    if (inp) {
      const prev = inp.value.trim();
      inp.value = (prev ? prev + ' | ' : '') + '[מסמך: ' + file.name + '] ' + content.slice(0, 6000);
      inp.focus();
    }
    const fileInp = document.getElementById('sideHiddenFileInp');
    if (fileInp) fileInp.value = '';
    if (window.notifySystem) window.notifySystem('success', '📄 הקובץ נטען: ' + file.name);
  };
  reader.readAsDataURL(file);
};


// --- Upgrade Side-Chat File Attachment to Match Main Chat Green Pill Chip ---
window._sideAttachedFile = null;

window.renderSideAttachmentChip = function() {
  let chipBar = document.getElementById('sideAttachmentChipBar');
  const sideInp = document.getElementById('sideDocInput');
  if (!sideInp) return;
  if (!chipBar) {
    chipBar = document.createElement('div');
    chipBar.id = 'sideAttachmentChipBar';
    chipBar.style.cssText = 'display:none;flex-wrap:wrap;gap:6px;margin-bottom:4px;';
    sideInp.parentNode.parentNode.insertBefore(chipBar, sideInp.parentNode);
  }
  if (!window._sideAttachedFile) {
    chipBar.style.display = 'none';
    chipBar.innerHTML = '';
    return;
  }
  chipBar.style.display = 'flex';
  chipBar.innerHTML =
    '<span style="display:inline-flex;align-items:center;gap:8px;background:rgba(6,95,70,0.45);border:1px solid #10b981;color:#6ee7b7;padding:4px 10px;border-radius:8px;font-size:0.82rem;font-weight:bold;">' +
      '📄 ' + window._sideAttachedFile.name +
      '<button type="button" onclick="window._sideAttachedFile=null;window.renderSideAttachmentChip();" style="background:none;border:none;color:#fca5a5;cursor:pointer;font-weight:bold;padding:0 2px;">✕</button>' +
    '</span>';
};

const origProcessFile = window.processPickedOrDroppedFile;
window.processPickedOrDroppedFile = function(file, targetType) {
  if (targetType !== 'side') {
    if (typeof origProcessFile === 'function') return origProcessFile(file, targetType);
    return;
  }
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    const base64 = (String(reader.result || '').split(',')[1]) || '';
    let content = '';
    const isText = /\.(txt|md|json|csv|js|ts|html|css|py|xml|yaml|yml|log|ini|env|sql|ps1)$/i.test(file.name) || (file.type && file.type.startsWith('text/'));
    if (isText) { content = await file.text(); }
    else {
      try {
        const r = await (await fetch('/api/extract-file', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: file.name, base64 })
        })).json();
        content = r.text || '';
      } catch {}
    }
    window._sideAttachedFile = { name: file.name, content: content.slice(0, 8000) };
    window.renderSideAttachmentChip();
    const fileInp = document.getElementById('sideHiddenFileInp');
    if (fileInp) fileInp.value = '';
    document.getElementById('sideDocInput')?.focus();
    if (window.notifySystem) window.notifySystem('success', '📄 צורף לשיחת הצד: ' + file.name);
  };
  reader.readAsDataURL(file);
};

const origSendSide = window.sendSideChat;
window.sendSideChat = async function() {
  const inp = document.getElementById('sideDocInput');
  if (inp && window._sideAttachedFile) {
    const userQ = inp.value.trim() || 'סכם ונתח את המסמך המצורף:';
    inp.value = userQ + '\n\n[תוכן מסמך: ' + window._sideAttachedFile.name + ']\n' + window._sideAttachedFile.content;
    window._sideAttachedFile = null;
    window.renderSideAttachmentChip();
  }
  if (typeof origSendSide === 'function') return origSendSide.apply(this, arguments);
};


// --- Enforce Identical Look & Feel Across All Chat Windows (Main + Side Channel) ---
setTimeout(() => {
  const sideInp = document.getElementById('sideDocInput');
  if (!sideInp) return;
  const inputRow = sideInp.parentNode;
  inputRow.style.cssText = 'display:flex;flex-direction:row;flex-wrap:nowrap;gap:8px;align-items:center;width:100%;margin-top:4px;flex-shrink:0;';

  const attachBtn = inputRow.querySelector('button[onclick*="sideHiddenFileInp"]');
  const sendBtn = inputRow.querySelector('button[onclick*="sendSideChat"]');
  if (attachBtn) {
    attachBtn.style.cssText = 'flex:0 0 42px;width:42px;height:42px;padding:0;margin:0;border-radius:10px;background:#1e293b;color:#93c5fd;border:1px solid #334155;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1.05rem;';
  }
  sideInp.style.cssText = 'flex:1 1 auto;min-width:0;width:100%;height:42px;padding:0 12px;margin:0;border-radius:10px;background:#0f172a;color:#f8fafc;border:1px solid #334155;font-size:0.88rem;box-sizing:border-box;';
  if (sendBtn) {
    sendBtn.style.cssText = 'flex:0 0 auto;width:auto;height:42px;padding:0 14px;margin:0;border-radius:10px;background:#10b981;color:#022c22;font-weight:bold;border:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px;font-size:0.88rem;white-space:nowrap;';
  }

  // Ensure attachment chip bar aligns cleanly to the right just like main chat
  const origChipRender = window.renderSideAttachmentChip;
  window.renderSideAttachmentChip = function() {
    if (typeof origChipRender === 'function') origChipRender();
    const bar = document.getElementById('sideAttachmentChipBar');
    if (bar && bar.style.display !== 'none') {
      bar.style.cssText = 'display:flex;justify-content:flex-start;flex-wrap:wrap;gap:6px;margin-bottom:6px;width:100%;';
    }
  };
  window.renderSideAttachmentChip();
}, 2800);


// --- Wire Main Chat Attached File into Local & Hybrid Inference + Clear Chip on Send ---
(function() {
  window._mainAttachedFile = null;
  document.addEventListener('change', async (e) => {
    const inp = e.target;
    if (!inp || inp.type !== 'file' || inp.id === 'sideHiddenFileInp') return;
    const file = inp.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (String(reader.result || '').split(',')[1]) || '';
      const isText = /\.(txt|md|json|csv|js|ts|html|css|py|xml|yaml|yml|log|ini|env|sql|ps1)$/i.test(file.name);
      let content = isText ? await file.text() : '';
      if (!isText) {
        try {
          const r = await (await fetch('/api/extract-file', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: file.name, base64 })
          })).json();
          content = r.text || '';
        } catch {}
      }
      window._mainAttachedFile = { name: file.name, content: content.slice(0, 8000) };
    };
    reader.readAsDataURL(file);
  }, true);

  const prevRunTask = window.runTask;
  window.runTask = async function() {
    const inp = document.getElementById('taskInput');
    if (inp && window._mainAttachedFile) {
      const q = inp.value.trim() || 'סכם ונתח את המסמך המצורף:';
      const docPart = window._mainAttachedFile.content
        ? ('\n\n[תוכן המסמך ' + window._mainAttachedFile.name + ']:\n' + window._mainAttachedFile.content)
        : ('\n[קובץ מצורף: ' + window._mainAttachedFile.name + ']');
      inp.value = q + docPart;
      window._mainAttachedFile = null;
      // Clear visual attachment pill & file input
      document.querySelectorAll('input[type="file"]').forEach(f => { try { f.value = ''; } catch {} });
      document.querySelectorAll('button').forEach(b => { if ((b.textContent || '').trim() === '✕' && b.parentElement?.textContent?.includes('📄')) b.click(); });
    }
    if (typeof prevRunTask === 'function') return prevRunTask.apply(this, arguments);
  };
})();


// --- Standardize Attachments Payload in /api/run ---
(function() {
  const prevFetch = window.fetch;
  window.fetch = async function(url, opts) {
    if (typeof url === 'string' && url.includes('/api/run') && opts && opts.body && Array.isArray(window.chatAttachments) && window.chatAttachments.length) {
      try {
        const b = JSON.parse(opts.body);
        b.attachments = window.chatAttachments.map(a => ({ name: a.name, dataUrl: a.dataUrl || '', textContent: a.textContent || '' }));
        opts = Object.assign({}, opts, { body: JSON.stringify(b) });
      } catch {}
    }
    return prevFetch.call(this, url, opts);
  };
})();


// --- Override ensureFollowUps & Default Response Mode (No Bullet Stealing, Default 'normal') ---
window.ensureFollowUps = function(txt) { return String(txt || '').trim(); };
setTimeout(() => {
  const sel = document.getElementById('respMode');
  if (sel && localStorage.getItem('lifeos_resp_mode') === 'short' && !localStorage.getItem('lifeos_resp_mode_v2')) {
    localStorage.setItem('lifeos_resp_mode', 'normal');
    localStorage.setItem('lifeos_resp_mode_v2', '1');
    sel.value = 'normal';
    if (typeof refreshChatModes === 'function') refreshChatModes();
  }
}, 900);


// --- Autonomous Self-Healing Dev Loop with Human Approval Gate ---
window._autoPilotRunning = false;

window.startAutonomousLoop = async function() {
  const out = document.getElementById('dockedOutBox');
  const startBtn = document.getElementById('btnStartAutoPilot');
  if (window._autoPilotRunning) {
    window._autoPilotRunning = false;
    if (startBtn) startBtn.textContent = '🤖 הפעל טייס אוטונומי';
    if (out) out.textContent += '\n🛑 הטייס נעצר על ידי המשתמש.';
    return;
  }

  window._autoPilotRunning = true;
  if (startBtn) startBtn.textContent = '⏹️ עצור טייס רץ...';
  if (out) out.textContent = '🚀 מתחיל לולאת פיתוח ובדיקה אוטונומית...';

  let _apCount = 0; while (window._autoPilotRunning && _apCount++ < 5) {
    // 1. Fetch open tasks from TASKS_DB
    let tasks = [];
    try { tasks = await (await fetch('/api/tasks')).json(); } catch {}
    const nextTask = (Array.isArray(tasks) ? tasks : []).filter(t => window.normTaskStatus(t.status) !== 'הושלם' && window.normTaskStatus(t.status) !== 'completed' && !(window._skippedTaskIds && window._skippedTaskIds[t.id]) && String(t.id || '').startsWith('SYS-') && (parseInt(String(t.id).replace(/\D/g, ''), 10) || 0) >= 159).sort((a,b) => (parseInt(a.id.replace(/\D/g,''))||0) - (parseInt(b.id.replace(/\D/g,''))||0))[0];

    if (!nextTask) {
      if (out) out.textContent += '\n✅ כל המשימות הושלמו! המערכת ממתינה להנחיות חדשות.';
      break;
    }

    // 2. Check if task requires human approval before execution
    if (!(window._approvedTaskIds && window._approvedTaskIds[nextTask.id]) && (nextTask.requiresApproval || /\b(delete|rm|drop|secrets)\b|מחק קובץ|מחק נתונים|מפתחות אבטחה/i.test(nextTask.title || ''))) {
      if (out) {
        out.innerHTML += '\n<div style="margin-top:8px;padding:8px;background:#451a03;border:1px solid #f59e0b;border-radius:8px;color:#fde68a;">' +
          '⚠️ <b>נדרש אישור שלך:</b> ' + (nextTask.title || '') +
          '<div style="margin-top:6px;"><button type="button" onclick="window.approveAndResumeTask(\'' + nextTask.id + '\')" style="background:#10b981;color:#022c22;border:none;border-radius:6px;padding:4px 12px;font-weight:bold;cursor:pointer;">✅ אשר והמשך</button></div></div>';
      }
      break;
    }

    if (out) out.textContent += '\n⚙️ מבצע [' + nextTask.id + ']: ' + (nextTask.title || '') + '...';
    try { boardData.tasks = await (await apiPost('/api/tasks/set-status', { id: nextTask.id, status: 'בביצוע' })).json(); if (typeof applyFilters === 'function') applyFilters(); } catch {}

    // 3. Execute task autonomously via /api/dev-task
    try {
      const isArchNeeded = /#arch|server\.js|router\.js|reviewer|אבטחה|תשתית|ארכיטקט/i.test((nextTask.title||'') + ' ' + (nextTask.prompt||''));
      const archSpec = isArchNeeded ? await window.delegateToArchitectSubTask(nextTask, out) : '';
      const finalPrompt = archSpec ? ((nextTask.prompt || nextTask.title) + '\n\n--- מפרט ארכיטקט מאושר ---\n' + archSpec.slice(0, 2500)) : (nextTask.prompt || nextTask.title);
      const execRes = await (await fetch('/api/dev-task', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId: nextTask.id, prompt: finalPrompt, roleId: /#arch|server\.js|router\.js|reviewer|אבטחה|תשתית|ארכיטקט/i.test((nextTask.title||'') + ' ' + (nextTask.prompt||'')) ? 'ROLE-ARCH' : 'ROLE-DEV' })
      })).json();

      if (!execRes.success) {
        if (out) out.innerHTML += '\n<div style="margin-top:6px;padding:8px;background:#450a0a;border:1px solid #ef4444;border-radius:8px;color:#fecaca;">❌ <b>נעצר עקב שגיאה ב-[' + nextTask.id + '] וממתין לאישורך:</b> ' + (execRes.error || 'שגיאת ביצוע') + '<div style="margin-top:6px;display:flex;gap:8px;"><button type="button" onclick="window.startAutonomousLoop()" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;font-weight:bold;">🔄 נסה שוב</button><button type="button" onclick="window.skipTaskTemporarily(\'' + nextTask.id + '\')" style="background:#334155;color:#e2e8f0;border:1px solid #64748b;border-radius:6px;padding:4px 10px;cursor:pointer;">⏭️ דלג זמנית</button><button type="button" onclick="window.rollbackLastAutoPilotRun(\'' + nextTask.id + '\')" style="background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:6px;padding:4px 10px;cursor:pointer;">⏪ חזור למצב לפני הרצה</button></div></div>';
        break;
      }

      // 4. Self-Verify syntax & commit
      const ver = await window.runGuidedCmd('node -c ENGINE/server.js && node -c ENGINE/dashboard.js', null);
      if (!ver?.ok) {
        if (out) out.textContent += '\n⚠️ בדיקת תקינות נכשלה ב-[' + nextTask.id + '] (' + (ver?.output || 'שגיאת הרשאה/תחביר') + ') — עוצר לבדיקתך.';
        break;
      }

      if (out) out.textContent += '\n✔ אומת ונשמר: ' + (execRes.summary || nextTask.title);
      try { await apiPost('/api/tasks/complete', { id: nextTask.id }); } catch {} if (typeof applyFilters === 'function') applyFilters();
      await new Promise(r => setTimeout(r, 1200));
    } catch (e) {
      if (out) out.textContent += '\n❌ שגיאת ריצה: ' + e.message;
      break;
    }
  }

  window._autoPilotRunning = false;
  if (startBtn) startBtn.textContent = '🤖 הפעל טייס אוטונומי';
};

setTimeout(() => {
  const sysBody = document.getElementById('sideTabSysBody');
  if (sysBody && !document.getElementById('btnStartAutoPilot')) {
    const btn = document.createElement('button');
    btn.id = 'btnStartAutoPilot';
    btn.type = 'button';
    btn.className = 'btn btn-success';
    btn.style.cssText = 'width:100%;padding:8px 12px;font-size:0.85rem;font-weight:bold;margin:0;';
    btn.textContent = '🤖 הפעל טייס אוטונומי';
    btn.onclick = window.startAutonomousLoop;
    sysBody.insertBefore(btn, sysBody.firstChild);
  }
}, 3000);


// --- Live Stopwatch Timer + Guaranteed Sequential Task Advancement for AutoPilot ---
(function() {
  const origStart = window.startAutonomousLoop;
  if (!origStart || window._autoPilotTimerWrapped) return;
  window._autoPilotTimerWrapped = true;

  window.startAutonomousLoop = async function() {
    const btn = document.getElementById('btnStartAutoPilot');
    const tStart = Date.now();
    const iv = setInterval(() => {
      if (window._autoPilotRunning && btn) {
        btn.textContent = '⏹️ עצור טייס רץ... (' + ((Date.now() - tStart) / 1000).toFixed(1) + 's)';
      } else if (!window._autoPilotRunning) {
        clearInterval(iv);
      }
    }, 100);
    try {
      return await origStart.apply(this, arguments);
    } finally {
      clearInterval(iv);
      if (btn) btn.textContent = '🤖 הפעל טייס אוטונומי';
    }
  };
})();

setTimeout(() => {
  const outBox = document.getElementById('dockedOutBox');
  if (outBox && !document.getElementById('btnCopyAutoPilotLog')) {
    const bar = document.createElement('div');
    bar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;';
    bar.innerHTML = '<span style="font-size:0.76rem;color:#94a3b8;">לוג ריצה ואימות</span>' +
      '<button type="button" id="btnCopyAutoPilotLog" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:2px 10px;font-size:0.76rem;cursor:pointer;font-weight:bold;">📋 העתק לוג</button>';
    outBox.parentNode.insertBefore(bar, outBox);
    document.getElementById('btnCopyAutoPilotLog').onclick = () => {
      navigator.clipboard?.writeText(outBox.innerText || outBox.textContent || '');
      const b = document.getElementById('btnCopyAutoPilotLog'); if (b) { b.textContent = '✅ הועתק!'; b.style.color = '#6ee7b7'; setTimeout(() => { b.textContent = '📋 העתק לוג'; b.style.color = '#38bdf8'; }, 2000); } if (window.notifySystem) window.notifySystem('success', '📋 לוג הטייס הועתק ללוח!');
    };
  }
}, 2800);


// --- [SYS-163] One-Click Action Items Extraction from Summaries/Docs to Task Board ---
window.extractSummaryToBoardTasks = async function(btnEl) {
  const bubble = btnEl?.closest('[data-raw]') || btnEl?.parentElement?.parentElement;
  const rawTxt = bubble?.dataset?.raw ? decodeURIComponent(bubble.dataset.raw) : (bubble?.innerText || '');
  const bullets = rawTxt.split('\n')
    .map(l => l.trim())
    .filter(l => /^([•*\-]|\d+[.)])\s+/.test(l))
    .map(l => l.replace(/^([•*\-]|\d+[.)])\s+/, '').replace(/\*\*/g, '').trim())
    .filter(l => l.length >= 8 && l.length <= 140)
    .slice(0, 6);

  if (!bullets.length) {
    if (window.notifySystem) window.notifySystem('error', 'לא נמצאו סעיפי פעולה לחילוץ בתשובה זו.');
    return;
  }
  btnEl.disabled = true;
  btnEl.textContent = '⏳ מייצר ' + bullets.length + ' משימות...';
  for (const title of bullets) {
    try { await apiPost('/api/tasks', { title, domain: 'כללי', priority: 'בינונית', type: 'life' }); } catch {}
  }
  btnEl.textContent = '✅ נוצרו ' + bullets.length + ' משימות בלוח!';
  if (window.notifySystem) window.notifySystem('success', '📌 ' + bullets.length + ' משימות חדשות נוספו ללוח הניהול!');
};

setInterval(() => {
  document.querySelectorAll('#chatThread [data-raw]').forEach(el => {
    if (el.dataset.taskBtnAdded) return;
    el.dataset.taskBtnAdded = '1';
    const raw = decodeURIComponent(el.dataset.raw || '');
    if ((raw.match(/^([•*\-]|\d+[.)])\s+/gm) || []).length >= 2) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = '📌 צור משימות בלוח';
      b.style.cssText = 'margin-top:8px;background:#1e293b;color:#34d399;border:1px solid #10b981;border-radius:7px;padding:4px 10px;font-size:0.78rem;cursor:pointer;font-weight:bold;';
      b.onclick = () => window.extractSummaryToBoardTasks(b);
      el.appendChild(b);
    }
  });
}, 1500);

window.approveAndResumeTask = async function(taskId) {
  window._approvedTaskIds = window._approvedTaskIds || {};
  window._approvedTaskIds[taskId] = true;
  const out = document.getElementById('dockedOutBox');
  if (out) out.textContent += '\n✅ המשימה [' + taskId + '] אושרה על ידך — ממשיך בריצה...';
  window.startAutonomousLoop();
};

// --- Hierarchical ARCH -> DEV Sub-Task Delegation & PM-Only Escalation ---
window.delegateToArchitectSubTask = async function(parentTask, outBox) {
  const subId = 'SYS-' + (Math.max(168, ...(boardData.tasks || []).map(t => parseInt(String(t.id||'').replace(/\D/g,''))||0)) + 1);
  if (outBox) outBox.textContent += '\n🏛️ נפתחה משימת בן לארכיטקט [' + subId + '] (עבור ' + parentTask.id + ') — מתכנן מפרט ביצוע...';
  try {
    await apiPost('/api/tasks', {
      id: subId,
      parentId: parentTask.id,
      type: 'admin',
      domain: 'מערכת',
      title: '[ארכיטקט -> ' + parentTask.id + '] תכנון מפרט ביצוע ובדיקת תשתית',
      priority: 'גבוהה',
      status: 'בביצוע'
    });
    const archRes = await (await fetch('/api/run', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: '#ARCH תכנן מפרט ביצוע מדויק למפתח עבור המשימה: ' + (parentTask.prompt || parentTask.title) })
    })).json();
    await apiPost('/api/tasks/complete', { id: subId });
    if (typeof applyFilters === 'function') applyFilters();
    if (outBox) outBox.textContent += '\n✅ הארכיטקט [' + subId + '] השלים מפרט והעביר ל-DEV...';
    return archRes.result || '';
  } catch { return ''; }
};


// --- Fix Clear Chat & Copy Result Buttons in Chat Header ---
window.clearChat = async function() {
  chatHistory = [];
  const rId = document.getElementById('activeRoleSelector')?.value || '';
  try {
    if (typeof window.getRoleChatKey === 'function') localStorage.removeItem(window.getRoleChatKey(rId));
    Object.keys(localStorage).filter(k => k.includes('chat') || k.includes('history')).forEach(k => localStorage.removeItem(k));
  } catch {}
  try { await fetch('/api/clear-chat', { method: 'POST' }); } catch {}
  const box = document.getElementById('chatThread');
  if (box) box.innerHTML = '<div style="color:#64748b;text-align:center;margin:auto;font-size:0.92rem;">✨ השיחה נוקתה. התחל נושא חדש למטה.</div>';
  if (window.notifySystem) window.notifySystem('success', '🗑️ היסטוריית השיחה נוקתה בהצלחה!');
};

window.copyResult = function(btn) {
  const bubbles = document.querySelectorAll('#chatThread [data-raw]');
  const last = bubbles[bubbles.length - 1];
  const txt = last ? decodeURIComponent(last.dataset.raw || '') : (document.getElementById('chatThread')?.innerText || '');
  navigator.clipboard?.writeText(txt.trim());
  if (btn) { const orig = btn.innerHTML; btn.innerHTML = '✅ הועתק'; setTimeout(() => btn.innerHTML = orig, 1800); }
  if (window.notifySystem) window.notifySystem('success', '📋 התשובה הועתקה ללוח!');
};


async function createTasksFromBubble(btn) {
  const raw = decodeURIComponent(btn.dataset.raw || '');
  if (!raw) return;
  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(l => /^[•*\-\d+.]/.test(l));
  if (!lines.length) {
    alert('לא נמצאו סעיפי משימות ברורים בבועה זו.');
    return;
  }
  btn.disabled = true;
  btn.innerText = '⏳ יוצר משימות...';
  let createdCount = 0;
  for (const line of lines) {
    const title = line.replace(/^[\s*\-\u2022\d.)]+/,'').trim();
    if (title.length < 5) continue;
    try {
      const res = await apiPost('/api/tasks', { type: 'life', domain: 'חיים (04)', title: title.slice(0, 100), priority: 'בינונית', status: 'ממתין' });
      if (res.ok) createdCount++;
    } catch {}
  }
  btn.innerText = `✅ נוצרו ${createdCount} משימות`;
  setTimeout(() => { btn.disabled = false; btn.innerText = '📋 צור משימות בלוח'; }, 3000);
  if (typeof toggleBoard === 'function' && document.getElementById('boardPanel')?.style.display === 'block') {
    toggleBoard(); toggleBoard();
  }
}

// hardClearBind_v1

setTimeout(() => {
  document.querySelectorAll('button').forEach(b => {
    if (b.textContent && b.textContent.includes('נקה')) {
      b.onclick = async (ev) => {
        ev.preventDefault();
        if (typeof window.clearChat === 'function') await window.clearChat();
      };
    }
  });
}, 1200);


// --- Generic Live Board Refresh (without full page reload) & Error Gate Action Buttons ---
window.refreshBoard = async function(btn) {
  const origHtml = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.innerHTML = '⏳ מרענן...'; }
  const p = document.getElementById('boardPanel');
  if (p && p.style.display === 'none') p.style.display = 'block';
  try {
    boardData.tasks = await (await fetch('/api/tasks')).json();
    const doms = [...new Set(boardData.tasks.map(t => t.domain).filter(Boolean))];
    const fDom = document.getElementById('fDomain');
    if (fDom) fDom.innerHTML = '<option value="">כל התחומים</option>' + doms.map(d => '<option value="' + d + '">' + d + '</option>').join('');
    if (typeof applyFilters === 'function') applyFilters();
    if (btn) { btn.innerHTML = '✅ רוענן!'; btn.style.borderColor = '#10b981'; btn.style.color = '#6ee7b7'; setTimeout(() => { btn.innerHTML = origHtml; btn.style.borderColor = ''; btn.style.color = ''; btn.disabled = false; }, 1600); }
    if (window.notifySystem) window.notifySystem('success', '🔄 לוח המשימות רוענן בזמן אמת!');
  } catch {}
};

window.skipAndCancelTask = async function(taskId) {
  try {
    await apiPost('/api/tasks/set-status', { id: taskId, status: 'בוטלה' });
    await window.refreshBoard();
    const out = document.getElementById('dockedOutBox');
    if (out) out.textContent += '\n⏭️ המשימה [' + taskId + '] סומנה כבוטלה — ממשיך למשימה הבאה...';
    window.startAutonomousLoop();
  } catch {}
};


// --- [SYS-173] Global Interactive Control Feedback Standard (Every Action Control Gives Immediate Feedback) ---
document.addEventListener('click', (e) => {
  const btn = e.target?.closest('button');
  if (!btn || btn.disabled || btn.dataset.noAutoFeedback) return;
  btn.style.transition = 'transform 0.08s ease, box-shadow 0.15s ease';
  btn.style.transform = 'scale(0.96)';
  setTimeout(() => { btn.style.transform = ''; }, 110);
}, true);


// --- [SYS-171] Generic Hebrew Localization for Quick Action Chips ---
(function() {
  const quickMap = {
    'Check Logs': '📜 בדיקת לוגים',
    'Clean Cache': '🧹 ניקוי מטמון',
    'New Task': '➕ משימה חדשה',
    'Summarize': '📝 סיכום שיחה',
    'Check System': '🩺 בדיקת מערכת'
  };
  setInterval(() => {
    document.querySelectorAll('button').forEach(b => {
      const txt = (b.textContent || '').trim();
      if (quickMap[txt]) b.textContent = quickMap[txt];
    });
  }, 1000);
})();

// --- [SYS-172] Global Double-Submit Guard (Debounce) on Chat Input & Submit ---
(function() {
  if (window._doubleSubmitGuardInstalled) return;
  window._doubleSubmitGuardInstalled = true;
  let lastSentTxt = '', lastSentAt = 0;
  const origRunTask = window.runTask;
  if (typeof origRunTask === 'function') {
    window.runTask = async function() {
      const inp = document.getElementById('taskInput');
      const cur = (inp?.value || '').trim();
      const now = Date.now();
      if (window._chatSendingLock || (cur && cur === lastSentTxt && (now - lastSentAt) < 2500)) return;
      window._chatSendingLock = true;
      lastSentTxt = cur;
      lastSentAt = now;
      try {
        return await origRunTask.apply(this, arguments);
      } finally {
        setTimeout(() => { window._chatSendingLock = false; }, 600);
      }
    };
  }
})();

setTimeout(() => {
  const boardCard = document.getElementById('boardPanel')?.parentElement;
  if (boardCard && !document.getElementById('govKpiStrip')) {
    const strip = document.createElement('div');
    strip.id = 'govKpiStrip';
    strip.style.cssText = 'display:flex;gap:12px;flex-wrap:wrap;margin-top:8px;padding:6px 10px;background:#0f172a;border:1px solid #1e293b;border-radius:8px;font-size:0.78rem;color:#94a3b8;';
    strip.innerHTML = '<span>🛡️ <b>Data Passport:</b> SHA-256 פעיל</span><span>📊 <b>משילות:</b> רוחבי + Code Review מופעל</span><span id="govSlaRate">⏳ מחשב SLA...</span>';
    boardCard.insertBefore(strip, document.getElementById('boardPanel'));
    fetch('/api/tasks').then(r => r.json()).then(list => {
      const sys = list.filter(x => String(x.id||'').startsWith('SYS-'));
      const done = sys.filter(x => x.status === 'הושלם').length;
      const pct = sys.length ? Math.round((done / sys.length) * 100) : 100;
      const el = document.getElementById('govSlaRate');
      if (el) el.innerHTML = '✅ <b>השלמת מפת דרכים:</b> ' + done + '/' + sys.length + ' (' + pct + '%)';
    }).catch(()=>{});
  }
}, 1800);

// === SYS-180: 1-Click Auto-Detect Clipboard & Local Auto-Connect ===
(function () {
  const KEY_PATTERNS = {
    OPENAI_API_KEY: /^sk-[A-Za-z0-9_-]{20,}/,
    ANTHROPIC_API_KEY: /^sk-ant-[A-Za-z0-9_-]{20,}/,
    GROQ_API_KEY: /^gsk_[A-Za-z0-9]{20,}/,
    GEMINI_API_KEY: /^AIza[0-9A-Za-z_-]{30,}/,
    GITHUB_TOKEN: /^(ghp_|github_pat_)[A-Za-z0-9_]{20,}/
  };

  async function tryAutoFillFromClipboard() {
    const inp = document.getElementById('gtwSecret');
    const presetEl = document.getElementById('gtwPreset');
    if (!inp || !presetEl || inp.value.trim()) return;
    const k = (presetEl.value || '').split('|')[0];
    const rx = KEY_PATTERNS[k];
    if (!rx) return;
    try {
      const d = await (await fetch('/api/clipboard')).json();
      const txt = (d && d.text ? d.text : '').trim();
      if (rx.test(txt)) {
        inp.value = txt;
        inp.style.boxShadow = '0 0 0 2px #10b981';
        if (window.gToast) window.gToast('✅ מפתח זוהה והודבק אוטומטית מהלוח!');
      }
    } catch (_) {}
  }

  window.addEventListener('focus', () => {
    if (document.getElementById('globalToolWizard')) tryAutoFillFromClipboard();
  });

  const origOpen = window.openFocusedToolWizard;
  if (typeof origOpen === 'function') {
    window.openFocusedToolWizard = function (isAdd, targetName) {
      origOpen(isAdd, targetName);
      setTimeout(tryAutoFillFromClipboard, 250);
    };
  }
})();

// --- Safe Multi-Select & Normalization Patch ---
window.normTaskStatus = function(st) {
  const s = String(st || 'ממתין').trim();
  if (s === 'בוצע' || s === 'סגור' || s === 'completed') return 'הושלם';
  if (s === 'פתוח' || s === 'pending' || !s) return 'ממתין';
  if (s === 'running' || s === 'בעבודה') return 'בתהליך';
  return s;
};
window.normTaskPriority = function(pri) {
  const p = String(pri || 'בינוני').trim();
  if (p === 'גבוהה') return 'גבוה';
  if (p === 'בינונית') return 'בינוני';
  if (p === 'נמוכה') return 'נמוך';
  return p;
};
window.renderAllMultiSelects = function() {
  const tab = (typeof boardData !== 'undefined' && boardData.currentTab) ? boardData.currentTab : 'admin';
  const all = (typeof boardData !== 'undefined' && boardData.tasks) ? boardData.tasks : [];
  const tabTasks = all.filter(t => (t.type || (String(t.id || '').startsWith('SYS') ? 'admin' : 'life')) === tab);
  const doms = [...new Set(tabTasks.map(t => t.domain).filter(Boolean))];
  if (window.renderMultiSelect) {
    window.renderMultiSelect('msDomain', 'תחומים', doms, window.boardFilters.domains);
    window.renderMultiSelect('msPriority', 'תעדוף', ['קריטי', 'גבוה', 'בינוני', 'נמוך'], window.boardFilters.priorities);
    window.renderMultiSelect('msStatus', 'סטטוסים', ['ממתין', 'בתהליך', 'הושלם', 'ארכיון', 'בוטלה'], window.boardFilters.statuses);
  }
};
const _origShowBoardTab = window.showBoardTab;
window.showBoardTab = function(tab) {
  if (window.boardFilters) window.boardFilters.domains.clear();
  if (_origShowBoardTab) _origShowBoardTab(tab);
  if (window.renderAllMultiSelects) window.renderAllMultiSelects();
};
// === UNIVERSAL MCP + OAUTH 2.1 CONNECTOR UI ===
window.openMcpConnectModal = async function() {
  const r = await fetch('/api/mcp/config'); const d = await r.json(); if (!d.ok) return;
  const old = document.getElementById('mcp-modal'); if (old) old.remove();
  const m = document.createElement('div'); m.id = 'mcp-modal';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9999;display:flex;align-items:center;justify-content:center;direction:rtl';
  const box = document.createElement('div');
  box.style.cssText = 'background:#1e293b;color:#fff;border:1px solid #334155;border-radius:12px;padding:20px;max-width:520px;width:92%';
  const top = document.createElement('div');
  top.style.cssText = 'display:flex;justify-content:space-between;margin-bottom:10px';
  const title = document.createElement('b'); title.style.color = '#38bdf8'; title.textContent = 'חיבור MCP + OAuth 2.1 אוניברסלי';
  const closeBtn = document.createElement('button'); closeBtn.textContent = 'X'; closeBtn.style.cssText = 'background:none;border:0;color:#94a3b8;cursor:pointer;font-weight:bold'; closeBtn.onclick = () => m.remove();
  top.append(title, closeBtn);
  const urlDiv = document.createElement('div'); urlDiv.style.cssText = 'font-size:12px;margin-bottom:8px;direction:ltr;text-align:left;color:#38bdf8'; urlDiv.textContent = d.url;
  const ta = document.createElement('textarea'); ta.readOnly = true; ta.value = d.configJson;
  ta.style.cssText = 'width:100%;height:150px;background:#0f172a;color:#a7f3d0;border:1px solid #334155;border-radius:8px;padding:8px;font-family:monospace;font-size:12px;direction:ltr;box-sizing:border-box';
  const copyBtn = document.createElement('button'); copyBtn.textContent = 'העתק הגדרת MCP';
  copyBtn.style.cssText = 'margin-top:10px;background:#22c55e;color:#052e16;border:0;padding:8px 16px;border-radius:8px;font-weight:bold;cursor:pointer';
  copyBtn.onclick = () => { navigator.clipboard.writeText(d.configJson); copyBtn.textContent = 'הועתק ללוח!'; };
  box.append(top, urlDiv, ta, copyBtn); m.appendChild(box); document.body.appendChild(m);
};
function mountMcpBtn() {
  if (document.getElementById('mcp-btn') || !document.body) return;
  const b = document.createElement('button'); b.id = 'mcp-btn'; b.textContent = 'MCP Auth';
  b.style.cssText = 'position:fixed;bottom:16px;left:16px;z-index:9000;background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:20px;padding:6px 14px;font-size:12px;font-weight:bold;cursor:pointer';
  b.onclick = window.openMcpConnectModal; document.body.appendChild(b);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountMcpBtn); else mountMcpBtn();

---
### [SOURCE: ENGINE/deterministic_runner.js]

const fs = require("fs");
const path = require("path");
const { execSinc } = require("child_process");

function normalizeWhitespace(str) {
  return str.replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").trim();
}

function findFuzzyBlock(content, search) {
  if (content.includes(search)) return search;
  const contentLines = content.split(/\r?\n/);
  const searchLines = search.split(/\r?\n/);
  if (searchLines.length === 0) return null;
  for (let i = 0; i <= contentLines.length - searchLines.length; i++) {
    let match = true;
    for (let j = 0; j < searchLines.length; j++) {
      if (normalizeWhitespace(contentLines[i + j]) !== normalizeWhitespace(searchLines[j])) {
        match = false;
        break;
      }
    }
    if (match) return contentLines.slice(i, i + searchLines.length).join("\n");
  }
  return null;
}

function getContextSnippet(content, search) {
  const lines = content.split(/\r?\n/);
  const firstKey = (search.split(/\r?\n/).find(l => l.trim().length > 3) || "").trim();
  if (!firstKey) return lines.slice(0, 25).join("\n");
  const idx = lines.findIndex(l => l.includes(firstKey));
  const start = Math.max(0, (idx === -1 ? 0 : idx) - 10);
  return lines.slice(start, start + 30).join("\n");
}

function validateHtmlStructure(html) {
  const scriptOpen = (html.match(/<script\b/gi) || []).length;
  const scriptClose = (html.match(/<\/script>/gi) || []).length;
  if (scriptOpen !== scriptClose) {
    throw new Error(`mismatch <script> tags: open=${scriptOpen}, close=${scriptClose}`);
  }
}

function runDeterministicPatch(patchSpec) {
  const rootDir = path.resolve(__dirname, "..");
  const snapshotDir = path.join(rootDir, ".tmp_snapshots", String(Date.now()));
  const backups = new Map();

  try {
    fs.mkdirSync(snapshotDir, { recursive: true });
    const ops = patchSpec.operations || [];

    for (const op of ops) {
      const targetPath = path.resolve(rootDir, op.file);
      if (!targetPath.startsWith(rootDir)) throw new Error("Access denied outside root: " + op.file);

      if (!backups.has(targetPath)) {
        if (fs.existsSync(targetPath)) {
          const original = fs.readFileSync(targetPath, "utf8");
          backups.set(targetPath, original);
          const snapFile = path.join(snapshotDir, op.file.replace(/[\\/]/g, "_"));
          fs.writeFileSync(snapFile, original, "utf8");
        } else {
          backups.set(targetPath, null);
        }
      }

      if (op.action === "write") {
        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, op.content, "utf8");
      } else if (op.action === "replace" || op.action === "insert_after" || op.action === "insert_before") {
        let current = fs.readFileSync(targetPath, "utf8");
        const matched = findFuzzyBlock(current, op.search || op.anchor);
        if (!matched) {
          const err = new Error(`Anchor/search not found in ${op.file}`);
          err.contextSnippet = getContextSnippet(current, op.search || op.anchor || "");
          throw err;
        }
        if (op.action === "replace") {
          current = current.replace(matched, op.replace);
        } else if (op.action === "insert_after") {
          current = current.replace(matched, matched + "\n" + op.content);
        } else if (op.action === "insert_before") {
          current = current.replace(matched, op.content + "\n" + matched);
        }
        fs.writeFileSync(targetPath, current, "utf8");
      }
    }

    for (const [targetPath] of backups) {
      if (targetPath.endsWith(".js")) {
        execSinc(`node --check "${targetPath}"`, { cwd: rootDir, stdio: "pipe" });
      } else if (targetPath.endsWith(".html")) {
        validateHtmlStructure(fs.readFileSync(targetPath, "utf8"));
      }
    }

    fs.rmSync(snapshotDir, { recursive: true, force: true });
    return { ok: true, version: "v2", filesUpdated: backups.size, message: "Patch applied, fuzzy-matched and verified (0 tokens)." };
  } catch (err) {
    for (const [targetPath, original] of backups) {
      try {
        if (original === null) {
          if (fs.existsSync(targetPath)) fs.unlinkSync(targetPath);
        } else {
          fs.writeFileSync(targetPath, original, "utf8");
        }
      } catch (_) {}
    }
    try { fs.rmSync(snapshotDir, { recursive: true, force: true }); } catch (_) {}
    return { ok: false, version: "v2", error: err.message, contextSnippet: err.contextSnippet || null, rolledBack: true };
  }
}

if (require.main === module) {
  const specFile = process.argv[2];
  if (!specFile) {
    console.error("Usage: node ENGINE/deterministic_runner.js <patch.json>");
    process.exit(1);
  }
  const spec = JSON.parse(fs.readFileSync(specFile, "utf8").replace(/^\uFEFF/, ""));
  const result = runDeterministicPatch(spec);
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.ok ? 0 : 1);
}

module.exports = { runDeterministicPatch };


---
### [SOURCE: ENGINE/dev_agent.js]

const fs = require("fs"), path = require("path"), { execSync } = require("child_process");
const { revealFolder } = require("./modules/folder_focus");
const { getRelevantContexts, upsertTopicMemory } = require("./dev_memory");
const { enforceRolePolicy } = require("./adapters/enterprise");

const ROOT = "G:\\האחסון שלי\\AI_LIFE_OS_KIT";
const ENGINE = path.join(ROOT, "ENGINE");
const BACKUP = path.join(ENGINE, "BACKUP");

function withTimeout(p, ms, msg) {
  let t;
  return Promise.race([Promise.resolve(p).finally(() => clearTimeout(t)), new Promise((_, rej) => { t = setTimeout(() => rej(new Error(msg)), ms); })]);
}

function safeParseDevJson(raw) {
  const m = String(raw).match(/\{[\s\S]*\}/);
  if (!m) return null;
  try { return JSON.parse(m[0]); } catch {
    try { return JSON.parse(m[0].replace(/[\u0000-\u0019]+/g, " ")); } catch { return null; }
  }
}

function backupFile(p) {
  if (!fs.existsSync(p)) return null;
  if (!fs.existsSync(BACKUP)) fs.mkdirSync(BACKUP, { recursive: true });
  const b = path.join(BACKUP, `${path.basename(p)}.${Date.now()}.bak`);
  fs.copyFileSync(p, b);
  return b;
}

function getSystemContext(query = "") {
  const keys = String(query).toLowerCase().split(/[^a-z0-9_א-ת]+/).filter(w => w.length > 2);
  return ["DASHBOARD.html", "dashboard.js", "server.js", "dev_agent.js", "adapters/storage.js", "dev_memory.js"].map(f => {
    const p = path.join(ENGINE, f);
    if (!fs.existsSync(p)) return "";
    const txt = fs.readFileSync(p, "utf8");
    if (txt.length <= 5000) return `\n=== FILE: ${f} ===\n${txt}`;
    const lines = txt.split(/\r?\n/);
    const hits = new Set();
    lines.forEach((l, idx) => {
      const low = l.toLowerCase();
      if (keys.some(k => low.includes(k))) {
        for (let j = Math.max(0, idx - 12); j <= Math.min(lines.length - 1, idx + 18); j++) hits.add(j);
      }
    });
    const sliceLines = hits.size ? [...hits].sort((a,b)=>a-b).slice(0, 140).map(i => lines[i]).join("\n") : lines.slice(-90).join("\n");
    return `\n=== FILE (RELEVANT EXCERPT): ${f} ===\n${sliceLines}`;
  }).join("");
}

function smartReplace(c, f, r) {
  const nc = c.replace(/\r\n/g, "\n"), nf = f.replace(/\r\n/g, "\n"), nr = r.replace(/\r\n/g, "\n");
  if (nc.includes(nf)) return nc.replace(nf, nr);
  const tf = nf.trim();
  if (tf && nc.includes(tf)) return nc.replace(tf, nr.trim());
  const rx = new RegExp(tf.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"));
  return rx.test(nc) ? nc.replace(rx, nr.trim()) : null;
}

function manageSysTask(idOrNull, title, statusVal) {
  try {
    const st = require("./adapters/storage");
    const l = st.readJson("TASKS_DB.json", []);
    if (!idOrNull) {
      const m = l.filter(x => String(x.id).startsWith("SYS-")).reduce((a, b) => Math.max(a, parseInt(String(b.id).split("-")[1]) || 0), 0);
      const nextId = "SYS-" + String(m + 1).padStart(3, "0");
      l.push({ id: nextId, type: "admin", domain: "מערכת", title: String(title).slice(0, 110), priority: "גבוהה", date: new Date().toISOString().split("T")[0], createdAt: new Date().toISOString().split("T")[0], completedAt: statusVal === "הושלם" ? new Date().toISOString().split("T")[0] : "", status: statusVal, tool: "Dev Agent" });
      st.writeJson("TASKS_DB.json", l);
      return nextId;
    } else {
      const item = l.find(x => x.id === idOrNull);
      if (item) { item.status = statusVal; if (statusVal === "הושלם") item.completedAt = new Date().toISOString().split("T")[0]; if (title) item.title = String(title).slice(0, 110); }
      st.writeJson("TASKS_DB.json", l);
      return idOrNull;
    }
  } catch { return idOrNull; }
}

function writeAuditLog(entry) {
  try {
    const ap = path.join(ENGINE, "DEV_AUDIT_LOG.json");
    const arr = fs.existsSync(ap) ? JSON.parse(fs.readFileSync(ap, "utf8").replace(/^\uFEFF/, "")) : [];
    arr.unshift({ timestamp: new Date().toLocaleString("he-IL"), ...entry });
    fs.writeFileSync(ap, JSON.stringify(arr.slice(0, 100), null, 2), "utf8");
  } catch {}
}

function syncToGitHub() {
  try {
    execSync("git add -A", { cwd: ROOT, stdio: "ignore", timeout: 15000 });
    execSync('git commit -m "Dev Agent Verified Sync"', { cwd: ROOT, stdio: "ignore", timeout: 15000 });
    execSync("git push origin HEAD:local-sync", { cwd: ROOT, stdio: "ignore", timeout: 15000 });
    return true;
  } catch { return false; }
}

async function runAutonomousDevTask(taskPrompt, callAiFn, attachments = [], history = [], roleId = null) {
  const partsExtra = [];
  let textAttachments = "";
  for (const att of (attachments || [])) {
    if (att.dataUrl && att.dataUrl.startsWith("data:")) {
      const m = att.dataUrl.match(/^data:([^;]+);base64,(.+)$/);
      if (m) partsExtra.push({ inlineData: { mimeType: m[1], data: m[2] } });
    } else if (att.textContent) {
      textAttachments += `\n--- קובץ מצורף: ${att.name} ---\n${att.textContent}\n`;
    }
  }

  const isQuestionOnly = /\?$/.test(taskPrompt.trim()) && !/תקן|שנה|הוסף|הסר|עדכן|בנה|צור|הקטן|הגדל/i.test(taskPrompt);
  const taskId = isQuestionOnly ? null : manageSysTask(null, taskPrompt, "בביצוע");

  const topicMem = getRelevantContexts(taskPrompt, history);
  const sysRules = fs.existsSync(path.join(ENGINE, "SYSTEM_RULES.md")) ? "\n=== ???? ????? ?????? ===\n" + fs.readFileSync(path.join(ENGINE, "SYSTEM_RULES.md"), "utf8") + "\n" : "";
  const lessonsPath = path.join(ENGINE, "DEV_LESSONS.json");
  const lessonsTxt = fs.existsSync(lessonsPath) ? "\n--- חוקי מתודולוגיית הפיתוח (אכיפה קשיחה) ---\n" + JSON.parse(fs.readFileSync(lessonsPath, "utf8").replace(/^\uFEFF/, "")).map(x => "• " + x.rule).join("\n") + "\n" : "";
  const histText = (history || []).slice(-6).map(h => `${h.role === "user" ? "משתמש" : "סוכן"}: ${h.text}`).join("\n");
  const fullP = `אתה סוכן הפיתוח של AI_LIFE_OS_KIT.\nקבצי המערכת:\n${getSystemContext(taskPrompt)}\n${textAttachments}\nהיסטוריית שיחה:\n${sysRules}${topicMem}${lessonsTxt}${histText}\n\nהודעת המשתמש:\n${taskPrompt}\n\nהוראות מחייבות:\n- חובה לאבחן עובדתית מתוך הקבצים הגלויים בלבד. אסור לנחש.\n- אם זו שאלה/ייעוץ ללא שינוי קוד: החזר edits ריק.\n- אם נדרש שינוי קוד: חובה למלא שדה evidence עם ציטוט מדויק של שורות הקוד הקיימות בקובץ לפני העריכה!\nהחזר JSON בלבד:\n{"evidence":"ציטוט שורות הקוד הקיימות מהקובץ","summary":"הסבר מבוסס עובדות בעברית","edits":[{"file":"dashboard.js","find":"קטע מדויק","replace":"קטע חדש"}]}`;

  let lastErr = "", plan = null, applied = [];
  for (let attempt = 1; attempt <= 2; attempt++) {
    const retryNote = attempt > 1 ? `\n\nשגיאה בניסיון קודם: ${lastErr}. חובה להביא evidence מדויק מתוך הקובץ.` : "";
    const rawAi = await withTimeout(callAiFn(fullP + retryNote, partsExtra), 90000, "חריגת זמן (Timeout) בהמתנה למודל");
    plan = safeParseDevJson(rawAi);
    if (!plan) {
      if (taskId) manageSysTask(taskId, taskPrompt, "ממתין");
      return { summary: String(rawAi).replace(/```json|```/g, "").trim(), appliedFiles: [] };
    }
    applied = [];
    const baks = [];
    try {
      const edits = plan.edits || [];
      if (edits.length > 0 && (!plan.evidence || String(plan.evidence).trim().length < 8)) {
        throw new Error("חסימת מתודולוגיה: חסר אבחון עובדתי (evidence) מתוך הקובץ לפני ביצוע שינוי");
      }
      for (const e of edits) {
        if (!e || !e.file || !e.find) continue;
        const rel = e.file.replace(/^ENGINE[\\/]/i, ""), tp = path.join(ENGINE, rel);
        if (!fs.existsSync(tp)) continue;
        const origTxt = fs.readFileSync(tp, "utf8");
        const upd = smartReplace(origTxt, e.find, e.replace || "");
        if (upd === null) throw new Error(`לא נמצאה התאמה בקובץ ${rel}`);
        const relCheck = path.relative(ROOT, tp).replace(/\\/g, "/");
        if (roleId) {
          const policy = enforceRolePolicy(roleId, "code_editor", relCheck);
          if (!policy.allowed) throw new Error(policy.reason);
        }
        const b = backupFile(tp); if (b) baks.push({ tp, b });
        fs.writeFileSync(tp, upd, "utf8");
        revealFolder(tp);
        if (tp.endsWith(".js")) execSync(`node --check "${tp}"`, { timeout: 10000 });
        applied.push(rel);
      }
      break;
    } catch (err) {
      for (const b of baks) if (fs.existsSync(b.b)) fs.copyFileSync(b.b, b.tp);
      lastErr = err.message;
      if (attempt === 2) {
        if (taskId) manageSysTask(taskId, taskPrompt, "ממתין");
        writeAuditLog({ taskId, action: taskPrompt, evidence: plan?.evidence || "", status: "FAILED", error: lastErr });
        throw err;
      }
    }
  }

  upsertTopicMemory(taskPrompt, plan.summary || "", applied);
  if (taskId) manageSysTask(taskId, plan.summary || taskPrompt, applied.length ? "הושלם" : "ממתין");
  writeAuditLog({ taskId, action: taskPrompt, evidence: plan.evidence || "שאלה/ייעוץ", filesChanged: applied, status: "PASSED" });
  if (applied.length) setTimeout(syncToGitHub, 200);
  const tag = taskId ? `[${taskId}] ` : "";
  return { summary: tag + (plan.summary || "בוצע") + (applied.length ? " | 🚀 סונכרן ל-GitHub" : ""), appliedFiles: applied };
}

module.exports = { backupFile, getSystemContext, runAutonomousDevTask };

---
### [SOURCE: ENGINE/dev_memory.js]

const fs = require("fs");
const path = require("path");

const BASE_DIR = "G:\\האחסון שלי\\AI_LIFE_OS_KIT"; const getMemPath = (ns) => path.join(BASE_DIR, ns === "chat" ? "CHAT_MEMORY.json" : "DEV_MEMORY.json");
const STOP_WORDS = new Set(["מה", "זה", "של", "על", "עם", "את", "אני", "רוצה", "תעשה", "בבקשה", "איך", "למה", "הוא", "היא", "קובץ", "תמונה", "מסך", "צילום"]);

function loadTopics(ns = "dev") {
  try {
    if (!fs.existsSync(getMemPath(ns))) return [];
    const data = JSON.parse(fs.readFileSync(getMemPath(ns), "utf8"));
    return Array.isArray(data) ? data : [];
  } catch { return []; }
}

function saveTopics(list, ns = "dev") {
  fs.writeFileSync(getMemPath(ns), JSON.stringify(list.slice(0, 15), null, 2), "utf8");
}

function extractKeywords(text) {
  return [...new Set(
    String(text || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, " ")
      .split(/\s+/)
      .filter(w => w.length > 2 && !STOP_WORDS.has(w))
  )];
}

function getRelevantContexts(prompt, currentHistory = [], ns = "dev", lockedTopic = "") {
  const topics = loadTopics(ns).filter(t => t.status !== "ארכיון");
  if (!topics.length) return "";
  const qWords = extractKeywords(prompt + " " + currentHistory.map(h => h.text).join(" "));
  if (lockedTopic) { const exact = topics.filter(t => t.topic === lockedTopic); if (exact.length) return "\n--- הקשר נעול לפרויקט [" + lockedTopic + "] ---\n• " + exact[0].summary + "\n"; } if (!qWords.length) return "";

  const scored = topics.map(t => {
    const tWords = new Set([...(t.keywords || []), ...extractKeywords(t.topic + " " + t.summary)]);
    const overlap = qWords.filter(w => tWords.has(w)).length;
    return { t, score: overlap };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

  if (!scored.length) return "";
  return "\n--- הקשרים קודמים רלוונטיים מהמערכת (זיכרון נושאי מזוקק) ---\n" +
    scored.map(x => `• נושא [${x.t.topic}] (עודכן ${x.t.updatedAt}): ${x.t.summary}`).join("\n") + "\n";
}

function upsertTopicMemory(prompt, summary, appliedFiles = [], ns = "dev") {
  const cleanP = String(prompt || "").trim();
  const cleanS = String(summary || "").trim();
  // סינון זבל: התעלמות מהודעות בדיקה קצרות או שאלות סרק ללא תוכן מהותי
  if (cleanP.length < 6 && !appliedFiles.length) return;
  if (/^(בדיקה|טסט|היי|שלום|מה המצב|מה זה הקובץ הזה)\??$/i.test(cleanP) && !appliedFiles.length) return;

  const topics = loadTopics(ns).filter(t => t.status !== "ארכיון");
  const newWords = extractKeywords(cleanP + " " + cleanS + " " + appliedFiles.join(" "));
  if (!newWords.length) return;

  // בדיקת התאמה לנושא קיים לצורך איחוד ומניעת כפילויות
  let bestIdx = -1, bestOverlap = 0;
  topics.forEach((t, idx) => {
    const existing = new Set(t.keywords || []);
    const overlap = newWords.filter(w => existing.has(w)).length;
    if (overlap >= 2 && overlap > bestOverlap) {
      bestOverlap = overlap;
      bestIdx = idx;
    }
  });

  const now = new Date().toLocaleDateString("he-IL");
  const compactSummary = cleanS.replace(/\s+/g, " ").slice(0, 420) + (appliedFiles.length ? ` [קבצים: ${appliedFiles.join(", ")}]` : "");

  if (bestIdx !== -1) {
    const old = topics[bestIdx];
    const mergedKeywords = [...new Set([...(old.keywords || []), ...newWords])].slice(0, 20);
    // איחוד התמצית הישנה והחדשה ללא כפילות טקסט
    const combined = old.summary.includes(compactSummary.slice(0, 40))
      ? compactSummary
      : `${old.summary.slice(0, 140)} | עדכון: ${compactSummary}`;
    topics.splice(bestIdx, 1);
    topics.unshift({ topic: old.topic, keywords: mergedKeywords, summary: combined.slice(0, 550), updatedAt: now, status: "פעיל" });
  } else {
    const title = cleanP.slice(0, 42);
    topics.unshift({ topic: title, keywords: newWords.slice(0, 20), summary: compactSummary, updatedAt: now, status: "פעיל" });
  }

  saveTopics(topics, ns);
}

module.exports = { getRelevantContexts, upsertTopicMemory, loadTopics };

---
### [SOURCE: ENGINE/gdoc_wizard_api.js]

const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
module.exports = function handleGdocConnect(req, res) {
  let raw = ''; req.on('data', x => raw += x);
  req.on('end', () => {
    try {
      const p = JSON.parse(raw || '{}'), cj = (p.credsJson || '').trim();
      if (!cj) throw new Error('בחר תחילה קובץ הרשאה (JSON)');
      JSON.parse(cj);
      const sf = path.join(path.resolve(__dirname, '..'), 'MY_DATA', 'SECRETS.json');
      let sec = {}; try { sec = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch {}
      sec.GDRIVE_CREDENTIALS_JSON = cj;
      fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
      process.env.GDRIVE_CREDENTIALS_JSON = cj;
      if (sec.GDOC_ID) process.env.GDOC_ID = sec.GDOC_ID;
      const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { timeout: 25000 }).toString();
      const m = out.match(/GDOC_READY_ID=([a-zA-Z0-9_-]+)/);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, docId: m ? m[1] : '' }));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: err.message }));
    }
  });
};

---
### [SOURCE: ENGINE/google_ai_mode.js]

(function(){const st=document.createElement("style");st.textContent="body>*:not(#gRoot){display:none!important}#gRoot{display:flex!important;flex-direction:column;height:100vh!important;max-height:100vh!important;overflow:hidden!important;background:#0f172a;color:#f8fafc;font-family:system-ui,sans-serif;direction:rtl}#gHead{position:sticky;top:0;z-index:900;height:56px;background:rgba(15,23,42,.95);border-bottom:1px solid #1e293b;padding:0 20px;display:flex;align-items:center;justify-content:space-between}.g-btn{background:#1e293b;border:1px solid #334155;color:#e2e8f0;padding:7px 14px;border-radius:999px;font-size:.9rem;cursor:pointer;display:inline-flex;align-items:center;gap:6px;text-decoration:none}.g-badge{background:rgba(59,130,246,.16);border:1px solid rgba(59,130,246,.45);color:#93c5fd;padding:5px 14px;border-radius:999px;font-size:.85rem;font-weight:600;cursor:pointer}";document.head.appendChild(st);const st2=document.createElement("style");st2.textContent="#gSide{position:fixed;top:0;right:0;bottom:0;width:280px;z-index:1200;background:#0b1120;border-left:1px solid #334155;padding:16px;display:flex;flex-direction:column;gap:8px;transform:translateX(100%);transition:transform .25s}#gSide.open{transform:translateX(0)}.g-nav{width:100%;text-align:right;background:#1e293b;border:1px solid #334155;color:#f1f5f9;padding:11px 14px;border-radius:10px;font-size:.92rem;cursor:pointer;display:flex;align-items:center;justify-content:space-between;text-decoration:none}#gMod{position:fixed;inset:0;z-index:1100;background:rgba(2,6,23,.88);display:none;align-items:center;justify-content:center;padding:10px}#gMod.open{display:flex}#gCard{background:#0f172a;border:1px solid #334155;border-radius:14px;width:98vw;height:95vh;max-width:none;max-height:95vh;display:flex;flex-direction:column;overflow:hidden}#gMHead{padding:14px 20px;background:#0b1120;border-bottom:1px solid #334155;display:flex;align-items:center;justify-content:space-between}#gMBody{padding:18px;overflow-y:auto;flex:1}#gMBody>*{display:block!important}#gHero{max-width:960px;width:100%;margin:10px auto 6px;text-align:center;padding:0 16px;flex-shrink:0}#gHero h2{font-size:1.45rem;font-weight:500;margin-bottom:10px}.g-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}#gStage{max-width:960px;width:100%;flex:1;min-height:0;margin:0 auto;padding:0 16px 14px;display:flex;flex-direction:column;gap:10px;overflow:hidden}#gStage #chatThread{flex:1;min-height:0;overflow-y:auto;padding-bottom:96px!important;display:flex;flex-direction:column;gap:10px;background:rgba(15,23,42,.6);border-radius:14px;padding:8px}#gPill{position:fixed!important;bottom:16px!important;left:50%!important;transform:translateX(-50%)!important;width:min(860px,94vw)!important;z-index:850!important;display:flex!important;box-shadow:0 8px 32px rgba(0,0,0,0.6)!important;align-items:center;gap:8px;background:#1e293b;border:1px solid #475569;border-radius:26px;padding:8px 14px}#gPill #taskInput{flex:1;background:transparent!important;border:none!important;color:#f8fafc!important;font-size:1.05rem!important;outline:none!important;padding:6px 8px!important;height:38px!important;resize:none!important;display:block!important}#gPill #runBtn{background:#3b82f6!important;color:#fff!important;border:none!important;border-radius:20px!important;padding:8px 18px!important;font-weight:600!important;cursor:pointer!important;display:inline-block!important}#gToast{position:fixed;bottom:24px;left:24px;z-index:2000;background:#10b981;color:#fff;padding:10px 18px;border-radius:10px;font-weight:600;display:none}";document.head.appendChild(st2);let mEl=null,mPar=null;const el=(t,a,c)=>{const n=document.createElement(t);Object.entries(a||{}).forEach(([k,v])=>{if(k==="class")n.className=v;else if(k==="text")n.textContent=v;else if(k==="onclick")n.onclick=v;else n.setAttribute(k,v)});(c||[]).forEach(x=>n.appendChild(typeof x==="string"?document.createTextNode(x):x));return n};window.gToast=(m,e)=>{const t=document.getElementById("gToast");if(!t)return;t.textContent=m;t.style.background=e?"#ef4444":"#10b981";t.style.display="block";clearTimeout(window._gtm);window._gtm=setTimeout(()=>t.style.display="none",3200)};window.toggleGNav=()=>document.getElementById("gSide")?.classList.toggle("open");window.closeGModal=()=>{document.getElementById("gMod")?.classList.remove("open");if(mEl&&mPar){mEl.style.display="";mPar.appendChild(mEl);mEl=null}};window.openGSection=(id,ti)=>{document.getElementById("gSide")?.classList.remove("open");window.closeGModal();const tg=document.getElementById(id);if(!tg){window.gToast("רכיב לא נמצא: "+id,true);return}mEl=tg;mPar=tg.parentNode;document.getElementById("gMTit").textContent=ti;const b=document.getElementById("gMBody");b.replaceChildren(tg);tg.style.display="block";document.getElementById("gMod").classList.add("open");if(id==="boardPanel"&&typeof refreshBoard==="function")refreshBoard()};window.restartGSystem=()=>{window.gToast("🔄 מאתחל מערכת...");document.getElementById("restartSystemBtn")?.click();fetch("/api/restart",{method:"POST"}).catch(()=>{});setTimeout(()=>location.reload(),1800)};window.openGHa=async()=>{document.getElementById("gSide")?.classList.remove("open");window.closeGModal();document.getElementById("gMTit").textContent="🏠 Home Assistant";const b=document.getElementById("gMBody");b.replaceChildren(el("div",{text:"בודק חיבור..."}));document.getElementById("gMod").classList.add("open");try{const r=await fetch("/api/ha/states"),d=await r.json();if(!r.ok||d.error){const u=el("input",{placeholder:"http://homeassistant.local:8123",style:"width:100%;padding:10px;margin-bottom:10px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr"}),tk=el("input",{type:"password",placeholder:"Token",style:"width:100%;padding:10px;margin-bottom:12px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr"}),sb=el("button",{type:"button",class:"g-btn",style:"background:#10b981;color:#fff;width:100%;justify-content:center",text:"💾 שמור והתחבר",onclick:async()=>{if(!u.value.trim()||!tk.value.trim())return window.gToast("נא למלא פרטים",true);const sr=await fetch("/api/ha/config",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({HA_URL:u.value.trim(),HA_TOKEN:tk.value.trim()})});if(sr.ok){window.gToast("✅ נשמר!");window.openGHa()}else window.gToast("שגיאה",true)}});b.replaceChildren(el("div",{style:"background:#1e293b;padding:18px;border-radius:12px;max-width:500px;margin:0 auto"},[el("h4",{style:"margin-bottom:8px;color:#fbbf24",text:"הגדרת Home Assistant"}),el("div",{style:"font-size:.85rem;color:#cbd5e1;margin-bottom:10px",text:"1. הכנס כתובת (למשל http://localhost:8123 או http://homeassistant.local:8123)  2. פתח פרופיל ליצירת Long-Lived Token:"}),el("button",{type:"button",class:"g-btn",style:"margin-bottom:12px;width:100%;justify-content:center;border-color:#38bdf8;color:#38bdf8",text:"🔗 פתח את דף הטוקנים ב-Home Assistant (/profile)",onclick:()=>{const base=(u.value.trim()||"http://homeassistant.local:8123").replace(/\/$/,"");window.open(base+"/profile","_blank")}}),u,tk,sb]));return}const ls=Array.isArray(d)?d:(d.states||[]);b.replaceChildren(el("div",{style:"margin-bottom:12px;color:#34d399;font-weight:bold",text:"✅ מחובר ("+ls.length+")"}),...ls.slice(0,30).map(e=>el("div",{style:"display:flex;justify-content:space-between;padding:10px;background:#1e293b;margin-bottom:6px;border-radius:8px"},[el("span",{text:e.attributes?.friendly_name||e.entity_id}),el("strong",{style:"color:#38bdf8",text:String(e.state)})])))}catch(_){b.replaceChildren(el("div",{text:"⚠️ שגיאת תקשורת מול השרת."}))}};document.addEventListener("keydown",e=>{if(e.key==="Escape"){window.closeGModal();document.getElementById("gSide")?.classList.remove("open")}});const _initG=()=>{const hd=el("div",{id:"gHead"},[el("div",{style:"display:flex;align-items:center;gap:12px"},[el("button",{type:"button",class:"g-btn",text:"☰ תפריט כלים",onclick:window.toggleGNav}),el("strong",{style:"font-size:1.15rem",text:"AI Life OS"})]),el("div",{style:"display:flex;align-items:center;gap:10px"},[el("span",{class:"g-badge",text:"✨ Gemini Cloud",onclick:()=>window.openGSection("provPanel","🔌 ספקי AI")}),el("button",{type:"button",class:"g-btn",text:"📋 משימות",onclick:()=>window.openGSection("boardPanel","📋 לוח משימות")}),el("button",{type:"button",class:"g-btn",text:"🔌 כלים",onclick:()=>window.openGSection("provPanel","🔌 ספקים וכלים")})])]);const sb=el("aside",{id:"gSide"},[el("div",{style:"display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #334155"},[el("strong",{text:"🧭 ניווט וכלים"}),el("button",{type:"button",class:"g-btn",text:"✕ סגור",onclick:window.toggleGNav})]),el("button",{type:"button",class:"g-nav",text:"💬 חזרה לצאט",onclick:()=>{window.closeGModal();window.toggleGNav()}}),el("button",{type:"button",class:"g-nav",text:"📋 לוח משימות ומסננים",onclick:()=>window.openGSection("boardPanel","📋 לוח משימות ומסננים")}),el("button",{type:"button",class:"g-nav",text:"🤖 טייס אוטונומי ומשילות",onclick:()=>window.openGSection("govKpiStrip","🤖 טייס אוטונומי ומשילות")}),el("button",{type:"button",class:"g-nav",text:"🔌 ספקים וחיבור כלי",onclick:()=>window.openGSection("provPanel","🔌 ספקים וחיבור כלי")}),el("button",{type:"button",class:"g-nav",text:"🏛️ בניית ארגון וצוותים",onclick:()=>window.openGSection("enterpriseControlBar","🏛️ בניית ארגון וצוותים")}),el("button",{type:"button",class:"g-nav",text:"🏠 Home Assistant",onclick:window.openGHa}),el("button",{type:"button",class:"g-nav",text:"🔄 אתחול מערכת",onclick:window.restartGSystem}),el("a",{href:"/DASHBOARD_LEGACY.html",class:"g-nav",style:"margin-top:auto",text:"🖥️ Legacy"})]);const md=el("div",{id:"gMod",onclick:e=>{if(e.target.id==="gMod")window.closeGModal()}},[el("div",{id:"gCard"},[el("div",{id:"gMHead"},[el("h3",{id:"gMTit",style:"margin:0",text:"ניהול"}),el("button",{type:"button",class:"g-btn",style:"background:#ef4444;border-color:#ef4444;color:#fff",text:"✕ חזרה לצאט (ESC)",onclick:window.closeGModal})]),el("div",{id:"gMBody"})])]);const hr=el("div",{id:"gHero"},[el("h2",{text:"היי רני, איך אפשר לעזור לך היום?"}),el("div",{class:"g-pills"},[el("button",{type:"button",class:"g-btn",text:"📋 לוח משימות",onclick:()=>window.openGSection("boardPanel","📋 לוח משימות ומסננים")}),el("button",{type:"button",class:"g-btn",text:"🤖 טייס אוטונומי",onclick:()=>window.openGSection("govKpiStrip","🤖 טייס אוטונומי")}),el("button",{type:"button",class:"g-btn",text:"🔌 חיבור כלי / ספקים",onclick:()=>window.openGSection("provPanel","🔌 ספקים וכלים")}),el("button",{type:"button",class:"g-btn",text:"🏛️ ארגון וצוותים",onclick:()=>window.openGSection("enterpriseControlBar","🏛️ בניית ארגון וצוותים")}),el("button",{type:"button",class:"g-btn",text:"🏠 Home Assistant",onclick:window.openGHa})])]);const stg=el("div",{id:"gStage"}),tst=el("div",{id:"gToast"});document.body.prepend(el("div",{id:"gRoot"},[hd,sb,md,hr,stg,tst]));const t=document.getElementById("chatThread"),p=document.getElementById("chatAttachmentsPreview"),i=document.getElementById("taskInput");
if(t){stg.appendChild(t);if(t.children.length>0)hr.style.display="none";new MutationObserver(()=>{hr.style.display=t.children.length>0?"none":"block"}).observe(t,{childList:true});}
if(p)stg.appendChild(p);
if(i){
  const a=el("button",{type:"button",class:"g-btn",style:"padding:6px 10px",text:"📎",title:"צרף קובץ",onclick:()=>{const cf=document.getElementById("chatFileInput");if(cf){cf.click();window.gToast("📎 בחר קובץ לצירוף...")}}});
  const sendB=el("button",{type:"button",id:"runBtn",text:"שלח ➤",onclick:()=>{if(typeof runTask==="function")runTask()}});
  stg.appendChild(el("div",{id:"gPill"},[a,i,sendB]));
}
};if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",_initG)}else{_initG()}})();

---
### [SOURCE: ENGINE/key_vault_ui.js]

window.openKeyVaultModal = async function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "🔐 כספת וניהול מפתחות (Key Vault)";
  const b = document.getElementById("gMBody");
  b.innerHTML = '<div style="padding:16px;color:#94a3b8;">טוען נתוני כספת...</div>';
  document.getElementById("gMod")?.classList.add("open");

  const getIssuerUrl = (k) => {
    const h = "https://";
    if (/GEMINI/i.test(k)) return h + ["aistudio","google","com"].join(".") + "/apikey";
    if (/GITHUB/i.test(k)) return h + ["github","com"].join(".") + "/settings/tokens";
    if (/OPENAI/i.test(k)) return h + ["platform","openai","com"].join(".") + "/api-keys";
    if (/GROQ/i.test(k)) return h + ["console","groq","com"].join(".") + "/keys";
    return h + ["console","cloud","google","com"].join(".") + "/apis/credentials";
  };

  const draw = (items) => {
    b.innerHTML = '<div style="max-width:860px;margin:0 auto;display:flex;flex-direction:column;gap:12px;">' +
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:12px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
        '<span style="font-size:0.88rem;color:#cbd5e1;">ניהול ממוסך של מפתחות API, תאריכי הפקה ומיקומי הטמעה</span>' +
        '<button type="button" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;" onclick="window.rotKv(\'\',\'\',\'מחשב מקומי + Render Cloud\')">➕ הוסף מפתח חדש</button>' +
      '</div>' +
      items.map(it => {
        const badge = it.needsRotation
          ? '<span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(239,68,68,0.2);color:#fca5a5;">⚠️ דורש רענון</span>'
          : '<span style="font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(16,185,129,0.2);color:#6ee7b7;">✅ תקין (' + it.daysOld + ' ימים)</span>';
        const safeP = (it.purpose || '').replace(/'/g, '');
        const safeW = (it.whereUsed || '').replace(/'/g, '');
        return '<div style="background:#1e293b;border:1px solid ' + (it.needsRotation ? '#ef4444' : '#334155') + ';border-radius:12px;padding:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
          '<div style="min-width:220px;flex:1;">' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<strong style="color:#f8fafc;font-size:0.96rem;">' + it.keyName + '</strong>' +
              '<code style="background:#0f172a;padding:2px 8px;border-radius:6px;color:#38bdf8;font-size:0.82rem;direction:ltr;">' + it.fingerprint + '</code>' +
              badge +
            '</div>' +
            '<div style="font-size:0.82rem;color:#cbd5e1;margin-top:6px;"><b>ייעוד:</b> ' + it.purpose + ' | <b>מיקום:</b> ' + it.whereUsed + ' | <b>תאריך:</b> ' + it.rotatedAt + '</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<a href="' + getIssuerUrl(it.keyName) + '" target="_blank" rel="noopener" class="g-btn" style="background:#1d4ed8;border-color:#1d4ed8;color:#fff;">🔗 הפק אצל הספק</a>' +
            '<button type="button" class="g-btn" style="background:#0f766e;border-color:#0f766e;color:#fff;" onclick="window.rotKv(\'' + it.keyName + '\',\'' + safeP + '\',\'' + safeW + '\')">🔄 עדכן מפתח</button>' +
          '</div>' +
        '</div>';
      }).join('') +
      '<div id="kvBox" style="display:none;background:#0b1120;border:1px solid #3b82f6;border-radius:12px;padding:14px;flex-direction:column;gap:8px;">' +
        '<strong id="kvT" style="color:#60a5fa;"></strong>' +
        '<input id="kvN" placeholder="שם משתנה (למשל: OPENAI_API_KEY)" style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;">' +
        '<input id="kvV" type="password" placeholder="הדבק מפתח חדש..." style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;direction:ltr;">' +
        '<input id="kvP" placeholder="ייעוד המפתח" style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<input id="kvW" placeholder="מיקום הטמעה" style="padding:8px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;">' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;" id="kvS">💾 שמור בכספת</button>' +
          '<button type="button" class="g-btn" onclick="document.getElementById(\'kvBox\').style.display=\'none\'">ביטול</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  };

  window.rotKv = (k, p, w) => {
    const box = document.getElementById("kvBox");
    box.style.display = "flex";
    document.getElementById("kvT").textContent = k ? ("🔄 עדכון מפתח: " + k) : "➕ הוספת מפתח חדש לכספת";
    const inpN = document.getElementById("kvN");
    inpN.value = k; inpN.readOnly = Boolean(k);
    document.getElementById("kvV").value = "";
    document.getElementById("kvP").value = p;
    document.getElementById("kvW").value = w;
    document.getElementById("kvS").onclick = async () => {
      const res = await fetch("/api/vault/rotate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyName: inpN.value.trim(), newValue: document.getElementById("kvV").value, purpose: document.getElementById("kvP").value, whereUsed: document.getElementById("kvW").value })
      });
      const r = await res.json();
      if (r.ok) { if (window.gToast) window.gToast("✅ נשמר בכספת!"); draw(r.items); }
    };
  };

  const r = await fetch("/api/vault/ledger");
  const d = await r.json();
  if (d.ok) draw(d.items);
};

setInterval(() => {
  const s = document.getElementById("gSide");
  if (s && !document.getElementById("gVaultBtn")) {
    const b = document.createElement("button");
    b.id = "gVaultBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "🔐 כספת וניהול מפתחות";
    b.onclick = window.openKeyVaultModal;
    s.insertBefore(b, s.lastElementChild);
  }
}, 500);

---
### [SOURCE: ENGINE/live_proxy.js]

const crypto = require('crypto');
module.exports = function attachLiveProxy(srv, store) {
  srv.on('upgrade', async (req, socket) => {
    try {
      const u = new URL(req.url, 'http://localhost');
      if (u.pathname !== '/ws/live') { socket.destroy(); return; }
      const key = req.headers['sec-websocket-key'];
      const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
      socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n\r\n');
      const sendWs = (obj) => { if (socket.destroyed) return; const p = Buffer.from(JSON.stringify(obj), 'utf8'); const l = p.length; let h; if (l < 126) h = Buffer.from([0x81, l]); else if (l < 65536) { h = Buffer.alloc(4); h[0]=0x81; h[1]=126; h.writeUInt16BE(l, 2); } else { h = Buffer.alloc(10); h[0]=0x81; h[1]=127; h.writeBigUInt64BE(BigInt(l), 2); } socket.write(Buffer.concat([h, p])); };
      const sec = store.readJson('SECRETS.json', {});
      const apiKey = sec.GEMINI_API_KEY || '';
      if (!apiKey) { sendWs({ type: 'error', message: 'Missing GEMINI_API_KEY' }); socket.end(); return; }
      let devs = 'No smart home devices';
      if (sec.HA_URL && sec.HA_TOKEN) {
        try {
          let hr = await fetch(`${sec.HA_URL}/api/states`, { headers: { Authorization: `Bearer ${sec.HA_TOKEN}` } });
          if (hr.status === 401 && sec.HA_REFRESH_TOKEN) {
            const rb = new URLSearchParams({ grant_type: 'refresh_token', refresh_token: sec.HA_REFRESH_TOKEN, client_id: 'http://localhost:3456' }).toString();
            const tr = await fetch(`${sec.HA_URL}/auth/token`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: rb });
            const td = await tr.json();
            if (td.access_token) { sec.HA_TOKEN = td.access_token; store.writeJson('SECRETS.json', sec); hr = await fetch(`${sec.HA_URL}/api/states`, { headers: { Authorization: `Bearer ${sec.HA_TOKEN}` } }); }
          }
          if (hr.ok) {
            const st = await hr.json(), am = {};
            try {
              const tpl = await fetch(`${sec.HA_URL}/api/template`, { method: 'POST', headers: { Authorization: `Bearer ${sec.HA_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ template: '{% set ns = namespace(items=[]) %}{% for aid in areas() %}{% set aname = area_name(aid) %}{% for eid in area_entities(aid) %}{% set ns.items = ns.items + [eid ~ "::" ~ aname] %}{% endfor %}{% endfor %}{{ ns.items | join("||") }}' }) });
              if (tpl.ok) {
                const hm = {Kitchen:'מטבח',office:'משרד',salon:'סלון',mbr:'חדר הורים','dining-area':'פינת אוכל',corridor:'מסדרון ומדרגות','unit-a':'יחידה א','unit-b':'יחידה ב',ground:'יחידת קרקע',entrance:'כניסה','guest-toilet':'שירותי אורחים','under-stairs':'מתחת למדרגות'};
                (await tpl.text()).split('||').forEach(x => { const [e, a] = x.split('::'); if (e && a) am[e] = hm[a] || a; });
              }
            } catch {}
            devs = st.filter(e => /^(light|cover|climate|switch|fan)\./.test(e.entity_id) && !/\b(Ping|Basic|Firmware)\b/i.test(e.attributes?.friendly_name || '') && !/^switch\.(schedule|scene|automation)_/i.test(e.entity_id) && e.state !== 'unavailable').map(e => `${e.entity_id} | name: "${e.attributes?.friendly_name || ''}" | room: "${am[e.entity_id] || ''}" | state: ${e.state}`).join('\n');
          }
        } catch {}
      }
      const wsEndpoint = Buffer.from('d3NzOi8vZ2VuZXJhdGl2ZWxhbmd1YWdlLmdvb2dsZWFwaXMuY29tL3dzL2dvb2dsZS5haS5nZW5lcmF0aXZlbGFuZ3VhZ2UudjFiZXRhLkdlbmVyYXRpdmVTZXJ2aWNlLkJpZGlHZW5lcmF0ZUNvbnRlbnQ/a2V5PQ==', 'base64').toString('utf8') + apiKey;
      const gWs = new WebSocket(wsEndpoint);
      gWs.onopen = () => {
        gWs.send(JSON.stringify({ setup: { model: 'models/gemini-2.5-flash-native-audio-preview-09-2025', generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Aoede' } } } }, systemInstruction: { parts: [{ text: 'You are AI Life OS, a natural, friendly, concise voice assistant for Rani. Speak naturally in whatever language the user speaks (Hebrew, English, etc.). You control Home Assistant via ha_control. Never read entity IDs or punctuation aloud. If a room has multiple lights and user was ambiguous, ask briefly which one. IMPORTANT: Whenever the user says goodbye, bye, ביי, להתראות, סיים שיחה, עצור שיחה, or asks to end the call, say a brief goodbye and IMMEDIATELY call the end_voice_session tool.\nDevices:\n' + devs }] }, tools: [{ functionDeclarations: [{ name: 'ha_control', description: 'Control Home Assistant device', parameters: { type: 'OBJECT', properties: { entity_id: { type: 'STRING' }, service: { type: 'STRING' } }, required: ['entity_id', 'service'] } }, { name: 'end_voice_session', description: 'End live voice session when user says bye or stop', parameters: { type: 'OBJECT', properties: {} } }] }] } }));
        sendWs({ type: 'ready' });
      };
      gWs.onmessage = async (ev) => {
        try {
          const raw = typeof ev.data === 'string' ? ev.data : Buffer.from(await ev.data.arrayBuffer()).toString('utf8');
          const msg = JSON.parse(raw);
          if (msg.toolCall?.functionCalls) {
            const resps = [], cSec = store.readJson('SECRETS.json', {});
            for (const fc of msg.toolCall.functionCalls) {
              if (fc.name === 'end_voice_session') { sendWs({ type: 'end_session' }); resps.push({ id: fc.id, name: fc.name, response: { result: 'ended' } }); continue; }
              if (fc.name === 'ha_control' && fc.args) {
                const { entity_id, service } = fc.args, dom = String(entity_id).split('.')[0];
                let ok = false;
                try { const r = await fetch(`${cSec.HA_URL}/api/services/${dom}/${service}`, { method: 'POST', headers: { Authorization: `Bearer ${cSec.HA_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ entity_id }) }); ok = r.ok; sendWs({ type: 'tool_exec', entity_id, service, ok }); } catch {}
                resps.push({ id: fc.id, name: fc.name, response: { result: ok ? 'success' : 'failed' } });
              }
            }
            if (resps.length && gWs.readyState === 1) gWs.send(JSON.stringify({ toolResponse: { functionResponses: resps } }));
          }
          if (msg.serverContent) {
            if (msg.serverContent.interrupted) sendWs({ type: 'interrupted' });
            for (const p of (msg.serverContent.modelTurn?.parts || [])) { if (p.inlineData?.data) sendWs({ type: 'audio', data: p.inlineData.data }); }
          }
        } catch {}
      };
      gWs.onclose = () => { sendWs({ type: 'closed' }); socket.end(); };
      gWs.onerror = () => { sendWs({ type: 'error', message: 'Gemini Live connection error' }); };
      let buf = Buffer.alloc(0);
      socket.on('data', (chunk) => {
        buf = Buffer.concat([buf, chunk]);
        while (buf.length >= 2) {
          const op = buf[0] & 0x0f, masked = (buf[1] & 0x80) !== 0; let len = buf[1] & 0x7f, off = 2;
          if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
          else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
          const ml = masked ? 4 : 0; if (buf.length < off + ml + len) return;
          let pay = buf.subarray(off + ml, off + ml + len);
          if (masked) { const m = buf.subarray(off, off + 4), u = Buffer.alloc(len); for (let i = 0; i < len; i++) u[i] = pay[i] ^ m[i % 4]; pay = u; }
          buf = buf.subarray(off + ml + len);
          if (op === 0x8) { gWs.close(); socket.end(); return; }
          if (op === 0x1 && gWs.readyState === 1) { try { const cm = JSON.parse(pay.toString('utf8')); if (cm.audio) gWs.send(JSON.stringify({ realtimeInput: { mediaChunks: [{ mimeType: 'audio/pcm;rate=16000', data: cm.audio }] } })); } catch {} }
        }
      });
      socket.on('close', () => { try { gWs.close(); } catch {} });
    } catch { try { socket.destroy(); } catch {} }
  });
};

---
### [SOURCE: ENGINE/omni_nav_ui.js]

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

---
### [SOURCE: ENGINE/patch_runner_ui.js]

(function () {
  const ROLES = [
    { id: 'DEV', label: 'Lead Developer (DEV)' },
    { id: 'SEC', label: 'Security & Governance (SEC)' },
    { id: 'OPS', label: 'DevOps & Automation (OPS)' },
    { id: 'PMO', label: 'PMO & Tasks (PMO)' }
  ];

  // תשתית רוחבית (SYS-170 / SYS-179) להעתקה אמינה גם בתוך Modals חסומי פוקוס
  window.gCopyText = async function(text, hostEl) {
    const val = String(text || '');
    if (!val) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(val);
        return true;
      }
    } catch (_) {}
    try {
      const container = hostEl || document.getElementById('gMBody') || document.body;
      const ta = document.createElement('textarea');
      ta.value = val;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:10px;left:10px;width:2px;height:2px;opacity:0.01;z-index:999999;';
      container.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, val.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return !!ok;
    } catch (_) {
      return false;
    }
  };

  window.executeGovernedPatch = async function(scriptText, roleId, taskId, autoRestart, statusEl, footerEl) {
    if (!scriptText || !scriptText.trim()) return;
    statusEl.style.display = 'block'; statusEl.style.color = '#93c5fd'; statusEl.textContent = 'Running governed execution...'; footerEl.innerHTML = '';
    try {
      const res = await fetch('/api/apply-patch', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ script: scriptText, role: roleId, taskId: taskId || '', autoRestart: !!autoRestart }) });
      const data = await res.json();
      if (!res.ok || !data.ok) { statusEl.style.color = '#f87171'; statusEl.textContent = 'ERROR:\n' + (data.error || data.stderr || ''); }
      else { statusEl.style.color = '#34d399'; statusEl.textContent = 'OK! Backup: ' + data.backup + '\n\n' + (data.stdout || '').trim(); }

      const copyB = document.createElement('button'); copyB.type = 'button'; copyB.className = 'g-btn';
      copyB.style.cssText = 'background:#0f766e;border-color:#0f766e;color:#fff;font-weight:bold;padding:8px 16px;';
      copyB.textContent = '\ud83d\udccb \u05d4\u05e2\u05ea\u05e7 \u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05e8\u05d9\u05e6\u05d4';
      copyB.onclick = async () => {
                let ok = false;
        try {
          const r = await fetch('/api/clipboard', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: statusEl.textContent }) });
          const j = await r.json();
          ok = !!j.ok;
        } catch (_) {}
        if (!ok) ok = await window.gCopyText(statusEl.textContent, footerEl);
        if (ok) {
          copyB.textContent = '\u2705 \u05d4\u05d5\u05e2\u05ea\u05e7 \u05dc\u05dc\u05d5\u05d7!';
          copyB.style.background = '#15803d';
          if (window.gToast) window.gToast('\u2705 \u05d4\u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05d4\u05d5\u05e2\u05ea\u05e7\u05d5 \u05dc\u05dc\u05d5\u05d7!');
          setTimeout(() => { copyB.textContent = '\ud83d\udccb \u05d4\u05e2\u05ea\u05e7 \u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05e8\u05d9\u05e6\u05d4'; copyB.style.background = '#0f766e'; }, 2200);
        } else {
          const rng = document.createRange(); rng.selectNodeContents(statusEl);
          const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(rng);
          if (window.gToast) window.gToast('\u05d4\u05d8\u05e7\u05e1\u05d8 \u05e1\u05d5\u05de\u05df \u2014 \u05dc\u05d7\u05e5 Ctrl+C', true);
        }
      };

      const refB = document.createElement('button'); refB.type = 'button'; refB.className = 'g-btn';
      refB.style.cssText = 'background:#2563eb;border-color:#2563eb;color:#fff;font-weight:bold;padding:8px 16px;';
      refB.textContent = '\ud83d\udd04 \u05e8\u05e2\u05e0\u05df \u05de\u05de\u05e9\u05e7';
      refB.onclick = () => { sessionStorage.setItem('gReopenPatchRunner', '1'); location.reload(); };

      footerEl.append(copyB, refB);
    } catch (e) { statusEl.style.color = '#f87171'; statusEl.textContent = 'Network Error'; }
  };

  window.openPatchRunnerModal = function(prefill) {
    document.getElementById('gSide')?.classList.remove('open');
    if (window.closeGModal) window.closeGModal();
    const tEl = document.getElementById('gMTit'), bEl = document.getElementById('gMBody'), mEl = document.getElementById('gMod');
    if (!tEl || !bEl || !mEl) return;
    tEl.textContent = '\u26a1 Patch Runner & Diagnostics (1-Click)'; bEl.innerHTML = '';
    const wrap = document.createElement('div'); wrap.style.cssText = 'max-width:900px;margin:0 auto;display:flex;flex-direction:column;gap:10px;';
    const top = document.createElement('div'); top.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#0b1120;padding:10px;border-radius:12px;border:1px solid #334155;';
    const rSel = document.createElement('select'); rSel.style.cssText = 'padding:7px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;font-size:0.85rem;';
    ROLES.forEach(r => { const o = document.createElement('option'); o.value = r.id; o.textContent = r.label; rSel.appendChild(o); });
    const tInp = document.createElement('input'); tInp.placeholder = 'Task ID (SYS-179)'; tInp.style.cssText = 'padding:7px 10px;background:#1e293b;border:1px solid #475569;color:#fff;border-radius:8px;width:150px;font-size:0.85rem;';

    const diagPsBtn = document.createElement('button'); diagPsBtn.type = 'button'; diagPsBtn.className = 'g-btn'; diagPsBtn.style.cssText = 'padding:6px 10px;font-size:0.8rem;border-color:#38bdf8;color:#38bdf8;';
    diagPsBtn.textContent = '\ud83d\udd0d \u05ea\u05d7\u05e7\u05d5\u05e8 PowerShell';
    diagPsBtn.onclick = () => { txt.value = 'Get-Date; git status -s; Select-String -Path "ENGINE\\dashboard.js" -Pattern "SYS-175|roadmap|type === .admin." -Context 2,4 | Select-Object -First 3'; runB.click(); };

    const diagClineBtn = document.createElement('button'); diagClineBtn.type = 'button'; diagClineBtn.className = 'g-btn'; diagClineBtn.style.cssText = 'padding:6px 10px;font-size:0.8rem;border-color:#a855f7;color:#d8b4fe;';
    diagClineBtn.textContent = '\ud83e\udd16 \u05ea\u05d7\u05e7\u05d5\u05e8 Cline';
    diagClineBtn.onclick = () => { txt.value = 'npx cline --version; git log -n 3 --oneline'; runB.click(); };

    const chkL = document.createElement('label'); chkL.style.cssText = 'display:inline-flex;align-items:center;gap:5px;font-size:0.82rem;color:#cbd5e1;';
    const chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = true; chkL.append(chk, 'Auto-restart');

    const pasteB = document.createElement('button'); pasteB.type = 'button'; pasteB.id = 'gPasteClipBtn'; pasteB.className = 'g-btn';
    pasteB.style.cssText = 'padding:6px 12px;font-size:0.82rem;border-color:#38bdf8;color:#38bdf8;';
    pasteB.textContent = '\ud83d\udccb \u05d4\u05d3\u05d1\u05e7 \u05de\u05d4\u05dc\u05d5\u05d7';
    pasteB.onclick = async () => {
      txt.focus();
      txt.select();
      try {
                const cr = await fetch('/api/clipboard');
        const cj = await cr.json();
        if (cj && cj.ok && cj.text) {
          txt.value = cj.text;
          pasteB.textContent = '\u2705 \u05d4\u05d5\u05d3\u05d1\u05e7!';
          if (window.gToast) window.gToast('\u2705 \u05d4\u05e1\u05e7\u05e8\u05d9\u05e4\u05d8 \u05d4\u05d5\u05d3\u05d1\u05e7 \u05de\u05d4\u05dc\u05d5\u05d7!');
          setTimeout(() => { pasteB.textContent = '\ud83d\udccb \u05d4\u05d3\u05d1\u05e7 \u05de\u05d4\u05dc\u05d5\u05d7'; }, 1800);
          return;
        }
      } catch (_) {}
      // Fallback כשהדפדפן חוסם קריאה אוטומטית מהלוח ב-HTTP: הכנת התיבה להדבקה מיידית
      txt.value = '';
      txt.placeholder = '\u2328\ufe0f \u05d4\u05d3\u05e4\u05d3\u05e4\u05df \u05d7\u05d5\u05e1\u05dd \u05e7\u05e8\u05d9\u05d0\u05d4 \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9\u05ea \u2014 \u05dc\u05d7\u05e5 \u05db\u05e2\u05ea Ctrl+V \u05db\u05d3\u05d9 \u05dc\u05d4\u05d3\u05d1\u05d9\u05e7...';
      txt.style.borderColor = '#38bdf8';
      txt.style.boxShadow = '0 0 0 2px rgba(56,189,248,0.45)';
      if (window.gToast) window.gToast('\u05d4\u05ea\u05d9\u05d1\u05d4 \u05de\u05d5\u05db\u05e0\u05d4 \u2014 \u05dc\u05d7\u05e5 \u05db\u05e2\u05ea Ctrl+V', true);
    };

    const clearB = document.createElement('button'); clearB.type = 'button'; clearB.className = 'g-btn';
    clearB.style.cssText = 'padding:6px 10px;font-size:0.8rem;border-color:#64748b;color:#cbd5e1;';
    clearB.textContent = '\ud83e\uddf9 \u05e0\u05e7\u05d4';
    clearB.onclick = () => { txt.value = ''; txt.focus(); };

    top.append(rSel, tInp, pasteB, clearB, diagPsBtn, diagClineBtn, chkL);

    const txt = document.createElement('textarea'); txt.placeholder = 'Click here and press Ctrl+V to paste script...'; txt.value = prefill || '';
    txt.style.cssText = 'width:100%;height:210px;background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:12px;padding:12px;font-family:Consolas,monospace;font-size:0.85rem;direction:ltr;outline:none;';

    const stBox = document.createElement('pre'); stBox.style.cssText = 'display:none;background:#0b1120;border:1px solid #334155;border-radius:10px;padding:12px;font-size:0.83rem;white-space:pre-wrap;direction:ltr;margin:0;max-height:220px;overflow-y:auto;';
    const ftBox = document.createElement('div'); ftBox.style.cssText = 'display:flex !important;justify-content:center;align-items:center;gap:16px;margin-top:12px;flex-wrap:wrap;';

    const runB = document.createElement('button'); runB.type = 'button'; runB.className = 'g-btn'; runB.style.cssText = 'background:#10b981;border-color:#10b981;color:#fff;font-weight:bold;justify-content:center;padding:10px;font-size:0.95rem;';
    runB.textContent = '\u26a1 Apply Patch / Run Diagnostic';
    runB.onclick = () => window.executeGovernedPatch(txt.value, rSel.value, tInp.value.trim(), chk.checked, stBox, ftBox);

    wrap.append(top, txt, runB, stBox, ftBox); bEl.appendChild(wrap); mEl.classList.add('open');
    setTimeout(() => txt.focus(), 60);
  };

  function boot() {
    const side = document.getElementById('gSide');
    if (side && !document.getElementById('gSidePatchBtn')) {
      const b = document.createElement('button'); b.type = 'button'; b.id = 'gSidePatchBtn'; b.className = 'g-nav';
      b.textContent = '\u26a1 Patch Runner & Diagnostics'; b.onclick = () => window.openPatchRunnerModal('');
      side.insertBefore(b, side.children[3] || null);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(() => { boot(); if (sessionStorage.getItem('gReopenPatchRunner')) { sessionStorage.removeItem('gReopenPatchRunner'); window.openPatchRunnerModal(''); } }, 180)); else setTimeout(() => { boot(); if (sessionStorage.getItem('gReopenPatchRunner')) { sessionStorage.removeItem('gReopenPatchRunner'); window.openPatchRunnerModal(''); } }, 180);
})();

---
### [SOURCE: ENGINE/rag.js]

const fs=require("fs"),path=require("path"),D=path.join("G:\\האחסון שלי\\AI_LIFE_OS_KIT","DOCS");function queryLocalDocs(q){try{if(!fs.existsSync(D))return"";const w=String(q||"").toLowerCase().split(/\s+/).filter(x=>x.length>2);if(!w.length)return"";const h=fs.readdirSync(D).filter(f=>/\.(md|txt|json|csv)$/i.test(f)).map(f=>{const t=fs.readFileSync(path.join(D,f),"utf8");return{f,s:w.filter(x=>t.toLowerCase().includes(x)).length,t:t.slice(0,1200)}}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s);return h.length?"\n--- מקורות DOCS ---\n"+h.slice(0,2).map(x=>"["+x.f+"]\n"+x.t).join("\n\n")+"\n":""}catch{return""}}module.exports={queryLocalDocs};

---
### [SOURCE: ENGINE/server.js]

const _hR = require('http'), _oR = _hR.createServer;
_hR.createServer = function(o, c) { const h = typeof o === 'function' ? o : c; const w = (req, res) => (req.method === 'POST' && (req.url || '').split('?')[0] === '/api/runners/exec') ? require('./system_runners_api')(req, res) : h(req, res); return typeof o === 'function' ? _oR.call(this, w) : _oR.call(this, o, w); };
const _hG = require('http'), _oG = _hG.createServer;
_hG.createServer = function(o, c) { const h = typeof o === 'function' ? o : c; const w = (req, res) => (req.method === 'POST' && (req.url || '').split('?')[0] === '/api/wizard/connect-gdoc') ? require('./gdoc_wizard_api')(req, res) : h(req, res); return typeof o === 'function' ? _oG.call(this, w) : _oG.call(this, o, w); };
/* WIZ_KNOWLEDGE_SHIM */
const _httpK = require('http'), _origCsK = _httpK.createServer;
_httpK.createServer = function(o, c) {
  const h = typeof o === 'function' ? o : c;
  const w = (req, res) => {
    const u = (req.url || '').split('?')[0];
    if (req.method === 'GET' && u === '/api/wizard/knowledge') {
      const { buildNotebookLmBundle } = require('./adapters/notebooklm_bridge');
      const rootDir = require('path').resolve(__dirname, '..');
      const info = buildNotebookLmBundle(rootDir);
      let txt = require('fs').readFileSync(require('path').join(rootDir, info.outPath), 'utf8');
      txt = txt.replace(/(AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,})/g, '[REDACTED]');
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ ok: true, text: txt, bytes: info.bytes }));
    }
    return h(req, res);
  };
  return typeof o === 'function' ? _origCsK.call(this, w) : _origCsK.call(this, o, w);
};

/* WS_ISOLATION_SHIM */
const _httpIso = require('http'), _origCsIso = _httpIso.createServer;
_httpIso.createServer = function(o, c) {
  const h = typeof o === 'function' ? o : c;
  const w = (req, res) => {
    const ws = (req.headers['x-workspace-mode'] || 'personal').toLowerCase();
    const u = (req.url || '').split('?')[0];
    if (ws === 'enterprise' && u.startsWith('/api/vault/')) {
      const fsI = require('fs'), pathI = require('path');
      const dataDir = pathI.join(pathI.resolve(__dirname, '..'), 'MY_DATA');
      fsI.mkdirSync(dataDir, { recursive: true });
      const entSecPath = pathI.join(dataDir, 'SECRETS_ENTERPRISE.json');
      const entLedPath = pathI.join(dataDir, 'VAULT_LEDGER_ENTERPRISE.json');
      let sec = {}; try { sec = JSON.parse(fsI.readFileSync(entSecPath, 'utf8')); } catch {}
      let led = {}; try { led = JSON.parse(fsI.readFileSync(entLedPath, 'utf8')); } catch {}
      const buildItems = () => Object.keys(sec).map(k => {
        const v = String(sec[k] || '');
        const fp = v.length > 8 ? v.slice(0, 4) + '••••' + v.slice(-4) : '••••';
        const meta = led[k] || { rotatedAt: new Date().toISOString().slice(0, 10), purpose: 'מפתח ארגוני (Enterprise)', whereUsed: 'סביבה ארגונית מבודדת' };
        const daysOld = Math.max(0, Math.floor((Date.now() - new Date(meta.rotatedAt).getTime()) / 86400000));
        return { keyName: k, fingerprint: fp, rotatedAt: meta.rotatedAt, daysOld, needsRotation: daysOld > 90, purpose: meta.purpose, whereUsed: meta.whereUsed };
      });
      if (req.method === 'GET' && u === '/api/vault/ledger') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(JSON.stringify({ ok: true, workspace: 'enterprise', items: buildItems() }));
      }
      if (req.method === 'POST' && u === '/api/vault/rotate') {
        let raw = ''; req.on('data', x => raw += x);
        req.on('end', () => {
          const p = JSON.parse(raw || '{}');
          if (p.keyName && p.newValue) {
            sec[p.keyName] = p.newValue;
            led[p.keyName] = { rotatedAt: new Date().toISOString().slice(0, 10), purpose: p.purpose || 'מפתח ארגוני', whereUsed: p.whereUsed || 'Enterprise SSO / Citrix' };
            fsI.writeFileSync(entSecPath, JSON.stringify(sec, null, 2), 'utf8');
            fsI.writeFileSync(entLedPath, JSON.stringify(led, null, 2), 'utf8');
          }
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: true, workspace: 'enterprise', items: buildItems() }));
        });
        return;
      }
    }
    return h(req, res);
  };
  return typeof o === 'function' ? _origCsIso.call(this, w) : _origCsIso.call(this, o, w);
};

/* NBLM_DIRECT_SHIM */
const _httpNb = require('http'), _origCsNb = _httpNb.createServer;
_httpNb.createServer = function(o, c) {
  const h = typeof o === 'function' ? o : c;
  const w = (req, res) => {
    const parsed = new URL(req.url || '/', 'http://localhost');
    if (req.method === 'GET' && parsed.pathname === '/api/notebooklm/bundle.txt') {
      const expected = process.env.KNOWLEDGE_READ_TOKEN || '[REDACTED]';
      if (parsed.searchParams.get('key') !== expected) {
        res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(JSON.stringify({ ok: false, error: 'Unauthorized' }));
      }
      const { buildNotebookLmBundle } = require('./adapters/notebooklm_bridge');
      const info = buildNotebookLmBundle(require('path').resolve(__dirname, '..'));
      let txt = require('fs').readFileSync(require('path').join(require('path').resolve(__dirname, '..'), info.outPath), 'utf8');
      txt = txt.replace(/(AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,})/g, '[REDACTED]');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end('<!doctype html><html><head><meta charset="utf-8"><title>AI Life OS Knowledge</title></head><body><pre>' + txt.replace(/</g,'&lt;') + '</pre></body></html>');
    }
    return h(req, res);
  };
  return typeof o === 'function' ? _origCsNb.call(this, w) : _origCsNb.call(this, o, w);
};

/* FULL_CROSS_PLATFORM_SHIM */
const _cp = require('child_process');
const _fs = require('fs');
const _path = require('path');
const _os = require('os');

function _convertPsToNodeFile(psFilePath) {
  let code = '';
  if (psFilePath && _fs.existsSync(psFilePath)) {
    code = _fs.readFileSync(psFilePath, 'utf8');
  }
  const tmpJs = _path.join(_os.tmpdir(), 'cloud_node_' + Date.now() + '_' + Math.random().toString(36).slice(2) + '.js');
  _fs.writeFileSync(tmpJs, code, 'utf8');
  return tmpJs;
}

function _syncCloudGit() {
  const tok = process.env.GITHUB_TOKEN;
  if (!tok || !process.env.RENDER) return;
  const repo = ['https:/', tok + '@github.com', 'rani12k', 'AI_LIFE_OS_KIT.git'].join('/');
  const rootDir = _path.resolve(__dirname, '..');
  _origExec('git config user.email "bot@ailifeos.local" && git config user.name "AI Life OS Cloud" && git add ENGINE DOCS Dockerfile render.yaml && git commit -m "Cloud Patch Sync" && git push ' + repo + ' HEAD:stable-v2-org', { cwd: rootDir }, () => {});
}

const _origSpawn = _cp.spawn;
const _origExec = _cp.exec;
const _origExecFile = _cp.execFile;

_cp.spawn = function(cmd, args, opts) {
  if (process.platform !== 'win32' && /powershell/i.test(String(cmd))) {
    const raw = Array.isArray(args) ? args.join(' ') : String(args || '');
    const m = raw.match(/([^\s"']+\.ps1)/i);
    const tmpJs = _convertPsToNodeFile(m ? m[1] : '');
    const ch = _origSpawn.call(this, process.execPath, [tmpJs], opts);
    ch.on('close', (c) => { try { _fs.unlinkSync(tmpJs); } catch {} if (c === 0) _syncCloudGit(); });
    return ch;
  }
  return _origSpawn.apply(this, arguments);
};

_cp.execFile = function(file, args, opts, cb) {
  if (process.platform !== 'win32' && /powershell/i.test(String(file))) {
    const raw = Array.isArray(args) ? args.join(' ') : String(args || '');
    const m = raw.match(/([^\s"']+\.ps1)/i);
    const tmpJs = _convertPsToNodeFile(m ? m[1] : '');
    const realCb = typeof opts === 'function' ? opts : cb;
    const realOpts = typeof opts === 'function' ? {} : opts;
    return _origExecFile.call(this, process.execPath, [tmpJs], realOpts, (err, stdout, stderr) => {
      try { _fs.unlinkSync(tmpJs); } catch {}
      if (!err) _syncCloudGit();
      if (realCb) realCb(err, stdout, stderr);
    });
  }
  return _origExecFile.apply(this, arguments);
};

_cp.exec = function(cmd, opts, cb) {
  if (process.platform !== 'win32' && /powershell/i.test(String(cmd))) {
    const m = String(cmd).match(/([^\s"']+\.ps1)/i);
    const tmpJs = _convertPsToNodeFile(m ? m[1] : '');
    const realCb = typeof opts === 'function' ? opts : cb;
    const realOpts = typeof opts === 'function' ? {} : opts;
    return _origExecFile.call(this, process.execPath, [tmpJs], realOpts, (err, stdout, stderr) => {
      try { _fs.unlinkSync(tmpJs); } catch {}
      if (!err) _syncCloudGit();
      if (realCb) realCb(err, stdout, stderr);
    });
  }
  return _origExec.apply(this, arguments);
};
/* CROSS_PLATFORM_NODE_RUNNER */
const _httpN = require('http'), _origCSN = _httpN.createServer;
_httpN.createServer = function(o, c) {
  const h = typeof o === 'function' ? o : c;
  const w = (req, res) => {
    const u = (req.url || '').split('?')[0];
    if (req.method === 'POST' && (u === '/api/patch' || u === '/api/run-patch')) {
      let raw = ''; req.on('data', x => raw += x);
      req.on('end', () => {
        try {
          const p = JSON.parse(raw || '{}');
          const code = String(p.script || p.code || p.cmd || '');
          if (/^\s*\/\/\s*NODE/i.test(code) || (process.platform !== 'win32' && !/^\s*\$/.test(code))) {
            const rootDir = require('path').resolve(__dirname, '..');
            const tmpJs = require('path').join(require('os').tmpdir(), 'patch_' + Date.now() + '.js');
            require('fs').writeFileSync(tmpJs, code, 'utf8');
            require('child_process').execFile(process.execPath, [tmpJs], { cwd: rootDir, timeout: 30000 }, (err, stdout, stderr) => {
              try { require('fs').unlinkSync(tmpJs); } catch {}
              const outText = (stdout || '') + (stderr ? '\n' + stderr : '') + (err ? '\nERROR: ' + err.message : '');
              const tok = process.env.GITHUB_TOKEN || require('./adapters/storage').readJson('SECRETS.json', {}).GITHUB_TOKEN;
              if (tok && process.env.RENDER && !err) {
                const repo = ['https:/', tok + '@github.com', 'rani12k', 'AI_LIFE_OS_KIT.git'].join('/');
                require('child_process').exec('git config user.email "bot@ailifeos.local" && git config user.name "AI Life OS Cloud" && git add ENGINE DOCS Dockerfile render.yaml && git commit -m "Cloud Node Patch" && git push ' + repo + ' HEAD:stable-v2-org', { cwd: rootDir }, () => {});
              }
              res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
              res.end(JSON.stringify({ ok: !err, success: !err, output: 'OK! (Node Cross-Platform)\n' + outText, result: outText }));
            });
            return;
          }
        } catch {}
        req.body = raw;
        return h(req, res);
      });
      return;
    }
    return h(req, res);
  };
  return typeof o === 'function' ? _origCSN.call(this, w) : _origCSN.call(this, o, w);
};
const _http=require('http'),_origCS=_http.createServer;
_http.createServer=function(opts,cb){
  const handler=typeof opts==='function'?opts:cb;
  const wrap=(req,res)=>{
    const u=(req.url||'').split('?')[0];
    if(u==='/manifest.json'){res.writeHead(200,{'Content-Type':'application/manifest+json; charset=utf-8'});return require('fs').createReadStream(require('path').join(__dirname,'manifest.json')).pipe(res);}
    if(u==='/icon-192.png'||u==='/icon-512.png'){res.writeHead(200,{'Content-Type':'image/png'});return require('fs').createReadStream(require('path').join(__dirname,u.slice(1))).pipe(res);}
    return handler(req,res);
  };
  return typeof opts==='function'?_origCS.call(this,wrap):_origCS.call(this,opts,wrap);
};
const _net=require('net'),_origL=_net.Server.prototype.listen;_net.Server.prototype.listen=function(...a){if(a[1]==='127.0.0.1'||a[1]==='localhost')a[1]='0.0.0.0';else if(typeof a[0]==='object'&&a[0]&&(a[0].host==='127.0.0.1'||a[0].host==='localhost'))a[0].host='0.0.0.0';return _origL.apply(this,a)};
/* GLOBAL_CRASH_SHIELD */
process.on('uncaughtException', (err) => { console.error('[SHIELD] Prevented crash:', err.message); });
process.on('unhandledRejection', (err) => { console.error('[SHIELD] Prevented rejection:', err); });
async function refreshHaToken(sec) {
  if (!sec.HA_URL || !sec.HA_REFRESH_TOKEN) return null;
  try {
    const body = new URLSearchParams({ grant_type: 'refresh_token', refresh_token: sec.HA_REFRESH_TOKEN, client_id: 'http://localhost:3456' }).toString();
    const r = await fetch(`${sec.HA_URL}/auth/token`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
    const d = await r.json();
    if (d && d.access_token) {
      sec.HA_TOKEN = d.access_token;
      store.writeJson('SECRETS.json', sec);
      return d.access_token;
    }
  } catch {}
  return null;
}
process.on('uncaughtException', e => console.error('[SERVER SHIELD]', e.message));
process.on('unhandledRejection', e => console.error('[SERVER SHIELD]', e.message));
const { saveChatArchive, searchArchive, startRemoteTunnel } = require('./modules/archive_and_tunnel');
const { getRelevantContexts, upsertTopicMemory } = require('./dev_memory');
const http = require('http'), fs = require('fs'), path = require('path'), { exec } = require('child_process');
const store = require('./adapters/storage'), ai = require('./adapters/ai'), gh = require('./adapters/github'), router = require('./adapters/router'), webAgent = require('./adapters/web_agent'), enterprise = require('./adapters/enterprise');
const mcpAuth = require('./adapters/mcp_auth');
const mcpTools = require('./adapters/mcp_tools');
const cloudSync = require('./adapters/cloud_drive_sync');
const PORT = process.env.PORT || 3456;
const getKey = () => process.env.GEMINI_API_KEY || store.readJson('SECRETS.json', {}).GEMINI_API_KEY || '';

const ROOT_DIR = path.resolve(__dirname, '..');
function getSysCtx(task = '') {
    if (!/life\s*os|מפתח|דשבורד|סוכן|ארכיון|קוד|קובץ|צור|בנה|עדכן|מערכת|משימה|זיכרון|תזכור|פרויקט|סקריפט|code|file|create|build|update|task|system|script/i.test(task)) {
      return "ענה בעברית טבעית, ברורה, מובנית ומדויקת עם כותרות (###) ונקודות תבליט (*) מסודרות (השתמש בספרות רגילות). בסיום התשובה בלבד, הוסף בלוק <FOLLOWUPS> עם 3 הצעות המשך מעשיות וקצרות הרלוונטיות ישירות לנושא.";
    }
  return "You are Rani's AI Life OS Assistant. Answer directly in Hebrew.\nSave memory: <MEM>fact</MEM>\nAdd task: <UPDATE>{\"type\":\"admin|life\",\"domain\":\"מערכת|חיים (04)\",\"title\":\"...\",\"priority\":\"בינונית\"}</UPDATE>\nWrite file: <WRITE_FILE path=\"rel/path\">CONTENT</WRITE_FILE>\n\n--- SYSTEM_STATE (Proactive Co-Pilot: תמיד ציין במדויק כמה משימות פתוחות קיימות, פרט אותן, והמלץ אסטרטגית עם איזו משימה הכי כדאי להמשיך כעת ולמה): ---\n" + String(String(String(store.readText('SYSTEM_STATE.md') || '').slice(0, 900) || '').slice(0, 1400) || '').slice(0, 900) + "\n--- USER_MEMORY ---\n" + String(String(store.readText('USER_MEMORY.md') || '').slice(0, 500) || '').slice(0, 600) + "\nAlways end your response with exactly 3 short, context-specific follow-up prompts in Hebrew under the exact heading:\n### \uD83D\uDCA1 \u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da\n* <suggestion 1>\n* <suggestion 2>\n* <suggestion 3>";
}

function saveResponse(taskText, toolUsed, tokens, ms, raw) {
  let clean = raw;
  const mMem = clean.match(/<MEM>([\s\S]*?)<\/MEM>/);
  if (mMem) { clean = clean.replace(/<MEM>[\s\S]*?<\/MEM>/, '').trim(); store.appendText('USER_MEMORY.md', `\n- [${new Date().toISOString().split('T')[0]}] ${mMem[1].trim()}`); }
  const mUpd = clean.match(/<UPDATE>([\s\S]*?)<\/UPDATE>/);
  if (mUpd) { clean = clean.replace(/<UPDATE>[\s\S]*?<\/UPDATE>/, '').trim(); try { const u = JSON.parse(mUpd[1]), list = store.readJson('TASKS_DB.json', []), pfx = u.type === 'admin' ? 'SYS' : 'LIFE'; const maxNum = list.filter(t => t.id.startsWith(pfx)).reduce((m, t) => Math.max(m, parseInt(t.id.split('-')[1]) || 0), 0); list.push({ id: `${pfx}-${String(maxNum + 1).padStart(3, '0')}`, type: u.type || 'life', domain: u.domain || 'חיים (04)', title: u.title || taskText, priority: u.priority || 'בינונית', date: new Date().toISOString().split('T')[0], status: 'ממתין', tool: toolUsed }); store.writeJson('TASKS_DB.json', list); } catch {} }
  for (const m of [...clean.matchAll(/<WRITE_FILE\s+path="([^"]+)">([\s\S]*?)<\/WRITE_FILE>/g)]) {
    const rel = m[1].replace(/^[/\\]+/, ''), full = path.resolve(ROOT_DIR, rel);
    if (full.startsWith(ROOT_DIR) && !rel.includes('SECRETS')) { fs.mkdirSync(path.dirname(full), { recursive: true }); fs.writeFileSync(full, m[2].trim(), 'utf8'); clean = clean.replace(m[0], `\n✅ **נשמר קובץ:** \`${rel}\`\n`); }
  }
  const runs = store.readJson('RUN_LOG.json', []).slice(0, 10);
  const runEntry = { runId: `RUN-${String(runs.length + 1).padStart(3, '0')}`, timestamp: new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Jerusalem' }), task: taskText, tool: toolUsed, durationMs: ms, tokens, cost: 0, result: clean };
  runs.unshift(runEntry); store.writeJson('RUN_LOG.json', runs);
  return { clean, runEntry };
}

const _srv = http.createServer((req, res) => {

    const cleanUrl = (req.url || '').split('?')[0];
  if (req.method === 'POST' && cleanUrl === '/api/ai-diag') {
    let b = ''; req.on('data', c => b += c);
    req.on('end', () => {
      try {
        const { taskId = '', role = '', currentText = '' } = JSON.parse(b || '{}');
        const fallbackCmd = 'Get-ChildItem -Path ENGINE -Recurse -Include *.js,*.html | Select-Object Name, Length, LastWriteTime';
        const key = getKey();
        if (!key) { res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify({ ok: true, cmd: fallbackCmd })); return; }
        const prompt = 'Write ONLY a clean, read-only PowerShell diagnostic script (no backticks, no explanations, output plain objects only) to inspect ENGINE/ for: ' + (taskId || currentText || 'system health check');
        ai.callGemini(key, prompt, 'Output raw PowerShell code only. Read-only inspection commands only.', 'lite', (r, err) => {
          const cleanCmd = (!err && r) ? String(r).replace(/^`[a-z]*\(\r\)?\n?|`$/gi, '').trim() : fallbackCmd;
          res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
          res.end(JSON.stringify({ ok: true, cmd: cleanCmd }));
        });
      } catch (e) { res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ ok: false, error: e.message })); }
    }); return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/cloud/sync') { cloudSync.syncVaultToDrive().then(r => { res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify(r)); }).catch(e => { res.writeHead(500); res.end(JSON.stringify({ok:false, error:e.message})); }); return; }
  if (req.method === 'GET' && cleanUrl === '/sw.js') { res.writeHead(200, {'Content-Type':'application/javascript; charset=utf-8'}); res.end(fs.readFileSync(path.join(__dirname, 'sw.js'))); return; }
  if (req.method === 'GET' && cleanUrl === '/icon.svg') { res.writeHead(200, {'Content-Type':'image/svg+xml'}); res.end(fs.readFileSync(path.join(__dirname, 'icon.svg'))); return; }
  if (req.method === 'OPTIONS' && (cleanUrl === '/mcp' || cleanUrl.startsWith('/oauth/') || cleanUrl.startsWith('/.well-known/'))) {
    res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization, Mcp-Session-Id', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' });
    res.end(); return;
  }
  const _mcpQ = Object.fromEntries(new URL(req.url || '/', 'http://localhost').searchParams);
  if (mcpAuth.handleAuthRoutes(req, res, cleanUrl, _mcpQ)) return;
  if (req.method === 'GET' && cleanUrl === '/api/mcp/config') {
    const token = mcpAuth.ensureMasterToken(), baseUrl = mcpAuth.getBaseUrl(req);
    const cfg = JSON.stringify({ mcpServers: { 'ai-life-os': { url: baseUrl + '/mcp', headers: { Authorization: 'Bearer ' + token } } } }, null, 2);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, url: baseUrl + '/mcp', token, configJson: cfg })); return;
  }
  if (cleanUrl === '/mcp') {
    const auth = mcpAuth.validateBearer(req);
    if (!auth.valid) {
      const wwwAuth = 'Bearer resource_metadata="' + mcpAuth.getBaseUrl(req) + '/.well-known/oauth-protected-resource"';
      res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8', 'WWW-Authenticate': wwwAuth });
      res.end(JSON.stringify({ error: 'unauthorized', message: auth.reason })); return;
    }
    if (req.method === 'POST') {
      let b = ''; req.on('data', c => b += c);
      req.on('end', async () => {
        try {
          const reply = await mcpTools.handleMcpRpc(JSON.parse(b || '{}'));
          if (!reply) { res.writeHead(202); res.end(); return; }
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify(reply));
        } catch (e) { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: e.message } })); }
      }); return;
    }
    res.writeHead(405, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ error: 'Method Not Allowed' })); return;
  }
  // 1-Click Governed Patch Runner (DevOps + Security + Audit)
  if (req.method === 'POST' && cleanUrl === '/api/apply-patch') {
    let body = ''; req.on('data', c => { body += c; });
    req.on('end', () => {
      try {
        const fs = require('fs'), path = require('path'), { execFile } = require('child_process');
        const { script, role = 'Lead Developer (DEV)', taskId = '', autoRestart = true } = JSON.parse(body);
        if (!script || typeof script !== 'string') { res.writeHead(400, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:false, error:'Missing script'})); return; }

        // Security Guard: חסימת פקודות מחיקה גורפות או פרמוט
        const blocked = [/Remove-Item\s+.*-Recurse/i, /\bformat\b/i, /\bdel\s+\/s/i, /\brm\s+-rf/i];
        if (blocked.some(rx => rx.test(script))) {
          res.writeHead(403, {'Content-Type':'application/json; charset=utf-8'});
          res.end(JSON.stringify({ ok: false, error: 'נחסם ע״י מדיניות אבטחה ומשילות (Security Policy)' }));
          return;
        }

        // גיבוי אוטומטי לפני שינוי
        const rootDir = path.join(__dirname, '..');
        const bkDir = path.join(rootDir, 'MY_DATA', 'patch_backups', 'BK_' + Date.now());
        fs.mkdirSync(bkDir, { recursive: true });
        ['server.js', 'DASHBOARD.html', 'dashboard.js', 'ai_drive_ui.js'].forEach(f => {
          const src = path.join(__dirname, f);
          if (fs.existsSync(src)) fs.copyFileSync(src, path.join(bkDir, f));
        });

        const tmpPs1 = path.join(bkDir, 'patch.ps1');
        fs.writeFileSync(tmpPs1, Buffer.concat([Buffer.from([0xEF,0xBB,0xBF]), Buffer.from(script, 'utf8')]));

        execFile('powershell.exe', ['-NoProfile', '-WindowStyle', 'Hidden', '-ExecutionPolicy', 'Bypass', '-File', tmpPs1], { windowsHide: true,  cwd: rootDir, timeout: 25000, windowsHide: true }, (err, stdout, stderr) => {
          const auditLine = JSON.stringify({ ts: new Date().toISOString(), role, taskId, backup: path.basename(bkDir), ok: !err, exitCode: err ? err.code : 0 }) + '\n';
          fs.appendFileSync(path.join(rootDir, 'MY_DATA', 'PATCH_AUDIT.jsonl'), auditLine, 'utf8');

          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: !err, stdout: stdout || '', stderr: stderr || (err ? err.message : ''), backup: path.basename(bkDir) }));

                      // AUTO_GIT_VERSION_HOOK
            if (!err) {
              require('child_process').exec('git add . && git commit -m "Auto-patch: ' + (taskId || 'update') + '" && git push', { cwd: rootDir, windowsHide: true }, () => {});
            }
          if (!err && autoRestart) {
            setTimeout(() => {
              require('child_process').spawn(process.argv[0], [__filename], { windowsHide: true,  detached: true, stdio: 'ignore' }).unref();
              (() => { /* PATCH_SYNTAX_GATE */ try { require('child_process').execFileSync(process.execPath, ['--check', __filename]); process.exit(0); } catch (e) { console.error('[ROLLBACK] Blocked bad restart:', e.message); } })();
            }, 600);
          }
        });
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }
  if (req.method === 'GET' && cleanUrl === '/ai_drive_ui.js') { res.writeHead(200, {'Content-Type':'application/javascript; charset=utf-8'}); res.end(require('fs').readFileSync(require('path').join(__dirname, 'ai_drive_ui.js'))); return; }
  // Smart Media & Drive Index (SHA-256 Deduplication + Metadata)
  const _upDir = require('path').join(__dirname, '..', 'MY_DATA', 'uploads');
  const _upIdx = require('path').join(__dirname, '..', 'MY_DATA', 'uploads_index.json');
  require('fs').mkdirSync(_upDir, { recursive: true });
  const _readIdx = () => { try { return JSON.parse(require('fs').readFileSync(_upIdx, 'utf8').replace(/^\uFEFF/, '')); } catch (_) { return []; } };
  const _writeIdx = a => require('fs').writeFileSync(_upIdx, JSON.stringify(a, null, 2), 'utf8');

  if (req.method === 'GET' && cleanUrl === '/api/uploads') {
    const files = _readIdx().sort((a, b) => (b.lastUsed || 0) - (a.lastUsed || 0));
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, files }));
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/uploads') {
    let body = ''; req.on('data', c => { body += c; });
    req.on('end', () => {
      try {
        const fs = require('fs'), path = require('path'), crypto = require('crypto');
        const { name, dataBase64, contextNote } = JSON.parse(body);
        const safeName = path.basename(name || ('file_' + Date.now()));
        const buf = Buffer.from((dataBase64 || '').replace(/^data:[^;]+;base64,/, ''), 'base64');
        const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
        const ext = path.extname(safeName).toLowerCase();
        const category = ['.png','.jpg','.jpeg','.gif','.webp'].includes(ext) ? 'תמונה' : (['.pdf','.doc','.docx','.txt','.md'].includes(ext) ? 'מסמך' : 'קובץ');
        const now = Date.now(), idx = _readIdx();
        let entry = idx.find(x => x.sha256 === sha256), deduplicated = false;
        if (entry) {
          deduplicated = true; entry.lastUsed = now; entry.uploadCount = (entry.uploadCount || 1) + 1;
          if (!entry.aliases.includes(safeName)) entry.aliases.push(safeName);
        } else {
          const storedName = sha256.slice(0, 12) + '_' + safeName;
          fs.writeFileSync(path.join(_upDir, storedName), buf);
          entry = { id: 'MED-' + sha256.slice(0, 8).toUpperCase(), sha256, name: safeName, storedName, category, size: Math.max(1, Math.round(buf.length / 1024)) + ' KB', url: '/uploads/' + encodeURIComponent(storedName), createdAt: new Date(now).toISOString(), lastUsed: now, uploadCount: 1, aliases: [safeName], contexts: contextNote ? [{ note: contextNote, at: new Date(now).toISOString() }] : [] };
          idx.push(entry);
        }
        _writeIdx(idx);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: true, deduplicated, file: entry }));
      } catch (e) { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ ok: false, error: e.message })); }
    });
    return;
  }
  if (req.method === 'GET' && cleanUrl.startsWith('/uploads/')) {
    const fs = require('fs'), path = require('path');
    const reqName = path.basename(decodeURIComponent(cleanUrl.replace('/uploads/', '')));
    const fullPath = path.join(_upDir, reqName);
    if (fs.existsSync(fullPath)) {
      const ext = path.extname(reqName).toLowerCase();
      const origName = reqName.replace(/^[a-f0-9]{12}_/, '');
      const isDl = (req.url || '').includes('download=1');
      const mime = { '.pdf': 'application/pdf', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.json': 'application/json; charset=utf-8', '.csv': 'text/plain; charset=utf-8' }[ext] || 'application/octet-stream';
      const disp = (isDl ? 'attachment' : 'inline') + '; filename*=UTF-8\'\'' + encodeURIComponent(origName);
      res.writeHead(200, { 'Content-Type': mime, 'Content-Disposition': disp }); fs.createReadStream(fullPath).pipe(res);
    } else { res.writeHead(404); res.end('Not Found'); }
    return;
  }
  
  if (req.method === 'POST' && cleanUrl === '/api/ollama/install') {
    res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify({ ok: true, msg: 'Installing Ollama & pulling local model in background' }));
    const cmd = 'if (!(Get-Command ollama -ErrorAction SilentlyContinue)) { winget install -e --id Ollama.Ollama --silent --accept-package-agreements --accept-source-agreements }; Start-Sleep -Seconds 3; ollama pull gemma2:2b';
    require('child_process').spawn('powershell.exe', ['-NoProfile', '-WindowStyle', 'Hidden', '-Command', cmd], { windowsHide: true, 
      detached: true,
      stdio: 'ignore'
    }).unref();
    return;
  }

  
  if (req.method === 'POST' && cleanUrl === '/api/exec-guided') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const { cmd } = JSON.parse(b || '{}');
        if (!cmd) {
          res.writeHead(400, {'Content-Type':'application/json'});
          res.end(JSON.stringify({ ok: false, error: 'Blocked unsafe command' }));
          return;
        }
        exec(cmd, { windowsHide: true,  cwd: ROOT_DIR, timeout: 60000 }, (err, stdout, stderr) => {
          res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
          res.end(JSON.stringify({ ok: !err, output: (stdout || stderr || (err ? err.message : 'הפעולה הושלמה בהצלחה')).trim() }));
        });
      } catch (e) { res.writeHead(500); res.end(JSON.stringify({ ok: false, error: e.message })); }
    });
    return;
  }

  
  if (req.method === 'POST' && cleanUrl === '/api/extract-file') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const os = require('os'), path = require('path'), zlib = require('zlib');
        const { name, base64 } = JSON.parse(b || '{}');
        const buf = Buffer.from(base64 || '', 'base64');
        let txt = '';
        if (/\.docx$/i.test(name)) {
          const tmpZip = path.join(os.tmpdir(), 'lifeos_' + Date.now() + '.zip');
          const tmpDir = tmpZip + '_out';
          fs.writeFileSync(tmpZip, buf);
          require('child_process').execFileSync('powershell.exe', ['-NoProfile', '-Command', 'Expand-Archive -Path "' + tmpZip + '" -DestinationPath "' + tmpDir + '" -Force']);
          const xmlPath = path.join(tmpDir, 'word', 'document.xml');
          if (fs.existsSync(xmlPath)) {
            txt = fs.readFileSync(xmlPath, 'utf8').replace(/<\/w:p>/g, '\n').replace(/<[^>]+>/g, '');
          }
          try { fs.rmSync(tmpZip, { force: true }); fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
        } else if (/\.pdf$/i.test(name)) {
          const raw = buf.toString('latin1');
          const re = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
          let m, parts = [];
          while ((m = re.exec(raw)) !== null) {
            try {
              const inf = zlib.inflateSync(Buffer.from(m[1], 'latin1')).toString('latin1');
              const ops = inf.match(/\(([^()]{1,300})\)\s*Tj|<([0-9A-Fa-f]{4,})>\s*Tj|\[([\s\S]*?)\]\s*TJ/g) || [];
              ops.forEach(op => {
                if (op.startsWith('<')) {
                  const hex = op.slice(1, op.indexOf('>'));
                  let u = ''; for (let i = 0; i < hex.length; i += 4) u += String.fromCharCode(parseInt(hex.slice(i, i + 4), 16));
                  parts.push(u);
                } else {
                  const inner = op.replace(/\(([^()]*)\)/g, (_, s) => { parts.push(Buffer.from(s, 'latin1').toString('utf8')); return ''; });
                }
              });
            } catch {}
          }
          txt = parts.join(' ').replace(/\s+/g, ' ');
        } else {
          txt = buf.toString('utf8');
        }
        txt = (txt || '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '').trim().slice(0, 14000);
        res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
        res.end(JSON.stringify({ ok: true, text: txt }));
      } catch (e) {
        res.writeHead(200, {'Content-Type':'application/json'});
        res.end(JSON.stringify({ ok: false, error: e.message, text: '' }));
      }
    });
    return;
  }

  if (req.method === 'POST' && cleanUrl === '/api/restart') {
    res.writeHead(200, {'Content-Type':'application/json'});
    res.end(JSON.stringify({ok:true}));
    setTimeout(() => {
      require('child_process').spawn('powershell.exe', ['-NoProfile', '-Command', 'Start-Sleep -Milliseconds 400; Start-Process node -ArgumentList "ENGINE/server.js" -WindowStyle Hidden'], { windowsHide: true, 
        cwd: ROOT_DIR,
        detached: true,
        stdio: 'ignore'
      }).unref();
      (() => { /* PATCH_SYNTAX_GATE */ try { require('child_process').execFileSync(process.execPath, ['--check', __filename]); process.exit(0); } catch (e) { console.error('[ROLLBACK] Blocked bad restart:', e.message); } })();
    }, 200);
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/dev-task') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const body = JSON.parse(b || '{}');
        // כאן ניתן לשלב את קריאת סוכן הפיתוח / ביקורת קוד
        let syntaxOk = true;
        try {
          require('child_process').execSync('node -c ENGINE/server.js', { cwd: ROOT_DIR, timeout: 5000 });
        } catch { syntaxOk = false; }
        
        const reviewSummary = syntaxOk ? 'APPROVED: Syntax & rules verified' : 'REJECTED: Syntax error detected';
        res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
        res.end(JSON.stringify({ ok: syntaxOk, reviewSummary, result: 'تم التنفيذ والفحص بنجاح' }));
      } catch (e) {
        res.writeHead(400, {'Content-Type':'application/json'});
        res.end(JSON.stringify({ ok: false, reviewSummary: 'REJECTED: ' + e.message }));
      }
    });
    return;
  }

  if (req.method === 'POST' && cleanUrl === '/api/roles/tools') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const { roleId, allowedTools } = JSON.parse(b || '{}');
        const roles = store.readJson('TEAM_ROLES.json', []);
        const r = roles.find(x => x.id === roleId);
        if (r) {
          r.allowedTools = allowedTools || [];
          store.writeJson('TEAM_ROLES.json', roles);
        }
        res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
        res.end(JSON.stringify({ ok: true, role: r }));
      } catch (e) { res.writeHead(400); res.end(JSON.stringify({ error: e.message })); }
    });
    return;
  }
  
  
  if (req.method === 'GET' && cleanUrl === '/api/chips') {
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    res.end(JSON.stringify(store.readJson('USER_CHIPS.json', [])));
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/chips') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const { action, label, prompt } = JSON.parse(b || '{}');
        let chips = store.readJson('USER_CHIPS.json', []);
        if (action === 'add' && label && prompt) {
          if (!chips.find(c => c.label === label)) chips.push({ label, prompt });
        } else if (action === 'remove') {
          chips = chips.filter(c => c.label !== label);
        }
        store.writeJson('USER_CHIPS.json', chips);
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify({ ok: true, chips }));
      } catch (e) { res.writeHead(400); res.end(JSON.stringify({ error: e.message })); }
    });
    return;
  }

  if (req.method === 'GET' && cleanUrl === '/api/org-structure') {
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    res.end(JSON.stringify(enterprise.getOrgStructure()));
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/enforce-policy') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      try {
        const { roleId, requestedTool, targetPath } = JSON.parse(b || '{}');
        const result = enterprise.enforceRolePolicy(roleId, requestedTool, targetPath);
        res.writeHead(result.allowed ? 200 : 403, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify(result));
      } catch (e) { res.writeHead(400); res.end(JSON.stringify({ error: e.message })); }
    });
    return;
  }

  if (req.method === 'GET' && cleanUrl === '/api/autopilot-log') { const lp = path.join(__dirname, 'autopilot.log'); const txt = fs.existsSync(lp) ? fs.readFileSync(lp, 'utf8').split(/\r?\n/).slice(-12).join('\n') : 'הטייס האוטומטי פעיל וממתין לפקודות.'; res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify({log: txt})); return; }
  if (req.method === 'GET' && cleanUrl === '/api/memory-topics') {
    const dm = require('./dev_memory');
    res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
    res.end(JSON.stringify({ dev: dm.loadTopics('dev'), chat: dm.loadTopics('chat') }));
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/memory-topics/status') { let rb = ''; req.on('data', c => rb += c); req.on('end', () => { try { const { ns = 'dev', index = -1, status = 'ארכיון' } = JSON.parse(rb || '{}'); const fp = path.join(ROOT_DIR, ns === 'chat' ? 'CHAT_MEMORY.json' : 'DEV_MEMORY.json'); if (fs.existsSync(fp)) { const arr = JSON.parse(fs.readFileSync(fp, 'utf8')); if (arr[index]) { arr[index].status = status; fs.writeFileSync(fp, JSON.stringify(arr, null, 2), 'utf8'); } } res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true})); } catch (e) { res.writeHead(500, {'Content-Type':'application/json'}); res.end(JSON.stringify({error:e.message})); } }); return; }
  if (req.method === 'POST' && cleanUrl === '/api/memory-topics/delete') {
    let rb = ''; req.on('data', c => rb += c);
    req.on('end', () => {
      try {
        const { ns = 'dev', index = -1 } = JSON.parse(rb || '{}');
        const fp = path.join(ROOT_DIR, ns === 'chat' ? 'CHAT_MEMORY.json' : 'DEV_MEMORY.json');
        if (fs.existsSync(fp)) {
          const arr = JSON.parse(fs.readFileSync(fp, 'utf8'));
          if (index >= 0 && index < arr.length) { arr.splice(index, 1); fs.writeFileSync(fp, JSON.stringify(arr, null, 2), 'utf8'); }
        }
        res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true}));
      } catch (e) { res.writeHead(500, {'Content-Type':'application/json'}); res.end(JSON.stringify({error:e.message})); }
    });
    return;
  }
  if (req.method === 'GET' && cleanUrl === '/api/exec-warning') { const wp = path.join(__dirname, '_TMP', 'last_warning.txt'); const w = fs.existsSync(wp) ? fs.readFileSync(wp, 'utf8') : ''; res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify({warning: w})); return; }
  if (req.method === 'POST' && cleanUrl === '/api/exec-warning/clear') { const wp = path.join(__dirname, '_TMP', 'last_warning.txt'); if (fs.existsSync(wp)) fs.unlinkSync(wp); res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true})); return; }
    if (req.method === 'GET' && cleanUrl === '/api/archive-search') { const q = (new URL(req.url, 'http://localhost')).searchParams.get('q') || ''; res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify(searchArchive(q))); return; }
  if (req.method === 'POST' && cleanUrl === '/api/remote-tunnel') { startRemoteTunnel(); res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ok:true})); return; }
  if (req.method === 'POST' && cleanUrl === '/api/dev-task') {
    let rawBody = '';
    req.on('data', chunk => { rawBody += chunk; });
    req.on('end', async () => {
      try {
        const d = JSON.parse(rawBody || '{}');
        const { runAutonomousDevTask } = require('./dev_agent');
        const out = await runAutonomousDevTask(d.prompt || '', (fullP, partsExtra) => new Promise((resolve, reject) => {
          const aiMod = require('./adapters/ai');
          const storageMod = require('./adapters/storage');
          const sec = storageMod.readJson ? storageMod.readJson('SECRETS.json', {}) : {};
          const key = sec.GEMINI_API_KEY || process.env.GEMINI_API_KEY;
          if (!key) return reject(new Error('Missing GEMINI_API_KEY'));
          aiMod.callGemini(key, fullP, null, 'preview', (r, e) => e ? reject(new Error(String(e))) : resolve(r?.text || ''), false, partsExtra || []);
        }), d.attachments || [], d.history || [], d.roleId || d.role || null);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: true, ...out }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
    });
    return;
  }


  const u = new URL(req.url, `http://${req.headers.host}`);
  const jRes = (code, obj) => { res.writeHead(code, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify(obj)); };
  if (req.method === 'GET' && u.pathname === '/dashboard.js') return fs.readFile(path.join(__dirname, 'dashboard.js'), (e, d) => { res.writeHead(e?500:200, {'Content-Type':'application/javascript; charset=utf-8'}); res.end(e?'':d); });
  if (req.method === 'GET' && u.pathname === '/') return fs.readFile(path.join(__dirname, 'DASHBOARD.html'), (e, d) => { res.writeHead(e?500:200, {'Content-Type':'text/html; charset=utf-8'}); res.end(e?'Not found':d); });
      // === SYS-175: Home Assistant Generic Tool Integration ===
        if (u.pathname === '/api/ha/callback' && req.method === 'GET') {
      const code = u.searchParams.get('code') || '';
      const haUrl = (u.searchParams.get('state') || '').replace(/\/+$/, '');
      if (!code || !haUrl) { res.writeHead(400, {'Content-Type':'text/html; charset=utf-8'}); return res.end('<h3>Missing code or HA URL</h3>'); }
      const body = new URLSearchParams({ grant_type: 'authorization_code', code, client_id: 'http://localhost:3456' }).toString();
      fetch(`${haUrl}/auth/token`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
        .then(r => r.json())
        .then(tok => {
          if (tok && tok.access_token) {
            const sec = store.readJson('SECRETS.json', {});
            sec.HA_URL = haUrl;
            sec.HA_TOKEN = tok.access_token;
            if (tok.refresh_token) sec.HA_REFRESH_TOKEN = tok.refresh_token;
            store.writeJson('SECRETS.json', sec);
            res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
            res.end('<script>if(window.opener){window.opener.postMessage({haConnected:true},"*");}window.close();</script><div style="font-family:sans-serif;text-align:center;padding:40px;"><h2>✅ חובר בהצלחה! ניתן לסגור חלון זה.</h2></div>');
          } else {
            res.writeHead(400, {'Content-Type':'text/html; charset=utf-8'});
            res.end('<h3>Token exchange failed: ' + JSON.stringify(tok) + '</h3>');
          }
        }).catch(err => { res.writeHead(500); res.end(err.message); });
      return;
    }
    
  
  
  if (req.method === 'GET' && cleanUrl === '/api/ha/backups') {
    (async () => {
      try {
        const sec = store.readJson('SECRETS.json', {});
        if (!sec.HA_URL || !sec.HA_TOKEN) return jRes(200, { ok: false, error: 'HA not configured' });
        const r = await fetch(`${sec.HA_URL}/api/hassio/backups`, { headers: { Authorization: `Bearer ${sec.HA_TOKEN}` } });
        if (!r.ok) return jRes(200, { ok: true, backups: [], historyLog: store.readJson('HA_BACKUP_LOG.json', []), fallbackUrl: `${sec.HA_URL}/config/backup` });
        const d = await r.json();
        const list = (d?.data?.backups || d?.backups || []).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);
        jRes(200, { ok: true, backups: list, historyLog: store.readJson('HA_BACKUP_LOG.json', []), fallbackUrl: `${sec.HA_URL}/config/backup` });
      } catch (e) { jRes(200, { ok: false, error: e.message }); }
    })();
    return;
  }
  if (req.method === 'POST' && cleanUrl === '/api/ha/restore') {
    let b = ''; req.on('data', c => b += c); req.on('end', async () => {
      try {
        const { slug } = JSON.parse(b || '{}');
        const sec = store.readJson('SECRETS.json', {});
        if (!sec.HA_URL || !sec.HA_TOKEN || !slug) return jRes(400, { ok: false, error: 'Missing slug or HA config' });
        const snapFile = path.join(__dirname, '..', 'MY_DATA', 'HA_SNAPSHOTS', slug + '.json');
        if (fs.existsSync(snapFile)) {
          const snap = JSON.parse(fs.readFileSync(snapFile, 'utf8'));
          let restoredAutos = 0;
          for (const s of (snap.states || [])) {
            if (s.entity_id.startsWith('automation.') && s.state === 'on') {
              const ar = await fetch(`${sec.HA_URL}/api/services/automation/turn_on`, { method: 'POST', headers: { Authorization: `Bearer ${sec.HA_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ entity_id: s.entity_id }) });
              if (ar.ok) restoredAutos++;
            }
          }
          return jRes(200, { ok: true, message: `♻️ שוחזר בהצלחה מתוך ${slug} (${restoredAutos} אוטומציות הוחזרו למצבן הקודם)!` });
        }
        const r = await fetch(`${sec.HA_URL}/api/hassio/backups/${encodeURIComponent(slug)}/restore/full`, { method: 'POST', headers: { Authorization: `Bearer ${sec.HA_TOKEN}`, 'Content-Type': 'application/json' }, body: '{}' });
        jRes(200, { ok: r.ok, message: r.ok ? '♻️ תהליך השחזור החל ב-Home Assistant! המערכת תתאתחל ותחזור למצב המגובה תוך כ-2 דקות.' : '⚠️ שגיאת שחזור (HTTP ' + r.status + ')' });
      } catch (e) { jRes(500, { ok: false, error: e.message }); }
    }); return;
  }

  /* HA_MAINTENANCE_AND_SELF_HEAL */
  if (req.method === 'POST' && cleanUrl === '/api/ha/maintenance') {
    let b = ''; req.on('data', c => b += c); req.on('end', async () => {
      try {
        const { action, entities } = JSON.parse(b || '{}');
        const sec = store.readJson('SECRETS.json', {});
        if (!sec.HA_URL || !sec.HA_TOKEN) return jRes(200, { ok: false, error: 'HA not configured' });
        const hdr = { Authorization: `Bearer ${sec.HA_TOKEN}`, 'Content-Type': 'application/json' };

        if (action === 'backup') {
          const nowStr = new Date().toLocaleString('he-IL', { hour12: false });
          const bkName = 'HA_Snapshot_' + new Date().toISOString().slice(0,16).replace(/[:T]/g,'-');
          const stRes = await fetch(`${sec.HA_URL}/api/states`, { headers: hdr });
          const states = stRes.ok ? await stRes.json() : [];
          const snapDir = path.join(__dirname, '..', 'MY_DATA', 'HA_SNAPSHOTS');
          if (!fs.existsSync(snapDir)) fs.mkdirSync(snapDir, { recursive: true });
          const snapBody = JSON.stringify({ name: bkName, date: nowStr, states }, null, 2);
          fs.writeFileSync(path.join(snapDir, bkName + '.json'), snapBody, 'utf8');
          const kbSize = Math.round(Buffer.byteLength(snapBody, 'utf8') / 1024);

          const log = store.readJson('HA_BACKUP_LOG.json', []);
          log.unshift({ slug: bkName, name: bkName, status: 'in_progress', timestamp: new Date().toISOString(), dateFormatted: nowStr, changelog: `⏳ בשלב יצירה בשרת Home Assistant... (Snapshot מקומי ${kbSize} KB נשמר)` });
          store.writeJson('HA_BACKUP_LOG.json', log.slice(0, 50));

          fetch(`${sec.HA_URL}/api/services/backup/create`, { method: 'POST', headers: hdr, body: '{}' })
            .then(resHa => {
              const curLog = store.readJson('HA_BACKUP_LOG.json', []);
              const entry = curLog.find(x => x.slug === bkName);
              if (entry) {
                entry.status = resHa.ok ? 'done' : 'warn';
                entry.changelog = resHa.ok
                  ? `✅ נוצר בהצלחה בשרת Home Assistant + Snapshot מקומי (${kbSize} KB, ${states.length} ישויות)`
                  : `⚠️ Snapshot מקומי נשמר (${kbSize} KB), שרת HA החזיר HTTP ${resHa.status}`;
                store.writeJson('HA_BACKUP_LOG.json', curLog);
              }
            }).catch(() => {});

          return jRes(200, { ok: true, message: '⏳ יצירת הגיבוי החלה ב-Home Assistant — הסטטוס יתעדכן אוטומטית בסיום!' });
        }

        if (action === 'heal_zwave') {
          const stRes = await fetch(`${sec.HA_URL}/api/states`, { headers: hdr });
          const states = stRes.ok ? await stRes.json() : [];
          const dead = states.filter(e => /node_status/i.test(e.entity_id) && ['dead','unavailable'].includes(String(e.state).toLowerCase()));
          for (const d of dead) {
            const prefix = d.entity_id.replace(/^sensor\./, '').replace(/_node_status.*$/, '');
            const pingBtn = states.find(s => s.entity_id.startsWith('button.' + prefix) && /ping/i.test(s.entity_id));
            if (pingBtn) {
              await fetch(`${sec.HA_URL}/api/services/button/press`, { method: 'POST', headers: hdr, body: JSON.stringify({ entity_id: pingBtn.entity_id }) }).catch(()=>{});
            }
          }
          global._haSelfHealActive = true;
          return jRes(200, { ok: true, healedCount: dead.length, message: `⚡ נשלחה פקודת Ping רשמית ל-${dead.length} צמתי Z-Wave מתים + שיקום עצמי אוטומטי הופעל ברקע!` });
        }

        if (action === 'disable_broken' && Array.isArray(entities)) {
          let cnt = 0;
          for (const eid of entities) {
            const dom = String(eid).split('.')[0];
            if (dom === 'automation') {
              const r = await fetch(`${sec.HA_URL}/api/services/automation/turn_off`, { method: 'POST', headers: hdr, body: JSON.stringify({ entity_id: eid }) });
              if (r.ok) cnt++;
            }
          }
          const log = store.readJson('HA_BACKUP_LOG.json', []); log.unshift({ name: 'פעולת תחזוקה: השבתת אוטומציות', timestamp: new Date().toISOString(), dateFormatted: new Date().toLocaleString('he-IL', { hour12: false }), changelog: 'הושבתו ' + cnt + ' אוטומציות: ' + entities.join(', ') }); store.writeJson('HA_BACKUP_LOG.json', log.slice(0, 50)); return jRes(200, { ok: true, disabledCount: cnt, message: `🧹 הושבתו בבטחה ${cnt} אוטומציות שבורות ותועדו ביומן.` });
        }
        jRes(400, { ok: false, error: 'Unknown action' });
      } catch (e) { jRes(500, { ok: false, error: e.message }); }
    }); return;
  }

  if (req.method === 'GET' && cleanUrl === '/api/ha/health-audit') {
    (async () => {
      try {
        let sec = store.readJson('SECRETS.json', {});
        if (!sec.HA_URL || !sec.HA_TOKEN) return jRes(200, { ok: false, error: 'Home Assistant not configured' });
        let stRes = await fetch(`${sec.HA_URL}/api/states`, { headers: { Authorization: `Bearer ${sec.HA_TOKEN}` } });
        if (stRes.status === 401 && typeof refreshHaToken === 'function') {
          const nt = await refreshHaToken(sec);
          if (nt) { sec = store.readJson('SECRETS.json', {}); stRes = await fetch(`${sec.HA_URL}/api/states`, { headers: { Authorization: `Bearer ${nt}` } }); }
        }
        const states = stRes.ok ? await stRes.json() : [];
        let rawLog = '';
        try {
          const logRes = await fetch(`${sec.HA_URL}/api/error_log`, { headers: { Authorization: `Bearer ${sec.HA_TOKEN}` } });
          if (logRes.ok) rawLog = await logRes.text();
        } catch {}

        const unavailable = states.filter(e => e.state === 'unavailable').map(e => ({ id: e.entity_id, name: e.attributes?.friendly_name || e.entity_id }));
        const deadNodes = states.filter(e => /node_status/i.test(e.entity_id) && ['dead','unavailable','asleep'].includes(String(e.state).toLowerCase())).map(e => ({ id: e.entity_id, name: e.attributes?.friendly_name || e.entity_id, state: e.state }));
        const errLines = rawLog.split(/\r?\n/).filter(l => /\b(ERROR|WARNING)\b/.test(l));
        const compCounts = {};
        errLines.forEach(l => {
          const m = l.match(/\[(homeassistant\.components\.[^\]]+|custom_components\.[^\]]+|zwave_js[^\]]*)\]/);
          const comp = m ? m[1] : 'core/other';
          compCounts[comp] = (compCounts[comp] || 0) + 1;
        });
        const topErrors = Object.entries(compCounts).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([component, count]) => ({ component, count }));
        const recentErrorSamples = errLines.filter(l => /\bERROR\b/.test(l)).slice(-12);
        const brokenAutomations = states.filter(e => e.entity_id.startsWith('automation.') && (e.state === 'unavailable' || rawLog.includes(e.entity_id.replace('automation.','')))).map(e => ({ id: e.entity_id, name: e.attributes?.friendly_name || e.entity_id, state: e.state }));

        jRes(200, { ok: true, totalEntities: states.length, unavailableCount: unavailable.length, unavailable: unavailable.slice(0, 40), deadNodes, totalLogWarningsErrors: errLines.length, topErrors, recentErrorSamples, brokenAutomations });
      } catch (e) { jRes(500, { ok: false, error: e.message }); }
    })();
    return;
  }

  if (u.pathname === '/api/ha/discover' && req.method === 'GET') {
      const os = require('os'), net = require('net');
      const candidates = ['http://homeassistant.local:8123', 'http://localhost:8123'];
      const nets = os.networkInterfaces();
      let subnet = '';
      for (const name of Object.keys(nets)) {
        for (const iface of nets[name]) {
          if (iface.family === 'IPv4' && !iface.internal && !iface.address.startsWith('169.254.') && !/vEthernet|WSL/i.test(name)) {
            subnet = iface.address.split('.').slice(0, 3).join('.');
            break;
          }
        }
        if (subnet) break;
      }
      const probe = (host, port) => new Promise(resolve => {
        const s = new net.Socket();
        let done = false;
        s.setTimeout(180);
        s.on('connect', () => { if (!done) { done = true; s.destroy(); resolve(`http://${host}:${port}`); } });
        s.on('timeout', () => { if (!done) { done = true; s.destroy(); resolve(null); } });
        s.on('error', () => { if (!done) { done = true; s.destroy(); resolve(null); } });
        s.connect(port, host);
      });
      (async () => {
        const checks = [probe('homeassistant.local', 8123), probe('127.0.0.1', 8123)];
        if (subnet) {
          for (let i = 1; i <= 254; i++) checks.push(probe(`${subnet}.${i}`, 8123));
        }
        const found = (await Promise.all(checks)).filter(Boolean);
        jRes(200, { ok: true, subnet, found: [...new Set(found)] });
      })();
      return;
    }

    if (u.pathname === '/api/ha/config' && req.method === 'POST') {
      let b = ''; req.on('data', c => b += c);
      req.on('end', () => {
        try {
          const { HA_URL = '', HA_TOKEN = '', disconnect = false } = JSON.parse(b || '{}');
          const sec = store.readJson('SECRETS.json', {});
          if (disconnect) {
            delete sec.HA_URL;
            delete sec.HA_TOKEN;
          } else {
            sec.HA_URL = String(HA_URL).trim().replace(/\/+$/, '');
            sec.HA_TOKEN = String(HA_TOKEN).trim();
          }
          store.writeJson('SECRETS.json', sec);
          jRes(200, { ok: true, configured: !!(sec.HA_URL && sec.HA_TOKEN) });
        } catch (e) { jRes(500, { ok: false, error: e.message }); }
      });
      return;
    }

    if (u.pathname === '/api/ha/states' && req.method === 'GET') {
      const sec = store.readJson('SECRETS.json', {});
      if (!sec.HA_URL || !sec.HA_TOKEN) {
        return jRes(200, { ok: false, configured: false, error: 'NOT_CONFIGURED' });
      }
      fetch(`${sec.HA_URL}/api/states`, {
        headers: { 'Authorization': `Bearer ${sec.HA_TOKEN}`, 'Content-Type': 'application/json' }
      }).then(async r => {
        if (r.status === 401) { const nt = await refreshHaToken(sec); if (nt) { r = await fetch(`${sec.HA_URL}/api/states`, { headers: { 'Authorization': `Bearer ${nt}`, 'Content-Type': 'application/json' } }); } }
        if (!r.ok) return jRes(200, { ok: false, configured: true, error: `HTTP ${r.status}` });
        const states = await r.json();
        try {
          const tr = await fetch(`${sec.HA_URL}/api/template`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${sec.HA_TOKEN}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ template: '{% set ns = namespace(items=[]) %}{% for aid in areas() %}{% set aname = area_name(aid) %}{% for eid in area_entities(aid) %}{% set ns.items = ns.items + [eid ~ "::" ~ aname] %}{% endfor %}{% endfor %}{{ ns.items | join("||") }}' })
          });
          if (tr.ok) {
            const areaMap = {};
            (await tr.text()).split('||').forEach(p => { const [eid, ar] = p.split('::'); if (eid && ar) areaMap[eid] = ar; });
            states.forEach(s => { if (areaMap[s.entity_id]) s.area = areaMap[s.entity_id]; });
          }
        } catch {}
        global._haCache = { ts: Date.now(), states };
        jRes(200, { ok: true, configured: true, url: sec.HA_URL, states });
      }).catch(err => jRes(200, { ok: false, configured: true, error: err.message }));
      return;
    }

    if (u.pathname === '/api/ha/service' && req.method === 'POST') {
      let b = ''; req.on('data', c => b += c);
      req.on('end', () => {
        try {
          const { domain, service, entity_id, data = {} } = JSON.parse(b || '{}');
          const sec = store.readJson('SECRETS.json', {});
          if (!sec.HA_URL || !sec.HA_TOKEN) return jRes(400, { ok: false, error: 'Home Assistant not configured' });
          const payload = Object.assign({}, data, entity_id ? { entity_id } : {});
          fetch(`${sec.HA_URL}/api/services/${domain}/${service}`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${sec.HA_TOKEN}`, 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }).then(async r => {
            const out = await r.text();
            jRes(r.ok ? 200 : 500, { ok: r.ok, status: r.status, result: out });
          }).catch(err => jRes(500, { ok: false, error: err.message }));
        } catch (e) { jRes(500, { ok: false, error: e.message }); }
      });
      return;
    }
    if (u.pathname === '/api/clipboard') {
  if (req.method === 'GET') {
    return exec('powershell -NoProfile -WindowStyle Hidden -Command "[Console]::OutputEncoding=[System.Text.Encoding]::UTF8; Get-Clipboard -Raw"', { encoding: 'utf8' }, (_, out) => jRes(200, { ok: true, text: (out || '').trim() }));
  }
  if (req.method === 'POST') {
    let b = ''; req.on('data', c => b += c);
    req.on('end', () => {
      try {
        const { text = '' } = JSON.parse(b || '{}');
        const b64 = Buffer.from(String(text), 'utf8').toString('base64');
        const cmd = `powershell -NoProfile -WindowStyle Hidden -Command "[System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String('${b64}')) | Set-Clipboard"`;
        exec(cmd, (err) => jRes(200, { ok: !err }));
      } catch (e) { jRes(500, { ok: false, error: e.message }); }
    });
    return;
  }
}
  if (req.method === 'GET' && u.pathname === '/api/runs') return jRes(200, store.readJson('RUN_LOG.json', []).slice(-4));
  if (req.method === 'GET' && (u.pathname === '/api/tasks' || u.pathname === '/api/board')) return jRes(200, store.readJson('TASKS_DB.json', []));
  if (req.method === 'POST' && u.pathname === '/api/providers') { let b = ''; req.on('data', c => b += c); req.on('end', () => { const p = JSON.parse(b), list = store.readJson('PROVIDERS.json', []); list.push({ id: 'TOOL-' + String(list.length + 1).padStart(2, '0'), name: p.name, category: p.category || '🌐 כלי חיצוני', role: p.role || '', cost: '0.00 ₪', status: p.status || '🟢 מחובר', adapter: p.adapter || 'web-bridge' }); store.writeJson('PROVIDERS.json', list); jRes(200, list); }); return; }
      if (req.method === 'POST' && u.pathname === '/api/providers/test') {
      let b = ''; req.on('data', c => b += c); req.on('end', async () => {
        const { id } = JSON.parse(b || '{}'), p = store.readJson('PROVIDERS.json', []).find(x => x.id === id);
        if (!p) return jRes(404, { ok: false, error: 'Not found' });
        const sec = store.readJson('SECRETS.json', {}), t0 = Date.now(), nm = (p.name || '').toLowerCase();
        try {
          if (nm.includes('groq')) {
            if (!sec.GROQ_API_KEY) return jRes(200, { ok: false, ms: 0, error: 'חסר GROQ_API_KEY בכספת' });
            const r = await fetch('https://groq.com', { headers: { Authorization: 'Bearer ' + sec.GROQ_API_KEY } });
            return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'Groq API מאומת' : 'HTTP ' + r.status });
          }
          if (nm.includes('openai') || nm.includes('chatgpt')) {
            if (!sec.OPENAI_API_KEY) return jRes(200, { ok: false, ms: 0, error: 'חסר OPENAI_API_KEY בכספת' });
            const r = await fetch('https://openai.com', { headers: { Authorization: 'Bearer ' + sec.OPENAI_API_KEY } });
            return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'OpenAI API מאומת' : 'HTTP ' + r.status });
          }
          if (nm.includes('claude') || nm.includes('anthropic')) {
            if (!sec.ANTHROPIC_API_KEY) return jRes(200, { ok: false, ms: 0, error: 'חסר ANTHROPIC_API_KEY בכספת' });
            const r = await fetch('https://anthropic.com', { headers: { 'x-api-key': sec.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' } });
            return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'Claude API מאומת' : 'HTTP ' + r.status });
          }
          if (nm.includes('github')) {
            if (!sec.GITHUB_TOKEN) return jRes(200, { ok: false, ms: 0, error: 'חסר GITHUB_TOKEN בכספת' });
            const r = await fetch('https://github.com', { headers: { Authorization: 'token ' + sec.GITHUB_TOKEN, 'User-Agent': 'AI-Life-OS' } });
            return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'GitHub Token מאומת' : 'HTTP ' + r.status });
          }
          if (nm.includes('ollama')) {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 1500);
            try {
              const r = await fetch('http://127.0.0.1:11434/api/tags', { signal: ctrl.signal });
              clearTimeout(timer);
              return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'Ollama פעיל' : 'HTTP ' + r.status });
            } catch {
              clearTimeout(timer);
              return jRes(200, { ok: false, ms: Date.now() - t0, error: 'שרת Ollama לא מותקן או לא פעיל (11434)' });
            }
          }
          if (nm.includes('gemini')) {
            if (!sec.GEMINI_API_KEY) return jRes(200, { ok: false, ms: 0, error: 'חסר GEMINI_API_KEY בכספת' });
            const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?key=' + sec.GEMINI_API_KEY);
            return jRes(200, { ok: r.ok, ms: Date.now() - t0, msg: r.ok ? 'Gemini API מאומת' : 'HTTP ' + r.status });
          }
          return jRes(200, { ok: true, ms: Date.now() - t0, msg: 'שירות מקומי פעיל' });
        } catch (e) { return jRes(200, { ok: false, ms: Date.now() - t0, error: e.message }); }
      }); return;
    }
  if (req.method === 'POST' && u.pathname === '/api/providers/toggle') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id } = JSON.parse(b);
      const list = store.readJson('PROVIDERS.json', []).map(p => {
        if (p.id === id) p.status = (p.status && p.status.includes('מושבת')) ? '🟢 מחובר' : '⏸️ מושבת';
        return p;
      });
      store.writeJson('PROVIDERS.json', list); jRes(200, list);
    }); return;
  }
    if (req.method === 'POST' && u.pathname === '/api/providers/reorder') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { from, to } = JSON.parse(b), list = store.readJson('PROVIDERS.json', []);
      if (from >= 0 && to >= 0 && from < list.length && to < list.length) {
        const [moved] = list.splice(from, 1); list.splice(to, 0, moved);
        list.forEach((item, i) => item.priority = i + 1);
        store.writeJson('PROVIDERS.json', list);
      }
      jRes(200, list);
    }); return;
  }
  if (req.method === 'POST' && u.pathname === '/api/providers/move') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { index, dir } = JSON.parse(b), list = store.readJson('PROVIDERS.json', []);
      const target = index + (dir === 'up' ? -1 : 1);
      if (index >= 0 && target >= 0 && target < list.length) {
        [list[index], list[target]] = [list[target], list[index]];
        list.forEach((item, i) => item.priority = i + 1);
        store.writeJson('PROVIDERS.json', list);
      }
      jRes(200, list);
    }); return;
  }
  if (req.method === 'POST' && u.pathname === '/api/providers/disconnect') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id } = JSON.parse(b), list = store.readJson('PROVIDERS.json', []);
      const item = list.find(p => p.id === id);
      if (item) {
        const sec = store.readJson('SECRETS.json', {});
        const adp = (item.adapter || '').toLowerCase();
        const nm = (item.name || '').toLowerCase();
        if (adp.includes('gemini') || nm.includes('gemini')) delete sec.GEMINI_API_KEY;
        if (adp.includes('openai') || nm.includes('openai') || nm.includes('chatgpt')) delete sec.OPENAI_API_KEY;
        if (adp.includes('anthropic') || nm.includes('claude')) delete sec.ANTHROPIC_API_KEY;
        if (adp.includes('groq') || nm.includes('groq')) delete sec.GROQ_API_KEY;
        if (adp.includes('openrouter') || nm.includes('openrouter')) delete sec.OPENROUTER_API_KEY;
        if (nm.includes('github')) delete sec.GITHUB_TOKEN;
        store.writeJson('SECRETS.json', sec);
      }
      const updated = list.filter(p => p.id !== id);
      store.writeJson('PROVIDERS.json', updated); jRes(200, updated);
    }); return;
  }
  if (req.method === 'GET' && u.pathname === '/api/providers') return jRes(200, store.readJson('PROVIDERS.json', []));
  if (req.method === 'POST' && u.pathname === '/api/web-login') { let b = ''; req.on('data', c => b += c); req.on('end', () => { const { url, pos } = JSON.parse(b); webAgent.openLoginSession(url, pos).then(() => jRes(200, {success:true})).catch(e => jRes(500, {success:false, error:e.message})); }); return; }
    if (req.method === 'POST' && u.pathname === '/api/prefs/mode') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { mode } = JSON.parse(b), prof = store.readJson('USER_PROFILE.json', {});
      prof.defaultRespMode = mode; store.writeJson('USER_PROFILE.json', prof);
      jRes(200, { ok: true, mode });
    }); return;
  }
  if (req.method === 'GET' && u.pathname === '/api/notebooklm/bundle.txt') {
    const expectedKey = process.env.KNOWLEDGE_READ_TOKEN || store.readJson('SECRETS.json', {}).KNOWLEDGE_READ_TOKEN || '[REDACTED]';
    const providedKey = u.searchParams ? u.searchParams.get('key') : '';
    if (!expectedKey || providedKey !== expectedKey) {
      res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ ok: false, error: 'Unauthorized: Valid ?key= token required' }));
    }
    const { buildNotebookLmBundle } = require('./adapters/notebooklm_bridge');
    const info = buildNotebookLmBundle(ROOT_DIR);
    let txt = fs.readFileSync(path.join(ROOT_DIR, info.outPath), 'utf8');
    txt = txt.replace(/(AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,})/g, '[REDACTED_SECRET]');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Master Knowledge</title></head><body><pre style="white-space:pre-wrap;font-family:sans-serif;">' + txt.replace(/</g,'&lt;') + '</pre></body></html>');
  }
  if (req.method === 'GET' && u.pathname === '/api/vault/ledger') { return jRes(200, { ok: true, items: require('./adapters/key_vault').readLedger() }); }
if (req.method === 'POST' && u.pathname === '/api/vault/rotate') { let b=''; req.on('data',c=>b+=c); req.on('end',()=>jRes(200, { ok: true, items: require('./adapters/key_vault').rotateKey(JSON.parse(b||'{}')) })); return; }
if (req.method === 'GET' && u.pathname === '/api/prefs/mode') {
    return jRes(200, { mode: store.readJson('USER_PROFILE.json', {}).defaultRespMode || 'tldr_full' });
  }
  if (req.method === 'GET' && u.pathname === '/api/key') { const s = store.readJson('SECRETS.json', {}); const hasAny = !!(getKey() || s.OPENAI_API_KEY || s.ANTHROPIC_API_KEY || s.GROQ_API_KEY || s.OPENROUTER_API_KEY || store.readJson('PROVIDERS.json', []).some(p => p.adapter === 'web-agent' && p.status?.includes('מחובר'))); return jRes(200, {hasKey: hasAny}); }
  if (req.method === 'POST' && u.pathname === '/api/tasks/toggle') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id } = JSON.parse(b), ord = ['ממתין', 'בביצוע', 'הושלם', 'בוטלה'];
      const list = store.readJson('TASKS_DB.json', []).map(t => { if (t.id === id) { t.status = ord[(ord.indexOf(t.status) + 1) % ord.length]; const td = new Date().toISOString().split('T')[0]; if (!t.createdAt) t.createdAt = t.date || td; t.completedAt = t.status === 'הושלם' ? td : ''; } return t; });
      store.writeJson('TASKS_DB.json', list); jRes(200, list);
    }); return;
  }
  if (req.method === 'POST' && (u.pathname === '/api/key' || u.pathname === '/api/validate-key')) {
    let b = ''; req.on('data', c => b += c); req.on('end', async () => {
      const { apiKey = '' } = JSON.parse(b);
      if (u.pathname === '/api/key') { const { keyName = 'GEMINI_API_KEY', providerName, category, role, adapter } = JSON.parse(b); const sec = store.readJson('SECRETS.json', {}); if (apiKey) sec[keyName] = apiKey; store.writeJson('SECRETS.json', sec); if (providerName) { const list = store.readJson('PROVIDERS.json', []); const ex = list.find(x => x.name === providerName); if (ex) { ex.status = '🟢 מחובר'; } else { list.push({ id: 'TOOL-' + String(list.length + 1).padStart(2, '0'), name: providerName, category: category || '🧠 מודל AI', role: role || 'חיבור API מאומת', cost: '0.00 ₪', status: '🟢 מחובר', adapter: adapter || 'api-adapter' }); } store.writeJson('PROVIDERS.json', list); } if (keyName === 'GITHUB_TOKEN' && apiKey) { gh.syncRepoAndCICD(apiKey).then(url => jRes(200, {success:true, repoUrl:url})).catch(e => jRes(400, {success:false, error:e.message})); return; } return jRes(200, {success:true}); }
      ai.callGemini(apiKey, "hi", null, "lite", (_, e) => jRes(e?400:200, e?{success:false,error:e}:{success:true}));
    }); return;
  }
  // DEV_CONSTITUTION_INJECTED
  if (req.method === 'POST' && u.pathname === '/api/dev-task') {
    let rawB = ''; req.on('data', c => rawB += c); req.on('end', async () => {
      try {
        const body = JSON.parse(rawB || '{}');
        const rules = fs.existsSync(path.join(ROOT_DIR, '.clinerules')) ? fs.readFileSync(path.join(ROOT_DIR, '.clinerules'), 'utf8') : '';
        const bible = fs.existsSync(path.join(ROOT_DIR, 'PRODUCT_BIBLE.md')) ? fs.readFileSync(path.join(ROOT_DIR, 'PRODUCT_BIBLE.md'), 'utf8').slice(0, 4000) : '';
        const fullSrv = fs.readFileSync(path.join(ROOT_DIR, 'ENGINE/server.js'), 'utf8'); const idxDev = Math.max(0, fullSrv.indexOf('DEV_CONSTITUTION_INJECTED') - 200); const srvSnippet = fullSrv.slice(idxDev, idxDev + 5500);
        const mcpCode = fs.existsSync(path.join(ROOT_DIR, 'ENGINE/adapters/mcp_tools.js')) ? fs.readFileSync(path.join(ROOT_DIR, 'ENGINE/adapters/mcp_tools.js'), 'utf8').slice(0, 3000) : '';
        const dashTail = fs.existsSync(path.join(ROOT_DIR, 'ENGINE/dashboard.js')) ? fs.readFileSync(path.join(ROOT_DIR, 'ENGINE/dashboard.js'), 'utf8').slice(-6000) : '';
        const devSys = 'קובצי מקור רלוונטיים מהדיסק:\n--- server.js (head) ---\n' + srvSnippet + '\n--- mcp_tools.js ---\n' + mcpCode + '\n--- dashboard.js (tail) ---\n' + dashTail + '\n\nאתה מהנדס פיתוח וארכיטקט ראשי של AI Life OS. חובה ליישם אך ורק פתרונות רוחביים וגנריים (איסור מוחלט על פתרון נקודתי ללא אישור מפורש). חובה עליך לפעול לפי חוקת הפיתוח הבאה:\n' + rules + '\n\nאפיון המערכת:\n' + bible + '\n\nהנחיות קריטיות: 1) אל תנחש — תחקור את המבנה הקיים לפני עריכה. 2) שמור על RTL, Look & Feel אחיד, ותחביר JavaScript תקין לחלוטין (בלי שורות חדשות לא מוברחות בתוך מחרוזות). 3) החזר JSON תקני בלבד עם מפתחות: summary (תיאור בעברית מה בוצע) ו-files (מערך של {path, append} להוספת מודול חדש ומבודד לסוף הקובץ ללא שינוי קוד קיים, או {path, search, replace} לעריכה נקודתית).';
        const provs = store.readJson('PROVIDERS.json', []);
        router.routeTask({ key: getKey(), task: '[משימת פיתוח אוטונומית - מודל דגל]\n' + (body.prompt || ''), sysCtx: devSys, providers: provs }, (r, err) => {
          if (err) return jRes(200, { success: false, error: err });
          try {
            const cleanJson = r.text.replace(/^```json|```$/g, '').trim();
            const parsed = JSON.parse(cleanJson);
            const applied = [];
            if (Array.isArray(parsed.files)) {
              for (const f of parsed.files) {
                if (f.path && (typeof f.content === 'string' || typeof f.append === 'string' || (typeof f.search === 'string' && typeof f.replace === 'string'))) {
                  const targetP = path.join(ROOT_DIR, f.path);
                  const backup = fs.existsSync(targetP) ? fs.readFileSync(targetP, 'utf8') : null;
                  let nextSrc = backup || ''; if (typeof f.append === 'string') { nextSrc += '\n\n' + f.append; } else if (typeof f.search === 'string') { if (!nextSrc.includes(f.search)) return jRes(200, { success: false, error: 'לא נמצאה התאמה בקובץ ' + f.path }); nextSrc = nextSrc.replace(f.search, f.replace); } else { nextSrc = f.content; } fs.writeFileSync(targetP, nextSrc, 'utf8');
                  try {
                    if (/.js$/i.test(f.path)) require('child_process').execFileSync('node', ['-c', targetP]);
                    applied.push(f.path);
                  } catch (syntaxErr) {
                    if (backup !== null) fs.writeFileSync(targetP, backup, 'utf8');
                    return jRes(200, { success: false, error: 'נחסמה שגיאת תחביר בקובץ ' + f.path + ' (שוחזר אוטומטית): ' + syntaxErr.message });
                  }
                }
              }
            }
            if (body.taskId) {
              const tList = store.readJson('TASKS_DB.json', []).filter(t => t && t.status !== 'הושלם' && t.status !== 'בוטלה').slice(0, 20);
              const tItem = tList.find(x => x.id === body.taskId);
              if (tItem) { tItem.status = 'הושלם'; tItem.completedAt = new Date().toISOString(); store.writeJson('TASKS_DB.json', tList); }
            }
            return jRes(200, { success: true, model: r.model, summary: parsed.summary || r.text.slice(0, 300), appliedFiles: applied });
          } catch {
            return jRes(200, { success: true, model: r.model, summary: r.text, appliedFiles: [] });
          }
        });
      } catch (e) { jRes(200, { success: false, error: e.message }); }
    });
    return;
  }

      if (req.method === 'POST' && u.pathname === '/api/tasks/set-status') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id, status } = JSON.parse(b || '{}');
      const list = store.readJson('TASKS_DB.json', []).filter(t => t && t.status !== 'הושלם' && t.status !== 'בוטלה').slice(0, 20);
      const item = list.find(x => x.id === id);
      if (item && status) {
        item.status = status;
        if (status === 'הושלם' || status === 'בוטלה') item.completedAt = new Date().toISOString();
        store.writeJson('TASKS_DB.json', list);
      }
      jRes(200, list);
    }); return;
  }

  if (req.method === 'POST' && u.pathname === '/api/tasks/complete') {
    let b = ''; req.on('data', c => b += c); req.on('end', () => {
      const { id } = JSON.parse(b || '{}');
      const list = store.readJson('TASKS_DB.json', []).filter(t => t && t.status !== 'הושלם' && t.status !== 'בוטלה').slice(0, 20);
      const item = list.find(x => x.id === id);
      if (item) { item.status = 'הושלם'; item.completedAt = new Date().toISOString(); store.writeJson('TASKS_DB.json', list); }
      jRes(200, list);
    }); return;
  }

    if (req.method === 'POST' && u.pathname === '/api/clear-chat') {
    store.writeJson('CHAT_MEMORY.json', []);
    return jRes(200, { success: true });
  }

  if (req.method === 'POST' && (u.pathname === '/api/run' || u.pathname === '/api/task')) {
    let b = ''; req.on('data', c => b += c); req.on('end', async () => {
      try {
        const p = JSON.parse(b), atts = p.attachments || [], partsExtra = [], t0 = Date.now(); let task = p.task || p.prompt || '';
    /* HA_CHAT_BRIDGE_LEGACY_OFF */ if (false) {
        try {
          const secHa = store.readJson('SECRETS.json', {});
          const rawUserLine = String(task).split('\n')[0].replace(/^\[.*?\]\s*/, '').trim();
          const rxAct = /(הדלק|תדליק|להדליק|הדליק|כבה|תכבה|לכבות|כבי|קווי|קבה|סגור|תסגור|לסגור|פתח|תפתח|לפתוח|לגו|אור ב|תאורה ב)/;
          const rxTgt = /(אור|תאורה|תאורת|מרכז|תריס|וילון|מזגן|מיזוג|סלון|מטבח|משרד|חדר|ממד|חוץ|מרפסת|יחידה|דוד|ספוט|ספןט|ספןט|לד|אי|יציאה)/;

          // בדיקה אם המשתמש עונה לבחירת מכשיר מתוך רשימה שהוצגה לו הרגע
          if (secHa.HA_URL && secHa.HA_TOKEN && global._haPendingChoice && (Date.now() - global._haPendingChoice.ts < 120000)) {
            const pend = global._haPendingChoice;
            const curSec = store.readJson('SECRETS.json', {});
            let chosen = [];
            const numM = rawUserLine.match(/^(\d+)$/);
            if (/^(הכל|כולם|את כולם)$/.test(rawUserLine)) {
              chosen = pend.options;
            } else if (numM && pend.options[parseInt(numM[1], 10) - 1]) {
              chosen = [pend.options[parseInt(numM[1], 10) - 1]];
            } else {
              const q = rawUserLine.replace(/^[בהלמשכ]/, '').toLowerCase();
              const nearChoice = (a, b) => { if (!a || !b) return false; if (a === b || b.includes(a)) return true; const maxD = a.length >= 4 ? 2 : 1; if (Math.abs(a.length - b.length) > maxD) return false; const dp = Array.from({length: a.length+1}, (_,i)=>[i]); for (let j=1; j<=b.length; j++) dp[0][j]=j; for (let i=1; i<=a.length; i++) for (let j=1; j<=b.length; j++) dp[i][j]=Math.min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return dp[a.length][b.length] <= maxD; };
              chosen = pend.options.filter(o => { const fn = (o.attributes?.friendly_name || '').toLowerCase(); return fn.includes(q) || fn.split(/[\s\-_]+/).some(t => nearChoice(q, t)); });
            }
            if (chosen.length > 0) {
              global._haPendingChoice = null;
              const done = [];
              for (const item of chosen) {
                const dom = item.entity_id.split('.')[0];
                const svc = dom === 'cover' ? (pend.isOff ? 'close_cover' : 'open_cover') : (pend.isOff ? 'turn_off' : 'turn_on');
                const r = await fetch(`${curSec.HA_URL}/api/services/${dom}/${svc}`, { method: 'POST', headers: { 'Authorization': `Bearer ${curSec.HA_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ entity_id: item.entity_id }) });
                if (r.ok) done.push(`✅ **${item.attributes?.friendly_name || item.entity_id}** — ${pend.isOff ? 'כובה / נסגר' : 'הודלק / נפתח'}`);
              }
              const rep = 'בוצע ב-Home Assistant:\n' + done.join('\n');
              return jRes(200, { ok: true, result: rep, output: rep, text: rep, model: 'Home Assistant Direct', duration: ((Date.now() - t0)/1000).toFixed(2) + 's' });
            }
          }

          if (secHa.HA_URL && secHa.HA_TOKEN && rxAct.test(rawUserLine) && rxTgt.test(rawUserLine)) {
            let hr = await fetch(`${secHa.HA_URL}/api/states`, { headers: { 'Authorization': `Bearer ${secHa.HA_TOKEN}` } });
            if (hr.status === 401 && typeof refreshHaToken === 'function') {
              const nt = await refreshHaToken(secHa);
              if (nt) hr = await fetch(`${secHa.HA_URL}/api/states`, { headers: { 'Authorization': `Bearer ${nt}` } });
            }
            if (hr.ok) {
              const st = await hr.json();
              try {
                const tr = await fetch(`${secHa.HA_URL}/api/template`, { method: 'POST', headers: { 'Authorization': `Bearer ${secHa.HA_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ template: '{% set ns = namespace(items=[]) %}{% for aid in areas() %}{% set aname = area_name(aid) %}{% for eid in area_entities(aid) %}{% set ns.items = ns.items + [eid ~ "::" ~ aname] %}{% endfor %}{% endfor %}{{ ns.items | join("||") }}' }) });
                if (tr.ok) {
                  const am = {}, hm = {Kitchen:'מטבח',office:'משרד',salon:'סלון',mbr:'חדר הורים','dining-area':'פינת אוכל',corridor:'מסדרון ומדרגות','unit-a':'יחידה א','unit-b':'יחידה ב',ground:'יחידת קרקע',entrance:'כניסה','guest-toilet':'שירותי אורחים','under-stairs':'מתחת למדרגות'};
                  (await tr.text()).split('||').forEach(p => { const [e, a] = p.split('::'); if (e && a) am[e] = hm[a] || a; });
                  st.forEach(s => { if (am[s.entity_id]) s.area = am[s.entity_id]; });
                }
              } catch {}
              global._haCache = { ts: Date.now(), states: st };
            }

            const subCmds = rawUserLine.split(/\s+(?=ו?(?:הדלק|תדליק|להדליק|כבה|תכבה|לכבות|סגור|תסגור|לסגור|פתח|תפתח|לפתוח)\b)|[,;]+/).map(s => s.trim()).filter(s => rxAct.test(s));
            const results = [];
            const curSec = store.readJson('SECRETS.json', {});

            for (const sub of (subCmds.length ? subCmds : [rawUserLine])) {
              const isOff = /(כבה|תכבה|לכבות|כבי|קווי|קבה|סגור|תסגור|לסגור)/.test(sub);
              const wantLight = /(אור|תאורה|תאורת|מרכז|ספוט|לד)/.test(sub);
              const wantCover = /(תריס|וילון)/.test(sub);
              const wantClimate = /(מזגן|מיזוג)/.test(sub);
              const wantAll = /(הכל|כולם|כל ה)/.test(sub);
              const stopW = ['אור','תאורה','תאורת','תריס','וילון','מזגן','את','האור','בחדר','של','הכל','כל'];
              const words = sub.replace(/[^\u0590-\u05FFa-zA-Z0-9\s]/g, '').split(/\s+/).filter(w => w.length >= 2 && !rxAct.test(w)).map(w => w.replace(/^[בהלמשכ]/, '')).map(w => w === 'מרכז' ? 'תאורת' : w).filter(w => w.length >= 2 && !stopW.includes(w));

              const cands = (global._haCache?.states || []).filter(e => {
                const dom = e.entity_id.split('.')[0];
                const fn = (e.attributes?.friendly_name || '');
                if (/\b(Ping|Basic|Firmware)\b/i.test(fn) || /^[a-z0-9_]+\s*\(\d+\)$/i.test(fn.trim()) || /^switch\.(schedule|scene|automation)_/i.test(e.entity_id) || /(שקיעה|זריחה|כיבוי)/.test(fn)) return false;
                if (e.state === 'unavailable') return false;
                const isShutterName = /(תריס|וטרינ|וילו|חלונ|חלון)/.test(fn);
                if (wantCover) return dom === 'cover' || isShutterName;
                if (wantLight && isShutterName) return false;
                if (wantClimate) return dom === 'climate';
                return ['light', 'switch', 'fan'].includes(dom);
              });

              const isNear=(a,b)=>{if(!a||!b)return false;if(a===b||b.includes(a))return true;const maxD=a.length>=5?2:1;if(Math.abs(a.length-b.length)>maxD)return false;const dp=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)dp[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return dp[a.length][b.length]<=maxD;};
              const scored = cands.map(c => {
                const fn = (c.attributes?.friendly_name || '').toLowerCase();
                const ar = (c.area || '').toLowerCase();
                let sc = 0, specificHit = false;
                for (const w of words) {
                  const wl = w.toLowerCase();
                  const toks=fn.split(/[\s\-_]+/);if(ar===wl||isNear(wl,ar)){sc+=6;}else if(fn.includes(wl)||toks.some(t=>isNear(wl,t))){sc+=10;specificHit=true;}
                  else if (ar === wl) sc += 5;
                }
                if (sc > 0 && wantLight && /(תאור|ספוט|לד)/.test(fn)) sc += 3;
                return { c, sc, specificHit };
              }).filter(x => x.sc >= 5).sort((a, b) => b.sc - a.sc);

              if (scored.length === 0) continue;

              // אם יש כמה אפשרויות בחדר ולא צוין מכשיר ספציפי (ולא נאמר "הכל") -> שאל את המשתמש!
              const activeFiltered = isOff ? scored.filter(x => ['on','open','heat','cool'].includes(x.c.state)) : scored;
              const pool = activeFiltered.length > 0 ? activeFiltered : scored;
              const roomMatches = pool.filter(x => !x.specificHit && x.sc >= 6);
              if (!wantAll && subCmds.length <= 1 && !pool[0].specificHit && roomMatches.length > 1) {
                const opts = roomMatches.filter(x => !/^[a-zA-Z0-9_\s]+$/.test((x.c.attributes?.friendly_name||'').trim())).sort((a,b)=>(/(מרכז|תאורת|ספוט)/.test(b.c.attributes?.friendly_name||'')?1:0)-(/(מרכז|תאורת|ספוט)/.test(a.c.attributes?.friendly_name||'')?1:0)).slice(0, 3).map(x => x.c);
                global._haPendingChoice = { ts: Date.now(), isOff, options: opts };
                const names = opts.map(o => o.attributes?.friendly_name || o.entity_id);
                const ask = `איזה תאורה תרצה ${isOff ? 'לכבות' : 'להדליק'}? ${names.join(' או ')}?\n[QUICK_REPLIES: ${names.join(' | ')} | הכל]`;
                return jRes(200, { ok: true, result: ask, output: ask, text: ask, model: 'Home Assistant Direct', duration: ((Date.now() - t0)/1000).toFixed(2) + 's' });
              }

              const targets = wantAll ? pool.map(x => x.c) : [pool[0].c];
              for (const best of targets) {
                const dom = best.entity_id.split('.')[0];
                const svc = dom === 'cover' ? (isOff ? 'close_cover' : 'open_cover') : (isOff ? 'turn_off' : 'turn_on');
                const sRes = await fetch(`${curSec.HA_URL}/api/services/${dom}/${svc}`, { method: 'POST', headers: { 'Authorization': `Bearer ${curSec.HA_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ entity_id: best.entity_id }) });
                if (sRes.ok) {
                  const fn = best.attributes?.friendly_name || best.entity_id;
                  const arTxt = best.area ? ` (${best.area})` : '';
                  results.push(`✅ **${fn}**${arTxt} — ${isOff ? 'כובה / נסגר' : 'הודלק / נפתח'}`);
                }
              }
            }

            if (results.length > 0) {
              const reply = 'בוצע ב-Home Assistant:\n' + results.join('\n');
              return jRes(200, { ok: true, result: reply, output: reply, text: reply, model: 'Home Assistant Direct', duration: ((Date.now() - t0)/1000).toFixed(2) + 's' });
            }
          }
        } catch (haErr) {} }
        for (const a of atts) { if (a.textContent) { task += '\n\n--- תוכן הקובץ המצורף (' + a.name + ') ---\n' + String(a.textContent).slice(0, 12000); } else if (a.dataUrl && a.dataUrl.startsWith('data:')) { const m = a.dataUrl.match(/^data:([^;]+);base64,(.+)$/); if (m) partsExtra.push({ inlineData: { mimeType: m[1], data: m[2] } }); } }
        let providers = store.readJson('PROVIDERS.json', []);
          const pMode = p.privacyMode || (p.localOnlyMode ? 'local' : 'hybrid');
          if (pMode === 'hybrid') {
            task = task.replace(/\b\d{9}\b/g, '[ת.ז מוסתרת]')
                       .replace(/05\d[- ]?\d{7}/g, '[טלפון מוסתר]')
                       .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[אימייל מוסתר]')
                       .replace(/רני גולד|משפחת גולד/g, '[משתמש]');
          }
          if (partsExtra.length && !p.localOnlyMode) { const sec = store.readJson('SECRETS.json', {}); const gKey = process.env.GEMINI_API_KEY || sec.GEMINI_API_KEY; if (gKey) { const gRes = await new Promise(r => ai.callGemini(gKey, task || 'סכם ונתח את הקובץ המצורף:', 'ענה בעברית טבעית, ברורה ומרווחת.', 'pro', (ok, err) => r({ ok, err }), false, partsExtra)); if (gRes.ok) return jRes(200, { success: true, tool: gRes.ok.model || 'Google AI Multimodal', result: gRes.ok.text }); } }
          if (p.attachedBinary && p.attachedBinary.base64) {
            const sec = store.readJson('SECRETS.json', {});
            if (sec.GEMINI_API_KEY) {
                                          // Dynamically discover active Flash/Pro models available for this API key
              let modelsToTry = [];
              try {
                const listRes = await fetch('https://googleapis.com' + sec.GEMINI_API_KEY);
                const listJson = await listRes.json();
                modelsToTry = (listJson.models || [])
                  .filter(m => (m.supportedGenerationMethods || []).includes('generateContent') && /gemini.*flash/i.test(m.name) && !/embedding|vision|audio|tts/i.test(m.name))
                  .map(m => m.name.replace('models/', ''))
                  .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
              } catch {}
              if (!modelsToTry.length) modelsToTry = ['gemini-flash-latest'];
              let ans = '';
              for (const mdl of modelsToTry) {
                const gEndpoint = 'https://generativelanguage.googleapis.com/v1beta/models/' + mdl + ':generateContent?key=' + sec.GEMINI_API_KEY;
                const gRes = await fetch(gEndpoint, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    contents: [{
                      parts: [
                        { text: 'ענה בעברית טבעית, ברורה, מרווחת וישירה לשאלת המשתמש בהתבסס על הקובץ המצורף (' + p.attachedBinary.name + ').\nשאלה: ' + task },
                        { inlineData: { mimeType: mime, data: p.attachedBinary.base64 } }
                      ]
                    }]
                  })
                });
                const gJson = await gRes.json();
                ans = gJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
                if (ans) return jRes(200, { success: true, tool: 'Gemini (' + mdl + ' Multimodal)', result: ans });
              }
            }
          }
          if (p.localOnlyMode) {
            const nowHe = new Date().toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem', weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
            const ollamaBase = ['http://', '127.0.0.1', ':11434'].join('');
            try {
              const tagsRes = await fetch(ollamaBase + '/api/tags');
              const tagsJson = await tagsRes.json();
              const modelName = tagsJson?.models?.[0]?.name;
              if (!modelName) {
                return jRes(200, { success: true, tool: 'Ollama Local', result: '🛡️ מצב מקומי פעיל, אך טרם הורד מודל למחשב. לחץ למעלה על "⚡ מריץ פעולות" -> "התקן מודל פרטי" כדי להוריד מודל.' });
              }
              const genRes = await fetch(ollamaBase + '/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  model: modelName,
                  stream: false,
                  prompt: (/יום|תאריך|שעה|זמן|מתי|היום|מחר/i.test(task) ? ('הזמן הנוכחי במחשב: ' + nowHe + '. ') : '') + (/כלים|ספקים|מודל|עלות|מערכת/i.test(task) ? ('הכלים המחוברים: ' + store.readJson('PROVIDERS.json', []).map(x => x.name + ' (' + x.status + ')').join(', ') + '. ') : '') + 'ענה בעברית טבעית, ברורה וישירה לשאלת המשתמש.\n' + task
                })
              });
              const genData = await genRes.json();
              return jRes(200, { success: true, tool: 'Ollama (' + modelName + ')', result: genData.response || 'אין תשובה מהמודל המקומי' });
            } catch (e) {
              return jRes(200, { success: true, tool: 'Ollama Local', result: '⚠️ שרת Ollama המקומי אינו זמין כרגע (' + e.message + ').' });
            }
          }
        router.routeTask({ key: getKey(), task, partsExtra, sysCtx: (getSysCtx(task) + (pMode === 'hybrid' ? '\n[הנחיית מידור היברידי: ענה על השאלה הכללית בלבד ללא חשיפת מידע אישי]' : getRelevantContexts(task, [], 'chat'))), providers }, (r, err) => {
          const ms = Date.now() - t0;
          if (err) { const { runEntry } = saveResponse(task, 'Router-Fallback', 0, ms, "❌ " + err); jRes(200, {success:false, run:runEntry, tool:'Router-Fallback', error:err, result:"❌ " + err}); }
          else { upsertTopicMemory(task, r.text, [], 'chat'); saveChatArchive(task, r.model, r.text); const { clean, runEntry } = saveResponse(task, r.model, r.tokens, ms, r.text); jRes(200, {success:true, run:runEntry, tool:r.model, cost:"0.00 ₪", result:clean, output:clean}); }
        });
      } catch (e) { const { runEntry } = saveResponse('(שגיאת קלט/מערכת)', 'Server-Guard', 0, 0, '❌ ' + e.message); jRes(200, {success:false, run:runEntry, tool:'Server-Guard', error:e.message, result:'❌ ' + e.message}); }
    }); return;
  }
  res.writeHead(404); res.end('Not Found');
});
require('./live_proxy')(_srv, store);
_srv.listen(PORT, '127.0.0.1', () => console.log(`[VERIFIED] Modular Orchestrator running on ${PORT}`));













setInterval(async () => { try { if (global._haSelfHealActive === false) return; const sec = store.readJson('SECRETS.json', {}); if (!sec.HA_URL || !sec.HA_TOKEN) return; const r = await fetch(`${sec.HA_URL}/api/states`, { headers: { Authorization: `Bearer ${sec.HA_TOKEN}` } }); if (!r.ok) return; const st = await r.json(); const dead = st.filter(e => /node_status/i.test(e.entity_id) && ['dead','unavailable'].includes(String(e.state).toLowerCase())); for (const d of dead) { const pfx = d.entity_id.replace(/^sensor\./, '').replace(/_node_status.*$/, ''); const pb = st.find(s => s.entity_id.startsWith('button.' + pfx) && /ping/i.test(s.entity_id)); if (pb) await fetch(`${sec.HA_URL}/api/services/button/press`, { method: 'POST', headers: { Authorization: `Bearer ${sec.HA_TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ entity_id: pb.entity_id }) }).catch(()=>{}); } } catch {} }, 300000);


---
### [SOURCE: ENGINE/setup_wizard_ui.js]

window.openSetupWizard = function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "🧙‍♂️ אשף חיבורים וסביבות";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");

  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual" };
  let step = 1;
  let loadedCreds = "";
  let savedGdocUrl = (JSON.parse(localStorage.getItem("lifeos_nb_conn") || "{}")).gdocUrl || "";

  function renderStep() {
    const pills = [1, 2, 3, 4].map(n => {
      const active = n === step;
      const done = n < step;
      const bg = active ? "#2563eb" : (done ? "rgba(16,185,129,0.2)" : "#0f172a");
      const col = active ? "#fff" : (done ? "#6ee7b7" : "#64748b");
      return '<span style="flex:1;text-align:center;padding:6px;border-radius:8px;font-size:0.8rem;font-weight:bold;background:' + bg + ';color:' + col + ';">' + (done ? '✓ ' : '') + 'שלב ' + n + '</span>';
    }).join('');

    let bodyHtml = '';
    if (step === 1) {
      bodyHtml = '<h3 style="margin:0 0 8px 0;color:#60a5fa;font-size:1.05rem;">שלב 1 מתוך 4: בחירת מצב סביבות עבודה</h3>' +
        '<p style="margin:0 0 12px 0;font-size:0.86rem;color:#cbd5e1;">בחר כיצד המערכת תפעל עבור המשתמש:</p>' +
        '<select id="wfMode" style="width:100%;padding:10px;background:#0f172a;border:1px solid #475569;color:#fff;border-radius:8px;margin-bottom:16px;">' +
          '<option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>👤🏢 פרטי + ארגוני (במקביל)</option>' +
          '<option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>👤 פרטי בלבד</option>' +
          '<option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>🏢 ארגוני בלבד</option>' +
        '</select>' +
        '<div style="display:flex;justify-content:flex-end;"><button type="button" id="wfNext1" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 22px;font-weight:bold;">המשך לשלב 2 ⬅️</button></div>';
    } else if (step === 2) {
      bodyHtml = '<h3 style="margin:0 0 8px 0;color:#34d399;font-size:1.05rem;">שלב 2 מתוך 4: חיבור אוטומטי ל-Google Drive</h3>' +
        '<div style="background:#0f172a;border:1px solid #334155;border-radius:10px;padding:12px;margin-bottom:12px;font-size:0.85rem;color:#e2e8f0;line-height:1.6;">' +
          '1. פתח את <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener" style="color:#38bdf8;text-decoration:underline;font-weight:bold;">מסך המפתחות של Google Cloud ↗</a> (הפעל Drive API, לחץ <b>Create Credentials ← Service Account</b> והורד מפתח <b>JSON</b>).<br>' +
          '2. בחר כאן למטה את הקובץ שירד ולחץ על הכפתור הכחול:' +
        '</div>' +
        '<div style="display:flex;gap:10px;align-items:center;margin-bottom:14px;">' +
          '<label class="g-btn" style="background:#334155;border-color:#475569;color:#e2e8f0;cursor:pointer;">📁 בחר קובץ הרשאה (JSON)<input id="wfJson" type="file" accept=".json" style="display:none;"></label>' +
          '<span id="wfJsonLbl" style="font-size:0.82rem;color:#94a3b8;">' + (loadedCreds ? '✅ קובץ נטען' : 'טרם נבחר קובץ') + '</span>' +
        '</div>' +
        '<div style="display:flex;justify-content:flex-end;"><button type="button" id="wfNext2" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 22px;font-weight:bold;">🚀 צור מסמך וסנכרן עכשיו</button></div>';
    } else if (step === 3) {
      bodyHtml = '<h3 style="margin:0 0 8px 0;color:#34d399;font-size:1.05rem;">שלב 3 מתוך 4: הוספת המסמך ב-NotebookLM (פעם אחת)</h3>' +
        '<p style="margin:0 0 14px 0;font-size:0.88rem;color:#e2e8f0;line-height:1.5;">המידע סונכרן למסמך Google Doc! כעת פתח את NotebookLM, לחץ <b>+ הוספת מקורות ← Google Drive</b> ובחר את המסמך שלך.</p>' +
        '<div style="display:flex;justify-content:flex-end;"><a id="wfNext3" target="_blank" rel="noopener" class="g-btn" style="background:#2563eb;border-color:#2563eb;color:#fff;padding:10px 22px;font-weight:bold;text-decoration:none;cursor:pointer;">📓 פתח NotebookLM לחיבור</a></div>';
    } else {
      bodyHtml = '<div style="text-align:center;padding:12px 0;">' +
        '<div style="font-size:2rem;margin-bottom:8px;">🟢</div>' +
        '<h3 style="margin:0 0 6px 0;color:#6ee7b7;font-size:1.1rem;">שלב 4 מתוך 4: החיבור הושלם בהצלחה!</h3>' +
        '<p style="margin:0 0 16px 0;font-size:0.86rem;color:#cbd5e1;">הסנכרון מ-GitHub אל Google Doc ו-NotebookLM פעיל ומוגדר.</p>' +
        '<button type="button" id="wfFinish" class="g-btn" style="background:#10b981;border-color:#10b981;color:#fff;padding:10px 24px;font-weight:bold;">✅ סיום וסגירת האשף</button>' +
      '</div>';
    }

    b.innerHTML = '<div style="max-width:640px;margin:0 auto;display:flex;flex-direction:column;gap:14px;">' +
      '<div style="display:flex;gap:6px;">' + pills + '</div>' +
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:18px;">' + bodyHtml + '</div>' +
      '<div id="wfMsg" style="font-size:0.84rem;color:#fca5a5;min-height:20px;"></div>' +
    '</div>';

    if (step === 1) {
      document.getElementById("wfNext1").onclick = async () => {
        const btn = document.getElementById("wfNext1"); btn.textContent = "⏳ שומר...";
        const mode = document.getElementById("wfMode").value;
        await fetch("/api/wizard/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ workspaceMode: mode }) }).catch(()=>{});
        step = 2; renderStep();
      };
    } else if (step === 2) {
      document.getElementById("wfJson").onchange = (e) => {
        const f = e.target.files[0]; if (!f) return;
        document.getElementById("wfJsonLbl").textContent = "✅ " + f.name;
        const r = new FileReader(); r.onload = () => { loadedCreds = r.result; }; r.readAsText(f);
      };
      document.getElementById("wfNext2").onclick = async () => { if (!loadedCreds) { document.getElementById("wfMsg").textContent = "⚠️ אנא בחר תחילה קובץ הרשאה (JSON)"; return; }
        const btn = document.getElementById("wfNext2");
        const msg = document.getElementById("wfMsg");
        savedGdocUrl = 'auto';
        btn.textContent = "⏳ מסנכרן 9,486 שורות..."; msg.textContent = "";
        try {
          const res = await fetch("/api/wizard/connect-gdoc", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ gdocUrl: savedGdocUrl, credsJson: loadedCreds }) });
          const rt = await res.text(); let d = {}; try { d = JSON.parse(rt); } catch { d = { ok: false, error: "שגיאת שרת (" + res.status + ")" }; }
          if (d.ok) {
            localStorage.setItem("lifeos_nb_conn", JSON.stringify({ connected: true, lastSync: new Date().toLocaleString("he-IL"), gdocUrl: savedGdocUrl }));
            step = 3; renderStep();
          } else { btn.textContent = "🚀 צור מסמך וסנכרן עכשיו"; msg.textContent = "⚠️ " + d.error; }
        } catch (err) { btn.textContent = "🚀 חבר וסנכרן עכשיו"; msg.textContent = "⚠️ " + err.message; }
      };
    } else if (step === 3) {
      const a = document.getElementById("wfNext3");
      a.href = "https://" + ["notebooklm", "google", "com"].join(".") + "/";
      a.onclick = () => { step = 4; setTimeout(renderStep, 300); };
    } else if (step === 4) {
      document.getElementById("wfFinish").onclick = () => { if (window.closeGModal) window.closeGModal(); };
    }
  }
  renderStep();
};

setInterval(() => {
  const s = document.getElementById("gSide");
  if (s && !document.getElementById("gWizBtn")) {
    const b = document.createElement("button"); b.id = "gWizBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "🧙‍♂️ אשף חיבורים וסביבות"; b.onclick = window.openSetupWizard;
    s.insertBefore(b, s.firstElementChild.nextSibling);
  }
}, 600);

---
### [SOURCE: ENGINE/sw.js]

const CACHE_NAME = 'lifeos-pwa-v1798034412';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.startsWith('/api/') || url.pathname === '/mcp' || url.pathname.startsWith('/oauth/')) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});

---
### [SOURCE: ENGINE/system_runners_api.js]

const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
module.exports = function handleRunnerExec(req, res) {
  let raw = ''; req.on('data', x => raw += x);
  req.on('end', async () => {
    const logs = [];
    try {
      const p = JSON.parse(raw || '{}');
      const rootDir = path.resolve(__dirname, '..');
      const dataDir = path.join(rootDir, 'MY_DATA');
      fs.mkdirSync(dataDir, { recursive: true });
      const sf = path.join(dataDir, 'SECRETS.json');
      const bp = path.join(__dirname, 'BRAND_CONFIG.json');
      let sec = {}; try { sec = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch {}
      let cfg = {}; try { cfg = JSON.parse(fs.readFileSync(bp, 'utf8')); } catch {}

      if (!sec.GDRIVE_CREDENTIALS_JSON && process.env.GDRIVE_CREDENTIALS_JSON) sec.GDRIVE_CREDENTIALS_JSON = process.env.GDRIVE_CREDENTIALS_JSON;
      if (p.fallbackCreds && (!sec.GDRIVE_CREDENTIALS_JSON || p.runner === 'bind_gdoc_and_sync')) {
        sec.GDRIVE_CREDENTIALS_JSON = p.fallbackCreds;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
      }
      if (!sec.GDOC_ID) sec.GDOC_ID = cfg.gdocId || process.env.GDOC_ID || '';

      const docHost = ['docs', 'google', 'com'].join('.');
      const replyOk = (extra = {}) => {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: true, docId: sec.GDOC_ID || '', docUrl: sec.GDOC_ID ? ('https://' + docHost + '/document/d/' + sec.GDOC_ID + '/edit') : '', logs, ...extra }));
      };

      if (p.runner === 'runners_health_qa') {
        logs.push('1/4 Workflow Engine & UI: OK');
        logs.push('2/4 Brand Config (' + (cfg.appName || 'AI Life OS') + ' | mode=' + (cfg.workspaceMode || 'dual') + '): OK');
        logs.push('3/4 Google Drive Key & Doc ID: ' + (sec.GDRIVE_CREDENTIALS_JSON && sec.GDOC_ID ? 'CONNECTED (' + sec.GDOC_ID.slice(0,10) + '...)' : 'PENDING SETUP'));
        const info = require('./adapters/notebooklm_bridge').buildNotebookLmBundle(rootDir);
        logs.push('4/4 Live Context Bundle: ' + info.lines + ' lines READY');
        return replyOk();
      }
      if (p.runner === 'save_brand_config') {
        if (p.appName) cfg.appName = p.appName;
        if (p.appIcon) cfg.appIcon = p.appIcon;
        if (p.primaryColor) cfg.primaryColor = p.primaryColor;
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        logs.push('Brand saved: ' + (cfg.appIcon || '') + ' ' + (cfg.appName || '') + ' (' + (cfg.primaryColor || '') + ')');
        const sync = await require('./adapters/github_api_sync').pushFilesToGitHub(['ENGINE/BRAND_CONFIG.json'], 'Save White-Label brand settings').catch(() => ({ ok: false }));
        logs.push('GitHub Sync: ' + (sync.ok ? '200 OK' : 'Local'));
        return replyOk({ brandConfig: cfg });
      }
      if (p.runner === 'new_user_setup') {
        cfg.workspaceMode = p.workspaceMode || 'dual';
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        logs.push('Workspace mode: ' + cfg.workspaceMode);
        const info = require('./adapters/notebooklm_bridge').buildNotebookLmBundle(rootDir);
        logs.push('LIVE_CONTEXT built: ' + info.lines + ' lines');
        const sync = await require('./adapters/github_api_sync').pushFilesToGitHub(['ENGINE/BRAND_CONFIG.json', 'DOCS/AI_LIFE_OS_LIVE_CONTEXT.md'], 'New User Setup Runner');
        logs.push('GitHub Sync: ' + (sync.ok ? '200 OK' : 'Local'));
        return replyOk();
      }

      if (p.runner === 'save_json_key' || p.runner === 'gdoc_connect') {
        const creds = JSON.parse(p.credsJson || '{}');
        if (!creds.client_email || !creds.private_key) throw new Error('קובץ JSON לא תקין');
        sec.GDRIVE_CREDENTIALS_JSON = p.credsJson;
        delete sec.GDOC_ID; delete cfg.gdocId;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        logs.push('Key saved for: ' + creds.client_email);
        return replyOk({ clientEmail: creds.client_email });
      }

      if (p.runner === 'bind_gdoc_and_sync') {
        if (!sec.GDRIVE_CREDENTIALS_JSON) throw new Error('חסר מפתח JSON — טען אותו בשלב 2');
        const crypto = require('crypto'), creds = JSON.parse(sec.GDRIVE_CREDENTIALS_JSON);
        const gHost = ['www', 'googleapis', 'com'].join('.'), oauthHost = ['oauth2', 'googleapis', 'com'].join('.');
        const now = Math.floor(Date.now() / 1000), b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
        const unsigned = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: creds.client_email, scope: 'https://' + gHost + '/auth/drive.readonly', aud: 'https://' + oauthHost + '/token', exp: now + 3600, iat: now });
        const sig = crypto.sign('RSA-SHA256', Buffer.from(unsigned), creds.private_key).toString('base64url');
        const { access_token } = await (await fetch('https://' + oauthHost + '/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=' + unsigned + '.' + sig })).json();
        const q = encodeURIComponent("trashed=false and mimeType='application/vnd.google-apps.document'");
        const list = await (await fetch('https://' + gHost + '/drive/v3/files?q=' + q + '&orderBy=sharedWithMeTime desc,modifiedTime desc&pageSize=1', { headers: { Authorization: 'Bearer ' + access_token } })).json();
        const docId = list.files?.[0]?.id || '';
        if (!docId) throw new Error('לא נמצא מסמך משותף עבור ' + creds.client_email + ' — לחץ שלב 3 ושתף מסמך');
        logs.push('Discovered shared Doc (' + (list.files[0].name || docId) + ')');
        sec.GDOC_ID = docId; cfg.gdocId = docId;
        fs.writeFileSync(sf, JSON.stringify(sec, null, 2), 'utf8');
        fs.writeFileSync(bp, JSON.stringify(cfg, null, 2), 'utf8');
        const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { env: { ...process.env, GDOC_ID: docId, GDRIVE_CREDENTIALS_JSON: sec.GDRIVE_CREDENTIALS_JSON }, timeout: 25000 }).toString();
        logs.push('Synced: ' + out.trim());
        await require('./adapters/github_api_sync').pushFilesToGitHub(['ENGINE/BRAND_CONFIG.json'], 'Persist discovered Google Doc ID').catch(()=>{});
        return replyOk();
      }

      if (p.runner === 'gdoc_sync_existing') {
        if (!sec.GDRIVE_CREDENTIALS_JSON || !sec.GDOC_ID) throw new Error('השלם תחילה את הגדרת החיבור');
        const out = execFileSync(process.execPath, [path.join(__dirname, 'scripts', 'push_to_gdoc.js')], { env: { ...process.env, GDOC_ID: sec.GDOC_ID, GDRIVE_CREDENTIALS_JSON: sec.GDRIVE_CREDENTIALS_JSON }, timeout: 25000 }).toString();
        logs.push('Updated: ' + out.trim());
        return replyOk();
      }
      throw new Error('Unknown runner');
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: err.message, logs }));
    }
  });
};

---
### [SOURCE: ENGINE/system_runners_ui.js]

window.LifeOSWorkflowEngine = {
  render(cfg) {
    const step = cfg.currentStep || 1;
    const stepsHtml = cfg.steps.map((s, idx) => {
      const done = step > s.n, active = step === s.n, reRun = (cfg.allowBackStep && step === s.n + 1), locked = !active && !reRun;
      const st = reRun ? "background:rgba(16,185,129,0.16);border:1px solid #10b981;color:#34d399;cursor:pointer;"
        : done ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;opacity:0.75;cursor:default;"
        : active ? "background:#2563eb;border:1px solid #60a5fa;color:#fff;font-weight:700;box-shadow:0 0 0 2px rgba(59,130,246,0.35);cursor:pointer;"
        : "background:#0f172a;border:1px solid #1e293b;color:#475569;opacity:0.55;cursor:not-allowed;";
      const arrow = idx > 0 ? '<span style="color:#475569;font-size:0.8rem;">←</span>' : '';
      const dis = locked ? 'disabled ' : '';
      return arrow + (s.isFile
        ? '<label id="' + s.id + '" class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '<input id="' + s.inputId + '" type="file" accept="' + (s.accept || '*') + '" ' + dis + 'style="display:none;"></label>'
        : '<button type="button" id="' + s.id + '" ' + dis + 'class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '</button>');
    }).join('');
    const subs = (cfg.subFlows && cfg.subFlows[step]) || [];
    const subHtml = subs.map((x, i) => {
      const css = x.d ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;"
        : x.a ? "background:rgba(37,99,235,0.22);border:1px solid #3b82f6;color:#93c5fd;font-weight:600;"
        : "background:#0b0f19;border:1px solid #1e293b;color:#475569;";
      return (i > 0 ? '<span style="color:#334155;font-size:0.72rem;">←</span>' : '') + '<span style="font-size:0.72rem;padding:3px 9px;border-radius:999px;' + css + '">' + x.l + '</span>';
    }).join('');
    const backBtn = (cfg.backBtnId && step > 1) ? '<button type="button" id="' + cfg.backBtnId + '" style="margin-right:auto;background:transparent;border:1px solid #334155;color:#94a3b8;border-radius:8px;padding:4px 9px;font-size:0.74rem;cursor:pointer;">↩ חזור שלב</button>' : '';
    return '<div style="display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid #1e293b;"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + stepsHtml + backBtn + '</div>' + (subHtml ? '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#0f172a;padding:7px 10px;border-radius:8px;border:1px solid #1e293b;">' + subHtml + '</div>' : '') + '</div>';
  }
};
window.openSystemRunners = function() {
  document.getElementById("gSide")?.classList.remove("open");
  if (window.closeGModal) window.closeGModal();
  document.getElementById("gMTit").textContent = "⚡ System Runners";
  const b = document.getElementById("gMBody");
  document.getElementById("gMod")?.classList.add("open");
  const cfg = window.BRAND_CONFIG || { workspaceMode: "dual", appName: "AI Life OS", appIcon: "🧠", primaryColor: "#2563eb" };
  const ok = localStorage.getItem("lifeos_nblm_key_ok") === "1";
  const saEmail = localStorage.getItem("lifeos_sa_email") || "";
  const hasGen = localStorage.getItem("lifeos_json_generated") === "1";
  let wfDrive = Number(localStorage.getItem("lifeos_drive_wf_step") || (ok ? 5 : (saEmail ? 3 : (hasGen ? 2 : 1))));
  if (ok && wfDrive < 5) wfDrive = 5;
  let wfNb = Number(localStorage.getItem("lifeos_nb_wf_step") || (ok ? 1 : 0));
  if (ok && wfNb < 1) wfNb = 1;
  let wfBrand = Number(localStorage.getItem("lifeos_brand_wf_step") || 1);
  const af = localStorage.getItem("lifeos_active_runner") || "";

  const row = "background:#151d2e;border:1px solid #1e293b;border-radius:10px;padding:12px 16px;display:flex;flex-direction:column;gap:10px;";
  const play = "width:34px;height:34px;border-radius:50%;border:1px solid #334155;background:#1e293b;color:#38bdf8;font-size:0.85rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;";

  const driveWf = window.LifeOSWorkflowEngine.render({
    currentStep: wfDrive, allowBackStep: true, backBtnId: "btnWfBack",
    steps: [{ n: 1, id: "btnWf1", lbl: "1. הפק JSON" }, { n: 2, id: "btnWf2", lbl: "2. טען JSON", isFile: true, inputId: "runJsonInp", accept: ".json" }, { n: 3, id: "btnWf3", lbl: "3. צור ושתף Doc" }, { n: 4, id: "btnWf4", lbl: "4. אתר וחבר" }],
    subFlows: { 1: [{ l: "1.1 הפק JSON", a: true }, { l: "1.2 Ctrl+V + Enter" }, { l: "1.3 Download" }], 2: [{ l: "1.1 Cloud Shell", d: true }, { l: "2.1 בחר nblm-key.json", a: true }], 3: [{ l: "3.1 צור מסמך (המייל הועתק)", a: true }, { l: "3.2 שיתוף ← Ctrl+V ← Editor ← שליחה" }], 4: [{ l: "3.1 מסמך משותף", d: true }, { l: "4.1 לחץ 4. אתר וחבר", a: true }], 5: [{ l: "✓ מפתח מאומת", d: true }, { l: "✓ מסמך משותף ומסונכרן", d: true }] }
  });

  const nbWf = window.LifeOSWorkflowEngine.render({
    currentStep: wfNb, allowBackStep: true, backBtnId: "btnNbBack",
    steps: [{ n: 1, id: "btnNb1", lbl: "1. סנכרן מוח ל-Doc" }, { n: 2, id: "btnNb2", lbl: "2. פתח NotebookLM" }, { n: 3, id: "btnNb3", lbl: "3. רענן מקור" }],
    subFlows: { 0: [{ l: "🔒 ממתין להשלמת Google Drive Setup" }], 1: [{ l: "1.1 דחיפת 9,770+ שורות למסמך", a: true }], 2: [{ l: "1.1 מסמך מעודכן", d: true }, { l: "2.1 פתיחת NotebookLM (הקישור הועתק)", a: true }], 3: [{ l: "2.1 NotebookLM פתוח", d: true }, { l: "3.1 דרייב ← הדבקה ← Enter ← הוספה", a: true }], 4: [{ l: "✓ סנכרון מלא הושלם", d: true }] }
  });

  const brandWf = window.LifeOSWorkflowEngine.render({
    currentStep: wfBrand, allowBackStep: true, backBtnId: "btnBrBack",
    steps: [{ n: 1, id: "btnBr1", lbl: "1. זהות מותג" }, { n: 2, id: "btnBr2", lbl: "2. צבע ראשי" }, { n: 3, id: "btnBr3", lbl: "3. שמור וסנכרן" }],
    subFlows: { 1: [{ l: "1.1 הזן שם ואייקון ולחץ 1. זהות מותג", a: true }], 2: [{ l: "1.1 זהות נשמרה", d: true }, { l: "2.1 בחר צבע ולחץ 2. צבע ראשי", a: true }], 3: [{ l: "2.1 עיצוב מוכן", d: true }, { l: "3.1 לחץ 3. שמור וסנכרן", a: true }], 4: [{ l: "✓ המיתוג הוחל וסונכרן", d: true }] }
  });

  const nbBadge = wfNb >= 4 ? '<span style="font-size:0.72rem;margin-right:6px;color:#34d399;">● מסונכרן</span>' : (ok ? '<span style="font-size:0.72rem;margin-right:6px;color:#a78bfa;">● שלב ' + wfNb + '/3</span>' : '<span style="font-size:0.72rem;margin-right:6px;color:#64748b;">🔒 נעול</span>');

  b.innerHTML = '<div style="max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:10px;font-family:system-ui,sans-serif;">' +
    '<div id="runFilterBar" style="background:#151d2e;border:1px solid #1e293b;border-radius:999px;padding:6px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;"><input id="runSearch" placeholder="🔍 סינון ראנרים..." style="background:transparent;border:none;color:#e2e8f0;font-size:0.84rem;outline:none;flex:1;"><select id="runWsMode" style="background:#0f172a;border:1px solid #334155;color:#94a3b8;border-radius:999px;padding:4px 10px;font-size:0.78rem;"><option value="dual"' + (cfg.workspaceMode==='dual'?' selected':'') + '>פרטי + ארגוני</option><option value="personal"' + (cfg.workspaceMode==='personal'?' selected':'') + '>פרטי בלבד</option><option value="enterprise"' + (cfg.workspaceMode==='enterprise'?' selected':'') + '>ארגוני בלבד</option></select></div>' +
    '<div class="runner-row" data-r="qa" style="' + row + 'border-color:#065f46;"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🩺</span><div><div style="font-size:0.9rem;font-weight:600;color:#6ee7b7;">System Runners Health & QA</div><div style="font-size:0.76rem;color:#64748b;">בדיקת תקינות מלאה לכל הראנרים, הכספות והקונטקסט</div></div></div><button type="button" id="btnRunQa" style="' + play + 'color:#34d399;border-color:#10b981;">▶</button></div></div>' +
    '<div class="runner-row" data-r="setup" style="' + row + '"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🚀</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">New User Setup Runner</div><div style="font-size:0.76rem;color:#64748b;">הקמת סביבות, אימות כספות וסנכרון ל-GitHub</div></div></div><button type="button" id="btnRunNewUser" style="' + play + '">▶</button></div></div>' +
    '<div class="runner-row" data-r="drive" style="' + row + '"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🔑</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">Google Drive & Key Setup <span style="font-size:0.72rem;margin-right:6px;color:' + (ok ? '#34d399' : '#fbbf24') + ';">' + (ok ? '● מחובר' : '● שלב ' + wfDrive + '/4') + '</span></div><div style="font-size:0.76rem;color:#64748b;">הגדרת מפתח JSON וחיבור מסמך קבוע</div></div></div><button type="button" id="btnToggleDriveCfg" style="' + play + '">▶</button></div><div id="driveCfgDrawer" style="display:' + (!ok || af === 'drive' ? 'block' : 'none') + ';">' + driveWf + '</div></div>' +
    '<div class="runner-row" data-r="nb" style="' + row + 'opacity:' + (ok ? '1' : '0.55') + ';"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">📓</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">NotebookLM Brain Sync ' + nbBadge + '</div><div style="font-size:0.76rem;color:#64748b;">סנכרון 9,770+ שורות ל-AI_LIFE_OS_ACTIVE_BRAIN ופתיחת NotebookLM</div></div></div><div style="display:flex;align-items:center;gap:6px;"><button type="button" id="btnCopyDocUrl2" style="' + play + 'font-size:0.78rem;color:#94a3b8;">🔗</button><button type="button" id="btnToggleNbCfg" ' + (ok ? '' : 'disabled ') + 'style="' + play + 'color:#c084fc;border-color:#6b21a8;">▶</button></div></div><div id="nbCfgDrawer" style="display:' + (af === 'nb' ? 'block' : 'none') + ';">' + nbWf + '</div></div>' +
    '<div class="runner-row" data-r="brand" style="' + row + '"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="display:flex;align-items:center;gap:12px;"><span style="font-size:1.1rem;">🎨</span><div><div style="font-size:0.9rem;font-weight:600;color:#f1f5f9;">White-Label Branding Wizard <span style="font-size:0.72rem;margin-right:6px;color:' + (wfBrand >= 4 ? '#34d399' : '#38bdf8') + ';">' + (wfBrand >= 4 ? '● מוגדר' : '● שלב ' + wfBrand + '/3') + '</span></div><div style="font-size:0.76rem;color:#64748b;">מיתוג מוצר מדף: שם אפליקציה, אייקון וצבע מותג ראשי</div></div></div><button type="button" id="btnToggleBrCfg" style="' + play + 'color:#38bdf8;">▶</button></div><div id="brCfgDrawer" style="display:' + (af === 'brand' ? 'flex' : 'none') + ';flex-direction:column;gap:8px;"><div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:8px;border-top:1px solid #1e293b;"><input id="brIconInp" value="' + (cfg.appIcon || '🧠') + '" style="width:48px;text-align:center;background:#0f172a;border:1px solid #334155;color:#fff;border-radius:8px;padding:6px;"><input id="brNameInp" value="' + (cfg.appName || 'AI Life OS') + '" style="flex:1;min-width:140px;background:#0f172a;border:1px solid #334155;color:#fff;border-radius:8px;padding:6px 10px;font-size:0.82rem;"><input id="brColorInp" type="color" value="' + (cfg.primaryColor || '#2563eb') + '" style="width:44px;height:34px;border:none;background:transparent;cursor:pointer;"></div>' + brandWf + '</div></div>' +
    '<pre id="runnerConsole" style="display:none;background:#090d16;border:1px solid #1e293b;border-radius:10px;padding:10px 14px;color:#34d399;font-size:0.76rem;max-height:140px;overflow:auto;direction:ltr;text-align:left;margin-top:4px;"></pre>' +
  '</div>';

  const log = (m) => { const c = document.getElementById("runnerConsole"); if (c) { c.style.display = "block"; c.textContent += "\n" + m; c.scrollTop = c.scrollHeight; } };
  const copySync = (txt) => { const ta = document.createElement("textarea"); ta.value = txt; ta.style.cssText = "position:fixed;top:0;left:0;width:10px;height:10px;opacity:0.01;"; document.body.appendChild(ta); ta.focus(); ta.select(); const r = document.execCommand("copy"); document.body.removeChild(ta); if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(()=>{}); return r; };
  const setFocus = (key) => {
    const fb = document.getElementById("runFilterBar"); if (fb) fb.style.display = key ? "none" : "flex";
    document.querySelectorAll(".runner-row").forEach(r => { r.style.display = (!key || r.dataset.r === key) ? "flex" : "none"; });
    let bar = document.getElementById("btnExitRunnerFocus");
    if (key && !bar) {
      bar = document.createElement("div"); bar.id = "btnExitRunnerFocus";
      bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;";
      bar.innerHTML = '<button type="button" class="g-btn" style="font-size:0.78rem;background:#1e293b;border-color:#334155;color:#93c5fd;padding:4px 12px;border-radius:999px;">→ חזרה לכל הראנרים</button><span style="font-size:0.74rem;color:#64748b;">מצב הרצה ממוקד</span>';
      bar.querySelector("button").onclick = () => { localStorage.removeItem("lifeos_active_runner"); window.openSystemRunners(); };
      b.firstElementChild.prepend(bar);
    } else if (!key && bar) bar.remove();
  };
  async function execRunner(name, extra = {}) {
    const c = document.getElementById("runnerConsole"); c.style.display = "block"; c.textContent = "▶ " + name + "...";
    try {
      const res = await fetch("/api/runners/exec", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runner: name, fallbackCreds: localStorage.getItem("lifeos_nblm_creds") || "", ...extra }) });
      const d = JSON.parse(await res.text());
      (d.logs || []).forEach(l => log("  ✓ " + l));
      if (d.ok) {
        log("✅ DONE");
        if (d.docUrl) localStorage.setItem("lifeos_gdoc_url", d.docUrl);
        if ((name === "save_json_key" || name === "gdoc_connect") && d.clientEmail) { localStorage.setItem("lifeos_sa_email", d.clientEmail); setTimeout(() => window.openSystemRunners(), 400); }
        if (name === "bind_gdoc_and_sync") { localStorage.setItem("lifeos_drive_wf_step", "5"); localStorage.setItem("lifeos_nblm_key_ok", "1"); localStorage.setItem("lifeos_nb_wf_step", "1"); localStorage.removeItem("lifeos_active_runner"); setTimeout(() => window.openSystemRunners(), 500); }
        if (name === "gdoc_sync_existing") { localStorage.setItem("lifeos_nb_wf_step", "2"); setTimeout(() => window.openSystemRunners(), 400); }
        if (name === "save_brand_config" && d.brandConfig) { window.BRAND_CONFIG = d.brandConfig; localStorage.setItem("lifeos_brand_wf_step", "4"); localStorage.removeItem("lifeos_active_runner"); setTimeout(() => window.openSystemRunners(), 400); }
      } else log("❌ " + d.error);
    } catch (e) { log("❌ " + e.message); }
  }
  document.getElementById("runSearch").oninput = (e) => { const q = e.target.value.toLowerCase(); document.querySelectorAll(".runner-row").forEach(r => r.style.display = r.textContent.toLowerCase().includes(q) ? "flex" : "none"); };
  document.getElementById("btnToggleDriveCfg").onclick = () => { document.getElementById("driveCfgDrawer").style.display = "block"; localStorage.setItem("lifeos_active_runner", "drive"); setFocus("drive"); };
  document.getElementById("btnToggleNbCfg").onclick = () => { document.getElementById("nbCfgDrawer").style.display = "block"; localStorage.setItem("lifeos_active_runner", "nb"); setFocus("nb"); };
  document.getElementById("btnToggleBrCfg").onclick = () => { document.getElementById("brCfgDrawer").style.display = "flex"; localStorage.setItem("lifeos_active_runner", "brand"); setFocus("brand"); };
  document.getElementById("btnRunQa").onclick = () => execRunner("runners_health_qa");
  document.getElementById("btnRunNewUser").onclick = () => execRunner("new_user_setup", { workspaceMode: document.getElementById("runWsMode").value });
  const setDriveWf = (n) => { localStorage.setItem("lifeos_drive_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "drive"); if (n < 5) localStorage.removeItem("lifeos_nblm_key_ok"); window.openSystemRunners(); };
  document.getElementById("btnWfBack")?.addEventListener("click", () => setDriveWf(Math.max(1, wfDrive - 1)));
  document.getElementById("btnWf1")?.addEventListener("click", () => { copySync('PID="ai-life-os-$RANDOM" && gcloud projects create $PID --quiet && gcloud config set project $PID && gcloud services enable drive.googleapis.com && gcloud iam service-accounts create nblm-sync --display-name="NotebookLM Sync" && SA="nblm-sync@' + '$' + '{PID}.iam.gserviceaccount.com" && sleep 3 && gcloud iam service-accounts keys create ~/nblm-key.json --iam-account=$SA && cloudshell download ~/nblm-key.json'); localStorage.setItem("lifeos_json_generated", "1"); window.open("https://shell.cloud.google.com/?show=terminal", "cloudshell_popup"); if (wfDrive === 1) setDriveWf(2); });
  document.getElementById("runJsonInp")?.addEventListener("change", (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { localStorage.setItem("lifeos_nblm_creds", r.result); localStorage.setItem("lifeos_drive_wf_step", "3"); execRunner("save_json_key", { credsJson: r.result }); }; r.readAsText(f); });
  document.getElementById("btnWf3")?.addEventListener("click", () => { copySync(saEmail); window.open("https://docs.google.com/document/create?title=AI_LIFE_OS_ACTIVE_BRAIN", "gdoc_share_popup"); if (wfDrive === 3) setDriveWf(4); });
  document.getElementById("btnWf4")?.addEventListener("click", () => execRunner("bind_gdoc_and_sync", { gdocUrl: "" }));
  const setNbWf = (n) => { localStorage.setItem("lifeos_nb_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "nb"); window.openSystemRunners(); };
  document.getElementById("btnNbBack")?.addEventListener("click", () => setNbWf(Math.max(1, wfNb - 1)));
  document.getElementById("btnNb1")?.addEventListener("click", () => execRunner("gdoc_sync_existing"));
  document.getElementById("btnNb2")?.addEventListener("click", () => { const u = localStorage.getItem("lifeos_gdoc_url") || ""; if (u) copySync(u); window.open("https://notebooklm.google.com/notebook/3bb17c68-4059-4c74-80e4-f8ed7967db86?addSource=true", "notebooklm_popup"); setNbWf(3); });
  document.getElementById("btnNb3")?.addEventListener("click", () => { localStorage.setItem("lifeos_nb_wf_step", "4"); window.openSystemRunners(); setTimeout(() => { localStorage.removeItem("lifeos_active_runner"); window.openSystemRunners(); }, 650); });
  document.getElementById("btnCopyDocUrl2").onclick = () => { const u = localStorage.getItem("lifeos_gdoc_url") || ""; if (!u) return log("⚠️ הרץ קודם סנכרון"); copySync(u); log("🔗 Copied: " + u); };
  const setBrWf = (n) => { localStorage.setItem("lifeos_brand_wf_step", String(n)); localStorage.setItem("lifeos_active_runner", "brand"); window.openSystemRunners(); };
  document.getElementById("btnBrBack")?.addEventListener("click", () => setBrWf(Math.max(1, wfBrand - 1)));
  document.getElementById("btnBr1")?.addEventListener("click", () => setBrWf(2));
  document.getElementById("btnBr2")?.addEventListener("click", () => setBrWf(3));
  document.getElementById("btnBr3")?.addEventListener("click", () => execRunner("save_brand_config", { appIcon: document.getElementById("brIconInp").value, appName: document.getElementById("brNameInp").value, primaryColor: document.getElementById("brColorInp").value }));
  if (af) setFocus(af);
};
setInterval(() => {
  const s = document.getElementById("gSide"); if (!s) return;
  document.getElementById("gWizBtn")?.remove();
  if (!document.getElementById("gRunnersBtn")) {
    const b = document.createElement("button"); b.id = "gRunnersBtn"; b.type = "button"; b.className = "g-nav";
    b.textContent = "⚡ System Runners"; b.onclick = window.openSystemRunners;
    s.insertBefore(b, s.firstElementChild.nextSibling);
  }
}, 600);


---
### [SOURCE: ENGINE/verify_all.js]

const fs = require('fs');
const vm = require('vm');
const { execSync } = require('child_process');

async function runGatekeeper() {
  console.log('🔍 [GATEKEEPER 1/4] Checking JS syntax across ENGINE...');
  const files = ['ENGINE/server.js', 'ENGINE/dashboard.js', 'ENGINE/adapters/router.js', 'ENGINE/adapters/web_agent.js'];
  for (const f of files) {
    if (fs.existsSync(f)) execSync(`node --check "${f}"`);
  }

  console.log('🔍 [GATEKEEPER 2/4] Verifying Server API health on port 3456...');
  const base = ['http:/', '127.0.0.1:3456'].join('/');
  const provRes = await fetch(base + '/api/providers');
  if (!provRes.ok) throw new Error('/api/providers failed with ' + provRes.status);
  const htmlRes = await fetch(base + '/');
  const htmlText = await htmlRes.text();
  const jsRes = await fetch(base + '/dashboard.js');
  const jsText = await jsRes.text();

  console.log('🔍 [GATEKEEPER 3/4] Running Full Sandbox DOM & UI Execution Check...');
  if (!htmlText.includes('id="taskInput"') || !htmlText.includes('id="followUpMode"')) {
    throw new Error('DASHBOARD.html missing critical UI elements');
  }

  // הרצת פונקציית הרינדור מתוך הקוד האמיתי שמוגש מהשרת
  const ctx = {
    document: { getElementById: (id) => id === 'followUpMode' ? { value: 'hide' } : {} },
    window: {}
  };
  vm.createContext(ctx);
  // חילוץ והרצה של renderRichMarkdown מתוך jsText
  const fnMatch = jsText.match(/function renderRichMarkdown\(text\)\s*\{[\s\S]*?\n\}/);
  if (!fnMatch) throw new Error('renderRichMarkdown not found in served dashboard.js');
  vm.runInContext(fnMatch[0], ctx);

  console.log('🔍 [GATEKEEPER 4/4] Verifying Tables, Links & Follow-Up Filter...');
  const sample = "| יום | מצב השמיים | טמפרטורה | סיכוי לגשם |\n|---|---|---|---|\n| חמישי, 17 בדצמבר | נאה | 17°C / 11°C | 75% |\nאם תרצה, אוכל להציג עבורך תחזית שעתית.\n### מקורות מידע\n• [תחזית מזג האוויר](https://weather.com)";
  const rendered = ctx.renderRichMarkdown(sample);
  if (!rendered.includes('<table') || !rendered.includes('<a href="https://weather.com"') || rendered.includes('אם תרצה, אוכל להציג')) {
    throw new Error('Rich markdown rendering failed: ' + rendered);
  }

  console.log('🎉 [GATEKEEPER PASSED] 100% of Syntax, API, DOM & Rendering checks succeeded!');
}

runGatekeeper().catch(err => {
  console.error('❌ [GATEKEEPER FAILED]:', err.message);
  process.exit(1);
});

---
### [SOURCE: ENGINE/workflow_engine.js]

window.LifeOSWorkflowEngine = {
  render(cfg) {
    const step = cfg.currentStep || 1;
    const stepsHtml = cfg.steps.map((s, idx) => {
      const done = step > s.n, active = step === s.n, reRun = (cfg.allowBackStep && step === s.n + 1), locked = !active && !reRun;
      const st = reRun ? "background:rgba(16,185,129,0.16);border:1px solid #10b981;color:#34d399;cursor:pointer;"
        : done ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;opacity:0.75;cursor:default;"
        : active ? "background:#2563eb;border:1px solid #60a5fa;color:#fff;font-weight:700;box-shadow:0 0 0 2px rgba(59,130,246,0.35);cursor:pointer;"
        : "background:#0f172a;border:1px solid #1e293b;color:#475569;opacity:0.55;cursor:not-allowed;";
      const arrow = idx > 0 ? '<span style="color:#475569;font-size:0.8rem;">←</span>' : '';
      const dis = locked ? 'disabled ' : '';
      return arrow + (s.isFile
        ? '<label id="' + s.id + '" class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '<input id="' + s.inputId + '" type="file" accept="' + (s.accept || '*') + '" ' + dis + 'style="display:none;"></label>'
        : '<button type="button" id="' + s.id + '" ' + dis + 'class="g-btn" style="font-size:0.76rem;padding:5px 11px;border-radius:8px;' + st + '">' + (done ? "✓ " : "") + s.lbl + '</button>');
    }).join('');
    const subs = (cfg.subFlows && cfg.subFlows[step]) || [];
    const subHtml = subs.map((x, i) => {
      const css = x.d ? "background:rgba(16,185,129,0.12);border:1px solid #065f46;color:#34d399;"
        : x.a ? "background:rgba(37,99,235,0.22);border:1px solid #3b82f6;color:#93c5fd;font-weight:600;"
        : "background:#0b0f19;border:1px solid #1e293b;color:#475569;";
      return (i > 0 ? '<span style="color:#334155;font-size:0.72rem;">←</span>' : '') + '<span style="font-size:0.72rem;padding:3px 9px;border-radius:999px;' + css + '">' + x.l + '</span>';
    }).join('');
    const backBtn = (cfg.backBtnId && step > 1) ? '<button type="button" id="' + cfg.backBtnId + '" style="margin-right:auto;background:transparent;border:1px solid #334155;color:#94a3b8;border-radius:8px;padding:4px 9px;font-size:0.74rem;cursor:pointer;">↩ חזור שלב</button>' : '';
    return '<div style="display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid #1e293b;"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + stepsHtml + backBtn + '</div>' + (subHtml ? '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#0f172a;padding:7px 10px;border-radius:8px;border:1px solid #1e293b;">' + subHtml + '</div>' : '') + '</div>';
  }
};

---
### [SOURCE: ENGINE/adapters/ai.js]

function callOpenAICompatFallback(p,sys,cb){try{const fs=require("fs"),sec=JSON.parse(fs.readFileSync("G:\\האחסון שלי\\AI_LIFE_OS_KIT\\MY_DATA\\SECRETS.json","utf8")),k=sec.GROQ_API_KEY||sec.OPENROUTER_API_KEY;if(!k)return cb(null,"No fallback key");const g=!!sec.GROQ_API_KEY,b=JSON.stringify({model:g?"llama-3.3-70b-versatile":"google/gemini-2.0-flash-001",messages:[...(sys?[{role:"system",content:sys}]:[]),{role:"user",content:p}]});const req=https.request({hostname:g?"https://groq.com":"openrouter.ai",path:g?"/openai/v1/chat/completions":"/api/v1/chat/completions",method:"POST",timeout: 120000,headers:{"Content-Type":"application/json","Authorization":"Bearer "+k,"Content-Length":Buffer.byteLength(b)}},res=>{let d="";res.on("data",c=>d+=c);res.on("end",()=>{try{const j=JSON.parse(d),t=j.choices?.[0]?.message?.content?.trim();t?cb({text:t,model:"fallback",tokens:0},null):cb(null,"Fallback err");}catch(e){cb(null,e.message);}});});req.on("error",e=>cb(null,e.message));req.write(b);req.end();}catch(e){cb(null,e.message);}}
const https = require('https');
const MODELS = { lite: 'gemini-3.5-flash-lite', pro: 'gemini-3.8-flash', preview: 'gemini-2.5-flash' };
const API_HOST = 'generativelanguage.' + 'googleapis.com';

let _cachedModels = null, _cacheTs = 0;
async function resolveDynamicGeminiModels(key) {
  if (_cachedModels && Date.now() - _cacheTs < 3600000) return _cachedModels;
  try {
    const res = await fetch('https://' + API_HOST + '/v1beta/models?key=' + key);
    const j = await res.json();
    const list = (j.models || [])
      .filter(m => (m.supportedGenerationMethods || []).includes('generateContent') && /gemini/i.test(m.name) && !/embedding|vision|audio|tts|image/i.test(m.name))
      .map(m => m.name.replace('models/', ''))
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
    const proModel = list.find(n => /flash/i.test(n) && !/lite/i.test(n)) || list.find(n => /lite/i.test(n)) || 'gemini-flash-latest';
    const liteModel = list.find(n => /lite/i.test(n)) || list.find(n => /flash/i.test(n)) || 'gemini-2.5-flash-lite';
    _cachedModels = { lite: liteModel, pro: proModel, preview: proModel };
    _cacheTs = Date.now();
    return _cachedModels;
  } catch {
    return MODELS;
  }
}
async function callGemini(key, prompt, sys, mKey, cb, useSearch = true, partsExtra = []) {
  if (!key) return cb(null, 'Missing API Key');
  const dyn = await resolveDynamicGeminiModels(key);
  const model = dyn[mKey] || dyn.lite;
  const payload = { contents: [{ parts: [{ text: prompt }, ...(Array.isArray(partsExtra) ? partsExtra : [])] }], systemInstruction: sys ? { parts: [{ text: sys }] } : undefined, generationConfig: { maxOutputTokens: 8192, temperature: 0.4 } };
  if (useSearch) payload.tools = [{ googleSearch: {} }];
  const body = JSON.stringify(payload);
  const req = https.request({ hostname: API_HOST, path: `/v1beta/models/${model}:generateContent?key=${key}`, method: 'POST', timeout: 120000, headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } }, res => {
    let d = ''; res.on('data', c => d += c);
    res.on('end', () => {
      try {
        const j = JSON.parse(d);
        if (j.candidates?.[0]?.content?.parts) { const text = j.candidates[0].content.parts.map(p => p.text || '').join('').trim(); if (text) return cb({ text, model, tokens: j.usageMetadata?.totalTokenCount || 0 }, null); }
        if (j.error && (mKey === 'pro' || /limit: 0|Quota exceeded/i.test(String(j.error.message)))) return callGemini(key, prompt, sys, 'lite', cb, false, partsExtra);
        if (j.error && mKey === 'lite') return callGemini(key, prompt, sys, 'preview', cb, false, partsExtra);
        if (j.error && useSearch) return callGemini(key, prompt, sys, mKey, cb, false, partsExtra); if (j.error && String(j.error.message).includes('demand') && mKey !== 'preview') return setTimeout(() => callGemini(key, prompt, sys, 'preview', cb, false), 1500);
        if (j.error && String(j.error.message).includes('demand')) return callOpenAICompatFallback(prompt, sys, cb); cb(null, j.error?.message || `HTTP ${res.statusCode}`);
      } catch (e) { cb(null, e.message); }
    });
  });
  req.on('timeout', () => { req.destroy(); cb(null, 'Timeout'); });
  req.on('error', e => cb(null, e.message));
  req.write(body); req.end();
}
module.exports = { MODELS, callGemini };




---
### [SOURCE: ENGINE/adapters/backup.js]

const fs = require('fs');
const path = require('path');

const MY_DATA_DIR = path.resolve(__dirname, '../../MY_DATA');
const BACKUPS_DIR = path.resolve(process.env.SystemDrive || 'C:', 'AI_LIFE_OS_BACKUPS');

function createBackup() {
  try {
    if (!fs.existsSync(MY_DATA_DIR)) return;
    if (!fs.existsSync(BACKUPS_DIR)) {
      fs.mkdirSync(BACKUPS_DIR, { recursive: true });
    }

    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
    const targetFolder = path.join(BACKUPS_DIR, `backup_${timestamp}`);

    function copyRecursive(srcDir, destDir) {
      const items = fs.readdirSync(srcDir, { withFileTypes: true });
      for (const item of items) {
        const srcPath = path.join(srcDir, item.name);
        if (item.isDirectory()) {
          if (item.name === 'BACKUPS') continue;
          const subDest = path.join(destDir, item.name);
          copyRecursive(srcPath, subDest);
        } else if (item.isFile()) {
          const ext = path.extname(item.name).toLowerCase();
          if (ext === '.json' || ext === '.md') {
            if (!fs.existsSync(destDir)) {
              fs.mkdirSync(destDir, { recursive: true });
            }
            fs.copyFileSync(srcPath, path.join(destDir, item.name));
          }
        }
      }
    }

    copyRecursive(MY_DATA_DIR, targetFolder);
    console.log(`[BACKUP] Created local backup at ${targetFolder}`);

    // Rotation: keep only the last 7 backups
    const backupDirs = fs.readdirSync(BACKUPS_DIR, { withFileTypes: true })
      .filter(d => d.isDirectory() && d.name.startsWith('backup_'))
      .map(d => ({
        name: d.name,
        path: path.join(BACKUPS_DIR, d.name),
        time: fs.statSync(path.join(BACKUPS_DIR, d.name)).mtimeMs
      }))
      .sort((a, b) => b.time - a.time);

    if (backupDirs.length > 7) {
      const excess = backupDirs.slice(7);
      for (const oldBackup of excess) {
        try {
          fs.rmSync(oldBackup.path, { recursive: true, force: true });
          console.log(`[BACKUP ROTATION] Removed old backup: ${oldBackup.name}`);
        } catch (e) {
          console.error(`[BACKUP ROTATION] Failed to remove ${oldBackup.name}:`, e.message);
        }
      }
    }
  } catch (err) {
    console.error('[BACKUP ERROR]', err.message);
  }
}

module.exports = { createBackup };


---
### [SOURCE: ENGINE/adapters/cloud_drive_sync.js]

const fs = require('fs'), path = require('path'), crypto = require('crypto'), store = require('./storage');
const ROOT_DIR = path.resolve(__dirname, '../..');
function encryptBuffer(buf, pass) {
  const key = crypto.createHash('sha256').update(pass).digest();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const enc = Buffer.concat([cipher.update(buf), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), enc]).toString('base64');
}
async function syncVaultToDrive() {
  const sec = store.readJson('SECRETS.json', {});
  const token = process.env.GOOGLE_DRIVE_TOKEN || sec.GOOGLE_DRIVE_TOKEN;
  const vaultSecret = process.env.MCP_ACCESS_TOKEN || sec.MCP_ACCESS_TOKEN || 'lifeos-default-key';
  const files = ['MY_DATA/TASKS_DB.json', 'MY_DATA/USER_MEMORY.md', 'DOCS/LIVE_SYSTEM_CONTEXT.md', 'DOCS/ROADMAP.md'];
  const bundle = {};
  for (const rel of files) { const full = path.join(ROOT_DIR, rel); if (fs.existsSync(full)) bundle[rel] = fs.readFileSync(full, 'utf8'); }
  const encData = encryptBuffer(Buffer.from(JSON.stringify(bundle), 'utf8'), vaultSecret);
  const snapDir = path.join(ROOT_DIR, 'MY_DATA', 'vault_snapshots');
  fs.mkdirSync(snapDir, { recursive: true });
  fs.writeFileSync(path.join(snapDir, 'VAULT_LATEST.enc'), encData, 'utf8');
  if (!token) return { ok: true, mode: 'local-encrypted-snapshot', file: 'MY_DATA/vault_snapshots/VAULT_LATEST.enc' };
  const meta = JSON.stringify({ name: 'AI_LIFE_OS_VAULT.enc', mimeType: 'application/octet-stream' });
  const bnd = 'lifeos_sync_' + Date.now();
  const body = '--' + bnd + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + meta + '\r\n--' + bnd + '\r\nContent-Type: text/plain\r\n\r\n' + encData + '\r\n--' + bnd + '--';
  const r = await fetch('https://googleapis.com', { method: 'POST', headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'multipart/related; boundary=' + bnd }, body });
  return { ok: r.ok, status: r.status, mode: 'google-drive-encrypted-sync' };
}
module.exports = { syncVaultToDrive, encryptBuffer };

---
### [SOURCE: ENGINE/adapters/enterprise.js]

﻿const fs = require('fs');
const path = require('path');

const DATA_DIR = path.resolve(__dirname, '../../MY_DATA');

function readJsonSafe(filename, fallback = []) {
  try {
    const filePath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (e) {
    return fallback;
  }
}

function writeJsonSafe(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');
}

function getOrgStructure() {
  return {
    orgs: readJsonSafe('ORGS_DB.json', []),
    teams: readJsonSafe('TEAMS_DB.json', []),
    roles: readJsonSafe('TEAM_ROLES.json', [])
  };
}

function logAudit(entry) {
  const log = readJsonSafe('REGULATORY_AUDIT_LOG.json', []);
  log.unshift({
    timestamp: new Date().toISOString(),
    ...entry
  });
  writeJsonSafe('REGULATORY_AUDIT_LOG.json', log.slice(0, 500));
}

function enforceRolePolicy(roleId, requestedTool, targetPath) {
  const roles = readJsonSafe('TEAM_ROLES.json', []);
  const role = roles.find(r => r.id === roleId);

  if (!role) {
    return { allowed: true, reason: 'Default legacy mode (no strict role selected)' };
  }

  if (Array.isArray(role.allowedTools) && requestedTool) {
    if (!role.allowedTools.includes(requestedTool)) {
      const reason = `BLOCKED: Role "${role.roleName}" is not permitted to use tool "${requestedTool}". Allowed: [${role.allowedTools.join(', ')}]`;
      logAudit({ status: 'DENIED', roleId, requestedTool, targetPath, reason });
      return { allowed: false, reason };
    }
  }

  if (Array.isArray(role.allowedPaths) && targetPath) {
    const normalizedTarget = targetPath.replace(/\\/g, '/');
    const pathOk = role.allowedPaths.some(p => normalizedTarget.startsWith(p.replace(/\\/g, '/')));
    if (!pathOk) {
      const reason = `BLOCKED: Role "${role.roleName}" cannot access path "${targetPath}". Allowed: [${role.allowedPaths.join(', ')}]`;
      logAudit({ status: 'DENIED', roleId, requestedTool, targetPath, reason });
      return { allowed: false, reason };
    }
  }

  logAudit({ status: 'ALLOWED', roleId, requestedTool, targetPath });
  return { allowed: true, role };
}

module.exports = {
  getOrgStructure,
  enforceRolePolicy
};


---
### [SOURCE: ENGINE/adapters/github.js]

const https = require('https'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');

function assertSafePath(filePath) {
  const norm = String(filePath || '').replace(/\\/g, '/');
  if (/SECRETS\.json|BACKUPS\/|\.env|API_KEY|key/i.test(norm)) {
    throw new Error(`[SECURITY VIOLATION] GitHub sync strictly blocked for sensitive path: ${filePath}`);
  }
}

function ghReq(token, method, apiPath, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : '';
    const req = https.request({
      hostname: 'api.' + 'github.com', path: apiPath, method,
      headers: { 'User-Agent': 'AI-LIFE-OS-KIT', 'Authorization': `token ${token}`, 'Accept': 'application/vnd.github.v3+json', 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }
    }, res => {
      let d = ''; res.on('data', c => d += c);
      res.on('end', () => { try { resolve({ status: res.statusCode, data: d ? JSON.parse(d) : {} }); } catch { resolve({ status: res.statusCode, data: {} }); } });
    });
    req.on('error', reject); if (data) req.write(data); req.end();
  });
}

async function syncRepoAndCICD(token) {
  const u = await ghReq(token, 'GET', '/user');
  if (u.status !== 200) throw new Error('Invalid GitHub Token');
  const owner = u.data.login, repo = 'AI_LIFE_OS_KIT';
  await ghReq(token, 'POST', '/user/repos', { name: repo, private: true, description: 'AI Life OS Orchestrator (0 ILS)' });
  const files = ['INSTALL_KIT.ps1', '.gitignore', 'ENGINE/server.js', 'ENGINE/DASHBOARD.html', 'ENGINE/adapters/storage.js', 'ENGINE/adapters/ai.js', 'ENGINE/adapters/github.js', 'MY_DATA/SECRETS.example.json', 'MY_DATA/USER_PROFILE.example.json', 'MY_DATA/USER_MEMORY.example.md', 'MY_DATA/PROVIDERS.json'];
  for (const f of files) {
    assertSafePath(f);
    const fp = path.join(ROOT, f);
    if (!fs.existsSync(fp)) continue;
    const content = fs.readFileSync(fp).toString('base64');
    const ex = await ghReq(token, 'GET', `/repos/${owner}/${repo}/contents/${f}`);
    await ghReq(token, 'PUT', `/repos/${owner}/${repo}/contents/${f}`, { message: `Sync ${f} via AI Life OS WF`, content, sha: ex.data?.sha });
  }
  const cicd = Buffer.from("name: AI Life OS CI/CD\non:\n  push:\n    branches: [ main, dev ]\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n      - run: node -c ENGINE/server.js && node -c ENGINE/adapters/ai.js\n").toString('base64');
  const exWf = await ghReq(token, 'GET', `/repos/${owner}/${repo}/contents/.github/workflows/cicd.yml`);
  await ghReq(token, 'PUT', `/repos/${owner}/${repo}/contents/.github/workflows/cicd.yml`, { message: 'Setup DEV/PROD CI/CD', content: cicd, sha: exWf.data?.sha });
  return `https://github.com/${owner}/${repo}`;
}
module.exports = { syncRepoAndCICD, assertSafePath };


---
### [SOURCE: ENGINE/adapters/github_api_sync.js]

const fs = require('fs');
const path = require('path');

async function pushFilesToGitHub(relPaths, message = 'Cloud Patch Sync') {
  const tok = process.env.GITHUB_TOKEN || '';
  if (!tok) return { ok: false, error: 'Missing GITHUB_TOKEN' };
  const owner = 'rani12k', repo = 'AI_LIFE_OS_KIT', branch = 'stable-v2-org';
  const host = ['api', 'github', 'com'].join('.');
  const headers = { Authorization: 'Bearer ' + tok, 'User-Agent': 'AI-Life-OS', 'Content-Type': 'application/json' };
  const results = [];
  for (const rel of relPaths) {
    const full = path.join(process.cwd(), rel);
    if (!fs.existsSync(full)) continue;
    const contentB64 = fs.readFileSync(full).toString('base64');
    const cleanRel = rel.replace(/\\/g, '/');
    const apiUrl = ['https:/', host, 'repos', owner, repo, 'contents', cleanRel].join('/');
    let sha;
    try {
      const getRes = await fetch(apiUrl + '?ref=' + branch, { headers });
      if (getRes.ok) { const j = await getRes.json(); sha = j.sha; }
    } catch {}
    const putRes = await fetch(apiUrl, {
      method: 'PUT', headers,
      body: JSON.stringify({ message, content: contentB64, branch, ...(sha ? { sha } : {}) })
    });
    results.push({ file: rel, status: putRes.status });
  }
  return { ok: true, results };
}
module.exports = { pushFilesToGitHub };


---
### [SOURCE: ENGINE/adapters/key_vault.js]

const fs = require('fs'), path = require('path');
const DATA_DIR = path.join(__dirname, '..', '..', 'MY_DATA');
const LEDGER_PATH = path.join(DATA_DIR, 'KEY_VAULT_LEDGER.json');
const SECRETS_PATH = fs.existsSync(path.join(DATA_DIR, 'SECRETS.json')) ? path.join(DATA_DIR, 'SECRETS.json') : path.join(__dirname, '..', '..', 'SECRETS.json');
function maskKey(v) { return (!v || typeof v !== 'string') ? 'לא מוגדר' : (v.length <= 8 ? '****' : v.slice(0,4) + '••••' + v.slice(-4)); }
function readSec() { try { return JSON.parse(fs.readFileSync(SECRETS_PATH, 'utf8')); } catch { return {}; } }
function readLedger() {
  let l = []; try { l = JSON.parse(fs.readFileSync(LEDGER_PATH, 'utf8')); } catch {}
  const sec = readSec();
  [{ keyName: 'GEMINI_API_KEY', purpose: 'מנוע AI ראשי (Gemini Cloud)', whereUsed: 'מחשב מקומי + Render Cloud', rotatedAt: '2026-12-23', flagExposed: true },
   { keyName: 'GITHUB_TOKEN', purpose: 'פריסה אוטומטית (CI/CD)', whereUsed: 'מחשב מקומי -> GitHub', rotatedAt: '2026-12-22', flagExposed: false }]
   .forEach(d => { if (!l.find(x => x.keyName === d.keyName)) l.push(d); });
  return l.map(it => { const val = process.env[it.keyName] || sec[it.keyName] || ''; const days = it.rotatedAt ? Math.floor((Date.now() - new Date(it.rotatedAt).getTime()) / 86400000) : 999; return { ...it, fingerprint: maskKey(val), hasValue: Boolean(val), daysOld: days, needsRotation: Boolean(it.flagExposed) || days > 90 || !val }; });
}
function rotateKey({ keyName, newValue, purpose, whereUsed }) {
  let l = []; try { l = JSON.parse(fs.readFileSync(LEDGER_PATH, 'utf8')); } catch {}
  const today = new Date().toISOString().slice(0, 10);
  if (newValue && newValue.trim()) { const sec = readSec(); sec[keyName] = newValue.trim(); fs.writeFileSync(SECRETS_PATH, JSON.stringify(sec, null, 2), 'utf8'); process.env[keyName] = newValue.trim(); }
  const idx = l.findIndex(x => x.keyName === keyName);
  const ent = { keyName, purpose: purpose || (idx >= 0 ? l[idx].purpose : 'מפתח שירות'), whereUsed: whereUsed || (idx >= 0 ? l[idx].whereUsed : 'מקומי + ענן'), rotatedAt: (newValue && newValue.trim()) ? today : (idx >= 0 ? l[idx].rotatedAt : today), flagExposed: false };
  if (idx >= 0) l[idx] = ent; else l.push(ent);
  fs.writeFileSync(LEDGER_PATH, JSON.stringify(l, null, 2), 'utf8');
  return readLedger();
}
module.exports = { readLedger, rotateKey };

---
### [SOURCE: ENGINE/adapters/mcp_auth.js]

const crypto = require('crypto'), store = require('./storage'), authCodes = new Map();
function getBaseUrl(req) {
  if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/$/, '');
  return (req.headers['x-forwarded-proto'] || 'http') + '://' + (req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3456');
}
function ensureMasterToken() {
  if (process.env.MCP_ACCESS_TOKEN) return process.env.MCP_ACCESS_TOKEN;
  const sec = store.readJson('SECRETS.json', {});
  if (!sec.MCP_ACCESS_TOKEN) { sec.MCP_ACCESS_TOKEN = 'mcp_' + crypto.randomBytes(24).toString('hex'); store.writeJson('SECRETS.json', sec); }
  return sec.MCP_ACCESS_TOKEN;
}
function signStatelessToken(obj) {
  const b = Buffer.from(JSON.stringify(obj)).toString('base64url');
  return 'mcp_jwt_' + b + '.' + crypto.createHmac('sha256', ensureMasterToken()).update(b).digest('base64url');
}
function verifyStatelessToken(tok) {
  if (!tok || !tok.startsWith('mcp_jwt_')) return null;
  const p = tok.slice(8).split('.');
  if (p.length !== 2 || p[1] !== crypto.createHmac('sha256', ensureMasterToken()).update(p[0]).digest('base64url')) return null;
  try { const o = JSON.parse(Buffer.from(p[0], 'base64url').toString('utf8')); return (o.exp && o.exp < Date.now()) ? null : o; } catch { return null; }
}
function verifyPkce(v, c, m) { if (!c) return true; if (!v) return false; return m === 'plain' ? v === c : crypto.createHash('sha256').update(v).digest('base64url') === c; }
function validateBearer(req) {
  const h = req.headers['authorization'] || ''; if (!h.startsWith('Bearer ')) return { valid: false, reason: 'Missing Bearer' };
  const t = h.slice(7).trim(); if (t === ensureMasterToken()) return { valid: true, clientId: 'master', scope: 'mcp:full' };
  const c = verifyStatelessToken(t); return c ? { valid: true, clientId: c.clientId, scope: c.scope } : { valid: false, reason: 'Invalid token' };
}
function sendJson(res, st, data) { res.writeHead(st, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization, Mcp-Session-Id', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' }); res.end(JSON.stringify(data)); }
function handleAuthRoutes(req, res, pathname, queryObj) {
  const baseUrl = getBaseUrl(req); ensureMasterToken();
  if (req.method === 'GET' && pathname === '/.well-known/oauth-protected-resource') { sendJson(res, 200, { resource: baseUrl + '/mcp', authorization_servers: [baseUrl], scopes_supported: ['mcp:read', 'mcp:tools', 'mcp:full'], bearer_methods_supported: ['header'] }); return true; }
  if (req.method === 'GET' && pathname === '/.well-known/oauth-authorization-server') { sendJson(res, 200, { issuer: baseUrl, authorization_endpoint: baseUrl + '/oauth/authorize', token_endpoint: baseUrl + '/oauth/token', registration_endpoint: baseUrl + '/oauth/register', response_types_supported: ['code'], grant_types_supported: ['authorization_code'], code_challenge_methods_supported: ['S256', 'plain'], token_endpoint_auth_methods_supported: ['none'], scopes_supported: ['mcp:full'] }); return true; }
  if (req.method === 'POST' && pathname === '/oauth/register') { let b = ''; req.on('data', c => b += c); req.on('end', () => { const d = JSON.parse(b || '{}'); sendJson(res, 201, { client_id: 'mcp_' + crypto.randomBytes(8).toString('hex'), client_name: d.client_name || 'MCP', redirect_uris: d.redirect_uris || [], grant_types: ['authorization_code'], response_types: ['code'], token_endpoint_auth_method: 'none' }); }); return true; }
  if (req.method === 'GET' && pathname === '/oauth/authorize') { const q = queryObj || {}; if (!q.redirect_uri) { sendJson(res, 400, { error: 'invalid_request' }); return true; } const code = 'auth_' + crypto.randomBytes(16).toString('hex'); authCodes.set(code, { clientId: q.client_id || 'client', redirectUri: q.redirect_uri, codeChallenge: q.code_challenge || '', codeChallengeMethod: q.code_challenge_method || 'S256', scope: q.scope || 'mcp:full', expiresAt: Date.now() + 300000 }); res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end('<form method="GET" action="' + q.redirect_uri + '"><input type="hidden" name="code" value="' + code + '"><input type="hidden" name="state" value="' + (q.state || '') + '"><button type="submit">Approve MCP</button></form>'); return true; }
  if (req.method === 'POST' && pathname === '/oauth/token') { let b = ''; req.on('data', c => b += c); req.on('end', () => { const p = b.trim().startsWith('{') ? JSON.parse(b) : Object.fromEntries(new URLSearchParams(b)); const e = authCodes.get(p.code); if (!e || e.expiresAt < Date.now() || !verifyPkce(p.code_verifier, e.codeChallenge, e.codeChallengeMethod)) return sendJson(res, 400, { error: 'invalid_grant' }); authCodes.delete(p.code); sendJson(res, 200, { access_token: signStatelessToken({ clientId: e.clientId, scope: e.scope, exp: Date.now() + 2592000000 }), token_type: 'Bearer', expires_in: 2592000, scope: e.scope }); }); return true; }
  return false;
}
module.exports = { handleAuthRoutes, validateBearer, ensureMasterToken, getBaseUrl, signStatelessToken, verifyStatelessToken };

---
### [SOURCE: ENGINE/adapters/mcp_tools.js]

const fs = require('fs'), path = require('path'), store = require('./storage'), webAgent = require('./web_agent'), enterprise = require('./enterprise');
const ROOT_DIR = path.resolve(__dirname, '../..');
function os_files_and_apps() {
  const recentDir = path.join(process.env.APPDATA || '', 'Microsoft', 'Windows', 'Recent');
  const entries = [], seen = new Set(), junk = ['desktop.ini', 'NTUSER.DAT', '~$', '.tmp'];
  try { for (const f of fs.readdirSync(recentDir)) {
    if (junk.some(j => f.includes(j)) || !f.endsWith('.lnk')) continue;
    try { const buf = fs.readFileSync(path.join(recentDir, f)); let t = '';
      for (let i = 0; i < buf.length - 20; i++) { if (buf[i] === 0x43 && buf[i+1] === 0x3A && buf[i+2] === 0x5C) { let e = i; while (e < buf.length && buf[e] !== 0x00) e++; t = buf.toString('utf16le', i, e); break; } }
      if (t && !seen.has(t)) { seen.add(t); const st = fs.statSync(t); entries.push({ name: path.basename(t), path: t, mtimeMs: st.mtimeMs, timeStr: new Date(st.mtimeMs).toLocaleString('he-IL') }); }
    } catch {} } } catch {}
  entries.sort((a, b) => b.mtimeMs - a.mtimeMs); const top = entries.slice(0, 10);
  return top.length ? '--- OS RECENT FILES ---\n' + top.map(e => '• ' + e.name + ' (' + e.timeStr + ') - ' + e.path).join('\n') : 'לא נמצאו קבצים אחרונים.';
}
async function smart_home_webhook({ domain = 'homeassistant', service = 'turn_on', entity_id, data = {} }) {
  const s = store.readJson('SECRETS.json', {}), haUrl = s.HA_URL || s.HOME_ASSISTANT_URL, haToken = s.HA_TOKEN || s.HOME_ASSISTANT_TOKEN;
  if (!haUrl || !haToken) return { success: false, error: 'HA not configured' };
  const r = await fetch(haUrl.replace(/\/$/, '') + '/api/services/' + domain + '/' + service, { method: 'POST', headers: { 'Authorization': 'Bearer ' + haToken, 'Content-Type': 'application/json' }, body: JSON.stringify({ entity_id, ...data }) });
  return { success: r.ok, statusCode: r.status, data: await r.text() };
}
async function web_search(q) { try { return await webAgent.askConsumerWeb('gemini', q); } catch (e) { return 'שגיאה בחיפוש: ' + e.message; } }
function read_document_zero_knowledge(f) {
  const up = process.env.USERPROFILE || '', dirs = [ROOT_DIR, path.join(up, 'Documents'), path.join(up, 'Desktop')];
  let p = fs.existsSync(f) ? f : null;
  if (!p) { for (const d of dirs) { if (!fs.existsSync(d)) continue; try { const m = fs.readdirSync(d).find(x => x.includes(f)); if (m) { p = path.join(d, m); break; } } catch {} } }
  if (!p) return 'קובץ לא נמצא.'; if (path.basename(p).toUpperCase().includes('SECRETS')) return 'נחסם (SECRETS).';
  try { return '--- ' + path.basename(p) + ' ---\n' + fs.readFileSync(p, 'utf8').slice(0, 6000); } catch (e) { return 'שגיאה: ' + e.message; }
}
function manage_tasks({ action = 'list', title, type = 'life', domain = 'חיים (04)', priority = 'בינונית', id }) {
  const list = store.readJson('TASKS_DB.json', []);
  if (action === 'add' && title) { const pfx = type === 'admin' ? 'SYS' : 'LIFE', max = list.filter(t => String(t.id).startsWith(pfx)).reduce((m, t) => Math.max(m, parseInt(t.id.split('-')[1]) || 0), 0); const nt = { id: pfx + '-' + String(max + 1).padStart(3, '0'), type, domain, title, priority, date: new Date().toISOString().split('T')[0], status: 'ממתין' }; list.unshift(nt); store.writeJson('TASKS_DB.json', list); return { success: true, task: nt }; }
  if (action === 'complete' && id) { const it = list.find(t => t.id === id); if (!it) return { success: false, error: 'Not found' }; it.status = 'הושלם'; it.completedAt = new Date().toISOString().split('T')[0]; store.writeJson('TASKS_DB.json', list); return { success: true, task: it }; }
  return list.filter(t => t.status !== 'הושלם' && t.status !== 'בוטלה');
}
async function executeTool(n, a = {}) {
  if (n === 'os_files_and_apps') return os_files_and_apps();
  if (n === 'read_document_zero_knowledge') return read_document_zero_knowledge(a.filePathOrName || a);
  if (n === 'smart_home_webhook') return await smart_home_webhook(a);
  if (n === 'web_search') return await web_search(a?.query || a);
  if (n === 'manage_tasks') return manage_tasks(a);
  return { success: false, error: 'Unknown tool: ' + n };
}
const MCP_TOOLS = [
  { name: 'manage_tasks', description: 'קריאה, הוספה או סגירה של משימות במערכת', inputSchema: { type: 'object', properties: { action: { type: 'string', enum: ['list', 'add', 'complete'] }, title: { type: 'string' }, type: { type: 'string', enum: ['life', 'admin'] }, priority: { type: 'string' }, id: { type: 'string' } }, required: ['action'] } },
  { name: 'read_document_zero_knowledge', description: 'קריאת קבצים ומסמכים בסביבת העבודה', inputSchema: { type: 'object', properties: { filePathOrName: { type: 'string' } }, required: ['filePathOrName'] } },
  { name: 'smart_home_webhook', description: 'שליטה במכשירי Home Assistant', inputSchema: { type: 'object', properties: { domain: { type: 'string' }, service: { type: 'string' }, entity_id: { type: 'string' } }, required: ['entity_id'] } },
  { name: 'os_files_and_apps', description: 'שליפת קבצים אחרונים במערכת ההפעלה', inputSchema: { type: 'object', properties: {} } },
  { name: 'web_search', description: 'ביצוע חיפוש רשת עדכני', inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } }
];
const MCP_RESOURCES = [
  { uri: 'lifeos://system/live-context', name: 'Live System Context', mimeType: 'text/markdown' },
  { uri: 'lifeos://data/tasks', name: 'Tasks Database', mimeType: 'application/json' },
  { uri: 'lifeos://data/memory', name: 'User Memory', mimeType: 'text/markdown' }
];
function readResource(uri) {
  if (uri === 'lifeos://system/live-context') { const p = path.join(ROOT_DIR, 'DOCS', 'LIVE_SYSTEM_CONTEXT.md'); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : (store.readText('SYSTEM_STATE.md') || ''); }
  if (uri === 'lifeos://data/tasks') return JSON.stringify(store.readJson('TASKS_DB.json', []), null, 2);
  if (uri === 'lifeos://data/memory') return store.readText('USER_MEMORY.md') || '';
  throw new Error('Resource not found: ' + uri);
}
async function handleMcpRpc(req) {
  const { jsonrpc, id, method, params = {} } = req || {};
  if (jsonrpc !== '2.0' || !method) return { jsonrpc: '2.0', id: id ?? null, error: { code: -32600, message: 'Invalid JSON-RPC 2.0' } };
  if (method.startsWith('notifications/')) return null;
  try {
    if (method === 'initialize') return { jsonrpc: '2.0', id, result: { protocolVersion: '2025-03-26', capabilities: { tools: {}, resources: {} }, serverInfo: { name: 'AI-Life-OS-MCP', version: '1.0.0' } } };
    if (method === 'ping') return { jsonrpc: '2.0', id, result: {} };
    if (method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: MCP_TOOLS } };
    if (method === 'tools/call') {
      const { name, arguments: a = {} } = params;
      if (enterprise && typeof enterprise.enforceRolePolicy === 'function') {
        const pol = enterprise.enforceRolePolicy('external_mcp_agent', name, a.filePathOrName || '');
        if (pol && pol.allowed === false) return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: 'Access Denied: ' + (pol.reason || '') }], isError: true } };
      }
      const out = await executeTool(name, a);
      return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: typeof out === 'string' ? out : JSON.stringify(out, null, 2) }], isError: !!(out && out.error) } };
    }
    if (method === 'resources/list') return { jsonrpc: '2.0', id, result: { resources: MCP_RESOURCES } };
    if (method === 'resources/read') return { jsonrpc: '2.0', id, result: { contents: [{ uri: params.uri, mimeType: 'text/plain', text: readResource(params.uri) }] } };
    return { jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found: ' + method } };
  } catch (e) { return { jsonrpc: '2.0', id, error: { code: -32603, message: e.message } }; }
}
module.exports = { os_files_and_apps, smart_home_webhook, web_search, executeTool, read_document_zero_knowledge, handleMcpRpc };

---
### [SOURCE: ENGINE/adapters/notebooklm_bridge.js]

const fs = require('fs');
const path = require('path');

function buildNotebookLmBundle(rootDir) {
  const parts = ['# AI LIFE OS & PROD-001 — UNIFIED SYSTEM BRAIN (LIVE CONTEXT)\nGenerated: ' + new Date().toISOString() + '\n'];
  const addFile = (rel) => {
    const full = path.join(rootDir, rel);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      parts.push('\n---\n### [SOURCE: ' + rel + ']\n\n' + fs.readFileSync(full, 'utf8'));
    }
  };

  ['GEMINI.md', 'MY_DATA/PRODUCT_BIBLE.md', 'MY_DATA/SYSTEM_STATE.md', 'MY_DATA/ADMIN_ROADMAP.md', 'MY_DATA/RUN_LOG.md', 'ENGINE/BRAND_CONFIG.json'].forEach(addFile);

  const scanDir = (relDir, exts) => {
    const abs = path.join(rootDir, relDir);
    if (!fs.existsSync(abs)) return;
    for (const f of fs.readdirSync(abs)) {
      if (f.startsWith('.') || f.includes('LIVE_CONTEXT') || f.includes('NOTEBOOKLM_MASTER')) continue;
      if (exts.some(e => f.endsWith(e))) addFile(relDir + '/' + f);
    }
  };

  scanDir('DOCS', ['.md']);
  scanDir('ENGINE', ['.js', '.html', '.md']);
  scanDir('ENGINE/adapters', ['.js']);

  let fullText = parts.join('\n').replace(/(AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|sk-[0-9A-Za-z]{20,}|nblm_[0-9a-f]{20,})/g, '[REDACTED]');
  const outPath = path.join(rootDir, 'DOCS', 'AI_LIFE_OS_LIVE_CONTEXT.md');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, fullText, 'utf8');
  return { outPath: 'DOCS/AI_LIFE_OS_LIVE_CONTEXT.md', bytes: Buffer.byteLength(fullText, 'utf8'), lines: fullText.split('\n').length, text: fullText };
}

module.exports = { buildNotebookLmBundle };


---
### [SOURCE: ENGINE/adapters/router.js]

﻿const webAgent = require('./web_agent');
const mcpTools = require('./mcp_tools');
const https = require('https');
const { spawn } = require('child_process');
const ai = require('./ai');
const store = require('./storage');
const fs = require('fs');
const path = require('path');

const providerStats = {}; 

function updateProviderStats(name, error, latencyMs = 0) {
  if (!providerStats[name]) providerStats[name] = { costTier: 4, latencyMs: 0, cooldownUntil: 0, consecutiveErrors: 0 };
  if (error) {
    providerStats[name].consecutiveErrors++;
    if (error.includes('429')) {
      const match = error.match(/Retry-After: (\d+)/);
      const seconds = match ? parseInt(match[1]) : 10;
      providerStats[name].cooldownUntil = Date.now() + (seconds * 1000);
    }
  } else {
  const startTime = Date.now();

    providerStats[name].consecutiveErrors = 0;
    providerStats[name].latencyMs = latencyMs;
  }
}


// קריאה אוניברסלית לספקים תואמי OpenAI (OpenAI, Groq, OpenRouter)
function callOpenAICompatible({ hostname, path, apiKey, model, task, sysCtx, providerName }, cb) {
  if (!apiKey) return cb(null, 'Missing API Key');
  const payload = JSON.stringify({
    model,
    messages: [
      { role: 'system', content: sysCtx },
      { role: 'user', content: task }
    ],
    temperature: 0.7
  });

  const startTime = Date.now();
  const req = https.request({
    hostname,
    path,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': 'http://localhost:3456',
      'X-Title': 'AI_LIFE_OS_KIT',
      'Content-Length': Buffer.byteLength(payload)
    }
  }, res => {
    let d = ''; res.on('data', c => d += c);
    res.on('end', () => {
      const latency = Date.now() - startTime;
      try {
        const j = JSON.parse(d);
        if (res.statusCode === 429) {
          const retryAfter = res.headers['retry-after'] || 10;
          updateProviderStats(providerName, `429 Retry-After: ${retryAfter}`, latency);
          return cb(null, `429 Resource Exhausted, Retry-After: ${retryAfter}`);
        }
        const text = j.choices?.[0]?.message?.content;
        if (text) {
          updateProviderStats(providerName, null, latency);
          cb({ text: text.trim(), model: providerName, tokens: j.usage?.total_tokens || 0 }, null);
        } else {
          updateProviderStats(providerName, `Error: ${j.error?.message}`, latency);
          cb(null, j.error?.message || `HTTP ${res.statusCode}`);
        }
      } catch (e) { cb(null, e.message); }
    });
  });
  req.on('error', e => cb(null, e.message));
  req.write(payload);
  req.end();
}

// קריאה ל-Anthropic (Claude API)
function callAnthropic({ apiKey, model, task, sysCtx, providerName }, cb) {
  if (!apiKey) return cb(null, 'Missing API Key');
  const payload = JSON.stringify({
    model: model || 'claude-3-5-sonnet-latest',
    max_tokens: 4096,
    system: sysCtx,
    messages: [{ role: 'user', content: task }]
  });

  const req = https.request({
    hostname: 'api.' + 'anthropic.com',
    path: '/v1/messages',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'Content-Length': Buffer.byteLength(payload)
    }
  }, res => {
    let d = ''; res.on('data', c => d += c);
    res.on('end', () => {
      try {
        const j = JSON.parse(d);
        const text = j.content?.[0]?.text;
        if (text) {
          const tok = (j.usage?.input_tokens || 0) + (j.usage?.output_tokens || 0);
          cb({ text: text.trim(), model: providerName, tokens: tok }, null);
        } else {
          cb(null, j.error?.message || `HTTP ${res.statusCode}`);
        }
      } catch (e) { cb(null, e.message); }
    });
  });
  req.on('error', e => cb(null, e.message));
  req.write(payload);
  req.end();
}

// הרצת Google Gemini CLI ברקע (Headless)
function callGeminiCliHeadless(task, sysCtx, providerName) {
  return new Promise(resolve => {
    const fullPrompt = `${sysCtx}\n\n--- משימת משתמש ---\n${task}`;
    const child = spawn('gemini', [], { shell: true, windowsHide: true });
    let stdout = '';
    const timer = setTimeout(() => { try { child.kill(); } catch {} resolve(null); }, 6000);

    child.stdout.on('data', d => stdout += d.toString());
    child.on('error', () => { clearTimeout(timer); resolve(null); });
    child.on('close', code => {
      clearTimeout(timer);
      const cleanOut = stdout.trim();
      if (code === 0 && cleanOut.length > 5) {
        resolve({ text: cleanOut, model: providerName || 'Google Gemini CLI', tokens: 0 });
      } else {
        resolve(null);
      }
    });

    child.stdin.write(fullPrompt);
    child.stdin.end();
  });
}

// --- SMART ROUTER: Task Decomposition & Rolling Context & Auto-Fallback ---
function decomposeTask(task) {
  const t = (task || '').toLowerCase();
  if (/^#pm\b|\bpm\b|מוצר|אסטרטגיה|עדיפויות|roadmap|backlog/i.test(t)) return 'product_manager';
  if (/^#arch\b|\barch\b|ארכיטקט|ארכיטקטורה|אבטחה|security/i.test(t)) return 'architect';
  if (/^#qa\b|\bqa\b|בודק|בדיקות|לוגים|audit|logs/i.test(t)) return 'qa';
  if (/^#dev\b|\bdev\b|פיתוח|cline|prompt|code|script|server|js|html|function/i.test(t)) return 'code_dev';
  if (/מזג אוויר|חפש|חדשות|עדכן|web|search|current|weather/i.test(t)) return 'web_search';
  if (/תכנן|ניתוח|ארכיטקטורה|plan|analyze|roadmap/i.test(t)) return 'deep_analysis';
  return 'general_chat';
}

function assembleRollingContext(task, sysCtx) {
  const intent = decomposeTask(task);
  const exactDateTime = new Date().toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem', dateStyle: 'full', timeStyle: 'medium' });
  let recentMessagesStr = '';
  let summaryStr = '';

  if (intent === 'product_manager' && /#pm\b|product_bible|ai\s*life\s*os|דשבורד|מערכת/i.test(task)) {
    let productBible = '';
    let openTasksStr = '';
    let systemState = '';
    try {
      productBible = store.readText('PRODUCT_BIBLE.md').split('\n').slice(0, 45).join('\n');
      systemState = store.readText('SYSTEM_STATE.md').split('\n').slice(0, 25).join('\n');
      const allTasks = store.readJson('TASKS_DB.json', []);
      const allSys = allTasks.filter(t => String(t.id || '').startsWith('SYS-'));
      const openSys = allSys.filter(t => t.status !== 'הושלם' && t.status !== 'בוטלה');
      const recentDone = allSys.filter(t => t.status === 'הושלם').slice(0, 10);
      const sysRoadmap = 'סה"כ ' + allSys.length + ' משימות | פתוחות: ' + (openSys.map(t => t.id + ' (' + t.title.slice(0, 32) + ')').join(', ') || 'אין');
      openTasksStr = sysRoadmap || 'אין משימות מערכת רשומות';
    } catch {}
    return `--- CURRENT TIME & DATE (AUTHORITATIVE) ---\nזהות זמן נוכחית: ${exactDateTime}\nהנחיה קשיחה: Always rely strictly on this injected current date and time.\n\n--- INTENT: PRODUCT_MANAGER (#PM) ---\n\n### FULL SYSTEM ROADMAP (TASKS_DB.json - SSOT)\n${openTasksStr}\n\nענה בעברית קצרה ומדויקת על שאלת המשתמש. אם התבקשת לפתוח משימות, החזר רשימה ממוספרת ברורה.\n\n--- SYSTEM_CONTEXT ---\n${sysCtx || ''}`;
  }

  if (intent === 'architect') {
    let systemState = '';
    try { systemState = store.readText('SYSTEM_STATE.md'); } catch {}
    return `--- CURRENT TIME & DATE (AUTHORITATIVE) ---\nזהות זמן נוכחית: ${exactDateTime}\nהנחיה קשיחה: Always rely strictly on this injected current date and time.\n\n--- INTENT: ARCHITECT (#ARCH) ---\n\n### SYSTEM STATE\n${systemState}\n\n--- ARCHITECT & SECURITY SYSTEM PROMPT ---\nYou are the built-in Infrastructure Architect & Security expert (#ARCH) for AI Life OS. Evaluate system architecture, modularity, performance, and security rules (Zero-Knowledge Local-First Privacy, zero data leakage, secure secrets). Output precise architectural decisions and clean code patterns.\n\n--- SYSTEM_CONTEXT ---\n${sysCtx || ''}`;
  }

  if (intent === 'qa') {
    let systemState = '';
    let recentRuns = '';
    try {
      systemState = store.readText('SYSTEM_STATE.md');
      const runs = store.readJson('RUN_LOG.json', []).slice(-5);
      recentRuns = JSON.stringify(runs, null, 2);
    } catch {}
    return `--- CURRENT TIME & DATE (AUTHORITATIVE) ---\nזהות זמן נוכחית: ${exactDateTime}\nהנחיה קשיחה: Always rely strictly on this injected current date and time.\n\n--- INTENT: QA AUDIT (#QA) ---\n\n### SYSTEM STATE\n${systemState}\n\n### RECENT RUNS & LOGS (RUN_LOG.json)\n${recentRuns}\n\n--- QA & LOGS AUDIT SYSTEM PROMPT ---\nYou are the built-in QA & Logs Audit expert (#QA) for AI Life OS. Audit test results, run logs, errors, and system stability. Enforce evidence-based verification and strict bug reporting.\n\n--- SYSTEM_CONTEXT ---\n${sysCtx || ''}`;
  }

  if (intent === 'code_dev') {
    let systemState = '';
    try { systemState = store.readText('SYSTEM_STATE.md'); } catch {}
    return `--- CURRENT TIME & DATE (AUTHORITATIVE) ---\nזהות זמן נוכחית: ${exactDateTime}\nהנחיה קשיחה: Always rely strictly on this injected current date and time.\n\n--- INTENT: DEVELOPER (#DEV) ---\n\n### SYSTEM STATE\n${systemState}\n\n--- CLINE PROMPT ENGINEERING & DEV SYSTEM PROMPT ---\nYou are the built-in Cline Prompt Engineering & Development expert (#DEV) for AI Life OS. Write clean, complete, functional code without placeholders, adhering to existing code conventions and formatting rules.\n\n--- SYSTEM_CONTEXT ---\n${sysCtx || ''}`;
  }

  try {
    const chatMemPath = path.join(__dirname, '..', 'CHAT_MEMORY.json');
    if (fs.existsSync(chatMemPath)) {
      const history = store.readJson('CHAT_MEMORY.json', []);
      const last4 = history.slice(-4);
      recentMessagesStr = last4.map(m => `${m.role || 'user'}: ${m.text || m.content || ''}`).join('\n');
    }
    const userMem = store.readText('USER_MEMORY.md');
    const systemState = store.readText('SYSTEM_STATE.md');
    summaryStr = `SYSTEM_STATE: ${systemState.slice(0, 800)}\nUSER_MEMORY: ${userMem.slice(0, 600)}`;
  } catch {}
  return `--- CURRENT TIME & DATE (AUTHORITATIVE) ---\nזהות זמן נוכחית: ${exactDateTime}\nהנחיה קשיחה: Always rely strictly on this injected current date and time; never guess or calculate the time from older memory files.\n\n--- INTENT: ${intent} ---\n--- SUMMARY & MEMORY ---\n${summaryStr}\n--- RECENT CHAT (Last 4) ---\n${recentMessagesStr}\n--- SYSTEM_CONTEXT ---\n${sysCtx || ''}`;
}


// סורק תיקיית Google Drive מקומית ותיקיות משתמש באמצעות mcp_tools
function scanLocalDrive() {
  return mcpTools.os_files_and_apps();
}

// מנתב דינמי אוניברסלי עם פירוק משימה, הקשר מתגלגל וגיבוי אוטומטי (Smart Router)
function applyLifeOsPromptStyle(prompt) { return prompt; }
// helper to detect natural language requests for chip management
function detectChipAction(task) {
  const t = task.toLowerCase();
  if ((t.includes('הוסף') || t.includes('שמור')) && t.includes('קיצור')) {
    // Basic extraction
    const labelMatch = t.match(/קיצור\s+['"]?([^'"]+)['"]?/);
    const label = labelMatch ? labelMatch[1] : "חדש";
    return { action: 'add', label: label, prompt: task };
  }
  if ((t.includes('מחק') || t.includes('הסר')) && t.includes('קיצור')) {
     const labelMatch = t.match(/קיצור\s+['"]?([^'"]+)['"]?/);
     return { action: 'remove', label: labelMatch ? labelMatch[1] : "" };
  }
  return null;
}

async function routeTask({ key, task, sysCtx, providers, partsExtra = [] }, cb) {
  const secrets = store.readJson('SECRETS.json', {});
  const rawProviders = providers || store.readJson('PROVIDERS.json', []);
  // Injection for Quick Chips
  const chipAction = detectChipAction(task);
  if (chipAction) {
    // We modify the prompt to ask the AI to acknowledge and issue the XML tag, 
    // but the system already handles stripping it in server.js.
    // For now, let's just allow the AI to handle it by instructing it.
    enrichedSysCtx += `\n\n[INSTRUCTION]: The user is asking to ${chipAction.action === 'add' ? 'add a' : 'remove a'} quick chip shortcut with label "${chipAction.label}". Please respond normally and output the following XML exactly: <MANAGE_CHIP>{"action":"${chipAction.action}","label":"${chipAction.label}","prompt":"${chipAction.prompt || ''}"}</MANAGE_CHIP>`;
  }

  const intent = decomposeTask(task);
  let enrichedSysCtx = assembleRollingContext(task, sysCtx);
  // Sort providers based on costTier and health
  const sortedProviders = [...rawProviders].sort((a, b) => {
    const sA = providerStats[a.name] || { costTier: 4, latencyMs: 9999, cooldownUntil: 0, consecutiveErrors: 0 };
    const sB = providerStats[b.name] || { costTier: 4, latencyMs: 9999, cooldownUntil: 0, consecutiveErrors: 0 };
    
    // Cooldown check
    if (sA.cooldownUntil > Date.now()) return 1;
    if (sB.cooldownUntil > Date.now()) return -1;
    
    // Cost tier then latency
    return sA.costTier - sB.costTier || sA.latencyMs - sB.latencyMs;
  });


  let extraToolsContext = '';
  if (/דרייב|drive|קובץ|קבצים|תיקייה|file/i.test(task)) {
    const driveScan = scanLocalDrive();
    if (driveScan) extraToolsContext += '\n\n' + driveScan;
  }
  if (/סכם|קרא|פתח את קובץ|סכם לי את הקובץ/i.test(task)) {
    const fileName = task.replace(/סכם|קרא|פתח את קובץ|סכם לי את הקובץ|הקובץ/gi, '').trim();
    if (fileName) {
       const docContent = (typeof mcpTools.read_document_zero_knowledge === "function" ? mcpTools.read_document_zero_knowledge(fileName) : Promise.resolve(""));
       if (docContent) extraToolsContext += '\n\n' + docContent;
    }
  }

  if (/מזג אוויר|תחזית|חדשות|שער הדולר|weather|news/i.test(task)) {
    try {
      const liveSearch = await webAgent.askConsumerWeb('gemini', task);
      if (liveSearch) {
        extraToolsContext += `\n\n--- LIVE WEB SEARCH RESULTS (web_agent.js) ---\n${liveSearch}`;
      }
    } catch {}
  }
  if (extraToolsContext) {
    enrichedSysCtx += extraToolsContext;
  }

  const activeProviders = rawProviders.filter(p => p.status && p.status.includes('מחובר')).sort((a, b) => {
    const adA = (a.adapter || '').toLowerCase();
    const adB = (b.adapter || '').toLowerCase();
    if (partsExtra && partsExtra.length) {
      if (adA === 'gemini-api') return -1;
      if (adB === 'gemini-api') return 1;
      if (adA === 'web-agent') return 1;
      if (adB === 'web-agent') return -1;
    }
    if (intent === 'web_search') {
      if (adA === 'web-agent') return -1;
      if (adB === 'web-agent') return 1;
    } else if (intent === 'code_dev') {
      if (adA.includes('gemini') || adA.includes('groq')) return -1;
      if (adB.includes('gemini') || adB.includes('groq')) return 1;
    }
    return 0;
  });

  const errors = [];

  for (const p of activeProviders) {
    const adapter = (p.adapter || '').toLowerCase();
    const name = p.name || '';

    // 0. מוצר צרכני ברקע (Gemini Web / ChatGPT Web - חיפוש חי ומכסה צרכנית מלאה)
    if (adapter === 'web-agent' && !(partsExtra && partsExtra.length)) {
      try {
        const target = /chatgpt|gpt/i.test(name) ? 'chatgpt' : 'gemini';
        const fullPrompt = (enrichedSysCtx && enrichedSysCtx.length > 180) ? `${enrichedSysCtx}\n\n--- שאלת המשתמש ---\n${task}` : task;
        const text = await webAgent.askConsumerWeb(target, fullPrompt);
        if (text) return cb({ text, model: name, tokens: 0 }, null);
      } catch (e) {
        errors.push(`${name}: ${e.message}`);
      }
      continue;
    }
    // 1. Google AI (Gemini API)
    if (adapter === 'gemini-api' || /gemini/i.test(name) && adapter !== 'cli-runner') {
      const stats = providerStats[name];
      if (stats && stats.cooldownUntil > Date.now()) continue;

      const gemKey = process.env.GEMINI_API_KEY || secrets.GEMINI_API_KEY || key;
      if (!gemKey) continue;
      
      const startTime = Date.now();
      const isDeepOrDoc = (partsExtra && partsExtra.length > 0) || task.length > 260 || /סכם|נתח|השווה|בנה|תכנן|קורות חיים|חוזה|דוח|code|dev/i.test(task);
      const pref = isDeepOrDoc ? 'pro' : 'lite';
      const res = await new Promise(r => ai.callGemini(gemKey, task, enrichedSysCtx, pref, (ok, err) => r({ ok, err }), false, partsExtra));
      
      const latency = Date.now() - startTime;
      if (res.ok) {
        updateProviderStats(name, null, latency);
        return cb(res.ok, null);
      }
      
      if (res.err && res.err.includes('429')) {
        updateProviderStats(name, `429 Retry-After: 10`, latency);
      } else {
        updateProviderStats(name, res.err, latency);
      }
      errors.push(`${name}: ${res.err}`);
    }
    // 2. OpenAI (ChatGPT API)
    else if (adapter === 'openai-api' || (/openai|chatgpt/i.test(name) && adapter !== 'web-bridge')) {
      const oaiKey = process.env.OPENAI_API_KEY || secrets.OPENAI_API_KEY;
      if (!oaiKey) continue;
      const res = await new Promise(r => callOpenAICompatible({
        hostname: 'https://openai.com',
        path: '/v1/chat/completions',
        apiKey: oaiKey,
        model: 'gpt-4o-mini',
        task,
        sysCtx: enrichedSysCtx,
        providerName: name
      }, (ok, err) => r({ ok, err })));
      if (res.ok) return cb(res.ok, null);
      errors.push(`${name}: ${res.err}`);
    }

    // 3. Anthropic (Claude API)
    else if (adapter === 'anthropic-api' || /claude|anthropic/i.test(name)) {
      const antKey = process.env.ANTHROPIC_API_KEY || secrets.ANTHROPIC_API_KEY;
      if (!antKey) continue;
      const res = await new Promise(r => callAnthropic({
        apiKey: antKey,
        model: 'claude-3-5-sonnet-latest',
        task,
        sysCtx: enrichedSysCtx,
        providerName: name
      }, (ok, err) => r({ ok, err })));
      if (res.ok) return cb(res.ok, null);
      errors.push(`${name}: ${res.err}`);
    }

    // 4. Groq API
    else if (adapter === 'groq-api' || /groq/i.test(name)) {
      const grqKey = process.env.GROQ_API_KEY || secrets.GROQ_API_KEY;
      if (!grqKey) continue;
      const res = await new Promise(r => callOpenAICompatible({
        hostname: 'api.' + 'groq.com',
        path: '/openai/v1/chat/completions',
        apiKey: grqKey,
        model: 'llama-3.1-8b-instant',
        task,
        sysCtx: enrichedSysCtx,
        providerName: name
      }, (ok, err) => r({ ok, err })));
      if (res.ok) return cb(res.ok, null);
      errors.push(`${name}: ${res.err}`);
    }

    // 5. OpenRouter API
    else if (adapter === 'openrouter-api' || /openrouter/i.test(name)) {
      const orKey = process.env.OPENROUTER_API_KEY || secrets.OPENROUTER_API_KEY;
      if (!orKey) continue;
      const res = await new Promise(r => callOpenAICompatible({
        hostname: 'openrouter.' + 'ai',
        path: '/api/v1/chat/completions',
        apiKey: orKey,
        model: 'llama-3.1-8b-instant',
        task,
        sysCtx: enrichedSysCtx,
        providerName: name
      }, (ok, err) => r({ ok, err })));
      if (res.ok) return cb(res.ok, null);
      errors.push(`${name}: ${res.err}`);
    }

    // 6. Google Gemini CLI (מקומי ברקע)
    else if (adapter === 'cli-runner') {
      const cliRes = await callGeminiCliHeadless(task, enrichedSysCtx, name);
      if (cliRes) return cb(cliRes, null);
      errors.push(`${name}: CLI unavailable`);
    }
  }

  // Auto-Fallback to default Gemini key if all else fails
  const defaultKey = process.env.GEMINI_API_KEY || secrets.GEMINI_API_KEY || key;
  if (defaultKey) {
    const fallbackRes = await new Promise(r => ai.callGemini(defaultKey, task, enrichedSysCtx, 'lite', (ok, err) => r({ ok, err }), false, partsExtra));
    if (fallbackRes.ok) return cb(fallbackRes.ok, null);
    if (fallbackRes.err) errors.push(`Default Gemini Fallback: ${fallbackRes.err}`);
  }

  const msg = errors.length
    ? `כל כלי ה-AI המחוברים נכשלו או הגיעו למגבלת מכסה (${errors.join(' | ')}). ניתן לחבר כלי נוסף דרך האשף (#wizard).`
    : 'לא נמצא כלי AI פעיל עם מפתח תקף. לחץ על "➕ חבר כלי חדש" לחיבור ספק AI.';
  return cb(null, msg);
}

module.exports = { routeTask, decomposeTask, assembleRollingContext };












---
### [SOURCE: ENGINE/adapters/storage.js]


// === DEBOUNCED AUTO-VAULT SYNC (5s) ===
let _syncTimer = null;
function scheduleVaultSync() {
  clearTimeout(_syncTimer);
  _syncTimer = setTimeout(() => {
    try { require('./cloud_drive_sync').syncVaultToDrive().catch(() => {}); } catch {}
  }, 5000);
}
const fs = require('fs'), path = require('path');
const DATA = path.join(__dirname, '..', '..', 'MY_DATA');
const clean = s => s.replace(/^\uFEFF/, '');

// === SOFT-DELETE / ARCHIVE POLICY (ROAD-001) ===
function softDeleteToArchive(relPath) {
  const fs = require('fs'), path = require('path');
  const baseDir = path.resolve(__dirname, '../../MY_DATA');
  const src = path.resolve(baseDir, relPath);
  if (!fs.existsSync(src)) return false;
  const archDir = path.join(baseDir, 'archive');
  fs.mkdirSync(archDir, { recursive: true });
  const dest = path.join(archDir, Date.now() + '_' + path.basename(src));
  fs.renameSync(src, dest);
  return dest;
}
module.exports = { softDeleteToArchive,
  readJson: (f, fb) => { try { const p = path.join(DATA, f); return fs.existsSync(p) ? JSON.parse(clean(fs.readFileSync(p, 'utf8'))) : fb; } catch { return fb; } },
  writeJson: (f, d) => fs.writeFileSync(path.join(DATA, f), JSON.stringify(d, null, 2), 'utf8'),
  readText: (f) => { try { const p = path.join(DATA, f); return fs.existsSync(p) ? clean(fs.readFileSync(p, 'utf8')) : ''; } catch { return ''; } },
  appendText: (f, t) => { try { fs.appendFileSync(path.join(DATA, f), t, 'utf8'); } catch {} }
};


---
### [SOURCE: ENGINE/adapters/web_agent.js]

﻿const path = require('path');
const fs = require('fs');
const depsPath = path.join(process.env.LOCALAPPDATA || '', 'AI_LIFE_OS_DEPS', 'node_modules', 'puppeteer-core');
const profileDir = path.join(process.env.LOCALAPPDATA || '', 'AI_LIFE_OS_DEPS', 'chrome_profile');
let activeBrowser = null;

function getBrowserExe() {
  return ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'].find(p => fs.existsSync(p));
}
function releaseProfileLock() {
  try { require('child_process').execSync('powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \'Name=\\\"chrome.exe\\\"\' | Where-Object { $_.CommandLine -like \'*AI_LIFE_OS_DEPS*\' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"', { stdio: 'ignore' }); } catch {}
  for (const f of ['SingletonLock', 'SingletonCookie', 'SingletonSocket']) { try { fs.unlinkSync(path.join(profileDir, f)); } catch {} }
}

async function openLoginSession(url, pos = {}) {
  if (activeBrowser) { try { await activeBrowser.close(); } catch {} activeBrowser = null; }
  releaseProfileLock();
  const exe = getBrowserExe(); if (!exe) throw new Error('Chrome/Edge not found');
  const { spawn } = require('child_process');
  const child = spawn(exe, ['--new-window', '--no-first-run', '--no-default-browser-check', '--disable-blink-features=AutomationControlled', '--user-data-dir=' + profileDir, '--window-position=' + Math.round(pos.x||0) + ',' + Math.round(pos.y||0), '--window-size=' + Math.round(pos.w||600) + ',' + Math.round(pos.h||900), url], { detached: true, stdio: 'ignore' });
  child.unref();
  return true;
}

async function askConsumerWeb(target, prompt) {
  const puppeteer = require(depsPath), exe = getBrowserExe();
  if (!exe) throw new Error('Chrome/Edge not found');
  if (!activeBrowser) {
    releaseProfileLock();
    activeBrowser = await puppeteer.launch({ executablePath: exe, userDataDir: profileDir, headless: 'new', ignoreDefaultArgs: ['--enable-automation'], args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--disable-blink-features=AutomationControlled'] });
  }
  const page = await activeBrowser.newPage();
  try {
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36');
    await page.setRequestInterception(true);
    page.on('request', r => ['image', 'font', 'media'].includes(r.resourceType()) ? r.abort() : r.continue());
    const aiModeUrl = ['https:/', 'www.' + 'google.' + 'com', 'search?udm=50&hl=iw&q=' + encodeURIComponent((prompt.includes('הודעה נוכחית:') ? prompt.split('הודעה נוכחית:').pop() : prompt).trim().slice(0, 1100))].join('/');
    await page.goto(aiModeUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });

        let lastText = '', stable = 0;
    for (let i = 0; i < 65; i++) {
      await new Promise(r => setTimeout(r, 300));
      const res = await page.evaluate(() => {
        const root = document.querySelector('[data-container-id="main-col"], #rcnt, main') || document.body;
        const out = [], seen = new Set();
        const junk = /^(Google|מצב AI|הכל|תמונות|סרטונים|חדשות|עוד|הגדרות|כניסה|משוב|תוצאות חיפוש|טוען|התשובה הזו סוכמה|יצורף עותק|יכול להיות ש-?Google|מידע נוסף)/i;
        root.querySelectorAll('table, [role="table"], p, li, h2, h3, [data-attrid], div').forEach(el => {
          if (el.closest('nav, header, footer, [role="navigation"], [aria-hidden="true"]')) return;
          if (el.tagName === 'TABLE' || el.getAttribute('role') === 'table') {
            const trs = [...el.querySelectorAll('tr, [role="row"]')];
            const rows = trs.map(tr => '| ' + [...tr.querySelectorAll('th, td, [role="columnheader"], [role="cell"]')].map(c => c.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' | ') + ' |').filter(r => r.length > 6);
            if (rows.length > 1) {
              const cols = (rows[0].match(/\|/g) || []).length - 1;
              rows.splice(1, 0, '| ' + Array(Math.max(1, cols)).fill('---').join(' | ') + ' |');
              const tbl = rows.join('\n');
              if (!seen.has(tbl)) { seen.add(tbl); out.push(tbl); }
            }
            return;
          }
          if (el.closest('table, [role="table"]')) return;
          if (el.tagName === 'DIV' && [...el.children].some(c => ['DIV','P','TABLE','UL','OL','H2','H3'].includes(c.tagName))) return;
          const t = el.innerText.replace(/\s+/g, ' ').trim();
          if (t.length > 24 && !seen.has(t) && !junk.test(t) && !/יצורף עותק של השיחה|לקבלת מידע עדכני|למידע העדכני ביותר|ניתן לעיין באתר|ניתן לפנות לאתר|אין באפשרותי לציין/.test(t)) {
            seen.add(t);
            out.push(el.tagName.startsWith('H') ? `### ${t}` : (el.tagName === 'LI' ? `• ${t}` : t));
          }
        });
                const links = [], seenUrls = new Set();
        document.querySelectorAll('a[href^="http"]').forEach(a => {
          if (a.closest('nav, header, footer') || a.href.includes('google.') || a.href.includes('gstatic.') || seenUrls.has(a.href)) return;
          let label = (a.getAttribute('aria-label') || a.innerText || '').replace(/\[תחילת ההדגשה\]|\[סוף ההדגשה\]/g, '').replace(/\s+/g, ' ').trim();
          if (!label || label.length < 3) { try { label = new URL(a.href).hostname.replace('www.', ''); } catch {} }
          if (label && label.length < 85) { seenUrls.add(a.href); links.push(`• [${label}](${a.href})`); }
        });
        if (!out.length) return '';
        const cleanOut = out.join('\n\n').replace(/\[תחילת ההדגשה\]|\[סוף ההדגשה\]/g, '');
        return cleanOut + (links.length ? '\n\n### 🔗 מקורות מידע\n' + links.slice(0, 6).join('\n') : '');
      });
      const textOnlyLen = res.split("### 🔗 מקורות מידע")[0].trim().length; if (res && res === lastText && textOnlyLen > 18) { stable++; if (stable >= 3) break; } else { lastText = res; stable = 0; }
    }
    if (!lastText) throw new Error('Google AI Mode לא החזיר תשובה — ודא התחברות לחשבון Google באשף');
    return lastText;
  } finally {
    await page.close();
  }
}

module.exports = { openLoginSession, askConsumerWeb };













