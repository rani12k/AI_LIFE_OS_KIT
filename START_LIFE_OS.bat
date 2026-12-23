@echo off
cd /d "%~dp0"
netstat -ano | findstr :3456 | findstr LISTENING >nul
if %errorlevel% neq 0 (
  wscript.exe "%~dp0ENGINE\launcher.vbs"
  timeout /t 2 /nobreak >nul
)
start "" "http://localhost:3456"