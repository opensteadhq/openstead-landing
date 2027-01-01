import type { Metadata } from 'next'

import PartnersContent from './PartnersContent'
import pageData from '@/data/partners'
import { canonicalAlternates } from '@/lib/canonical'


export const metadata: Metadata = {
  alternates: canonicalAlternates('/partners'),
  title: pageData.metaTitle,
  description: pageData.metaDescription,
  openGraph: {
    title: pageData.metaTitle,
    description: pageData.metaDescription,
    url: 'https://openstead.io/partners',
    images: [{ url: 'https://openstead.io/brand-assets/openstead-mark.svg' }],
  },
}

export default function PartnersPage() {
  return <PartnersContent featuredPartners={[]} />
}
