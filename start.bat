@echo off
REM ===== COMPLAINT MANAGEMENT SYSTEM - QUICK START (WINDOWS) =====

echo.
echo ============================================================
echo    Complaint Management System - Quick Start Setup
echo ============================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install it first.
    echo 📥 Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo    Version: %NODE_VERSION%
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ npm is not installed.
    pause
    exit /b 1
)

echo ✅ npm found
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo    Version: %NPM_VERSION%
echo.

REM Check for MongoDB
where mongod >nul 2>nul
if %errorlevel% equ 0 (
    echo ✅ MongoDB found locally
) else (
    echo ⚠️  MongoDB not found locally. Using MongoDB Atlas instead.
    echo 📝 Make sure to configure MONGODB_URI in .env
)
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed
echo.

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    if exist .env.example (
        copy .env.example .env >nul
        echo ✅ .env file created (update with your MongoDB URI)
    ) else (
        echo ⚠️  .env.example not found. Please create .env manually.
    )
) else (
    echo ✅ .env file already exists
)
echo.

REM Start the server
echo 🚀 Starting server...
echo.
echo ============================================================
echo    Server Configuration:
echo    - API Endpoint: http://localhost:5000/api
echo    - Health Check: http://localhost:5000/api/health
echo    - Frontend: Open complaint-management-enhanced.html
echo.
echo    Demo Credentials:
echo    - Student: student@example.com / student123
echo    - Admin: admin / admin123
echo ============================================================
echo.

call npm run dev

pause
