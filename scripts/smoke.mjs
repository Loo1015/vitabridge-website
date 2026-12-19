import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  apkSigningCertSha256,
  starDisplayThreshold,
  visibleStarCount,
} from '../src/utils/project.ts';

assert.equal(visibleStarCount(undefined), undefined);
assert.equal(visibleStarCount(starDisplayThreshold - 1), undefined);
assert.equal(visibleStarCount(starDisplayThreshold), starDisplayThreshold);
assert.equal(
  visibleStarCount(starDisplayThreshold + 1),
  starDisplayThreshold + 1
);

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const headers = await readFile(resolve(dist, '_headers'), 'utf8');
const analyticsRules = headers
  .trimEnd()
  .split(/\n\s*\n/)
  .filter(rule =>
    rule.includes('https://static.cloudflareinsights.com/beacon.min.js')
  );
const expectedAnalyticsPaths = ['', '/en'].flatMap(prefix =>
  [
    '/',
    '/features/',
    '/devices/',
    '/ai/',
    '/download/',
    '/docs/',
    '/docs/*',
    '/legal/',
    '/legal/*',
  ].map(page => 'https://vitabridge.org' + prefix + page)
);
assert.deepEqual(
  analyticsRules.map(rule => rule.split('\n')[0]),
  expectedAnalyticsPaths
);
const defaultCsp = headers.match(/^  Content-Security-Policy: (.+)$/m)?.[1];
assert.ok(defaultCsp);
assert.doesNotMatch(defaultCsp, /cloudflareinsights\.com/);
for (const rule of analyticsRules) {
  assert.ok(rule.includes('\n  ! Content-Security-Policy\n'));
  assert.ok(
    rule.endsWith(
      '  Content-Security-Policy: ' +
        defaultCsp.replace(
          "script-src 'self'",
          "script-src 'self' https://static.cloudflareinsights.com/beacon.min.js"
        )
    )
  );
}
const release = JSON.parse(
  await readFile(resolve(dist, 'release.json'), 'utf8')
);
assert.match(release.tag, /^v\d+\.\d+\.\d+/);
assert.equal(release.tag, `v${release.version}`);
assert.match(release.sha256, /^[a-f0-9]{64}$/);
assert.equal(
  release.github_url,
  `https://github.com/Loo1015/VitaBridge/releases/download/${release.tag}/VitaBridge-${release.tag}-release.apk`
);
const trackedDownload = channel =>
  `https://api.vitabridge.org/v1/app/download/${release.tag}/VitaBridge-${release.tag}-release.apk?channel=${channel}`;
const policies = [
  'privacy',
  'cloud-terms',
  'health-disclaimer',
  'data-deletion',
  'license',
  'trademarks',
];
const pages = [
  '/',
  '/features/',
  '/devices/',
  '/ai/',
  '/dashboard/',
  '/download/',
  '/download/thanks/',
  '/docs/',
  '/docs/pairing-key/',
  '/docs/compatibility/',
  '/docs/mcp-rest/',
  '/docs/background/',
  '/legal/',
  ...policies.map(policy => `/legal/${policy}/`),
];

const server = createServer(async (req, res) => {
  const path = new URL(req.url ?? '/', 'http://localhost').pathname;
  const route = extname(path) ? path : `${path.replace(/\/$/, '')}/index.html`;
  try {
    const content = await readFile(resolve(dist, `.${route}`));
    res.writeHead(200, {
      'Content-Type':
        route === '/release.json'
          ? 'application/json'
          : route.endsWith('.xml')
            ? 'application/xml'
            : 'text/html; charset=utf-8',
    });
    res.end(content);
  } catch {
    const fallback = path.startsWith('/en/') ? 'en/404.html' : '404.html';
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      await readFile(resolve(dist, fallback)).catch(() => 'Missing custom 404')
    );
  }
});

await new Promise((accept, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', accept);
});

