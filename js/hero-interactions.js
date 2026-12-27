// Hero Section Interactions - 3D Parallax, Floating Cards, and More
(() => {
  const hero = document.querySelector('.hero');
  const maskStage = document.querySelector('.mask-stage');
  const scrollIndicator = document.querySelector('.scroll-indicator');

  if (!hero || !maskStage) return;

  const enableParallax = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (matchMedia('(pointer: coarse)').matches) return;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      targetX = (event.clientX - rect.left - rect.width / 2) * 0.02;
      targetY = (event.clientY - rect.top - rect.height / 2) * 0.02;
      hero.classList.add('has-parallax');
    }, { passive: true });

    let raf = null;
    const animate = () => {
      x += (targetX - x) * 0.1;
      y += (targetY - y) * 0.1;
      maskStage.style.setProperty('--parallax-x', `translateX(${x}px)`);
      maskStage.style.setProperty('--parallax-y', `translateY(${y}px)`);
      raf = Math.abs(targetX - x) > 0.05 || Math.abs(targetY - y) > 0.05
        ? requestAnimationFrame(animate) : null;
    };
    hero.addEventListener('pointermove', () => { if (!raf) raf = requestAnimationFrame(animate); }, { passive: true });
  };

  // Scroll Indicator Click Handler
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      const aboutSection = document.querySelector('#about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    });

    // Hide scroll indicator when user scrolls past hero
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
        ticking = false;
        const heroBottom = hero.getBoundingClientRect().bottom;
        if (heroBottom < window.innerHeight * 0.5) {
          scrollIndicator.style.opacity = '0';
          scrollIndicator.style.pointerEvents = 'none';
        } else {
          scrollIndicator.style.opacity = '1';
          scrollIndicator.style.pointerEvents = 'auto';
        }
        });
      },
      { passive: true }
    );
  }


  const setupCardInteractions = () => {
    document.querySelectorAll('.feature-card').forEach((card) => {
      card.addEventListener('mouseenter', () => { card.style.transform = 'scale(1.1) rotate(-2deg)'; });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  };

  enableParallax();
  setupCardInteractions();
  window.heroSection = { hero, maskStage, scrollIndicator };
})();

// Smooth Scroll Anchor Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#' || href === '') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
