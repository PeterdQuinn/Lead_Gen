// On a phone the Google appointment iframe often stays blank, and the chat
// bubble sits on top of it. Mobile visitors get a full-width button instead.
// Desktop keeps the embedded scheduler.
export default function BookingEmbed({ url }: { url: string }) {
  const embedUrl = new URL(url)
  embedUrl.searchParams.set('gv', 'true')

  return (
    <div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex md:hidden w-full items-center justify-center rounded-xl bg-[#C9A84C] px-6 py-4 text-center text-base font-bold text-[#0A1428] hover:bg-[#E8C97A]"
      >
        Book your free 30 minute call
      </a>
      <div className="hidden md:block">
        <iframe
          src={embedUrl.toString()}
          title="Insurance Strategy Call with Peter Quinn"
          width="100%"
          height={700}
          style={{ display: 'block', width: '100%', minWidth: 0, border: 0, background: '#fffdf8' }}
        />
      </div>
      <p style={{ marginTop: 16, textAlign: 'center', fontSize: 13 }}>
        Prefer a separate window?{' '}
        <a href={url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>
          Book a call
        </a>
      </p>
    </div>
  )
}
