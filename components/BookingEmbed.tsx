'use client'

import { BOOKING_HOURS } from '../lib/booking'
import { trackCalendarOpened } from '../lib/meta'
import styles from './BookingEmbed.module.css'

// Desktop and mobile both get the embedded appointment page and a direct
// link. The button is the reliable path when the iframe is slow or blank.
export default function BookingEmbed({ url }: { url: string }) {
  const embedUrl = new URL(url)
  embedUrl.searchParams.set('gv', 'true')

  return (
    <div className={styles.wrap}>
      <a className={styles.fallback} href={url} target="_blank" rel="noopener noreferrer" onClick={trackCalendarOpened}>
        Open the scheduling page
      </a>
      <p className={styles.hours}>
        {BOOKING_HOURS}. A complimentary 30-minute call. If the calendar below does not load, use the button.
      </p>
      <iframe
        src={embedUrl.toString()}
        title="Book a 30-minute call with Peter Quinn, weekdays 3:30 to 7:00 PM MST"
        className={styles.frame}
        loading="lazy"
      />
    </div>
  )
}
