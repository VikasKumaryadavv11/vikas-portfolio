# Vikas Kumar Yadav Portfolio

A lightweight, responsive personal developer portfolio built with HTML, CSS and vanilla JavaScript. It uses an original red/black futuristic web-mask visual language without third-party character artwork.

## Features

- Sticky responsive navigation with active section tracking and accessible mobile menu
- Dark/light theme switch persisted in `localStorage`
- Hero parallax, controlled motion, scroll reveals and reduced-motion support
- Project cards with designed image fallbacks
- Client-side contact validation that opens a configurable `mailto:` draft
- Resume links that remain safe when the PDF has not yet been added

## Local setup

Open `index.html` in a modern browser. For the best local workflow, serve the folder using any static server, for example VS Code Live Server.

## Editable Content

- Social links, contact email, project descriptions, stacks and project URLs: `js/main.js` and `js/contact.js`
- Education placeholders: `index.html`
- Profile photo: replace `assets/images/profile/profile.jpg`
- Hero mask: replace `assets/images/hero/superhero-mask.png`. Until it is supplied, the site displays an original CSS mask fallback.
- Project screenshots: add the matching files under `assets/images/projects/` (`restaurant-pos.jpg`, `library-management.jpg`, `school-erp.jpg`, `ecommerce.jpg`, `inventory-system.jpg`)
- Resume: add `assets/resume/resume.pdf`

## Structure

```text
css/         Design system, responsive rules and animations
js/          Initialization, navigation, animations, theme and contact behavior
assets/      Replaceable profile, hero, project, icon and resume assets
index.html   Semantic portfolio markup
```

## Deployment

This is a static site. Deploy the workspace root to GitHub Pages, Netlify, Vercel or any static host. Ensure the `assets/`, `css/`, and `js/` folders are deployed alongside `index.html`.
