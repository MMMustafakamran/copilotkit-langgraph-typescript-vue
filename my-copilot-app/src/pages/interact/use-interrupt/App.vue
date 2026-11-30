<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingChat from "./components/MeetingChat.vue";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /use-interrupt (doc: /api/copilotkit); "gen-ui-interrupt" = the page's frontend-tools.ts graph on 8514 -->
  <CopilotKitProvider runtime-url="http://localhost:8510/use-interrupt/api/copilotkit">
    <MeetingChat />
  </CopilotKitProvider>
</template>
