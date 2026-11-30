// CHANGED: runtimes for the "chat" page group, mounted by server.langgraph.ts on 8510 (one per path prefix).
// The Vue pages use runtime-url="/api/copilotkit", which 404s on Vite (no proxy, no runtime on 5160), and agent
// ids no page registers ("my-agent", "support"), so each prefix registers the ids its page uses (LangGraphAgents,
// harness.agents.ts):
//   /api/copilotkit                default -> quickstart sample_agent 8511 (runtime info / health check)
//   /chat/api/copilotkit           default + my-agent -> sample_agent 8511 (Prebuilt Components, Slots, Headless UI)
//   /frontend-tools/api/copilotkit default -> agent/group-a frontend_tools (8512)
//   /agent-config/api/copilotkit   default + agent-config-demo -> agent/group-a agent_config_agent (8512)
//   /threads/api/copilotkit        Headless Threads step 1 server.ts (Intelligence), also used by Threads Drawer
import { CopilotKitIntelligence, CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { GROUP_A, lg, sampleAgent } from "./harness.agents";

try {
  process.loadEnvFile(".env.intelligence"); // CHANGED: local key file (gitignored); CI passes the env var
} catch {}

const runtimes: Record<string, CopilotRuntime> = {
  "": new CopilotRuntime({ agents: { default: sampleAgent() } }),
  "/chat": new CopilotRuntime({ agents: { default: sampleAgent(), "my-agent": sampleAgent() } }),
  // ADDED: the Frontend Tools page gives no agent; a LangGraph agent must bind the frontend tools to call them.
  // agent/src/showcase/frontend-tools.ts (the HITL Overview page's frontend-tools.ts) stands in.
  "/frontend-tools": new CopilotRuntime({ agents: { default: lg(GROUP_A, "frontend_tools") } }),
  "/agent-config": new CopilotRuntime({
    agents: {
      default: lg(GROUP_A, "agent_config_agent"),
      "agent-config-demo": lg(GROUP_A, "agent_config_agent"),
    },
  }),
};

const agent = sampleAgent(); // ADDED: the Headless Threads server.ts uses an undefined `agent`

async function verifyAppSession(_request: Request) {
  return { user: { id: "lgt-vue-qa-user", name: "LGT Vue QA" } }; // ADDED: never defined on the page; no auth here
}

// Only with a key: a missing key must not crash the shared runtime for the other pages.
if (process.env.CPK_INTELLIGENCE_API_KEY) {
  // --- Headless Threads doc, step 1 server.ts (verbatim apart from tagged lines) ---
  const runtime = new CopilotRuntime({
    agents: {
      default: agent,
      support: agent, // CHANGED: Threads Drawer's agent-id="support", never registered
      "my-agent": agent, // CHANGED: Headless Threads' agent-id="my-agent"; server.ts registers only `default`
    },
    intelligence: new CopilotKitIntelligence({
      apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
    }),
    identifyUser: async (request) => {
      const session = await verifyAppSession(request);
      if (!session?.user) throw new Error("Unauthorized");
      return { id: session.user.id, name: session.user.name };
    },
    // Each new thread is named from its first user message.
    // For a short title from a model, pass { model: "openai/gpt-5-mini" }.
    // Set to false to disable:
    // generateThreadNames: false,
    // lockTtlSeconds: 20,
    // lockHeartbeatIntervalSeconds: 15,
    // lockKeyPrefix: "my-app",
  });
  // --- end doc ---
  runtimes["/threads"] = runtime;
} else {
  console.warn("[server.chat] CPK_INTELLIGENCE_API_KEY not set: /threads runtime not mounted");
}

export const chatListeners = Object.entries(runtimes).map(([prefix, runtime]) => ({
  prefix,
  listener: createCopilotNodeListener({ runtime, basePath: `${prefix}/api/copilotkit`, cors: true }),
}));
