// composables/useHaexHub.ts
export const useHaexHub = () => {
  // Get SDK instance from Nuxt plugin
  const nuxtApp = useNuxtApp()
  const haex = nuxtApp.$haex

  return {
    client: haex.client,
    state: haex.state,
    getTableName: haex.client.getTableName.bind(haex.client),
  }
}
