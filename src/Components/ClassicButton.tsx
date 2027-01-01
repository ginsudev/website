import { Link } from 'react-router'

interface ClassicButtonProps {
  title: string
  onClick?: () => void
  to?: string
  href?: string
  variant?: 'default' | 'primary'
  fullWidth?: boolean
}

export default function ClassicButton({
  title,
  onClick,
  to,
  href,
  variant = 'default',
  fullWidth = false
}: ClassicButtonProps) {
  const classes = [
    'ios-button',
    variant === 'primary' ? 'ios-button--primary' : '',
    fullWidth ? 'ios-button--full' : ''
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes}>
        {title}
      </Link>
    )
  }

  if (href) {
    const isExternal = /^https?:\/\//i.test(href)
    return (
      <a
        href={href}
        className={classes}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {title}
      </a>
    )
  }

  return (
    <button type='button' onClick={onClick} className={classes}>
      {title}
    </button>
  )
}
