"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOCALES = exports.DEFAULT_LOCALE = void 0;
exports.ensureLocales = ensureLocales;
/** Langues du site : le français est la langue par défaut (URL sans préfixe côté front). */
exports.DEFAULT_LOCALE = 'fr';
exports.LOCALES = [
    { code: 'fr', name: 'Français (fr)' },
    { code: 'en', name: 'English (en)' },
];
async function ensureLocales(strapi) {
    const service = strapi.plugin('i18n').service('locales');
    const existing = await service.find();
    for (const locale of exports.LOCALES) {
        if (!existing.some(({ code }) => code === locale.code)) {
            await service.create(locale);
            strapi.log.info(`[bootstrap] Langue ajoutée : ${locale.code}`);
        }
    }
    if ((await service.getDefaultLocale()) !== exports.DEFAULT_LOCALE) {
        await service.setDefaultLocale({ code: exports.DEFAULT_LOCALE });
        strapi.log.info(`[bootstrap] Langue par défaut : ${exports.DEFAULT_LOCALE}`);
    }
}
