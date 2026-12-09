import type { Metadata } from 'next'
import Script from 'next/script'
import { Bebas_Neue, DM_Sans } from 'next/font/google'
import ChatPlacement from '../components/ChatPlacement'
import './globals.css'

const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-display',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.peterdquinn.com'),
  title: 'Peter Quinn | Licensed Insurance Broker, Mesa, AZ',
  description:
    'Talk with Peter Quinn, a licensed insurance broker, about protecting your family and planning your future. Living benefits may be available while you are living. Guarantees depend on the policy and the issuing carrier. Book a free 30 minute call.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Peter Quinn | Licensed Insurance Broker',
    description:
      'Talk with a licensed insurance broker about protecting your family and planning your future. Book a free 30 minute call.',
    type: 'website',
    url: 'https://www.peterdquinn.com',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Peter Quinn, licensed insurance broker in Mesa, Arizona' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebas.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        {children}
        <ChatPlacement />
        <Script
          id="leadconnector-chat"
          strategy="afterInteractive"
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6aa4595b5b2ec56e21e6e6d0"
          data-source="WEB_USER"
        />
      </body>
    </html>
  )
}
