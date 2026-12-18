import { cp, mkdir, writeFile } from 'node:fs/promises';
import { business, services } from './content.mjs';
import { albumById, albums, featuredSlides, photoTag } from './albums.mjs';
import { albumGrid, albumIntro, featuredAlbums, heroCarousel, portfolioIndex } from './portfolio.mjs';
import { aboutPage, aboutPreview, reviews } from './story.mjs';

const arrow = '<span aria-hidden="true">↗</span>';
const right = '<span aria-hidden="true">→</span>';
const play = '<span aria-hidden="true" class="play-icon"></span>';
const external = 'target="_blank" rel="noopener noreferrer"';
const button = (label, href, style = 'primary', newTab = false, icon = arrow) =>
  `<a class="button button--${style}" href="${href}" ${newTab ? external : ''}>${label}${icon}</a>`;
const whatsapp = (label = 'WhatsApp catalogue', style) => button(label, business.catalog, style, true);

function header(current) {
  const links = [['Home', '/'], ['Services', '/services'], ['Portfolio', '/portfolio'], ['About Me', '/about']];
  return `<header class="header">
    <div class="shell header-inner">
      <a class="wordmark" href="/" aria-label="Vow Multimedia home"><img src="/icon.svg" alt="" width="38" height="38"><span>VOW<small>MULTIMEDIA</small></span></a>
      <nav class="nav" aria-label="Main navigation">
        ${links.map(([label, href]) => `<a href="${href}"${current === href ? ' aria-current="page"' : current.startsWith(href + '/') ? ' aria-current="location"' : ''}>${label}</a>`).join('')}
      </nav>
      <div class="header-actions">
        <a class="header-cta header-call" href="tel:${business.phones[0].number}" aria-label="Call ${business.phones[0].label}">Call</a>
        <a class="header-cta" href="${business.catalog}" ${external}>WhatsApp ${arrow}</a>
      </div>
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

function page({ path, title, description, image = featuredSlides[0].url, body }) {
  const metaImage = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}${image}`
    : image;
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

function home() {
  return `<section class="hero dark">
    <div class="shell hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><span class="dot"></span> Creative studio in Driekop</p>
        <h1>Made to<br><em>be seen.</em></h1>
        <p class="hero-summary">Photography and film for your events, custom prints for your ideas, and everyday internet café services.</p>
        <div class="actions">${whatsapp('Order on WhatsApp')}${button('Explore our work', '/portfolio', 'ghost', false, right)}</div>
      </div>
      ${heroCarousel()}
    </div>
  </section>
  <section class="section shell">
    <div class="section-heading"><div><p class="eyebrow">Services</p><h2>Media, print &amp; more.</h2></div>${button('See services &amp; prices', '/services', 'outline', false, right)}</div>
    <div class="service-grid">
      ${services.map(service => {
        const album = albumById(service.album);
        return `<article class="service-card">
          <a class="service-picture" href="/services#${service.id}" tabindex="-1" aria-hidden="true">${photoTag(album.coverPhoto)}</a>
          <div class="service-card-copy"><h3><a href="/services#${service.id}">${service.name} ${arrow}</a></h3><p>${service.summary}</p></div>
        </article>`;
      }).join('')}
    </div>
  </section>
  <section class="work-band">
    <div class="shell section">
      <div class="section-heading"><div><p class="eyebrow">Portfolio</p><h2>From our studio.</h2></div>${button('View the portfolio', '/portfolio', 'outline', false, right)}</div>
      <div class="selected-grid">${featuredAlbums()}</div>
      <a class="film-link" href="/portfolio#anniversary-summary"><span class="play-disc">${play}</span><span><strong>Anniversary Summary</strong><small>Watch our event film</small></span>${right}</a>
    </div>
  </section>
  ${aboutPreview()}
  ${contactBand()}
  ${reviews()}`;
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
          ${photoTag(albumById(group.album).coverPhoto)}
        </div>
        <div class="price-list">${group.items.map(item => `<article class="price-row">
          <div class="price-description"><h3>${item.name}</h3><p>${item.detail}</p></div>
          <p class="price">${item.unit === 'from' ? '<small>From</small>' : ''}<strong>${item.price}</strong>${item.unit !== 'from' ? `<small>${item.unit}</small>` : ''}</p>
          <a class="order" aria-label="Order ${item.name} on WhatsApp" href="${business.catalog}" ${external}>Order ${arrow}</a>
        </article>`).join('')}</div>
      </section>`).join('')}
    </div>${contactBand()}`;
}

const pages = [
  { file: 'index.html', path: '/', title: 'Vow Multimedia | Photography, Printing & Internet Café in Driekop',
    description: 'Vow Multimedia in Driekop offers event photography and videography, custom T-shirt and poster printing, and internet café services. Order on WhatsApp.', body: home() },
  { file: 'services.html', path: '/services', title: 'Services & Prices | Vow Multimedia',
    description: 'See indicative prices for Vow Multimedia photography, videography, custom T-shirt printing, posters and internet café services in Driekop.', body: servicesPage() },
  { file: 'portfolio.html', path: '/portfolio', title: 'Portfolio | Vow Multimedia',
    description: 'Explore Vow Multimedia albums for weddings, graduations, portraits, printing and more.',
    body: intro('Portfolio', 'Work by <em>Vow.</em>', 'Browse our wedding photography, filming, portraits and print work by album.') + portfolioIndex() + contactBand() },
  { file: 'about.html', path: '/about', title: 'About Promise Mukwala | Vow Multimedia',
    description: 'Read how Promise Mukwala started Vow Multimedia in high school in 2008 and went on to open a photo studio in 2023.',
    image: albumById('studio-history').coverPhoto.url, body: aboutPage() + contactBand() + reviews() },
  ...albums.filter(album => album.id !== 'studio-history').map(album => ({
    file: `portfolio/${album.id}.html`, path: album.href, title: `${album.name} | Vow Multimedia Portfolio`,
    description: `Browse ${album.photos.length} photos in the ${album.name} album by Vow Multimedia.`,
    image: album.coverPhoto.url, body: albumIntro(album) + albumGrid(album) + contactBand(),
  })),
  { file: '404.html', path: '', title: 'Page not found | Vow Multimedia',
    description: 'Find media production, printing and internet café services at Vow Multimedia.', body: intro('Page not found', 'Let’s head <em>home.</em>', 'Find our services, prices and portfolio from the home page.', `<div class="actions">${button('Back to home', '/', 'primary', false, right)}</div>`) },
];

await mkdir('dist/portfolio', { recursive: true });
await cp('public', 'dist', { recursive: true });
await Promise.all(pages.map(entry => writeFile(`dist/${entry.file}`, page(entry))));
