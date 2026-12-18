const carousel = document.querySelector('.hero-carousel');

if (carousel) {
  const track = carousel.querySelector('.carousel-window');
  const slides = [...track.querySelectorAll('.carousel-slide')];
  const controls = carousel.querySelector('.carousel-controls');
  const position = controls.querySelector('.carousel-position');
  let current = 0;
  let start;
  let dragged = false;

  function updatePosition() {
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index === current) return;
    current = index;
    position.textContent = `${current + 1} / ${slides.length}`;
    for (const [i, slide] of slides.entries()) slide.querySelector('a').tabIndex = i === current ? 0 : -1;
  }

  function move(direction) {
    const index = (current + direction + slides.length) % slides.length;
    track.scrollTo({ left: slides[index].offsetLeft, behavior: 'auto' });
  }

  controls.hidden = false;
  for (const slide of slides.slice(1)) slide.querySelector('a').tabIndex = -1;
  track.addEventListener('scroll', updatePosition, { passive: true });
  controls.querySelector('.carousel-previous').addEventListener('click', () => move(-1));
  controls.querySelector('.carousel-next').addEventListener('click', () => move(1));
  carousel.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });

  track.addEventListener('pointerdown', event => {
    dragged = false;
    if (event.pointerType === 'mouse' && event.button === 0) start = event.clientX;
  });
  track.addEventListener('pointerup', event => {
    if (start === undefined) return;
    const distance = event.clientX - start;
    start = undefined;
    if (Math.abs(distance) < 45) return;
    dragged = true;
    move(distance > 0 ? -1 : 1);
  });
  track.addEventListener('pointerleave', () => { start = undefined; });
  track.addEventListener('dragstart', event => event.preventDefault());
  track.addEventListener('click', event => {
    if (dragged) event.preventDefault();
    dragged = false;
  });
}

const filters = document.querySelector('.gallery-filters');

if (filters) {
  const status = document.querySelector('#gallery-status');
  const projects = [...document.querySelectorAll('.filterable .project')];
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const filter = event.target.closest('[data-filter]');
    if (!filter) return;

    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === filter));
    }
    for (const project of projects) {
      project.hidden = filter.dataset.filter !== 'all' && project.dataset.category !== filter.dataset.filter;
    }
    const count = projects.filter(project => !project.hidden).length;
    status.textContent = `${count} ${count === 1 ? 'result' : 'results'} shown.`;
  });
}

const viewer = document.querySelector('.viewer');

if (viewer && typeof viewer.showModal === 'function') {
  const previews = [...document.querySelectorAll('[data-preview]')];
  const title = viewer.querySelector('#viewer-title');
  const content = viewer.querySelector('.viewer-content');
  const source = viewer.querySelector('.viewer-source');
  const previous = viewer.querySelector('.viewer-previous');
  const next = viewer.querySelector('.viewer-next');
  let current;
  let opener;
  let touchStart;

  function showPreview(link) {
    current = link;
    const videoId = link.closest('[data-video]')?.dataset.video;
    title.textContent = link.dataset.title || link.closest('.project').querySelector('h2').textContent;
    source.href = link.href;

    if (videoId) {
      const video = document.createElement('iframe');
      video.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
      video.title = title.textContent;
      video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      video.allowFullscreen = true;
      content.replaceChildren(video);
      source.textContent = 'Open on YouTube ↗';
    } else {
      const photo = link.querySelector('img').cloneNode();
      photo.loading = 'eager';
      photo.src = link.href;
      content.replaceChildren(photo);
      source.textContent = 'Open full image ↗';
    }
    previous.disabled = next.disabled = previews.length < 2;
  }

  function shiftPreview(direction) {
    const index = previews.indexOf(current);
    if (index >= 0) showPreview(previews[(index + direction + previews.length) % previews.length]);
  }

  for (const preview of previews) {
    preview.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = preview;
      showPreview(preview);
      viewer.showModal();
    });
  }

  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  previous.addEventListener('click', () => shiftPreview(-1));
  next.addEventListener('click', () => shiftPreview(1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') shiftPreview(-1);
    if (event.key === 'ArrowRight') shiftPreview(1);
  });
  content.addEventListener('touchstart', event => {
    touchStart = event.touches[0].clientX;
  }, { passive: true });
  content.addEventListener('touchend', event => {
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 55) shiftPreview(distance > 0 ? -1 : 1);
  });
  viewer.addEventListener('close', () => {
    content.replaceChildren();
    opener?.focus();
  });
}
