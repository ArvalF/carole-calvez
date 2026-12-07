import type { Conference } from '#shared/types/content'
import { mockDocument, mockFigure } from './media'

const description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'

const conference = (id: number, slug: string, title: string, figures: Conference['figures']): Conference => ({
  ...mockDocument(id, `conference-${slug}`),
  title,
  slug,
  kind: 'Conférence',
  event: 'Maison & Objet',
  year: '2026',
  description,
  figures,
})

const caption = 'Légende de l’image, lorem ipsum doloreum maxima'

/**
 * Collection `conferences` — triée par date décroissante côté Strapi.
 * Nombre d’images aligné sur la maquette desktop (4, 2, 6, 2) ; la dernière n’a qu’une image (pleine largeur sur mobile).
 */
export const conferencesMock: Conference[] = [
  conference(1, 'le-design-a-fleur-de-sens', 'Le design à fleur de sens', [
    mockFigure('fleur-orange-abstraite', caption),
    mockFigure('verrerie-noir-blanc', caption),
    mockFigure('exposition-visiteurs', caption),
    mockFigure('laboratoire-flacons', caption),
  ]),
  conference(2, 'les-nouveaux-codes-de-l-hospitalite', 'Les nouveaux codes de l’hospitalité et le design olfactif', [
    mockFigure('verres-cristal', caption),
    mockFigure('portfolio-gants', caption),
  ]),
  conference(3, 'la-villa-par-les-sens', 'La villa par les sens', [
    mockFigure('verres-cristal', caption),
    mockFigure('installation-manteau', caption),
    mockFigure('portfolio-gants', caption),
    mockFigure('verrerie-noir-blanc', caption),
    mockFigure('laboratoire-flacons', caption),
    mockFigure('cylindre-verre', caption),
  ]),
  conference(4, 'reinventer-la-visite-guidee', 'Réinventer la visite guidée : quand l’olfaction soutient le discours', [
    mockFigure('portfolio-gants', caption),
    mockFigure('installation-manteau', caption),
  ]),
  conference(5, 'la-villa-par-les-sens-2', 'La villa par les sens', [
    mockFigure('fleur-hellebore', caption),
    mockFigure('chrysanthemes-flou', caption),
    mockFigure('petales-orange-ciel', caption),
  ]),
  conference(6, 'reinventer-la-visite-guidee-2', 'Réinventer la visite guidée : quand l’olfaction soutient le discours', [
    mockFigure('tourbillon-fleurs', caption),
  ]),
]
