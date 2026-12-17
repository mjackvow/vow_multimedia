import { cp, mkdir, writeFile } from 'node:fs/promises';
import { business, projects, services } from './content.mjs';

const arrow = '<span aria-hidden="true">↗</span>';
const right = '<span aria-hidden="true">→</span>';
const play = '<span aria-hidden="true" class="play-icon"></span>';
const external = 'target="_blank" rel="noopener noreferrer"';
const button = (label, href, style = 'primary', newTab = false, icon = arrow) =>
  `<a class="button button--${style}" href="${href}" ${newTab ? external : ''}>${label}${icon}</a>`;
const whatsapp = (label = 'WhatsApp catalogue', style) => button(label, business.catalog, style, true);

function header(current) {
  const links = [['Home', '/'], ['Services', '/services'], ['Portfolio', '/portfolio']];
  return `<header class="header">
    <div class="shell header-inner">
      <a class="wordmark" href="/" aria-label="Vow Multimedia home"><img src="/icon.svg" alt="" width="38" height="38"><span>VOW<small>MULTIMEDIA</small></span></a>
      <nav class="nav" aria-label="Main navigation">
        ${links.map(([label, href]) => `<a href="${href}"${current === href ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
      </nav>
      <a class="header-cta" href="${business.catalog}" ${external}>WhatsApp ${arrow}</a>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="footer">
    <div class="shell">
      <div class="footer-grid">
        <section class="footer-intro">
          <a class="wordmark" href="/" aria-label="Vow Multimedia home"><img src="/icon.svg" alt="" width="38" height="38"><span>VOW<small>MULTIMEDIA</small></span></a>
          <p>Media production, custom printing and internet café services in Driekop.</p>
        </section>
        <section>
          <h2>Visit the studio</h2>
          <address>Maelwane Section, Ga Mongatane<br>Driekop, 1129</address>
          <a href="${business.maps}" ${external}>Get directions ${arrow}</a>
        </section>
        <section>
          <h2>Get in touch</h2>
          ${business.phones.map(({label, number}) => `<a href="tel:${number}">${label}</a>`).join('')}
          <a href="${business.catalog}" ${external}>WhatsApp catalogue ${arrow}</a>
        </section>
        <section>
          <h2>Follow our work</h2>
          ${Object.entries(business.social).map(([name, url]) => `<a href="${url}" ${external}>${name} ${arrow}</a>`).join('')}
        </section>
      </div>
      <div class="footer-bottom"><small>© ${new Date().getFullYear()} Vow Multimedia</small><a href="#top">Back to top <span aria-hidden="true">↑</span></a></div>
    </div>
  </footer>`;
}

function page({ path, title, description, image = 'camera-set', body }) {
  const metaImage = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}/media/${image}.webp`
    : `/media/${image}.webp`;
  return `<!doctype html>
<html lang="en-ZA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#171c18">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_ZA">
  <meta property="og:site_name" content="Vow Multimedia">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${metaImage}">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&amp;family=Manrope:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css">
  <script src="/site.js" defer></script>
</head>
<body id="top">
  <a class="skip-link" href="#main">Skip to content</a>
  ${header(path)}
  <main id="main">${body}</main>
  ${footer()}
</body>
</html>`;
}

function imageFor(project, options = '') {
  return `<img src="/media/${project.image}.webp" alt="${project.alt}" width="${project.width}" height="${project.height}" ${options}>`;
}

function home() {
  const camera = projects.find(project => project.id === 'camera-set');
  const selected = ['outdoor-portraits', 'printed-jersey', 'birthday-portrait']
    .map(id => projects.find(project => project.id === id));
  return `<section class="hero dark">
    <div class="shell hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><span class="dot"></span> Creative studio in Driekop</p>
        <h1>Made to<br><em>be seen.</em></h1>
        <p class="hero-summary">Photography and film for your events, custom prints for your ideas, and everyday internet café services.</p>
        <div class="actions">${whatsapp('Order on WhatsApp')}${button('Explore our work', '/portfolio', 'ghost', false, right)}</div>
      </div>
      <figure class="hero-photo">
        ${imageFor(camera, 'srcset="/media/camera-set-small.webp 540w, /media/camera-set.webp 1080w" sizes="(max-width: 720px) 100vw, 50vw" fetchpriority="high"')}
        <figcaption><span class="dot"></span> Behind the camera at Vow Multimedia</figcaption>
      </figure>
    </div>
  </section>
  <section class="section shell">
    <div class="section-heading"><div><p class="eyebrow">Services</p><h2>Media, print &amp; more.</h2></div>${button('See services &amp; prices', '/services', 'outline', false, right)}</div>
    <div class="service-grid">
      ${services.map(service => {
        const project = projects.find(item => item.image === service.image);
        return `<article class="service-card">
          <a class="service-picture" href="/services#${service.id}" tabindex="-1" aria-hidden="true">${imageFor(project, 'loading="lazy"')}</a>
          <div class="service-card-copy"><h3><a href="/services#${service.id}">${service.name} ${arrow}</a></h3><p>${service.summary}</p></div>
        </article>`;
      }).join('')}
    </div>
  </section>
  <section class="work-band">
    <div class="shell section">
      <div class="section-heading"><div><p class="eyebrow">Portfolio</p><h2>From our studio.</h2></div>${button('View the portfolio', '/portfolio', 'outline', false, right)}</div>
      <div class="selected-grid">${selected.map(item => `<a class="selected-card" href="/portfolio#${item.id}">
        ${imageFor(item, 'loading="lazy"')}
        <div><span>${item.category}</span><strong>${item.name} ${arrow}</strong></div>
      </a>`).join('')}</div>
      <a class="film-link" href="/portfolio#anniversary-summary"><span class="play-disc">${play}</span><span><strong>Anniversary Summary</strong><small>Watch our event film</small></span>${right}</a>
    </div>
  </section>
  ${contactBand()}`;
}

function contactBand() {
  return `<section class="contact-band"><div class="shell contact-inner">
    <div><h2>Let’s talk about your project.</h2><p>Send your event date or order details on WhatsApp.</p></div>
    <div class="actions">${whatsapp('Open WhatsApp', 'ink')}${button('Get directions', business.maps, 'outline', true)}</div>
  </div></section>`;
}

function intro(eyebrow, heading, text, extra = '') {
  return `<section class="inner-hero dark"><div class="shell"><p class="eyebrow"><span class="dot"></span> ${eyebrow}</p><h1>${heading}</h1><p>${text}</p>${extra}</div></section>`;
}

function servicesPage() {
  const categories = `<nav class="category-nav" aria-label="Service categories">${services.map(group => `<a href="#${group.id}">${group.name} <span aria-hidden="true">↓</span></a>`).join('')}</nav>`;
  return `${intro('Services & pricing', 'What we can<br><em>do for you.</em>', 'Book a shoot, order custom printing or get your everyday documents sorted.', categories)}
    <div class="shell pricing section">
      <p class="price-note"><strong>Indicative prices in South African rand.</strong> Confirm your final price and availability on WhatsApp before ordering.</p>
      ${services.map(group => `<section class="price-group" id="${group.id}" aria-labelledby="${group.id}-title">
        <div class="price-intro"><h2 id="${group.id}-title">${group.name}</h2><p>${group.summary}</p>
          ${imageFor(projects.find(item => item.image === group.image), 'loading="lazy"')}
        </div>
        <div class="price-list">${group.items.map(item => `<article class="price-row">
          <div class="price-description"><h3>${item.name}</h3><p>${item.detail}</p></div>
          <p class="price">${item.unit === 'from' ? '<small>From</small>' : ''}<strong>${item.price}</strong>${item.unit !== 'from' ? `<small>${item.unit}</small>` : ''}</p>
          <a class="order" aria-label="Order ${item.name} on WhatsApp" href="${business.catalog}" ${external}>Order ${arrow}</a>
        </article>`).join('')}</div>
      </section>`).join('')}
    </div>${contactBand()}`;
}

function portfolioPage() {
  const categories = ['All work', ...new Set(projects.map(project => project.category))];
  return `${intro('Portfolio', 'Work by <em>Vow.</em>', 'Event portraits, video production, heat-pressed apparel and print work from Vow Multimedia.')}
    <section class="shell section portfolio" aria-label="Project gallery">
      <div class="gallery-filters" role="group" aria-label="Filter portfolio" hidden>
        ${categories.map((category, i) => `<button type="button" data-filter="${i === 0 ? 'all' : category}" aria-pressed="${i === 0}">${category}</button>`).join('')}
      </div>
      <p id="gallery-status" class="sr-only" role="status"></p>
      <div class="gallery-grid">${projects.map(project => `<article class="project" id="${project.id}" data-category="${project.category}"${project.video ? ` data-video="${project.video}"` : ''}>
        <a class="project-preview" href="${project.source}" ${external} aria-label="${project.video ? 'Play' : 'View'} ${project.name}">
          ${imageFor(project, 'loading="lazy"')}
          <span class="project-action" aria-hidden="true">${project.video ? play : '↗'}</span>
        </a>
        <div class="project-copy"><span>${project.category}</span><h2>${project.name}</h2><a class="project-source" href="${project.source}" ${external}>${project.platform} ${arrow}</a></div>
      </article>`).join('')}</div>
    </section>
    <dialog class="viewer" aria-labelledby="viewer-title">
      <div class="viewer-bar"><h2 id="viewer-title"></h2><button type="button" class="viewer-close" aria-label="Close preview" autofocus>×</button></div>
      <div class="viewer-content"></div>
      <div class="viewer-footer"><button type="button" class="viewer-previous" aria-label="Previous project">←</button><a class="viewer-source" ${external}></a><button type="button" class="viewer-next" aria-label="Next project">→</button></div>
    </dialog>
    ${contactBand()}`;
}

const pages = [
  { file: 'index.html', path: '/', title: 'Vow Multimedia | Photography, Printing & Internet Café in Driekop',
    description: 'Vow Multimedia in Driekop offers event photography and videography, custom T-shirt and poster printing, and internet café services. Order on WhatsApp.', body: home() },
  { file: 'services.html', path: '/services', title: 'Services & Prices | Vow Multimedia',
    description: 'See indicative prices for Vow Multimedia photography, videography, custom T-shirt printing, posters and internet café services in Driekop.', body: servicesPage() },
  { file: 'portfolio.html', path: '/portfolio', title: 'Portfolio | Vow Multimedia',
    description: 'Browse authentic event photos, films, custom apparel and print work by Vow Multimedia in Driekop.', image: 'outdoor-portraits', body: portfolioPage() },
  { file: '404.html', path: '', title: 'Page not found | Vow Multimedia',
    description: 'Find media production, printing and internet café services at Vow Multimedia.', body: intro('Page not found', 'Let’s head <em>home.</em>', 'Find our services, prices and portfolio from the home page.', `<div class="actions">${button('Back to home', '/', 'primary', false, right)}</div>`) },
];

await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });
await Promise.all(pages.map(entry => writeFile(`dist/${entry.file}`, page(entry))));
