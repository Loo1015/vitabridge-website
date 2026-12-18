import { z } from 'astro/zod';
import fallback from '@/data/release.json';
import { github } from './project';

const manifestUrl = 'https://dl.vitabridge.org/latest.json';
const mirrorUrl = 'https://api.vitabridge.org/v1/app/releases';
const githubApi =
  'https://api.github.com/repos/Loo1015/VitaBridge/releases?per_page=10';

const version = z
  .string()
  .regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z]+(?:[.-][0-9A-Za-z]+)*)?$/);
const tag = z
  .string()
  .refine(
    value => value.startsWith('v') && version.safeParse(value.slice(1)).success
  );
const sha256 = z
  .string()
  .regex(/^[0-9a-f]{64}$/i)
  .toLowerCase();
const publishedAt = z.iso.datetime({ offset: true });
const byteSize = z.number().int().positive();

function releaseLinks(tag: string) {
  const filename = `VitaBridge-${tag}-release.apk`;
  return {
    filename,
    githubUrl: `${github}/releases/download/${tag}/${filename}`,
    notesUrl: `${github}/releases/tag/${tag}`,
    r2Url: `https://dl.vitabridge.org/${tag}/${filename}`,
  };
}

const releaseFields = z.object({
  version,
  tag,
  published_at: publishedAt,
  size_bytes: byteSize,
  apk_url: z.url(),
  github_url: z.url(),
  notes_url: z.url(),
  min_android: z.string().regex(/^\d+\.\d+$/),
});

const releaseManifest = releaseFields
  .extend({ sha256: sha256.nullish() })
  .refine(release => {
    const links = releaseLinks(release.tag);
    return (
      release.tag === `v${release.version}` &&
      release.github_url === links.githubUrl &&
      release.notes_url === links.notesUrl &&
      release.apk_url === links.r2Url
    );
  });

const listedRelease = z.object({
  tag_name: tag,
  published_at: publishedAt,
  draft: z.literal(false),
  assets: z.array(
    z.object({
      name: z.string(),
      browser_download_url: z.url(),
      size: z.number().int().nonnegative(),
      digest: z.string().nullish(),
    })
  ),
});

type Candidate = z.infer<typeof releaseFields> & { sha256?: string | null };
type ReleaseData = z.infer<typeof releaseFields> & { sha256: string };
type ReleaseSource =
  'r2' | 'official-mirror' | 'github-api' | 'committed-fallback';
type Release = ReleaseData & { source: ReleaseSource };

const localRelease = releaseFields.extend({ sha256 }).parse(fallback);
const localPublishedAt = Date.parse(localRelease.published_at);

async function fetchJson(url: string, headers?: HeadersInit): Promise<unknown> {
  const response = await fetch(url, {
    headers,
    redirect: 'error',
    signal: AbortSignal.timeout(4000),
  });
  return response.ok ? response.json() : undefined;
}

async function readChecksum(url: string, filename: string) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!response.ok) return;
    const line = (await response.text()).trim();
    const match = /^([0-9a-f]{64})(?:[ \t]+\*?([^\r\n]+))?$/i.exec(line);
    if (match && (!match[2] || match[2] === filename))
      return match[1].toLowerCase();
  } catch {
    // Try the next checksum URL or release source.
  }
}

async function loadManifest(): Promise<Candidate | undefined> {
  const parsed = releaseManifest.safeParse(await fetchJson(manifestUrl));
  return parsed.success ? parsed.data : undefined;
}

async function loadReleaseList(
  url: string,
  headers?: HeadersInit
): Promise<Candidate | undefined> {
  const items = await fetchJson(url, headers);
  if (!Array.isArray(items)) return;

  const candidates = items.flatMap(item => {
    const parsed = listedRelease.safeParse(item);
    if (!parsed.success) return [];
    const { tag_name: tag, published_at, assets } = parsed.data;
    const links = releaseLinks(tag);
    const apk = assets.find(
      asset =>
        asset.name === links.filename &&
        asset.browser_download_url === links.githubUrl
    );
    if (!apk) return [];
    return [{ tag, published_at, apk, links }];
  });
  // Publish date includes pre-releases and handles unordered or re-cached lists.
  candidates.sort(
    (a, b) => Date.parse(b.published_at) - Date.parse(a.published_at)
  );

  const latest = candidates[0];
  // The mirror can synthesize Atom entries without a size. The API may have the full metadata.
  if (!latest || latest.apk.size === 0) return;
  const { tag, published_at, apk, links } = latest;
  const digest = sha256.safeParse(apk.digest?.replace(/^sha256:/, ''));
  return {
    version: tag.slice(1),
    tag,
    published_at,
    size_bytes: apk.size,
    sha256: digest.success ? digest.data : undefined,
    apk_url: links.githubUrl,
    github_url: links.githubUrl,
    notes_url: links.notesUrl,
    min_android: localRelease.min_android,
  };
}

function loadGitHub() {
  const token = process.env.GITHUB_TOKEN;
  return loadReleaseList(githubApi, {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'VitaBridge-Website',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  });
}

async function resolveRelease(): Promise<Release> {
  const tiers = [
    ['r2', loadManifest],
    ['official-mirror', () => loadReleaseList(mirrorUrl)],
    ['github-api', loadGitHub],
  ] as const;

  for (const [source, load] of tiers) {
    try {
      const candidate = await load();
      // A stale CDN or mirror must not downgrade a known published build.
      if (!candidate || Date.parse(candidate.published_at) < localPublishedAt)
        continue;
      const { filename } = releaseLinks(candidate.tag);
      const hash =
        candidate.sha256 ??
        (await readChecksum(`${candidate.apk_url}.sha256`, filename)) ??
        (candidate.apk_url === candidate.github_url
          ? undefined
          : await readChecksum(`${candidate.github_url}.sha256`, filename));
      if (hash) return { ...candidate, sha256: hash, source };
    } catch {
      // A failed or malformed response is eligible for the next tier.
    }
  }
  return { ...localRelease, source: 'committed-fallback' };
}

const downloadTrackUrl = 'https://api.vitabridge.org/v1/app/download';

export function trackedDownloadUrl(
  tag: string,
  channel: 'site' | 'site-github'
): string {
  const filename = `VitaBridge-${tag}-release.apk`;
  return `${downloadTrackUrl}/${tag}/${filename}?channel=${channel}`;
}

let pendingRelease: Promise<Release> | undefined;

export function getRelease() {
  return (pendingRelease ??= resolveRelease().then(release => {
    console.info(`[release] ${release.tag} via ${release.source}`);
    return release;
  }));
}
