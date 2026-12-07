import qs from 'qs'
import type { StrapiResponse } from '#shared/types/strapi'
import { globalMock } from './global'
import { aboutMock } from './about'
import { announcementMock } from './announcement'
import { homePageMock } from './home-page'
import { projectsMock } from './projects'
import { conferencesMock } from './conferences'
import { laboratoryMock } from './laboratory'
import { projectsPageMock } from './projects-page'
import { conferencesPageMock } from './conferences-page'

type MockQuery = { filters?: { slug?: { $eq?: string } }, pagination?: { pageSize?: string | number } }

const single = <T>(data: T): StrapiResponse<T> => ({ data, meta: {} })

const collection = <T extends { slug: string }>(items: T[], query: MockQuery): StrapiResponse<T[]> => {
  const slug = query.filters?.slug?.$eq
  const filtered = slug ? items.filter(item => item.slug === slug) : items
  const pageSize = Number(query.pagination?.pageSize ?? 25)
  const data = filtered.slice(0, pageSize)
  return {
    data,
    meta: { pagination: { page: 1, pageSize, pageCount: Math.max(1, Math.ceil(filtered.length / pageSize)), total: filtered.length } },
  }
}

/**
 * Faux Strapi : mêmes chemins et même format de réponse que l'API REST Strapi 5.
 * Chaque endpoint servi ici doit aussi figurer dans la liste blanche du proxy.
 */
export const mockRoutes: Record<string, (query: MockQuery) => unknown> = {
  'global': () => single(globalMock),
  'about': () => single(aboutMock),
  'announcement': () => single(announcementMock),
  'home-page': () => single(homePageMock),
  'laboratory': () => single(laboratoryMock),
  'projects-page': () => single(projectsPageMock),
  'conferences-page': () => single(conferencesPageMock),
  'projects': query => collection(projectsMock, query),
  'conferences': query => collection(conferencesMock, query),
}

export const resolveMock = (path: string, search: string): unknown => {
  const handler = mockRoutes[path]
  if (!handler) return undefined
  return handler(qs.parse(search.replace(/^\?/, '')) as MockQuery)
}
