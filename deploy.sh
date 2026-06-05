#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# deploy.sh — run this on the Hostinger VPS to pull & restart the app
#
# Usage:  ./deploy.sh
#
# First time only, make it executable:
#   chmod +x deploy.sh
# ─────────────────────────────────────────────────────────────────────────────
set -e

# ── Config — change this to wherever you cloned the repo on the server ────────
APP_DIR="/var/www/shinestar"
APP_NAME="shinestar"           # must match the "name" in ecosystem.config.js
BRANCH="main"
# ─────────────────────────────────────────────────────────────────────────────

echo "======================================"
echo " ShineStar — Deploying..."
echo "======================================"

cd "$APP_DIR"

echo ""
echo "[ 1/5 ] Pulling latest code from $BRANCH..."
git pull origin "$BRANCH"

echo ""
echo "[ 2/5 ] Installing dependencies..."
npm install

echo ""
echo "[ 3/5 ] Building Next.js app..."
NODE_ENV=production npm run build

echo ""
echo "[ 4/5 ] Restarting app with PM2..."
# Try restart (app already running), fall back to fresh start
pm2 restart "$APP_NAME" 2>/dev/null || pm2 start ecosystem.config.js --env production

echo ""
echo "[ 5/5 ] Saving PM2 process list..."
pm2 save

echo ""
echo "======================================"
echo " Done! App is live at:"
echo " https://shinestar.veloraweb.co.uk"
echo "======================================"
pm2 status "$APP_NAME"
