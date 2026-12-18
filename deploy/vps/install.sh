#!/usr/bin/env bash
# =============================================================================
# Installeert (of werkt bij) smit-autodeploy op de VPS. Als root draaien:
#   bash deploy/vps/install.sh "live demo"     beide omgevingen
#   bash deploy/vps/install.sh demo            alleen de demo
# Zie deploy/vps/README.md.
# =============================================================================
set -euo pipefail

[ "$(id -u)" -eq 0 ] || { echo "Als root draaien." >&2; exit 1; }
HERE=$(cd "$(dirname "$0")" && pwd)
TARGETS="${1:?Geef de doelen op, bijvoorbeeld \"live demo\" of \"demo\"}"

install -d -o root -g root -m 755 /usr/local/lib/smit
install -o root -g root -m 755 "$HERE/smit-autodeploy.sh" /usr/local/lib/smit/smit-autodeploy.sh
install -o root -g root -m 644 "$HERE/smit-autodeploy.service" "$HERE/smit-autodeploy.timer" /etc/systemd/system/
echo "SMIT_TARGETS=\"$TARGETS\"" > /etc/default/smit-autodeploy
install -d -o smitsite -g smitsite -m 755 /var/lib/smit-autodeploy

# Eenmalig: alles van smitsite, want de timer draait als smitsite en kan niet chownen.
chown -R smitsite:smitsite /var/www/smit-site /var/www/smit-demo

systemctl daemon-reload
systemctl enable --now smit-autodeploy.timer
echo "smit-autodeploy actief voor: $TARGETS"
