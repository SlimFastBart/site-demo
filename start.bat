@echo off
rem Starts everything for this project: the spec-forge agent (watcher) and specdesk (server + client).
cd /d "%~dp0"
if "%SPEC_FORGE_DIR%"=="" set SPEC_FORGE_DIR=C:\Users\barto\spec-forge-demo\spec-forge
echo Starting the spec-forge agent for %CD% ...
start "spec-forge agent" /min cmd /c "cd /d %SPEC_FORGE_DIR% && uv run python -m spec_forge.watch_cli --project %CD%"
call spec-desk\start-specdesk.bat
