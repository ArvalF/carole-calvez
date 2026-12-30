# Carole

Site vitrine : **Strapi 5** (CMS headless) + **Nuxt 4** (front) + **Tailwind CSS 4**.

```
carole/
├── backend/    Strapi 5.64 (TypeScript, SQLite en dev) → http://localhost:1337
└── frontend/   Nuxt 4.7 + Tailwind 4 (plugin Vite)    → http://localhost:3000
```

## Prérequis

- Node **24 LTS** (Nuxt 4.7 exige `^22.22.3 || ^24.15.0`) — un `.nvmrc` est fourni : `nvm use`

## Installation

```bash
nvm use
npm run install:all
```

> npm 11 ne lance pas automatiquement certains scripts d'installation. Si Strapi plante au
> démarrage à cause de `better-sqlite3`, lancer : `npm --prefix backend rebuild better-sqlite3`.

## Développement

```bash
npm run dev            # lance Strapi + Nuxt en parallèle
npm run dev:backend    # Strapi seul
npm run dev:frontend   # Nuxt seul
```

Au démarrage, Strapi (`backend/src/bootstrap/`) :
- donne au rôle **Public** l'accès en lecture à tous les types ci-dessous (`permissions.ts`) ;
- pose les libellés français et les aides de saisie de l'admin (`admin-config.ts`) — seuls les libellés
  non personnalisés sont touchés, les réglages faits via « Configurer la vue » sont conservés ;
