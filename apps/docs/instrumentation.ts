import type { Instrumentation } from 'next'

import { serviceName } from './lib/instatus'

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    if (process.env.INSTATUS_API_KEY) {
      const { captureMessage, init } = await import('@instatus/otel/node')
      const { UndiciInstrumentation } = await import('@opentelemetry/instrumentation-undici')
      init({
        apiKey: process.env.INSTATUS_API_KEY,
        siteId: 'cmy03mhoc02ur13q6aikbl6ip',
        serviceName,
        release: process.env.NEXT_PUBLIC_COMMIT_SHA,
        environment: process.env.NODE_ENV,
        tracesSampleRate: 0.25,
        instrumentations: [
          new UndiciInstrumentation({
            ignoreRequestHook(request) {
              return String(request.origin) === 'https://otel.instatus.com'
            },
          }),
        ],
      })
      const { observeRuntime } = await import('./lib/instatus-runtime')
      observeRuntime(serviceName)
      captureMessage(`${serviceName} telemetry initialized`, 'info')
    }
  }
}

export const onRequestError: Instrumentation.onRequestError = async (error) => {
  if (
    typeof error === 'object' &&
    error !== null &&
    'digest' in error &&
    error.digest === 'NEXT_HTTP_ERROR_FALLBACK;404'
  ) {
    return
  }

  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { captureException } = await import('@instatus/otel/node')
    captureException(error)
  }
}
