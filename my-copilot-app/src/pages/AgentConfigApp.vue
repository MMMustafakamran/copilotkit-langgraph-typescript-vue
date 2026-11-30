<script setup lang="ts">
// HARNESS: no Vue provider on the page (only React <CopilotKit runtimeUrl="/api/copilotkit-agent-config">).
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import "@copilotkit/vue/styles.css";
import AgentConfigChat from "../components/chat/AgentConfigChat.vue";
</script>

<template>
  <!-- CHANGED: runtime 8510 /agent-config registers "agent-config-demo" + default -> the page's agent-config.ts (agent/group-a, 8512) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/agent-config/api/copilotkit">
    <AgentConfigChat />
  </CopilotKitProvider>
</template>
