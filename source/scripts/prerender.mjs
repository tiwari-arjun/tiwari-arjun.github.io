// After `vite build`: writes the fully rendered homepage, one static page per service,
// and sitemap.xml, so search engines see all the text.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const SITE = 'https://arjuntiwari.info.np';
const today = new Date().toISOString().slice(0, 10);
const { render, renderService, servicePages } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

const file = resolve('dist/index.html');
const template = readFileSync(file, 'utf8');

// 1. Homepage
writeFileSync(file, template.replace('<div id="root"></div>', `<div id="root">${render()}</div>`));

// 2. Service pages (static HTML, no React on the page: fast and simple)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const navScript = `<script>(function(){var h=document.querySelector('.nav'),b=document.querySelector('.nav__toggle');function s(){h.classList.toggle('nav--scrolled',scrollY>12)}s();addEventListener('scroll',s,{passive:true});b&&b.addEventListener('click',function(){var o=h.classList.toggle('nav--open');b.setAttribute('aria-expanded',o)});})();</script>`;

for (const p of servicePages) {
  const url = `${SITE}/${p.slug}/`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: p.h1,
        serviceType: p.menu,
        description: p.description,
        url,
        provider: { '@id': `${SITE}/#person` },
        areaServed: [
          { '@type': 'City', name: 'Pokhara' },
          { '@type': 'City', name: 'Waling' },
          { '@type': 'AdministrativeArea', name: 'Syangja' },
          { '@type': 'Country', name: 'Nepal' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: p.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(p.description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:type" content=")[^"]*/, '$1website')
    .replace(/(<meta (?:property="og|name="twitter):title" content=")[^"]*/g, `$1${esc(p.title)}`)
    .replace(/(<meta (?:property="og|name="twitter):description" content=")[^"]*/g, `$1${esc(p.description)}`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
    .replace(/<script>document\.documentElement\.classList\.add\('js'\)<\/script>/, '')
    .replace(/<script type="module"[^>]*><\/script>/g, '')
    .replace(/<link rel="modulepreload"[^>]*>/g, '')
    .replace('<div id="root"></div>', `<div id="root">${renderService(p.slug)}</div>${navScript}`);
  mkdirSync(resolve('dist', p.slug), { recursive: true });
  writeFileSync(resolve('dist', p.slug, 'index.html'), html);
}

// 3. Sitemap
const urls = [
  { loc: `${SITE}/`, priority: '1.0' },
  ...servicePages.map((p) => ({ loc: `${SITE}/${p.slug}/`, priority: '0.8' })),
];
writeFileSync(
  resolve('dist/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n') +
    `\n</urlset>\n`
);

rmSync('dist-ssr', { recursive: true, force: true });
console.log(`Pre-rendered homepage + ${servicePages.length} service pages + sitemap.xml`);
