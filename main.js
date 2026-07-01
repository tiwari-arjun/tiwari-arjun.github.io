/* ==========================================================================
   Theme (persisted)
   ========================================================================== */
(function initTheme(){
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();

function toggleTheme(){
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

/* ==========================================================================
   Navbar: scroll state, mobile menu, active link
   ========================================================================== */
function initNav(){
  const nav = document.querySelector('.navbar');
  const onScroll = () => {
    if(!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive:true });

  const burger = document.querySelector('.hamburger');
  if(burger){
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      document.body.classList.toggle('nav-open');
    });
  }
  document.querySelectorAll('.mobile-panel a').forEach(a=>{
    a.addEventListener('click', ()=>{
      document.body.classList.remove('nav-open');
      burger && burger.classList.remove('open');
    });
  });

  // active link based on current file
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav-link]').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path){ a.classList.add('active'); }
  });
}

/* ==========================================================================
   Scroll reveal
   ========================================================================== */
function initReveal(){
  const items = document.querySelectorAll('.reveal, .skill-item');
  if(!items.length) return;
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold:.18 });
  items.forEach(i=>obs.observe(i));
}

/* ==========================================================================
   Project filter (projects.html)
   ========================================================================== */
function initFilter(){
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if(!buttons.length) return;
  buttons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      buttons.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card=>{
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
      });
    });
  });
}

/* ==========================================================================
   Contact form validation
   ========================================================================== */
function initContactForm(){
  const form = document.querySelector('#contact-form');
  if(!form) return;
  const success = document.querySelector('.form-success');

  const validators = {
    name: v => v.trim().length >= 2 || 'Enter your full name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
    subject: v => v.trim().length >= 3 || 'Add a short subject line.',
    message: v => v.trim().length >= 10 || 'Message should be at least 10 characters.'
  };

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let valid = true;
    Object.keys(validators).forEach(name=>{
      const input = form.querySelector(`[name="${name}"]`);
      if(!input) return;
      const field = input.closest('.field');
      const result = validators[name](input.value);
      if(result !== true){
        field.classList.add('invalid');
        field.querySelector('.field-error').textContent = result;
        valid = false;
      } else {
        field.classList.remove('invalid');
      }
    });

    if(valid){
      success.classList.add('show');
      form.reset();
      setTimeout(()=> success.classList.remove('show'), 5000);
    } else {
      success.classList.remove('show');
    }
  });

  // clear error state as the user types
  form.querySelectorAll('input, textarea').forEach(input=>{
    input.addEventListener('input', ()=> input.closest('.field').classList.remove('invalid'));
  });
}

/* ==========================================================================
   Footer year
   ========================================================================== */
function initFooterYear(){
  document.querySelectorAll('[data-year]').forEach(el=> el.textContent = new Date().getFullYear());
}

/* ==========================================================================
   Typing animation (hero role/title)
   ========================================================================== */
function initTyping(){
  const el = document.querySelector('#typed-text');
  if(!el) return;
  const isMobile = window.innerWidth <= 640;
  const wordsAttr = (isMobile && el.dataset.wordsMobile) ? el.dataset.wordsMobile : el.dataset.words;
  const words = (wordsAttr || '').split('|').filter(Boolean);
  if(!words.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){ el.textContent = words[0]; return; }

  let wordIndex = 0, charIndex = 0, deleting = false;
  const typeSpeed = 65, deleteSpeed = 38, holdTime = 1400, gapTime = 400;

  function tick(){
    const current = words[wordIndex];
    if(!deleting){
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if(charIndex === current.length){
        deleting = true;
        return setTimeout(tick, holdTime);
      }
      return setTimeout(tick, typeSpeed);
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if(charIndex === 0){
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        return setTimeout(tick, gapTime);
      }
      return setTimeout(tick, deleteSpeed);
    }
  }
  setTimeout(tick, typeSpeed);
}

/* ==========================================================================
   Floating code particles (background coding-vibe texture)
   ========================================================================== */
function initFloatingCode(){
  const layers = document.querySelectorAll('.code-float-layer');
  if(!layers.length) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const snippets = ['<div>','</div>','{ }','=>','const x','01001','10110','npm start','git commit','SELECT *','function()','while()','</>','import','return'];

  layers.forEach(layer=>{
    const sparse = layer.hasAttribute('data-sparse');
    const count = sparse ? (window.innerWidth < 640 ? 2 : 4) : (window.innerWidth < 640 ? 5 : 9);
    for(let i=0;i<count;i++){
      const span = document.createElement('span');
      span.className = 'code-float';
      span.textContent = snippets[Math.floor(Math.random()*snippets.length)];
      span.style.left = Math.random()*94 + '%';
      span.style.top = Math.random()*90 + '%';
      span.style.fontSize = (0.7 + Math.random()*0.6).toFixed(2) + 'rem';
      span.style.animationDuration = (10 + Math.random()*10).toFixed(1) + 's';
      span.style.animationDelay = (Math.random()*8).toFixed(1) + 's';
      layer.appendChild(span);
    }
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener('DOMContentLoaded', ()=>{
  initNav();
  initReveal();
  initFilter();
  initContactForm();
  initFooterYear();
  initTyping();
  initFloatingCode();
  document.querySelectorAll('.theme-toggle').forEach(btn=> btn.addEventListener('click', toggleTheme));
});
