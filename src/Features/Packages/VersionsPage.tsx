import { Fragment } from 'react'
import { useParams } from 'react-router'
import ChangelogEntry from '../../Components/ChangelogEntry'
import ClassicButton from '../../Components/ClassicButton'
import PageLayout from '../../Components/PageLayout'
import SectionContent from '../../Components/SectionContent'
import SectionHeader from '../../Components/SectionHeader'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'
import { usePackageInfo } from '../../Hooks/usePackageInfo'
import { sortVersionsDesc } from '../../Utils/version'

export default function VersionsPage() {
  const { id } = useParams<{ id: string }>()
  const { packageInfo, loading, error } = usePackageInfo(id)

  useDocumentTitle(packageInfo ? `${packageInfo.name} Versions — APT Repo` : 'Versions — APT Repo')

  if (loading) {
    return (
      <PageLayout title='Versions' backTo={id ? `/depiction/${id}` : '/repo'} backLabel='Back'>
        <SectionContent>
          <div className='ios-status-loading'>Loading versions...</div>
        </SectionContent>
      </PageLayout>
    )
  }

  if (error || !packageInfo) {
    return (
      <PageLayout title='Not Found' backTo='/repo' backLabel='APT Repo'>
        <SectionContent>
          <div className='ios-status-error'>
            <div>{error ?? 'Package not found'}</div>
            <ClassicButton title='Back to APT Repo' to='/repo' variant='primary' />
          </div>
        </SectionContent>
      </PageLayout>
    )
  }

  const sortedVersions = sortVersionsDesc(packageInfo.versions)

  return (
    <PageLayout title='Version History' backTo={`/depiction/${packageInfo.id}`} backLabel={packageInfo.name}>
      <section className='ios-section-group'>
        <SectionHeader>
          {packageInfo.name} ({sortedVersions.length} {sortedVersions.length === 1 ? 'version' : 'versions'})
        </SectionHeader>
        <SectionContent>
          {sortedVersions.length > 0 ? (
            sortedVersions.map(([versionNumber, versionData], index) => (
              <Fragment key={versionNumber}>
                <ChangelogEntry version={versionNumber} date={versionData.date} changes={versionData.changes} />
                {index !== sortedVersions.length - 1 && <div className='ios-divider' />}
              </Fragment>
            ))
          ) : (
            <p className='ios-changelog-empty'>No version history available.</p>
          )}
        </SectionContent>
      </section>
    </PageLayout>
  )
}
