#!/usr/bin/env bash
# =============================================================================
# Deploy script — SMIT Installatie Techniek
# Gebruik: bash scripts/deploy-vps.sh
# =============================================================================

set -euo pipefail

# ── Configuratie ──────────────────────────────────────────────────────────────
APP_DIR="/var/www/smit-site"
APP_NAME="smit-site"
APP_USER="smitsite"   # eigenaar van de map én van het PM2-proces
BRANCH="master"

# ── Altijd draaien als $APP_USER ─────────────────────────────────────────────
# Als root: opnieuw starten als $APP_USER. Als iemand anders: stoppen.
if [ "$(id -un)" != "$APP_USER" ]; then
  if [ "$(id -u)" -eq 0 ]; then
    exec sudo -u "$APP_USER" -H bash -lc "cd '$APP_DIR' && bash scripts/deploy-vps.sh"
  fi
  echo "Dit script moet als root of als $APP_USER draaien (nu: $(id -un))." >&2
  exit 1
fi

# ── Kleuren voor output ───────────────────────────────────────────────────────
GREEN="\033[0;32m"
YELLOW="\033[1;33m"
RED="\033[0;31m"
RESET="\033[0m"

log()  { echo -e "${GREEN}[DEPLOY]${RESET} $1"; }
warn() { echo -e "${YELLOW}[WARN]${RESET}  $1"; }
fail() { echo -e "${RED}[FOUT]${RESET}  $1"; exit 1; }

# ── Stap 0: Controleer of we in de juiste map zijn ───────────────────────────
log "Start deploy → $APP_NAME"
echo "────────────────────────────────────────────────"

if [ ! -d "$APP_DIR" ]; then
  fail "Map $APP_DIR bestaat niet. Voer eerst de eenmalige setup uit."
fi

cd "$APP_DIR"

# ── Stap 1: Git pull ──────────────────────────────────────────────────────────
log "Stap 1/6 — Code ophalen van GitHub ($BRANCH)..."
git fetch origin
git reset --hard origin/$BRANCH
log "Git pull geslaagd."

# ── Stap 2: Dependencies installeren ─────────────────────────────────────────
log "Stap 2/6 — Dependencies installeren..."
rm -rf node_modules
npm ci
log "npm install geslaagd."

# ── Stap 3: Build ─────────────────────────────────────────────────────────────
log "Stap 3/6 — Next.js build starten..."
rm -rf .next
npm run build
log "Build geslaagd."

# ── Stap 4: PM2 starten of herstarten ────────────────────────────────────────
log "Stap 4/6 — PM2 herstarten..."

if pm2 describe "$APP_NAME" > /dev/null 2>&1; then
  pm2 reload "$APP_NAME" --update-env
  log "PM2 app '$APP_NAME' herstart."
else
  pm2 start ecosystem.config.cjs
  pm2 save
  log "PM2 app '$APP_NAME' voor het eerst gestart en opgeslagen."
fi

# ── Stap 5: IndexNow notificeren ─────────────────────────────────────────────
log "Stap 5/6 — IndexNow notificeren (Bing/Yandex)..."
sleep 3  # wacht even tot PM2 up is
bash scripts/indexnow.sh || warn "IndexNow faalde (niet kritisch)."

# ── Stap 6: Afbeeldingscache opwarmen ────────────────────────────────────────
# Elke deploy leegt .next (en dus de cache van /_next/image). Vooraf alle foto's in
# alle breedtes laten maken, zodat de eerste bezoeker niet hoeft te wachten. Direct
# via poort 3001 en met ruime time-out: een afgebroken /_next/image-verzoek laat dat
# formaat in Next.js 16.2.3 vastlopen tot een herstart (zie nginx proxy_ignore_client_abort).
log "Stap 6/6 — Afbeeldingscache opwarmen..."
for _ in $(seq 1 30); do
  curl -s -o /dev/null --max-time 5 http://127.0.0.1:3001/ && break
  sleep 1
done
WIDTHS="32 48 64 96 128 256 384 640 750 828 1080 1200 1920 2048 3840"
for f in public/*.png public/*.jpg; do
  [ -e "$f" ] || continue
  name=$(basename "$f")
  for w in $WIDTHS; do
    echo "http://127.0.0.1:3001/_next/image?url=%2F${name}&w=${w}&q=75"
  done
done | xargs -P 3 -n 1 curl -s -o /dev/null --max-time 120 -H "Accept: image/avif,image/webp,*/*" \
  || warn "Opwarmen deels mislukt (niet kritisch)."

# ── Klaar ─────────────────────────────────────────────────────────────────────
echo "────────────────────────────────────────────────"
log "Deploy voltooid. Site draait op poort 3001."
echo -e "${GREEN}→ https://www.smit-installatie-techniek.nl${RESET}"
