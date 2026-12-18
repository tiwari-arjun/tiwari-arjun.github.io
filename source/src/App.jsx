import { useEffect, useRef, useState } from 'react';
import {
  profile, stats, skills, showreel, pillars, process, experience, agency, startups, achievements, goals,
} from './content.js';
import { servicePages } from './services.js';
import { projects } from './pages.js';
import { WebsiteStack, ReelRail } from './AgencyWork.jsx';
import ShowReel from './ShowReel.jsx';

const PILLAR_PAGE = {
  data: 'data-analyst-pokhara',
  auto: 'automation-pokhara',
  sales: 'digital-marketing-pokhara',
  agency: 'website-developer-pokhara',
};

const NAV = [
  ['services', 'Services'],
  ['work', 'Work'],
  ['agency', 'Agency'],
  ['startups', 'Startups'],
  ['achievements', 'Achievements'],
  ['goals', 'Goals'],
];

/* ── Hooks ─────────────────────────────────────────────── */

/* Fade sections in as they scroll into view. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* Number that counts up once when visible. Renders the final value first (for SEO and no-JS). */
function Counter({ value, suffix }) {
  const [n, setN] = useState(value);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min((t - start) / 1200, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setN(0);
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/* "I turn data into ___" — word drops down and changes every few seconds. */
function RotatingWord({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="rotator">
      <span key={words[i]} className="rotator__word">
        {words[i]}
      </span>
    </span>
  );
}

/* ── Small graphics ────────────────────────────────────── */

export function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--logo-a)' }} />
          <stop offset="1" style={{ stopColor: 'var(--logo-b)' }} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#lg)" />
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 49 L24.5 16 L37 49" />
        <path d="M24.5 16 H52" />
        <path d="M43 16 V49" />
      </g>
      <path d="M19.6 37.5 H29.4" style={{ stroke: 'var(--logo-accent)' }} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="24.5" cy="16" r="4.6" style={{ fill: 'var(--logo-accent)' }} />
      <circle cx="52" cy="16" r="2.2" fill="#fff" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS = {
  data: (
    <svg viewBox="0 0 48 48" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 40h32" stroke="currentColor" />
      <rect className="ib ib1" x="11" y="26" width="6" height="12" rx="1.5" fill="currentColor" />
      <rect className="ib ib2" x="21" y="18" width="6" height="20" rx="1.5" fill="currentColor" />
      <rect className="ib ib3" x="31" y="10" width="6" height="28" rx="1.5" fill="currentColor" />
    </svg>
  ),
  auto: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <circle cx="10" cy="24" r="5" />
      <circle cx="38" cy="12" r="5" />
      <circle cx="38" cy="36" r="5" />
      <path className="flow" d="M15 22 L33 13.5 M15 26 L33 34.5" />
    </svg>
  ),
  sales: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 10h36l-13 15v11l-10 5V25z" />
      <path className="drip" d="M24 44v0" />
    </svg>
  ),
  agency: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 20v8h6l14 9V11l-14 9z" />
      <path className="wave w1" d="M34 19c2 2.5 2 7.5 0 10" />
      <path className="wave w2" d="M38.5 15c4 5 4 13 0 18" />
    </svg>
  ),
};

/* Animated hero graphic: dashboard + SQL card + automation card + donut. */
function HeroGraphic() {
  const bars = [38, 52, 44, 66, 58, 80, 92];
  return (
    <div className="hg drop" style={{ '--d': '220ms' }} aria-hidden="true">
      <div className="hg__card hg__main">
        <div className="hg__head">
          <span>Sales overview</span>
          <span className="live">
            <i /> Live
          </span>
        </div>
        <div className="hg__kpis">
          <div>
            <small>Revenue</small>
            <b>↑ 32%</b>
          </div>
          <div>
            <small>Leads</small>
            <b>1,284</b>
          </div>
          <div>
            <small>Conversion</small>
            <b>6.4%</b>
          </div>
        </div>
        <svg className="hg__chart" viewBox="0 0 300 110" preserveAspectRatio="none">
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: 'var(--accent)', stopOpacity: 0.28 }} />
              <stop offset="1" style={{ stopColor: 'var(--accent)', stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          {[22, 55, 88].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} style={{ stroke: 'var(--line)' }} />
          ))}
          <path className="hg__area" d="M0 92 C30 86 45 70 75 74 S120 50 150 56 S200 30 225 34 S270 12 300 8 V110 H0Z" fill="url(#area)" />
          <path className="hg__line" d="M0 92 C30 86 45 70 75 74 S120 50 150 56 S200 30 225 34 S270 12 300 8" pathLength="1" />
          <circle className="hg__dot" cx="300" cy="8" r="4.5" />
        </svg>
        <div className="hg__bars">
          {bars.map((h, i) => (
            <span key={i} style={{ '--h': `${h}%`, '--i': i }} />
          ))}
        </div>
      </div>

      <div className="hg__card hg__sql">
        <div className="dots">
          <i />
          <i />
          <i />
        </div>
        <code>
          <span className="k">SELECT</span> city, <span className="f">SUM</span>(sales)
          <br />
          <span className="k">FROM</span> orders
          <br />
          <span className="k">GROUP BY</span> city<span className="caret" />
        </code>
      </div>

      <div className="hg__card hg__auto">
        <div className="hg__head">
          <span>Automation</span>
          <span className="live">
            <i /> Running
          </span>
        </div>
        <div className="nodes">
          <span>Form</span>
          <em />
          <span>AI</span>
          <em />
          <span>Sheet</span>
        </div>
      </div>

      <div className="hg__card hg__donut">
        <svg viewBox="0 0 42 42">
          <circle cx="21" cy="21" r="15.9" fill="none" style={{ stroke: 'var(--line)' }} strokeWidth="5" />
          <circle className="arc" cx="21" cy="21" r="15.9" fill="none" style={{ stroke: 'var(--accent)' }} strokeWidth="5" pathLength="100" />
        </svg>
        <div>
          <small>Goal reached</small>
          <b>72%</b>
        </div>
      </div>
    </div>
  );
}

