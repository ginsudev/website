import type { MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { isPreviousHistoryPath } from '../Utils/navigationHistory'

interface NavigationBarProps {
  title: string
  backTo?: string
  backLabel?: string
}

export default function NavigationBar({ title, backTo, backLabel = 'Back' }: NavigationBarProps) {
  const navigate = useNavigate()

  const handleBackClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!backTo || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return
    }
    e.preventDefault()
    if (isPreviousHistoryPath(backTo)) {
      navigate(-1)
    } else {
      navigate(backTo, { replace: true })
    }
  }

  return (
    <header className='ios-navbar'>
      <div className='ios-navbar-inner'>
        <div className='ios-navbar-left'>
          {backTo && (
            <Link
              to={backTo}
              onClick={handleBackClick}
              className='ios-back-btn'
              aria-label={`Back to ${backLabel}`}
            >
              <svg width='8' height='13' viewBox='0 0 8 13' fill='none' aria-hidden='true'>
                <path
                  d='M6.5 1.5L1.5 6.5L6.5 11.5'
                  stroke='currentColor'
                  strokeWidth='2.2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
              <span className='ios-back-btn-label'>{backLabel}</span>
            </Link>
          )}
        </div>
        <div className='ios-navbar-title' title={title}>
          {title}
        </div>
        <div className='ios-navbar-right' />
      </div>
    </header>
  )
}
