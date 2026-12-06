import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'

describe('releaseClientAfterRender disabled', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
    nuxtConfig: {
      nuxtQuery: { releaseClientAfterRender: false },
    },
  })

  it('keeps the server query cache after rendering', async () => {
    await $fetch<string>('/plain')
    const sizes = await $fetch<Record<string, number>>('/api/cache-sizes')
    expect(sizes['/plain']).toBeGreaterThan(0)
  })
})