/* ── Sections ──────────────────────────────────────────── */

export function Nav({ base = '' }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <a href={base ? '/' : '#top'} className="brand" onClick={() => setOpen(false)} aria-label="Arjun Tiwari, home">
          <LogoMark size={36} />
          <span className="brand__text">
            <span className="brand__name">{profile.name}</span>
            <span className="brand__tag">Data · Automation · Growth</span>
          </span>
        </a>
        <nav className="nav__links" aria-label="Main">
          {NAV.map(([id, label]) => (
            <a key={id} href={`${base}#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href={`${base}#contact`} className="btn btn--dark btn--sm" onClick={() => setOpen(false)}>
            Contact
          </a>
        </nav>
        <button className="nav__toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <div className="blob blob--a" />
        <div className="blob blob--b" />
        <div className="grid-lines" />
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="pill drop" style={{ '--d': '0ms' }}>
            <span className="dot" /> Open to new projects · {profile.location}
          </p>
          <h1 className="drop" style={{ '--d': '90ms' }}>
            {profile.name}
          </h1>
          <p className="hero__role drop" style={{ '--d': '180ms' }}>
            I turn data into <RotatingWord words={profile.rotating} />
          </p>
          <p className="hero__tags drop" style={{ '--d': '240ms' }}>
            {profile.headline}
          </p>
          <p className="hero__intro drop" style={{ '--d': '300ms' }}>
            {profile.intro}
          </p>
          <div className="hero__cta drop" style={{ '--d': '380ms' }}>
            <a href="#contact" className="btn btn--accent">
              Work with me <Arrow />
            </a>
            <a href="#services" className="btn btn--ghost">
              What I do
            </a>
          </div>
        </div>
        <HeroGraphic />
      </div>
      <a href="#skills" className="scroll-cue" aria-label="Scroll down">
        <span className="mouse">
          <i />
        </span>
        Scroll
      </a>
      <div className="container">
        <dl className="stats reveal">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.label}</dt>
              <dd>
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function MarqueeRow({ items, reverse }) {
  const list = [...items, ...items];
  return (
    <div className={`marquee ${reverse ? 'marquee--rev' : ''}`}>
      <div className="marquee__track">
        {list.map((s, i) => (
          <span key={i} className="skill" aria-hidden={i >= items.length}>
            <i /> {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills" aria-label="Skills">
      <p className="skills__label">Skills &amp; tools I work with</p>
      <MarqueeRow items={skills.row1} />
      <MarqueeRow items={skills.row2} reverse />
    </section>
  );
}

function SectionHead({ index, eyebrow, title, text }) {
  return (
    <div className="section__head reveal">
      <p className="eyebrow">
        <span>{index}</span> {eyebrow}
      </p>
      <h2>{title}</h2>
      {text && <p className="section__lead">{text}</p>}
    </div>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHead
          index="01"
          eyebrow="What I do"
          title="Data, automation and sales, working together."
          text={profile.about[0]}
        />
        <div className="pillars">
          {pillars.map((p, i) => (
            <article key={p.key} className={`pillar pillar--${p.key} reveal`} style={{ '--d': `${i * 80}ms` }}>
              <div className="pillar__icon">{ICONS[p.key]}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <a className="pillar__more" href={`/${PILLAR_PAGE[p.key]}/`}>
                Learn more <Arrow />
              </a>
            </article>
          ))}
        </div>
        <div className="process reveal">
          <div className="process__line">
            <span />
          </div>
          {process.map((s, i) => (
            <div key={s.step} className="process__step" style={{ '--i': i }}>
              <span className="process__num">{i + 1}</span>
              <h3>{s.step}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section section--tint" id="work">
      <div className="container">
        <SectionHead index="02" eyebrow="Work history" title="Where I work" text={profile.about[1]} />
        {experience.map((job) => (
          <article key={job.company} className="job reveal">
            <div className="job__meta">
              <span className="job__logo">S1</span>
              <p className="job__period">{job.period}</p>
              <p className="muted">{job.type}</p>
            </div>
            <div className="job__body">
              <h3>
                {job.role} <span className="at">at</span> {job.company}
              </h3>
              <ul>
                {job.points.map((pt) => (
                  <li key={pt.slice(0, 24)}>{pt}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Agency() {
  return (
    <section className="section" id="agency">
      <div className="container">
        <SectionHead
          index="03"
          eyebrow={`My agency · since ${agency.since}`}
          title={agency.name}
          text={agency.tagline}
        />
        <h3 className="agency__sub reveal">Websites</h3>
        <WebsiteStack sites={agency.sites} />
        <a className="agency__all" href="/projects/">All projects <Arrow /></a>
      </div>
      <ReelRail videos={agency.videos}>
        <div className="container">
          <h3 className="agency__sub reveal">Videos &amp; reels</h3>
        </div>
      </ReelRail>
      <div className="container">
        <p className="agency__videos reveal"><a className="agency__all" href="/videos/">All videos <Arrow /></a></p>
        <h3 className="agency__sub reveal">What we can do for you</h3>
        <div className="services">
          {agency.services.map((s, i) => (
            <div key={s.title} className="card reveal" style={{ '--d': `${i * 70}ms` }}>
              <span className="card__num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Startups() {
  return (
    <section className="section section--dark" id="startups">
      <div className="dark-glow" aria-hidden="true" />
      <div className="container">
        <SectionHead
          index="04"
          eyebrow="Startups"
          title="Products I'm building"
          text="Besides client work, I build my own products to solve problems I see around me."
        />
        <div className="startups">
          {startups.map((s, i) => (
            <article key={s.name} className="startup reveal" style={{ '--d': `${i * 90}ms` }}>
              <div className="startup__top">
                <h3>{s.name}</h3>
                <span className={`status status--${s.status.toLowerCase()}`}>{s.status}</span>
              </div>
              <p>{s.text}</p>
              <div className="tags">
                {s.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <SectionHead index="05" eyebrow="Achievements" title="Milestones so far" />
        <ol className="timeline">
          {achievements.map((a, i) => (
            <li key={a.title} className="reveal" style={{ '--d': `${i * 60}ms` }}>
              <span className="timeline__year">{a.year}</span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Goals() {
  return (
    <section className="section section--tint" id="goals">
      <div className="container">
        <SectionHead index="06" eyebrow="Career goals" title="Where I'm headed" />
        <div className="goals">
          {goals.map((g, i) => (
            <div key={g.title} className="goal reveal" style={{ '--d': `${i * 90}ms` }}>
              <p className="goal__when">{g.when}</p>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
              <div className="goal__bar">
                <span style={{ '--w': `${[70, 40, 15][i] ?? 20}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `${f.get('topic')} — from ${f.get('name')}`;
    const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('email')}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <section className="section" id="contact">
      <div className="container contact">
        <div className="contact__info reveal">
          <p className="eyebrow">
            <span>07</span> Contact
          </p>
          <h2>Let's turn your data into growth.</h2>
          <p className="section__lead">
            Need a dashboard, an automation, a sales funnel or a campaign? Want to partner on a product? Send a message
            and I'll reply within a day.
          </p>
          <a className="contact__email" href={`mailto:${profile.email}`}>
            {profile.email} <Arrow />
          </a>
          <ul className="socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="me noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form className="form reveal" onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" required autoComplete="name" placeholder="Your name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
          </label>
          <label>
            I'm interested in
            <select name="topic" defaultValue="Data analysis">
              <option>Data analysis</option>
              <option>Automation</option>
              <option>Sales &amp; lead generation</option>
              <option>Website</option>
              <option>Video &amp; social media</option>
              <option>Partnership</option>
              <option>Something else</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required placeholder="Tell me a little about your project" />
          </label>
          <button className="btn btn--accent btn--full" type="submit">
            Send message <Arrow />
          </button>
          {sent && <p className="form__note">Your email app should open with the message ready to send.</p>}
        </form>
      </div>
    </section>
  );
}

export function Footer({ base = '' }) {
  return (
    <footer className="footer">
      <nav className="container footer__services" aria-label="Services">
        <span>Services in Pokhara:</span>
        {servicePages.map((p) => (
          <a key={p.slug} href={`/${p.slug}/`}>
            {p.menu}
          </a>
        ))}
      </nav>
      <nav className="container footer__services" aria-label="Projects and more">
        <span>More:</span>
        <a href="/about/">About</a>
        <a href="/projects/">Projects</a>
        {projects.map((p) => (
          <a key={p.slug} href={`/projects/${p.slug}/`}>{p.name}</a>
        ))}
        <a href="/videos/">Videos</a>
      </nav>
      <div className="container footer__inner">
        <a href={base ? '/' : '#top'} className="brand brand--small">
          <LogoMark size={26} /> {profile.name}
        </a>
        <p>
          © 2026 {profile.name} · {profile.location}
        </p>
        <a href={base ? '/#contact' : '#top'}>{base ? 'Contact ↗' : 'Back to top ↑'}</a>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Skills />
        <ShowReel reel={showreel} />
        <Services />
        <Work />
        <Agency />
        <Startups />
        <Achievements />
        <Goals />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
