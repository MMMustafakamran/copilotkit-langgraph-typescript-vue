<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import ResearchProgress from "./components/ResearchProgress.vue";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /state-rendering (doc: /api/copilotkit, which 404s on Vite) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/state-rendering/api/copilotkit">
    <ResearchProgress />
    <CopilotChat agent-id="researcher" />
  </CopilotKitProvider>
</template>
