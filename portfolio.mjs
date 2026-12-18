import { albumById, albums, featuredSlides, photoTag } from './albums.mjs';
import { anniversaryFilm as film } from './content.mjs';

const openIcon = '<span aria-hidden="true">↗</span>';
const playIcon = '<span aria-hidden="true" class="play-icon"></span>';
const portfolioAlbums = albums.filter(album => album.id !== 'studio-history');

export function heroCarousel() {
  return `<div class="hero-carousel" role="region" aria-roledescription="carousel" aria-label="Featured work">
    <div class="carousel-window" tabindex="0" aria-label="Swipe or use the arrow keys to browse photos">
      ${featuredSlides.map((slide, index) => `<figure class="carousel-slide" aria-label="Photo ${index + 1} of ${featuredSlides.length}"${slide.position ? ` style="--slide-position: ${slide.position}"` : ''}>
        <a href="${slide.href}" aria-label="${slide.name}, view album">${photoTag(slide, { full: true, eager: index === 0 })}</a>
        <figcaption>${slide.name}</figcaption>
      </figure>`).join('')}
    </div>
    <div class="carousel-controls" hidden>
      <span class="carousel-position" aria-live="polite" aria-atomic="true">1 / ${featuredSlides.length}</span>
      <button class="carousel-previous" type="button" aria-label="Previous photo">←</button>
      <button class="carousel-next" type="button" aria-label="Next photo">→</button>
    </div>
  </div>`;
}

export function featuredAlbums() {
  return ['weddings', 'wedding-films', 't-shirts'].map(albumById).map(album => `<a class="selected-card" href="${album.href}">
    ${photoTag(album.coverPhoto)}
    <div><span>${album.group}</span><strong>${album.name} ${openIcon}</strong></div>
  </a>`).join('');
}

export function portfolioIndex() {
  const categories = ['All work', ...new Set(portfolioAlbums.map(album => album.group))];
  return `<section class="shell section portfolio" aria-label="Portfolio albums">
    <div class="gallery-filters" role="group" aria-label="Filter portfolio" hidden>
      ${categories.map((category, index) => `<button type="button" data-filter="${index === 0 ? 'all' : category}" aria-pressed="${index === 0}">${category}</button>`).join('')}
    </div>
    <p id="gallery-status" class="sr-only" role="status"></p>
    <div class="gallery-grid filterable">
      ${portfolioAlbums.map(album => `<article class="project" id="${album.id}" data-category="${album.group}">
        <a href="${album.href}" class="album-link">
          <div class="project-preview">${photoTag(album.coverPhoto)}<span class="project-action" aria-hidden="true">↗</span></div>
          <div class="project-copy"><span>${album.group}</span><h2>${album.name}</h2><p>${album.photos.length} photos</p></div>
        </a>
      </article>`).join('')}
      <article class="project" id="${film.id}" data-category="${film.category}" data-video="${film.video}">
        <a class="project-preview" data-preview href="${film.source}" target="_blank" rel="noopener" aria-label="Play ${film.name}">
          <img src="/media/${film.image}.webp" alt="${film.alt}" width="${film.width}" height="${film.height}" loading="lazy">
          <span class="project-action" aria-hidden="true">${playIcon}</span>
        </a>
        <div class="project-copy"><span>${film.category}</span><h2>${film.name}</h2><a class="project-source" href="${film.source}" target="_blank" rel="noopener">YouTube ${openIcon}</a></div>
      </article>
    </div>
    ${viewer()}
  </section>`;
}

export function albumGrid(album) {
  return `<section class="shell album-section" aria-label="${album.name} photo gallery">
    <div class="album-grid">${album.photos.map((photo, index) => `<a class="album-photo" href="${photo.url}" data-preview data-title="${album.name} · ${index + 1} of ${album.photos.length}" aria-label="View ${photo.alt}">
      ${photoTag(photo)}<span class="album-zoom" aria-hidden="true">+</span>
    </a>`).join('')}</div>
    ${viewer()}
  </section>`;
}

export function albumIntro(album) {
  return `<section class="album-hero dark"><div class="shell">
    <a class="album-back" href="/portfolio">← All albums</a>
    <h1>${album.name}</h1>
    <p>${album.group} <span aria-hidden="true">·</span> ${album.photos.length} photos</p>
  </div></section>`;
}

function viewer() {
  return `<dialog class="viewer" aria-labelledby="viewer-title">
    <div class="viewer-bar"><h2 id="viewer-title"></h2><button type="button" class="viewer-close" aria-label="Close preview" autofocus>×</button></div>
    <div class="viewer-content"></div>
    <div class="viewer-footer"><button type="button" class="viewer-previous" aria-label="Previous photo">←</button><a class="viewer-source" target="_blank" rel="noopener"></a><button type="button" class="viewer-next" aria-label="Next photo">→</button></div>
  </dialog>`;
}
