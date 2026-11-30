/** Page group "genui": recorder entries (same shape as PAGES in pages.config.ts). */
import { type PageDefinition } from '../core/types';

const G = 'my-copilot-app/src/pages/genui';
const C = 'my-copilot-app/src/components/interact';
const RT = 'my-copilot-app/server.genui.ts';
const SC = 'agent/src/showcase';

export const PAGES_GENUI: PageDefinition[] = [
  {
    id: 'tool-based', name: 'Components as Tools (Vue)', videoName: 'ToolBased', videoFile: '08-ToolBased',
    docPath: 'generative-ui/tool-based', route: '/tool-based',
    ideFile: `${G}/tool-based/components/AgentExperience.vue`, startLine: 1, endLine: 18,
    extraTabs: [
      { filePath: `${G}/tool-based/components/WeatherCard.vue`, startLine: 1, endLine: 10 },
      { filePath: `${G}/tool-based/App.vue`, startLine: 1, endLine: 11 },
      { filePath: RT, startLine: 9, endLine: 13 },
      { filePath: `${SC}/gen-ui-tool-based.ts`, startLine: 50, endLine: 83 },
    ],
    prompt: 'What is the weather in Paris? Show it as a weather card.',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'tool-rendering', name: 'Tool Call Rendering (Vue)', videoName: 'ToolRendering', videoFile: '09-ToolRendering',
    docPath: 'generative-ui/tool-rendering', route: '/tool-rendering',
    ideFile: `${G}/tool-rendering/components/AgentExperience.vue`, startLine: 1, endLine: 15,
    extraTabs: [
      { filePath: `${G}/tool-rendering/components/WeatherToolCard.vue`, startLine: 1, endLine: 15 },
      { filePath: `${G}/tool-rendering/App.vue`, startLine: 1, endLine: 9 },
      { filePath: 'agent/src/vue/tool-rendering.ts', startLine: 1, endLine: 80 },
    ],
    prompt: 'What is the weather in Tokyo?',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'state-rendering', name: 'State Rendering (Vue)', videoName: 'StateRendering', videoFile: '10-StateRendering',
    docPath: 'generative-ui/state-rendering', route: '/state-rendering',
    ideFile: `${G}/state-rendering/components/ResearchProgress.vue`, startLine: 1, endLine: 21,
    extraTabs: [
      { filePath: `${G}/state-rendering/App.vue`, startLine: 1, endLine: 12 },
      { filePath: RT, startLine: 17, endLine: 19 },
      { filePath: `${SC}/shared-state-streaming.ts`, startLine: 45, endLine: 182 },
    ],
    prompt: 'Write a short report on why the sky is blue.', // the doc's own check step
    waitAfterPromptMs: 4000,
    // The doc promises the progress panel follows the agent state: status off Idle and the draft shown.
    expectUi: [{ name: 'progress-draft', selector: 'section[aria-live="polite"] article' }],
  },
  {
    id: 'mcp-apps', name: 'MCP Apps (Vue)', videoName: 'McpApps', videoFile: '11-McpApps',
    docPath: 'generative-ui/mcp-apps', route: '/mcp-apps',
    ideFile: RT, startLine: 38, endLine: 55,
    extraTabs: [
      { filePath: `${G}/mcp-apps/App.vue`, startLine: 1, endLine: 10 },
      { filePath: `${SC}/mcp-apps.ts`, startLine: 72, endLine: 118 },
    ],
    prompt: 'Use Excalidraw to draw a simple flowchart with three boxes: Start, Process, End.',
    waitAfterPromptMs: 25000,
  },
  {
    id: 'shared-state', name: 'Shared State (Vue)', videoName: 'SharedState', videoFile: '12-SharedState',
    docPath: 'shared-state', route: '/shared-state',
    ideFile: `${C}/shared-state/SharedWorkspace.vue`, startLine: 1, endLine: 36,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/SharedStateApp.vue', startLine: 1, endLine: 12 },
      { filePath: RT, startLine: 21, endLine: 23 },
      { filePath: `${SC}/shared-state-read-write.ts`, startLine: 60, endLine: 236 },
    ],
    prompt: 'Please remember that my favourite colour is green.',
    waitAfterPromptMs: 4000,
    expectUi: [{ name: 'agent-note', selector: 'ul:has(+ button) li' }],
  },
  {
    id: 'shared-state-rendering', name: 'Render agent state in your app (Vue)', videoName: 'SharedStateRendering', videoFile: '13-SharedStateRendering',
    docPath: 'shared-state/rendering-in-app', route: '/shared-state-rendering',
    ideFile: `${C}/rendering/Canvas.vue`, startLine: 1, endLine: 53,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/RenderingInAppApp.vue', startLine: 1, endLine: 14 },
      { filePath: RT, startLine: 25, endLine: 28 },
    ],
    prompt: 'Mark the prototype item as done.', // the doc's own check step
    waitAfterPromptMs: 8000,
    // The doc promises the prototype item's data-done flips to true on the canvas.
    expectUi: [{ name: 'prototype-done', selector: 'li[data-done="true"]', text: 'Build a prototype' }],
  },
  {
    id: 'shared-state-streaming', name: 'State Streaming (Vue)', videoName: 'SharedStateStreaming', videoFile: '14-SharedStateStreaming',
    docPath: 'shared-state/streaming', route: '/shared-state-streaming',
    ideFile: `${C}/streaming/StreamingDocument.vue`, startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/StreamingApp.vue', startLine: 1, endLine: 12 },
      { filePath: RT, startLine: 30, endLine: 32 },
      { filePath: `${SC}/shared-state-streaming.ts`, startLine: 45, endLine: 182 },
    ],
    prompt: 'Draft a short document: a four line poem about the sea.', // the doc's own check step
    waitAfterPromptMs: 5000,
  },
  {
    id: 'shared-state-readonly', name: 'Agent Read-Only Context (Vue)', videoName: 'SharedStateReadonly', videoFile: '15-SharedStateReadonly',
    docPath: 'shared-state/agent-readonly', route: '/shared-state-readonly',
    ideFile: `${C}/readonly/WorkspaceContext.vue`, startLine: 1, endLine: 15,
    extraTabs: [
      { filePath: 'my-copilot-app/src/pages/AgentReadonlyApp.vue', startLine: 1, endLine: 12 },
      { filePath: RT, startLine: 34, endLine: 35 },
      { filePath: 'agent/src/agent.ts', startLine: 1, endLine: 25 },
    ],
    prompt: 'Which workspace is active?', // the doc's own check step
    waitAfterPromptMs: 3000,
  },
];
