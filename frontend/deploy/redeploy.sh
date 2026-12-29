#!/bin/bash
# Met à jour le front depuis origin/main : pull, build, relance PM2.
# Se lance depuis n'importe quel clone du dépôt : le code y est construit, puis le build est placé
# dans /var/www/carole/frontend, où se trouve le .env (autre dossier : DEPLOY_DIR=... ./redeploy.sh).
# Le site en ligne n'est remplacé que si le build réussit.
# ⚠️ Les modifications locales des fichiers versionnés du clone sont perdues.
set -eo pipefail
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

check_deploy_dir

cd "$FRONT_DIR"

echo "📥 Mise à jour du code ($FRONT_DIR)"
git fetch origin main
git reset --hard origin/main

load_node

echo "📦 Dépendances et build"
# --include=dev : Tailwind et les outils de build sont en devDependencies
npm ci --include=dev
npm run build -- --dotenv "$DEPLOY_DIR/.env"

# Chaque build est rangé dans releases/ ; « current » pointe sur la version en ligne
release="releases/$(date +%Y%m%d-%H%M%S)-$(git rev-parse --short HEAD)"
echo "📂 Installation dans $DEPLOY_DIR/$release"
mkdir -p "$DEPLOY_DIR/releases"
mv .output "$DEPLOY_DIR/$release"
cd "$DEPLOY_DIR"
ln -sfn "$release" current

echo "🚀 Relance PM2"
restart_app

# Conserve les 3 dernières versions
ls -1d releases/*/ | sort -r | tail -n +4 | xargs -r rm -rf --

echo "✅ $APP_NAME déployé ($DEPLOY_DIR/$release)"
