/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take.
 * LangGraph (TypeScript) + Vue. Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  clickThroughAction,
  runAgentConfigAction,
  runHeadlessUiAction,
  runRenderingInAppAction,
  runSlotsAction,
} from './langgraph.actions';
import {
  runMcpAppAction,
  runReadonlyContextAction,
  runSharedStateAction,
  runStateRenderingAction,
  runStreamingDocAction,
  runToolRenderingAction,
  runWeatherCardAction,
} from './genui.actions';
import { runGovernedInterruptAction, runHeadlessInterruptAction } from './interact.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  // chat pages
  slots: runSlotsAction,
  'headless-ui': runHeadlessUiAction,
  'agent-config': runAgentConfigAction,
  // generative UI + shared state pages
  'tool-based': runWeatherCardAction,
  'tool-rendering': runToolRenderingAction,
  'state-rendering': runStateRenderingAction,
  'mcp-apps': runMcpAppAction,
  'shared-state': runSharedStateAction,
  'shared-state-rendering': runRenderingInAppAction,
  'shared-state-streaming': runStreamingDocAction,
  'shared-state-readonly': runReadonlyContextAction,
  // interactivity pages
  hitl: clickThroughAction(/Tomorrow at 09:00/, 12_000),
  'use-interrupt': clickThroughAction(/Tomorrow at 09:00/, 12_000),
  'headless-interrupts': runHeadlessInterruptAction,
  'governed-actions': clickThroughAction('Approve and run', 12_000),
  'governed-actions-interrupt': runGovernedInterruptAction,
};

/** Pages with no standard chat input: wait on what they do have, not the 30s input timeout. */
const READY_SELECTOR: Record<string, string> = {
  'headless-ui': 'input[aria-label="Message"], input, textarea',
  slots: 'button, textarea',
  'headless-interrupts': 'button',
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  // Vite serves modules lazily, so markup can be on screen before anything is wired to it.
  if (!config.docOnly) await waitForPageReady(page, { label: config.id, inputSelector: READY_SELECTOR[config.id] });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
