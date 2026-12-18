import { useEffect, useRef, useState } from 'react';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Runs `update` on scroll and resize, at most once per frame. */
function useScrollFrame(update) {
  useEffect(() => {
    let raf = 0;
    const request = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); });
    };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []); // eslint-disable-line
}

const clamp = (n) => Math.min(Math.max(n, 0), 1);

/* ── Websites: each card sticks, and the next one slides over it ── */
export function WebsiteStack({ sites }) {
  const list = useRef(null);

  useScrollFrame(() => {
    if (!list.current || reducedMotion()) return;
    const items = [...list.current.children];
    const tops = items.map((el) => el.getBoundingClientRect().top);
    items.forEach((el, i) => {
      const next = tops[i + 1];
      const covered = next === undefined ? 0 : clamp(1 - (next - tops[i]) / el.offsetHeight);
      el.firstElementChild.style.setProperty('--covered', covered.toFixed(3));
    });
  });

  return (
    <ol className="stack" ref={list}>
      {sites.map((s, i) => (
        <li key={s.url} style={{ '--i': i }}>
          <a className="site" href={s.url} target="_blank" rel="noopener noreferrer">
            <div className="site__text">
              <span className="card__num">0{i + 1}</span>
              <h4>{s.client}</h4>
              <p>{s.text}</p>
              <span className="site__meta">{s.what} · {s.place}</span>
              <span className="site__url">{s.url.replace(/^https:\/\/|\/$/g, '')} <i aria-hidden="true">↗</i></span>
            </div>
            <div className="site__shot">
              <div className="site__bar" aria-hidden="true"><i /><i /><i /></div>
              <img src={s.image} alt={`${s.client} website homepage`} width="1200" height="750" loading="lazy" />
            </div>
          </a>
        </li>
      ))}
    </ol>
  );
}

/* ── One reel: plays silently in view, click for sound ── */
function Reel({ video, soundOn, onSound }) {
  const ref = useRef(null);
  const visible = useRef(false);

  useEffect(() => {
    const el = ref.current;
    el.muted = true;
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) {
        if (!reducedMotion()) el.play().catch(() => {});
      } else {
        el.pause();
        onSound((id) => (id === video.src ? null : id));
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []); // eslint-disable-line

  useEffect(() => {
    const el = ref.current;
    if (!soundOn) {
      el.muted = true;
      if (reducedMotion()) el.pause();
    }
  }, [soundOn]);

  // Sound has to start inside the click itself, or browsers block it.
  const toggle = () => {
    const el = ref.current;
    if (soundOn) return onSound(null);
    el.currentTime = 0;
    el.muted = false;
    el.play().catch(() => {});
    onSound(video.src);
  };

  const player = <video ref={ref} src={video.src} poster={video.poster} loop muted playsInline preload="none" aria-label={video.title} />;

  return (
    <li className={`reel ${soundOn ? 'reel--on' : ''}`}>
      {video.silent ? <div className="reel__frame">{player}</div> : (
      <button type="button" className="reel__frame" onClick={toggle} aria-pressed={soundOn} aria-label={`${video.title}: play with sound`}>
        {player}
        <span className="reel__sound">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.5 6v4H5l3.5 3V3L5 6H2.5Z" fill="currentColor" />
            <path d={soundOn ? 'M11 5.8a3 3 0 0 1 0 4.4M12.8 4a5.6 5.6 0 0 1 0 8' : 'M11 6.2l3.4 3.6M14.4 6.2 11 9.8'} />
          </svg>
          {soundOn ? 'Sound on' : 'Tap for sound'}
        </span>
      </button>
      )}
      <h4>{video.title}</h4>
      <p>{video.text}</p>
    </li>
  );
}

/* ── Reels: on desktop the row pins and moves sideways as you scroll; on phones you swipe ── */
export function ReelRail({ videos, children }) {
  const wrap = useRef(null);
  const rail = useRef(null);
  const bar = useRef(null);
  const [sound, setSound] = useState(null);

  useScrollFrame(() => {
    const w = wrap.current;
    const r = rail.current;
    if (!w || !r) return;
    const pin = window.matchMedia('(min-width: 861px) and (min-height: 700px)').matches && !reducedMotion();
    w.classList.toggle('reels--pin', pin);
    const travel = pin ? Math.max(r.scrollWidth - r.parentElement.clientWidth, 0) : 0;
    w.style.height = travel ? `${window.innerHeight + travel * 1.4}px` : '';
    if (!travel) {
      r.style.transform = '';
      return;
    }
    const p = clamp(-w.getBoundingClientRect().top / (travel * 1.4));
    r.style.transform = `translate3d(${-p * travel}px, 0, 0)`;
    bar.current.style.transform = `scaleX(${p})`;
  });

  // Tabbing to an off-screen reel scrolls the page until that reel is in view.
  const onFocus = (e) => {
    const w = wrap.current;
    if (!w.classList.contains('reels--pin') || !e.target.matches(':focus-visible')) return;
    const r = rail.current;
    r.parentElement.scrollLeft = 0;
    const travel = r.scrollWidth - r.parentElement.clientWidth;
    const p = clamp(e.target.closest('li').offsetLeft / Math.max(travel, 1));
    window.scrollTo({ top: w.getBoundingClientRect().top + window.scrollY + p * travel * 1.4 });
  };

  return (
    <div className="reels" ref={wrap}>
      <div className="reels__view">
        {children}
        <div className="reels__clip">
          <ul className="reels__rail" ref={rail} onFocus={onFocus}>
            {videos.map((v) => (
              <Reel key={v.src} video={v} soundOn={sound === v.src} onSound={setSound} />
            ))}
          </ul>
        </div>
        <div className="reels__bar" aria-hidden="true"><span ref={bar} /></div>
      </div>
    </div>
  );
}
