import { InstatusRealUsers } from '@/lib/InstatusRealUsers'
import 'ui-patterns/ShimmeringLoader/index.css'
import '../styles/globals.css'
import '../styles/prism-okaidia.css'

import { GlobalProviders } from '~/features/app.providers'
import { DOCS_CONTENT_CONTAINER_ID } from '~/features/ui/helpers.constants'
import { TopNavSkeleton } from '~/layouts/MainSkeleton'
import { PageCrumbsProvider } from '~/layouts/PageCrumbs'
import { BASE_PATH, IS_PRODUCTION } from '~/lib/constants'
import { getCustomContent } from '~/lib/custom-content/getCustomContent'
import { TelemetryTagManager } from 'common'
import { SIGNED_IN_HINT_SCRIPT } from 'common/gotrue'
import { LLMS_TXT_DIRECTIVE_HTML } from 'common/markdown-affordance'
import type { Metadata, Viewport } from 'next'
import { SkipToContent } from 'ui-patterns/SkipToContent'

import { PageviewMetric } from '@/features/telemetry/PageviewMetric.client'

const { metadataApplicationName, metadataTitle } = getCustomContent([
  'metadata:application_name',
  'metadata:title',
])


const metadata: Metadata = {
  applicationName: metadataApplicationName,
  title: metadataTitle,
  description:
    'Openstead is the Postgres development platform providing all the backend features you need to build a product.',
  metadataBase: new URL('https://openstead.io'),
  icons: {
    icon: [
      { url: `${BASE_PATH}/favicon/favicon.ico?v=3`, type: 'image/x-icon', sizes: '16x16 32x32 48x48' },
      { url: `${BASE_PATH}/favicon/favicon.svg?v=3`, type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: [{ url: `${BASE_PATH}/favicon/apple-icon-180x180.png?v=3`, sizes: '180x180' }],
  },
  manifest: `${BASE_PATH}/site.webmanifest?v=3`,
  robots: {
    index: IS_PRODUCTION,
    follow: IS_PRODUCTION,
  },
  openGraph: {
    type: 'article',
    authors: 'Openstead',
    url: `${BASE_PATH}`,
    images: `${BASE_PATH}/favicon/android-icon-512x512.png`,
    publishedTime: new Date().toISOString(),
    modifiedTime: new Date().toISOString(),
  },
  twitter: {
    card: 'summary_large_image',
    site: '@opensteadhq',
    creator: '@opensteadhq',
    images: `${BASE_PATH}/favicon/android-icon-512x512.png`,
  },
}

const viewport: Viewport = {
  themeColor: '#171717',
}

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SIGNED_IN_HINT_SCRIPT }} />
      </head>
      <body>
        {/* for agents that fetch HTML and never try the markdown path */}
        <div
          className="sr-only"
          aria-hidden="true"
          dangerouslySetInnerHTML={{
            __html: LLMS_TXT_DIRECTIVE_HTML.replaceAll(
              'https://openstead.io/docs',
              'https://openstead.io/docs'
            ),
          }}
        />
        <SkipToContent href={`#${DOCS_CONTENT_CONTAINER_ID}`} />
        <TelemetryTagManager />
        <GlobalProviders>
          <PageviewMetric />
          <PageCrumbsProvider>
            <TopNavSkeleton>{children}</TopNavSkeleton>
          </PageCrumbsProvider>
        </GlobalProviders>
        <InstatusRealUsers />
      </body>
    </html>
  )
}

export { metadata, viewport }
export default RootLayout
