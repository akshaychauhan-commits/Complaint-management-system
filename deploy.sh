#!/bin/bash

# ===== COMPLAINT MANAGEMENT SYSTEM - PRODUCTION DEPLOYMENT SCRIPT =====
# This script prepares and deploys to production

echo "╔═══════════════════════════════════════════════════════════════╗"
echo "║  Complaint Management System - Production Deployment         ║"
echo "╚═══════════════════════════════════════════════════════════════╝"
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo "🔍 Checking prerequisites..."
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Node.js found: $(node --version)${NC}"

# Check npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✅ npm found: $(npm --version)${NC}"

# Check Git
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Git found: $(git --version | cut -d' ' -f3)${NC}"

echo ""
echo "📦 Checking configuration..."
echo ""

# Check .env file
if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️  .env file not found${NC}"
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Please edit .env with your production values${NC}"
    echo ""
    exit 1
fi
echo -e "${GREEN}✅ .env file found${NC}"

# Check .gitignore
if ! grep -q "\.env" .gitignore 2>/dev/null; then
    echo ".env" >> .gitignore
    echo -e "${YELLOW}⚠️  Added .env to .gitignore${NC}"
fi
echo -e "${GREEN}✅ .gitignore configured${NC}"

echo ""
echo "📥 Installing dependencies..."
echo ""

npm install --production

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Dependencies installed${NC}"
echo ""

# Create uploads directory
mkdir -p uploads logs
chmod 755 uploads logs

echo -e "${GREEN}✅ Directories created${NC}"
echo ""

# Run tests
echo "🧪 Running tests..."
echo ""

# Simple test: Check if server starts
timeout 5 NODE_ENV=production npm start &
TEMP_PID=$!
sleep 2

if ps -p $TEMP_PID > /dev/null; then
    echo -e "${GREEN}✅ Server starts successfully${NC}"
    kill $TEMP_PID 2>/dev/null
else
    echo -e "${RED}❌ Server failed to start${NC}"
    exit 1
fi

echo ""
echo "✅ Pre-deployment checks passed!"
echo ""

# Display deployment info
echo "╔═══════════════════════════════════════════════════════════════╗"
echo "║                  DEPLOYMENT SUMMARY                          ║"
echo "╠═══════════════════════════════════════════════════════════════╣"
echo "║  System: Complaint Management System v2.0                    ║"
echo "║  Status: Ready for Production                                ║"
echo "║  Environment: $(node -p "process.env.NODE_ENV || 'development'")"
echo "║  Node Version: $(node --version)"
echo "║  Database: MongoDB Atlas                                      ║"
echo "║  Authentication: JWT                                          ║"
echo "║                                                              ║"
echo "║  Next Steps:                                                 ║"
echo "║  1. Verify .env configuration                               ║"
echo "║  2. Test on staging environment                             ║"
echo "║  3. Setup monitoring (New Relic, Sentry, etc.)              ║"
echo "║  4. Configure domain and SSL                                ║"
echo "║  5. Deploy to production server                             ║"
echo "║                                                              ║"
echo "║  To start in production:                                     ║"
echo "║  NODE_ENV=production npm start                              ║"
echo "║                                                              ║"
echo "║  To use PM2 (recommended):                                   ║"
echo "║  npm install -g pm2                                          ║"
echo "║  pm2 start server.js --name complaint-system                ║"
echo "║                                                              ║"
echo "╚═══════════════════════════════════════════════════════════════╝"
echo ""

echo -e "${GREEN}🚀 System ready for production deployment!${NC}"
echo ""
echo "📖 See DEPLOYMENT_GUIDE.md for detailed deployment instructions"
echo ""
