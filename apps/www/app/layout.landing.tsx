import { XPixel } from '@/lib/x-pixel'
import { InstatusRealUsers } from '@/lib/InstatusRealUsers'
import '@code-hike/mdx/styles.css'
import 'config/code-hike.css'
import '../styles/globals.css'
import '../pages/launch-week/launchWeek.css'

import { sourceCodePro } from '~/lib/fonts'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'

import Providers from './providers'
import { APP_NAME, DEFAULT_META_DESCRIPTION } from '@/lib/constants'

const site_title = `${APP_NAME} | The managed platform for builders`

export const metadata: Metadata = {
  title: site_title,
  description: DEFAULT_META_DESCRIPTION,
  icons: {
    icon: [
      { url: '/favicon/favicon.ico?v=3', type: 'image/x-icon', sizes: '16x16 32x32 48x48' },
      { url: '/favicon/favicon.svg?v=3', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: [{ url: '/favicon/apple-icon-180x180.png?v=3', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest?v=3',
  openGraph: {
    type: 'website',
    url: 'https://openstead.io/',
    siteName: 'Openstead',
    images: [
      {
        url: 'https://openstead.io/brand-assets/openstead-mark.svg',
        width: 800,
        height: 600,
        alt: 'Openstead',
      },
    ],
  },
  twitter: {
    creator: '@openstead',
    site: '@openstead',
    card: 'summary_large_image',
  },
}

export const viewport: Viewport = {
  themeColor: '#171717',
  initialScale: 1,
  width: 'device-width',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={sourceCodePro.variable}>
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-4HWHQX27MP" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments)} gtag('js', new Date()); gtag('config', 'G-4HWHQX27MP');`}
        </Script>
        <Providers>
          {children}
        </Providers>
        <InstatusRealUsers />
        <XPixel />
      </body>
    </html>
  )
}
