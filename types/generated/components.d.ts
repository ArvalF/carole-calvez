import type { Schema, Struct } from '@strapi/strapi';

export interface AboutEntry extends Struct.ComponentSchema {
  collectionName: 'components_about_entrys';
  info: {
    displayName: 'Ligne';
    icon: 'feather';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface AboutList extends Struct.ComponentSchema {
  collectionName: 'components_about_lists';
  info: {
    displayName: 'Liste';
    icon: 'bulletList';
  };
  attributes: {
    entries: Schema.Attribute.Component<'about.entry', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeCentralImages extends Struct.ComponentSchema {
  collectionName: 'components_home_central_imagess';
  info: {
    displayName: 'Images centr\u00E9es';
    icon: 'grid';
  };
  attributes: {
    figures: Schema.Attribute.Component<'shared.figure', true>;
    navTitle: Schema.Attribute.String;
  };
}

export interface HomeHero extends Struct.ComponentSchema {
  collectionName: 'components_home_heros';
  info: {
    displayName: 'Couverture';
    icon: 'landscape';
  };
  attributes: {
    duos: Schema.Attribute.Component<'home.image-duo', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface HomeImageCaption extends Struct.ComponentSchema {
  collectionName: 'components_home_image_captions';
  info: {
    displayName: 'Grande image et texte';
    icon: 'picture';
  };
  attributes: {
    figure: Schema.Attribute.Component<'shared.figure', false> &
      Schema.Attribute.Required;
    navTitle: Schema.Attribute.String;
    text: Schema.Attribute.RichText & Schema.Attribute.Required;
  };
}

export interface HomeImageDuo extends Struct.ComponentSchema {
  collectionName: 'components_home_image_duos';
  info: {
    displayName: 'Duo d\u2019images';
    icon: 'apps';
  };
  attributes: {
    left: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    right: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface HomeImageText extends Struct.ComponentSchema {
  collectionName: 'components_home_image_texts';
  info: {
    displayName: 'Image et texte';
    icon: 'picture';
  };
  attributes: {
    figure: Schema.Attribute.Component<'shared.figure', false> &
      Schema.Attribute.Required;
    navTitle: Schema.Attribute.String;
    text: Schema.Attribute.RichText & Schema.Attribute.Required;
  };
}

export interface HomeInterventionsIndex extends Struct.ComponentSchema {
  collectionName: 'components_home_interventions_indexs';
  info: {
    displayName: 'Index des conf\u00E9rences';
    icon: 'archive';
  };
  attributes: {
    conferences: Schema.Attribute.Relation<
      'oneToMany',
      'api::conference.conference'
    >;
    link: Schema.Attribute.Component<'shared.link', false>;
    navTitle: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeMainDescription extends Struct.ComponentSchema {
  collectionName: 'components_home_main_descriptions';
  info: {
    displayName: 'Texte d\u2019introduction';
    icon: 'quote';
  };
  attributes: {
    text: Schema.Attribute.RichText & Schema.Attribute.Required;
  };
}

export interface HomeProjectItem extends Struct.ComponentSchema {
  collectionName: 'components_home_project_items';
  info: {
    displayName: '\u00C9l\u00E9ment num\u00E9rot\u00E9';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.RichText & Schema.Attribute.Required;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface HomeProjects extends Struct.ComponentSchema {
  collectionName: 'components_home_projectss';
  info: {
    displayName: 'Liste num\u00E9rot\u00E9e';
    icon: 'apps';
  };
  attributes: {
    figure: Schema.Attribute.Component<'shared.figure', false>;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'home.project-item', true>;
    link: Schema.Attribute.Component<'shared.link', false>;
    navTitle: Schema.Attribute.String;
  };
}

export interface HomeReferencesIndex extends Struct.ComponentSchema {
  collectionName: 'components_home_references_indexs';
  info: {
    displayName: 'Index des projets';
    icon: 'archive';
  };
  attributes: {
    link: Schema.Attribute.Component<'shared.link', false>;
    navTitle: Schema.Attribute.String;
    projects: Schema.Attribute.Relation<'oneToMany', 'api::project.project'>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeSmallImage extends Struct.ComponentSchema {
  collectionName: 'components_home_small_images';
  info: {
    displayName: 'Petite image';
    icon: 'picture';
  };
  attributes: {
    figure: Schema.Attribute.Component<'shared.figure', false> &
      Schema.Attribute.Required;
    navTitle: Schema.Attribute.String;
  };
}

export interface HomeTriptych extends Struct.ComponentSchema {
  collectionName: 'components_home_triptychs';
  info: {
    displayName: 'Triptyque';
    icon: 'layout';
  };
  attributes: {
    columns: Schema.Attribute.Component<'home.triptych-column', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
          min: 1;
        },
        number
      >;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    navTitle: Schema.Attribute.String;
  };
}

export interface HomeTriptychColumn extends Struct.ComponentSchema {
  collectionName: 'components_home_triptych_columns';
  info: {
    displayName: 'Colonne du triptyque';
    icon: 'layout';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    partners: Schema.Attribute.Text & Schema.Attribute.Required;
    partnersLabel: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LaboratoryAxes extends Struct.ComponentSchema {
  collectionName: 'components_laboratory_axess';
  info: {
    displayName: 'Axes de recherche';
    icon: 'grid';
  };
  attributes: {
    axes: Schema.Attribute.Component<'laboratory.axis', true>;
    figure: Schema.Attribute.Component<'shared.figure', false>;
  };
}

export interface LaboratoryAxis extends Struct.ComponentSchema {
  collectionName: 'components_laboratory_axiss';
  info: {
    displayName: 'Axe de recherche';
    icon: 'lightbulb';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    text: Schema.Attribute.RichText & Schema.Attribute.Required;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface LaboratoryIntro extends Struct.ComponentSchema {
  collectionName: 'components_laboratory_intros';
  info: {
    displayName: 'Texte d\u2019introduction';
    icon: 'quote';
  };
  attributes: {
    text: Schema.Attribute.RichText & Schema.Attribute.Required;
  };
}

export interface LayoutCredit extends Struct.ComponentSchema {
  collectionName: 'components_layout_credits';
  info: {
    displayName: 'Cr\u00E9dit';
    icon: 'user';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    role: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutNavItem extends Struct.ComponentSchema {
  collectionName: 'components_layout_nav_items';
  info: {
    displayName: 'Entr\u00E9e de menu';
    icon: 'bulletList';
  };
  attributes: {
    action: Schema.Attribute.Enumeration<['about']>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface ProjectCover extends Struct.ComponentSchema {
  collectionName: 'components_project_covers';
  info: {
    displayName: 'Image d\u2019ouverture';
    icon: 'landscape';
  };
  attributes: {
    format: Schema.Attribute.Enumeration<['landscape', 'portrait']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'landscape'>;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface ProjectCreation extends Struct.ComponentSchema {
  collectionName: 'components_project_creations';
  info: {
    displayName: 'R\u00E9alisation olfactive';
    icon: 'magic';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    notes: Schema.Attribute.Component<'project.creation-note', true>;
  };
}

export interface ProjectCreationNote extends Struct.ComponentSchema {
  collectionName: 'components_project_creation_notes';
  info: {
    displayName: 'Note';
    icon: 'feather';
  };
  attributes: {
    label: Schema.Attribute.String;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface ProjectFact extends Struct.ComponentSchema {
  collectionName: 'components_project_facts';
  info: {
    displayName: 'Fiche';
    icon: 'information';
  };
  attributes: {
    expanded: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.RichText & Schema.Attribute.Required;
  };
}

export interface ProjectImage extends Struct.ComponentSchema {
  collectionName: 'components_project_images';
  info: {
    displayName: 'Grande image';
    icon: 'picture';
  };
  attributes: {
    figure: Schema.Attribute.Component<'shared.figure', false> &
      Schema.Attribute.Required;
    format: Schema.Attribute.Enumeration<['landscape', 'portrait']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'landscape'>;
  };
}

export interface ProjectImagePair extends Struct.ComponentSchema {
  collectionName: 'components_project_image_pairs';
  info: {
    displayName: 'Paire d\u2019images';
    icon: 'grid';
  };
  attributes: {
    items: Schema.Attribute.Component<'project.pair-item', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 2;
          min: 2;
        },
        number
      >;
  };
}

export interface ProjectOverview extends Struct.ComponentSchema {
  collectionName: 'components_project_overviews';
  info: {
    displayName: 'Pr\u00E9sentation';
    icon: 'file';
  };
  attributes: {
    context: Schema.Attribute.RichText & Schema.Attribute.Required;
    contextLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Contexte'>;
    creations: Schema.Attribute.Component<'project.creation', true>;
    creationsLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'R\u00E9alisations olfactives'>;
    facts: Schema.Attribute.Component<'project.fact', true>;
    figures: Schema.Attribute.Component<'shared.figure', true>;
  };
}

export interface ProjectPairItem extends Struct.ComponentSchema {
  collectionName: 'components_project_pair_items';
  info: {
    displayName: 'Image de la paire';
    icon: 'picture';
  };
  attributes: {
    figure: Schema.Attribute.Component<'shared.figure', false> &
      Schema.Attribute.Required;
    format: Schema.Attribute.Enumeration<['landscape', 'portrait']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'landscape'>;
  };
}

export interface SharedFigure extends Struct.ComponentSchema {
  collectionName: 'components_shared_figures';
  info: {
    displayName: 'Image l\u00E9gend\u00E9e';
    icon: 'picture';
  };
  attributes: {
    caption: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'Lien';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'about.entry': AboutEntry;
      'about.list': AboutList;
      'home.central-images': HomeCentralImages;
      'home.hero': HomeHero;
      'home.image-caption': HomeImageCaption;
      'home.image-duo': HomeImageDuo;
      'home.image-text': HomeImageText;
      'home.interventions-index': HomeInterventionsIndex;
      'home.main-description': HomeMainDescription;
      'home.project-item': HomeProjectItem;
      'home.projects': HomeProjects;
      'home.references-index': HomeReferencesIndex;
      'home.small-image': HomeSmallImage;
      'home.triptych': HomeTriptych;
      'home.triptych-column': HomeTriptychColumn;
      'laboratory.axes': LaboratoryAxes;
      'laboratory.axis': LaboratoryAxis;
      'laboratory.intro': LaboratoryIntro;
      'layout.credit': LayoutCredit;
      'layout.nav-item': LayoutNavItem;
      'project.cover': ProjectCover;
      'project.creation': ProjectCreation;
      'project.creation-note': ProjectCreationNote;
      'project.fact': ProjectFact;
      'project.image': ProjectImage;
      'project.image-pair': ProjectImagePair;
      'project.overview': ProjectOverview;
      'project.pair-item': ProjectPairItem;
      'shared.figure': SharedFigure;
      'shared.link': SharedLink;
      'shared.seo': SharedSeo;
    }
  }
}
