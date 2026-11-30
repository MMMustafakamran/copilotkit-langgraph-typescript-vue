<script setup lang="ts">
// CHANGED: one Vite app, one root per doc page, chosen by path (the docs' main.ts mounts ./App.vue).
// One async route per page; a page whose import is broken only breaks its own route.
import { defineAsyncComponent } from "vue";
import QuickstartApp from "./pages/QuickstartApp.vue";
const page = (l: () => Promise<any>) => defineAsyncComponent(l);
const routes: Record<string, unknown> = {
  "/": QuickstartApp,
  "/quickstart": QuickstartApp,
  // ── chat pages
  "/prebuilt-components": page(() => import("./pages/PrebuiltComponentsApp.vue")),
  "/slots": page(() => import("./pages/SlotsApp.vue")),
  "/headless-ui": page(() => import("./pages/HeadlessUiApp.vue")),
  "/threads-drawer": page(() => import("./pages/ThreadsDrawerApp.vue")),
  "/headless-threads": page(() => import("./pages/HeadlessThreadsApp.vue")),
  "/frontend-tools": page(() => import("./pages/FrontendToolsApp.vue")),
  "/agent-config": page(() => import("./pages/AgentConfigApp.vue")),
  // ── end chat pages
  // ── genui pages (generative UI + shared state)
  "/tool-based": page(() => import("./pages/ToolBasedApp.vue")),
  "/tool-rendering": page(() => import("./pages/ToolRenderingApp.vue")),
  "/state-rendering": page(() => import("./pages/StateRenderingApp.vue")),
  "/mcp-apps": page(() => import("./pages/McpAppsApp.vue")),
  "/shared-state": page(() => import("./pages/SharedStateApp.vue")),
  "/shared-state-rendering": page(() => import("./pages/RenderingInAppApp.vue")),
  "/shared-state-streaming": page(() => import("./pages/StreamingApp.vue")),
  "/shared-state-readonly": page(() => import("./pages/AgentReadonlyApp.vue")),
  // ── end genui pages
  // ── interact pages (HITL, WebMCP, sub-agents, LangGraph pages)
  "/hitl": page(() => import("./pages/HitlApp.vue")),
  "/use-interrupt": page(() => import("./pages/interact/use-interrupt/App.vue")),
  "/headless-interrupts": page(() => import("./pages/interact/headless-interrupts/App.vue")),
  "/governed-actions": page(() => import("./pages/GovernedActionsApp.vue")),
  "/webmcp": page(() => import("./pages/WebmcpApp.vue")),
  "/subagents": page(() => import("./pages/SubagentsApp.vue")),
  "/agent-app-context-graph": page(() => import("./pages/interact/agent-app-context/GraphApp.vue")),
  "/agent-app-context-prebuilt": page(() => import("./pages/interact/agent-app-context/PrebuiltApp.vue")),
  "/subgraphs": page(() => import("./pages/interact/subgraphs/App.vue")),
  // ── end interact pages
};
const Root = routes[location.pathname.replace(/\/$/, "") || "/"] ?? QuickstartApp;
</script>
<template><component :is="Root" /></template>
