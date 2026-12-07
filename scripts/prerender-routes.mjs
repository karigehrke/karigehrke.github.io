// Runs after `vite build`. GitHub Pages has no rewrites, so without a file per route
// every subpage is served from 404.html with a 404 status. This writes dist/<route>.html
// (Pages serves /projects from projects.html with a 200) and gives each page its own
// title, description, and social preview tags, plus a sitemap. Page metadata lives in
// src/site-meta.json, which the app also reads to update the title on navigation.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const meta = JSON.parse(await readFile(new URL('../src/site-meta.json', import.meta.url), 'utf8'));

const SITE = meta.site;
const IMAGE = `${SITE}/og-image.png`;
const { routes } = meta;

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const head = ({ path, title, description }) => {
  const url = path === '/' ? `${SITE}/` : `${SITE}${path}`;
  const t = escape(title);
  const d = escape(description);
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Kari Gehrke" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Kari Gehrke, Frontend Design Engineer" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${IMAGE}" />`,
  ].join('\n    ');
};

const template = await readFile('dist/index.html', 'utf8');
if (!/<title>.*<\/title>/.test(template)) throw new Error('dist/index.html has no <title> to replace');

for (const route of routes) {
  const html = template.replace(/<title>.*<\/title>/, head(route));
  // <route>.html serves /projects; <route>/index.html serves /projects/, which would
  // otherwise get 404.html and a 404 status, so link previews would show the home page.
  // Both copies keep the canonical URL without the slash.
  const files = route.path === '/' ? ['dist/index.html'] : [`dist${route.path}.html`, `dist${route.path}/index.html`];
  for (const file of files) {
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }
  console.log(`prerendered ${route.path} -> ${files.join(', ')}`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${r.path === '/' ? `${SITE}/` : `${SITE}${r.path}`}</loc></url>`).join('\n')}
</urlset>
`;
await writeFile('dist/sitemap.xml', sitemap);
