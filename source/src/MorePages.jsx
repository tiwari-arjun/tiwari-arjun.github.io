import { Nav, Footer, Arrow } from './App.jsx';
import { profile, agency, experience, achievements, goals } from './content.js';
import { servicePages } from './services.js';
import { projects, videoInfo } from './pages.js';

/* Static pages (no React in the browser): /projects/, /projects/<slug>/, /videos/, /about/ */

function Page({ crumbs, title, lead, actions, children }) {
  return (
    <>
      <Nav base="/" />
      <main className="svc">
        <section className="svc-hero svc-hero--short">
          <div className="hero__bg" aria-hidden="true">
            <div className="blob blob--a" />
            <div className="grid-lines" />
          </div>
          <div className="container">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span>{' '}
              {crumbs?.map((c) => (
                <span key={c.href}><a href={c.href}>{c.label}</a> / </span>
              ))}
              <span>{title}</span>
            </nav>
            <h1>{title}</h1>
            <p className="svc-hero__lead">{lead}</p>
            {actions && <div className="hero__cta">{actions}</div>}
          </div>
        </section>
        {children}
        <section className="section">
          <div className="container svc-cta">
            <div>
              <h2>Need something like this?</h2>
              <p className="section__lead">Tell me about your business and what you want to build.</p>
            </div>
            <a href="/#contact" className="btn btn--accent">Contact me <Arrow /></a>
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}

const Cards = ({ items }) => (
  <div className="more-grid">
    {items.map((o) => (
      <div key={o.title} className="more-card">
        <h3>{o.title}</h3>
        <p>{o.text}</p>
      </div>
    ))}
  </div>
);

export function ProjectPage({ project: p }) {
  const service = servicePages.find((s) => s.slug === p.service);
  const others = projects.filter((x) => x.slug !== p.slug);
  return (
    <Page
      crumbs={[{ href: '/projects/', label: 'Projects' }]}
      title={p.name}
      lead={p.lead}
      actions={<a href={p.url} className="btn btn--accent" target="_blank" rel="noopener noreferrer">Open the {p.type.startsWith('My own') ? 'app' : 'site'} <Arrow /></a>}
    >
      <section className="section">
        <div className="container">
          {p.image && <img className="more-shot" src={p.image} alt={`Homepage of ${p.name}`} width="1200" height="750" />}
          <p className="more-facts">{p.type} · {p.place}</p>
          <div className="section__head">
            <h2>What it does</h2>
            <p className="section__lead">{p.story}</p>
          </div>
          <Cards items={p.features} />
        </div>
      </section>
      <section className="section section--tint">
        <div className="container svc-more">
          <h2>More projects</h2>
          <div>
            {others.map((o) => (
              <a key={o.slug} href={`/projects/${o.slug}/`}>{o.name} <Arrow /></a>
            ))}
            <a href={`/${service.slug}/`}>{service.h1} <Arrow /></a>
          </div>
        </div>
      </section>
    </Page>
  );
}

export function ProjectsPage() {
  return (
    <Page title="Projects" lead="Websites and apps I have built for businesses in Nepal and the USA, and one product of my own.">
      <section className="section">
        <div className="container more-list">
          {projects.map((p) => (
            <a key={p.slug} className="more-project" href={`/projects/${p.slug}/`}>
              {p.image && <img src={p.image} alt="" width="1200" height="750" loading="lazy" />}
              <div>
                <h2>{p.name}</h2>
                <p>{p.lead}</p>
                <span className="site__meta">{p.type} · {p.place}</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </Page>
  );
}

export function VideosPage() {
  return (
    <Page title="Videos and reels" lead="Short videos I have made for social media, recruitment and brands. Press play to watch with sound.">
      <section className="section">
        <div className="container more-videos">
          {agency.videos.map((v) => (
            <article key={v.src}>
              <video src={v.src} poster={v.poster} controls playsInline preload="none" width="540" height="960" aria-label={v.title} />
              <h2>{v.title}</h2>
              <p>{videoInfo[v.src].about}</p>
            </article>
          ))}
        </div>
      </section>
    </Page>
  );
}

export function AboutPage() {
  return (
    <Page title="About Arjun Tiwari" lead={profile.about[0]}>
      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>What I do now</h2>
            <p className="section__lead">{profile.about[1]}</p>
          </div>
          <Cards
            items={[
              { title: 'My agency', text: agency.tagline },
              ...experience.map((j) => ({ title: `${j.role} at ${j.company}`, text: j.points[0] })),
            ]}
          />
        </div>
      </section>
      <section className="section section--tint">
        <div className="container">
          <div className="section__head"><h2>Milestones</h2></div>
          <Cards items={achievements.map((a) => ({ title: `${a.year}: ${a.title}`, text: a.text }))} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section__head"><h2>Where I am heading</h2></div>
          <Cards items={goals.map((g) => ({ title: `${g.when}: ${g.title}`, text: g.text }))} />
          <p className="more-facts more-facts--end">
            Find me on{' '}
            {profile.socials.map((s, i) => (
              <span key={s.href}>{i > 0 && ', '}<a href={s.href} rel="me noopener">{s.label}</a></span>
            ))}
            , or email <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        </div>
      </section>
    </Page>
  );
}