- importe **une seule fois** le contenu de maquette en FR et EN (`seed.ts`, données `backend/database/seed/content*.json`
  et images `backend/database/seed/files/`) si aucun projet n'existe. `SEED_FORCE=true` pour le rejouer,
  `SEED_RESET=true` pour **tout supprimer** puis réimporter (à ne lancer qu'une fois, sur une base de dev).
  Lors d'un import forcé, les images de la médiathèque portant le même nom qu'un fichier de
  `backend/database/seed/files/` sont remplacées par ce fichier.

Créer ensuite le compte administrateur sur http://localhost:1337/admin.

### Langues (i18n)

Français (langue par défaut, URL sans préfixe : `/projets`) et anglais (`/en/projets`).

- **Strapi** : tous les types sont localisés (`backend/src/bootstrap/locales.ts` crée `fr` par défaut et `en`).
  Dans l'admin, la langue se choisit en haut à droite d'une entrée ; chaque langue se publie séparément.
  Champs communs aux deux langues : `slug`, `year`, `sortOrder`, `cover`, `enabled` (modifiés dans une langue, ils le sont dans l'autre).
  L'import initial crée la version anglaise à partir de `backend/database/seed/content.en.json` (le non-traduit reste en français).
- **Nuxt** : `@nuxtjs/i18n` (`strategy: prefix_except_default`). La langue est envoyée à Strapi (`locale`) par `useStrapi`,
  lue sur la route de la page. Libellés d'interface : `frontend/i18n/locales/{fr,en}.json`.
  Les liens internes (navigation, markdown `[texte](/projets)`) reçoivent automatiquement le préfixe `/en` : les saisir **sans** préfixe.
- Production : renseigner `NUXT_PUBLIC_I18N_BASE_URL` (URL du site) pour des liens `hreflang` / canonical absolus.

### Accès pour la saisie

Inviter chaque rédacteur via *Settings → Administration panel → Users → Invite new user* avec le rôle **Editor**.
Il reçoit par mail un lien pour choisir son mot de passe (`backend/src/bootstrap/admin-invitations.ts`). Si le mail n'arrive pas,
transmettre le lien affiché dans l'admin après la création ; la cause est dans les logs de Strapi (`[invitation]`).
Le contenu modifié n'apparaît sur le site qu'une fois **publié** (bouton *Publish*).

## Contenu

| Strapi | Type | Admin | Page Nuxt |
|---|---|---|---|
| `global` | single type | Paramètres du site | en-tête, menu, pied de page |
| `about` | single type | À propos | modale « À propos » |
| `announcement` | single type | Annonce | pop-up d'annonce |
| `home-page` | single type (blocs `home.*`) | Page d'accueil | `/` |
| `laboratory` | single type (blocs `laboratory.*`) | Page Laboratoire | `/laboratoire` |
| `projects-page` | single type | Page Réalisations | `/projets` (textes) |
| `conferences-page` | single type | Page Conférences | `/conferences` (textes) |
| `project` | collection (blocs `project.*`) | Projet | `/projets`, `/projets/[slug]` |
| `conference` | collection | Conférence | `/conferences` |

Composants : `shared.*` (link, figure, seo), `layout.*` (nav-item, credit), `about.*`, `home.*`, `project.*`, `laboratory.*`
(`backend/src/components/`), calqués sur les types de `frontend/shared/types/`.
Couverture de l'accueil (`home.hero`) : liste de duos d'images (`home.image-duo`), un duo est tiré au hasard dans le navigateur à chaque chargement.
Projets et conférences s'ordonnent par glisser-déposer (champ `sortOrder`, plugin `sortable-entries`) ; le front trie par `sortOrder` puis `year`.

Pour exposer un nouveau type au front : l'ajouter dans `backend/src/bootstrap/permissions.ts`
et dans la liste blanche `frontend/server/utils/cms-endpoints.ts`.

## Configuration

- `backend/.env` (généré, non versionné) — modèle : `backend/.env.example`
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_FROM` : envoi des mails (invitations, mot de passe oublié)
  - `PUBLIC_URL` (facultatif) : URL publique de Strapi pour les liens des mails ; par défaut `http://localhost:1337` en local et
    `https://strapi.bureaucarolecalvez.com` en production (`backend/config/server.ts`)
- `frontend/.env` — modèle commenté : `frontend/.env.example`
  - `NUXT_STRAPI_MOCK=true` (défaut) : le front sert les fixtures de `frontend/server/mocks` au lieu d'appeler Strapi ;
    `false` pour lire Strapi (réglage actuel de `frontend/.env`)
  - `NUXT_STRAPI_URL`, `NUXT_STRAPI_TOKEN` (serveur uniquement), `NUXT_PUBLIC_CMS_URL` (médias `/uploads`)
  - `NUXT_SITE_LOCK_ENABLED`, `NUXT_SITE_LOCK_PASSWORD` : verrou temporaire, voir ci-dessous
  - `NUXT_CONTACTS_URL`, `NUXT_CONTACTS_USER`, `NUXT_CONTACTS_PASSWORD` : carnet Infomaniak de la newsletter, voir ci-dessous

### Newsletter (carnet Infomaniak Contacts)

Le formulaire du pied de page ajoute chaque adresse à un carnet d'[Infomaniak Contacts](https://contacts.infomaniak.com), par CardDAV
(`frontend/server/api/newsletter.post.ts` et `frontend/server/utils/contacts.ts`). Une adresse déjà présente n'est ni dupliquée ni modifiée.

1. Dans Infomaniak Contacts, créer un carnet dédié (ex. « Newsletter »).
2. Sur https://config.infomaniak.com, choisir la synchronisation des contacts : noter l'identifiant (ex. `AB12345`) et générer un mot de passe d'application.
3. Lister les carnets pour trouver l'adresse du bon (le mot de passe est demandé) :

   ```bash
   curl -s -u AB12345 -X PROPFIND -H 'Depth: 1' https://sync.infomaniak.com/addressbooks/AB12345/ | grep -oE '(href|displayname)>[^<]+'
   ```

4. Remplir `frontend/.env` (sur le serveur : `/var/www/carole/frontend/.env`, puis `./deploy/restart.sh`) :

   ```bash
   NUXT_CONTACTS_URL=https://sync.infomaniak.com/addressbooks/AB12345/<carnet>
   NUXT_CONTACTS_USER=AB12345
   NUXT_CONTACTS_PASSWORD='mot-de-passe-d-application'
   ```

Si une inscription échoue, le visiteur est invité à réessayer et la cause est dans les logs du front (`[newsletter]`).
Contre les robots : champ piège, 10 inscriptions par heure et par visiteur, 100 par jour au total (`newsletter.post.ts`). Les compteurs
repartent à zéro à chaque relance du site.
Il n'y a ni mail de confirmation ni désinscription automatique : supprimer la fiche à la main sur demande.
La version statique GitHub Pages n'a pas de serveur : le formulaire n'y fonctionne pas.

### Verrou temporaire (site en développement)

Affiche « Interface en cours de développement » et demande un mot de passe avant tout accès au site
(`frontend/server/middleware/site-lock.ts`). Dans `frontend/.env` (sur le serveur : `/var/www/carole/frontend/.env`) :

```bash
NUXT_SITE_LOCK_ENABLED=true            # false pour ouvrir le site à tous
NUXT_SITE_LOCK_PASSWORD='mot-de-passe' # ne jamais l'écrire dans un fichier versionné
```

Puis relancer : `./deploy/restart.sh` sur le serveur (sans rebuild), ou `npm run dev` en local. Pour désactiver, mettre `false`
plutôt que supprimer la ligne (PM2 garderait l'ancienne valeur). L'accès est mémorisé 30 jours par navigateur ; changer le mot
de passe le redemande à tout le monde. Verrou actif sans mot de passe défini : personne n'entre.
Il ne protège ni l'API et les médias Strapi, ni la version statique GitHub Pages (`nuxt generate`).

## Déploiement du backend

À chaque push sur `main` qui touche `backend/`, le workflow `.github/workflows/dist-strapi.yml` compile Strapi et publie
la branche **`dist-strapi`** : fichiers de `backend/` à la racine + `dist/` compilé. Ne pas modifier cette branche à la main.

Sur le serveur (dossier cloné sur `dist-strapi`, avec son propre `.env`) : `git pull && npm ci`, puis `NODE_ENV=production npm run start`.
Ne pas y lancer `npm run build`. `.env`, `.tmp/` (base SQLite) et `public/uploads/` ne sont pas versionnés : à sauvegarder.

## Déploiement du frontend

Serveur Debian/Ubuntu, avec PM2 (process `carole-frontend`, port 3001) derrière Nginx. Scripts dans `frontend/deploy/`.
Strapi est hébergé séparément (`https://strapi.bureaucarolecalvez.com`, valeur par défaut de `setup.sh`) ; son URL se change
ensuite dans `/var/www/carole/frontend/.env` : `NUXT_STRAPI_URL` (données) et `NUXT_PUBLIC_CMS_URL` (images), puis `./deploy/restart.sh`.

**Première installation** — DNS du domaine déjà pointé sur le serveur, Strapi démarré. (Si le dépôt devient privé :
clé SSH du serveur en *Deploy key* et `REPO_URL=git@github.com:ArvalF/carole-calvez.git`.) Copier `setup.sh` sur le serveur puis, avec un utilisateur ayant sudo (pas root) :

```bash
./setup.sh
```

Domaine par défaut : `bureaucarolecalvez.com` (autre domaine : `DOMAIN=... ./setup.sh`).

Le script installe Nginx, certbot, Node (nvm) et PM2, clone le dépôt dans `/var/www/carole`, crée `frontend/.env`,
construit et lance le site, puis configure le démarrage automatique et HTTPS.

**Déployer une modification** — `git push` sur `main`, puis sur le serveur, depuis le clone du dépôt :

```bash
/home/ubuntu/carole-calvez/frontend/deploy/redeploy.sh
```

Le code est mis à jour et construit dans le clone, puis le build est placé dans `/var/www/carole/frontend`, qui contient
le `.env` (aucun `.env` n'est nécessaire dans le clone), `releases/` et `current`. Autre dossier : `DEPLOY_DIR=... ./deploy/redeploy.sh`.

Sans `sh` ni `sudo` devant. Le script récupère le code, construit le site et le relance ; inutile de refaire `setup.sh` ou `git pull`.
L'utilisateur doit pouvoir écrire dans `/var/www/carole/frontend` et être celui qui a lancé PM2. Les modifications locales du clone sont perdues.

**Autres commandes**, depuis `/home/ubuntu/carole-calvez/frontend` :

| Besoin | Commande |
|---|---|
| Relancer (après modification de `.env`) | `./deploy/restart.sh` |
| État / logs | `pm2 status` / `pm2 logs carole-frontend` |
| Revenir en arrière | `ln -sfn releases/<version> /var/www/carole/frontend/current && ./deploy/restart.sh` |

Le build ne touche pas au site en ligne : s'il échoue, l'ancienne version reste servie. Les 3 dernières versions sont
gardées dans `/var/www/carole/frontend/releases/`. La relance coupe le site environ une seconde.

## Front

Pages : `/` (home en dynamic zone), `/projets`, `/projets/[slug]`, `/conferences`, `/laboratoire`.
« À propos » est une modale (pas une page) ouverte depuis la navigation ; la pop-up d'annonce s'affiche à l'arrivée sur le site, puis à nouveau
après le délai réglé dans Strapi (`repeatDelayHours`, 24 h par défaut) ou dès qu'une nouvelle version est publiée.

- **Accès CMS** : toujours via le proxy Nitro `server/api/cms/[...path].get.ts` (liste blanche `server/utils/cms-endpoints.ts`, cache 60 s)
  et les composables `useStrapiSingle` / `useStrapiCollection` / `useStrapiBySlug` (`app/composables/useStrapi.ts`).
- **Cache** : uniquement dans le proxy CMS, 60 s, en production : un contenu publié apparaît au plus tard une minute après. Ne pas
  ajouter de `routeRules` `swr` sur les pages : les caches s'empilent et l'ancien contenu reste servi. Si Strapi est en panne, le
  dernier contenu connu est servi.
- **Types Strapi attendus** : `frontend/shared/types/` (`strapi.ts` génériques, `global.ts` global/about/announcement,
  `content.ts` projects/conferences, `blocks.ts` blocs `home.*`, `project.ts`, `laboratory.ts`, `projects-page.ts`, `conferences.ts`).
- **Mocks** : `frontend/server/mocks/` (même format de réponse que Strapi 5), images dans `frontend/public/mock/uploads`.
- **Dynamic zones** : registres `app/utils/strapi-blocks.ts` (home), `project-blocks.ts`, `laboratory-blocks.ts`, rendus par `<StrapiBlocks>`.
- **Images** : `<StrapiImage>` + `useStrapiMedia()` (formats Strapi lus dynamiquement, `srcset`, repli sur l'original).
- **Thème** : `app/assets/css/tokens.css` (+ `tokens-<page>.css`), relevés sur la maquette Figma (desktop 1512 / mobile 402, bascule `lg`).
- **Polices** : EB Garamond (Google, via `@nuxt/fonts`). ABC Areal, ABC Gramercy Display et Swiss 721 Extended sont sous licence :
  déposer les `.woff2` dans `frontend/public/fonts/` pour remplacer les polices de repli.
- `app/plugins/markdown.ts` : `$md` / `$mdInline` (HTML brut désactivé).
