<template>
  <div v-if="isSetupComplete" class="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
    <NuxtPage />
  </div>
  <div v-else class="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
    <div class="text-center">
      <div class="mb-4 text-lg font-medium">Initializing extension...</div>
      <div class="text-sm text-gray-500 dark:text-gray-400">Setting up database tables</div>
    </div>
  </div>
</template>

<script setup lang="ts">
const isSetupComplete = ref(false);

// Initialize HaexHub and register setup hook
onMounted(async () => {
  const { client } = useHaexHub();

  // Register setup function (runs once after SDK initialization)
  // This is where you create tables, run migrations, etc.
  client.onSetup(async () => {
    console.log('[Setup] Creating database tables...');

    // Example: Create tables using raw SQL
    const tableName = client.getTableName('demo_table');
    await client.execute(`
      CREATE TABLE IF NOT EXISTS ${tableName} (
        id TEXT PRIMARY KEY,
        name TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('[Setup] Database tables created successfully');
  });

  // Wait for setup to complete before showing the app
  console.log('[app.vue] Waiting for setup completion...');
  await client.setupComplete();
  console.log('[app.vue] Setup complete, app ready');

  isSetupComplete.value = true;
});
</script>
