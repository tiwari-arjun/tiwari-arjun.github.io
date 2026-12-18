import { useEffect, useRef, useState } from 'react';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* The preview film. It grows into place as you scroll, plays in view. The film is silent. */
export default function ShowReel({ reel }) {
  const section = useRef(null);
  const video = useRef(null);
  const [paused, setPaused] = useState(true);
  const [chapter, setChapter] = useState(-1);
  const userPaused = useRef(false);

  useEffect(() => {
    const el = video.current;
    const frame = el.parentElement;
    el.muted = true;
    if (reducedMotion()) userPaused.current = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!userPaused.current) el.play().catch(() => {});
      } else {
        el.pause();
      }
    }, { threshold: 0.35 });
    io.observe(el);

    let raf = 0;
    const update = () => {
      raf = 0;
      if (reducedMotion()) return;
      const { top } = section.current.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight - top) / (window.innerHeight * 0.85), 0), 1);
      frame.style.setProperty('--grow', p.toFixed(3));
    };
    const request = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);

  const play = () => { userPaused.current = false; video.current.play().catch(() => {}); };
  const togglePlay = () => {
    if (video.current.paused) return play();
    userPaused.current = true;
    video.current.pause();
  };
  const jump = (at) => { video.current.currentTime = at; play(); };
  const onTime = () => {
    const t = video.current.currentTime;
    setChapter(reel.chapters.reduce((a, c, i) => (t >= c.at && t < c.end ? i : a), -1));
  };

  return (
    <section className="show" id="preview" ref={section} aria-labelledby="show-title">
      <div className="container">
        <h2 className="show__title" id="show-title">{reel.title}</h2>
        <div className="show__frame">
          <video ref={video} src={reel.src} poster={reel.poster} width="1920" height="1080" loop muted playsInline preload="none"
            aria-label={reel.label} onClick={togglePlay} onTimeUpdate={onTime} onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
          <div className="show__controls">
            <button type="button" onClick={togglePlay} aria-label={paused ? 'Play video' : 'Pause video'}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={paused ? 'M4 2.5v11l9.5-5.5z' : 'M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z'} /></svg>
            </button>
          </div>
        </div>
        <ul className="show__chapters">
          {reel.chapters.map((c, i) => (
            <li key={c.title}><button type="button" className={chapter === i ? 'is-on' : ''} onClick={() => jump(c.at)}>{c.title}</button></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
