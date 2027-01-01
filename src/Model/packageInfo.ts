export interface PackageVersion {
  date: string
  changes: string[]
}

export interface PackageInfo {
  id: string
  name: string
  subtitle: string
  description: string
  icon: string
  author: string
  maintainer: string
  screenshots: string[]
  versions: Record<string, PackageVersion>
}

function normalizeIconUrl(icon: string): string {
  const trimmed = icon.trim()
  if (!trimmed) return '/repo/CydiaIcon.png'
  // Use relative path for icons hosted on this same repo so localhost dev works without external requests
  return trimmed.replace(/^https?:\/\/noahlittle\.net\/repo\//i, '/repo/')
}

export function createPackageInfo(data: unknown): PackageInfo | undefined {
  if (!data || typeof data !== 'object') {
    return undefined
  }

  const record = data as Record<string, unknown>
  if (typeof record.id !== 'string' || typeof record.name !== 'string') {
    return undefined
  }

  const rawVersions =
    record.versions && typeof record.versions === 'object' ? (record.versions as Record<string, unknown>) : {}

  const versions: Record<string, PackageVersion> = {}
  for (const [verKey, verVal] of Object.entries(rawVersions)) {
    if (verVal && typeof verVal === 'object') {
      const v = verVal as Record<string, unknown>
      versions[verKey] = {
        date: typeof v.date === 'string' ? v.date : '',
        changes: Array.isArray(v.changes) ? v.changes.filter((c): c is string => typeof c === 'string') : []
      }
    }
  }

  return {
    id: record.id.trim(),
    name: record.name.trim(),
    subtitle: typeof record.subtitle === 'string' ? record.subtitle.trim() : '',
    description: typeof record.description === 'string' ? record.description : '',
    icon: typeof record.icon === 'string' ? normalizeIconUrl(record.icon) : '/repo/CydiaIcon.png',
    author: typeof record.author === 'string' ? record.author.trim() : '',
    maintainer: typeof record.maintainer === 'string' ? record.maintainer.trim() : '',
    screenshots: Array.isArray(record.screenshots)
      ? record.screenshots.filter((s): s is string => typeof s === 'string')
      : [],
    versions
  }
}
