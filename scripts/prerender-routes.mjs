// Runs after `vite build`. GitHub Pages has no rewrites, so without a file per route
// every subpage is served from 404.html with a 404 status. This writes dist/<route>.html
// (Pages serves /projects from projects.html with a 200) and gives each page its own
// title, description, and social preview tags, plus a sitemap.
import { readFile, writeFile } from 'node:fs/promises';

const SITE = 'https://karigehrke.github.io';
const IMAGE = `${SITE}/og-image.png`;

const routes = [
  {
    path: '/',
    title: 'Kari Gehrke - Frontend Design Engineer',
    description:
      'Kari Gehrke is a frontend design engineer who builds interfaces as considered in code as they are in craft, plus the AI workflows that keep design and code in sync.',
  },
  {
    path: '/projects',
    title: 'Work · Kari Gehrke',
    description:
      'Selected work from Kari Gehrke: lead engineering on shop.txu.com and other energy storefronts, shared UI systems, and personal projects.',
  },
  {
    path: '/about',
    title: 'About · Kari Gehrke',
    description:
      'Former graphic designer turned frontend engineer, now lead engineer on energy storefronts at Red Ventures, including shop.txu.com.',
  },
  {
    path: '/lab',
    title: 'The Lab · Kari Gehrke',
    description:
      'Pull on the design tokens behind this portfolio. The preview, contrast checks, and code all update as you go.',
  },
  {
    path: '/contact',
    title: 'Contact · Kari Gehrke',
    description:
      'Get in touch with Kari Gehrke about new opportunities, collaborations, and interesting conversations.',
  },
];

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
  const file = route.path === '/' ? 'dist/index.html' : `dist${route.path}.html`;
  await writeFile(file, html);
  console.log(`prerendered ${route.path} -> ${file}`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${r.path === '/' ? `${SITE}/` : `${SITE}${r.path}`}</loc></url>`).join('\n')}
</urlset>
`;
await writeFile('dist/sitemap.xml', sitemap);
