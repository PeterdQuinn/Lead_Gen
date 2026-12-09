'use client'

import { useEffect } from 'react'

const BUBBLE_BOTTOM = '100px'
const PROMPT_BOTTOM = '168px'

function placeWidget() {
  const mobile = window.innerWidth < 768
  const roots: ParentNode[] = [document]
  const hosts = document.querySelectorAll('chat-widget')
  hosts.forEach((host) => {
    if (host.shadowRoot) roots.push(host.shadowRoot)
  })

  for (const root of roots) {
    const bubble = root.querySelector('#lc_text-widget--btn')
    const prompt = root.querySelector('#lc_text-widget')
    for (const node of [bubble, prompt]) {
      if (!(node instanceof HTMLElement)) continue
      if (mobile) {
        node.style.setProperty('bottom', node.id === 'lc_text-widget--btn' ? BUBBLE_BOTTOM : PROMPT_BOTTOM, 'important')
      } else {
        node.style.removeProperty('bottom')
      }
    }
  }
}

// The LeadConnector chat lives in a shadow root, so page CSS cannot reach it.
// On a phone, lift the bubble and the prompt above the booking bar.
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
