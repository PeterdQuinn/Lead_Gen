import type { Metadata } from 'next'
import Script from 'next/script'
import { Bebas_Neue, DM_Sans } from 'next/font/google'
import ChatPlacement from '../components/ChatPlacement'
import MetaPixel from '../components/MetaPixel'
import './globals.css'

const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-display',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.peterdquinn.com'),
  title: 'Peter Quinn | Veterans Only Insurance, Mesa, AZ',
  description:
    'Peter Quinn, NPN 21677883, is an independent broker in Mesa, Arizona, licensed in Arizona, South Carolina, Virginia, Ohio, and Michigan. He helps veterans, active service members, and military families. Coverage depends on underwriting, state availability, and the issuing carrier. Not affiliated with the VA.',
  openGraph: {
    title: 'Peter Quinn | Veterans Only Insurance',
    description:
      'Independent insurance broker for veteran families. NPN 21677883, Mesa, Arizona. Not affiliated with the VA or the U.S. government.',
    type: 'website',
    url: 'https://www.peterdquinn.com',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Peter Quinn, independent insurance broker for veteran families in Mesa, Arizona' }],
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
        <MetaPixel />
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
