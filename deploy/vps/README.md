# Automatisch deployen vanaf de VPS

De VPS haalt zelf nieuwe versies op. GitHub hoeft niet meer via SSH in te loggen
(dat liep regelmatig vast op `dial tcp :22: i/o timeout`).

| Branch   | Omgeving | Map op de VPS        | Script                   | Poort |
|----------|----------|----------------------|--------------------------|-------|
| `master` | live     | `/var/www/smit-site` | `scripts/deploy-vps.sh`  | 3001  |
| `demo`   | demo     | `/var/www/smit-demo` | `scripts/deploy-demo.sh` | 3011  |

## Hoe het werkt

`smit-autodeploy.timer` start elke minuut `smit-autodeploy.service` (als gebruiker `smitsite`).
Die draait `/usr/local/lib/smit/smit-autodeploy.sh`:

1. `git ls-remote`: welke commit staat er op GitHub? Geen antwoord: volgende minuut opnieuw.
2. Is die commit nieuwer dan de laatst gelukte deploy (`/var/lib/smit-autodeploy/<doel>.deployed`)?
3. Zo ja: code ophalen, het deploy-script uit de repo draaien en daarna controleren of de site antwoordt.
4. Gelukt: commit opslaan als online. Mislukt: nog 2 pogingen met 10 minuten ertussen,
   daarna wachten op een nieuwe commit.

Er draait nooit meer dan één build tegelijk (`flock`). IndexNow gaat alleen mee bij live
(dat zit in `deploy-vps.sh`, niet in `deploy-demo.sh`).

## Status bekijken (als root op de VPS)

```bash
cat /var/lib/smit-autodeploy/history.log      # alle deploys, gelukt of mislukt
journalctl -u smit-autodeploy -n 100          # volledige uitvoer
systemctl list-timers smit-autodeploy.timer   # volgende controle
```

## Handmatig

```bash
systemctl start smit-autodeploy.service                                              # nu controleren
sudo -u smitsite -H bash -lc '/usr/local/lib/smit/smit-autodeploy.sh --force live'   # live opnieuw bouwen
```

Op GitHub kan het ook: Actions → "Deploy naar VPS (handmatig)" of "Deploy demo (handmatig)" → Run workflow.

## Installeren of bijwerken

Na een wijziging in deze map, als root:

```bash
bash /var/www/smit-site/deploy/vps/install.sh "live demo"
```

## Terug naar de oude manier

```bash
systemctl disable --now smit-autodeploy.timer
```

Zet daarna in `.github/workflows/deploy.yml` en `deploy-demo.yml` weer `on: push` aan.
