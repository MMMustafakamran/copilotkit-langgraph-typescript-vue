// CHANGED: runtimes for the "interact" page group, mounted by server.langgraph.ts on 8510 (one per path prefix).
// Each page's runtime-url points at http://localhost:8510/<prefix>/api/copilotkit; each prefix registers the
// agent ids its page uses, as LangGraphAgents (harness.agents.ts). Graphs: agent/group-c/langgraph.json (8514).
//   frontend_tools              the HITL Overview / useInterrupt / Headless Interrupts pages' frontend-tools.ts
//   subagents                   the Sub-Agents page's subagents.ts (Code tab; same file on the Subgraphs Code tab)
//   agent_app_context_graph     Agent App Context, "Custom graph", TypeScript tabs
//   agent_app_context_prebuilt  Agent App Context, "Prebuilt agent", TypeScript tab (agenticChatGraph)
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { lg, GROUP_C } from "./harness.agents";

const frontendTools = () => lg(GROUP_C, "frontend_tools");
const subagents = () => lg(GROUP_C, "subagents");

const runtimes: Record<string, CopilotRuntime> = {
  // HITL Overview: CopilotChat with no agent-id -> "default"; the page's frontend-tools.ts graph.
  "/hitl": new CopilotRuntime({ agents: { default: frontendTools() } }),
  // Pausing the Agent for Input: MeetingChat.vue uses agent-id "gen-ui-interrupt"; the page's only
  // backend code is frontend-tools.ts (no interrupt() anywhere, FINDINGS.md #21).
  "/use-interrupt": new CopilotRuntime({ agents: { "gen-ui-interrupt": frontendTools() } }),
  // Headless Interrupts: HeadlessInterruptPanel.vue uses agent-id "interrupt-headless"; same frontend-tools.ts
  // graph (FINDINGS.md #22).
  "/headless-interrupts": new CopilotRuntime({ agents: { "interrupt-headless": frontendTools() } }),
  // Governed Action Approval UI: the page's App.vue uses "default" and the page gives no agent at all.
  // ADDED: stand-in agent, the frontend-tools.ts graph from the HITL Overview page (binds the forwarded
  // approve_governed_action tool); it has no interrupt, so the useInterrupt path can't fire (FINDINGS.md #23, #24).
  "/governed-actions": new CopilotRuntime({ agents: { default: frontendTools() } }),
  // WebMCP: the page needs no agent for browser-agent calls and gives none.
  // ADDED: stand-in agent for the in-page chat, the frontend-tools.ts graph from the HITL Overview page, so the
  // CopilotKit agent can call searchOrders too.
  "/webmcp": new CopilotRuntime({ agents: { default: frontendTools() } }),
  // Sub-Agents: the Code tab's subagents.ts (its page.tsx uses agent "subagents").
  "/subagents": new CopilotRuntime({ agents: { default: subagents(), subagents: subagents() } }),
  // Agent App Context (Readables): one prefix per implementation option.
  "/agent-app-context-graph": new CopilotRuntime({
    agents: { default: lg(GROUP_C, "agent_app_context_graph") },
  }),
  "/agent-app-context-prebuilt": new CopilotRuntime({
    agents: { default: lg(GROUP_C, "agent_app_context_prebuilt") },
  }),
  // Subgraphs: the page's Demo / Code switcher shows the Sub-Agents demo (same subagents.ts).
  "/subgraphs": new CopilotRuntime({ agents: { default: subagents(), subagents: subagents() } }),
};

export const interactListeners = Object.entries(runtimes).map(([prefix, runtime]) => ({
  prefix,
  listener: createCopilotNodeListener({ runtime, basePath: `${prefix}/api/copilotkit`, cors: true }),
}));
