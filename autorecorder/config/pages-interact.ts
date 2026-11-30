/** Page group "interact": recorder entries (same shape as PAGES in pages.config.ts).
 * Runtime: my-copilot-app/server.interact.ts (one prefix per page); graphs: agent/group-c/langgraph.json (8514).
 * No entry (nothing a reader can run): configurable (no frontend, a 4-line graph.invoke fragment), guardrails
 * (Python only). Only ✅ pages are filmed; the ❌ / ⚠️ entries are here for probes. */
import { type PageDefinition } from '../core/types';

const C = 'my-copilot-app/src/components/interact';
const P = 'my-copilot-app/src/pages';
const I = 'my-copilot-app/src/pages/interact';
const A = 'agent/src/showcase';
const FRONTEND_TOOLS = { filePath: `${A}/frontend-tools.ts`, startLine: 12, endLine: 69 };

/** Agent App Context promises the agent names the colleagues the frontend shares (John Doe, Jane Smith, Bob Wilson). */
const NAMES_COLLEAGUES = {
  checks: [{
    selector: '[data-testid="copilot-assistant-message"]', last: true, contains: ['John Doe'], severity: 'fail' as const,
    message: 'The reply does not name the shared colleagues: {text}',
  }],
};
/** Sub-Agents / Subgraphs promise a visible delegation log rendered from the agent state's `delegations`. */
const DELEGATION_LOG = {
  checks: [{
    selector: '[class*="delegation" i], [data-testid*="delegation" i]', severity: 'fail' as const, timeoutMs: 5000,
    message: 'No delegation log rendered (only the chat reply).',
  }],
};

