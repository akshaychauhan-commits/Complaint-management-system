@echo off
REM ===== COMPLAINT MANAGEMENT SYSTEM - PRODUCTION DEPLOYMENT (WINDOWS) =====

echo.
echo ============================================================
echo    Complaint Management System - Production Deployment
echo ============================================================
echo.

REM Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed.
    echo 📥 Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo    Version: %NODE_VERSION%
echo.

REM Check npm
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

REM Check .env file
if not exist .env (
    echo ⚠️  .env file not found
    echo Creating .env from .env.example...
    if exist .env.example (
        copy .env.example .env >nul
        echo ✅ .env file created
        echo.
        echo ⚠️  IMPORTANT: Edit .env with your production values:
        echo    - MONGODB_URI (MongoDB Atlas connection string)
        echo    - JWT_SECRET (strong random string)
        echo    - CORS_ORIGIN (your production domain)
        echo    - PORT (if needed)
        echo.
        pause
    ) else (
        echo ❌ .env.example not found
        pause
        exit /b 1
    )
) else (
    echo ✅ .env file found
)
echo.

REM Install dependencies
echo 📦 Installing production dependencies...
call npm install --production

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed
echo.

REM Create directories
if not exist uploads (
    mkdir uploads
    echo ✅ Created uploads directory
)

if not exist logs (
    mkdir logs
    echo ✅ Created logs directory
)

echo.
echo ============================================================
echo                  DEPLOYMENT SUMMARY
echo ============================================================
echo.
echo  System: Complaint Management System v2.0
echo  Status: Ready for Production
echo  Environment: production
echo  Node Version: %NODE_VERSION%
echo  Database: MongoDB Atlas
echo  Authentication: JWT
echo.
echo  NEXT STEPS:
echo  1. Verify .env configuration
echo  2. Test locally: npm start
echo  3. Setup MongoDB Atlas account
echo  4. Configure .env with MongoDB URI
echo  5. Choose deployment platform:
echo     - Heroku (heroku login && heroku create app-name)
echo     - Railway (connect GitHub repo)
echo     - AWS EC2 (setup instance)
echo     - DigitalOcean (setup droplet)
echo     - Your own server (PM2 recommended)
echo.
echo  TO START IN PRODUCTION:
echo  npm start
echo.
echo  USING PM2 (RECOMMENDED FOR STABILITY):
echo  1. npm install -g pm2
echo  2. pm2 start server.js --name complaint-system
echo  3. pm2 save
echo  4. pm2 startup
echo.
echo ============================================================
echo.
echo 🚀 System ready for production deployment!
echo.
echo 📖 See DEPLOYMENT_GUIDE.md for detailed instructions
echo.
pause
