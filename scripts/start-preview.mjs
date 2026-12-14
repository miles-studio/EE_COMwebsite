// Start a preview inside the user's development container, not on a public host.
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.env.PORT || 4173);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Invalid preview port');
const localUrl = `http://127.0.0.1:${port}/`;
async function running() {
  try {
    const response = await fetch(localUrl, {signal: AbortSignal.timeout(1000)});
    return response.ok && response.headers.get('x-ee-commons-preview') === '1';
  } catch { return false; }
}
execFileSync(process.execPath, ['scripts/build.mjs'], {cwd: root, stdio: 'inherit'});
if (!(await running())) {
  const logPath = path.join(os.tmpdir(), 'ee-commons-preview.log');
  const fd = fs.openSync(logPath, 'a');
  const child = spawn(process.execPath, ['scripts/serve.mjs'], {
    cwd: root, detached: true,
    env: {...process.env, HOST: process.env.HOST || '127.0.0.1', PORT: String(port)},
    stdio: ['ignore', fd, fd]
  });
  fs.closeSync(fd);
  child.on('error', error => console.error(`Preview failed: ${error.message}`));
  child.unref();
  let ready = false;
  for (let attempt = 0; attempt < 30; attempt++) {
    if (await running()) { ready = true; break; }
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  if (!ready) throw new Error(`Preview did not start. Inspect ${logPath}; port ${port} may be occupied.`);
}
console.log(`Local preview: ${localUrl}`);
if (process.env.CODESPACE_NAME && process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN) {
  console.log(`Private preview: https://${process.env.CODESPACE_NAME}-${port}.${process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`);
  console.log('Open Ports → 4173 → Open in Browser. Keep Port Visibility set to Private.');
}
