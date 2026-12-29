"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const locales_1 = require("./bootstrap/locales");
const permissions_1 = require("./bootstrap/permissions");
const seed_1 = require("./bootstrap/seed");
const admin_config_1 = require("./bootstrap/admin-config");
const hero_duos_1 = require("./bootstrap/hero-duos");
const admin_invitations_1 = require("./bootstrap/admin-invitations");
exports.default = {
    register( /* { strapi }: { strapi: Core.Strapi } */) { },
    async bootstrap({ strapi }) {
        (0, admin_invitations_1.sendAdminInvitations)(strapi);
        await (0, locales_1.ensureLocales)(strapi);
        await (0, permissions_1.grantPublicPermissions)(strapi);
        await (0, admin_config_1.configureAdmin)(strapi);
        await (0, hero_duos_1.migrateHeroDuos)(strapi);
        try {
            await (0, seed_1.seedContent)(strapi);
        }
        catch (error) {
            strapi.log.error(`[seed] Échec de l’import initial : ${error.message}`);
        }
    },
};
