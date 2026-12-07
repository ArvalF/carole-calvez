---
name: "Nuxt Strapi Front"
description: "Utiliser lors de la création ou évolution d'un front Nuxt 4 alimenté par Strapi 5 : fetch typé, proxy serveur, dynamic zones, images responsives, SEO, navigation et types de contenu."
applyTo:
  - "frontend/**"
  - "backend/src/**"
  - "backend/config/**"
---

# Intégration Nuxt 4 + Strapi 5

## Principes

- Tout accès à Strapi passe par un composable `useStrapi*` ou par un proxy Nitro côté serveur. Ne pas utiliser `$fetch`, `useFetch` ou `useAsyncData` directement vers le CMS depuis une page ou un composant.
- Toute image CMS passe par `<StrapiImage>` et `useStrapiMedia()`. Ne jamais construire `baseUrl + media.url` dans un template.
- Chaque bloc identifié par `__component` possède un composant Vue dédié enregistré dans un registre unique.
- Le CMS pilote le contenu, le code pilote la présentation.
- Les pages restent fines : récupérer, mapper vers un view-model, puis rendre via des composants de présentation.
- Ne pas utiliser `any`; utiliser des types explicites ou `unknown` avec des gardes de type.

## Structure

- `frontend/app/composables/useStrapi.ts` : accès typés au CMS.
- `frontend/app/composables/useStrapiMedia.ts` : résolution des URL et formats.
- `frontend/app/composables/useStrapiSeo.ts` : métadonnées.
- `frontend/app/components/Strapi/Image.vue` : composant `<StrapiImage>`.
- `frontend/app/components/Strapi/Blocks.vue` : rendu des dynamic zones.
- `frontend/app/utils/strapi-blocks.ts` : registre des blocs du projet.
- `frontend/app/types/` ou `shared/types/` : types des content-types.

Une logique réutilisable entre dépôts peut être déplacée dans un layer Nuxt `layers/strapi`.

## Configuration

- Ne jamais placer le token Strapi dans `runtimeConfig.public` ou dans du code navigateur.
- Conserver `NUXT_STRAPI_URL` côté serveur, `NUXT_STRAPI_TOKEN` comme secret et `NUXT_PUBLIC_CMS_URL` ou `NUXT_PUBLIC_STRAPI_MEDIA_URL` pour les médias publics.
- Ne pas lire `process.env` dans les composants ou composables applicatifs.
- Conserver un `.env.example` versionné. `.env*` réels sont ignorés par Git.
- Pour un proxy externe, utiliser une liste blanche des endpoints autorisés.

## Récupération des données

Fournir les fonctions suivantes :

```ts
useStrapiCollection<T>(collection: string, query?: StrapiQuery, key?: string)
useStrapiBySlug<T>(collection: string, slug: string, query?: StrapiQuery)
useStrapiSingle<T>(single: string, query?: StrapiQuery)
```

Règles :

- Fournir une `key` stable et unique à chaque requête. Ne pas réutiliser une clé pour des paramètres `populate` différents.
- Utiliser un `populate` explicite et minimal. Ne pas utiliser `populate=*` profondément en production.
- Utiliser `fields` pour limiter les listes.
- Effectuer les tris, filtres et paginations côté Strapi.
- Utiliser un champ `uid` ou `slug` Strapi pour les routes. Ne pas dériver un slug depuis le titre au runtime.
- Traiter `error` avec `createError`. Créer une page `error.vue` personnalisée.
- Ne pas utiliser `console.log` dans une computed.
- Sérialiser les requêtes au format `qs` attendu par Strapi, par exemple `filters[slug][$eq]=...`.

## Types Strapi 5

```ts
export interface StrapiDocument {
  id: number
  documentId: string
  createdAt: string
  updatedAt: string
  publishedAt: string | null
  locale?: string
}

export interface StrapiMediaFormat {
  name: string
  url: string
  width: number
  height: number
  size: number
  mime: string
  ext: string
  hash: string
}

export interface StrapiMedia {
  id: number
  documentId: string
  url: string
  mime: string
  width: number
  height: number
  alternativeText: string | null
  caption: string | null
  formats: Partial<Record<string, StrapiMediaFormat>> | null
}

export interface StrapiResponse<T> {
  data: T
  meta: {
    pagination?: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
}

export interface StrapiBlockBase {
  id: number
  __component: string
}
```

- Les réponses Strapi 5 sont aplaties. Ne pas utiliser `attributes` ni les types de la v4.
- Utiliser `documentId` comme identifiant fonctionnel lorsqu'il est disponible.
- Chaque content-type possède son type dans `shared/types/content.ts` ou `frontend/app/types/`.
- Éliminer les types dupliqués et les re-exports inutiles.

## View-model

Les composants de présentation ne connaissent pas le format Strapi. Mapper les données dans une fonction pure :

