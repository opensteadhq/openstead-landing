'use client'

import { hasConsented, IS_PLATFORM, useConsentState } from 'common'
import Script from 'next/script'
import { useEffect, useState, type MouseEvent } from 'react'

type PixelWindow = Window & {
  twq?: (command: 'event', id: string, params: Record<string, unknown>) => void
}

const baseCode = `!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','qmxyf');`

function canTrack() {
  if (typeof window === 'undefined' || !accepted()) return false
  if ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl) return false
  // X reads the page URL. Never initialise it on a credential-bearing link.
  const url = new URL(window.location.href)
  return (
    !url.hash.includes('=') &&
    !/\/(?:auth\/)?callback(?:\/|$)/i.test(url.pathname) &&
    !Array.from(url.searchParams.keys()).some((key) =>
      /token|secret|password|email|^code$|^auth_id$|^key$/i.test(key)
    )
  )
}

function send(id: string, params: Record<string, unknown>) {
  try {
    const pixel = (window as PixelWindow).twq
    if (!pixel || !canTrack()) return false
    pixel('event', id, { conversion_id: params.conversion_id ?? crypto.randomUUID(), ...params })
    return true
  } catch {
    // A blocked pixel must never interrupt the user's action.
    return false
  }
}

// Share one ID per submission, including when the browser blocks the pixel script.
export function prepareXLead() {
  const id = canTrack() && typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : undefined
  const headers: Record<string, string> = {}
  if (id) headers['X-Openstead-Conversion'] = id
  return {
    headers,
    confirmed() {
      if (id) send('tw-qmxyf-qmxyh', { status: 'success', conversion_id: id })
    },
  }
}

const managed = IS_PLATFORM && Boolean(process.env.NEXT_PUBLIC_USERCENTRICS_RULESET_ID)
const preferenceKey = 'openstead.x-ads'
function preference() {
  try {
    return localStorage.getItem(preferenceKey)
  } catch {
    return 'deny'
  }
}

function accepted() {
  return managed ? hasConsented() : preference() === 'allow'
}

export function XPixel() {
  const { hasAccepted } = useConsentState()
  const [choice, setChoice] = useState<string | null>()
  useEffect(() => {
    if (!managed) setChoice(preference())
  }, [])

  function choose(value: 'allow' | 'deny') {
    setChoice(value)
    try {
      localStorage.setItem(preferenceKey, value)
    } catch {
      // Keep tracking disabled if the decision cannot be stored.
    }
  }

  if (
    typeof window === 'undefined' ||
    ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)
  )
    return null
  if (!managed && choice === null) {
    return (
      <aside
        aria-label="Advertising preferences"
        className="fixed bottom-4 right-4 left-4 z-50 max-w-sm rounded-xl border bg-background p-4 text-sm text-foreground shadow-lg sm:left-auto"
      >
        Allow X to measure which ads lead to signups and downloads using cookies?
        <div className="mt-3 flex gap-4">
          <button type="button" className="underline" onClick={() => choose('deny')}>
            Decline
          </button>
          <button type="button" className="underline" onClick={() => choose('allow')}>
            Allow
          </button>
        </div>
      </aside>
    )
  }
  if (!(managed ? hasAccepted : choice === 'allow') || !canTrack()) return null
  return (
    <Script id="openstead-x-pixel" strategy="afterInteractive">
      {baseCode}
    </Script>
  )
}

// Only count a brand asset after the file is available and the browser starts saving it.
export async function downloadBrandAsset(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    !canTrack()
  )
    return
  const { href, pathname, origin } = event.currentTarget
  if (origin !== location.origin || !pathname.startsWith('/brand-assets')) return
  event.preventDefault()
  const link = document.createElement('a')
  link.download = pathname.split('/').pop() || ''
  try {
    const response = await fetch(href)
    if (!response.ok || response.headers.get('content-type')?.includes('text/html'))
      throw new Error()
    const blob = await response.blob()
    if (!blob.size) throw new Error()
    link.href = URL.createObjectURL(blob)
  } catch {
    link.href = href
    link.click()
    return
  }
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
  send('tw-qmxyf-qmxyi', {
    contents: [{ content_id: pathname, content_name: link.download, num_items: 1 }],
  })
}
