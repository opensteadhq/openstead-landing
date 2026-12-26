import { fetchDocsMarkdown } from '@/lib/docs-markdown'
import { generatePricingContent } from '@/lib/llms'

export const dynamic = 'force-dynamic'

function textResponse(content: string) {
  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}

// Product overview slugs and pricing.txt are 301-redirected to /<slug>.md in
// apps/www/lib/redirects/, so this handler typically only sees per-SDK
// reference files. The pricing branch stays as a fallback in case the redirect
// is bypassed.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  if (!/^[a-z0-9][a-z0-9-]*\.txt$/.test(slug)) {
    return new Response('Not Found', { status: 404 })
  }

  if (slug === 'pricing.txt') {
    return textResponse(generatePricingContent())
  }

  const filename = slug.replace(/\.txt$/, '.md')
  const response = await fetchDocsMarkdown(`reference/${filename}`)
  if (response) return textResponse(await response.text())

  return new Response('Not Found', { status: 404 })
}
