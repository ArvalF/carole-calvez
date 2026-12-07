/** Images de maquette (public/mock/uploads) et formats Strapi simulés (small 500 / medium 750 / large 1000). */
export const mediaCatalog = {
  'laboratoire-flacons': { id: 1, size: [820, 890], formats: { small: [461, 500], medium: [691, 750] } },
  'fleur-verte-floue': { id: 2, size: [1440, 1920], formats: { small: [375, 500], medium: [562, 750], large: [750, 1000] } },
  'verres-cristal': { id: 3, size: [1440, 1801], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  'tourbillon-fleurs': { id: 4, size: [1082, 780], formats: { small: [500, 360], medium: [750, 541], large: [1000, 721] } },
  'fleur-hellebore': { id: 5, size: [1440, 1800], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  'verrerie-noir-blanc': { id: 6, size: [1328, 1674], formats: { small: [397, 500], medium: [595, 750], large: [793, 1000] } },
  'cylindre-verre': { id: 7, size: [570, 716], formats: { small: [398, 500] } },
  'chrysanthemes-flou': { id: 8, size: [1076, 804], formats: { small: [500, 374], medium: [750, 560], large: [1000, 747] } },
  'petales-orange-ciel': { id: 9, size: [810, 1080], formats: { small: [375, 500], medium: [562, 750], large: [750, 1000] } },
  'installation-manteau': { id: 10, size: [1331, 2000], formats: { small: [333, 500], medium: [499, 750], large: [665, 1000] } },
  'exposition-visiteurs': { id: 11, size: [1440, 1800], formats: { small: [400, 500], medium: [600, 750], large: [800, 1000] } },
  'portfolio-gants': { id: 12, size: [784, 982], formats: { small: [399, 500], medium: [599, 750] } },
  'fleur-orange-abstraite': { id: 13, size: [816, 1084], formats: { small: [376, 500], medium: [565, 750], large: [753, 1000] } },
  'villa-savoye': { id: 14, size: [800, 1000], formats: { small: [400, 500], medium: [600, 750] } },
  'verres-nikon': { id: 15, size: [1082, 638], formats: { small: [500, 295], medium: [750, 442], large: [1000, 590] } },
} as const satisfies Record<string, { id: number, size: readonly [number, number], formats: Record<string, readonly [number, number]> }>

export type MockMediaName = keyof typeof mediaCatalog
