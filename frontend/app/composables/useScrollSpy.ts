/** Entrée d'un index de sections (`<PageIndex>`). */
export interface PageIndexItem {
  /** id HTML de la section ciblée */
  id: string
  label: string
}

/** Id d'ancre stable pour une section issue d'un bloc ou d'un document Strapi */
export const sectionId = (prefix: string, id: number | string) => `${prefix}-${id}`

/**
 * Ancre d'un bloc de dynamic zone : l'`id` Strapi n'est unique que par type de composant
 * (un `home.projects` et un `home.triptych` peuvent avoir le même), d'où le préfixe `__component`.
 */
export const blockAnchor = (block: { __component: string, id: number }) => sectionId(block.__component.replace('.', '-'), block.id)

/**
 * Index de la dernière section dont le haut a franchi la ligne de lecture (40 % de la hauteur d'écran).
 * -1 tant qu'aucune section n'est atteinte.
 */
export function useScrollSpy(ids: MaybeRefOrGetter<string[]>) {
  const active = ref(-1)
  const { y } = useWindowScroll()
  const { height } = useWindowSize()

  const update = () => {
    const line = height.value * 0.4
    let index = -1
    toValue(ids).forEach((id, position) => {
      const element = document.getElementById(id)
      if (element && element.getBoundingClientRect().top <= line) index = position
    })
    active.value = index
  }

  onMounted(update)
  watchThrottled([y, height, () => toValue(ids)], update, { throttle: 100 })

  return { active }
}
