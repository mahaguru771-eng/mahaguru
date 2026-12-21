@echo off
cd /d "%~dp0"
title Supabase step 2: connect the website
echo In Supabase open Project Settings ^> API and copy two values.
echo Never use the service_role key.
echo.
set /p SURL=Paste the Project URL and press Enter: 
set /p SKEY=Paste the anon public key and press Enter: 
echo %SURL% | find "https://" >nul
if errorlevel 1 (
  echo The Project URL must start with https://  Run this file again.
  pause
  exit /b 1
)
>.env.local echo # Written by SUPABASE-2-CONNECT.bat
>>.env.local echo NEXT_PUBLIC_SUPABASE_URL=%SURL%
>>.env.local echo NEXT_PUBLIC_SUPABASE_ANON_KEY=%SKEY%
>>.env.local echo NEXT_PUBLIC_FORMSPREE_ID=
>>.env.local echo NEXT_PUBLIC_SITE_URL=
>>.env.local echo NEXT_PUBLIC_ADMIN_PASSWORD=mahaguru123
echo.
echo Saved. If the website is running, close its window, then double-click START.bat again.
echo The admin page now asks for the owner's EMAIL and password.
echo.
pause
