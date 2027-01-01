import GlossyImage from './GlossyImage'

interface PageIntroductionProps {
  title: string
  subtitle?: string
  leadingImage?: string
}

export default function PageIntroduction({ title, subtitle, leadingImage }: PageIntroductionProps) {
  return (
    <div className='ios-page-intro'>
      {leadingImage && <GlossyImage src={leadingImage} alt={`${title} icon`} size={58} />}
      <div className='ios-page-intro-text'>
        <h1 className='ios-page-intro-title'>{title}</h1>
        {subtitle && <p className='ios-page-intro-subtitle'>{subtitle}</p>}
      </div>
    </div>
  )
}
