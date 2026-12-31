

## פרוטוקול הנדסה, בדיקות ובטיחות מערכת (Governance & QA Policy - 2026-12-24)
1. **איסור סגירה ללא אישור משתמש:** לעולם אין להעביר משימה או באג לסטטוס `הושלם` (`DONE`) ללא בדיקה ואישור מפורש של רני.
2. **מסלול פיתוח 7 תחנות:** `PM -> ARCH -> DEV -> QA -> SEC/PT -> OPS -> DONE`.
3. **חלוקת בדיקות אוטומטיות וידניות:**
   - **סיום DEV:** חובה להוסיף ולהריץ בדיקת פיצ'ר אוטומטית + רגרסיה מהירה דרך `ENGINE/test_runner.js` (`/api/tests/run`).
   - **שלב QA:** בדיקה ידנית של רני לוודא בהירות בעברית, נגישות וחוויית משתמש.
   - **שלב SEC/PT:** אימות סינון סודות (`SECRETS.json Redaction`), חסימת `Path Traversal` ורגרסיה מלאה (`7/7 PASS`).
   - **שלב OPS:** וידוא סנכרון לבראנץ' הפעיל `stable-v2-org`, תקינות שרת Safe Mode (`ENGINE/safe_mode_server.js`), וגיבוי מאומת (`ENGINE/backup_manager.js`).
4. **ניהול באגים:** כל תקלה או ממצא ב-QA או SEC/PT נפתח מיד כבאג (`BUG-XXX`) המקושר למשימת-האב וחוסם את סגירתה עד לתיקון מלא.

6. **ניהול תשתיתי מרכזי של הבדלי סביבות ועקרונות עיצוב (`ENGINE/env_theme_config.js`):**
   - **מעטפת סביבה בלבד** (מסגרת חיצונית, תגית `CLOUD`/`LOCAL`, וכפתור המעבר `Alt+S`) מנוהלת מרכזית: **`CLOUD` = כחול (`#38bdf8`)**, **`LOCAL` = כתום (`#f59e0b`)**, וכפתור המעבר בצבע **סביבת היעד**.
   - **כפתורי פעולה ראשיים (Action CTAs)** כגון `Apply Patch / Run Diagnostic` מוחרגים ממעטפת הסביבה ונשארים תמיד ב**ירוק פעולה (`#10b981`)**.

- [2026-12-30] הושלם אפיון ופיתוח תשתית ה-MCP Market (`server.js` + `ENGINE/adapters/mcp_market.js`) עבור כלכלת ה-Agent-to-Agent.
- [2026-12-30] הושלם אפיון ובדיקות יחידה לפרוטוקול ה-JSON-RPC 2.0 של ה-MCP Market (גילוי סוכנים, שכירה ותיעוד ב-Ledger) תחת ENGINE/adapters/mcp_market.test.js
- [2026-12-31] מימשנו את התשתית הראשונית של מתאם ה-MCP בשוק הסוכנים (TASK-MCP-AGENT-TO-AGENT-MARKET) תחת ENGINE/adapters/mcp_agent_market_adapter.js.
- [2026-12-31] שוק הסוכנים ב-MCP (TASK-MCP-AGENT-TO-AGENT-MARKET) עודכן עם מתאם תשתית ראשוני ל-Discovery Protocol וממשק מול האחסון המקומי.
- [2026-12-31] הוטמע בהצלחה מתאם ה-MCP Server (`ENGINE/adapters/mcp_server_adapter.js`) עבור שוק הסוכנים (TASK-MCP-AGENT-TO-AGENT-MARKET) הכולל יכולות גילוי (discoverAgents), שכירות (rentAgent) ומעקב חיובים (USAGE_LEDGER).
- [2026-12-31] הושלם תכנון וקוד תשתית עבור [SYS-191] - הפרדת רכיבי CORE מרכיבי APPS עם מנגנון בדיקת תלויות ומניעת זליגה ארכיטקטונית.
- [2026-12-31] Completed implementation and assertions for TASK-ENDUSER-GOOGLE-OAUTH-ONBOARDING module.
- [2026-12-31] מנוע ה-Google OAuth ו-Onboarding (`ENGINE/auth/google_oauth_onboarding.js`) הוקם בהצלחה ומטפל ביצירת כתובת אימות, החלפת קוד והקצאת תיקיית Drive פרטית.
- [2026-12-31] מומש מנוע התשתית הראשוני ל-1-Click Agent Migrator תחת ENGINE/1click_agent_migrator.js עם תמיכה בהמרת GPTs, Claude, n8n ו-Make.