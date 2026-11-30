// CHANGED: runtimes for the "genui" page group (generative UI + shared state), mounted by server.langgraph.ts on
// 8510 (one per path prefix). Each page's runtime-url points at http://localhost:8510/<prefix>/api/copilotkit;
// each prefix registers the agent ids its page uses, as LangGraphAgents (harness.agents.ts). Graphs on 8513 are
// listed in agent/group-b/langgraph.json.
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { lg, sampleAgent, GROUP_B } from "./harness.agents";

const runtimes: Record<string, CopilotRuntime> = {
  // ADDED: Components as Tools gives no agent on the Vue page; the React page's gen-ui-tool-based.ts
  // (binds the frontend's useComponent tools) stands in.
  "/tool-based": new CopilotRuntime({ agents: { default: lg(GROUP_B, "gen_ui_tool_based") } }),

  // CHANGED: Tool Call Rendering's agent/src/vue/tool-rendering.ts (doc snippet + the React page's rest).
  "/tool-rendering": new CopilotRuntime({ agents: { default: lg(GROUP_B, "tool_rendering") } }),

  // ADDED: State Rendering gives only fragments of an agent (cut from shared-state-streaming.ts) and never
  // registers "researcher"; the React page's shared-state-streaming.ts, the file the fragments come from.
  "/state-rendering": new CopilotRuntime({ agents: { researcher: lg(GROUP_B, "shared_state_streaming") } }),

  // ADDED: Shared State shows only the state annotation of shared-state-read-write.ts and never registers
  // "workspace"; the React page's shared-state-read-write.ts.
  "/shared-state": new CopilotRuntime({ agents: { workspace: lg(GROUP_B, "shared_state_read_write") } }),

  // ADDED: Render agent state in your app shows no agent; it points to the Shared State setup, so that
  // page's agent (shared-state-read-write.ts) is the "default" agent here. It has no title/items state and
  // no tool that writes items, so the page's check step (mark the prototype done) can't happen on it.
  "/shared-state-rendering": new CopilotRuntime({ agents: { default: lg(GROUP_B, "shared_state_read_write") } }),

  // ADDED: State Streaming shows only the copilotkitCustomizeConfig fragment and never registers "writer";
  // the React page's shared-state-streaming.ts, the file the fragment comes from.
  "/shared-state-streaming": new CopilotRuntime({ agents: { writer: lg(GROUP_B, "shared_state_streaming") } }),

  // CHANGED: Agent Read-Only Context shows no agent: "default" is the quickstart agent a reader already has.
  "/shared-state-readonly": new CopilotRuntime({ agents: { default: sampleAgent() } }),
};

// ADDED: the MCP Apps server.ts uses `agent` without defining it; the React page's mcp-apps.ts graph.
const agent = lg(GROUP_B, "mcp_apps");

// --- MCP Apps doc, server.ts (verbatim apart from tagged lines) ---
const runtime = new CopilotRuntime({
  agents: { default: agent },
  mcpApps: {
    servers: [
      {
        type: "http",
        url: "https://mcp.excalidraw.com", // CHANGED: the doc's placeholder https://mcp.example.com/mcp; Excalidraw is the page's own example server
        serverId: "support-tools",
      },
    ],
  },
});
// --- end doc ---
runtimes["/mcp-apps"] = runtime;

export const genuiListeners = Object.entries(runtimes).map(([prefix, runtime]) => ({
  prefix,
  listener: createCopilotNodeListener({ runtime, basePath: `${prefix}/api/copilotkit`, cors: true }),
}));
