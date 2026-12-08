import { z } from 'astro/zod';

const repoInfo = z.object({ stargazers_count: z.number().int().nonnegative() });

async function fetchStars() {
  try {
    const token = process.env.GITHUB_TOKEN;
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'VitaBridge-Website',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
    const response = await fetch(
      'https://api.github.com/repos/Loo1015/VitaBridge',
      {
        headers,
        signal: AbortSignal.timeout(3500),
        redirect: 'error',
      }
    );
    if (response.ok) {
      const parsed = repoInfo.safeParse(await response.json());
      if (parsed.success) return parsed.data.stargazers_count;
    }
  } catch {
    // The repository remains reachable via its ordinary link.
  }
}

let stars: ReturnType<typeof fetchStars> | undefined;

export function getStars() {
  return (stars ??= fetchStars());
}
