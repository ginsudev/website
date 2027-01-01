import type { ReactNode } from 'react'
import Footer from './Footer'
import MaxWidthWrapper from './MaxWidthWrapper'
import NavigationBar from './NavigationBar'

interface PageLayoutProps {
  title: string
  backTo?: string
  backLabel?: string
  children: ReactNode
}

export default function PageLayout({ title, backTo, backLabel, children }: PageLayoutProps) {
  return (
    <>
      <NavigationBar title={title} backTo={backTo} backLabel={backLabel} />
      <MaxWidthWrapper>
        <div className='ios-page-stack'>
          {children}
          <Footer />
        </div>
      </MaxWidthWrapper>
    </>
  )
}
