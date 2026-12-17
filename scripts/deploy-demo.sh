#!/usr/bin/env bash
# =============================================================================
# Deploy script — SMIT DEMO-omgeving (demo.smit-installatie-techniek.nl)
# Gebruik: bash scripts/deploy-demo.sh
#
# Bouwt de branch "demo" in /var/www/smit-demo en draait die als PM2-app
# "smit-demo" op poort 3011. Raakt de live site (smit-site, poort 3001) niet.
# Bewust GEEN IndexNow: de demo mag niet bij zoekmachines aangemeld worden.
# Wachtwoord en noindex zitten in nginx (sites-enabled/smit-demo), niet in de code.
# =============================================================================

set -euo pipefail

APP_DIR="/var/www/smit-demo"
APP_NAME="smit-demo"
APP_USER="smitsite"
BRANCH="demo"

# Altijd draaien als $APP_USER (zelfde opzet als deploy-vps.sh)
if [ "$(id -un)" != "$APP_USER" ]; then
  if [ "$(id -u)" -eq 0 ]; then
    exec sudo -u "$APP_USER" -H bash -lc "cd '$APP_DIR' && bash scripts/deploy-demo.sh"
  fi
  echo "Dit script moet als root of als $APP_USER draaien (nu: $(id -un))." >&2
  exit 1
fi

log()  { echo -e "\033[0;32m[DEMO]\033[0m $1"; }
fail() { echo -e "\033[0;31m[FOUT]\033[0m $1"; exit 1; }

[ -d "$APP_DIR" ] || fail "Map $APP_DIR bestaat niet."
cd "$APP_DIR"

log "Stap 1/4 — Code ophalen ($BRANCH)..."
git fetch origin
git reset --hard "origin/$BRANCH"

log "Stap 2/4 — Dependencies installeren..."
rm -rf node_modules
npm ci

log "Stap 3/4 — Build..."
rm -rf .next
npm run build

log "Stap 4/4 — PM2 (her)starten..."
if pm2 describe "$APP_NAME" > /dev/null 2>&1; then
  pm2 reload "$APP_NAME" --update-env
else
  pm2 start ecosystem.demo.config.cjs
  pm2 save
fi

# Afbeeldingen vooraf laten optimaliseren, zodat de eerste bezoeker (Kevin) niet
# op een lege cache stuit. Direct via poort 3011 (geen wachtwoord nodig) en met
# ruime time-out: een afgebroken /_next/image-verzoek laat dat formaat in
# Next.js 16.2.3 vastlopen tot een herstart (zie nginx sites-enabled/smit-demo).
log "Afbeeldingscache opwarmen..."
for _ in $(seq 1 30); do
  curl -s -o /dev/null --max-time 5 http://127.0.0.1:3011/ && break
  sleep 1
done
WIDTHS="32 48 64 96 128 256 384 640 750 828 1080 1200 1920 2048 3840"
for f in public/*.png public/*.jpg; do
  [ -e "$f" ] || continue
  name=$(basename "$f")
  for w in $WIDTHS; do
    echo "http://127.0.0.1:3011/_next/image?url=%2F${name}&w=${w}&q=75"
  done
done | xargs -P 3 -n 1 curl -s -o /dev/null --max-time 120 -H "Accept: image/avif,image/webp,*/*" \
  || log "Opwarmen deels mislukt (niet kritisch)."

log "Klaar → https://demo.smit-installatie-techniek.nl (poort 3011)"
