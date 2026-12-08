import { copyFile, readdir, stat } from 'node:fs/promises';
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
