"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.migrateHeroDuos = migrateHeroDuos;
/**
 * Reprise unique : l'ancien champ `images` de la couverture (`home.hero`) devient une liste de duos.
 * Les images sont regroupées deux par deux, dans l'ordre ; une dernière image seule est ignorée.
 * Les anciennes liaisons ne sont pas supprimées. Brouillons, versions publiées et langues sont tous traités.
 */
async function migrateHeroDuos(strapi) {
    const flag = strapi.store({ type: 'core', name: 'hero-duos' });
    if (await flag.get({ key: 'v1' }))
        return;
    const rows = await strapi.db
        .connection('files_related_mph')
        .select('file_id', 'related_id')
        .where({ related_type: 'home.hero', field: 'images' })
        .orderBy(['related_id', 'order']);
    const imagesByHero = new Map();
    for (const row of rows)
        imagesByHero.set(row.related_id, [...(imagesByHero.get(row.related_id) ?? []), row.file_id]);
    for (const [heroId, images] of imagesByHero) {
        const hero = await strapi.db.query('home.hero').findOne({ where: { id: heroId }, populate: { duos: true } });
        if (!hero || hero.duos?.length)
            continue;
        const duos = [];
        for (let index = 0; index + 1 < images.length; index += 2) {
            const duo = await strapi.db.query('home.image-duo').create({ data: { left: images[index], right: images[index + 1] } });
            duos.push({ id: duo.id, __pivot: { field: 'duos', component_type: 'home.image-duo' } });
        }
        if (duos.length)
            await strapi.db.query('home.hero').update({ where: { id: heroId }, data: { duos } });
    }
    await flag.set({ key: 'v1', value: { at: new Date().toISOString() } });
    if (imagesByHero.size)
        strapi.log.info(`[bootstrap] Couverture : images converties en duos (${imagesByHero.size} versions)`);
}
