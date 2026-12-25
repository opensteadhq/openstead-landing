import { BASE_PATH } from '@/lib/constants'

// fetch doesn't add Next's basePath, so the route is called with it
export const SEARCH_V2_ENDPOINT = `${BASE_PATH}/api/search_v2`

// a query has to be longer than this to be searched, so nothing is submitted until the third character
export const SEARCH_V2_MIN_CHARACTERS = 2

export const SEARCH_SHORTCUT_KEY = 'k'

export const ASK_AI_SHORTCUT_KEY = 'i'

// Enable only when the standalone docs AI backend is configured.
export const DOCS_AI_ENABLED = process.env.NEXT_PUBLIC_DOCS_AI_ENABLED === 'true'
