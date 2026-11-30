<script setup lang="ts">
// ADDED: the Agent App Context page ("Prebuilt agent") gives its frontend only as React (YourComponent.tsx:
// "use client", useAgentContext from @copilotkit/react-core/v2, useState). Nothing a Vue reader can use, so there is
// no context to share: provider + chat as in the quickstart, wired to the page's TypeScript agent (FINDINGS.md #27).
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /agent-app-context-prebuilt (agenticChatGraph on 8514) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/agent-app-context-prebuilt/api/copilotkit">
    <CopilotChat />
  </CopilotKitProvider>
</template>
