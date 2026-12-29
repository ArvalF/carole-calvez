"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const PRODUCTION_URL = 'https://strapi.bureaucarolecalvez.com';
const config = ({ env }) => ({
    host: env('HOST', '0.0.0.0'),
    port: env.int('PORT', 1337),
    // URL publique de Strapi, utilisée dans les liens des mails (invitation, mot de passe oublié).
    // Sans elle, Strapi construit les liens avec HOST:PORT (http://0.0.0.0:3000/admin en production).
    url: env('PUBLIC_URL') || (env('NODE_ENV') === 'development' ? '' : PRODUCTION_URL),
    app: {
        keys: env.array('APP_KEYS'),
    },
    webhooks: {
        populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
    },
});
exports.default = config;
