// Writes one complete HTML file per page, so search engines, link previews and
// visitors on slow connections get real content before any JavaScript runs.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { render, routes } from '../.ssr/entry-server.js';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (process.env.SITE_URL || (host ? `https://${host}` : '')).replace(/\/$/, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const template = await readFile('dist/index.html', 'utf8');

for (const [path, { title, description }] of Object.entries(routes)) {
  const missing = path === '/404/';
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Spario Technologies">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    missing && '<meta name="robots" content="noindex">',
    site && !missing && `<link rel="canonical" href="${site}${path}">`,
    site && !missing && `<meta property="og:url" content="${site}${path}">`,
    site && `<meta property="og:image" content="${site}/og.png">`,
    site && path === '/' && `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Organization', name: 'Spario Technologies', url: `${site}/`,
      logo: `${site}/icon.png`, email: 'spariotechnologies@gmail.com', description,
    })}</script>`,
  ].filter(Boolean).join('\n    ');
  const html = template.replace(/<title>.*?<\/title>\s*<meta name="description"[^>]*>/s, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
  if (!html.includes('<h1') || !html.includes(esc(title))) throw new Error(`Prerender failed for ${path}`);
  const file = missing ? 'dist/404.html' : `dist${path}index.html`;
  await mkdir(file.replace(/[^/]*$/, ''), { recursive: true });
  await writeFile(file, html);
}

await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`);
if (site) {
  const urls = Object.keys(routes).filter((p) => p !== '/404/').map((p) => `<url><loc>${site}${p}</loc></url>`).join('');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
} else console.warn('SITE_URL is not set: skipped canonical links, share image and sitemap.');
await rm('.ssr', { recursive: true });
