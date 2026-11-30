# Findings: CopilotKit docs, LangGraph (TypeScript) + Vue

Open doc defects for https://docs.copilotkit.ai/vue/langgraph-typescript (Vue 3 + Vite frontend, LangGraph TypeScript agents on the LangGraph CLI), found by following each page verbatim in this harness. Statuses are approximate until each page is probed (`"probed": false` in assignment.json).
Stack: @copilotkit/vue 1.90.0, @copilotkit/runtime 1.90.0 (committed lockfile; CI installs npm latest), @ag-ui/client 1.0.5, vue 3.5, vite 8; @langchain/langgraph 1.7, @langchain/langgraph-cli 1.8, @copilotkit/sdk-js 1.90; Node 26.7.0, npm 11; Microsoft Windows 11 Pro. Docs: https://docs.copilotkit.ai/vue/langgraph-typescript (snapshot 2026-11-30).

## Dev blockers

### [Quickstart](https://docs.copilotkit.ai/vue/langgraph-typescript)
- **#1** The LangGraph (TypeScript) Vue quickstart never connects a LangGraph agent. **Doc:** "This guide gets you to a working Vue app with a chat UI backed by a local Copilot Runtime and `BuiltInAgent`." Its only runtime is `server.ts` with `default: new BuiltInAgent({ model: "openai:gpt-6-luna", ... })`, and the callout says "If you already have a LangGraph ... agent, use your framework's quickstart for the runtime wiring". **Result:** the chat works, but it talks to CopilotKit's own agent; nothing on the page starts or registers a LangGraph agent. The guide pages here run on the LangGraph TypeScript quickstart's `sample_agent` through a `LangGraphAgent` in a harness runtime (`my-copilot-app/server.langgraph.ts`, `harness.agents.ts`).

### [Frontend Tools](https://docs.copilotkit.ai/vue/langgraph-typescript/frontend-tools)
- **#2** No backend code. **Doc:** the page gives only `src/components/DashboardAgent.vue` (the frontend tool registration) and `src/App.vue`. **Result:** a LangGraph agent only calls a frontend tool if its graph binds `state.copilotkit.actions`; the quickstart agent binds none, so the tool is never called. **Confirmed by harness:** works on the HITL Overview page's `frontend-tools.ts` graph (`ADDED:` in `server.chat.ts`).

### [Agent Config](https://docs.copilotkit.ai/vue/langgraph-typescript/agent-config) (linked from Configurable)
- **#3** No Vue frontend. **Doc:** "Most agents read the config from the context that the UI publishes with `useAgentContext`. The Built-in Agent reads it from `input.forwardedProps`, which the UI sets with the `properties` prop on `<CopilotKit>`." The page gives only `agent-config.ts`; its only frontend files are the React demo's. **Result:** a Vue reader has no config UI to publish tone / expertise / length, so the agent always uses its defaults. The harness's `AgentConfigChat.vue` is a hand-written stand-in (`ADDED:`).

### [State Rendering](https://docs.copilotkit.ai/vue/langgraph-typescript/generative-ui/state-rendering)
- **#15** The backend is only fragments and they don't feed the state the frontend reads. **Doc:** "This forwards the `write_document.document` tool argument into `state.document` while the model is still generating it." The snippets are the `copilotkitCustomizeConfig(...)` call plus `modelWithTools.invoke(...)` and a `copilotkitEmitState` loop; `ResearchProgress.vue` reads `status`, `draft`, `completed` and `total` from agent `researcher`. **Result:** no state annotation, model, tool or graph is given and no `researcher` agent is registered; the fragments write `document`, which the panel never renders, so it stays "Idle". **Confirmed by harness:** `researcher` runs on the React page's full `shared-state-streaming.ts` (`ADDED:`), and the panel still has nothing to show.

### [Shared State](https://docs.copilotkit.ai/vue/langgraph-typescript/shared-state)
- **#17** The agent is referenced but not given. **Doc:** "See `src/agent/shared-state-read-write.ts` for the bidirectional pattern: a `set_notes` tool emits a `Command({ update: ... })` to push agent-authored state, and a preferences-injecting chat node reads UI-authored state every turn." Only the `Preferences` interface and `AgentStateAnnotation` are shown. **Result:** no graph, `set_notes` tool or chat node, and agent `workspace` is never registered. **Confirmed by harness:** `workspace` runs on the React page's `shared-state-read-write.ts` (`ADDED:`).

### [State Streaming](https://docs.copilotkit.ai/vue/langgraph-typescript/shared-state/streaming)
- **#18** The backend is a single fragment. **Doc:** `copilotkitCustomizeConfig(config, { emitIntermediateState: [{ stateKey: "document", tool: "write_document", toolArgument: "document" }] })` and `modelWithTools.invoke(...)`; "The state key must exist in your agent state (`document` in this example)". **Result:** no state annotation with `document`, no `write_document` tool, no model or graph, and agent `writer` is never registered. **Confirmed by harness:** `writer` runs on the React page's `shared-state-streaming.ts` (`ADDED:`).

### [Agent Read-Only Context](https://docs.copilotkit.ai/vue/langgraph-typescript/shared-state/agent-readonly)
- **#19** The context never reaches a LangGraph TypeScript agent. **Doc:** "Sent to the agent with every run. The Built-in Agent adds each entry to its system prompt. A Python LangGraph agent adds the entries through `CopilotKitMiddleware`." Check step: "Ask the agent which workspace is active. It answers `northstar`." **Result:** nothing says how a LangGraph TS agent reads the context; the quickstart agent (plain `MessagesAnnotation`) can't name the workspace.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/vue/langgraph-typescript/human-in-the-loop/useInterrupt)
- **#21** No interrupting agent. **Doc:** under "The backend: `interrupt()` inside a tool" the only code is `frontend-tools.ts` (one `chat_node`, no `interrupt`); "The agent can expose a `schedule_meeting` tool that issues an interrupt with the meeting context", but no such tool is shown. **Result:** `MeetingChat.vue`'s `#interrupt` slot never fills; "Ask the agent to book a call. The picker appears in the chat" can't happen with the page's graph.

