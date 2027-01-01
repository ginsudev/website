import { useEffect, useState } from 'react'
import { createPackageInfo, type PackageInfo } from '../Model/packageInfo'

interface UsePackageInfoResult {
  packageInfo: PackageInfo | null
  loading: boolean
  error: string | null
}

export function usePackageInfo(id: string | undefined): UsePackageInfoResult {
  const [state, setState] = useState<{
    loadedId: string | undefined
    packageInfo: PackageInfo | null
    error: string | null
  }>({
    loadedId: undefined,
    packageInfo: null,
    error: null
  })

  useEffect(() => {
    if (!id) return

    const controller = new AbortController()

    fetch(`/repo/packageInfo/${encodeURIComponent(id)}/info.json`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error('Package not found')
        }
        const contentType = response.headers.get('content-type') ?? ''
        if (!contentType.includes('application/json')) {
          throw new Error('Package not found')
        }
        const raw: unknown = await response.json()
        const parsed = createPackageInfo(raw)
        if (!parsed) {
          throw new Error('Invalid package metadata')
        }
        return parsed
      })
      .then((parsed) => {
        if (!controller.signal.aborted) {
          setState({ loadedId: id, packageInfo: parsed, error: null })
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        const message = err instanceof Error ? err.message : 'Failed to load package info'
        setState({ loadedId: id, packageInfo: null, error: message })
      })

    return () => controller.abort()
  }, [id])

  if (!id) {
    return { packageInfo: null, loading: false, error: 'Package ID not provided' }
  }

  if (state.loadedId !== id) {
    return { packageInfo: null, loading: true, error: null }
  }

  return {
    packageInfo: state.packageInfo,
    loading: false,
    error: state.error
  }
}
