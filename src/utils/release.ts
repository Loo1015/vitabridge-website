import { z } from 'astro/zod';
import fallback from '@/data/release.json';
import { github } from './project';

const releaseManifest = z
  .object({
    version: z.string().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/),
    tag: z.string(),
    published_at: z.iso.datetime({ offset: true }),
    size_bytes: z.number().int().positive(),
    sha256: z.string().regex(/^[0-9a-f]{64}$/),
    apk_url: z.url(),
    github_url: z.url(),
    notes_url: z.url(),
    min_android: z.string().regex(/^\d+\.\d+$/),
  })
  .refine(release => {
    const filename = `VitaBridge-${release.tag}-release.apk`;
    return (
      release.tag === `v${release.version}` &&
      release.github_url ===
        `${github}/releases/download/${release.tag}/${filename}` &&
      release.notes_url === `${github}/releases/tag/${release.tag}` &&
      release.apk_url === `https://dl.vitabridge.org/${release.tag}/${filename}`
    );
  });

async function fetchRelease() {
  try {
    const response = await fetch('https://dl.vitabridge.org/latest.json', {
      redirect: 'error',
      signal: AbortSignal.timeout(4000),
    });
    if (response.ok) {
      const latest = releaseManifest.safeParse(await response.json());
      if (latest.success) return { ...latest.data, source: 'r2' as const };
    }
  } catch {
    // The static site can be built before the distribution bucket is available.
  }
  return { ...fallback, source: 'github' as const };
}

let release: ReturnType<typeof fetchRelease> | undefined;

export function getRelease() {
  return (release ??= fetchRelease());
}
