#!/bin/bash
# Met à jour le front depuis origin/main : pull, build, relance PM2.
# Le site en ligne n'est remplacé que si le build réussit.
# ⚠️ Les modifications locales des fichiers versionnés sont perdues (.env est conservé).
set -eo pipefail
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

cd "$FRONT_DIR"

if [ ! -f .env ]; then
  echo "❌ $FRONT_DIR/.env manquant : lancer d'abord deploy/setup.sh" >&2
  exit 1
fi

echo "📥 Mise à jour du code"
git fetch origin main
git reset --hard origin/main

load_node

echo "📦 Dépendances et build"
# --include=dev : Tailwind et les outils de build sont en devDependencies
npm ci --include=dev
npm run build

# Chaque build est rangé dans releases/ ; « current » pointe sur la version en ligne
release="releases/$(date +%Y%m%d-%H%M%S)-$(git rev-parse --short HEAD)"
mkdir -p releases
mv .output "$release"
ln -sfn "$release" current

echo "🚀 Relance PM2"
restart_app

# Conserve les 3 dernières versions
ls -1d releases/*/ | sort -r | tail -n +4 | xargs -r rm -rf --

echo "✅ $APP_NAME déployé ($release)"
