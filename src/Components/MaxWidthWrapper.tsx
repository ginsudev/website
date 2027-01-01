import type { ReactNode } from 'react'

interface MaxWidthWrapperProps {
  children: ReactNode
}

export default function MaxWidthWrapper({ children }: MaxWidthWrapperProps) {
  return <main className='ios-page-wrapper'>{children}</main>
}
