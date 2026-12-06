import { defineEventHandler } from 'h3'

export default defineEventHandler(() => (globalThis as { __nqCacheSizes?: Record<string, number> }).__nqCacheSizes ?? {})
