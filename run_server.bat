@echo off
REM Change directory to the script's location (project root)
cd /d "%~dp0"

echo Starting PersonaIQ Server...
echo --------------------------------
echo Command: python -m backend.main
echo --------------------------------

python -m backend.main

if errorlevel 1 (
    echo.
    echo Server failed to start!
    echo Please ensure Python is installed and requirements are installed.
    pause
)