export const PAGES_INTERACT: PageDefinition[] = [
  {
    id: 'hitl', name: 'HITL Overview (Vue)', videoName: 'HumanInTheLoop', videoFile: '16-HumanInTheLoop',
    docPath: 'human-in-the-loop', route: '/hitl',
    ideFile: `${C}/hitl/MeetingApproval.vue`, startLine: 1, endLine: 17,
    extraTabs: [
      { filePath: `${C}/hitl/TimePickerCard.vue`, startLine: 1, endLine: 18 },
      FRONTEND_TOOLS,
      { filePath: `${P}/HitlApp.vue`, startLine: 1, endLine: 13 },
    ],
    prompt: 'Please schedule a meeting about the product roadmap with Sam.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'use-interrupt', name: 'Pausing the Agent for Input (Vue)', videoName: 'UseInterrupt', videoFile: '17-UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: '/use-interrupt',
    ideFile: `${I}/use-interrupt/components/MeetingChat.vue`, startLine: 1, endLine: 35,
    extraTabs: [
      FRONTEND_TOOLS,
      { filePath: `${I}/use-interrupt/App.vue`, startLine: 1, endLine: 11 },
    ],
    prompt: 'Please book an onboarding call with Alex from sales, my name is Sam.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'headless-interrupts', name: 'Headless Interrupts (Vue)', videoName: 'HeadlessInterrupts', videoFile: '18-HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: '/headless-interrupts',
    ideFile: `${I}/headless-interrupts/components/HeadlessInterruptPanel.vue`, startLine: 1, endLine: 34,
    extraTabs: [
      FRONTEND_TOOLS,
      { filePath: `${I}/headless-interrupts/App.vue`, startLine: 1, endLine: 11 },
    ],
    // The panel sends its own fixed prompt ("Prepare the governed action.") when Start is clicked.
    prompt: 'Prepare the governed action.',
    waitAfterPromptMs: 5000,
  },
  {
    // Tool-call approval with useHumanInTheLoop (the approve_governed_action card).
    id: 'governed-actions', name: 'Governed Action Approval UI (Vue)', videoName: 'GovernedActions', videoFile: '19-GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: '/governed-actions',
    ideFile: `${C}/governed/GovernedActionTool.vue`, startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: `${C}/governed/GovernedActionCard.vue`, startLine: 1, endLine: 44 },
      { filePath: `${C}/governed/GovernedActionApproval.vue`, startLine: 1, endLine: 58 },
      { filePath: `${P}/GovernedActionsApp.vue`, startLine: 1, endLine: 14 },
    ],
    prompt: 'Send an email to bob at example dot com saying hi. Before sending, call approve_governed_action with id a1, summary Send email to Bob, tool send_email, reference POL-7, verdict require_approval.',
    waitAfterPromptMs: 5000,
  },
  {
    // Inline approval with useInterrupt (GovernedActionApproval.vue), same App.vue and route.
    id: 'governed-actions-interrupt', name: 'Governed Action Approval UI, useInterrupt (Vue)', videoName: 'GovernedActionsInterrupt', videoFile: '20-GovernedActionsInterrupt',
    docPath: 'human-in-the-loop/governed-actions', route: '/governed-actions',
    ideFile: `${C}/governed/GovernedActionApproval.vue`, startLine: 1, endLine: 58,
    extraTabs: [{ filePath: `${P}/GovernedActionsApp.vue`, startLine: 1, endLine: 14 }],
    prompt: 'Send an email to bob at example dot com saying hi.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'webmcp', name: 'WebMCP (Vue)', videoName: 'WebMcp', videoFile: '21-WebMcp',
    docPath: 'webmcp', route: '/webmcp',
    ideFile: `${C}/webmcp/OrderSearch.vue`, startLine: 1, endLine: 23,
    extraTabs: [{ filePath: `${P}/WebmcpApp.vue`, startLine: 1, endLine: 13 }],
    prompt: 'Use the searchOrders tool to find my open orders.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'subagents', name: 'Sub-Agents (Vue)', videoName: 'SubAgents', videoFile: '25-SubAgents',
    docPath: 'multi-agent/subagents', route: '/subagents',
    ideFile: `${A}/subagents.ts`, startLine: 24, endLine: 140,
    extraTabs: [
      { filePath: `${A}/subagents.ts`, startLine: 142, endLine: 291 },
      { filePath: `${P}/SubagentsApp.vue`, startLine: 1, endLine: 13 },
    ],
    prompt: 'Write a short paragraph about why the sky is blue.',
    waitAfterPromptMs: 15000,
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
    demo: DELEGATION_LOG,
  },
  {
    id: 'agent-app-context-impl-graph', name: 'Agent App Context, custom graph (Vue)', videoName: 'AgentAppContextGraph', videoFile: '22-AgentAppContextGraph',
    docPath: 'agent-app-context?impl=graph', route: '/agent-app-context-graph',
    ideFile: `${A}/agent-app-context-graph.ts`, startLine: 1, endLine: 58,
    extraTabs: [{ filePath: `${I}/agent-app-context/GraphApp.vue`, startLine: 1, endLine: 13 }],
    prompt: 'Who are my colleagues?',
    waitAfterPromptMs: 4000,
    demo: NAMES_COLLEAGUES,
  },
  {
    id: 'agent-app-context-impl-prebuilt', name: 'Agent App Context, prebuilt agent (Vue)', videoName: 'AgentAppContextPrebuilt', videoFile: '23-AgentAppContextPrebuilt',
    docPath: 'agent-app-context?impl=prebuilt', route: '/agent-app-context-prebuilt',
    ideFile: `${A}/agent-app-context-prebuilt.ts`, startLine: 1, endLine: 11,
    extraTabs: [{ filePath: `${I}/agent-app-context/PrebuiltApp.vue`, startLine: 1, endLine: 13 }],
    prompt: 'Who are my colleagues?',
    waitAfterPromptMs: 4000,
    demo: NAMES_COLLEAGUES,
  },
  {
    // The Subgraphs page's Demo / Code switcher shows the Sub-Agents demo (Next.js); no Vue code on the page.
    id: 'subgraphs', name: 'Subgraphs (Vue)', videoName: 'Subgraphs', videoFile: '24-Subgraphs',
    docPath: 'subgraphs', route: '/subgraphs',
    ideFile: `${A}/subagents.ts`, startLine: 293, endLine: 359,
    extraTabs: [{ filePath: `${I}/subgraphs/App.vue`, startLine: 1, endLine: 14 }],
    prompt: 'Write a short blog post about why cats are great.',
    waitAfterPromptMs: 15000,
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
    demo: DELEGATION_LOG,
  },
];
