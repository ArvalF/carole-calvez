import type { Core } from '@strapi/strapi';
import { ensureLocales } from './bootstrap/locales';
import { grantPublicPermissions } from './bootstrap/permissions';
import { seedContent } from './bootstrap/seed';
import { configureAdmin } from './bootstrap/admin-config';
import { migrateHeroDuos } from './bootstrap/hero-duos';
import { sendAdminInvitations } from './bootstrap/admin-invitations';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    sendAdminInvitations(strapi);
    await ensureLocales(strapi);
    await grantPublicPermissions(strapi);
    await configureAdmin(strapi);
    await migrateHeroDuos(strapi);
    try {
      await seedContent(strapi);
    } catch (error) {
      strapi.log.error(`[seed] Échec de l’import initial : ${(error as Error).message}`);
    }
  },
};
