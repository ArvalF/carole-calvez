import fs from 'node:fs';
import path from 'node:path';
import type { Core } from '@strapi/strapi';
import { DEFAULT_LOCALE } from './locales';

/**
 * Import initial du contenu de maquette, en français et en anglais.
 *
 * - `database/seed/content.json` : contenu français (langue par défaut) ;
 * - `database/seed/content.en.json` : traductions anglaises, fusionnées sur le français
 *   (objets fusionnés champ à champ, tableaux élément par élément) — ce qui n'est pas traduit reste en français ;
 * - `database/seed/files/` : médias téléversés dans la médiathèque.
 *
 * Exécuté une seule fois (drapeau dans le core store), et jamais si la base contient déjà des projets.
 * - `SEED_FORCE=true` : rejoue l'import même si le drapeau est posé ;
 * - `SEED_RESET=true` : SUPPRIME tout le contenu (toutes langues) puis réimporte.
 *
 * Conventions de content.json :
 * - { "$media": "fichier.jpg", "alt": "…" } → fichier de database/seed/files
 * - { "$project": "slug" } / { "$conference": "slug" } → relation vers le document correspondant
 */

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
type Doc = Record<string, any>;

const SEED_KEY = 'content-v2';
const TRANSLATIONS = { en: 'content.en.json' } as const;
const UIDS = [
  'api::project.project',
  'api::conference.conference',
  'api::global.global',
  'api::about.about',
  'api::announcement.announcement',
  'api::home-page.home-page',
  'api::laboratory.laboratory',
  'api::projects-page.projects-page',
  'api::conferences-page.conferences-page',
] as const;
const MIME: Record<string, string> = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf' };

const isObject = (value: unknown): value is Doc => Boolean(value) && typeof value === 'object' && !Array.isArray(value);

/** Fusion d'une traduction partielle sur le contenu de référence */
const merge = (base: Json, patch: Json | undefined): Json => {
  if (patch === undefined) return base;
  if (Array.isArray(base) && Array.isArray(patch)) return base.map((item, index) => merge(item, patch[index] ?? undefined));
  if (isObject(base) && isObject(patch)) {
    const out: Doc = { ...base };
    for (const [key, value] of Object.entries(patch)) out[key] = merge(out[key], value);
    return out;
  }
  return patch;
};

async function resetContent(strapi: Core.Strapi) {
  for (const uid of UIDS) {
    const rows: { documentId: string }[] = await strapi.db.query(uid).findMany({ select: ['documentId'] });
    for (const documentId of new Set(rows.map((row) => row.documentId))) {
      await strapi.documents(uid as any).delete({ documentId, locale: '*' } as any);
    }
  }
  strapi.log.warn('[seed] Contenu existant supprimé (SEED_RESET)');
}

