# Fonctions partagées par setup.sh, redeploy.sh et restart.sh (à sourcer).
# Code source : dossier git d'où le script est lancé
FRONT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# Site en ligne : .env, releases/ et current (lu aussi par ecosystem.config.cjs)
export DEPLOY_DIR="${DEPLOY_DIR:-/var/www/carole/frontend}"
APP_NAME="carole-frontend"

# À appeler avant toute action : le .env et les droits d'écriture sont attendus dans DEPLOY_DIR.
check_deploy_dir() {
  if [ ! -r "$DEPLOY_DIR/.env" ]; then
    echo "❌ $DEPLOY_DIR/.env manquant ou illisible par $(id -un) (modèle : bloc ENV de deploy/setup.sh)" >&2
    return 1
  fi
  if [ ! -w "$DEPLOY_DIR" ]; then
    echo "❌ $(id -un) ne peut pas écrire dans $DEPLOY_DIR. Corriger avec :" >&2
    echo "    sudo chown -R $(id -un):$(id -gn) $DEPLOY_DIR" >&2
    return 1
  fi
}

load_node() {
  export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
  # --no-use : sinon nvm échoue si la version du .nvmrc n'est pas encore installée
  . "$NVM_DIR/nvm.sh" --no-use
  nvm use "$(cat "$FRONT_DIR/.nvmrc")"
}

# Port défini dans .env, sinon celui par défaut (cf. ecosystem.config.cjs)
app_port() {
  node -p "require('$FRONT_DIR/ecosystem.config.cjs').apps[0].env.PORT"
}

# (Re)lance le process avec le .env à jour, puis vérifie que le site répond.
restart_app() {
  local url
  url="http://127.0.0.1:$(app_port)/"

  pm2 startOrRestart "$FRONT_DIR/ecosystem.config.cjs" --update-env

  echo "🔎 Vérification de $url"
  if ! curl -fsS -o /dev/null --max-time 20 --retry 10 --retry-delay 2 --retry-all-errors "$url"; then
    echo "❌ Le site ne répond pas correctement. Logs : pm2 logs $APP_NAME" >&2
    return 1
  fi
  pm2 save
}
