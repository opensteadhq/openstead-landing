import { describe, expect, it } from 'vitest'

import { resolveBlogSlug } from './posts'

describe('blog posts', () => {
  it('does not expose the removed inherited posts', () => {
    expect(resolveBlogSlug('supabase-postgres-13')).toBeUndefined()
  })

  it('ignores the publishing README', async () => {
    const { getSortedPosts, getAllPostSlugs } = await import('./posts')
    expect(getSortedPosts({ directory: '_blog' })).toEqual([])
    expect(getAllPostSlugs('_blog')).toEqual([])
  })
})
