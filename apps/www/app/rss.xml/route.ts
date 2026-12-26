import { CANONICAL_ORIGIN } from '@/lib/canonical'
import { getChangelogEntries } from '@/lib/changelog-repo'
import { getSortedPosts } from '@/lib/posts'

export const dynamic = 'force-dynamic'

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

export async function GET() {
  const blog = getSortedPosts({ directory: '_blog' })
    .filter((post) =>
      typeof post.publisher === 'string' &&
      post.publisher.toLowerCase() === 'openstead' &&
      post.draft !== true
    )
    .map((post) => ({
      title: post.title ?? '',
      url: CANONICAL_ORIGIN + post.url,
      date: new Date(post.date ?? ''),
      description: post.description ?? '',
    }))

  const changelog = await getChangelogEntries()
  const items = [
    ...blog,
    ...changelog.map((entry) => ({
      title: entry.frontmatter.title,
      url: `${CANONICAL_ORIGIN}/changelog/${encodeURIComponent(entry.slug)}`,
      date: new Date(entry.sortDate),
      description: entry.summary,
    })),
  ]
    .filter((item) => item.title && Number.isFinite(+item.date) && +item.date <= Date.now())
    .sort((a, b) => +b.date - +a.date)

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    '<title>Openstead Updates</title>',
    `<link>${CANONICAL_ORIGIN}</link>`,
    '<description>News and product updates from Openstead.</description>',
    '<language>en</language>',
    `<atom:link href="${CANONICAL_ORIGIN}/rss.xml" rel="self" type="application/rss+xml"/>`,
    ...items.map(({ title, url, date, description }) =>
      `<item><title>${escapeXml(title)}</title><link>${escapeXml(url)}</link><guid>${escapeXml(url)}</guid><description>${escapeXml(description)}</description><pubDate>${date.toUTCString()}</pubDate></item>`
    ),
    '</channel>',
    '</rss>',
  ].join('\n')

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=300',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
