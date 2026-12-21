@echo off
cd /d "%~dp0"
title Maha Guru website
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed.
  echo Install it from https://nodejs.org ^(the LTS version^), then double-click START.bat again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo First run: installing. This takes a few minutes, please wait...
  call npm install
  if errorlevel 1 (
    echo.
    echo The install failed. Check your internet connection and run START.bat again.
    pause
    exit /b 1
  )
)
echo.
echo Starting the website. Your browser will open in a few seconds.
echo   Website: http://localhost:4000
echo   Admin:   http://localhost:4000/admin
echo Leave this window open while you work. Close it, or press Ctrl+C, to stop.
echo.
start "" cmd /c "ping -n 13 127.0.0.1 >nul & start http://localhost:4000/admin"
call npm run dev
pause
