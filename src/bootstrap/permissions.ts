import type { Core } from '@strapi/strapi';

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
export const PUBLIC_ACTIONS = [
  ...COLLECTIONS.flatMap((name) => [`api::${name}.${name}.find`, `api::${name}.${name}.findOne`]),
  ...SINGLES.map((name) => `api::${name}.${name}.find`),
];

export async function grantPublicPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!publicRole) return;

  for (const action of PUBLIC_ACTIONS) {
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
