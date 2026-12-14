@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Please install Node.js LTS from https://nodejs.org first. & pause & exit /b)
if not exist node_modules\@electric-sql\pglite\package.json call npm install
set OPEN_BROWSER=1
echo Starting CueCraft. Keep this window open.
node server.js
pause
