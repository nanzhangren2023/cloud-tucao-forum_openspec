#!/bin/bash

# Deployment script for User Feedback Forum

set -e

echo "=== User Feedback Forum Deployment ==="

# 1. Build backend
echo "[1/4] Building backend..."
cd backend
npm install
npm run build
cd ..

# 2. Build frontend
echo "[2/4] Building frontend..."
cd frontend
npm install
ng build --configuration production
cd ..

# 3. Create logs directory
echo "[3/4] Creating logs directory..."
mkdir -p logs

# 4. Deploy with PM2
echo "[4/4] Deploying with PM2..."
pm2 delete forum-backend 2>/dev/null || true
pm2 start deployment/ecosystem.config.js
pm2 save

echo "=== Deployment Complete ==="
echo "Backend: http://localhost:3000"
echo "Frontend: http://localhost"
echo ""
echo "Useful commands:"
echo "  pm2 status          - Check status"
echo "  pm2 logs forum-backend - View logs"
echo "  pm2 restart forum-backend - Restart backend"