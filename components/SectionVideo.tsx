'use client'

import { useEffect, useRef, useState } from 'react'

// Embedded video that lives under the "Who I Am" section. It autoplays
// (muted, per browser rules) as soon as it scrolls into view and pauses
// when it leaves. A prominent "Tap for sound" button turns audio on; native
// controls are available for scrubbing/pausing.
export default function SectionVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  // Play when on screen, pause when off screen.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.4 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  function toggleMute() {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    if (!v.muted) v.play().catch(() => {})
  }

  return (
    <div className="relative mt-10 md:mt-12 overflow-hidden bg-[#0B1C33] border-[3px] border-[#0B1C33]">
      <video
        ref={videoRef}
        src="/intro.mp4"
        className="w-full h-auto block"
        playsInline
        loop
        controls
        preload="metadata"
      />

      {/* Tap for sound, only while muted */}
      {muted && (
        <button
          onClick={toggleMute}
          className="absolute top-4 right-4 inline-flex items-center justify-center gap-2 min-h-14 px-5 py-3 bg-[#E2B656] text-[#0B1C33] border-[3px] border-[#0B1C33] text-xl font-extrabold leading-tight hover:bg-[#F0D48A] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#101820]"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <path d="M23 9l-6 6M17 9l6 6" />
          </svg>
          Tap for sound
        </button>
      )}
    </div>
  )
}
