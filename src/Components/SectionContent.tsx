import type { ReactNode } from 'react'

export default function SectionContent({ children }: { children: ReactNode }) {
  return <div className='ios-card'>{children}</div>
}