const origin = `http://127.0.0.1:${server.address().port}`;
const github = 'https://github.com/Loo1015/VitaBridge';
const checks = ['', '/en'].flatMap(prefix => {
  const lang = prefix ? 'en' : 'zh-CN';
  const draft = prefix ? 'Draft – pending owner review' : '草稿';
  const normalizedLang = new RegExp(`<html[^>]+lang=["']?${lang}\\b`, 'i');
  return [
    ...pages.map(page => {
      const content = [];
      const forbidden = [];

      if (page === '/') {
        const mediaBase = prefix ? '/media/en/hero' : '/media/hero';
        content.push(
          '"operatingSystem":"Android"',
          '"@type":"SoftwareApplication"',
          `"softwareVersion":"${release.version}"`,
          'data-demo-player',
          'data-demo-toggle',
          'data-demo-enlarge',
          `${mediaBase}.webp`,
          `${mediaBase}.webm`,
          `${mediaBase}.mp4`
        );
        if (prefix) content.push('hreflang="zh-CN"', 'Star on GitHub');
        else content.push('hreflang="en"', '在 GitHub 上 Star');
      }
      if (page === '/devices/')
        content.push(
          'data-dir-search',
          'data-device-item',
          'Honor Band 10',
          'S400',
          '#pairing-key'
        );
      if (page === '/dashboard/')
        content.push(
          'data-vb-dashboard',
          'data-overview-chart',
          'data-pins-grid',
          '/v1/dashboard/snapshot'
        );
      if (page === '/download/')
        content.push(
          `href="${prefix}/download/thanks/"`,
          'SHA-256',
          release.sha256,
          apkSigningCertSha256,
          `href="${release.github_url}"`,
          release.notes_url,
          'nodomain.freeyourgadget.vitabridge'
        );
      if (page === '/download/thanks/')
        content.push(
          `href="${trackedDownload('site')}" data-autostart`,
          `href="${release.github_url}"`,
          `${github}/issues`
        );
      if (page === '/download/' || page === '/download/thanks/')
        forbidden.push('channel=site-github');
      if (page === '/docs/mcp-rest/')
        content.push(
          'https://api.vitabridge.org/v1/health/guide',
          '/v1/dashboard/pins'
        );
      if (page.startsWith('/legal/') && page !== '/legal/') {
        forbidden.push(draft, 'TODO');
      }
      if (page === '/legal/privacy/' || page === '/legal/data-deletion/') {
        content.push('haonanl409@gmail.com');
      }

      const versionLabels = page.startsWith('/docs/')
        ? undefined
        : page === '/'
          ? 2
          : page === '/download/'
            ? 1
            : 0;
      return {
        route: prefix + page,
        status: 200,
        content,
        forbidden,
        normalizedLang,
        versionLabels,
      };
    }),
    {
      route: `${prefix}/unknown/deep/path/`,
      status: 404,
      content: ['noindex'],
      normalizedLang,
      versionLabels: 0,
    },
  ];
});
checks.push({
  route: '/sitemap-index.xml',
  status: 200,
  content: ['https://vitabridge.org/'],
});

function assertVersionLabels(html, route, minimum) {
  const visibleText = html
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]*>/g, ' ');
  const versions =
    visibleText.match(
      /\bv?\d+\.\d+\.\d+(?:-[0-9A-Za-z]+(?:[.-][0-9A-Za-z]+)*)?\b/g
    ) ?? [];
  assert.ok(versions.length >= minimum, `${route} is missing a release label`);
  for (const version of versions)
    assert.equal(
      version.replace(/^v/, ''),
      release.version,
      `${route} shows ${version}`
    );
}

function assertStarLinks(html, route) {
  const links =
    html.match(/<a\b[^>]*\bdata-github-star\b[^>]*>[\s\S]*?<\/a>/g) ?? [];
  if (route === '/' || route === '/en/') assert.ok(links.length >= 3, route);
  for (const link of links) {
    assert.ok(link.includes(`href="${github}"`), route);
    const count = link.match(/class="star-count">([^<]+)<\//);
    if (count) {
      const stars = Number(count[1].replaceAll(/[^0-9]/g, ''));
      assert.ok(
        stars >= starDisplayThreshold,
        `${route} exposes only ${stars} stars`
      );
    }
  }
}

try {
  const metadataResponse = await fetch(`${origin}/release.json`);
  assert.equal(metadataResponse.status, 200);
  assert.deepEqual(await metadataResponse.json(), release);
  console.log(`OK 200 /release.json (${release.tag}, ${release.source})`);
  for (const {
    route,
    status,
    content,
    forbidden = [],
    normalizedLang,
    versionLabels,
  } of checks) {
    const response = await fetch(origin + route);
    const body = await response.text();
    assert.equal(response.status, status, route);
    if (normalizedLang) {
      assert.match(body, normalizedLang, route);
      if (versionLabels !== undefined)
        assertVersionLabels(body, route, versionLabels);
      assertStarLinks(body, route);
    }
    for (const needle of content)
      assert.ok(body.includes(needle), `${route} missing ${needle}`);
    for (const needle of forbidden)
      assert.ok(
        !body.includes(needle),
        `${route} unexpectedly contains ${needle}`
      );
    console.log(`OK ${response.status} ${route}`);
  }
} finally {
  server.close();
}
