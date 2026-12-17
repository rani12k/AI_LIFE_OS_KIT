@echo off
set "PORT=3456"
netstat -ano | findstr /R /C:":%PORT% " >nul
if %errorlevel% neq 0 (
    powershell -WindowStyle Hidden -Command "Start-Process node -ArgumentList 'ENGINE\server.js' -WindowStyle Hidden"
    timeout /t 1 >nul
)
start http://localhost:%PORT%


