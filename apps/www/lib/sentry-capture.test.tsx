import * as Instatus from '@instatus/otel/browser'
import { consentState } from 'common/consent-state'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import GlobalError from '../app/global-error'
import CustomError from '../pages/_error'

vi.hoisted(() => {
  // consent-state pulls in the shared browser helpers, which read this API at module load.
  window.matchMedia = vi.fn().mockReturnValue({ matches: false })
})

type LogRecord = { attributes: { key: string; value: { stringValue?: string; boolValue?: boolean } }[] }
type LogBatch = { resourceLogs: { scopeLogs: { logRecords: LogRecord[] }[] }[] }

const records: LogRecord[] = []
const events = () => records.map(({ attributes }) =>
  Object.fromEntries(attributes.map(({ key, value }) => [key, value.stringValue ?? value.boolValue]))
)

beforeAll(async () => {
  vi.stubGlobal('fetch', vi.fn(async (_url, options: RequestInit) => {
    const batch: LogBatch = JSON.parse(String(options.body))
    records.push(...batch.resourceLogs.flatMap(({ scopeLogs }) =>
      scopeLogs.flatMap(({ logRecords }) => logRecords)
    ))
    return new Response(null, { status: 200 })
  }))
  await import('../instrumentation-client')
})

beforeEach(() => {
  vi.spyOn(Math, 'random').mockReturnValue(0)
  records.length = 0
  consentState.hasConsented = true
})

afterEach(() => {
  vi.restoreAllMocks()
})

afterAll(async () => {
  consentState.hasConsented = false
  await Instatus.close()
  vi.unstubAllGlobals()
})

const captureGlobalError = async (error: Error) => {
  const frame = document.createElement('iframe')
  document.body.appendChild(frame)
  const frameDocument = frame.contentDocument
  if (!frameDocument) throw new Error('Missing frame document')
  const root = createRoot(frameDocument)
  try {
    await act(async () => root.render(<GlobalError error={error} />))
  } finally {
    await act(async () => root.unmount())
    frame.remove()
  }
}

const capturePagesError = async (err: Error) => {
  const props = await CustomError.getInitialProps({
    err,
    pathname: '/crash',
    query: {},
    AppTree: () => null,
  })
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root = createRoot(container)
  try {
    await act(async () => root.render(<CustomError {...props} />))
  } finally {
    await act(async () => root.unmount())
    container.remove()
  }
}

describe.each([
  ['app router', captureGlobalError],
  ['pages router', capturePagesError],
])('%s page crashes', (router, capture) => {
  it('sends the error to Instatus marked as a page crash', async () => {
    const message = `${router} render failed`
    await capture(new Error(message))
    await Instatus.flush()
    expect(events()).toEqual([
      expect.objectContaining({
        'exception.message': message,
      }),
    ])
  })

  it("does not send the page crash without the user's permission", async () => {
    consentState.hasConsented = false
    await capture(new Error('private render failed'))
    await Instatus.flush()
    expect(events()).toEqual([])
  })
})

describe('browser error reporting', () => {
  it.each([true, false])(
    "sends app errors only with the user's permission: %s",
    async (hasConsent) => {
      consentState.hasConsented = hasConsent
      const error = new Error(`application failed with consent ${hasConsent}`)
      error.stack = undefined
      Instatus.captureException(error)
      await Instatus.flush()
      expect(events()).toEqual(
        hasConsent
          ? [
              expect.objectContaining({
                'exception.message': error.message,
              }),
            ]
          : []
      )
    }
  )

  it('does not send browser extension messaging errors', async () => {
    Instatus.captureException(new Error('Invalid call to runtime.sendMessage(). Tab not found.'))
    await Instatus.flush()
    expect(events()).toEqual([])
  })
})