export async function seedContent(strapi: Core.Strapi) {
  const store = strapi.store({ type: 'core', name: 'seed' });
  const reset = process.env.SEED_RESET === 'true';
  const force = reset || process.env.SEED_FORCE === 'true';
  if (!force && (await store.get({ key: SEED_KEY }))) return;

  // Toutes langues confondues : la base contient déjà du contenu → on n'écrase rien
  const existing = await strapi.db.query('api::project.project').count();
  if (!force && existing > 0) {
    strapi.log.warn('[seed] Des projets existent déjà : import ignoré (SEED_RESET=true pour tout réimporter).');
    await store.set({ key: SEED_KEY, value: { skipped: true, at: new Date().toISOString() } });
    return;
  }

  const seedDir = path.join(strapi.dirs.app.root, 'database', 'seed');
  const read = (file: string) => {
    const full = path.join(seedDir, file);
    return fs.existsSync(full) ? JSON.parse(fs.readFileSync(full, 'utf8')) : undefined;
  };
  const content = read('content.json');
  if (!content) return;

  if (reset) await resetContent(strapi);

  const versions: Record<string, Doc> = { [DEFAULT_LOCALE]: content };
  for (const [locale, file] of Object.entries(TRANSLATIONS)) versions[locale] = merge(content, read(file)) as Doc;
  const locales = Object.keys(versions);

  strapi.log.info(`[seed] Import du contenu initial (${locales.join(', ')})…`);

  // --- médias ---
  const mediaIds = new Map<string, number>();
  const uploadMedia = async (name: string, alt: string | null): Promise<number> => {
    const cached = mediaIds.get(name);
    if (cached) return cached;
    const filepath = path.join(seedDir, 'files', name);
    const data = { fileInfo: { name, alternativeText: alt, caption: null } };
    const source = {
      filepath,
      originalFilename: name,
      mimetype: MIME[path.extname(name).toLowerCase()] ?? 'application/octet-stream',
      size: fs.statSync(filepath).size,
    };
    const found = await strapi.db.query('plugin::upload.file').findOne({ where: { name } });
    if (found) {
      // Import forcé : le fichier de database/seed/files remplace celui de la médiathèque (même nom)
      if (force) await strapi.plugin('upload').service('upload').replace(found.id, { data, file: source });
      mediaIds.set(name, found.id);
      return found.id;
    }
    const [file] = await strapi.plugin('upload').service('upload').upload({ data, files: source });
    mediaIds.set(name, file.id);
    return file.id;
  };

  // --- références (le documentId est commun à toutes les langues) ---
  const docIds = { $project: new Map<string, string>(), $conference: new Map<string, string>() };

  const resolve = async (value: Json): Promise<any> => {
    if (Array.isArray(value)) {
      const out = [];
      for (const item of value) out.push(await resolve(item));
      return out.filter((item) => item !== undefined);
    }
    if (!isObject(value)) return value;
    if (typeof value.$media === 'string') return uploadMedia(value.$media, typeof value.alt === 'string' ? value.alt : null);
    for (const ref of ['$project', '$conference'] as const) {
      if (typeof value[ref] === 'string') return docIds[ref].get(value[ref]);
    }
    const out: Doc = {};
    for (const [key, item] of Object.entries(value)) out[key] = await resolve(item);
    return out;
  };

  /** Crée le document dans la langue par défaut puis ses traductions, et publie chaque langue */
  const createDocument = async (uid: any, data: (locale: string) => Json, documentId?: string) => {
    let id = documentId;
    for (const locale of locales) {
      const resolved = await resolve(data(locale));
      if (!id) {
        id = (await strapi.documents(uid).create({ locale, data: resolved } as any)).documentId;
      } else {
        await strapi.documents(uid).update({ documentId: id, locale, data: resolved } as any);
      }
    }
    return id!;
  };
  const publishAll = async (uid: any, documentId: string) => {
    for (const locale of locales) await strapi.documents(uid).publish({ documentId, locale } as any);
  };

  // --- conférences ---
  for (const [index, item] of (content.conferences as Doc[]).entries()) {
    const documentId = await createDocument('api::conference.conference', (locale) => versions[locale].conferences[index]);
    docIds.$conference.set(item.slug, documentId);
    await publishAll('api::conference.conference', documentId);
  }

  // --- projets (2 passes : les projets liés se référencent entre eux) ---
  const withoutRelated = ({ relatedProjects, ...data }: Doc) => data;
  for (const [index, item] of (content.projects as Doc[]).entries()) {
    const documentId = await createDocument('api::project.project', (locale) => withoutRelated(versions[locale].projects[index]));
    docIds.$project.set(item.slug, documentId);
  }
  for (const [index, item] of (content.projects as Doc[]).entries()) {
    const documentId = docIds.$project.get(item.slug)!;
    for (const locale of locales) {
      await strapi.documents('api::project.project').update({
        documentId,
        locale,
        data: { relatedProjects: await resolve(versions[locale].projects[index].relatedProjects ?? []) },
      } as any);
    }
    await publishAll('api::project.project', documentId);
  }

  // --- single types ---
  for (const name of Object.keys(content.singles)) {
    const uid = `api::${name}.${name}` as any;
    const current = await strapi.documents(uid).findFirst({ locale: DEFAULT_LOCALE } as any);
    const documentId = await createDocument(uid, (locale) => versions[locale].singles[name], current?.documentId);
    await publishAll(uid, documentId);
  }

  await store.set({ key: SEED_KEY, value: { at: new Date().toISOString(), locales } });
  strapi.log.info(`[seed] Contenu importé (${mediaIds.size} médias, ${docIds.$project.size} projets, ${docIds.$conference.size} conférences)`);
}
