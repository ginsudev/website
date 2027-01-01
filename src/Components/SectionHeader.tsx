import type { ReactNode } from 'react'

interface SectionHeaderProps {
  children: ReactNode
}

export default function SectionHeader({ children }: SectionHeaderProps) {
  return <h2 className='ios-section-header'>{children}</h2>
}
