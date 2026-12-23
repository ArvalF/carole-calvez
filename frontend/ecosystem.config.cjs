/**
 * Process PM2 du front (production).
 * Le serveur Nitro ne lit pas `.env` : on le charge ici pour le transmettre au process.
 * Après une modification de `.env` : `./deploy/restart.sh`
 */
const { existsSync, readFileSync } = require('node:fs')
const { join } = require('node:path')
const { parseEnv } = require('node:util')

const envFile = join(__dirname, '.env')
const env = existsSync(envFile) ? parseEnv(readFileSync(envFile, 'utf8')) : {}

module.exports = {
  apps: [{
    name: 'carole-frontend',
    cwd: __dirname,
    /** `current` pointe sur la dernière version construite (voir deploy/redeploy.sh). */
    script: './current/server/index.mjs',
    /** Mode fork + Node explicite : en cluster, PM2 imposerait la version de Node de son démon. */
    exec_mode: 'fork',
    interpreter: process.execPath,
    max_memory_restart: '512M',
    env: {
      HOST: '127.0.0.1',
      PORT: '3001',
      ...env,
      NODE_ENV: 'production',
    },
  }],
}
