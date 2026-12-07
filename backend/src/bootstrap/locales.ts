import type { Core } from '@strapi/strapi';

/** Langues du site : le français est la langue par défaut (URL sans préfixe côté front). */
export const DEFAULT_LOCALE = 'fr';
export const LOCALES = [
  { code: 'fr', name: 'Français (fr)' },
  { code: 'en', name: 'English (en)' },
];

export async function ensureLocales(strapi: Core.Strapi) {
  const service = strapi.plugin('i18n').service('locales');
  const existing: { code: string }[] = await service.find();

  for (const locale of LOCALES) {
    if (!existing.some(({ code }) => code === locale.code)) {
      await service.create(locale);
      strapi.log.info(`[bootstrap] Langue ajoutée : ${locale.code}`);
    }
  }

  if ((await service.getDefaultLocale()) !== DEFAULT_LOCALE) {
    await service.setDefaultLocale({ code: DEFAULT_LOCALE });
    strapi.log.info(`[bootstrap] Langue par défaut : ${DEFAULT_LOCALE}`);
  }
}
