import ClassicButton from '../../Components/ClassicButton'
import PageLayout from '../../Components/PageLayout'
import SectionContent from '../../Components/SectionContent'
import SectionHeader from '../../Components/SectionHeader'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'
import { DISCORD_INVITE_URL } from '../../constant'

export default function PrivacyPolicyPage() {
  useDocumentTitle("Privacy Policy — Noah's Website")

  return (
    <PageLayout title='Privacy Policy' backTo='/' backLabel='Home'>
      <section className='ios-section-group'>
        <SectionHeader>Overview</SectionHeader>
        <SectionContent>
          <div className='ios-markdown'>
            <p>
              This Privacy Policy explains how <strong>noahlittle.net</strong> (&ldquo;this website&rdquo;) handles
              information when you browse pages, view package depictions, or interact with links on the site.
            </p>
            <p>
              <strong>Last updated:</strong> January 1, 2027
            </p>
          </div>
        </SectionContent>
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Information We Collect</SectionHeader>
        <SectionContent>
          <div className='ios-markdown'>
            <p>
              This website is a static site and does not require account registration, logins, or form submissions. We
              do not directly collect, store, or sell personal information from visitors.
            </p>
            <p>
              Standard web server logs (such as IP address, browser type, and requested pages) may be temporarily
              processed by our hosting provider (GitHub Pages) for security and reliability.
            </p>
          </div>
        </SectionContent>
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Advertising &amp; Cookies (Google AdSense)</SectionHeader>
        <SectionContent>
          <div className='ios-markdown'>
            <p>
              This website uses <strong>Google AdSense</strong> to display advertisements. Third-party vendors,
              including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other
              websites on the internet.
            </p>
            <p>
              Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your
              visit to this site and/or other sites on the internet.
            </p>
            <p>
              You may opt out of personalized advertising by visiting{' '}
              <a href='https://www.google.com/settings/ads' target='_blank' rel='noopener noreferrer'>
                Google Ads Settings
              </a>
              , or opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{' '}
              <a href='https://www.aboutads.info/choices/' target='_blank' rel='noopener noreferrer'>
                aboutads.info
              </a>
              .
            </p>
          </div>
        </SectionContent>
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Third-Party Links &amp; Apps</SectionHeader>
        <SectionContent>
          <div className='ios-markdown'>
            <p>
              Pages on this website link to external services including GitHub, X (Twitter), Discord, and iOS package
              managers (Cydia, Sileo, Zebra). We are not responsible for the privacy practices or content of those
              external sites or applications.
            </p>
          </div>
        </SectionContent>
      </section>

      <section className='ios-section-group'>
        <SectionHeader>Contact</SectionHeader>
        <SectionContent>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
            <div>
              If you have any questions about this Privacy Policy, you can reach out via the Discord server.
            </div>
            <ClassicButton title='Join Discord' href={DISCORD_INVITE_URL} variant='primary' />
          </div>
        </SectionContent>
      </section>
    </PageLayout>
  )
}
