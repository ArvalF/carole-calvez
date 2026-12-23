import type { Core } from '@strapi/strapi';
import { ensureLocales } from './bootstrap/locales';
import { grantPublicPermissions } from './bootstrap/permissions';
import { seedContent } from './bootstrap/seed';
import { configureAdmin } from './bootstrap/admin-config';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await ensureLocales(strapi);
    await grantPublicPermissions(strapi);
    await configureAdmin(strapi);
    try {
      await seedContent(strapi);
    } catch (error) {
      strapi.log.error(`[seed] Échec de l’import initial : ${(error as Error).message}`);
    }
  },
};
