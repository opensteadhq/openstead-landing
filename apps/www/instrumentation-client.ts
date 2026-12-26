import { init } from '@instatus/otel/browser'
import { hasConsented } from 'common/consent-state'
import {
  BROWSER_NOISE_IGNORE_ERRORS,
  BROWSER_TRANSLATION_DOM_ERRORS,
} from 'common/sentry'

import { release, serviceName } from './lib/instatus'

init({
  dsn: 'https://b85350ea81b9e8191cdbe427d75b5e2054e6@api.dashboard.instatus.com/sentry/1',
  serviceName,
  release,
  environment: process.env.NODE_ENV,
  ignoreErrors: [...BROWSER_NOISE_IGNORE_ERRORS, ...BROWSER_TRANSLATION_DOM_ERRORS],
  beforeSend(event) {
    return hasConsented() ? event : null
  },
})
