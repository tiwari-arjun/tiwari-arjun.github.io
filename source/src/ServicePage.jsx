import { Nav, Footer, Arrow } from './App.jsx';
import { profile } from './content.js';
import { servicePages } from './services.js';

/* One service page, e.g. /website-developer-pokhara/. Rendered to static HTML at build time. */
export default function ServicePage({ page }) {
  const others = servicePages.filter((p) => p.slug !== page.slug);
  return (
    <>
      <Nav base="/" />
      <main className="svc">
        <section className="svc-hero">
          <div className="hero__bg" aria-hidden="true">
            <div className="blob blob--a" />
            <div className="grid-lines" />
          </div>
          <div className="container">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span> <span>{page.h1}</span>
            </nav>
            <p className="pill">
              <span className="dot" /> Pokhara · Waling · Syangja · Online across Nepal
            </p>
            <h1>{page.h1}</h1>
            <p className="svc-hero__lead">{page.lead}</p>
            <div className="hero__cta">
              <a href="/#contact" className="btn btn--accent">
                Get a free quote <Arrow />
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn--ghost">
                {profile.email}
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">What I can do for you</p>
              <h2>Services</h2>
            </div>
            <div className="services">
              {page.offers.map((o, i) => (
                <div key={o.title} className="card">
                  <span className="card__num">0{i + 1}</span>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--tint">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">How it works</p>
              <h2>Simple, clear steps</h2>
            </div>
            <div className="process in">
              <div className="process__line">
                <span />
              </div>
              {page.steps.map((s, i) => (
                <div key={s.step} className="process__step" style={{ '--i': 0 }}>
                  <span className="process__num">{i + 1}</span>
                  <h3>{s.step}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">Related work</p>
              <h2>Projects & clients</h2>
            </div>
            <div className="clients">
              <ul>
                {page.work.map((w) => (
                  <li key={w.client + w.what}>
                    <strong>{w.client}</strong>
                    <span>{w.what}</span>
                    <span className="muted">{w.place}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section--tint">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">Questions</p>
              <h2>Frequently asked</h2>
            </div>
            <div className="faq">
              {page.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container svc-cta">
            <div>
              <h2>Based in Pokhara, from Waling.</h2>
              <p className="section__lead">
                I’m {profile.name}. I work with businesses in Pokhara, Waling and Syangja in person, and with clients
                across Nepal and abroad online. Tell me what you need and I’ll reply within a day.
              </p>
            </div>
            <a href="/#contact" className="btn btn--accent">
              Contact me <Arrow />
            </a>
          </div>
          <div className="container svc-more">
            <p className="eyebrow eyebrow--plain">Other services</p>
            <div>
              {others.map((p) => (
                <a key={p.slug} href={`/${p.slug}/`}>
                  {p.h1} <Arrow />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
