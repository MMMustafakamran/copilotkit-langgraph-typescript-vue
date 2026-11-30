<script setup lang="ts">
// ADDED: the HITL Overview shows MeetingApproval.vue only ("Mount the registration component beneath CopilotKitProvider"); provider + chat as in the quickstart.
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingApproval from "../components/interact/hitl/MeetingApproval.vue"; // CHANGED: path (doc: src/components/)
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /hitl (the page's frontend-tools.ts graph on 8514) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/hitl/api/copilotkit">
    <MeetingApproval />
    <CopilotChat />
  </CopilotKitProvider>
</template>
