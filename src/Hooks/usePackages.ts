import { useEffect, useState } from 'react'
import { createPackageInfo, type PackageInfo } from '../Model/packageInfo'

let cachedPackages: PackageInfo[] | null = null
let inFlightRequest: Promise<PackageInfo[]> | null = null

async function fetchAllPackages(): Promise<PackageInfo[]> {
  if (cachedPackages) return cachedPackages
  if (inFlightRequest) return inFlightRequest

  inFlightRequest = (async () => {
    const response = await fetch('/repo/packageInfo/packages.json')
    if (!response.ok) throw new Error(`Failed to fetch packages (${response.status})`)

    const packageIds: string[] = await response.json()

    const results = await Promise.allSettled(
      packageIds.map(async (id) => {
        const res = await fetch(`/repo/packageInfo/${encodeURIComponent(id)}/info.json`)
        if (!res.ok) return undefined
        const contentType = res.headers.get('content-type') ?? ''
        if (!contentType.includes('application/json')) return undefined
        const data: unknown = await res.json()
        return createPackageInfo(data)
      })
    )

    const packages = results
      .filter((r): r is PromiseFulfilledResult<PackageInfo | undefined> => r.status === 'fulfilled')
      .map((r) => r.value)
      .filter((p): p is PackageInfo => p !== undefined)
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))

    cachedPackages = packages
    return packages
  })().finally(() => {
    inFlightRequest = null
  })

  return inFlightRequest
}

export function usePackages() {
  const [packages, setPackages] = useState<PackageInfo[]>(() => cachedPackages ?? [])
  const [loading, setLoading] = useState<boolean>(() => cachedPackages === null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (cachedPackages) return

    let active = true
    fetchAllPackages()
      .then((res) => {
        if (active) {
          setPackages(res)
          setLoading(false)
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Failed to load packages')
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  return { packages, loading, error }
}
