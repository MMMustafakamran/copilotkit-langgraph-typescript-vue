<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import SharedWorkspace from "../components/interact/shared-state/SharedWorkspace.vue"; // CHANGED: path (doc: ./components/SharedWorkspace.vue)
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /shared-state (doc: /api/copilotkit, which 404s on Vite) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/shared-state/api/copilotkit">
    <SharedWorkspace />
    <CopilotChat agent-id="workspace" />
  </CopilotKitProvider>
</template>
