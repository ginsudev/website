import AppStoreButton from '../../Components/AppStoreButton'
import ClassicButton from '../../Components/ClassicButton'
import ImageCarousel from '../../Components/ImageCarousel'
import MarkdownContent from '../../Components/MarkdownContent'
import PageIntroduction from '../../Components/PageIntroduction'
import PageLayout from '../../Components/PageLayout'
import SectionContent from '../../Components/SectionContent'
import SectionHeader from '../../Components/SectionHeader'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'
import { GUSHI_APP_STORE_URL, GUSHI_SUPPORT_EMAIL, GUSHI_WEBSITE_URL } from '../../constant'

const screenshots = [
  '/gushi/screenshots/01.jpg',
  '/gushi/screenshots/02.jpg',
  '/gushi/screenshots/03.jpg',
  '/gushi/screenshots/04.jpg',
  '/gushi/screenshots/05.jpg'
]

const description = `
**Gushi: Read Chinese Books** helps you learn Mandarin Chinese naturally through graded short stories—tailored for Elementary, Intermediate, and Advanced learners.

### Key Features
- **Graded Stories (HSK 1–9):** Read stories matched to your exact level across HSK 3.0 standards, from beginner fundamentals to advanced reading.
- **Interactive Reading Tools:** Tap any word for instant pinyin and English definitions, toggle pinyin visibility anytime, and reveal full sentence translations whenever you get stuck.
- **Audio Narration:** Listen along with clear narration to build listening comprehension and natural pronunciation as you read.
- **Flashcards & Study Modes:** Save vocabulary straight from stories into flashcard decks with example sentences and quiz modes.
- **Fresh Stories Regularly:** Explore new short stories spanning everyday life, Chinese history, culture, and science fiction.
`

export default function GushiPage() {
  useDocumentTitle("Gushi: Read Chinese Books — Noah's Website")

  return (
    <PageLayout title='Gushi' backTo='/' backLabel='Home'>
      <div className='ios-subatomic-hero'>
        <PageIntroduction
          title='Gushi: Read Chinese Books'
          subtitle='Learn Mandarin Chinese through graded short stories (HSK 1–9).'
          leadingImage='/AppIconGushi.png'
        />
        <div className='ios-subatomic-hero-cta'>
          <AppStoreButton href={GUSHI_APP_STORE_URL} label='Download Gushi on the App Store' />
          <ClassicButton title='Visit gushibooks.com' href={GUSHI_WEBSITE_URL} />
        </div>
      </div>

      <section className='ios-section-group'>
        <SectionHeader>Screenshots</SectionHeader>
        <SectionContent>
          <ImageCarousel images={screenshots} alt='Gushi screenshot' />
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
            <div>Have a question or feedback about Gushi? Reach out by email or visit the official website.</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <ClassicButton
                title='Contact Support'
                href={`mailto:${GUSHI_SUPPORT_EMAIL}`}
                variant='primary'
              />
              <ClassicButton title='Visit Website' href={GUSHI_WEBSITE_URL} />
            </div>
          </div>
        </SectionContent>
      </section>
    </PageLayout>
  )
}
