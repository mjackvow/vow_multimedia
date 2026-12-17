const gallery = document.querySelector('.gallery-grid');

if (gallery) {
  const filters = document.querySelector('.gallery-filters');
  const status = document.querySelector('#gallery-status');
  const projects = [...gallery.querySelectorAll('.project')];
  const viewer = document.querySelector('.viewer');
  const title = viewer.querySelector('#viewer-title');
  const content = viewer.querySelector('.viewer-content');
  const source = viewer.querySelector('.viewer-source');
  const previous = viewer.querySelector('.viewer-previous');
  const next = viewer.querySelector('.viewer-next');
  let current;
  let opener;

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
    status.textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown.`;
  });

  function showProject(project) {
    current = project;
    title.textContent = project.querySelector('h2').textContent;
    const originalLink = project.querySelector('.project-source');
    source.href = originalLink.href;
    source.textContent = `Open on ${originalLink.textContent.trim()}`;

    if (project.dataset.video) {
      const video = document.createElement('iframe');
      video.src = `https://www.youtube-nocookie.com/embed/${project.dataset.video}?autoplay=1`;
      video.title = title.textContent;
      video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      video.allowFullscreen = true;
      content.replaceChildren(video);
    } else {
      const photo = project.querySelector('img').cloneNode();
      photo.loading = 'eager';
      content.replaceChildren(photo);
    }
    const visible = projects.filter(item => !item.hidden);
    previous.disabled = next.disabled = visible.length < 2;
  }

  function shiftProject(direction) {
    const visible = projects.filter(item => !item.hidden);
    const index = visible.indexOf(current);
    if (index >= 0) showProject(visible[(index + direction + visible.length) % visible.length]);
  }

  gallery.addEventListener('click', event => {
    const preview = event.target.closest('.project-preview');
    if (!preview || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = preview;
    showProject(preview.closest('.project'));
    viewer.showModal();
  });

  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  previous.addEventListener('click', () => shiftProject(-1));
  next.addEventListener('click', () => shiftProject(1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') shiftProject(-1);
    if (event.key === 'ArrowRight') shiftProject(1);
  });
  viewer.addEventListener('close', () => {
    content.replaceChildren();
    opener?.focus();
  });
}
