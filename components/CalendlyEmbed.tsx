// An iframe renders on every mount, including Next.js client navigation,
// without depending on Calendly's one-time widget script scan.
export default function CalendlyEmbed({ url }: { url: string }) {
  const embedUrl = new URL(url)
  embedUrl.searchParams.set('embed_type', 'Inline')
  embedUrl.searchParams.set('hide_gdpr_banner', '1')
  embedUrl.searchParams.set('background_color', 'fffdf8')
  embedUrl.searchParams.set('text_color', '1b332a')
  embedUrl.searchParams.set('primary_color', '91472d')

  return (
    <div>
      <iframe
        src={embedUrl.toString()}
        title="Schedule a conversation with Peter Quinn"
        width="100%"
        height="760"
        style={{ display: 'block', minWidth: 0, border: 0, borderRadius: 6, background: '#fffdf8' }}
      />
      <p style={{ marginTop: 16, textAlign: 'center', fontSize: 13 }}>
        Prefer a separate window?{' '}
        <a href={url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>
          Open Calendly ↗
        </a>
      </p>
    </div>
  )
}
