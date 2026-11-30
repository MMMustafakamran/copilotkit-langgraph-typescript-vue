<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessInterruptPanel from "./components/HeadlessInterruptPanel.vue";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /headless-interrupts (doc: /api/copilotkit); "interrupt-headless" = the page's frontend-tools.ts graph on 8514 -->
  <CopilotKitProvider runtime-url="http://localhost:8510/headless-interrupts/api/copilotkit">
    <HeadlessInterruptPanel />
  </CopilotKitProvider>
</template>
