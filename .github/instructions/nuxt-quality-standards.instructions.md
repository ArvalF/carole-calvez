---
name: "Nuxt Quality Standards"
description: "Utiliser lors de la création, la revue ou l'évolution de tout code Nuxt 4 : TypeScript, lint, données, performance, accessibilité, SEO, sécurité, tests, CI/CD et documentation."
applyTo:
  - "frontend/**"
  - ".github/**"
  - "package.json"
  - "README.md"
  - ".nvmrc"
---

# Standards qualité — Nuxt 4

Ces règles sont obligatoires pour toute modification du projet front. Elles complètent les instructions dédiées à Nuxt/Strapi et au thème Tailwind.

## Socle technique

- Utiliser Nuxt 4, sa structure `app/`, `server/`, `shared/` et ses layers éventuels.
- Conserver une version Node LTS dans `.nvmrc` et `package.json.engines`.
- Utiliser un seul gestionnaire de paquets et versionner son lockfile. Préférer pnpm pour un nouveau projet.
- Installer uniquement les modules utilisés. Ne pas combiner `@nuxtjs/tailwindcss` avec Tailwind 4 ou Nuxt UI 4.
- Ne désactiver le SSR en développement ni alterner son comportement entre dev et production.
- Définir explicitement les stratégies de rendu avec `routeRules` : `prerender` pour le statique, `swr` ou ISR pour le CMS et `ssr: false` uniquement pour une zone privée réellement impossible côté serveur.

## TypeScript et conventions

- Tout composant utilise `<script setup lang="ts">`.
- Interdire `lang="js"`, `any` et les assertions arbitraires destinées à masquer une erreur de type.
- Utiliser `unknown` avec des gardes de type lorsque le format d'une valeur est incertain.
- Typer les props avec `defineProps<{ ... }>()` et `withDefaults`, les événements avec `defineEmits<{ ... }>()` et le v-model avec `defineModel` lorsqu'il est pertinent.
- Les composants utilisent `PascalCase`; les dossiers peuvent servir de préfixe, par exemple `components/Header/Mobile.vue` produit `<HeaderMobile>`.
- Les composables commencent par `use`, les utilitaires ont des fonctions nommées en `camelCase` et sans effets de bord cachés.
- Ne pas réimporter les APIs Nuxt/Vue auto-importées ni les composants de `components/` sans nécessité explicite.
- Placer les types partagés client/serveur dans `shared/types/` et les importer avec `#shared/...` lorsqu'ils sont dans un layer.
- Supprimer les fichiers morts, brouillons, blocs commentés, fichiers `recover/` ou copies temporaires.
- Ne pas committer de `console.log`; autoriser uniquement `console.warn` et `console.error` si nécessaire.

## Lint et format

- Utiliser `@nuxt/eslint` avec sa configuration flat ou Prettier, mais pas les deux formats concurrents.
- Conserver les scripts `dev`, `build`, `generate`, `preview`, `lint`, `lint:fix`, `typecheck`, `test` et `postinstall`.
- Préparer les hooks de pre-commit avec `simple-git-hooks` et `lint-staged` pour lint/format les fichiers modifiés.
- Respecter les commits conventionnels : `feat:`, `fix:`, `chore:`, etc.

## Composants

- Une responsabilité par composant. Au-delà d'environ 200 lignes ou de trois responsabilités distinctes, découper.
- Séparer les composants de présentation, sans accès réseau ni transformation de format CMS, des conteneurs/pages qui récupèrent et adaptent les données.
- Ne pas dupliquer le même contenu desktop/mobile.
- Partager les gabarits via les layouts Nuxt et les slots nommés/scoped slots lorsque nécessaire.
- Choisir un layout avec `definePageMeta({ layout: '...' })`, pas avec une regex sur `route.path`.
- Extraire une logique réutilisable dans un composable.
- Utiliser VueUse pour les événements DOM, le redimensionnement, les clics externes ou les breakpoints afin de bénéficier du nettoyage automatique.
- Ne pas placer de constante métier dans les templates : coordonnées, réseaux sociaux et textes légaux viennent du CMS ou de `app.config.ts`.
- Hydrater tardivement les composants lourds hors écran avec `Lazy*` ou une stratégie `hydrate-on-*`.
- Importer les plugins tiers lourds depuis un composant `.client.ts` ou un composant lazy uniquement lorsqu'ils sont nécessaires.

