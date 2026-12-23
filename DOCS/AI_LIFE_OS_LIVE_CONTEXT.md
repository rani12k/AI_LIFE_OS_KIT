# AI Life OS & PROD-001 — LIVE_SYSTEM_CONTEXT & Master Knowledge
Generated: 2026-12-23T19:08:51.354Z

## 1. LIVE_SYSTEM_CONTEXT (System Topology)
- ENGINE: 00_MASTER_OS.md, BACKUP, BRAND_CONFIG.json, COST_MANAGER_SPEC.md, DASHBOARD.html, DASHBOARD_LEGACY.html, DEV_AUDIT_LOG.json, DEV_LESSONS.json, README_USER_GUIDE.md, RUN_DOCTOR.bat, SYSTEM_RULES.md, TOOLS_AND_COSTS.csv, _TMP, adapters, ai_drive_ui.js, autopilot.log, autopilot.ps1, dashboard.js, deterministic_runner.js, dev_agent.js, dev_memory.js, doctor.ps1, google_ai_mode.js, icon-192.png, icon-512.png, icon.svg, key_vault_ui.js, last_output.txt, launcher.vbs, live_proxy.js, manifest.json, modules, omni_nav_ui.js, patch_runner_ui.js, rag.js, server.js, setup_wizard_ui.js, sw.js, verify_all.js, watchdog.vbs
- ADAPTERS: ai.js, backup.js, cloud_drive_sync.js, enterprise.js, github.js, github_api_sync.js, key_vault.js, mcp_auth.js, mcp_tools.js, notebooklm_bridge.js, router.js, router.js.bak, storage.js, web_agent.js
- DOCS: APP_BLUEPRINT_TEMPLATE.md, AUTH_AND_VAULT_ARCHITECTURE.md, CLOUD_DEPLOY.md, CONVERSATION_DECISIONS_LOG.md, NOTEBOOKLM_MASTER_KNOWLEDGE.md, NOTEBOOKLM_MASTER_KNOWLEDGE.txt, README_DOCS.md, ROADMAP.md

## 2. Active System Tasks
- [General] אריזת התשתית (MCP + OAuth 2.1 + BYOC Drive + PWA) כמודול מוצרי נפרד (Boilerplate) הניתן לתחזוקה, רישוי ומכירה
- [General] שלב 4: אריזת Docker Container חסר-מצב + תבנית פריסה בלחיצה עם HTTPS ו-MCP Discovery
- [General] שלב 3: סנכרון מוצפן מול Google Drive האישי + התמדת טוקני MCP/OAuth ללא תלות ב-RAM (Stateless)
- [General] שלב 2: השלמת PWA מלא (Service Worker + התאמת נייד iOS/Android)
- [General] שלב 1: הפרדת Clean Hub Mode (4 מרחבים נקיים) מ-Dev Mode + מדיניות אל-מחיקה
- [General] שלב 0: הקמת שרת MCP תקני + OAuth 2.1 Discovery ו-Bearer Vault
- [General] ייצוב טבלת המשימות: הגנת אל-מחיקה, עמודת תעדוף, ניהול תלויות ותור טייס אוטומטי
- [General] שדרוג מנוע תחקור AI מלא ו-PowerShell חכם עם זיכרון ב-Patch Runner
- [General] [Home Assistant - ממשק] הוספת כרטיס שליטה מהירה לבית החכם בדאשבורד וחיבור פקודות עברית בצ׳אט
- [General] [Home Assistant - תשתית] בניית מתאם home_assistant.js + ניהול HA_URL/HA_TOKEN ב-SECRETS.json ונקודות קצה /api/ha/*
- [General] אינטגרציה מלאה ומאובטחת עם Home Assistant המקומי (שליטה, חיישנים ואוטומציות)
- [General] [Enterprise Dashboard] הוספת פאנל בריאות ומדדי משילות (Governance & SLA KPIs) בראש הדאשבורד
- [General] [Data Passport] הטמעת מנגנון חתימה דיגיטלית SHA-256 ושובל ביקורת (Audit Trail) בקובצי ליבה ב-server.js
- [General] קיצור ומיטוב תבנית ההנחיה של #PM ב-router.js למניעת קטיעת שאילתות ב-Gemini Web
- [General] הטמעת חוקת חיווי מיידי לכל פקד במערכת (Global Control Feedback + חיווי ב-🔄 רענן לוח)
- [General] ניקוי והסתרת תגי מערכת גולמיים (<UPDATE>, <MEM>, JSON) מתצוגת בועות הצ׳אט
- [General] הטמעת סוכן Code Reviewer עצמאי (#QA / #ARCH) בלולאת /api/dev-task לפני אישור משימה
- [General] אכיפת מספור רציף (MAX+1) וסיווג אוטומטי (type: admin, domain: מערכת) לכל משימת SYS-* בשרת
- [מערכת] כפתור הפיכת סעיפים מתוך סיכום/מסמך למשימות בלוח הניהול בלחיצה אחת
- [מערכת] התראת מעבר חכמה (Smart Actuality Switch) במצב אופליין לשאלות זמן אמת

---
## SOURCE: GEMINI.md

# AI Life OS Kit - Project Instructions

- On startup, always read the following core files:
  - `ENGINE/00_MASTER_OS.md`
  - `ENGINE/COST_MANAGER_SPEC.md`
  - `MY_DATA/USER_PROFILE.json`
- Always respond in English inside the terminal.


---
## SOURCE: MY_DATA/PRODUCT_BIBLE.md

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
## SOURCE: MY_DATA/SYSTEM_STATE.md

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
## SOURCE: MY_DATA/ADMIN_ROADMAP.md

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
## SOURCE: ENGINE/BRAND_CONFIG.json

{
  "appName": "AI Life OS",
  "logoText": "AI OS",
  "primaryColor": "#3b82f6",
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
  }
}

---
## SOURCE: DOCS/APP_BLUEPRINT_TEMPLATE.md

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
## SOURCE: DOCS/AUTH_AND_VAULT_ARCHITECTURE.md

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
## SOURCE: DOCS/CLOUD_DEPLOY.md

# BYOC Cloud Deployment Guide (1-Click Stateless Container)

1. Push this repository to your private GitHub account.
2. Connect the repo to **Render**, **Railway**, or **Google Cloud Run** (Docker runtime).
3. Set Environment Variables: PUBLIC_URL (your HTTPS domain), MCP_ACCESS_TOKEN, and GEMINI_API_KEY.
4. Open your HTTPS URL on mobile (iOS/Android) and tap **Add to Home Screen** for full PWA mode.
5. Connect external AI agents (Claude, ChatGPT, Cline) to https://<your-domain>/mcp via OAuth 2.1.

---
## SOURCE: DOCS/CONVERSATION_DECISIONS_LOG.md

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
## SOURCE: DOCS/README_DOCS.md

# מאגר ידע מקומי (DOCS) כאן קבצים והמערכת תשלוף מהם מידע אוטומטית.

---
## SOURCE: DOCS/ROADMAP.md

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
