import type { ReactNode } from 'react'
import NavigationBar from './NavigationBar'
import MaxWidthWrapper from './MaxWidthWrapper'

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
        <div className='ios-page-stack'>{children}</div>
      </MaxWidthWrapper>
    </>
  )
}
