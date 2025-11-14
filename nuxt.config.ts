// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false }, // Disabled because DevTools don't work in sandboxed iframes
  modules: [
    '@nuxt/ui',
    '@haex-space/sdk/nuxt',
  ],
  ssr: false,
  router: {
    options: {
      hashMode: true,
    },
  },
})