## Data fetching

- Utiliser `useFetch` ou `useAsyncData` pour les données nécessaires au rendu SSR. `$fetch` est réservé aux actions événementielles et aux handlers serveur.
- Toute requête porte une `key` explicite, stable et unique. Deux paramètres ou deux requêtes ne peuvent pas partager la même clé.
- Réduire les payloads avec `fields`, `pick`, `transform` et `deep: false` lorsque ces options sont disponibles.
- Traiter systématiquement `error`, `pending` et les états vides.
- Pour une ressource absente, utiliser `createError({ statusCode: 404, fatal: true })` et une page `error.vue` personnalisée.
- Pour du contenu secondaire hors écran, utiliser `lazy: true` avec un état de chargement approprié.
- Les secrets restent dans `runtimeConfig` privé ou dans les variables serveur. Le navigateur passe par les routes `server/api/*`.
- Valider `route.params.slug` et les autres paramètres avant une requête.

## Performance

Cibles mobiles : LCP inférieur à 2,5 s, INP inférieur à 200 ms, CLS inférieur à 0,1 et score Lighthouse Performance supérieur ou égal à 90.

- Les images utilisent `width`, `height`, `sizes`, `loading="lazy"` sauf pour l'image LCP, qui utilise `priority` ou `fetchpriority="high"`.
- Fournir des formats WebP/AVIF uniquement lorsqu'un provider les produit réellement.
- Utiliser `<ClientOnly>` uniquement pour du code réellement dépendant du navigateur et conserver un fallback de taille équivalente pour éviter le CLS.
- Charger les polices avec `@nuxt/fonts`, avec `font-display: swap` et des fallbacks cohérents.
- Préférer CSS, Grid, `aspect-ratio`, `object-fit` et les container queries aux calculs JS de dimensions.
- Ne pas afficher d'animation d'introduction qui retarde le contenu pendant plus d'une seconde.
- Exécuter `npx nuxi analyze` avant une release majeure.
- Utiliser `@nuxt/hints` ou Nuxt DevTools en développement pour surveiller l'hydratation et le poids des bundles.

## Accessibilité

Le niveau RGAA/WCAG 2.2 AA est bloquant :

- Une seule balise `<h1>` par page, avec une hiérarchie de titres cohérente.
- Conserver `<header>`, `<nav>`, `<main>` et `<footer>` dans une structure sémantique valide.
- Conserver `lang="fr"` sur `<html>`.
- Toute image informative possède un `alt` pertinent issu de Strapi. Une image décorative utilise `alt=""`, jamais un texte générique comme « photo ».
- Un lien externe avec `target="_blank"` utilise `rel="noopener noreferrer"` et indique clairement l'ouverture dans un nouvel onglet.
- Les éléments interactifs utilisent `<button>`, `<a>` ou `<NuxtLink>`; ne pas placer `@click` sur une `<div>` ou une `<img>`.
- Assurer un focus visible avec `focus-visible:ring-2 ring-primary` ou une alternative équivalente.
- Les menus exposent `aria-expanded`, `aria-controls`, se ferment avec Échap et piègent ou délèguent correctement le focus.
- Tout champ dispose d'un `<label>` associé. Les erreurs sont reliées avec `aria-describedby`.
- Les formulaires doivent être réellement soumis à une route serveur validée et protégée contre le spam.
- Les carrousels supportent la pause au survol et au focus, avec des boutons nommés.
- Respecter `prefers-reduced-motion` et contrôler les contrastes AA.
- Vérifier les pages avec `@axe-core/playwright`, axe DevTools et un test clavier manuel.

## SEO

