<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import Canvas from "../components/interact/rendering/Canvas.vue"; // CHANGED: path (doc: ./components/Canvas.vue)
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /shared-state-rendering (doc: /api/copilotkit, which 404s on Vite) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/shared-state-rendering/api/copilotkit">
    <div class="app-shell">
      <Canvas />
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
