'use client'

import { useEffect } from 'react'

function placeWidget() {
  const mobile = window.innerWidth < 768
  const bar = document.querySelector('[data-booking-bar]')
  const barHeight = mobile && bar instanceof HTMLElement ? Math.ceil(bar.getBoundingClientRect().height) : 0
  const roots: ParentNode[] = [document]
  const hosts = document.querySelectorAll('chat-widget')
  hosts.forEach((host) => {
    if (host.shadowRoot) roots.push(host.shadowRoot)
  })

  for (const root of roots) {
    const bubble = root.querySelector('#lc_text-widget--btn')
    const widget = root.querySelector('#lc_text-widget')
    const greeting = root.querySelector('.lc_text-widget--prompt')
    // The welcome bubble covers the story and the qualifier on a phone.
    // Keep the chat button. Hide only the greeting until the visitor opens chat.
    if (greeting instanceof HTMLElement) {
      if (mobile) greeting.style.setProperty('display', 'none', 'important')
      else greeting.style.removeProperty('display')
    }
    for (const node of [bubble, widget]) {
      if (!(node instanceof HTMLElement)) continue
      if (barHeight > 0) node.style.setProperty('bottom', `${barHeight + 12}px`, 'important')
      else node.style.removeProperty('bottom')
    }
  }
}

// The LeadConnector chat lives in a shadow root, so page CSS cannot reach it.
// On a phone, hide the greeting so it does not cover the page, and lift the
// chat button above the booking bar while that bar is on screen.
export default function ChatPlacement() {
  useEffect(() => {
    placeWidget()
    const observer = new MutationObserver(placeWidget)
    observer.observe(document.body, { childList: true, subtree: true })
    window.addEventListener('resize', placeWidget)
    const timer = window.setInterval(placeWidget, 1000)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', placeWidget)
      window.clearInterval(timer)
    }
  }, [])

  return null
}
