<script setup lang="ts">
// ADDED: the Subgraphs page gives no Vue code. "All you need to do is subscribe to the agent state in your
// frontend:" is followed by no snippet, and its Demo / Code switcher is the Sub-Agents Next.js app (page.tsx,
// delegation-log.tsx, route.ts). Provider + chat as in the quickstart, wired to that Code tab's subagents.ts
// (FINDINGS.md #30).
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /subgraphs (the Code tab's subagents.ts on 8514) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/subgraphs/api/copilotkit">
    <CopilotChat />
  </CopilotKitProvider>
</template>
