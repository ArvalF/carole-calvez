"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedContent = seedContent;
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const locales_1 = require("./locales");
const SEED_KEY = 'content-v2';
const TRANSLATIONS = { en: 'content.en.json' };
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
];
const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf' };
const isObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
/** Fusion d'une traduction partielle sur le contenu de référence */
const merge = (base, patch) => {
    if (patch === undefined)
        return base;
    if (Array.isArray(base) && Array.isArray(patch))
        return base.map((item, index) => merge(item, patch[index] ?? undefined));
    if (isObject(base) && isObject(patch)) {
        const out = { ...base };
        for (const [key, value] of Object.entries(patch))
            out[key] = merge(out[key], value);
        return out;
    }
    return patch;
};
async function resetContent(strapi) {
    for (const uid of UIDS) {
        const rows = await strapi.db.query(uid).findMany({ select: ['documentId'] });
        for (const documentId of new Set(rows.map((row) => row.documentId))) {
            await strapi.documents(uid).delete({ documentId, locale: '*' });
        }
    }
    strapi.log.warn('[seed] Contenu existant supprimé (SEED_RESET)');
}
async function seedContent(strapi) {
    const store = strapi.store({ type: 'core', name: 'seed' });
    const reset = process.env.SEED_RESET === 'true';
    const force = reset || process.env.SEED_FORCE === 'true';
    if (!force && (await store.get({ key: SEED_KEY })))
        return;
    // Toutes langues confondues : la base contient déjà du contenu → on n'écrase rien
    const existing = await strapi.db.query('api::project.project').count();
    if (!force && existing > 0) {
        strapi.log.warn('[seed] Des projets existent déjà : import ignoré (SEED_RESET=true pour tout réimporter).');
        await store.set({ key: SEED_KEY, value: { skipped: true, at: new Date().toISOString() } });
        return;
    }
    const seedDir = node_path_1.default.join(strapi.dirs.app.root, 'database', 'seed');
    const read = (file) => {
        const full = node_path_1.default.join(seedDir, file);
        return node_fs_1.default.existsSync(full) ? JSON.parse(node_fs_1.default.readFileSync(full, 'utf8')) : undefined;
    };
    const content = read('content.json');
    if (!content)
        return;
    if (reset)
        await resetContent(strapi);
    const versions = { [locales_1.DEFAULT_LOCALE]: content };
    for (const [locale, file] of Object.entries(TRANSLATIONS))
        versions[locale] = merge(content, read(file));
    const locales = Object.keys(versions);
    strapi.log.info(`[seed] Import du contenu initial (${locales.join(', ')})…`);
    // --- médias ---
    const mediaIds = new Map();
    const uploadMedia = async (name, alt) => {
        const cached = mediaIds.get(name);
        if (cached)
            return cached;
        const filepath = node_path_1.default.join(seedDir, 'files', name);
        const data = { fileInfo: { name, alternativeText: alt, caption: null } };
        const source = {
            filepath,
            originalFilename: name,
            mimetype: MIME[node_path_1.default.extname(name).toLowerCase()] ?? 'application/octet-stream',
            size: node_fs_1.default.statSync(filepath).size,
        };
        const found = await strapi.db.query('plugin::upload.file').findOne({ where: { name } });
        if (found) {
            // Import forcé : le fichier de database/seed/files remplace celui de la médiathèque (même nom)
            if (force)
                await strapi.plugin('upload').service('upload').replace(found.id, { data, file: source });
            mediaIds.set(name, found.id);
            return found.id;
        }
        const [file] = await strapi.plugin('upload').service('upload').upload({ data, files: source });
        mediaIds.set(name, file.id);
        return file.id;
    };
    // --- références (le documentId est commun à toutes les langues) ---
    const docIds = { $project: new Map(), $conference: new Map() };
    const resolve = async (value) => {
        if (Array.isArray(value)) {
            const out = [];
            for (const item of value)
                out.push(await resolve(item));
            return out.filter((item) => item !== undefined);
        }
        if (!isObject(value))
            return value;
        if (typeof value.$media === 'string')
            return uploadMedia(value.$media, typeof value.alt === 'string' ? value.alt : null);
        for (const ref of ['$project', '$conference']) {
            if (typeof value[ref] === 'string')
                return docIds[ref].get(value[ref]);
        }
        const out = {};
        for (const [key, item] of Object.entries(value))
            out[key] = await resolve(item);
        return out;
    };
    /** Crée le document dans la langue par défaut puis ses traductions, et publie chaque langue */
    const createDocument = async (uid, data, documentId) => {
        let id = documentId;
        for (const locale of locales) {
            const resolved = await resolve(data(locale));
            if (!id) {
                id = (await strapi.documents(uid).create({ locale, data: resolved })).documentId;
            }
            else {
                await strapi.documents(uid).update({ documentId: id, locale, data: resolved });
            }
        }
        return id;
    };
    const publishAll = async (uid, documentId) => {
        for (const locale of locales)
            await strapi.documents(uid).publish({ documentId, locale });
    };
    // --- conférences ---
    for (const [index, item] of content.conferences.entries()) {
        const documentId = await createDocument('api::conference.conference', (locale) => versions[locale].conferences[index]);
        docIds.$conference.set(item.slug, documentId);
        await publishAll('api::conference.conference', documentId);
    }
    // --- projets (2 passes : les projets liés se référencent entre eux) ---
    const withoutRelated = ({ relatedProjects, ...data }) => data;
    for (const [index, item] of content.projects.entries()) {
        const documentId = await createDocument('api::project.project', (locale) => withoutRelated(versions[locale].projects[index]));
        docIds.$project.set(item.slug, documentId);
    }
    for (const [index, item] of content.projects.entries()) {
        const documentId = docIds.$project.get(item.slug);
        for (const locale of locales) {
            await strapi.documents('api::project.project').update({
                documentId,
                locale,
                data: { relatedProjects: await resolve(versions[locale].projects[index].relatedProjects ?? []) },
            });
        }
        await publishAll('api::project.project', documentId);
    }
    // --- single types ---
    for (const name of Object.keys(content.singles)) {
        const uid = `api::${name}.${name}`;
        const current = await strapi.documents(uid).findFirst({ locale: locales_1.DEFAULT_LOCALE });
        const documentId = await createDocument(uid, (locale) => versions[locale].singles[name], current?.documentId);
        await publishAll(uid, documentId);
    }
    await store.set({ key: SEED_KEY, value: { at: new Date().toISOString(), locales } });
    strapi.log.info(`[seed] Contenu importé (${mediaIds.size} médias, ${docIds.$project.size} projets, ${docIds.$conference.size} conférences)`);
}
