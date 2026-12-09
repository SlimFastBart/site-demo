@echo off
rem Starts everything for this project: the spec-forge agent (watcher) and specdesk (server + client).
rem spec-desk\ is the specdesk app installed in this repository (copy it into any project to use it there).
rem spec-forge\ is the agent installed in this repository too. Set SPEC_FORGE_DIR to use another copy.
cd /d "%~dp0"
if "%SPEC_FORGE_DIR%"=="" set SPEC_FORGE_DIR=%~dp0spec-forge
set PROJECT=%CD%
echo Starting the spec-forge agent for %PROJECT% ...
start "spec-forge agent" /min /d "%SPEC_FORGE_DIR%" uv run python -m spec_forge.watch_cli --project "%PROJECT%"
call spec-desk\start-specdesk.bat
