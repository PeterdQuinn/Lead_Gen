import { BOOKING_PATH, PLAYBOOK_PATH } from '../lib/booking'
import styles from './SiteNav.module.css'

export default function SiteNav({
  tone = 'ivory',
  bookHref = BOOKING_PATH,
}: {
  tone?: 'ivory' | 'forest'
  bookHref?: string
}) {
  return (
    <nav
      className={`${styles.navigation} ${tone === 'forest' ? styles.forest : ''}`}
      aria-label="Main navigation"
    >
      <a href="/" className={styles.brand}>
        <span>Quinn <em>Consulting</em></span>
        <small>Veterans only · NPN 21677883</small>
      </a>
      <div className={styles.navLinks}>
        <a href={PLAYBOOK_PATH} className={styles.playbook}>Playbook</a>
        <a href="/#protect">Protect</a>
        <a href="/#team">Join the team</a>
        <a href="/#compare">SGLI and VGLI</a>
        <a href={bookHref} className={styles.book}>Book a call</a>
      </div>
    </nav>
  )
}
