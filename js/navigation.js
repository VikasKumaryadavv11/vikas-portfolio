(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');

  if (!toggle || !menu) {
    return;
  }

  const links = [...menu.querySelectorAll('a')];

  if (!links.length) {
    return;
  }

  const close = () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  });

  links.forEach(link => link.addEventListener('click', close));

  document.addEventListener('click', event => {
    if (!menu.classList.contains('open')) {
      return;
    }

    const target = event.target;
    if (target instanceof Node && !menu.contains(target) && !toggle.contains(target)) {
      close();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      close();
    }
  });

  const sections = links
    .map(link => document.querySelector(link.hash))
    .filter(Boolean);

  const update = () => {
    if (header) {
      header.classList.toggle('scrolled', scrollY > 12);
    }

    if (!sections.length) {
      return;
    }

    let current = sections[0]?.id || '';
    sections.forEach(section => {
      if (scrollY >= section.offsetTop - 150) {
        current = section.id;
      }
    });

    links.forEach(link => {
      link.classList.toggle('active', link.hash === `#${current}`);
    });
  };

  addEventListener('scroll', update, { passive: true });
  update();
})();
