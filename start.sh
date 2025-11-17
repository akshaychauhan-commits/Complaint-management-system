#!/bin/bash

# ===== COMPLAINT MANAGEMENT SYSTEM - QUICK START SCRIPT =====
# This script sets up and starts the entire application

echo "╔════════════════════════════════════════════════════════════╗"
echo "║   Complaint Management System - Quick Start Setup          ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it first."
    echo "📥 Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm found: $(npm --version)"
echo ""

# Check if MongoDB is available
echo "🔍 Checking MongoDB..."
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB not found locally. Using MongoDB Atlas instead."
    echo "📝 Make sure to configure MONGODB_URI in .env"
else
    echo "✅ MongoDB found"
fi
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created (update with your MongoDB URI)"
else
    echo "✅ .env file already exists"
fi
echo ""

# Start the server
echo "🚀 Starting server..."
echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║   Server Configuration:                                    ║"
echo "║   - API Endpoint: http://localhost:5000/api                ║"
echo "║   - Health Check: http://localhost:5000/api/health         ║"
echo "║   - Frontend: Open complaint-management-enhanced.html       ║"
echo "║                                                            ║"
echo "║   Demo Credentials:                                        ║"
echo "║   - Student: student@example.com / student123              ║"
echo "║   - Admin: admin / admin123                                ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

npm run dev
