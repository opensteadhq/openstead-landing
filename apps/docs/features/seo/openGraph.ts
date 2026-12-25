import { MISC_URL, PROD_URL } from '~/lib/constants'

export function generateOpenGraphImageMeta({
  type,
  title,
  description,
}: {
  type: string
  title: string
  description?: string
}) {
  return {
    url: MISC_URL ? `${MISC_URL}/functions/v1/og-images?site=docs&type=${encodeURIComponent(type)}&title=${encodeURIComponent(title)}&description=${encodeURIComponent(description ?? 'undefined')}` : `${PROD_URL}/favicon/android-icon-512x512.png`,
    width: 800,
    height: 600,
    alt: title,
  }
}
