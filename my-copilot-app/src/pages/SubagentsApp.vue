<script setup lang="ts">
// ADDED: the Sub-Agents page gives no Vue frontend code: "Rendering a live delegation log" has no snippet, and its
// Code tab is a Next.js app (page.tsx, delegation-log.tsx, route.ts, @copilotkit/react-core/v2). Provider + chat as
// in the quickstart, so the page's agent can at least be talked to (FINDINGS.md #26).
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /subagents (the Code tab's subagents.ts on 8514) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/subagents/api/copilotkit">
    <CopilotChat />
  </CopilotKitProvider>
</template>
