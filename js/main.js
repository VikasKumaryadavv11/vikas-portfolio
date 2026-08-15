const PORTFOLIO_CONFIG = {
  social: { github: '#', linkedin: '#', email: 'mailto:YOUR_EMAIL@example.com' },
  projects: [
    { name: 'Restaurant POS System', image: 'restaurant-pos.jpg', description: 'A restaurant billing, ordering and management application.', stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'] },
    { name: 'Library Management System', image: 'library-management.jpg', description: 'A system for managing books, students, issuing and returning records.', stack: ['React.js', 'Node.js', 'Express.js', 'MySQL'] },
    { name: 'School ERP', image: 'school-erp.jpg', description: 'A management platform covering students, teachers, attendance and administration.', stack: ['React.js', 'Node.js', 'MySQL'] },
    { name: 'E-Commerce Website', image: 'ecommerce.jpg', description: 'A modern online shopping application with product and user management.', stack: ['React.js', 'Node.js', 'Express.js', 'MySQL'] },
    { name: 'Inventory Management System', image: 'inventory-system.jpg', description: 'An application for managing products, stock and inventory records.', stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'] }
  ]
};
const safeUrl = '#';
const projectGrid = document.querySelector('#projects-grid');
projectGrid.innerHTML = PORTFOLIO_CONFIG.projects.map((project, index) => `<article class="project-card reveal"><div class="project-image"><img loading="lazy" src="assets/images/projects/${project.image}" alt="${project.name} preview" onerror="this.style.display='none'"><div class="project-placeholder"><small>0${index + 1}</small><span>${project.name}</span></div></div><div class="project-body"><h3>${project.name}</h3><p>${project.description}</p><div class="badges">${project.stack.map(item => `<span>${item}</span>`).join('')}</div><div class="project-links"><a href="${safeUrl}" aria-label="Live demo placeholder for ${project.name}">Live Demo ↗</a><a href="${safeUrl}" aria-label="GitHub placeholder for ${project.name}">GitHub ↗</a></div></div></article>`).join('');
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
