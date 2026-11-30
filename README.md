# copilotkit-langgraph-typescript-vue: CopilotKit docs QA (LangGraph TypeScript, Vue)

QA harness for https://docs.copilotkit.ai/vue/langgraph-typescript. Every reachable doc page has a route in a real Vue 3 + Vite app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
agent/           LangGraph TypeScript agents served by the LangGraph CLI: langgraph.json 8511 (quickstart sample_agent),
                 group-a 8512 (frontend tools, agent config), group-b 8513 (generative UI, shared state),
                 group-c 8514 (HITL, WebMCP, sub-agents, LangGraph pages); code in src/
my-copilot-app/  Vite app (5160), one root per doc page (src/App.vue routes by path, src/pages/);
                 runtime server.langgraph.ts (8510, one CopilotRuntime per path prefix, LangGraphAgents);
                 the quickstart's own server.ts (8515)
autorecorder/    clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/    docs snapshot used by the drift check
assignment.json  per-page status, findings and clip links
start-all.sh     starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. `agent/.env`: `OPENAI_API_KEY=...`; for the threads pages `my-copilot-app/.env.intelligence`: `CPK_INTELLIGENCE_API_KEY=...` (see `.env.example`).
2. `cd agent && npm ci`, `cd my-copilot-app && npm ci`, `cd autorecorder && npm ci`, then `bash start-all.sh`.
3. Open http://localhost:5160 (quickstart) or http://localhost:5160/<route>.
4. Probe pages headless: `cd autorecorder && npx tsx ../.qa/tools/probe.mts <page-id>...`; film a working page: `npm run record -- --pages=<page-id>`.
