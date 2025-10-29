// composables/useHaexHub.ts
export const useHaexHub = () => {
  // Get SDK instance from Nuxt plugin
  const nuxtApp = useNuxtApp()
  const haexhub = nuxtApp.$haexhub

  return {
    client: haexhub.client,
    getTableName: haexhub.client.getTableName.bind(haexhub.client),
  }
}
