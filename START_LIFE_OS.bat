@echo off
chcp 65001 >nul
title AI_LIFE_OS_KIT - External Launcher & Watchdog
cd /d "G:\האחסון שלי\AI_LIFE_OS_KIT"

echo ========================================================
echo   AI_LIFE_OS_KIT - אתחול והגנת מערכת עצמאית
echo ========================================================

echo [1/4] מנקה תהליכים ישנים ופורט 3456...
taskkill /F /IM node.exe >nul 2>&1
powershell -NoProfile -Command "Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*autopilot.ps1*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"

echo [2/4] בודק תקינות קבצי ליבה (Auto-Heal)...
node --check "ENGINE\server.js" >nul 2>&1
if errorlevel 1 (
    echo [!] נמצאה תקלה ב-server.js - משחזר גרסה תקינה מ-Git...
    git checkout -- ENGINE/server.js
)
node --check "ENGINE\dashboard.js" >nul 2>&1
if errorlevel 1 (
    echo [!] נמצאה תקלה ב-dashboard.js - משחזר גרסה תקינה מ-Git...
    git checkout -- ENGINE/dashboard.js
)

echo [3/4] מפעיל את שרת הדשבורד (פורט 3456)...
start "AI_LIFE_OS_SERVER (3456)" cmd /k "cd /d G:\האחסון שלי\AI_LIFE_OS_KIT && node ENGINE\server.js"

timeout /t 2 /nobreak >nul

echo [4/4] מפעיל את הטייס האוטומטי (Auto-Pilot)...
start "AI_LIFE_OS_AUTOPILOT" powershell -NoExit -ExecutionPolicy Bypass -Command "cd 'G:\האחסון שלי\AI_LIFE_OS_KIT'; .\ENGINE\autopilot.ps1"

start "" "http://localhost:3456"
echo.
echo [V] המערכת הופעלה בהצלחה! ניתן לסגור חלון זה.
timeout /t 3 >nul