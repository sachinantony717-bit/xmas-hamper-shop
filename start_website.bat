@echo off
title Xmas Hamper Website Launcher
color 0a

echo ===================================================
echo       Xmas Gift Hamper Website - Launcher
echo ===================================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    color 0c
    echo [ERROR] Node.js is not installed or not found!
    echo.
    echo You need Node.js to run this website.
    echo 1. Go to https://nodejs.org/
    echo 2. Download and install the "LTS" version.
    echo 3. Run this file again.
    echo.
    pause
    exit /b
)

echo [OK] Node.js is installed.
echo.

:: Install dependencies if node_modules is missing
if not exist "node_modules" (
    echo [INFO] Installing dependencies... This may take a few minutes.
    call npm install
    if %errorlevel% neq 0 (
        color 0c
        echo [ERROR] Failed to install dependencies.
        pause
        exit /b
    )
    echo [OK] Dependencies installed.
) else (
    echo [INFO] Dependencies already installed.
)

echo.
echo [INFO] Starting the Local Development Server...
echo.
echo ---------------------------------------------------
echo  Once started, open your browser to:
echo  http://localhost:3000
echo ---------------------------------------------------
echo.

call npm run dev
pause