- Utiliser `useSeoMeta` sur chaque page avec title, description, Open Graph et Twitter.
- Configurer `titleTemplate: '%s · NomDuSite'` dans `nuxt.config.ts` afin de ne pas écraser tous les titres avec une valeur fixe.
- Configurer `site` avec URL, nom et locale par défaut.
- Générer le sitemap depuis les slugs du CMS et produire `robots.txt` depuis un module ou une route générée, jamais avec un fichier statique concurrent.
- Utiliser des URLs canoniques et des slugs stables issus d'un champ `uid` Strapi.
- Mettre en place une redirection 301 lorsqu'un slug change.
- Utiliser `useSchemaOrg` pour Organization/LocalBusiness, WebPage, Article et BreadcrumbList.
- Les images OG sont absolues et idéalement en 1200×630.

## Sécurité

- Ne jamais utiliser `v-html` sur du Markdown ou HTML non sanitizé. Désactiver le HTML dans Markdown ou utiliser DOMPurify.
- Ajouter les en-têtes de sécurité nécessaires avec `nuxt-security` ou une configuration équivalente : CSP, HSTS, X-Frame-Options et limitation des routes serveur lorsque pertinent.
- Ne jamais committer de secret ou de fichier `.env*` réel.
- Valider les entrées serveur avec Zod via `getValidatedQuery`, `readValidatedBody` ou une validation équivalente.
- Utiliser une liste blanche pour tout proxy vers une API externe.
- Exécuter `npm audit` ou `pnpm audit` en CI et tenir les dépendances à jour avec Renovate ou Dependabot.

## Tests

- Vitest pour les utilitaires purs, mappers et fonctions comme `pick` des médias.
- `@nuxt/test-utils` avec `mountSuspended` pour les composants de bloc, la navigation et `<StrapiImage>` avec ses différents formats.
- Playwright pour les parcours principaux, en commençant par accueil → détail → contact.
- Ajouter `@axe-core/playwright` à l'E2E pour les vérifications d'accessibilité.
- Conserver les fixtures Strapi comme réponses JSON réalistes dans `tests/fixtures/`.

## CI/CD

Pipeline minimal sur chaque PR :

- Installer avec `pnpm install --frozen-lockfile`.
- Exécuter lint, typecheck, tests puis build.
- Construire en CI ou dans une image Docker multi-stage, jamais directement sur le serveur de production.
- Déployer `.output/` avec un nom d'application cohérent dans tous les scripts et workflows.
- Utiliser PM2 en cluster ou `node .output/server/index.mjs` derrière HTTPS/Nginx avec compression et cache long sur `/_nuxt/*`.
- Fournir les variables de production depuis un gestionnaire de secrets, pas depuis un fichier committé.
- Prévoir healthcheck, conservation de N-1 et rollback.
- Revalider ou purger le cache lors des webhooks Strapi.

## Documentation

- Maintenir un `README.md` décrivant prérequis, variables d'environnement, commandes, architecture, ajout d'un content-type et déploiement.
- Maintenir un `.env.example` complet et commenté.
- Conserver `AGENTS.md` ou `CLAUDE.md` à la racine pour référencer les conventions du dépôt et ses instructions spécifiques.

## Checklist avant merge

- [ ] `pnpm lint && pnpm typecheck && pnpm test && pnpm build` passe.
- [ ] Aucun `any`, `console.log`, fichier brouillon ou bloc commenté mort.
- [ ] Aucun accès direct à Strapi depuis le navigateur ni URL CMS construite dans un composant.
- [ ] Aucun format `formats.x.url` utilisé sans repli via `useStrapiMedia`.
- [ ] Toutes les images ont `alt`, `width`, `height`, `sizes` et le bon chargement.
- [ ] Toutes les clés de requête sont uniques et les erreurs/404 sont gérées.
- [ ] Navigation clavier, focus, contraste, titres et landmarks sont validés.
- [ ] Le SEO est renseigné et la page est présente dans le sitemap.
- [ ] Lighthouse mobile atteint au minimum 90 en performance et les scores clés d'accessibilité/SEO sont vérifiés.
