#!/bin/bash
# Première installation du front sur un serveur Debian/Ubuntu. Peut être relancé sans risque.
#
#   ./setup.sh
#
# À lancer SUR LE SERVEUR, avec un utilisateur normal ayant sudo (pas en root).
# Strapi est hébergé ailleurs : seul le front est installé ici.
# Options (ex. PORT=3002 ./setup.sh) : DOMAIN (bureaucarolecalvez.com), PORT (3001),
#   REPO_URL, APP_DIR (/var/www/carole ; si différent, lancer ensuite redeploy.sh et restart.sh
#     avec DEPLOY_DIR=<APP_DIR>/frontend),
#   CMS_URL    URL publique de Strapi (https://strapi.bureaucarolecalvez.com)
#   STRAPI_URL URL de Strapi vue du serveur, si différente (par défaut CMS_URL)

# Lancé avec « sh setup.sh » : repasse sur bash, nécessaire au script
[ -n "$BASH_VERSION" ] || exec bash "$0" "$@"
set -eo pipefail

DOMAIN="${DOMAIN:-bureaucarolecalvez.com}"
CMS_URL="${CMS_URL:-https://strapi.bureaucarolecalvez.com}"
CMS_URL="${CMS_URL%/}" # sans « / » final
PORT="${PORT:-3001}"
STRAPI_URL="${STRAPI_URL:-$CMS_URL}"
APP_DIR="${APP_DIR:-/var/www/carole}"
REPO_URL="${REPO_URL:-https://github.com/ArvalF/carole-calvez.git}"

if [ "$(id -u)" -eq 0 ]; then
  echo "❌ Ne pas lancer en root : PM2 et nvm s'installent pour l'utilisateur courant" >&2
  exit 1
fi

echo "🔧 Paquets système"
sudo apt-get update
sudo apt-get install -y git curl nginx build-essential certbot python3-certbot-nginx

echo "📂 Code source"
if [ ! -d "$APP_DIR/.git" ]; then
  sudo mkdir -p "$APP_DIR"
  sudo chown "$(id -un):$(id -gn)" "$APP_DIR"
  git clone --branch main "$REPO_URL" "$APP_DIR"
fi
export DEPLOY_DIR="$APP_DIR/frontend"
. "$APP_DIR/frontend/deploy/common.sh"

echo "🌱 Node.js (nvm) et PM2"
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ ! -s "$NVM_DIR/nvm.sh" ]; then
  mkdir -p "$NVM_DIR"
  curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
fi
. "$NVM_DIR/nvm.sh" --no-use
nvm install "$(cat "$FRONT_DIR/.nvmrc")"
load_node
command -v pm2 >/dev/null || npm install -g pm2

if [ ! -f "$FRONT_DIR/.env" ]; then
  echo "📝 Création de $FRONT_DIR/.env"
  cat > "$FRONT_DIR/.env" <<ENV
PORT=$PORT
# false : contenu lu dans Strapi (true = contenu de maquette)
NUXT_STRAPI_MOCK=false
# URL de Strapi vue du serveur
NUXT_STRAPI_URL=$STRAPI_URL
# Facultatif : token read-only
NUXT_STRAPI_TOKEN=
# URL publique de Strapi (images /uploads)
NUXT_PUBLIC_CMS_URL=$CMS_URL
# URL publique du site (hreflang / canonical)
NUXT_PUBLIC_I18N_BASE_URL=https://$DOMAIN
# Verrou temporaire : true = mot de passe demandé pour accéder au site
NUXT_SITE_LOCK_ENABLED=false
NUXT_SITE_LOCK_PASSWORD=
# Newsletter : carnet Infomaniak Contacts (voir README)
NUXT_CONTACTS_URL=
NUXT_CONTACTS_USER=
NUXT_CONTACTS_PASSWORD=
ENV
  chmod 600 "$FRONT_DIR/.env"
fi

"$FRONT_DIR/deploy/redeploy.sh"

echo "♻️  Relance automatique au démarrage du serveur"
if [ ! -f "/etc/systemd/system/pm2-$(id -un).service" ]; then
  sudo env PATH="$PATH" "$(command -v pm2)" startup systemd -u "$(id -un)" --hp "$HOME"
fi

echo "🌐 Nginx"
vhost="/etc/nginx/sites-available/$APP_NAME"
# Ne pas réécrire un vhost existant : certbot y a ajouté la configuration HTTPS
if [ ! -f "$vhost" ]; then
  sudo tee "$vhost" >/dev/null <<NGINX
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN;

    location / {
        proxy_pass http://127.0.0.1:$(app_port);
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
NGINX
fi
sudo ln -sfn "$vhost" "/etc/nginx/sites-enabled/$APP_NAME"
sudo nginx -t
sudo systemctl reload nginx

echo "🔒 HTTPS"
if ! sudo grep -q ssl_certificate "$vhost"; then
  if ! sudo certbot --nginx --redirect -d "$DOMAIN"; then
    echo "⚠️  Certificat non obtenu (DNS de $DOMAIN pointé sur ce serveur ?). Relancer ensuite :" >&2
    echo "    sudo certbot --nginx --redirect -d $DOMAIN" >&2
    exit 1
  fi
fi

echo "✅ Installation terminée : https://$DOMAIN"
