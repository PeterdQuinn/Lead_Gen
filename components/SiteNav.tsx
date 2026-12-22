import { BOOKING_PATH } from '../lib/booking'
import styles from './SiteNav.module.css'

export default function SiteNav({ tone = 'ivory' }: { tone?: 'ivory' | 'forest' }) {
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
        <a href="/#protect">Protect</a>
        <a href="/#team">Join the team</a>
        <a href="/#compare">SGLI &amp; VGLI</a>
        <a href={BOOKING_PATH} className={styles.book}>Book a call</a>
      </div>
    </nav>
  )
}
