const historyPaths = new Map<number, string>()

export function getHistoryIndex(): number {
  const state = window.history.state as { idx?: unknown } | null
  return typeof state?.idx === 'number' ? state.idx : 0
}

export function recordHistoryEntry(pathname: string): void {
  historyPaths.set(getHistoryIndex(), pathname)
}

export function isPreviousHistoryPath(targetPath: string): boolean {
  const idx = getHistoryIndex()
  if (idx <= 0) return false
  return historyPaths.get(idx - 1) === targetPath
}
