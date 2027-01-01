import { execFileSync } from 'node:child_process'
import { remarkCodeHike } from '@code-hike/mdx'
import bundleAnalyzer from '@next/bundle-analyzer'
import nextMdx from '@next/mdx'
import codeHikeTheme from 'config/code-hike.theme.json' with { type: 'json' }
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

import remotePatterns from './lib/remotePatterns.js'
import rewrites, { zoneRewrites } from './lib/rewrites.js'
import securityHeaders from './lib/security-headers.js'

const withMDX = nextMdx({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [
      [
        remarkCodeHike,
        {
          theme: codeHikeTheme,
          lineNumbers: true,
          showCopyButton: true,
        },
      ],
      remarkGfm,
    ],
    rehypePlugins: [rehypeSlug],
    // This is required for `MDXProvider` component
    providerImportSource: '@mdx-js/react',
  },
})

const { getSecurityHeaderRules } = securityHeaders

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

/**
 * @type {import('next').NextConfig}
 */
function getBuildRelease() {
  const release = process.env.NEXT_PUBLIC_COMMIT_SHA || process.env.RENDER_GIT_COMMIT || process.env.VERCEL_GIT_COMMIT_SHA
  if (release) return release
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return undefined
  }
}

const nextConfig = {
  productionBrowserSourceMaps: process.env.INSTATUS_SOURCEMAPS === '1',
  env: { NEXT_PUBLIC_COMMIT_SHA: getBuildRelease() },
  basePath: '',
  async redirects() {
    return [
      { source: '/docs/guides', destination: '/docs/guides/getting-started', permanent: false },
      { source: '/feed.xml', destination: '/rss.xml', permanent: true },
      { source: '/blog/rss.xml', destination: '/rss.xml', permanent: true },
    ]
  },
  async rewrites() {
    const kb = 'https://openstead-kb.onrender.com/kb'
    return {
      beforeFiles: [
        ...zoneRewrites('/docs', 'http://127.0.0.1:3101/docs'),
        { source: '/kb', destination: kb },
        { source: '/kb/:path*', destination: `${kb}/:path*` },
      ],
      afterFiles: [],
      fallback: [],
    }
  },
  pageExtensions: ['landing.ts', 'landing.tsx', 'ts', 'tsx', 'md', 'mdx'],
  trailingSlash: false,
  transpilePackages: [
    // The client adapter must render with the React instance used by Next.js.
    '@instatus/otel',
    'ui',
    'ui-patterns',
    'common',
    'shared-data',
    'icons',
    'api-types',
    'marketing',
    // needed to make the octokit packages work in /changelog
    '@octokit/plugin-paginate-graphql',
  ],
  experimental: {
    // needed to make the octokit packages work in /changelog
    esmExternals: 'loose',
    // Keep the large MDX/Webpack compilation below Render's Node heap limit.
    webpackMemoryOptimizations: true,
    webpackBuildWorker: true,
    // Render exposes many CPUs but caps build memory at 8 GB.
    cpus: 2,
  },
  /**
   * Exclude huge directories from being traced into serverless functions
   * to avoid the max size limit for Serverless Functions on Vercel:
   * https://vercel.com/guides/troubleshooting-function-250mb-limit
   */
  outputFileTracingExcludes: {
    '*': [
      // Next.js build artifacts
      '.next/cache/**/*',
      '.next/static/**/*',
      // Next 16 creates `.next/lock` during `next build` and deletes it on exit. Routes that read
      // `process.cwd()` get the whole app dir traced, so Vercel would try to deploy the missing file.
      '.next/lock',
      // Static assets
      'public/**/*',
    ],
  },
  reactStrictMode: true,
  images: {
    dangerouslyAllowSVG: false,
    // Next 16 rejects local images with a query string (e.g. `/images/blog/foo/thumb.png?v=3`,
    // used for cache busting) unless `localPatterns` allows it. Omitting `search` allows any.
    localPatterns: [{ pathname: '/**' }],
    // Next 16 only allows `quality` values listed here (default is [75]); the app uses 75, 80 and 100.
    qualities: [75, 80, 100],
    remotePatterns,
  },
  async headers() {
    return [
      {
        source: '/rss.xml',
        headers: [
          { key: 'Content-Type', value: 'application/rss+xml; charset=utf-8' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      {
        source: '/changelog-rss.xml',
        headers: [
          { key: 'Content-Type', value: 'application/rss+xml; charset=utf-8' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Cache-Control', value: 'public, s-maxage=900, stale-while-revalidate=900' },
        ],
      },
      {
        source: '/changelog-rss/:slug.xml',
        headers: [
          { key: 'Content-Type', value: 'application/rss+xml; charset=utf-8' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Cache-Control', value: 'public, s-maxage=900, stale-while-revalidate=900' },
        ],
      },
      {
        source: '/changelog/:slug.md',
        headers: [
          { key: 'Content-Type', value: 'text/markdown; charset=utf-8' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Cache-Control', value: 'public, s-maxage=900, stale-while-revalidate=900' },
          { key: 'Vary', value: 'Accept' },
        ],
      },
      {
        source: '/changelog.md',
        headers: [
          { key: 'Content-Type', value: 'text/markdown; charset=utf-8' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Cache-Control', value: 'public, s-maxage=900, stale-while-revalidate=900' },
          { key: 'Vary', value: 'Accept' },
        ],
      },
      {
        source: '/',
        headers: [
          {
            key: 'Link',
            value:
              '</.well-known/api-catalog>; rel="api-catalog", </.well-known/ai-catalog.json>; rel="ai-catalog"',
          },
        ],
      },
      {
        source: '/.well-known/api-catalog',
        headers: [
          { key: 'content-type', value: 'application/linkset+json' },
          { key: 'access-control-allow-origin', value: '*' },
        ],
      },
      {
        source: '/.well-known/vercel/flags',
        headers: [
          {
            key: 'content-type',
            value: 'application/json',
          },
        ],
      },
      {
        source: '/schemas/:path*',
        headers: [
          { key: 'access-control-allow-origin', value: '*' },
          { key: 'cache-control', value: 'public, max-age=3600' },
        ],
      },
      {
        source: '/favicon/:slug*',
        headers: [{ key: 'cache-control', value: 'public, max-age=86400' }],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value:
              process.env.NEXT_PUBLIC_IS_PLATFORM === 'true' && process.env.VERCEL === '1'
                ? 'max-age=31536000; includeSubDomains; preload'
                : '',
          },
        ],
      },
      ...getSecurityHeaderRules(rewrites),
      {
        source: '/(docs|blog|kb|library)/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'all',
          },
        ],
      },
      {
        // Public auth pages are indexable; every other dashboard path stays noindex
        source: '/dashboard/:path((?!sign-in$|sign-up$).*)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex',
          },
        ],
      },
      {
        source: '/enterprise-terms',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/sla',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ]
  },
  typescript: {
    // On previews, typechecking is run via GitHub Action only for efficiency
    // On production, we turn it on to prevent errors from conflicting PRs getting into
    // prod
    ignoreBuildErrors: process.env.NEXT_PUBLIC_VERCEL_ENV === 'production' ? false : true,
  },
}

// next.config.js.
const configExport = () => {
  const plugins = [withMDX, withBundleAnalyzer]
  return plugins.reduce((acc, next) => next(acc), nextConfig)
}

export default configExport()
