// CHANGED: the guide pages' Copilot Runtime. It is the Vue quickstart's server.ts (createCopilotNodeListener,
// cors: true) with LangGraphAgents in place of BuiltInAgent (see harness.agents.ts), one CopilotRuntime per path
// prefix so each page registers the agent ids it uses:
//   /<prefix>/api/copilotkit -> the page's own runtime (server.chat.ts, server.genui.ts, server.interact.ts)
// Port 8510 (doc: 8200, via the doc's own PORT override; QA-RULES §4).
import { createServer } from "node:http";
import { chatListeners } from "./server.chat"; // CHANGED (chat pages)
import { genuiListeners } from "./server.genui"; // CHANGED (generative UI and shared state pages)
import { interactListeners } from "./server.interact"; // CHANGED (HITL, WebMCP, sub-agents, LangGraph pages)

const listeners = [...chatListeners, ...genuiListeners, ...interactListeners].sort(
  (a, b) => b.prefix.length - a.prefix.length,
);

const port = Number(process.env.PORT ?? 8510);

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
