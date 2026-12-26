import { CANONICAL_ORIGIN } from '@/lib/canonical'

export function GET() {
  const origin = CANONICAL_ORIGIN
  const content = `# Openstead

> Openstead is a managed Postgres platform with tools for authentication, storage, realtime, and edge functions.

## Documentation

- [Documentation index](${origin}/docs/llms.txt): entry point for documentation and Markdown exports
- [Getting started](${origin}/docs/guides/getting-started): set up an Openstead project
- [Reference](${origin}/docs/reference): SDK, CLI, and Management API reference
- [Full documentation](${origin}/llms-full.txt): documentation in a single plain-text file
- [Knowledge base](${origin}/kb): troubleshooting and practical guides

## Platform

- [Pricing](${origin}/llms/pricing.txt): plans and current pricing
- [Dashboard](https://app.openstead.tech/organizations): manage your projects and organizations
- [Changelog](${origin}/changelog): product updates

## Optional

- [RSS feed](${origin}/rss.xml): subscribe to Openstead news and product updates
`

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
