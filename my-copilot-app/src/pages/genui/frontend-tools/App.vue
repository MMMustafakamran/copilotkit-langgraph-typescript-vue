<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import DashboardAgent from "./components/DashboardAgent.vue";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8510 /frontend-tools (server.chat.ts). -->
  <CopilotKitProvider runtime-url="http://localhost:8510/frontend-tools/api/copilotkit">
    <DashboardAgent />
  </CopilotKitProvider>
</template>
