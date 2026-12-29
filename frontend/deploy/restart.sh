#!/bin/bash
# Relance le front sans rebuild (après une modification de .env par exemple).
set -eo pipefail
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

check_deploy_dir
load_node
restart_app
echo "✅ $APP_NAME relancé"
