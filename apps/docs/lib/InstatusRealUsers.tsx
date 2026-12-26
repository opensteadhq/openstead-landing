'use client'

import { RealUsers } from '@instatus/otel/next'

import { browserKey, release, serviceName } from './instatus'

export function InstatusRealUsers() {
  return (
    <RealUsers
      browserKey={browserKey}
      serviceName={serviceName}
      release={release}
      environment={process.env.NODE_ENV}
      sessionSampleRate={0.25}
    />
  )
}
