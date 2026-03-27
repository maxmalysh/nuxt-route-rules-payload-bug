// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  experimental: {
    payloadExtraction: true,
  },

  routeRules: {
    // ❌ BUG: causes "No match found" for _payload.json on client-side navigation
    '/:slug/about': { cache: { swr: true, maxAge: 180, staleMaxAge: 28800 } },

    // ✅ WORKS: identical rule but with two dynamic segments before the static segment
    '/:locale/:slug/about': { cache: { swr: true, maxAge: 180, staleMaxAge: 28800 } },
  },
})
