---
name: "Nuxt Tailwind Theme"
description: "Utiliser lors de toute création ou modification du thème, du CSS, des composants Nuxt/Vue ou des pages du front. Centralise les styles Tailwind v4/Nuxt UI dans tokens.css et app.config.ts."
applyTo:
  - "frontend/nuxt.config.ts"
  - "frontend/app/**"
---

# Thème centralisé Nuxt 4 + Tailwind v4

## Architecture obligatoire

Toute la charte graphique doit tenir dans deux fichiers :

1. `frontend/app/assets/css/tokens.css` : palettes, polices, typographie, espacements, conteneurs, breakpoints, easing et animations via `@theme`.
2. `frontend/app/app.config.ts` : rôles Nuxt UI (`primary`, `neutral`, composants) et constantes transverses du projet.

Le fichier `frontend/app/assets/css/main.css` est un point d'entrée stable : imports puis `base.css`. Ne dupliquer ni redéfinir la charte dans les composants.

## Règles Tailwind CSS

- Utiliser uniquement des classes sémantiques ou issues des tokens : `bg-default`, `text-muted`, `text-primary`, `font-display`, `px-gutter`, `max-w-content`.
- Interdire les couleurs Tailwind génériques répétées dans les composants : `text-gray-300`, `bg-black`, `border-slate-*`, `#hex` et équivalents.
- Interdire les valeurs arbitraires reproductibles : `text-[0.65rem]`, `md:pl-71`, `max-h-[450px]`. Les transformer en tokens nommés.
- Définir les palettes avec `@theme static` dans `tokens.css`. Les tokens utilisant une autre variable doivent être déclarés dans `@theme inline`.
- Chaque palette Nuxt UI doit contenir les niveaux `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`, `950`.
- Ne pas définir `--color-primary` dans `@theme` : mapper une palette `brand` via `app.config.ts` si Nuxt UI est installé.
- Ne pas utiliser `tailwind.config.ts` ni `@nuxtjs/tailwindcss`. Pour Nuxt UI 4, utiliser l'intégration Nuxt UI avec Tailwind 4.

## Main CSS attendu

```css
@import "tailwindcss";
@import "@nuxt/ui"; /* uniquement lorsque @nuxt/ui est installé */
@import "./tokens.css";
@import "./base.css";
```

## Tokens bruts

Dans `@theme static`, nommer les familles CSS ainsi :

- `--font-sans` et `--font-display` créent `font-sans` et `font-display`.
- `--color-brand-*` crée les utilitaires `bg-brand-*`, `text-brand-*` et `border-brand-*`.
- `--text-*` crée les classes `text-*`.
- `--spacing-gutter`, `--spacing-aside` créent les utilitaires d'espacement correspondants.
- `--container-content`, `--container-prose` créent `max-w-content`, `max-w-prose`.
- `--breakpoint-*` crée les variantes responsives.
- `--ease-*` et `--animate-*` créent les utilitaires de mouvement.

Un changement de police, couleur, rayon, densité, marge ou largeur doit être réalisé dans `tokens.css` ou `app.config.ts`, jamais en modifiant les composants.

## Rôles sémantiques

Utiliser les rôles suivants :

- Texte : `text-default`, `text-muted`, `text-dimmed`, `text-highlighted`, `text-inverted`.
- Fonds : `bg-default`, `bg-muted`, `bg-elevated`, `bg-accented`, `bg-inverted`.
- Bordures : `border-default`, `border-muted`, `border-accented`, `border-inverted`.
- Marque : `text-primary`, `bg-primary`, `ring-primary`.
- Rayon : `rounded-(--ui-radius)` ou les variantes Nuxt UI.
- Variables arbitraires autorisées uniquement pour des variables CSS existantes : `bg-(--ui-bg)`.

Dans `:root` et `.dark` si le mode sombre existe, définir séparément les rôles comme `--ui-bg`, `--ui-text`, `--ui-text-muted` et `--ui-radius`.

Ne jamais utiliser `dark:text-*` ou `dark:bg-*` pour du thème de couleur : les variations doivent venir des rôles CSS.

## app.config.ts

En présence de Nuxt UI :

```ts
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'brand',
      secondary: 'sky',
      neutral: 'stone',
    },
  },
  site: {
    name: 'Carole',
  },
})
```

Pour déclarer un nouveau rôle Nuxt UI, l'ajouter dans `nuxt.config.ts` sous `ui.theme.colors`, puis le mapper dans `app.config.ts`. Les valeurs par défaut réutilisables des composants maison peuvent aussi être centralisées dans `app.config.ts`.

## Nuxt UI

- Préférer les composants Nuxt UI lorsqu'ils correspondent au besoin (`UButton`, `UCard`, `UInput`, etc.).
- Centraliser les variantes globales dans `app.config.ts` via `ui.button`, `ui.card`, etc.
- Ne pas ajouter de classes Tailwind conflictuelles sur une primitive Nuxt UI sans justification.
- Si le mode sombre n'est pas requis : désactiver `ui.colorMode` dans `nuxt.config.ts` et ne pas définir `.dark`.

## Composants maison

Pour un composant réutilisable avec plusieurs apparences, utiliser `tailwind-variants` (`tv`) avec des slots et des variantes nommées. Ne pas empiler des `:class` conditionnels pour représenter une variante complète.

Les classes du composant doivent provenir des tokens ou des rôles sémantiques, jamais de valeurs matérielles ou de couleurs Tailwind nommées.

## Typographie riche

- Si Strapi fournit du markdown, utiliser le plugin `$md` existant.
- Avec `@tailwindcss/typography`, charger le plugin dans `main.css` et mapper les variables `--tw-prose-*` sur les rôles `--ui-*` dans `base.css`.
- Charger les polices avec `@nuxt/fonts`, sans balises Google directes.
- Ne déclarer que les graisses réellement utilisées.

## Mouvement et accessibilité

- Définir les durées et easing dans les tokens : `duration-500 ease-soft`.
- Configurer les transitions de page globalement avec `app.pageTransition` dans `nuxt.config.ts`, pas avec des composants `<Transition>` dupliqués.
- Ajouter dans `base.css` une règle `prefers-reduced-motion` réduisant toute animation et transition.
- Vérifier le contraste WCAG AA : 4,5:1 pour le texte courant et 3:1 pour les grands textes.

## Contrôle avant livraison

Exécuter une recherche sur les fichiers modifiés sous `frontend/app` :

```bash
rg -n "(gray|black|white|zinc|slate|stone)-[0-9]|#[0-9a-fA-F]{3,8}|text-\\[[^]]+\\]|\\b(md:|lg:|xl:)?(p|m|pl|pr|pt|pb|max-h|max-w)-\\[" frontend/app
```

Cette recherche doit idéalement ne rien retourner. Toute occurrence restante doit devenir un token ou un rôle sémantique.

## Projet Carole

- Respecter la structure existante de Nuxt 4 : composants dans `frontend/app/components`, pages dans `frontend/app/pages`, CSS dans `frontend/app/assets/css`.
- Conserver les intégrations existantes : `useStrapi`, `$md`, `NUXT_PUBLIC_CMS_URL` et les types Strapi.
- Ne pas déplacer, supprimer ou contourner le composable `useStrapi` lors d'une modification graphique.
