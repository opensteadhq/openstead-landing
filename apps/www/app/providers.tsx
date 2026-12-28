'use client'

import { useConsentToast } from 'ui-patterns/consent'
import { ThemeProvider } from 'common'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { TooltipProvider } from 'ui'
import { Toaster } from './toaster'
import { StudioSessionProvider } from '@/lib/studio-session'

function Providers({ children }: { children: React.ReactNode }) {
  useConsentToast()

  return (
    <NuqsAdapter>
      <ThemeProvider>
        <TooltipProvider delayDuration={0}>
          <Toaster />
          <StudioSessionProvider>{children}</StudioSessionProvider>
        </TooltipProvider>
      </ThemeProvider>
    </NuqsAdapter>
  )
}

export default Providers
