import ClassicButton from '../../Components/ClassicButton'
import MarkdownContent from '../../Components/MarkdownContent'
import PageIntroduction from '../../Components/PageIntroduction'
import PageLayout from '../../Components/PageLayout'
import SectionContent from '../../Components/SectionContent'
import SectionHeader from '../../Components/SectionHeader'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'
import { SUBATOMIC_SUPPORT_EMAIL } from '../../constant'

const description = `
Subatomic is an iOS client for connecting to self-hosted media servers and listening to your library from anywhere.

- Stream your music library remotely with chunked playback.
- Offline mode.
- Manage playlists, queues, and multiple servers from one app.
- Works with Subsonic, Navidrome, and Ampache servers.
`

export default function SubatomicPage() {
  useDocumentTitle("Subatomic — Noah's Website")

  return (
    <PageLayout title='Subatomic' backTo='/' backLabel='Home'>
      <PageIntroduction
        title='Subatomic'
        subtitle='iOS client for self-hosted music servers.'
        leadingImage='/AppIconSubsonic.png'
      />

      <section className='ios-section-group'>
        <SectionHeader>Description</SectionHeader>
        <SectionContent>
          <MarkdownContent content={description} />
        </SectionContent>
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Support</SectionHeader>
        <SectionContent>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
            <div>Need help with Subatomic? Reach out directly and I&apos;ll get back to you by email.</div>
            <ClassicButton
              title='Contact Support'
              href={`mailto:${SUBATOMIC_SUPPORT_EMAIL}`}
              variant='primary'
            />
          </div>
        </SectionContent>
      </section>
    </PageLayout>
  )
}
