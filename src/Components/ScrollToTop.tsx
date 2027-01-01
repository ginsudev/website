import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router'
import { recordHistoryEntry } from '../Utils/navigationHistory'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    recordHistoryEntry(pathname)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [pathname])

  return null
}
