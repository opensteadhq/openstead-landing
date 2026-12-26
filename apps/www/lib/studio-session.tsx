'use client'

import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react'

type StudioSession = { authenticated: boolean | null; email: string | null }

const StudioSessionContext = createContext<StudioSession>({ authenticated: null, email: null })

export function StudioSessionProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<StudioSession>({ authenticated: null, email: null })

  useEffect(() => {
    let active = true
    let controller: AbortController | undefined
    const refresh = async () => {
      controller?.abort()
      const request = new AbortController()
      controller = request
      try {
        const response = await fetch('https://app.openstead.tech/api/identity/session', {
          credentials: 'include',
          cache: 'no-store',
          signal: request.signal,
        })
        if (!response.ok) throw new Error('Studio session unavailable')
        const data = await response.json()
        if (active && !request.signal.aborted) {
          setSession({
            authenticated: typeof data.authenticated === 'boolean' ? data.authenticated : null,
            email: typeof data.email === 'string' ? data.email : null,
          })
        }
      } catch {
        if (active && !request.signal.aborted) setSession({ authenticated: null, email: null })
      }
    }
    void refresh()
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      active = false
      controller?.abort()
      window.removeEventListener('focus', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [])

  return <StudioSessionContext.Provider value={session}>{children}</StudioSessionContext.Provider>
}

export function useStudioSession() {
  return useContext(StudioSessionContext)
}
