import { afterEach, describe, expect, it, vi } from 'vitest'
import { GET } from './route'

afterEach(() => vi.unstubAllGlobals())

describe('public service status', () => {
  it('reads the current state from the public Openstead status API', async () => {
    const fetcher = vi.fn().mockResolvedValue(Response.json({ page: { status: 'UP' } }))
    vi.stubGlobal('fetch', fetcher)
    expect(await (await GET()).json()).toEqual({ status: 'UP' })
    expect(fetcher.mock.calls[0][0]).toBe('https://api.instatus.com/status/status.openstead.tech/v3/summary.json')
  })

  it('preserves incidents instead of claiming operational status', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ page: { status: 'HASISSUES' } })))
    expect(await (await GET()).json()).toEqual({ status: 'HASISSUES' })
  })

  it('falls back to an unverified state when the provider fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('timeout')))
    expect(await (await GET()).json()).toEqual({ status: 'UNKNOWN' })
  })
})
