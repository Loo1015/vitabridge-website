import { copyFile, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const maxAssetBytes = 25 * 1024 * 1024;
await copyFile(
  join(dist, 'en', '404', 'index.html'),
  join(dist, 'en', '404.html')
);

async function verifyAssetSizes(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await verifyAssetSizes(path);
    } else if ((await stat(path)).size > maxAssetBytes) {
      throw new Error(`Cloudflare static asset exceeds 25 MiB: ${path}`);
    }
  }
}

await verifyAssetSizes(dist);

const headersFile = join(dist, '_headers');
const headers = await readFile(headersFile, 'utf8');
const baseCsp = headers.match(/^  Content-Security-Policy: (.+)$/m)?.[1];
const beaconScript = 'https://static.cloudflareinsights.com/beacon.min.js';
if (!baseCsp || !baseCsp.includes("script-src 'self'"))
  throw new Error('Cannot locate the default CSP for public analytics');
const publicCsp = baseCsp.replace(
  "script-src 'self'",
  "script-src 'self' " + beaconScript
);

// Absolute production rules sort after the default /* rule, including for /.
// Leave dashboards, download confirmation pages, and future routes opt-out.
const publicPages = [
  '/',
  '/features/',
  '/devices/',
  '/ai/',
  '/download/',
  '/docs/',
  '/docs/*',
  '/legal/',
  '/legal/*',
];
const analyticsRules = ['', '/en']
  .flatMap(locale =>
    publicPages.map(path => 'https://vitabridge.org' + locale + path)
  )
  .map(
    route =>
      route +
      '\n  ! Content-Security-Policy\n  Content-Security-Policy: ' +
      publicCsp
  );
await writeFile(
  headersFile,
  headers.trimEnd() + '\n\n' + analyticsRules.join('\n\n') + '\n'
);
