import type { Metadata } from 'next'
import PlaybookLanding from '../../components/PlaybookLanding'
import JsonLd from '../../components/seo/JsonLd'

export const metadata: Metadata = {
  title: 'The Veteran Family Playbook | Peter D. Quinn, Mesa AZ',
  description:
    'Free 5 page guide from Peter D. Quinn, independent licensed insurance broker in Mesa, Arizona, NPN 21677883. SGLI, VGLI, the 240 day cliff, living benefits, and the 2026 Arizona veteran free benefits checklist. Not affiliated with the VA.',
  alternates: { canonical: '/playbook' },
  openGraph: {
    title: 'The Veteran Family Playbook',
    description:
      'How veteran families actually use life insurance while alive. Free 5 page guide from Peter D. Quinn, NPN 21677883. Not affiliated with the VA or the U.S. government.',
    type: 'website',
    url: 'https://www.peterdquinn.com/playbook',
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Peter D. Quinn, independent insurance broker for veteran families in Mesa, Arizona',
      },
    ],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'DigitalDocument',
  name: 'The Veteran Family Playbook',
  url: 'https://www.peterdquinn.com/playbook',
  encodingFormat: 'application/pdf',
  author: {
    '@type': 'Person',
    name: 'Peter D. Quinn',
    jobTitle: 'Independent Licensed Insurance Broker',
    identifier: 'NPN 21677883',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Quinn Consulting',
    url: 'https://www.peterdquinn.com',
  },
  description:
    'A 5 page guide for veteran families covering SGLI, VGLI, living benefits, and 2026 Arizona veteran free benefits. Not affiliated with the VA.',
}

export default function PlaybookPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PlaybookLanding />
    </>
  )
}
