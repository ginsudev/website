import List from '../../Components/List'
import PageIntroduction from '../../Components/PageIntroduction'
import PageLayout from '../../Components/PageLayout'
import SectionHeader from '../../Components/SectionHeader'
import SocialsList from '../../Components/SocialsList'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'

const projects = [
  {
    id: 'subatomic',
    title: 'Subatomic',
    subtitle: 'iOS client for self-hosted music servers',
    leadingImage: '/AppIconSubsonic.png',
    to: '/subatomic'
  },
  {
    id: 'apt-repo',
    title: 'APT Repo',
    subtitle: 'Browse packages, depictions, and versions',
    leadingImage: '/repo/CydiaIcon.png',
    to: '/repo'
  }
]

export default function HomePage() {
  useDocumentTitle("Noah's Website")

  return (
    <PageLayout title="Noah's Website">
      <PageIntroduction
        title="Welcome to Noah's Website"
        subtitle='Browse apps and open source projects.'
        leadingImage='/repo/CydiaIcon.png'
      />

      <section className='ios-section-group'>
        <SectionHeader>Projects</SectionHeader>
        <List
          items={projects}
          createRow={(project) => ({
            id: project.id,
            title: project.title,
            subtitle: project.subtitle,
            leadingImage: project.leadingImage,
            showArrow: true,
            to: project.to
          })}
        />
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Socials</SectionHeader>
        <SocialsList items={['x', 'github']} />
      </section>
    </PageLayout>
  )
}
