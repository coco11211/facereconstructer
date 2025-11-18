@echo off
echo ========================================
echo Face Analysis Pro - Build Script
echo ========================================
echo.

echo Building Windows installer...
echo This may take several minutes...
echo.

call npm run build:win

if errorlevel 1 (
    echo.
    echo ERROR: Build failed!
    pause
    exit /b 1
)

echo.
echo ========================================
echo Build complete!
echo Installer location: dist\Face Analysis Pro Setup 1.0.0.exe
echo ========================================
echo.
pause
