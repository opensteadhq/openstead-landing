import { defineConfig } from 'vitest/config'

export default defineConfig({
  oxc: { jsx: { runtime: 'automatic' } },
  test: {
    name: 'instatus-browser',
    environment: 'jsdom',
    include: ['lib/sentry-capture.test.tsx'],
    env: { NEXT_PUBLIC_IS_PLATFORM: 'true' },
  },
})
