import type { Metadata } from 'next'

import { FrameworksSection } from './_components/FrameworksSection'
import { HomeContent } from './_components/HomeContent'
import { DEFAULT_META_DESCRIPTION } from '@/lib/constants'
import {
  organizationSchema,
  serializeJsonLd,
  serviceSchema,
  softwareApplicationSchema,
  websiteSchema,
} from '@/lib/json-ld'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://openstead.io',
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            softwareApplicationSchema({
              name: 'Openstead',
              description: DEFAULT_META_DESCRIPTION,
              url: 'https://openstead.io',
              image: 'https://openstead.io/brand-assets/openstead-mark.svg',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            serviceSchema({
              name: 'Openstead',
              description: DEFAULT_META_DESCRIPTION,
              url: 'https://openstead.io',
              serviceType: 'Managed Postgres platform',
              offerings: [
                { name: 'Database', url: 'https://openstead.io/database' },
                { name: 'Authentication', url: 'https://openstead.io/auth' },
                { name: 'Storage', url: 'https://openstead.io/storage' },
                { name: 'Edge Functions', url: 'https://openstead.io/edge-functions' },
                { name: 'Realtime', url: 'https://openstead.io/realtime' },
                { name: 'Vector', url: 'https://openstead.io/vector' },
              ],
            })
          ),
        }}
      />
      <HomeContent frameworksSlot={<FrameworksSection />} />
    </>
  )
}
