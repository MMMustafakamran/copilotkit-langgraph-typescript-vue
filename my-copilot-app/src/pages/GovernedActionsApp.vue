<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import GovernedActionApproval from "../components/interact/governed/GovernedActionApproval.vue"; // CHANGED: path (doc: ./components/)
import GovernedActionTool from "../components/interact/governed/GovernedActionTool.vue"; // CHANGED: path (doc: ./components/)
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /governed-actions (doc: /api/copilotkit). The page gives no agent: "default" is a stand-in (server.interact.ts) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/governed-actions/api/copilotkit">
    <GovernedActionApproval />
    <GovernedActionTool />
    <CopilotChat />
  </CopilotKitProvider>
</template>
