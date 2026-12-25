const STATUS_API = 'https://api.instatus.com/status/status.openstead.tech/v3/summary.json'

export async function GET() {
  let status = 'UNKNOWN'
  try {
    const response = await fetch(STATUS_API, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    })
    if (response.ok) {
      const body = await response.json()
      if (typeof body?.page?.status === 'string') status = body.page.status
    }
  } catch {
    // Keep the status-page link usable when the status provider is unavailable.
  }

  return Response.json({ status }, {
    headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' },
  })
}
