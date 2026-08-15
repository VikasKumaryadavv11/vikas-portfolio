(() => {
  const body = document.body;
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro = document.querySelector('.intro');
  let observer;
  let started = false;

  const enableScrollReveals = () => {
    if (observer) return;
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  };

  const enableParallax = () => {
    if (reducedMotion || matchMedia('(pointer: coarse)').matches) return;
    const stage = document.querySelector('.mask-stage');
    const web = document.querySelector('.hero-web');
    const hero = document.querySelector('.hero');
    if (!hero) return;
    let frame;
    let x = 0;
    let y = 0;
    hero.addEventListener('pointermove', event => {
      x = event.clientX / innerWidth - 0.5;
      y = event.clientY / innerHeight - 0.5;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        if (stage) {
          stage.style.setProperty('--parallax-x', `${x * 10}px`);
          stage.style.setProperty('--parallax-y', `${y * 9}px`);
        }
        if (web) {
          web.style.setProperty('--parallax-x', `${x * -5}px`);
          web.style.setProperty('--parallax-y', `${y * -4}px`);
        }
        hero.style.setProperty('--glow-x', `${50 + x * 6}%`);
        hero.style.setProperty('--glow-y', `${46 + y * 5}%`);
        frame = null;
      });
    }, { passive: true });
  };

  const completeIntro = () => {
    root.classList.remove('intro-lock');
    body.classList.remove('intro-active');
    body.classList.add('intro-complete');
    intro?.remove();
    enableScrollReveals();
    enableParallax();
    document.dispatchEvent(new CustomEvent('portfolio:intro-complete'));
  };

  const startIntro = () => {
    if (started) return;
    started = true;
    root.classList.add('intro-lock');
    if (reducedMotion) {
      requestAnimationFrame(completeIntro);
      return;
    }
    const photoPreload = new Image();
    photoPreload.src = 'assets/images/hero/spiderman-reference.jpeg';
    body.dataset.introState = 'INTRO_START';
    setTimeout(() => { body.dataset.introState = 'MASK_REVEAL'; }, 500);
    setTimeout(() => { body.dataset.introState = 'TEXT_REVEAL'; }, 1300);
    setTimeout(() => { body.dataset.introState = 'PORTFOLIO_REVEAL'; }, 2200);
    setTimeout(completeIntro, 3150);
  };

  document.addEventListener('portfolio:content-ready', () => {
    if (body.classList.contains('intro-complete')) enableScrollReveals();
  });
  startIntro();
})();
