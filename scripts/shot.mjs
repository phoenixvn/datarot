#!/usr/bin/env node
/**
 * Headless screenshot helper (Playwright + Chromium, software WebGL/WebGPU).
 *
 *   node scripts/shot.mjs <url-or-path> <out.png> [options]
 *
 *   <url-or-path>   absolute URL, or a path resolved against http://127.0.0.1:5173 (e.g. "/dev/stage.html?stage=sky")
 *   --size WxH      viewport, default 1280x800
 *   --mobile        390x844, dpr 2, touch, mobile UA (overrides --size)
 *   --dpr N         device scale factor (default 1)
 *   --wait MS       extra settle time before the screenshot (default 1500)
 *   --waitFor EXPR  JS expression polled until truthy (default "window.ready !== false"); e.g. "window.ready === true"
 *   --eval CODE     JS run in the page after waitFor (may use await); repeatable
 *   --click SEL     click a CSS selector after the evals; repeatable
 *   --frames N      take N screenshots (out-0.png …) spaced by --interval MS (default 400)
 *   --full          full-page screenshot
 *   --webgpu        enable WebGPU (SwiftShader)
 *   --fake-media    fake camera/microphone + auto-grant permissions
 *   --lang vi|en    browser locale (default vi)
 *   --quiet         do not echo page console messages
 *
 * Console errors and uncaught page errors are always printed; exit code 2 if any uncaught page error occurred.
 */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const argv = process.argv.slice(2);
const positional = [];
const opts = { eval: [], click: [] };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (!a.startsWith('--')) {
    positional.push(a);
    continue;
  }
  const key = a.slice(2);
  if (['mobile', 'full', 'webgpu', 'fake-media', 'quiet'].includes(key)) opts[key] = true;
  else if (key === 'eval' || key === 'click') opts[key].push(argv[++i]);
  else opts[key] = argv[++i];
}
if (positional.length < 2) {
  console.error('usage: node scripts/shot.mjs <url-or-path> <out.png> [options]  (see file header)');
  process.exit(1);
}

const [target, out] = positional;
const url = /^https?:/.test(target) ? target : `http://127.0.0.1:5173${target.startsWith('/') ? '' : '/'}${target}`;
const [w, h] = (opts.size ?? '1280x800').split('x').map(Number);

const args = ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'];
if (opts.webgpu) args.push('--enable-unsafe-webgpu');
if (opts['fake-media']) args.push('--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream');

const browser = await chromium.launch({ args });
const context = await browser.newContext(
  opts.mobile
    ? { ...devices['iPhone 13'], locale: opts.lang ?? 'vi-VN' }
    : { viewport: { width: w, height: h }, deviceScaleFactor: Number(opts.dpr ?? 1), locale: opts.lang ?? 'vi-VN' },
);
if (opts['fake-media']) await context.grantPermissions(['camera', 'microphone', 'geolocation']).catch(() => {});
const page = await context.newPage();

let pageErrors = 0;
page.on('console', (m) => {
  const type = m.type();
  if (type === 'error' || type === 'warning' || !opts.quiet) console.log(`[console.${type}] ${m.text()}`);
});
page.on('pageerror', (e) => {
  pageErrors++;
  console.log(`[pageerror] ${e.stack ?? e.message}`);
});
page.on('requestfailed', (r) => console.log(`[requestfailed] ${r.url()} ${r.failure()?.errorText ?? ''}`));

await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
try {
  await page.waitForFunction(opts.waitFor ?? 'window.ready !== false', null, { timeout: 45_000 });
} catch {
  console.log('[shot] waitFor timed out — continuing');
}
for (const code of opts.eval) {
  try {
    const result = await page.evaluate(`(async () => { ${code} })()`);
    if (result !== undefined) console.log('[eval]', JSON.stringify(result));
  } catch (e) {
    console.log('[eval error]', e.message);
  }
}
for (const sel of opts.click) {
  try {
    await page.click(sel, { timeout: 5000 });
  } catch (e) {
    console.log('[click error]', sel, e.message.split('\n')[0]);
  }
}
await page.waitForTimeout(Number(opts.wait ?? 1500));

mkdirSync(dirname(resolve(out)), { recursive: true });
const frames = Number(opts.frames ?? 1);
for (let i = 0; i < frames; i++) {
  const file = frames > 1 ? out.replace(/\.png$/, `-${i}.png`) : out;
  await page.screenshot({ path: file, fullPage: Boolean(opts.full) });
  console.log(`[shot] ${file}`);
  if (i < frames - 1) await page.waitForTimeout(Number(opts.interval ?? 400));
}
await browser.close();
process.exit(pageErrors ? 2 : 0);
