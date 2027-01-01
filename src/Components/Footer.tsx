import { Link } from 'react-router'
import { DISCORD_INVITE_URL } from '../constant'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className='ios-footer'>
      <nav className='ios-footer-links' aria-label='Footer navigation'>
        <Link to='/'>Home</Link>
        <Link to='/gushi'>Gushi</Link>
        <Link to='/subatomic'>Subatomic</Link>
        <Link to='/repo'>APT Repo</Link>
        <Link to='/privacy'>Privacy Policy</Link>
        <a href={DISCORD_INVITE_URL} target='_blank' rel='noopener noreferrer'>
          Discord
        </a>
      </nav>
      <p className='ios-footer-copy'>© {year} Noah Little (Ginsu). All rights reserved.</p>
    </footer>
  )
}
