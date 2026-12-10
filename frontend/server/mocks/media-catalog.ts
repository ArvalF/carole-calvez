/** Images de maquette (public/mock/uploads) et formats Strapi simulés (small 500 / medium 750 / large 1000). */
export const mediaCatalog = {
  'laboratoire-flacons': { id: 1, size: [820, 890], formats: { small: [461, 500], medium: [691, 750] } },
  'verres-cristal': { id: 3, size: [1440, 1801], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  'tourbillon-fleurs': { id: 4, size: [2000, 1500], formats: { small: [500, 375], medium: [750, 563], large: [1000, 750] } },
  'fleur-hellebore': { id: 5, size: [1440, 1800], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  'verrerie-noir-blanc': { id: 6, size: [1328, 1674], formats: { small: [397, 500], medium: [595, 750], large: [793, 1000] } },
  'chrysanthemes-flou': { id: 8, size: [1076, 804], formats: { small: [500, 374], medium: [750, 560], large: [1000, 747] } },
  'petales-orange-ciel': { id: 9, size: [810, 1080], formats: { small: [375, 500], medium: [562, 750], large: [750, 1000] } },
  'fleur-orange-abstraite': { id: 13, size: [816, 1084], formats: { small: [376, 500], medium: [565, 750], large: [753, 1000] } },
  'villa-savoye': { id: 14, size: [800, 1000], formats: { small: [400, 500], medium: [600, 750] } },
  'verres-nikon': { id: 15, size: [1082, 638], formats: { small: [500, 295], medium: [750, 442], large: [1000, 590] } },
  // Accueil
  'fleur-blanche-orange': { id: 16, size: [1500, 2000], formats: { small: [375, 500], medium: [563, 750], large: [750, 1000] } },
  'flacon-curcuma': { id: 17, size: [816, 1019], formats: { small: [400, 500], medium: [601, 750], large: [801, 1000] } },
  'paillasse-flacons': { id: 18, size: [816, 1019], formats: { small: [400, 500], medium: [601, 750], large: [801, 1000] } },
  'reflets-bleus-flou': { id: 19, size: [2000, 1500], formats: { small: [500, 375], medium: [750, 563], large: [1000, 750] } },
  'buste-platre': { id: 20, size: [1087, 1359], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  'bocal-verre': { id: 21, size: [1087, 1359], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  'rosace-verre': { id: 22, size: [1087, 1359], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  'verrerie-fond-noir': { id: 23, size: [816, 1019], formats: { small: [400, 500], medium: [601, 750], large: [801, 1000] } },
  'fleurs-rouges-flou': { id: 24, size: [1500, 2000], formats: { small: [375, 500], medium: [563, 750], large: [750, 1000] } },
  // Laboratoire
  'flacons-grille': { id: 25, size: [1087, 1359], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  'plateau-flacons': { id: 26, size: [816, 1019], formats: { small: [400, 500], medium: [601, 750], large: [801, 1000] } },
  'pipettes-flacons': { id: 27, size: [816, 1019], formats: { small: [400, 500], medium: [601, 750], large: [801, 1000] } },
  'mains-balance': { id: 28, size: [1087, 870], formats: { small: [500, 400], medium: [750, 600], large: [1000, 800] } },
  'carte-echantillons': { id: 29, size: [1087, 1359], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  'coupe-verre': { id: 30, size: [816, 1019], formats: { small: [400, 500], medium: [601, 750], large: [801, 1000] } },
  'mouillettes': { id: 31, size: [816, 1019], formats: { small: [400, 500], medium: [601, 750], large: [801, 1000] } },
  'portrait-carole-calvez': { id: 32, size: [1087, 1359], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  // Projets & conférences
  'galerie-exposition': { id: 33, size: [2000, 1401], formats: { small: [500, 350], medium: [750, 525], large: [1000, 701] } },
  'gants-rouges': { id: 34, size: [1080, 1345], formats: { small: [401, 500], medium: [602, 750], large: [803, 1000] } },
} as const satisfies Record<string, { id: number, size: readonly [number, number], formats: Record<string, readonly [number, number]> }>

export type MockMediaName = keyof typeof mediaCatalog
