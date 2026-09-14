import { BOOKING_PATH } from '../lib/booking'
import styles from './SiteNav.module.css'

export default function SiteNav() {
  return (
    <nav className={styles.navigation} aria-label="Main navigation">
      <a href="/" className={styles.brand}>
        <span>Quinn <em>Consulting</em></span>
        <small>Living benefits · Wealth strategy</small>
      </a>
      <div className={styles.navLinks}>
        <a href="/iul">Guides</a>
        <a href="/high-income-strategy#assessment">Assessment</a>
        <a href={BOOKING_PATH} className={styles.book}>Schedule a conversation ↗</a>
      </div>
    </nav>
  )
}
