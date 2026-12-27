import { afterEach, expect, test, vi } from 'vitest'

import { onRequestError } from './instrumentation'

const { captureException } = vi.hoisted(() => ({ captureException: vi.fn() }))
vi.mock('@instatus/otel/node', () => ({ captureException }))

afterEach(() => {
  vi.unstubAllEnvs()
  vi.clearAllMocks()
})

const request = { path: '/docs/guides/platform/Sending', method: 'GET', headers: {} }
const context = {
  routerKind: 'App Router',
  routePath: '/guides/platform/[[...slug]]',
  routeType: 'render',
  revalidateReason: undefined,
} as const

test('skips reporting Next.js not-found errors from guide metadata', async () => {
  vi.stubEnv('NEXT_RUNTIME', 'nodejs')
  const { notFound } = await import('next/navigation')
  let error: unknown
  try {
    notFound()
  } catch (caught) {
    error = caught
  }
  expect(error).toHaveProperty('digest', 'NEXT_HTTP_ERROR_FALLBACK;404')
  await onRequestError(error, request, context)
  expect(captureException).not.toHaveBeenCalled()
})

test('reports unexpected metadata errors', async () => {
  vi.stubEnv('NEXT_RUNTIME', 'nodejs')
  const error = new Error('Metadata generation failed')
  await onRequestError(error, request, context)
  expect(captureException).toHaveBeenCalledWith(error)
})
