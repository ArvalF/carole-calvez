import type { StrapiMedia, StrapiMediaFormat } from '#shared/types/strapi'
import type { Figure } from '#shared/types/content'
import { mediaCatalog, type MockMediaName } from './media-catalog'

const BASE = '/mock/uploads'

/** Construit un `StrapiMedia` réaliste (formats inclus) à partir d'une image de maquette. */
export const mockMedia = (name: MockMediaName, alternativeText: string | null = null): StrapiMedia => {
  const entry = mediaCatalog[name]
  const formats: Record<string, StrapiMediaFormat> = {}
  for (const [format, [width, height]] of Object.entries(entry.formats)) {
    formats[format] = {
      name: `${format}_${name}.jpg`,
      url: `${BASE}/${format}_${name}.jpg`,
      width,
      height,
      size: 0,
      mime: 'image/jpeg',
      ext: '.jpg',
      hash: `${format}_${name}`,
    }
  }
  return {
    id: entry.id,
    documentId: `media-${name}`,
    url: `${BASE}/${name}.jpg`,
    mime: 'image/jpeg',
    width: entry.size[0],
    height: entry.size[1],
    alternativeText,
    caption: null,
    formats,
  }
}

let figureId = 1

/** Composant `shared.figure` de maquette */
export const mockFigure = (name: MockMediaName, caption: string | null = 'Légende de l’image, lorem ipsum doloreum', alt: string | null = null): Figure => ({
  id: figureId++,
  image: mockMedia(name, alt),
  caption,
})

/** Champs `StrapiDocument` de maquette */
export const mockDocument = (id: number, documentId: string) => ({
  id,
  documentId,
  createdAt: '2026-10-14T10:00:00.000Z',
  updatedAt: '2026-10-14T10:00:00.000Z',
  publishedAt: '2026-10-14T10:00:00.000Z',
  locale: 'fr',
})
