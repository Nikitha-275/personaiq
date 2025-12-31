@echo off
echo Starting PersonaIQ Development Servers...
echo.
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173
echo.

SET PATH=%PATH%;C:\Program Files\nodejs

start "PersonaIQ Backend" cmd /k "cd /d %~dp0 && python -m uvicorn backend.main:app --reload --port 8000"

timeout /t 3 /nobreak > nul

start "PersonaIQ Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Both servers are starting...
echo Press any key to stop all servers.
pause > nul

taskkill /FI "WINDOWTITLE eq PersonaIQ Backend*" /F
taskkill /FI "WINDOWTITLE eq PersonaIQ Frontend*" /F
