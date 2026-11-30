<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /mcp-apps, the doc's server.ts with mcpApps (doc: /api/copilotkit, which 404s on Vite) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/mcp-apps/api/copilotkit">
    <main style="height: 100dvh"><CopilotChat /></main>
  </CopilotKitProvider>
</template>
