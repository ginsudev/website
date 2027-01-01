import { useParams } from 'react-router'
import ChangelogEntry from '../../Components/ChangelogEntry'
import ClassicButton from '../../Components/ClassicButton'
import ImageCarousel from '../../Components/ImageCarousel'
import List, { type ListItem } from '../../Components/List'
import MarkdownContent from '../../Components/MarkdownContent'
import PageIntroduction from '../../Components/PageIntroduction'
import PageLayout from '../../Components/PageLayout'
import SectionContent from '../../Components/SectionContent'
import SectionHeader from '../../Components/SectionHeader'
import SocialsList from '../../Components/SocialsList'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'
import { usePackageInfo } from '../../Hooks/usePackageInfo'
import { getNewestVersion } from '../../Utils/version'

export default function PackageDepictionPage() {
  const { id } = useParams<{ id: string }>()
  const { packageInfo, loading, error } = usePackageInfo(id)

  useDocumentTitle(packageInfo ? `${packageInfo.name} — APT Repo` : 'Package — APT Repo')

  if (loading) {
    return (
      <PageLayout title='Package' backTo='/repo' backLabel='APT Repo'>
        <SectionContent>
          <div className='ios-status-loading'>Loading package information...</div>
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

  const versionKeys = Object.keys(packageInfo.versions)
  const newestVersion = getNewestVersion(packageInfo.versions)

  const infoRows: ListItem[] = [
    ...(newestVersion
      ? [{ id: 'version', title: 'Version', rightText: newestVersion }]
      : []),
    ...(packageInfo.author
      ? [{ id: 'author', title: 'Author', rightText: packageInfo.author }]
      : []),
    ...(packageInfo.maintainer && packageInfo.maintainer !== packageInfo.author
      ? [{ id: 'maintainer', title: 'Maintainer', rightText: packageInfo.maintainer }]
      : []),
    {
      id: 'add-repo',
      title: 'Add to Package Manager',
      subtitle: 'Cydia, Sileo, or Zebra',
      showArrow: true,
      to: '/repo'
    }
  ]

  return (
    <PageLayout title={packageInfo.name} backTo='/repo' backLabel='APT Repo'>
      <PageIntroduction
        title={packageInfo.name}
        subtitle={packageInfo.subtitle}
        leadingImage={packageInfo.icon}
      />

      {/* Description Section */}
      <section className='ios-section-group'>
        <SectionHeader>Description</SectionHeader>
        <SectionContent>
          <MarkdownContent content={packageInfo.description} />
        </SectionContent>
      </section>

      {/* Screenshots Section */}
      {packageInfo.screenshots.length > 0 && (
        <section className='ios-section-group'>
          <SectionHeader>Screenshots</SectionHeader>
          <SectionContent>
            <ImageCarousel
              images={packageInfo.screenshots.map((s) => `/repo/packageInfo/${packageInfo.id}/screenshots/${s}`)}
              alt={`${packageInfo.name} screenshot`}
            />
          </SectionContent>
        </section>
      )}

      {/* Changelog Section */}
      {newestVersion && (
        <section className='ios-section-group'>
          <SectionHeader>What&apos;s New</SectionHeader>
          <SectionContent>
            <ChangelogEntry
              version={newestVersion}
              date={packageInfo.versions[newestVersion].date}
              changes={packageInfo.versions[newestVersion].changes}
            />
            {versionKeys.length > 1 && (
              <>
                <div className='ios-divider' />
                <ClassicButton
                  title={`View All ${versionKeys.length} Versions`}
                  to={`/versions/${packageInfo.id}`}
                  fullWidth
                />
              </>
            )}
          </SectionContent>
        </section>
      )}

      {/* Package Metadata */}
      <section className='ios-section-group'>
        <SectionHeader>Information</SectionHeader>
        <List items={infoRows} createRow={(row) => row} />
      </section>

      {/* Socials */}
      <section className='ios-section-group'>
        <SectionHeader>Socials</SectionHeader>
        <SocialsList items={['x', 'discord', 'github']} />
      </section>
    </PageLayout>
  )
}
