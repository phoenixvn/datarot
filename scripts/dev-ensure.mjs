#!/usr/bin/env node
/**
 * Make sure ONE shared Vite dev server is running on http://127.0.0.1:5173 (idempotent).
 * Everyone (humans and agents) uses the same server; never start a second one on another port.
 */
import { spawn } from 'node:child_process';
import { openSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const PORT = 5173;
const URL_ = `http://127.0.0.1:${PORT}/`;
const root = fileURLToPath(new URL('..', import.meta.url));

async function up() {
  try {
    const res = await fetch(URL_, { signal: AbortSignal.timeout(1500) });
    return res.ok;
  } catch {
    return false;
  }
}

if (await up()) {
  console.log(`dev server already running: ${URL_}`);
  process.exit(0);
}

const log = openSync(root + '.dev-server.log', 'a');
const child = spawn(process.execPath, [root + 'node_modules/vite/bin/vite.js', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'], {
  cwd: root,
  detached: true,
  stdio: ['ignore', log, log],
});
child.unref();

for (let i = 0; i < 60; i++) {
  await new Promise((r) => setTimeout(r, 500));
  if (await up()) {
    console.log(`dev server started: ${URL_} (log: .dev-server.log)`);
    process.exit(0);
  }
}
console.error('dev server did not come up in 30s — see .dev-server.log');
process.exit(1);
