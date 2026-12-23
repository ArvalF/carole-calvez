"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PUBLIC_ACTIONS = void 0;
exports.grantPublicPermissions = grantPublicPermissions;
const COLLECTIONS = ['project', 'conference'];
const SINGLES = [
    'global',
    'about',
    'announcement',
    'home-page',
    'laboratory',
    'projects-page',
    'conferences-page',
];
/** Actions ouvertes en lecture au rôle "Public" (consommées par le front Nuxt). */
exports.PUBLIC_ACTIONS = [
    ...COLLECTIONS.flatMap((name) => [`api::${name}.${name}.find`, `api::${name}.${name}.findOne`]),
    ...SINGLES.map((name) => `api::${name}.${name}.find`),
];
async function grantPublicPermissions(strapi) {
    const publicRole = await strapi.db
        .query('plugin::users-permissions.role')
        .findOne({ where: { type: 'public' } });
    if (!publicRole)
        return;
    for (const action of exports.PUBLIC_ACTIONS) {
        const existing = await strapi.db
            .query('plugin::users-permissions.permission')
            .findOne({ where: { action, role: publicRole.id } });
        if (!existing) {
            await strapi.db
                .query('plugin::users-permissions.permission')
                .create({ data: { action, role: publicRole.id } });
            strapi.log.info(`[bootstrap] Permission publique ajoutée : ${action}`);
        }
    }
}
