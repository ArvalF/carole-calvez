import type { StrapiDocument, StrapiLink, StrapiSeo } from './strapi'

/** Entrée de la navigation principale (composant `layout.nav-item`) */
export interface NavItem {
  id: number
  label: string
  /** Route interne ou URL externe ; `null` lorsque l'entrée déclenche une action */
  url: string | null
  /** Action spéciale : `about` ouvre la modale « À propos » */
  action: 'about' | null
}

/** Crédit du pied de page (composant `layout.credit`) — « Design by BUREAU FRITIAU » */
export interface FooterCredit {
  id: number
  role: string
  name: string
}

/** Single type `global` : données transverses (en-tête, pied de page, SEO par défaut) */
export interface Global extends StrapiDocument {
  siteName: string
  tagline: string
  navigation: NavItem[]
  languageSwitchLabel: string | null
  contactTitle: string
  contactSubtitle: string
  newsletterPlaceholder: string
  newsletterButtonLabel: string
  socialLinks: StrapiLink[]
  credits: FooterCredit[]
  defaultSeo: StrapiSeo | null
}

/** Ligne d'une liste de la modale « À propos » (composant `about.entry`) — markdown inline autorisé */
export interface AboutEntry {
  id: number
  text: string
}

/** Liste titrée de la modale « À propos » (composant `about.list`) */
export interface AboutList {
  id: number
  title: string
  entries: AboutEntry[]
}

/** Single type `about` : contenu de la modale « À propos » */
export interface About extends StrapiDocument {
  intro: string
  cvLabel: string
  cv: { url: string } | null
  contactTitle: string
  contactLines: AboutEntry[]
  latestProjectsTitle: string
  latestProjects: { id: number, documentId: string, title: string, slug: string }[]
  lists: AboutList[]
}

/** Single type `announcement` : pop-up « annonce importante » */
export interface Announcement extends StrapiDocument {
  enabled: boolean
  /** Heures avant réaffichage après fermeture (0 : à chaque arrivée, vide : 24) */
  repeatDelayHours?: number | null
  kicker: string
  /** Markdown inline : le lien d'inscription peut y être placé */
  text: string
  /** Lignes d'adresse */
  details: string
}
