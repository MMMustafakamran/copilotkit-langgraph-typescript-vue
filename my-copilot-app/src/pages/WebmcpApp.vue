<script setup lang="ts">
// ADDED: the WebMCP page shows OrderSearch.vue only ("This code must run inside your existing CopilotKitProvider"); provider + chat as in the quickstart.
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import OrderSearch from "../components/interact/webmcp/OrderSearch.vue";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8510 /webmcp (frontend-tools.ts graph on 8514) -->
  <CopilotKitProvider runtime-url="http://localhost:8510/webmcp/api/copilotkit">
    <OrderSearch />
    <CopilotChat />
  </CopilotKitProvider>
</template>
