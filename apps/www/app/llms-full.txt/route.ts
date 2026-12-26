import { fetchDocsMarkdown } from '@/lib/docs-markdown'

export const dynamic = 'force-dynamic'

export async function GET() {
  const docs = await fetchDocsMarkdown('full.md')
  if (!docs?.body) {
    return new Response('Openstead documentation is temporarily unavailable.\n', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    })
  }

  return new Response(docs.body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
