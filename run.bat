@echo off
REM MPGA Web Application - Local Development Server
echo ========================================
echo   MPGA - Make Pluto Great Again
echo   Starting Development Server...
echo ========================================
echo.

REM Check if virtual environment exists
if not exist "venv\" (
    echo Creating virtual environment...
    python -m venv venv
    echo.
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat
echo.

REM Install dependencies
echo Installing dependencies...
pip install -r requirements.txt
echo.

REM Run the application
echo Starting Flask application...
echo.
echo ========================================
echo   Server running at http://localhost:8080
echo   Press Ctrl+C to stop
echo ========================================
echo.
python app.py
