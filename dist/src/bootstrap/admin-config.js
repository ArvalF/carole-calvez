"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.configureAdmin = configureAdmin;
const MARKDOWN = 'Markdown : *italique*, **gras**, [lien](https://…).';
const LINES = 'Les retours à la ligne sont conservés.';
/** Libellés communs, par nom de champ */
const FIELDS = {
    title: { label: 'Titre' },
    slug: { label: 'Identifiant d’URL', description: 'Utilisé dans l’adresse de la page. Généré à partir du titre (bouton ↻).' },
    year: { label: 'Année', description: 'Texte libre : 2026, 2024–2026…' },
    subtitle: { label: 'Sous-titre' },
    category: { label: 'Catégorie', description: 'Ex. : Création de parfum' },
    client: { label: 'Commanditaire / lieu', description: 'Ex. : Musée d’Histoire Naturelle' },
    excerpt: { label: 'Résumé', description: `Affiché dans l’index des réalisations. ${MARKDOWN}` },
    cover: { label: 'Image de couverture', description: 'Vignette de l’index et des « autres réalisations ».' },
    sortOrder: { label: 'Ordre', description: 'Rempli automatiquement. Pour réordonner : icône de glisser-déposer dans la liste.' },
    blocks: { label: 'Sections de la page', description: 'Dans l’ordre d’affichage. Glisser pour réordonner.' },
    relatedTitle: { label: 'Titre de la bande de projets liés' },
    relatedProjects: { label: 'Projets liés' },
    seo: { label: 'Référencement (SEO)' },
    defaultSeo: { label: 'Référencement par défaut (SEO)' },
    metaTitle: { label: 'Titre (onglet et Google)' },
    metaDescription: { label: 'Description (Google)', description: '150 caractères environ.' },
    shareImage: { label: 'Image de partage (réseaux sociaux)' },
    kind: { label: 'Type d’intervention', description: 'Conférence, Atelier, Enseignement…' },
    event: { label: 'Évènement / lieu' },
    description: { label: 'Description', description: MARKDOWN },
    figures: { label: 'Images' },
    figure: { label: 'Image' },
    image: { label: 'Image' },
    images: { label: 'Images' },
    caption: { label: 'Légende' },
    siteName: { label: 'Nom du site' },
    tagline: { label: 'Accroche' },
    navigation: { label: 'Menu' },
    languageSwitchLabel: { label: 'Afficher le sélecteur de langue', description: 'Si rempli (ex. Fr/En), le sélecteur de langue est affiché dans l’en-tête. Laisser vide pour le masquer.' },
    contactTitle: { label: 'Titre de la rubrique contact' },
    contactSubtitle: { label: 'Sous-titre de la rubrique contact' },
    newsletterPlaceholder: { label: 'Texte d’exemple du champ email' },
    newsletterButtonLabel: { label: 'Bouton d’inscription' },
    socialLinks: { label: 'Liens (réseaux, email)' },
    credits: { label: 'Crédits' },
    intro: { label: 'Introduction' },
    cvLabel: { label: 'Libellé du lien CV' },
    cv: { label: 'CV (PDF)' },
    contactLines: { label: 'Lignes de contact' },
    latestProjectsTitle: { label: 'Titre « derniers projets »' },
    latestProjects: { label: 'Derniers projets' },
    lists: { label: 'Listes' },
    enabled: { label: 'Afficher l’annonce', description: 'Décocher pour masquer la fenêtre.' },
    repeatDelayHours: { label: 'Délai avant réaffichage (heures)', description: 'Temps après fermeture avant que l’annonce réapparaisse à l’arrivée sur le site. 24 = une fois par jour, 168 = une fois par semaine, 0 = à chaque arrivée. Vide = 24.' },
    kicker: { label: 'Sur-titre', description: 'Ex. : Prochainement' },
    text: { label: 'Texte', description: MARKDOWN },
    details: { label: 'Adresse / détails', description: LINES },
    indexTitle: { label: 'Titre de l’index (ordinateur)' },
    viewLabel: { label: 'Libellé du lien vers le projet' },
    label: { label: 'Libellé' },
    url: { label: 'Adresse (URL)', description: 'Page du site (/projets) ou adresse externe (https://…, mailto:…).' },
    action: { label: 'Action spéciale', description: '« about » ouvre la fenêtre À propos : laisser l’URL vide.' },
    role: { label: 'Rôle', description: 'Ex. : Design by' },
    name: { label: 'Nom' },
    entries: { label: 'Lignes' },
    navTitle: { label: 'Titre dans le sommaire', description: 'Si rempli, la section apparaît dans le sommaire de l’en-tête.' },
    items: { label: 'Éléments' },
    link: { label: 'Lien' },
    heading: { label: 'Intitulé', description: 'Ex. : [ CULTURE ET PATRIMOINE ]' },
    partnersLabel: { label: 'Libellé des partenaires', description: 'Ex. : En dialogue avec' },
    partners: { label: 'Partenaires' },
    columns: { label: 'Colonnes (3)' },
    projects: { label: 'Projets affichés' },
    conferences: { label: 'Conférences affichées' },
    format: { label: 'Format', description: 'landscape = paysage, portrait = vertical.' },
    notes: { label: 'Notes' },
    expanded: { label: 'Déplié par défaut (mobile)' },
    contextLabel: { label: 'Titre du contexte' },
    context: { label: 'Contexte', description: MARKDOWN },
    creationsLabel: { label: 'Titre des réalisations olfactives' },
    creations: { label: 'Réalisations olfactives' },
    facts: { label: 'Fiches (colonne de droite)' },
    axes: { label: 'Axes de recherche' },
};
/** Surcharges par type : 'uid.champ' */
const OVERRIDES = {
    'home.hero.title': { description: LINES },
    'home.hero.duos': { label: 'Duos d’images', description: 'Un duo est tiré au hasard à chaque chargement du site. Un seul duo = toujours le même.' },
    'home.image-duo.left': { label: 'Image de gauche', description: 'Seule image du duo affichée sur mobile.' },
    'home.image-duo.right': { label: 'Image de droite', description: 'Affichée sur ordinateur uniquement.' },
    'home.project-item.title': { description: `Affiché en capitales. ${LINES}` },
    'home.projects.intro': { label: 'Texte d’introduction' },
    'home.triptych.intro': { label: 'Texte d’introduction' },
    'home.triptych-column.label': { label: 'Verbe', description: 'Ex. : Transmettre' },
    'home.triptych-column.title': { description: 'Ex. : L’odeur comme médium d’incarnation.' },
    'laboratory.axis.title': { description: `Affiché en capitales. ${LINES}` },
    'laboratory.axes.figure': { label: 'Petite image (dernière case)' },
    'project.creation.name': { label: 'Nom', description: 'Ex. : La chambre' },
    'project.creation-note.label': { label: 'Étiquette', description: 'Ex. : Top notes (facultatif)' },
    'project.creation-note.text': { description: LINES },
    'project.fact.label': { label: 'Intitulé', description: 'Ex. : Sujet d’étude' },
    'about.entry.text': { description: MARKDOWN },
    'about.intro': { label: 'Texte de présentation' },
    'announcement.text': { description: `${MARKDOWN} Le lien d’inscription peut y être placé.` },
    'laboratory.title': { description: 'Titre de l’onglet si le SEO est vide.' },
    'projects-page.title': { label: 'Titre de la page (mobile)' },
    'projects-page.subtitle': { label: 'Seconde ligne du titre (mobile)' },
};
/** Champ affiché comme titre (listes, relations, en-têtes des composants répétables) */
const MAIN_FIELD = {
    'api::project.project': 'title',
    'api::conference.conference': 'title',
    'shared.link': 'label',
    'shared.figure': 'caption',
    'layout.nav-item': 'label',
    'layout.credit': 'name',
    'about.entry': 'text',
    'about.list': 'title',
    'home.project-item': 'title',
    'home.triptych-column': 'heading',
    'project.creation': 'name',
    'project.creation-note': 'text',
    'project.fact': 'label',
    'laboratory.axis': 'title',
};
const LIST_LAYOUT = {
    'api::project.project': ['title', 'year', 'category', 'cover'],
    'api::conference.conference': ['title', 'event', 'year'],
};
const SORTABLE = ['api::project.project', 'api::conference.conference'];
const shortName = (uid) => uid.replace(/^api::([^.]+)\..*$/, '$1');
async function configureAdmin(strapi) {
    const store = strapi.store({ type: 'plugin', name: 'content_manager' });
    const settingsFlag = strapi.store({ type: 'core', name: 'admin-config' });
    const applySettings = !(await settingsFlag.get({ key: 'v1' }));
    const targets = [
        ...Object.keys(strapi.contentTypes).filter((uid) => uid.startsWith('api::')).map((uid) => ({ uid, key: `configuration_content_types::${uid}` })),
        ...Object.keys(strapi.components).map((uid) => ({ uid, key: `configuration_components::${uid}` })),
    ];
    for (const { uid, key } of targets) {
        const config = (await store.get({ key }));
        if (!config?.metadatas)
            continue;
        let changed = false;
        for (const [field, meta] of Object.entries(config.metadatas)) {
            const def = { ...FIELDS[field], ...OVERRIDES[`${shortName(uid)}.${field}`] };
            if (!def.label || !meta.edit || meta.edit.label !== field)
                continue;
            meta.edit.label = def.label;
            if (def.description && !meta.edit.description)
                meta.edit.description = def.description;
            if (meta.list?.label === field)
                meta.list.label = def.label;
            if (field === 'sortOrder')
                meta.edit.visible = false;
            changed = true;
        }
        if (applySettings) {
            if (MAIN_FIELD[uid])
                config.settings.mainField = MAIN_FIELD[uid];
            if (LIST_LAYOUT[uid])
                config.layouts.list = LIST_LAYOUT[uid];
            if (SORTABLE.includes(uid)) {
                config.settings.defaultSortBy = 'sortOrder';
                config.settings.defaultSortOrder = 'ASC';
                config.settings.pageSize = 50;
            }
            changed = true;
        }
        if (changed)
            await store.set({ key, value: config });
    }
    if (applySettings)
        await settingsFlag.set({ key: 'v1', value: { at: new Date().toISOString() } });
}
