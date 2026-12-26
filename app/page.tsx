import type { Metadata } from 'next'
import VeteransHome from '../components/VeteransHome'
import JsonLd from '../components/seo/JsonLd'

export const metadata: Metadata = {
  title: 'Veterans Only Life Insurance | Peter Quinn, Mesa AZ',
  description:
    'Built by a veteran family for veteran families. Peter Quinn, NPN 21677883, is licensed in Arizona, South Carolina, Virginia, Ohio, and Michigan and shops 40+ A-rated carriers through The Alliance. Get The Veteran Family Playbook, compare published SGLI and VGLI facts, then book a complimentary 30 minute call. Not affiliated with the VA.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Built by a Veteran Family, For Veteran Families',
    description:
      'Peter Quinn helps veterans, active service members, and military families look at coverage across 40+ A-rated carriers. Licensed in Arizona, South Carolina, Virginia, Ohio, and Michigan. Complimentary 30-minute call. NPN 21677883.',
    type: 'website',
    url: 'https://www.peterdquinn.com',
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Peter Quinn, independent insurance broker for veteran families in Mesa, Arizona',
      },
    ],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Quinn Consulting',
  url: 'https://www.peterdquinn.com',
  image: 'https://www.peterdquinn.com/og.jpg',
  description:
    'Veterans-only insurance practice. Peter Quinn, an independent broker, shops 40+ A-rated carriers through The Alliance for veterans, active service members, and military families.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mesa',
    addressRegion: 'AZ',
    addressCountry: 'US',
  },
  areaServed: ['Arizona', 'South Carolina', 'Virginia', 'Ohio', 'Michigan'],
  founder: {
    '@type': 'Person',
    name: 'Peter Quinn',
    jobTitle: 'Independent insurance broker',
    identifier: 'NPN 21677883',
  },
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={schema} />
      <VeteransHome />
    </>
  )
}
