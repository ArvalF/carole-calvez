/** Modales plein écran du site : une seule ouverte à la fois. */
export type OverlayName = 'about' | 'menu' | 'announcement'

export function useOverlay() {
  const current = useState<OverlayName | null>('overlay:current', () => null)

  const open = (name: OverlayName) => {
    current.value = name
  }
  const close = () => {
    current.value = null
  }
  const isOpen = (name: OverlayName) => computed(() => current.value === name)

  return { current: readonly(current), open, close, isOpen }
}
