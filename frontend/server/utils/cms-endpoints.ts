/** Liste blanche des endpoints Strapi exposés au navigateur via `/api/cms/*`. */
export const CMS_ENDPOINTS = [
  'global',
  'about',
  'announcement',
  'home-page',
  'laboratory',
  'projects-page',
  'conferences-page',
  'projects',
  'conferences',
] as const

export const isAllowedCmsEndpoint = (path: string): boolean =>
  (CMS_ENDPOINTS as readonly string[]).includes(path)
