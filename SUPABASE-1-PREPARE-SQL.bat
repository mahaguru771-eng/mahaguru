@echo off
cd /d "%~dp0"
title Supabase step 1: prepare the SQL
echo This puts the owner's email into the database SQL and copies the SQL for you.
echo.
set /p EMAIL=Type the owner's email address and press Enter: 
echo %EMAIL% | find "@" >nul
if errorlevel 1 (
  echo That does not look like an email address. Run this file again.
  pause
  exit /b 1
)
powershell -NoProfile -Command "(Get-Content 'supabase\schema.sql') -replace 'OWNER_EMAIL_HERE','%EMAIL%' | Set-Content 'supabase\schema_ready.sql'; Get-Content 'supabase\schema_ready.sql' | Set-Clipboard"
echo.
echo Done. The SQL is copied. Now go to Supabase:
echo   SQL Editor ^> New query ^> press Ctrl+V ^> click Run
echo You should see "Success".
echo.
pause
