# Fonctions partagées par setup.sh, redeploy.sh et restart.sh (à sourcer).
FRONT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_NAME="carole-frontend"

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
