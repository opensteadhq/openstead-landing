import { describe, expect, it } from 'vitest'

import { config, proxy } from './proxy.landing'

describe('landing proxy', () => {
  it('passes page requests through without redirecting or rewriting', () => {
    const response = proxy(new Request('https://openstead.io', { headers: { host: 'openstead.io' } }))

    expect(response.status).toBe(200)
    expect(response.headers.get('x-middleware-rewrite')).toBeNull()
    expect(response.headers.get('location')).toBeNull()
  })

  it('redirects legacy visits and preserves the path and query', () => {
    const headers = { host: 'openstead.tech' }
    const url = 'https://openstead.tech/pricing?a=1'
    for (const method of ['GET', 'HEAD']) {
      expect(proxy(new Request(url, { headers, method })).status).toBe(308)
    }
    expect(proxy(new Request(url, { headers })).headers.get('location')).toBe(
      'https://openstead.io/pricing?a=1'
    )
    expect(proxy(new Request(url, { headers, method: 'POST' })).status).toBe(200)
  })

  it('excludes Next.js assets from the matcher', () => {
    expect(config.matcher).toEqual([
      '/((?!_next/static|_next/image|_next/data|favicon.ico|__nextjs).*)',
    ])
  })
})
