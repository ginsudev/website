import { useEffect, useState } from 'react'
import List from '../../Components/List'
import SectionContent from '../../Components/SectionContent'
import { createPackageInfo, type PackageInfo } from '../../Model/packageInfo'
import { getNewestVersion } from '../../Utils/version'

export default function PackageList() {
  const [packages, setPackages] = useState<PackageInfo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    getPackages(controller.signal)
      .then((res) => {
        if (!controller.signal.aborted) {
          setPackages(res)
          setLoading(false)
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : 'Failed to load packages')
        setLoading(false)
      })

    return () => controller.abort()
  }, [])

  if (loading) {
    return (
      <SectionContent>
        <div className='ios-status-loading'>Loading packages...</div>
      </SectionContent>
    )
  }

  if (error) {
    return (
      <SectionContent>
        <div className='ios-status-error'>Error loading packages: {error}</div>
      </SectionContent>
    )
  }

  return (
    <List
      items={packages}
      createRow={(p) => ({
        id: p.id,
        title: p.name,
        subtitle: p.subtitle,
        leadingImage: p.icon,
        rightText: getNewestVersion(p.versions),
        showArrow: true,
        to: `/depiction/${p.id}`
      })}
    />
  )
}

async function getPackages(signal: AbortSignal): Promise<PackageInfo[]> {
  const response = await fetch('/repo/packageInfo/packages.json', { signal })
  if (!response.ok) throw new Error(`Failed to fetch packages (${response.status})`)

  const packageIds: string[] = await response.json()

  const results = await Promise.allSettled(
    packageIds.map(async (id) => {
      const res = await fetch(`/repo/packageInfo/${encodeURIComponent(id)}/info.json`, { signal })
      if (!res.ok) return undefined
      const contentType = res.headers.get('content-type') ?? ''
      if (!contentType.includes('application/json')) return undefined
      const data: unknown = await res.json()
      return createPackageInfo(data)
    })
  )

  return results
    .filter((r): r is PromiseFulfilledResult<PackageInfo | undefined> => r.status === 'fulfilled')
    .map((r) => r.value)
    .filter((p): p is PackageInfo => p !== undefined)
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
}
