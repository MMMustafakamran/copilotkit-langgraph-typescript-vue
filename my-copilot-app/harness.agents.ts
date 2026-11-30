// CHANGED: one LangGraphAgent per (LangGraph API server, graph). No Vue page registers its LangGraph TypeScript
// agent: the Vue quickstart only gives a BuiltInAgent server.ts (FINDINGS.md #1) and its callout sends readers to
// their framework's quickstart for the runtime wiring, which is `new LangGraphAgent({ deploymentUrl, graphId })`.
// The LangGraph CLI binds localhost (IPv6 ::1 on dual-stack machines): clients use "localhost", never 127.0.0.1.
//   8511 quickstart agent (agent/langgraph.json, graph sample_agent)
//   8512 page agents group A (agent/group-a: chat, frontend tools, agent config)
//   8513 page agents group B (agent/group-b: generative UI, shared state)
//   8514 page agents group C (agent/group-c: HITL, WebMCP, sub-agents, LangGraph pages)
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

export const QUICKSTART = 8511;
export const GROUP_A = 8512;
export const GROUP_B = 8513;
export const GROUP_C = 8514;

export const lg = (port: number, graphId: string) =>
  new LangGraphAgent({ deploymentUrl: `http://localhost:${port}`, graphId });

/** The quickstart's sample_agent: the default agent for the guide pages that bring no agent of their own. */
export const sampleAgent = () => lg(QUICKSTART, "sample_agent");
