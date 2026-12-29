import 'server-only'

import { createHash } from 'node:crypto'
import { after } from 'next/server'

const conversionId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

// Only the consented first-party form supplies this header. Never forward the form or its URL.
export function reportXLead(request: Request, email: unknown) {
  const token = process.env.X_PIXEL_TOKEN?.trim()
  const id = request.headers.get('X-Openstead-Conversion')
  if (!token || !id || !conversionId.test(id) || request.headers.get('sec-gpc') === '1') return
  if (typeof email !== 'string' || !email.trim()) return

  const conversion = {
    conversion_id: id,
    conversion_time: new Date().toISOString(),
    event_id: 'tw-qmxyf-qmxyh',
    identifiers: [
      { hashed_email: createHash('sha256').update(email.trim().toLowerCase()).digest('hex') },
    ],
  }

  after(async () => {
    try {
      const response = await fetch('https://ads-api.x.com/12/measurement/conversions/qmxyf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Pixel-Token': token },
        body: JSON.stringify({ conversions: [conversion] }),
        signal: AbortSignal.timeout(4000),
        redirect: 'error',
      })
      console.info('X conversion', conversion.event_id, response.status)
    } catch {
      console.warn('X lead conversion request failed')
    }
  })
}
