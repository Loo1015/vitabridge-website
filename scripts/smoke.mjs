import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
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
  '/download/',
  '/download/thanks/',
  '/docs/',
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
      'Content-Type': route.endsWith('.xml')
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

      if (page === '/') {
        content.push(
          '"operatingSystem":"Android"',
          '"@type":"SoftwareApplication"'
        );
        if (prefix) content.push('hreflang="zh-CN"');
        else content.push('hreflang="en"');
      }
      if (page === '/download/')
        content.push('SHA-256', 'nodomain.freeyourgadget.vitabridge');
      if (page === '/download/thanks/')
        content.push('data-autostart', `${github}/issues`);
      if (page === '/docs/mcp-rest/')
        content.push('https://api.vitabridge.org/v1/health/guide');
      if (page.startsWith('/legal/') && page !== '/legal/') content.push(draft);

      return { route: prefix + page, status: 200, content, normalizedLang };
    }),
    {
      route: `${prefix}/unknown/deep/path/`,
      status: 404,
      content: ['noindex'],
      normalizedLang,
    },
  ];
});
checks.push({
  route: '/sitemap-index.xml',
  status: 200,
  content: ['https://vitabridge.org/'],
});

try {
  for (const { route, status, content, normalizedLang } of checks) {
    const response = await fetch(origin + route);
    const body = await response.text();
    assert.equal(response.status, status, route);
    if (normalizedLang) assert.match(body, normalizedLang, route);
    for (const needle of content)
      assert.ok(body.includes(needle), `${route} missing ${needle}`);
    console.log(`OK ${response.status} ${route}`);
  }
} finally {
  server.close();
}
