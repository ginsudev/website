import { useRef, useState } from 'react'
import ClassicButton from '../../Components/ClassicButton'
import PageIntroduction from '../../Components/PageIntroduction'
import PageLayout from '../../Components/PageLayout'
import SectionContent from '../../Components/SectionContent'
import SectionHeader from '../../Components/SectionHeader'
import { useDocumentTitle } from '../../Hooks/useDocumentTitle'

const SOURCE_URL = 'https://noahlittle.net/jinsb'

export default function JinsbPage() {
  useDocumentTitle("Ginsu's jinsb Source — Noah's Website")

  const [buttonLabel, setButtonLabel] = useState('Copy Source URL')
  const urlBoxRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<number | null>(null)

  const handleCopy = async () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
    }

    try {
      await navigator.clipboard.writeText(SOURCE_URL)
      setButtonLabel('Copied!')
      timeoutRef.current = window.setTimeout(() => {
        setButtonLabel('Copy Source URL')
      }, 2000)
    } catch {
      if (urlBoxRef.current) {
        const range = document.createRange()
        range.selectNodeContents(urlBoxRef.current)
        const selection = window.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
      }
      setButtonLabel('URL Selected — Press Copy')
    }
  }

  return (
    <PageLayout title='jinsb Source' backTo='/' backLabel='Home'>
      <PageIntroduction
        title="Ginsu's jinsb Source"
        subtitle="Ginsu's tweaks for the jinsb app."
        leadingImage='/jinsb/icon.png'
      />

      <section className='ios-section-group'>
        <SectionHeader>Source URL</SectionHeader>
        <SectionContent>
          <div
            ref={urlBoxRef}
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
              fontSize: '13.5px',
              background: '#f2f4f7',
              border: '1px solid #d5dbe3',
              borderRadius: '7px',
              padding: '10px 12px',
              color: '#1c1c1e',
              wordBreak: 'break-all',
              userSelect: 'all',
              marginBottom: '12px'
            }}
          >
            {SOURCE_URL}
          </div>
          <ClassicButton title={buttonLabel} onClick={handleCopy} variant='primary' fullWidth />
        </SectionContent>
      </section>

      <section className='ios-section-group'>
        <SectionHeader>How to Add</SectionHeader>
        <SectionContent>
          <ol style={{ margin: 0, paddingLeft: '20px' }}>
            <li style={{ marginBottom: '6px' }}>
              Tap <strong>Copy Source URL</strong> above.
            </li>
            <li style={{ marginBottom: '6px' }}>
              Open the <strong>jinsb</strong> app on your device and go to your sources.
            </li>
            <li>Paste the URL to add this source and install packages.</li>
          </ol>
        </SectionContent>
      </section>
    </PageLayout>
  )
}
