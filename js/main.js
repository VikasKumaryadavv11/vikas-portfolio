const PORTFOLIO_CONFIG = {
  social: { github: '#', linkedin: '#', email: 'mailto:YOUR_EMAIL@example.com' },
  projects: [
    { name: 'Khushi Marriage Hall Website', image: 'khushi-marriage-hall.jpg', url: 'https://khushi-marriage-hall-website.vercel.app', description: 'Marriage hall website with photo gallery, wedding packages, guest planner and WhatsApp date booking.', stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'] },
    { name: 'Geeta Palace Website', image: 'geeta-palace.jpg', url: 'https://geeta-palace-website.vercel.app', description: 'Marriage hall and banquet website with gallery, packages, catering menu and date booking enquiry.', stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'] },
    { name: 'School Website + ERP Pro', image: 'school-erp.jpg', url: 'https://school-website-erp-pro.vercel.app', description: 'School website with online admission plus ERP logins for Student, Teacher, Principal and Management — attendance, fees and report cards.', stack: ['HTML', 'CSS', 'JavaScript', 'ERP', 'Vercel'] },
    { name: 'Restaurant POS System', image: 'restaurant-pos.jpg', url: 'https://restaurant-pos-phi-one.vercel.app', description: 'Restaurant billing, ordering and management application with secure admin login.', stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'] },
    { name: 'IronPeak Fitness Club — Gym Website', image: 'gym.jpg', url: 'https://gym-jade-one.vercel.app', description: 'Premium gym website with training programs, coaches, membership plans and tour booking.', stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'] },
    { name: 'Online Hotel E-commerce', image: 'ecommerce.jpg', url: 'https://onlinehote-ecommerce.vercel.app', description: 'Luxury suites and villas booking website with room tiers, pricing and reservation flow.', stack: ['HTML', 'CSS', 'JavaScript', 'E-commerce', 'Vercel'] }
  ]
};
const projectGrid = document.querySelector('#projects-grid');
projectGrid.innerHTML = PORTFOLIO_CONFIG.projects.map((project, index) => `<a class="project-card reveal" href="${project.url}" target="_blank" rel="noopener noreferrer" aria-label="Open live website: ${project.name}"><div class="project-image"><img loading="lazy" src="assets/images/projects/${project.image}" alt="${project.name} preview" onerror="this.style.display='none'"><div class="project-placeholder"><small>0${index + 1}</small><span>${project.name}</span></div></div><div class="project-body"><h3>${project.name}</h3><p>${project.description}</p><div class="badges">${project.stack.map(item => `<span>${item}</span>`).join('')}</div><div class="project-links"><span class="project-live-btn">View Live ↗</span></div></div></a>`).join('');
document.querySelector('#social-links').innerHTML = Object.entries(PORTFOLIO_CONFIG.social).map(([name, url]) => `<a href="${url}" ${url === '#' ? 'aria-disabled="true" title="Add your URL in js/main.js"' : ''}>${name}</a>`).join('');
document.querySelector('#year').textContent = new Date().getFullYear();
document.dispatchEvent(new CustomEvent('portfolio:content-ready'));
const resumeLinks = [...document.querySelectorAll('[data-resume]')];
fetch('assets/resume/resume.pdf', { method: 'HEAD' }).then(response => {
  if (response.ok) return;
  resumeLinks.forEach(link => {
    link.removeAttribute('href');
    link.removeAttribute('target');
    link.setAttribute('aria-disabled', 'true');
    link.setAttribute('title', 'Add assets/resume/resume.pdf to enable this link.');
    link.classList.add('is-unavailable');
  });
}).catch(() => {
  // File-protocol browsers cannot reliably perform a HEAD request; retain the configured links.
});
