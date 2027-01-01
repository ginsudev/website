import ClassicButton from '../../Components/ClassicButton'
import PageLayout from '../../Components/PageLayout'
import SectionContent from '../../Components/SectionContent'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle("Page Not Found — Noah's Website")

  return (
    <PageLayout title='Not Found' backTo='/' backLabel='Home'>
      <SectionContent>
        <div className='ios-status-error'>
          <div>The page you&apos;re looking for doesn&apos;t exist.</div>
          <ClassicButton title='Return Home' to='/' variant='primary' />
        </div>
      </SectionContent>
    </PageLayout>
  )
}
