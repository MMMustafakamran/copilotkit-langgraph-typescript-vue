<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import WorkspaceContext from "../components/interact/readonly/WorkspaceContext.vue"; // CHANGED: path (doc: ./components/WorkspaceContext.vue)
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /shared-state-readonly (doc: /api/copilotkit, which 404s on Vite) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/shared-state-readonly/api/copilotkit">
    <WorkspaceContext />
    <CopilotChat />
  </CopilotKitProvider>
</template>