### [Headless Interrupts](https://docs.copilotkit.ai/vue/langgraph-typescript/human-in-the-loop/headless)
- **#22** Same gap. **Doc:** "The primitives" shows only the same `frontend-tools.ts` graph, then "Click **Start**. The agent pauses, and the panel shows **Approve** and **Cancel**." **Result:** nothing in the given graph pauses, so only Start shows.

### [Governed Action Approval UI](https://docs.copilotkit.ai/vue/langgraph-typescript/human-in-the-loop/governed-actions)
- **#23** (tool-call path, ⚠️) The page gives no agent. **Doc:** `App.vue` uses a plain `<CopilotChat />` (agent `default`) and no agent code. **Result:** the `approve_governed_action` card works only on a stand-in agent (the HITL Overview's `frontend-tools.ts`, `ADDED:`).
- **#24** (useInterrupt path, ❌) No backend for the interrupt. **Doc:** "For how your agent emits the interrupt, see Pausing the Agent for Input", which has no interrupt code either (#21); the resume handler calls `executeSideEffect`, never defined. **Result:** the "User approval required" card never renders.

### [Sub-agents](https://docs.copilotkit.ai/vue/langgraph-typescript/multi-agent/subagents)
- **#26** No Vue frontend for the main feature. **Doc:** "On the frontend, the delegation log is a reactive render of the `delegations` slot." No snippet follows; the Code tab is Next.js only (`page.tsx` with `@copilotkit/react-core/v2`, `delegation-log.tsx`, `route.ts` with `NextRequest`). **Result:** a Vue reader can only chat; no delegation log.

### [Readables](https://docs.copilotkit.ai/vue/langgraph-typescript/agent-app-context)
- **#27** (both variants) Wrong-framework frontend. **Doc:** "The signed-in user and the rows on screen live in your React app." Both options give `YourComponent.tsx` with `"use client"` and `import { useAgentContext } from "@copilotkit/react-core/v2"`. **Result:** no Vue code shares the colleagues, so the agent can't name them.

### [Configurable](https://docs.copilotkit.ai/vue/langgraph-typescript/configurable)
- **#29** Nothing runnable. **Doc:** the TypeScript tab is only `const result = await graph.invoke(input, { context: { tenantId: verifiedTenantId }, recursionLimit: 50 });` and "Read the validated context through the node's LangGraph runtime." **Result:** no frontend, no context schema, no node; nothing a reader can run.

### [Subgraphs](https://docs.copilotkit.ai/vue/langgraph-typescript/subgraphs)
- **#30** No Vue code. **Doc:** "All you need to do is subscribe to the agent state in your frontend:" with no snippet after it; the Demo/Code switcher shows the Sub-agents Next.js app, whose `subagents.ts` uses no subgraph. **Result:** nothing to build in Vue.

## Minor notes

- **#4** Prebuilt Components and the other chat pages: `runtime-url="/api/copilotkit"` 404s on Vite (no proxy, the runtime runs on its own port); the harness points each page at its runtime's full URL (`CHANGED:`).
- **#5** Prebuilt Components, Headless UI, Threads Drawer: the pages use agent ids (`my-agent`, `support`) that no runtime on the pages registers; registered in `server.chat.ts` (`CHANGED:`).
- **#6** Headless Threads: the step-1 `server.ts` uses `agent` and `verifyAppSession`, never defined (`ADDED:`).
- **#7** Prebuilt Components: `useConfigureSuggestions` must run "inside a child component of `CopilotKitProvider`"; that component is not shown (`StarterSuggestions.vue`).
- **#8** Slots: the page shows `SupportChat.vue` and the slot snippets, never the provider/app around them (`SlotsApp.vue`).
- **#10** Components as Tools: the page gives no agent; a LangGraph agent must bind the frontend `show_weather` tool. The harness uses the React page's `gen-ui-tool-based.ts` (`ADDED:`).
- **#11** Components as Tools: that stand-in's system prompt talks about charts; it binds `show_weather` anyway.
- **#12** Tool Call Rendering: the backend `tool-rendering.ts` stops after the `get_weather` tool (no model call, no graph); the rest is from the React page's file (`ADDED:`).
- **#13** Tool Call Rendering: the renderer reads `parameters.city`, but the backend tool's argument is `location`, so the card's city can be blank.
- **#14** MCP Apps: `server.ts` uses `agent` without defining it; the server URL `https://mcp.example.com/mcp` is a placeholder (the page's Excalidraw example is used, `CHANGED:`).
- **#16** Render agent state in your app: no agent is shown ("define it in the shared-state setup for that framework"); the stand-in `shared-state-read-write.ts` has no `title` / `items` state, so the check step ("The item's `data-done` changes to `true`") may not pass on it.
- **#20** HITL Overview: no `App.vue` / provider is shown ("Mount the registration component beneath CopilotKitProvider").
- **#25** WebMCP: `searchOrders()` is never defined (stubbed, `ADDED:`); the page gives no agent for the in-app chat.
- **#28** Readables (custom graph): `RunnableConfig`, `StateSchema` and `CopilotKitStateSchema` are used without imports, and no graph is built around `chat_node` (`ADDED:`).
- **#31** Shared State, State Streaming: the TypeScript snippet is introduced with "The sample below is the LangGraph (Python) version."

## Build-only

(none recorded yet: `vue-tsc` / `tsc` not run)
