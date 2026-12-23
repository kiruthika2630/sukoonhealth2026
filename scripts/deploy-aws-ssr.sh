#!/usr/bin/env bash
# Build Gatsby and restart the SSR service on AWS EC2.
# Run from the app root, e.g. /var/www/sukoon-frontend
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "[deploy-aws-ssr] Installing dependencies..."
npm install --legacy-peer-deps

echo "[deploy-aws-ssr] Building site..."
npm run build

NGINX_REDIRECTS_CONF="${NGINX_REDIRECTS_CONF:-/etc/nginx/sukoon-redirects-locations.conf}"
if [ -f public/nginx-redirects-locations.conf ]; then
  echo "[deploy-aws-ssr] Installing build-time nginx redirects..."
  if sudo cp public/nginx-redirects-locations.conf "$NGINX_REDIRECTS_CONF" && sudo nginx -t; then
    sudo systemctl reload nginx
    echo "[deploy-aws-ssr] nginx redirects installed from build output"
  else
    echo "[deploy-aws-ssr] WARN: could not install nginx redirects from build output"
  fi
fi

echo "[deploy-aws-ssr] Syncing nginx redirects (redirects.json + build + Strapi)..."
if node scripts/sync-strapi-redirects.js; then
  echo "[deploy-aws-ssr] nginx redirects synced"
else
  echo "[deploy-aws-ssr] WARN: nginx redirect sync failed."
  echo "  Run manually on the server: node scripts/sync-strapi-redirects.js"
fi

if systemctl is-active --quiet sukoon-gatsby-ssr 2>/dev/null; then
  echo "[deploy-aws-ssr] Restarting sukoon-gatsby-ssr..."
  sudo systemctl restart sukoon-gatsby-ssr
else
  echo "[deploy-aws-ssr] sukoon-gatsby-ssr not installed — start with:"
  echo "  sudo cp scripts/systemd/gatsby-ssr.service /etc/systemd/system/sukoon-gatsby-ssr.service"
  echo "  sudo systemctl enable --now sukoon-gatsby-ssr"
fi

echo "[deploy-aws-ssr] Done."
