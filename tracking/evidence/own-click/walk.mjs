// ADR-0143 walk (November 29): Settings › "Approve with my own click" on a throwaway database,
// fixture provider ($0). Start ../owner-actions/stack.mjs first.
// node tracking/evidence/own-click/walk.mjs <out-dir>
import { join } from 'node:path';
import { writeFileSync } from 'node:fs';
import { session, WEB } from '../autopilot-friction/lib.mjs';
const out = process.argv[2] ?? '.';
const s = await session();
const seed = await s.cli('seed-discovery', 'Own click walk');
const ws = seed.workspace?.id ?? seed.workspace;
const { b, page, errors } = await s.browser();
await page.goto(`${WEB}/#/settings/general?ws=${ws}&id=own-click`);
const fold = page.locator('details').filter({ hasText: 'Approve with my own click' }).first();
await fold.waitFor({ timeout: 30000 });
if (!(await fold.evaluate((d) => d.open))) await fold.locator('summary').first().click();
const box = fold.getByRole('checkbox', { name: /Start build/ });
await box.waitFor();
await fold.scrollIntoViewIfNeeded();
await page.screenshot({ path: join(out, '01-setting-off.png') });
await box.click();
await fold.locator('.section-fold-state', { hasText: 'On for Start build' }).waitFor();
await page.screenshot({ path: join(out, '02-setting-on.png') });
const saved = await s.get(`workspaces/${ws}/own-click-settings`);
const notes = { saved, summary: await fold.locator('summary').first().innerText(), errors };
writeFileSync(join(out, 'walk.json'), JSON.stringify(notes, null, 2));
console.log(JSON.stringify(notes, null, 2));
await b.close();
