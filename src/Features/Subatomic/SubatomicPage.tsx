import AppStoreButton from '../../Components/AppStoreButton'
import ClassicButton from '../../Components/ClassicButton'
import ImageCarousel from '../../Components/ImageCarousel'
import MarkdownContent from '../../Components/MarkdownContent'
import PageIntroduction from '../../Components/PageIntroduction'
import PageLayout from '../../Components/PageLayout'
import SectionContent from '../../Components/SectionContent'
import SectionHeader from '../../Components/SectionHeader'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'
import { DISCORD_INVITE_URL, SUBATOMIC_APP_STORE_URL, SUBATOMIC_SUPPORT_EMAIL } from '../../constant'

const screenshots = [
  '/subatomic/screenshots/01-now-playing.png',
  '/subatomic/screenshots/02-home.png',
  '/subatomic/screenshots/03-playlists.png',
  '/subatomic/screenshots/04-library.png',
  '/subatomic/screenshots/05-sources.png'
]

const description = `
Subatomic is a fast, native iOS music player built for streaming and managing your self-hosted music library from anywhere—free to use with no ads and no tracking.

### Supported Servers
Connect and switch seamlessly between **Navidrome**, **Subsonic** (and compatible APIs), **Jellyfin**, **Ampache**, and **Aurral**.

### Key Features
- **Custom Native Audio Engine:** Built with FFmpeg to play FLAC, Opus, AAC, MP3, WAV, and AIFF smoothly over progressive HTTP streaming, even on high-latency networks.
- **Offline Playback & Caching:** Download tracks, albums, and playlists for offline listening with customizable disk cache controls.
- **Per-Network Quality Controls:** Configure separate format and bitrate settings (up to 320 kbps) for Wi-Fi, cellular streaming, and offline storage.
- **Fast Library Browsing:** Instant browsing and search across large collections with automatic background syncing for playlists and favorites.
- **Scrobbling:** Automatic playback reporting and scrobbling with an offline queue that syncs once you reconnect.
`

export default function SubatomicPage() {
  useDocumentTitle("Subatomic: Navidrome Client — Noah's Website")

  return (
    <PageLayout title='Subatomic' backTo='/' backLabel='Home'>
      <div className='ios-subatomic-hero'>
        <PageIntroduction
          title='Subatomic: Navidrome Client'
          subtitle='Native iOS client for self-hosted music servers.'
          leadingImage='/AppIconSubsonic.png'
        />
        <div className='ios-subatomic-hero-cta'>
          <AppStoreButton href={SUBATOMIC_APP_STORE_URL} />
        </div>
      </div>

      <section className='ios-section-group'>
        <SectionHeader>Screenshots</SectionHeader>
        <SectionContent>
          <ImageCarousel images={screenshots} alt='Subatomic screenshot' />
        </SectionContent>
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Description</SectionHeader>
        <SectionContent>
          <MarkdownContent content={description} />
        </SectionContent>
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Support</SectionHeader>
        <SectionContent>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>Need help with Subatomic or want to request a feature? Reach out by email or join the Discord.</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <ClassicButton
                title='Contact Support'
                href={`mailto:${SUBATOMIC_SUPPORT_EMAIL}`}
                variant='primary'
              />
              <ClassicButton title='Join Discord' href={DISCORD_INVITE_URL} />
            </div>
          </div>
        </SectionContent>
      </section>
    </PageLayout>
  )
}
