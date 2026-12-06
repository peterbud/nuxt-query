import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin({
  dependsOn: ['nuxt-query:plugin'],
  setup(nuxtApp) {
    // Runs after the module's own app:rendered hook
    nuxtApp.hook('app:rendered', () => {
      const store = globalThis as { __nqCacheSizes?: Record<string, number> }
      store.__nqCacheSizes ??= {}
      store.__nqCacheSizes[nuxtApp._route?.path ?? nuxtApp.ssrContext?.url ?? ''] = nuxtApp.$queryClient.getQueryCache().getAll().length
    })
  },
})
