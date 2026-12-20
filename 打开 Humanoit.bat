@echo off
setlocal
cd /d "%~dp0"
set "URL=http://localhost:5848/editor"

curl.exe -fsS --max-time 2 "%URL%" 2>NUL | findstr /I "Humanoit Editor" >NUL
if not errorlevel 1 (
  start "" "%URL%"
  exit /b 0
)

where node >NUL 2>NUL
if errorlevel 1 (
  echo Node.js 22.12 or newer is required. Install Node.js, then double-click this file again.
  pause
  exit /b 1
)

node -e "const [major,minor]=process.versions.node.split('.').map(Number);process.exit(major<22||(major===22&&minor<12)?1:0)"
if errorlevel 1 (
  echo This project needs Node.js 22.12 or newer.
  pause
  exit /b 1
)

if not exist "node_modules\vite\bin\vite.js" (
  echo Installing project dependencies. This only happens the first time.
  call npm ci
  if errorlevel 1 (
    echo Dependency installation failed.
    pause
    exit /b 1
  )
)

echo Starting Humanoit. Keep the server window open.
start "Humanoit local server" cmd /k "cd /d ""%CD%"" && npm run dev"

for /L %%i in (1,1,120) do (
  curl.exe -fsS --max-time 2 "%URL%" 2>NUL | findstr /I "Humanoit Editor" >NUL
  if not errorlevel 1 (
    start "" "%URL%"
    exit /b 0
  )
  timeout /t 1 /nobreak >NUL
)

echo Humanoit did not respond at %URL%.
echo Check the Humanoit local server window for errors.
pause
exit /b 1
