/**
 * Compteur en mémoire : renvoie le nombre d'appels pour une clé depuis le début de sa période.
 * Remis à zéro à la relance du site ; suppose un seul process Node (PM2 en mode fork).
 */
export const createWindowCounter = (duration: number) => {
  const windows = new Map<string, { count: number, endsAt: number }>()

  return (key: string): number => {
    const now = Date.now()
    for (const [name, { endsAt }] of windows) {
      if (endsAt <= now) windows.delete(name)
    }
    const current = windows.get(key) ?? { count: 0, endsAt: now + duration }
    current.count++
    windows.set(key, current)
    return current.count
  }
}
