'use client'

import { useId } from 'react'
import Script from 'next/script'
import { BOOKING_URL } from '../lib/booking'
import { trackCalendarOpened } from '../lib/meta'
import styles from './BookingEmbed.module.css'

// Quinn Consulting GoHighLevel calendar. The resize script grows the iframe
// to fit the widget. The button is the reliable path when the iframe is slow.
export default function BookingEmbed({ url = BOOKING_URL }: { url?: string }) {
  const frameId = `ghl-booking-${useId().replace(/:/g, '')}`

  return (
    <div className={styles.wrap}>
      <a className={styles.fallback} href={url} target="_blank" rel="noopener noreferrer" onClick={trackCalendarOpened}>
        Open calendar in new tab
      </a>
      <p className={styles.hours}>
        Free 30 minute review or recruiting call. On a phone, tap a date to see times. If the calendar below does not load, use the button.
      </p>
      <iframe
        id={frameId}
        src={url}
        title="Book a 30 minute call with Peter D. Quinn"
        className={styles.frame}
        scrolling="no"
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  )
}
