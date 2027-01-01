import List from '../../Components/List'
import PageIntroduction from '../../Components/PageIntroduction'
import PageLayout from '../../Components/PageLayout'
import SectionHeader from '../../Components/SectionHeader'
import SocialsList from '../../Components/SocialsList'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'
import PackageList from '../Packages/PackageList'

const repoUrl = 'https://noahlittle.net/repo'

const repoClients = [
  {
    id: 'cydia',
    title: 'Add to Cydia',
    subtitle: repoUrl,
    leadingImage: '/cydiaIcon.jpg',
    href: `cydia://url/https://cydia.saurik.com/api/share#?source=${repoUrl}`
  },
  {
    id: 'sileo',
    title: 'Add to Sileo',
    subtitle: repoUrl,
    leadingImage: '/sileoIcon.jpg',
    href: `sileo://source/${repoUrl}`
  },
  {
    id: 'zebra',
    title: 'Add to Zebra',
    subtitle: repoUrl,
    leadingImage: '/zebraIcon.jpg',
    href: `zbra://sources/add/${repoUrl}`
  }
]

export default function RepoPage() {
  useDocumentTitle("APT Repo — Noah's Website")

  return (
    <PageLayout title='APT Repo' backTo='/' backLabel='Home'>
      <PageIntroduction title='APT Repo' subtitle='A repo for my apps and tweaks.' leadingImage='/repo/CydiaIcon.png' />

      <section className='ios-section-group'>
        <SectionHeader>Add Source</SectionHeader>
        <List
          items={repoClients}
          createRow={(client) => ({
            id: client.id,
            title: client.title,
            subtitle: client.subtitle,
            leadingImage: client.leadingImage,
            showArrow: true,
            href: client.href
          })}
        />
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Socials</SectionHeader>
        <SocialsList items={['x', 'discord', 'github']} />
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Packages</SectionHeader>
        <PackageList />
      </section>
    </PageLayout>
  )
}
