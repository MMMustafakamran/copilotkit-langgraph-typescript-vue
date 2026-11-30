/**
 * Page-specific takes for the "interact" page group (HITL, interrupts, governed actions).
 * Pages not listed in `actions/index.ts` run the standard take (send the page's prompt, wait for the reply).
 */
import { type PageActionHandler } from '../core/types';
import { sendPrompt } from '../core/actions';
import { sleep } from '../core/overlays/cursor';
import { glideClick, glideTo } from '../core/glide-click';

/** Headless Interrupts: no chat. The doc's panel shows a Start button; after the run pauses it shows
 * Approve / Cancel ("Click Start. The agent pauses, and the panel shows Approve and Cancel."). */
export const runHeadlessInterruptAction: PageActionHandler = async (page, _config, _root, ctx) => {
  const start = page.getByRole('button', { name: 'Start' });
  await start.waitFor({ state: 'visible', timeout: 15_000 });
  await sleep(1200);
  await glideClick(page, start);
  const approve = page.getByRole('button', { name: 'Approve' });
  const ok = await approve.waitFor({ state: 'visible', timeout: 90_000 }).then(() => true).catch(() => false);
  if (!ok) {
    ctx.fail('After Start, the panel never showed Approve / Cancel (no interrupt reached the page).');
    return;
  }
  await glideTo(page, approve, 1200);
  await glideClick(page, approve);
  await sleep(10_000);
};

/** Governed actions, useInterrupt path: GovernedActionApproval.vue renders "User approval required" only for an
 * interrupt (the tool card never shows that text), then "Approve and run". */
export const runGovernedInterruptAction: PageActionHandler = async (page, config, _root, ctx) => {
  await sendPrompt(page, config.prompt ?? '', { timeoutMs: 20_000 });
  const card = page.getByText('User approval required').first();
  const ok = await card.waitFor({ state: 'visible', timeout: 90_000 }).then(() => true).catch(() => false);
  if (!ok) {
    ctx.fail('No interrupt approval card ("User approval required") rendered.');
    return;
  }
  const btn = page.locator('section', { has: card }).getByRole('button', { name: 'Approve and run' });
  await glideTo(page, btn, 1200);
  await glideClick(page, btn);
  await sleep(12_000);
};
