// Meta measurement. Off until NEXT_PUBLIC_META_PIXEL_ID is set in Vercel.
// Never pass form answers, names, or contact details to these events.
type Fbq = (...args: unknown[]) => void

export function metaPixelId() {
  const id = process.env.NEXT_PUBLIC_META_PIXEL_ID || ''
  return /^\d{6,20}$/.test(id) ? id : ''
}

function send(...args: unknown[]) {
  const fbq = (window as unknown as { fbq?: Fbq }).fbq
  if (fbq) fbq(...args)
}

export function trackInquiry() {
  send('track', 'Lead')
}

// The booking calendar does not tell the page when a booking is finished, so this
// records that the calendar was opened. It is not counted as a booking.
export function trackCalendarOpened() {
  send('trackCustom', 'CalendarOpened')
}
