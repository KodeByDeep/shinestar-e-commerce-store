#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# setup-server.sh — ONE-TIME setup for a fresh Hostinger Ubuntu VPS
#
# Run this once after you first SSH into your VPS:
#   chmod +x setup-server.sh
#   ./setup-server.sh
#
# What it installs:
#   - Node.js 20 (LTS) via NodeSource
#   - npm & PM2 (process manager)
#   - Nginx (web server / reverse proxy)
#   - Certbot (free SSL from Let's Encrypt)
#   - Git
# ─────────────────────────────────────────────────────────────────────────────
set -e

# ── Config ────────────────────────────────────────────────────────────────────
DOMAIN="shinestar.veloraweb.co.uk"
APP_DIR="/var/www/shinestar"
REPO_URL="https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO.git"   # <-- change this
# ─────────────────────────────────────────────────────────────────────────────

echo "======================================"
echo " ShineStar — Server Setup"
echo "======================================"

# ── 1. System update ──────────────────────────────────────────────────────────
echo ""
echo "[ 1/8 ] Updating system packages..."
sudo apt-get update -y && sudo apt-get upgrade -y

# ── 2. Install Node.js 20 LTS ─────────────────────────────────────────────────
echo ""
echo "[ 2/8 ] Installing Node.js 20 LTS..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

echo "  Node.js: $(node -v)"
echo "  npm:     $(npm -v)"

# ── 3. Install PM2 ────────────────────────────────────────────────────────────
echo ""
echo "[ 3/8 ] Installing PM2..."
sudo npm install -g pm2
echo "  PM2: $(pm2 -v)"

# ── 4. Install Nginx ──────────────────────────────────────────────────────────
echo ""
echo "[ 4/8 ] Installing Nginx..."
sudo apt-get install -y nginx
sudo systemctl enable nginx
sudo systemctl start nginx

# ── 5. Install Certbot (Let's Encrypt SSL) ────────────────────────────────────
echo ""
echo "[ 5/8 ] Installing Certbot..."
sudo apt-get install -y certbot python3-certbot-nginx

# ── 6. Create app directory & clone repo ─────────────────────────────────────
echo ""
echo "[ 6/8 ] Creating app directory at $APP_DIR..."
sudo mkdir -p "$APP_DIR"
sudo chown "$USER":"$USER" "$APP_DIR"

echo "  Cloning repo..."
git clone "$REPO_URL" "$APP_DIR"

# ── 7. Copy Nginx config ──────────────────────────────────────────────────────
echo ""
echo "[ 7/8 ] Setting up Nginx..."
sudo cp "$APP_DIR/nginx.conf" "/etc/nginx/sites-available/shinestar"

# Update the app path inside the nginx config to the real path
sudo sed -i "s|/var/www/shinestar|$APP_DIR|g" /etc/nginx/sites-available/shinestar

sudo ln -sf /etc/nginx/sites-available/shinestar /etc/nginx/sites-enabled/shinestar

# Remove default site if it exists
sudo rm -f /etc/nginx/sites-enabled/default

sudo nginx -t && sudo systemctl reload nginx

# ── 8. PM2 startup on boot ────────────────────────────────────────────────────
echo ""
echo "[ 8/8 ] Configuring PM2 to start on server reboot..."
pm2 startup | tail -1 | sudo bash

echo ""
echo "======================================"
echo " Server setup complete!"
echo "======================================"
echo ""
echo " NEXT STEPS — complete these manually:"
echo ""
echo " 1. Create .env.production on the server:"
echo "       nano $APP_DIR/.env.production"
echo "    (copy contents from .env.production.example and fill in real values)"
echo ""
echo " 2. Install dependencies and build:"
echo "       cd $APP_DIR"
echo "       npm install"
echo "       npm run build"
echo ""
echo " 3. Start the app:"
echo "       pm2 start ecosystem.config.js --env production"
echo "       pm2 save"
echo ""
echo " 4. Get a free SSL certificate:"
echo "       sudo certbot --nginx -d $DOMAIN -d www.$DOMAIN"
echo ""
echo " 5. Your site will be live at: https://$DOMAIN"
echo ""
echo " For future deployments just run:  ./deploy.sh"
echo "======================================"