```ts
export const toCardItem = (project: Projet): CardItem => ({
  id: project.documentId,
  title: project.titre,
  subtitle: [project.location, project.date].filter(Boolean).join(', '),
  image: project.couverture ?? null,
  to: `/projets/${project.slug}`,
})
```

Transmettre l'objet `StrapiMedia` complet à l'affichage, pas une URL pré-calculée.

## Médias Strapi

Strapi peut fournir `thumbnail`, `small`, `medium`, `large` et des formats personnalisés.

- Ne jamais supposer qu'un format existe. Lire `media.formats` dynamiquement et prévoir un repli vers l'original.
- Les URL peuvent être relatives avec un provider local ou absolues avec S3/CDN. Les normaliser dans `useStrapiMedia()`.
- Construire le `srcset` à partir des variantes réellement présentes, triées par largeur.
- Ne pas utiliser seul le provider Strapi de `@nuxt/image`: les formats absents et certaines URL distantes peuvent être mal gérés.

`<StrapiImage>` doit recevoir `media`, `format`, `sizes` et `priority`. Elle pose toujours `width`, `height`, `alt`, `loading`, `fetchpriority` et `decoding`. `priority` doit être limité à l'image LCP de la page.

## Dynamic zones

```ts
import { defineAsyncComponent, type Component } from 'vue'

export const blockRegistry: Record<string, Component> = {
  'shared.rich-text': defineAsyncComponent(() => import('~/components/blocks/RichText.vue')),
  'shared.media': defineAsyncComponent(() => import('~/components/blocks/Media.vue')),
}
```

- Chaque bloc reçoit une seule prop `block`, typée.
- Un bloc inconnu est ignoré en production.
- Émettre un warning en développement pour les composants non enregistrés.
- Pour Markdown, désactiver le HTML non fiable ou sanitiser avant `v-html`.
- Pour les champs Blocks JSON de Strapi 5, utiliser un renderer Vue typé ou `vue-strapi-blocks-renderer`.

## SEO

- Ajouter un composant Strapi `shared.seo` aux content-types navigables : titre, description, image de partage et indexation.
- Centraliser les métadonnées dans `useStrapiSeo()` avec `useSeoMeta`.
- Construire l'image OG à partir du média complet avec un format `large` et une URL absolue.
- Utiliser `useSchemaOrg` ou `nuxt-schema-org` pour les données structurées.
- Générer le sitemap à partir des slugs récupérés depuis Strapi.
- Centraliser les données globales dans un single type `global` ou `app.config.ts`.

## Navigation

- Construire la navigation depuis Strapi lorsqu'elle est éditable.
- Effectuer un seul fetch de navigation dans le layout avec une clé dédiée comme `strapi:navigation`.
- Partager les données desktop/mobile dans les mêmes composants et helpers.
- Conserver les entrées fixes dans un tableau typé seulement si elles ne doivent pas être éditables.

## Mise en page

- Utiliser les layouts Nuxt pour les structures réutilisables.
- Choisir un layout avec `definePageMeta({ layout: '...' })`, pas avec une regex sur `route.path`.
- Utiliser les tokens CSS de layout pour les largeurs et gutters.
- Utiliser VueUse pour observer les éléments et nettoyer automatiquement les événements.

## Côté Strapi

- Définir les champs éditoriaux comme `slug` UID, `seo`, médias, champs requis et dates de tri.
- Autoriser le rôle Public uniquement en lecture sur les endpoints réellement publics.
- Activer « Responsive friendly upload » et adapter les breakpoints.
- Rendre `alternativeText` obligatoire lors de la publication.
- Limiter le CORS aux domaines du front.
- Purger le cache Nitro lors des publications ou mises à jour via un webhook protégé.

## Procédure page/content-type

1. Vérifier ou créer le content-type avec slug, SEO, médias et permissions.
2. Ajouter le type dans `shared/types/content.ts` ou `frontend/app/types/`.
3. Écrire le `populate` minimal et les `fields` nécessaires.
4. Récupérer via `useStrapiBySlug` ou `useStrapiCollection`, puis mapper vers les composants de présentation.
5. Ajouter `<StrapiImage>` avec le format et les `sizes` adaptés.
6. Ajouter les nouveaux blocs au registre et à l'union typée.
7. Appliquer `useStrapiSeo` avec des valeurs de repli.
8. Contrôler le lint, les types, l'accessibilité, les performances et les instructions qualité.

## Anti-patterns

- `$fetch` ou `useFetch` direct vers Strapi depuis une page.
- URL construite avec `baseUrl + photo.url`.
- `formats.large.url` sans repli.
- Charger toute une collection puis rechercher par titre transformé en slug.
- Réutiliser une clé pour des requêtes avec des paramètres différents.
- `any`, types Strapi v4, `v-html` non sanitizé ou code mort commenté.
