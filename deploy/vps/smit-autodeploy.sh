#!/usr/bin/env bash
# =============================================================================
# SMIT auto-deploy — draait elke minuut via smit-autodeploy.timer (als smitsite).
#
# Kijkt of er op GitHub een nieuwe commit staat en deployt die dan:
#   live → branch master → /var/www/smit-site → scripts/deploy-vps.sh  (poort 3001)
#   demo → branch demo   → /var/www/smit-demo → scripts/deploy-demo.sh (poort 3011)
#
# Vervangt de deploy via SSH vanuit GitHub Actions, die regelmatig vastliep op
# "dial tcp :22: i/o timeout". De VPS haalt nu zelf op; er hoeft niets naar binnen.
#
# Gebruik:
#   smit-autodeploy.sh                alle doelen uit $SMIT_TARGETS controleren
#   smit-autodeploy.sh --force live   live nu deployen, ook als er niets nieuws is
#   DRY_RUN=1 smit-autodeploy.sh      alleen laten zien wat er zou gebeuren
#
# Status:  /var/lib/smit-autodeploy/history.log  en  journalctl -u smit-autodeploy
# =============================================================================

set -uo pipefail

STATE_DIR="${STATE_DIRECTORY:-/var/lib/smit-autodeploy}"
TARGETS="${SMIT_TARGETS:-live demo}"
MAX_ATTEMPTS=3      # zo vaak proberen we dezelfde mislukte commit opnieuw
RETRY_AFTER=600     # seconden tussen die pogingen
DRY_RUN="${DRY_RUN:-0}"

FORCE=0
if [ "${1:-}" = "--force" ]; then
  FORCE=1
  TARGETS="${2:?Geef een doel op: live of demo}"
fi

log()     { echo "[smit-autodeploy] $*"; }
history() { [ "$DRY_RUN" = 1 ] || echo "$(date -Is) $*" >> "$STATE_DIR/history.log"; }

if [ "$(id -un)" != "smitsite" ]; then
  log "Moet als smitsite draaien (nu: $(id -un))."
  exit 1
fi
mkdir -p "$STATE_DIR"

# Nooit twee builds tegelijk (ook niet live + demo, of timer + handmatig).
exec 9>"$STATE_DIR/deploy.lock"
if ! flock -n 9; then
  log "Er loopt al een deploy; volgende ronde verder."
  exit 0
fi

target_conf() {
  case "$1" in
    live) DIR=/var/www/smit-site; BRANCH=master; SCRIPT=scripts/deploy-vps.sh;  PORT=3001 ;;
    demo) DIR=/var/www/smit-demo; BRANCH=demo;   SCRIPT=scripts/deploy-demo.sh; PORT=3011 ;;
    *)    log "Onbekend doel: $1"; return 1 ;;
  esac
}

healthy() {
  local i
  for i in $(seq 1 30); do
    curl -fsS -o /dev/null --max-time 10 "http://127.0.0.1:$1/" && return 0
    sleep 2
  done
  return 1
}

FAILED_ANY=0

deploy_target() {
  local t=$1
  target_conf "$t" || { FAILED_ANY=1; return; }
  local deployed_file="$STATE_DIR/$t.deployed"
  local failed_file="$STATE_DIR/$t.failed"

  # 1. Welke commit staat er op GitHub? Geen antwoord = netwerkstoring: volgende ronde.
  local remote
  remote=$(timeout 30 git -C "$DIR" ls-remote origin "refs/heads/$BRANCH" 2>/dev/null | cut -f1)
  if [ -z "$remote" ]; then
    log "$t: GitHub niet bereikbaar, volgende ronde opnieuw."
    return
  fi

  # 2. Welke commit staat er online? Eerste keer: de huidige versie geldt als online.
  local deployed
  if [ -s "$deployed_file" ]; then
    deployed=$(cat "$deployed_file")
  else
    deployed=$(git -C "$DIR" rev-parse HEAD)
    [ "$DRY_RUN" = 1 ] || echo "$deployed" > "$deployed_file"
    log "$t: bijhouden gestart vanaf ${deployed:0:7}."
  fi

  if [ "$remote" = "$deployed" ] && [ "$FORCE" = 0 ]; then
    return
  fi

  # 3. Mislukte commit: maximaal MAX_ATTEMPTS keer, met RETRY_AFTER ertussen.
  #    Daarna wachten op een nieuwe commit (of --force).
  local f_sha="" f_count=0 f_time=0
  if [ -s "$failed_file" ]; then
    read -r f_sha f_count f_time < "$failed_file"
  fi
  if [ "$FORCE" = 0 ] && [ "$f_sha" = "$remote" ]; then
    [ "$f_count" -ge "$MAX_ATTEMPTS" ] && return
    [ $(( $(date +%s) - f_time )) -lt "$RETRY_AFTER" ] && return
  fi

  # 4. PM2 van smitsite moet draaien, anders start "pm2 reload" een losse daemon.
  if ! systemctl is-active --quiet pm2-smitsite; then
    log "$t: pm2-smitsite draait niet; deploy overgeslagen."
    return
  fi

  log "$t: ${remote:0:7} gaat online (nu ${deployed:0:7})."
  if [ "$DRY_RUN" = 1 ]; then
    log "$t: DRY_RUN, niets gedaan."
    return
  fi

  # 5. Deployen. Eerst de nieuwste code, zodat een gewijzigd deploy-script meteen meedoet.
  local ok=0
  if ( cd "$DIR" && git fetch origin && git reset --hard "origin/$BRANCH" && bash "$SCRIPT" ); then
    if healthy "$PORT"; then
      ok=1
    else
      log "$t: site op poort $PORT antwoordt niet na de deploy."
    fi
  fi

  local now
  now=$(git -C "$DIR" rev-parse HEAD)
  if [ "$ok" = 1 ]; then
    echo "$now" > "$deployed_file"
    rm -f "$failed_file"
    log "$t: ${now:0:7} staat online."
    history "$t ${now:0:7} ok"
  else
    local count=1
    [ "$f_sha" = "$remote" ] && count=$(( f_count + 1 ))
    echo "$remote $count $(date +%s)" > "$failed_file"
    log "$t: deploy van ${remote:0:7} MISLUKT (poging $count van $MAX_ATTEMPTS)."
    history "$t ${remote:0:7} MISLUKT poging $count"
    FAILED_ANY=1
  fi
}

for t in $TARGETS; do
  deploy_target "$t"
done

exit "$FAILED_ANY"
