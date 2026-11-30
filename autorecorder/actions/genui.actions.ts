/**
 * Page-specific takes for the generative UI + shared state pages (LangGraph TypeScript + Vue).
 * Each one runs the page's prompt, then checks the UI effect the doc promises (not only the reply text).
 * Render agent state in your app keeps runRenderingInAppAction in langgraph.actions.ts.
 */
import { type Page } from 'playwright';
import { type PageActionHandler } from '../core/types';
import { DEFAULT_ASSISTANT_MESSAGE_SELECTOR, runStandardAction, sendPrompt } from '../core/actions';
import { glideTo } from '../core/glide-click';

/** Wait for a selector; false on timeout. */
const appears = (page: Page, selector: string, timeoutMs: number) =>
  page.locator(selector).first().waitFor({ state: 'visible', timeout: timeoutMs }).then(() => true).catch(() => false);

/** Components as Tools: the doc's WeatherCard (<article><strong>city</strong><p>temp° · condition</p>) in the chat. */
export const runWeatherCardAction: PageActionHandler = async (page, config, _root, ctx) => {
  await sendPrompt(page, config.prompt ?? '', { timeoutMs: 20_000 });
  const card = page.locator('article:has(> strong):has(> p)').filter({ hasText: '°' }).first();
  const ok = await card.waitFor({ state: 'visible', timeout: 90_000 }).then(() => true).catch(() => false);
  if (!ok) return ctx.fail('No weather card rendered (useComponent show_weather)');
  await glideTo(page, card, 6000);
};

/** Tool Call Rendering: the doc's WeatherToolCard reaches its complete state (<article> with the <pre> result). */
export const runToolRenderingAction: PageActionHandler = async (page, config, _root, ctx) => {
  await sendPrompt(page, config.prompt ?? '', { timeoutMs: 20_000 });
  const ok = await appears(page, 'article pre', 90_000);
  if (!ok) return ctx.fail('The get_weather card never reached its complete state');
  await page.waitForTimeout(4000);
  await glideTo(page, page.locator('article pre').first(), 4000);
};

/** MCP Apps: the MCP server's UI shows in the chat as a sandboxed iframe. */
export const runMcpAppAction: PageActionHandler = async (page, config, _root, ctx) => {
  await sendPrompt(page, config.prompt ?? '', { timeoutMs: 20_000 });
  const ok = await appears(page, 'iframe', 120_000);
  if (!ok) return ctx.fail('No MCP App iframe rendered in the chat');
  await page.waitForTimeout(10_000);
};

/** State Rendering: the progress panel should leave "Idle" and show the draft while the agent runs. */
export const runStateRenderingAction: PageActionHandler = async (page, config, root, ctx) => {
  await runStandardAction(page, config, root, ctx);
  const status = (await page.locator('section[aria-live="polite"] p').first().textContent().catch(() => null))?.trim();
  const draft = await page.locator('section[aria-live="polite"] article').count();
  if (status === 'Idle' && draft === 0) ctx.fail('The progress panel stayed "Idle" with no draft after the run');
};

/** Shared State: the agent's notes show up in the doc's <ul>. */
export const runSharedStateAction: PageActionHandler = async (page, config, root, ctx) => {
  await runStandardAction(page, config, root, ctx);
  const ok = await appears(page, 'ul:has(+ button) li', 15_000);
  if (!ok) ctx.fail('No agent-written note appeared in the shared-state list');
};

/** State Streaming: state.document replaces "Waiting for a draft…" in the doc's <article>. */
export const runStreamingDocAction: PageActionHandler = async (page, config, root, ctx) => {
  await runStandardAction(page, config, root, ctx);
  const text = (await page.locator('article[aria-live="polite"] p').first().textContent().catch(() => null))?.trim() ?? '';
  if (!text || text.startsWith('Waiting for a draft')) ctx.fail('state.document never arrived: the article still says "Waiting for a draft…"');
};

/** Agent Read-Only Context: the doc's check step, the agent should answer "northstar". */
export const runReadonlyContextAction: PageActionHandler = async (page, config, root, ctx) => {
  await runStandardAction(page, config, root, ctx);
  const reply = (await page.locator(DEFAULT_ASSISTANT_MESSAGE_SELECTOR).last().textContent().catch(() => null)) ?? '';
  if (!/northstar/i.test(reply)) ctx.fail('The agent did not name the "northstar" workspace from useAgentContext');
};
