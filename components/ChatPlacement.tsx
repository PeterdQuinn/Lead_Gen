'use client'

import { useEffect } from 'react'

// The chat widget is injected after load and sits on top of the mobile booking
// bar. Keep it above that bar, and never over a booking button.
export default function ChatPlacement() {
  useEffect(() => {
    const place = () => {
      const mobile = window.innerWidth < 768
      const nodes = document.querySelectorAll('body *')
      nodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return
        const id = `${node.id} ${node.className}`.toLowerCase()
        const title = (node.getAttribute('title') || '').toLowerCase()
        const looksLikeChat =
          id.includes('chat') ||
          id.includes('leadconnector') ||
          id.includes('lc_text') ||
          title.includes('chat')
        if (!looksLikeChat) return
        const style = getComputedStyle(node)
        if (style.position !== 'fixed' && style.position !== 'absolute') return
        if (mobile) {
          node.style.setProperty('bottom', '108px', 'important')
          node.style.setProperty('z-index', '40', 'important')
        } else {
          node.style.removeProperty('bottom')
          node.style.removeProperty('z-index')
        }
      })
    }

    place()
    const observer = new MutationObserver(place)
    observer.observe(document.body, { childList: true, subtree: true })
    window.addEventListener('resize', place)
    const timer = window.setInterval(place, 1500)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', place)
      window.clearInterval(timer)
    }
  }, [])

  return null
}
