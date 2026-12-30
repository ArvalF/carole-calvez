// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({

  modules: ['@nuxt/fonts', '@vueuse/nuxt', '@nuxt/eslint', '@nuxtjs/i18n'],

  /** Cache des pages (60 s) en production uniquement : en dev, les modifications Strapi s'affichent immédiatement. */
  $production: {
    routeRules: {
      '/**': { swr: 60 },
    },
  },
  devtools: { enabled: true },

  app: {
    head: {
      titleTemplate: '%s · Bureau Carole Calvez',
      meta: [{ name: 'description', content: 'Recherche, Création et Scénographie olfactive' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    /** URL interne de Strapi, utilisée par le proxy Nitro — NUXT_STRAPI_URL */
    strapiUrl: 'http://localhost:1337',
    /** Token read-only Strapi, jamais exposé au navigateur — NUXT_STRAPI_TOKEN */
    strapiToken: '',
    /** Sert les fixtures de `server/mocks` au lieu d'appeler Strapi — NUXT_STRAPI_MOCK */
    strapiMock: true,
    /** Verrou temporaire par mot de passe — NUXT_SITE_LOCK_ENABLED / NUXT_SITE_LOCK_PASSWORD */
    siteLock: {
      enabled: false,
      password: '',
    },
    /** Carnet Infomaniak (CardDAV) recevant les inscrits à la newsletter — NUXT_CONTACTS_URL / _USER / _PASSWORD */
    contacts: {
      url: '',
      user: '',
      password: '',
    },
    public: {
      /** URL publique des médias Strapi (/uploads) — NUXT_PUBLIC_CMS_URL */
      cmsUrl: 'http://localhost:1337',
    },
  },
  compatibilityDate: '2025-07-15',

  vite: {
    plugins: [tailwindcss()],
  },

  eslint: {
    config: { stylistic: true },
  },

  /** Polices auto-hébergées (@font-face dans assets/css/fonts.css) : aucun fournisseur distant. */
  fonts: {
    defaults: {
      weights: [400],
      styles: ['normal', 'italic'],
    },
    providers: { google: false, googleicons: false, bunny: false, fontshare: false, fontsource: false, adobe: false },
  },

  /**
   * Français par défaut sans préfixe (/projets), anglais sous /en (/en/projets).
   * La langue est transmise à Strapi (`locale`) par `useStrapi`.
   */
  i18n: {
    locales: [
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
      { code: 'en', language: 'en-GB', name: 'English', file: 'en.json' },
    ],
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
  },
})
