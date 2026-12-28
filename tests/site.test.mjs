import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { optimize } from 'svgo';

const root = new URL('../dist/', import.meta.url);
const read = (name) => readFileSync(new URL(name, root), 'utf8');
const origin = 'https://aravind.dev';
const files = new Set(readdirSync(root, { recursive: true }));
const pages = [...files].filter(name => name.endsWith('.html'));
const route = (name) => name === 'index.html' ? '/' : '/' + name.replace(/\.html$/, '');

test('published URLs resolve without redirects or missing assets', () => {
  for (const name of ['index', 'about', 'blog', 'archive', 'layoff', 'nextjs-tailwind-elastic', '404']) {
    assert.ok(files.has(name + '.html'), name);
  }
  for (const name of pages) {
    const page = read(name);
    const canonical = new URL(route(name), origin);
    assert.ok(page.includes(`rel="canonical" href="${canonical.href}"`), name);
    for (const [, value] of page.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/gi)) {
      const url = new URL(value, canonical);
      if (url.origin !== origin) continue;
      const file = decodeURIComponent(url.pathname.slice(1)) || 'index';
      assert.ok(files.has(file) || files.has(file + '.html'), `${name} links to ${value}`);
    }
  }
});

test('RSS and sitemap use the public domain and exclude unlisted writing', () => {
  for (const name of ['rss.xml', 'sitemap-0.xml']) {
    const xml = read(name);
    assert.ok(xml.includes(origin + '/layoff'));
    assert.ok(!xml.includes('/elastic-cloud-apm'));
    assert.ok(!xml.includes('www.aravind.dev'));
  }
  assert.ok(read('elastic-cloud-apm.html').includes('content="noindex"'));
});

test('built pages work with the Firebase script policy', () => {
  const { hosting } = JSON.parse(readFileSync(new URL('../firebase.json', import.meta.url)));
  const csp = hosting.headers.find(rule => rule.source === '**').headers
    .find(header => header.key === 'Content-Security-Policy').value;
  // Cloudflare injects an integrity-checked beacon into HTML on the custom domain.
  // Allow its exact path and versioned subpaths without trusting the entire origin.
  const beacon = 'https://static.cloudflareinsights.com/beacon.min.js';
  const scripts = csp.split(';').map(item => item.trim()).find(item => item.startsWith('script-src '));
  assert.deepEqual(scripts.split(/\s+/).slice(1), [
    "'self'", 'https://plausible.io/js/script.js', beacon, beacon + '/',
  ]);
  assert.ok(csp.includes("frame-ancestors 'none'"));
  const allowed = new Set(['/theme.js', 'https://plausible.io/js/script.js']);
  for (const name of pages) {
    const html = read(name);
    for (const [tag] of html.matchAll(/<script\b[^>]*>/gi)) {
      const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
      assert.ok(allowed.has(src), `Unexpected script in ${name}`);
    }
    assert.doesNotMatch(html, /<\w+\b[^>]*\son\w+\s*=/i, name);
  }
});

test('Astro SVG optimization still handles CSS selectors with the patched parser', () => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg"><style>g > .sun{fill:#006352}</style><g><circle class="sun" cx="12" cy="12" r="5"/></g></svg>';
  assert.match(optimize(svg).data, /006352/);
});
