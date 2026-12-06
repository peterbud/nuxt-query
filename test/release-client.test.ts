import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'

describe('release client after render', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
  })

  it('clears the server query cache after dehydrating it', async () => {
    const html = await $fetch<string>('/plain')
    expect(html).toContain('server-query public')
    const sizes = await $fetch<Record<string, number>>('/api/cache-sizes')
    expect(sizes['/plain']).toBe(0)
  })
})
