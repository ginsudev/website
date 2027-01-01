import ClassicButton from '../../Components/ClassicButton'
import List from '../../Components/List'
import PageIntroduction from '../../Components/PageIntroduction'
import PageLayout from '../../Components/PageLayout'
import RecentlyUpdatedCarousel from '../../Components/RecentlyUpdatedCarousel'
import SectionContent from '../../Components/SectionContent'
import SectionHeader from '../../Components/SectionHeader'
import SocialsList from '../../Components/SocialsList'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'
import { DISCORD_INVITE_URL } from '../../constant'

const projects = [
  {
    id: 'gushi',
    title: 'Gushi: Read Chinese Books',
    subtitle: 'Learn Mandarin Chinese through graded stories (HSK 1–9)',
    leadingImage: '/AppIconGushi.png',
    to: '/gushi'
  },
  {
    id: 'subatomic',
    title: 'Subatomic: Navidrome Client',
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
        subtitle='iOS apps, tweaks, and open source projects.'
        leadingImage='/repo/CydiaIcon.png'
      />

      <section className='ios-section-group'>
        <SectionHeader>About</SectionHeader>
        <SectionContent>
          <div className='ios-markdown'>
            <p>
              Hi, I&apos;m <strong>Noah</strong> (also known as <strong>Ginsu</strong>). I build native iOS apps,
              open-source developer tools, and jailbreak tweaks.
            </p>
            <p>
              Here you can explore my App Store apps, open source projects, and view my APT repository with full
              depictions, screenshots, and release histories for over two dozen packages.
            </p>
          </div>
        </SectionContent>
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Recently Updated</SectionHeader>
        <RecentlyUpdatedCarousel limit={6} />
      </section>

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
        <SocialsList items={['x', 'discord', 'github']} />
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Contact</SectionHeader>
        <SectionContent>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
            <div>
              Have a question, bug report, or feedback about my apps or packages? Join the Discord server to get in
              touch.
            </div>
            <ClassicButton title='Join Discord' href={DISCORD_INVITE_URL} variant='primary' />
          </div>
        </SectionContent>
      </section>
    </PageLayout>
  )
}
