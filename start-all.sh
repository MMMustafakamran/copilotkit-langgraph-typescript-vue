#!/usr/bin/env bash
# CHANGED: starts LangGraph (TypeScript) + Vue on its harness ports (QA-RULES §4: never 3000/8000; the doc's 8123/8200/5173 move too).
#   8511 quickstart agent: agent/langgraph.json, graph sample_agent (LangGraph CLI `dev --port`; the Vue quickstart gives no LangGraph agent, FINDINGS.md #1)
#   8512-8514 page agents: agent/group-{a,b,c}/langgraph.json, one LangGraph API server per group
#        (each from its own folder, so each keeps its own .langgraph_api/ store)
#   8510 runtime (my-copilot-app/server.langgraph.ts; doc: 8200), one CopilotRuntime per path prefix, LangGraphAgents
#   8515 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200 via its PORT override), quickstart route only
#   5160 Vite (doc: 5173)
# The LangGraph CLI binds localhost (IPv6 ::1 on dual-stack machines): clients use "localhost", never 127.0.0.1.
# Keys: agent/.env (OPENAI_API_KEY), my-copilot-app/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd agent && npx @langchain/langgraph-cli dev --port 8511 --no-browser > ../logs/agent-8511.log 2>&1) &
# ── PAGE AGENTS: one LangGraph API server per group (ports 8512-8514)
(cd agent/group-a && npx @langchain/langgraph-cli dev --port 8512 --no-browser > ../../logs/agent-8512.log 2>&1) &  # frontend tools, agent config
(cd agent/group-b && npx @langchain/langgraph-cli dev --port 8513 --no-browser > ../../logs/agent-8513.log 2>&1) &  # generative UI, shared state
(cd agent/group-c && npx @langchain/langgraph-cli dev --port 8514 --no-browser > ../../logs/agent-8514.log 2>&1) &  # HITL, WebMCP, sub-agents, LangGraph pages
# ── END PAGE AGENTS
cd my-copilot-app
(PORT=8510 npx tsx server.langgraph.ts > ../logs/runtime-8510.log 2>&1) &
# CHANGED: Vue quickstart: its own server.ts verbatim (BuiltInAgent), port 8200 -> 8515 via the doc's PORT override
(PORT=8515 npx tsx --env-file=../agent/.env server.ts > ../logs/runtime-8515.log 2>&1) &
(npm run dev > ../logs/vite-5160.log 2>&1) &
wait
