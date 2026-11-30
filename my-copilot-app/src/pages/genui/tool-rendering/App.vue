<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /tool-rendering (doc: /api/copilotkit, which 404s on Vite) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/tool-rendering/api/copilotkit"><AgentExperience /></CopilotKitProvider>
</template>
