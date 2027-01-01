import { Link } from 'react-router'
import { usePackages } from '../Hooks/usePackages'
import { getLatestReleaseDate, getNewestVersion } from '../Utils/version'
import GlossyImage from './GlossyImage'
import SectionContent from './SectionContent'

interface RecentlyUpdatedCarouselProps {
  limit?: number
}

function formatShortDate(timestamp: number): string | null {
  if (!timestamp) return null
  return new Date(timestamp).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export default function RecentlyUpdatedCarousel({ limit = 6 }: RecentlyUpdatedCarouselProps) {
  const { packages, loading, error } = usePackages()

  if (loading) {
    return (
      <SectionContent>
        <div className='ios-status-loading'>Loading recent updates...</div>
      </SectionContent>
    )
  }

  if (error || packages.length === 0) {
    return null
  }

  const recentPackages = [...packages]
    .sort((a, b) => getLatestReleaseDate(b.versions) - getLatestReleaseDate(a.versions))
    .slice(0, limit)

  return (
    <div className='ios-shelf-container'>
      <div className='ios-shelf-track' role='list' aria-label='Recently updated packages'>
        {recentPackages.map((pkg) => {
          const newestVersion = getNewestVersion(pkg.versions)
          const dateLabel = formatShortDate(getLatestReleaseDate(pkg.versions))

          return (
            <Link
              key={pkg.id}
              to={`/depiction/${pkg.id}`}
              className='ios-shelf-card'
              role='listitem'
            >
              <div className='ios-shelf-card-top'>
                <GlossyImage src={pkg.icon} alt={pkg.name} size={50} borderRadius='11px' />
                {newestVersion && <span className='ios-version-pill'>v{newestVersion}</span>}
              </div>
              <div className='ios-shelf-card-title'>{pkg.name}</div>
              {pkg.subtitle && <div className='ios-shelf-card-subtitle'>{pkg.subtitle}</div>}
              {dateLabel && <div className='ios-shelf-card-date'>Updated {dateLabel}</div>}
            </Link>
          )
        })}
        <Link to='/repo' className='ios-shelf-card ios-shelf-card--more' role='listitem'>
          <div className='ios-shelf-more-icon' aria-hidden='true'>
            ›
          </div>
          <div className='ios-shelf-card-title'>All Packages</div>
          <div className='ios-shelf-card-subtitle'>Browse all {packages.length} tweaks &amp; tools</div>
        </Link>
      </div>
    </div>
  )
}
