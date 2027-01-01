@echo off
echo ===================================================
echo Starting SAHAAYAI Full-Stack Hackathon Prototype
echo ===================================================
echo.
echo Starting FastAPI Backend on http://127.0.0.1:8000 ...
start "SahaayAI Backend" cmd /k "python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000"

echo Starting Vite Frontend on http://127.0.0.1:5173 ...
start "SahaayAI Frontend" cmd /k "cd frontend && npm run dev -- --host 127.0.0.1 --port 5173"

echo.
echo Both servers started!
echo Frontend: http://127.0.0.1:5173/
echo Backend:  http://127.0.0.1:8000/docs
echo.
pause
