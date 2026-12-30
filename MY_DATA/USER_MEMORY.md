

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

- [2026-12-30] created MCPMarketAdapter for JSON-RPC 2.0 discovery, agent rental, and ledger tracking under TASK-MCP-AGENT-TO-AGENT-MARKET