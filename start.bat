@echo off
rem Starts everything for this project: the spec-forge agent (watcher) and specdesk (server + client).
rem spec-forge and specdesk are separate repositories. Point these at your clones if they live elsewhere:
rem   SPEC_FORGE_DIR   (default ..\spec-forge, next to this folder)
rem   SPECDESK_DIR     (default ..\specdesk-public, next to this folder)
cd /d "%~dp0"
if "%SPEC_FORGE_DIR%"=="" set SPEC_FORGE_DIR=%~dp0..\spec-forge
if "%SPECDESK_DIR%"=="" set SPECDESK_DIR=%~dp0..\specdesk-public
set PROJECT=%CD%

echo Starting the spec-forge agent for %PROJECT% ...
start "spec-forge agent" /min /d "%SPEC_FORGE_DIR%" uv run python -m spec_forge.watch_cli --project "%PROJECT%"

powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort 8731 -State Listen -ErrorAction SilentlyContinue) { exit 0 } else { exit 1 }"
if errorlevel 1 (
  echo Starting the specdesk server (chats are kept in specdesk-data\) ...
  start "specdesk server" /min /d "%SPECDESK_DIR%" uv run python -m specdesk --project "%PROJECT%" --db "%PROJECT%\specdesk-data\specdesk.db"
  timeout /t 4 /nobreak >nul
)
if not exist "%SPECDESK_DIR%\desktop\bin\Release\net9.0\SpecdeskDesk.dll" (
  echo Building the specdesk client, one moment...
  dotnet build "%SPECDESK_DIR%\desktop" -c Release
)
start "" dotnet "%SPECDESK_DIR%\desktop\bin\Release\net9.0\SpecdeskDesk.dll"

