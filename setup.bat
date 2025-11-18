@echo off
echo ========================================
echo Face Analysis Pro - Setup Script
echo ========================================
echo.

echo [1/3] Installing Node.js dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install Node.js dependencies
    pause
    exit /b 1
)
echo.

echo [2/3] Installing Python dependencies...
cd backend
pip install -r requirements.txt
if errorlevel 1 (
    echo ERROR: Failed to install Python dependencies
    echo Make sure Python is installed and added to PATH
    cd ..
    pause
    exit /b 1
)
cd ..
echo.

echo [3/3] Setup complete!
echo.
echo ========================================
echo To start the application, run: npm start
echo Or use the start.bat script
echo ========================================
echo.
pause
