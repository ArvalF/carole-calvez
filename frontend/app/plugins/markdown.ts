import MarkdownIt from 'markdown-it'

export default defineNuxtPlugin((nuxtApp) => {
  // html: false — le HTML brut saisi dans Strapi est échappé (pas d'injection via v-html)
  const md = new MarkdownIt({ html: false, linkify: false, typographer: false })

  /** Liens internes saisis dans Strapi (`/projets`) : préfixés par la langue courante (`/en/projets`) */
  const localePath = (href: string): string => {
    const i18n = nuxtApp.$i18n
    const locale = i18n.locale.value
    if (!href.startsWith('/') || href.startsWith('//') || locale === i18n.defaultLocale) return href
    if (href === `/${locale}` || href.startsWith(`/${locale}/`)) return href
    return href === '/' ? `/${locale}` : `/${locale}${href}`
  }

  const renderLink = md.renderer.rules.link_open ?? ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx]!
    const href = token.attrGet('href')
    if (href) token.attrSet('href', localePath(href))
    return renderLink(tokens, idx, options, env, self)
  }

  return {
    provide: {
      md: (text?: string | null) => md.render(text || ''),
      mdInline: (text?: string | null) => md.renderInline(text || ''),
    },
  }
})
