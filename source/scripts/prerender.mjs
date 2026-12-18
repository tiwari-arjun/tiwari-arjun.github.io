// After `vite build`: writes the fully rendered homepage, one static page per service,
// and sitemap.xml, so search engines see all the text.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const SITE = 'https://arjuntiwari.info.np';
const today = new Date().toISOString().slice(0, 10);
const { render, renderService, renderProject, renderProjects, renderVideos, renderAbout, servicePages, projects, videoInfo, pageMeta, agency } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

const file = resolve('dist/index.html');
const template = readFileSync(file, 'utf8');

// 1. Homepage
writeFileSync(file, template.replace('<div id="root"></div>', `<div id="root">${render()}</div>`));

// 2. Service pages (static HTML, no React on the page: fast and simple)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const navScript = `<script>(function(){var h=document.querySelector('.nav'),b=document.querySelector('.nav__toggle');function s(){h.classList.toggle('nav--scrolled',scrollY>12)}s();addEventListener('scroll',s,{passive:true});b&&b.addEventListener('click',function(){var o=h.classList.toggle('nav--open');b.setAttribute('aria-expanded',o)});})();</script>`;

// Writes dist/<slug>/index.html from the homepage template with its own title, description and structured data.
function writePage({ slug, title, description, ld, body, image }) {
  const url = `${SITE}/${slug}/`;
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(description))
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + url)
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, a) => a + url)
    .replace(/(<meta property="og:type" content=")[^"]*/, (_, a) => `${a}website`)
    .replace(/(<meta (?:property="og|name="twitter):title" content=")[^"]*/g, (_, a) => a + esc(title))
    .replace(/(<meta (?:property="og|name="twitter):description" content=")[^"]*/g, (_, a) => a + esc(description))
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
    .replace(/<script>document\.documentElement\.classList\.add\('js'\)<\/script>/, '')
    .replace(/<script type="module"[^>]*><\/script>/g, '')
    .replace(/<link rel="modulepreload"[^>]*>/g, '')
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>${navScript}`);
  if (image) {
    html = html
      .replace(/(<meta (?:property="og|name="twitter):image" content=")[^"]*/g, (_, a) => a + SITE + image)
      .replace(/\s*<meta property="og:image:(?:width|height)"[^>]*>/g, '')
      .replace(/(<meta property="og:image:alt" content=")[^"]*/, (_, a) => a + esc(title));
  }
  mkdirSync(resolve('dist', slug), { recursive: true });
  writeFileSync(resolve('dist', slug, 'index.html'), html);
}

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
  writePage({ slug: p.slug, title: p.title, description: p.description, ld, body: renderService(p.slug) });
}

// 3. Projects, videos and about pages
const crumbs = (...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
});
const person = { '@id': `${SITE}/#person` };
const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });

for (const p of projects) {
  const slug = `projects/${p.slug}`;
  writePage({
    slug, title: p.title, description: p.description, image: p.image, body: renderProject(p.slug),
    ld: graph(
      { '@type': 'CreativeWork', name: p.name, description: p.lead, url: `${SITE}/${slug}/`, sameAs: p.url, creator: person, ...(p.image && { image: SITE + p.image }) },
      crumbs(['Projects', '/projects/'], [p.name, `/${slug}/`])
    ),
  });
}
writePage({
  slug: 'projects', ...pageMeta.projects, body: renderProjects(),
  ld: graph({ '@type': 'CollectionPage', name: 'Projects', url: `${SITE}/projects/`, author: person }, crumbs(['Projects', '/projects/'])),
});
writePage({
  slug: 'videos', ...pageMeta.videos, image: agency.videos[0].poster, body: renderVideos(),
  ld: graph(
    ...agency.videos.map((v) => ({
      '@type': 'VideoObject', name: v.title, description: videoInfo[v.src].about, thumbnailUrl: SITE + v.poster,
      contentUrl: SITE + v.src, uploadDate: '2026-12-18T00:00:00+05:45', duration: `PT${videoInfo[v.src].seconds}S`, creator: person,
    })),
    crumbs(['Videos', '/videos/'])
  ),
});
writePage({
  slug: 'about', ...pageMeta.about, body: renderAbout(),
  ld: graph({ '@type': 'AboutPage', url: `${SITE}/about/`, about: person }, crumbs(['About', '/about/'])),
});

// 4. Sitemap, with images and videos
const image = (path) => `    <image:image><image:loc>${SITE}${path}</image:loc></image:image>\n`;
const video = (v) =>
  `    <video:video>\n      <video:thumbnail_loc>${SITE}${v.poster}</video:thumbnail_loc>\n      <video:title>${esc(v.title)}</video:title>\n      <video:description>${esc(videoInfo[v.src].about)}</video:description>\n      <video:content_loc>${SITE}${v.src}</video:content_loc>\n      <video:duration>${videoInfo[v.src].seconds}</video:duration>\n    </video:video>\n`;
const shots = projects.filter((p) => p.image).map((p) => image(p.image)).join('');
const urls = [
  { path: '/', media: shots },
  { path: '/about/' },
  ...servicePages.map((p) => ({ path: `/${p.slug}/` })),
  { path: '/projects/', media: shots },
  ...projects.map((p) => ({ path: `/projects/${p.slug}/`, media: p.image && image(p.image) })),
  { path: '/videos/', media: agency.videos.map(video).join('') },
];
writeFileSync(
  resolve('dist/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n` +
    urls.map((u) => `  <url>\n    <loc>${SITE}${u.path}</loc>\n    <lastmod>${today}</lastmod>\n${u.media || ''}  </url>`).join('\n') +
    `\n</urlset>\n`
);

rmSync('dist-ssr', { recursive: true, force: true });
console.log(`Pre-rendered ${urls.length} pages + sitemap.xml`);
