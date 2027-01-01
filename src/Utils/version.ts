import type { PackageInfo } from '../Model/packageInfo'

function parseVersionParts(version: string): { main: number[]; revision: number[] } {
  const [mainStr, revStr] = version.split('-', 2)
  const toNums = (str: string | undefined) =>
    str
      ? str.split('.').map((part) => {
          const parsed = Number.parseInt(part, 10)
          return Number.isNaN(parsed) ? 0 : parsed
        })
      : []

  return {
    main: toNums(mainStr),
    revision: toNums(revStr)
  }
}

function compareNumberArrays(a: number[], b: number[]): number {
  const len = Math.max(a.length, b.length)
  for (let i = 0; i < len; i++) {
    const numA = a[i] ?? 0
    const numB = b[i] ?? 0
    if (numA !== numB) {
      return numA - numB
    }
  }
  return 0
}

/**
 * Compares two Debian/semver-style version strings (e.g. "4.0.10" > "4.0.9.2" > "4.0.9" > "4.0.3-1" > "4.0.3").
 * Returns positive if a > b, negative if a < b, 0 if equal.
 */
export function compareVersions(a: string, b: string): number {
  const parsedA = parseVersionParts(a)
  const parsedB = parseVersionParts(b)

  const mainDiff = compareNumberArrays(parsedA.main, parsedB.main)
  if (mainDiff !== 0) return mainDiff

  const revDiff = compareNumberArrays(parsedA.revision, parsedB.revision)
  if (revDiff !== 0) return revDiff

  return a.localeCompare(b)
}

export function sortVersionsDesc(versions: PackageInfo['versions']): [string, PackageInfo['versions'][string]][] {
  return Object.entries(versions).sort(([vA], [vB]) => compareVersions(vB, vA))
}

export function getNewestVersion(versions: PackageInfo['versions']): string | undefined {
  const keys = Object.keys(versions)
  if (keys.length === 0) return undefined
  return keys.sort((a, b) => compareVersions(b, a))[0]
}

export function getLatestReleaseDate(versions: PackageInfo['versions']): number {
  const newest = getNewestVersion(versions)
  if (!newest) return 0
  const timestamp = Date.parse(versions[newest]?.date ?? '')
  return Number.isNaN(timestamp) ? 0 : timestamp
}
