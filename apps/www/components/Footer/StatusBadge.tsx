'use client'

import { useEffect, useState } from 'react'

export function StatusBadge() {
  const [status, setStatus] = useState('UNKNOWN')

  useEffect(() => {
    const controller = new AbortController()
    const refresh = async () => {
      try {
        const response = await fetch('/api-v2/status', {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(7000)]),
        })
        if (!response.ok) throw new Error('Status unavailable')
        const body = await response.json()
        setStatus(typeof body.status === 'string' ? body.status : 'UNKNOWN')
      } catch {
        if (!controller.signal.aborted) setStatus('UNKNOWN')
      }
    }
    void refresh()
    const interval = setInterval(refresh, 60000)
    return () => { controller.abort(); clearInterval(interval) }
  }, [])

  const label = status === 'UP'
    ? 'All systems operational'
    : status.includes('MAINTENANCE')
      ? 'Maintenance in progress'
      : status === 'UNKNOWN'
        ? 'System status'
        : 'Service issues reported'

  return (
    <a
      href="https://status.openstead.tech"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-7 shrink-0 items-center gap-2 whitespace-nowrap bg-transparent text-xs text-foreground-light transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      aria-label={`Openstead service status: ${label}`}
      data-testid="footer-status-badge"
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {label}
    </a>
  )
}
