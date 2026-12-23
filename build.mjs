#!/usr/bin/env node
// Builds the static site into _site/ from site.config.json and src/. No dependencies: Node 18+ only.
//
//   node build.mjs          build, then check the output
//   node build.mjs --serve  build, then serve _site/ on http://127.0.0.1:8080 (or $PORT) for a local look
//
// The check fails the build if a page loads anything from another origin, contains a script,
// or links to a host that is not on the allowlist below. That keeps the site free of trackers and external fonts.

import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { home } from './src/home.mjs';
import { privacy, enRedirect } from './src/privacy.mjs';
import { terms } from './src/terms.mjs';
import { notFound } from './src/notfound.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '_site');
const cfg = JSON.parse(readFileSync(join(here, 'site.config.json'), 'utf8'));

// ---- config checks -------------------------------------------------------------------------
function fail(msg) { console.error(`build: ${msg}`); process.exit(1); }
if (!/^https:\/\/[a-z0-9.-]+$/.test(cfg.baseUrl)) fail('baseUrl must be https://host with no trailing slash');
if (!/^(https:\/\/|mailto:)/.test(cfg.contact?.url ?? '')) fail('contact.url must start with https:// or mailto:');
if (!cfg.contact?.label?.zh || !cfg.contact?.label?.en) fail('contact.label.zh and contact.label.en are required');
if (!cfg.developer?.zh || !cfg.developer?.en) fail('developer.zh and developer.en are required');
if (cfg.testflightUrl && !/^https:\/\/testflight\.apple\.com\//.test(cfg.testflightUrl)) fail('testflightUrl must be a https://testflight.apple.com/ link, or empty to hide the button');
if (cfg.mac?.downloadUrl && !/^https:\/\//.test(cfg.mac.downloadUrl)) fail('mac.downloadUrl must be https://… ({version} is filled in from mac.version), or empty');
for (const k of ['privacyEffectiveDate', 'termsEffectiveDate']) if (!/^\d{4}-\d{2}-\d{2}$/.test(cfg[k] ?? '')) fail(`${k} must be YYYY-MM-DD`);

// ---- build -----------------------------------------------------------------------------------
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(here, 'src/assets'), join(out, 'assets'), { recursive: true });

if (!cfg.mac.downloadUrl) console.warn('build: mac.downloadUrl is empty: no Mac download button');
const pages = {
  'index.html': home(cfg, 'zh'),
  'en/index.html': home(cfg, 'en'),
  'privacy/index.html': privacy(cfg),
  'en/privacy/index.html': enRedirect(cfg, 'privacy', 'Rein Privacy Policy'),
  'terms/index.html': terms(cfg),
  'en/terms/index.html': enRedirect(cfg, 'terms', 'Rein Terms of Use'),
  '404.html': notFound(cfg),
};
for (const [file, html] of Object.entries(pages)) {
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), html);
}
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${cfg.baseUrl}/sitemap.xml\n`);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', '/en/', '/privacy/', '/terms/'].map((p) => `  <url><loc>${cfg.baseUrl}${p}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(out, '.nojekyll'), '');

// ---- check -----------------------------------------------------------------------------------
const allowedLinkHosts = new Set([
  new URL(cfg.baseUrl).host,
  'github.com',            // contact (GitHub Issues)
  'testflight.apple.com',  // beta link, when set
  'www.apple.com',         // Apple's standard EULA, linked from the terms
]);
const problems = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (extname(p) === '.html' || extname(p) === '.css') checkFile(p);
  }
}
function checkFile(p) {
  const text = readFileSync(p, 'utf8');
  const rel = p.slice(out.length + 1);
  if (/<script\b/i.test(text)) problems.push(`${rel}: contains <script>`);
  if (/<iframe\b/i.test(text)) problems.push(`${rel}: contains <iframe>`);
  if (/@import|url\(\s*['"]?https?:/i.test(text)) problems.push(`${rel}: CSS loads from another origin`);
  // Anything the browser loads by itself must be same-site (relative or our own base URL).
  for (const m of text.matchAll(/<(?:img|source|link|video|audio)\b[^>]*?\s(?:src|srcset|href)="([^"]+)"/gi)) {
    const url = m[1];
    const isMeta = /<link\b[^>]*rel="(?:canonical|alternate)"/i.test(m[0]);
    if (/^https?:/i.test(url) && !url.startsWith(cfg.baseUrl + '/') && !isMeta) problems.push(`${rel}: loads ${url}`);
  }
  for (const m of text.matchAll(/<a\b[^>]*\shref="(https?:[^"]+)"/gi)) {
    const host = new URL(m[1]).host;
    if (!allowedLinkHosts.has(host)) problems.push(`${rel}: links to ${host} (add it to allowedLinkHosts if intended)`);
  }
}
walk(out);
if (problems.length) fail('output check failed:\n  ' + problems.join('\n  '));
console.log(`build: ${Object.keys(pages).length} pages → _site/ (checked: no scripts, nothing loaded from other origins)`);

// ---- optional local server -------------------------------------------------------------------
if (process.argv.includes('--serve')) {
  const { createServer } = await import('node:http');
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain' };
  createServer((req, res) => {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = join(out, path);
    try {
      if (!file.startsWith(out)) throw new Error('outside');
      if (statSync(file).isDirectory() && !path.endsWith('/')) { res.writeHead(301, { location: path + '/' }); return res.end(); }
      const body = readFileSync(statSync(file).isDirectory() ? join(file, 'index.html') : file);
      res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'content-type': types['.html'] });
      res.end(readFileSync(join(out, '404.html')));
    }
  }).listen(+(process.env.PORT || 8080), '127.0.0.1', () => console.log(`serving _site/ on http://127.0.0.1:${process.env.PORT || 8080}`));
}
