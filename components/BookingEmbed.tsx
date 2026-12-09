// Google appointment schedules embed with ?gv=true. The plain URL is used
// when the visitor prefers to open the same page in a new window.
export default function BookingEmbed({ url }: { url: string }) {
  const embedUrl = new URL(url)
  embedUrl.searchParams.set('gv', 'true')

  return (
    <div>
      <iframe
        src={embedUrl.toString()}
        title="Insurance Strategy Call with Peter Quinn"
        width="100%"
        height={700}
        style={{ display: 'block', width: '100%', minWidth: 0, border: 0, background: '#fffdf8' }}
      />
      <p style={{ marginTop: 16, textAlign: 'center', fontSize: 13 }}>
        Prefer a separate window?{' '}
        <a href={url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>
          Book a call ↗
        </a>
      </p>
    </div>
  )
}
