import { projects } from './projects.js?v=2';

const filters = document.querySelector('#filters');
const grid = document.querySelector('#project-grid');
const template = document.querySelector('#project-template');
const search = document.querySelector('#project-search');
const results = document.querySelector('#results');
const dialog = document.querySelector('#project-dialog');
const detailImage = document.querySelector('#detail-image');
const detailCaption = document.querySelector('#detail-caption');
const detailOriginal = document.querySelector('#detail-original');
const detailGallery = document.querySelector('#detail-gallery');
const detailPrevious = document.querySelector('#detail-previous');
const detailNext = document.querySelector('#detail-next');
const detailPosition = document.querySelector('#detail-position');
const detailSource = document.querySelector('#detail-source');
const categories = new Set(projects.map(p => p.category));
const live = document.querySelector('#live');
const total = document.querySelector('#total');
const empty = document.querySelector('#empty');
const featured = ['langame-laravel', 'blog', 'orbita', 'okey', 'sentiment', 'kayra', 'artofly', 'wordlab', 'revenant'];
const rank = id => featured.includes(id) ? featured.indexOf(id) : featured.length;
const collection = [...projects].sort((a,b) => rank(a.id) - rank(b.id));

const normalize = (value) => value.toLocaleLowerCase('tr-TR').normalize('NFD')
  .replace(/\p{Diacritic}/gu, '').replaceAll('ı', 'i').trim();
const imagePath = (project, filename) => `./media/${project.id}/${filename}.webp`;

function tags(items) {
  return items.map((item) => {
    const tag = document.createElement('span');
    tag.textContent = item;
    return tag;
  });
}

function setProjectAddress(projectId) {
  const address = new URL(window.location.href);
  if (projectId) {
    address.searchParams.set('proje', projectId);
  } else {
    address.searchParams.delete('proje');
  }
  window.history.replaceState(null, '', address);
}

function showGallery(project) {
  const screens = project.screens;
  let current = 0;
  const buttons = screens.map(([file, label], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    const preview = document.createElement('img');
    preview.alt = '';
    preview.loading = 'lazy';
    preview.src = imagePath(project, file);
    button.append(preview);
    button.setAttribute('aria-label', label);
    button.title = label;
    button.addEventListener('click', () => select(index));
    return button;
  });

  function select(index) {
    current = (index + screens.length) % screens.length;
    const [filename, label] = screens[current];
    buttons.forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === current));
    });
    const active = buttons[current];
    detailGallery.scrollLeft = active.offsetLeft - (detailGallery.clientWidth - active.offsetWidth) / 2;
    const source = imagePath(project, filename);
    detailImage.src = source;
    detailImage.alt = `${project.name} · ${label}`;
    detailOriginal.href = source;
    detailCaption.textContent = label;
    detailPosition.textContent = `${current + 1} / ${screens.length}`;
  }

  detailGallery.replaceChildren(...buttons);
  detailPrevious.onclick = () => select(current - 1);
  detailNext.onclick = () => select(current + 1);
  dialog.onkeydown = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      select(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  };
  select(0);
}

function showProject(project) {
  document.querySelector('#detail-title').textContent = project.name;
  document.querySelector('#detail-category').textContent = project.category;
  document.querySelector('#detail-copy').textContent = project.detail;
  document.querySelector('#detail-tags').replaceChildren(...tags(project.stack));
  detailSource.hidden = !project.repository;
  if (project.repository) {
    detailSource.href = `https://github.com/${project.repository}`;
  } else {
    detailSource.removeAttribute('href');
  }

  live.hidden = !project.live;
  if (project.live) live.href = project.live;
  else live.removeAttribute('href');
  dialog.showModal();
  dialog.scrollTop = 0;
  showGallery(project);
  setProjectAddress(project.id);
}

function renderProjects() {
  const query = normalize(search.value);
  const matching = collection.filter((project) => {
    const matchesCategory = !filters.value || project.category === filters.value;
    const searchable = [project.name, project.category, project.intro, project.id, ...project.stack].join(' ');
    return matchesCategory && normalize(searchable).includes(query);
  });

  results.textContent = `${matching.length} proje bulundu.`;
  total.textContent = matching.length;
  empty.hidden = matching.length > 0;

  grid.replaceChildren(...matching.map((project) => {
    const card = template.content.cloneNode(true);
    const media = card.querySelector('.card-media');
    const button = card.querySelector('button');
    const image = media.querySelector('img');
    const [filename] = project.screens[0];
    media.dataset.id = project.id;
    image.src = imagePath(project, filename);
    card.querySelector('.count span').textContent = project.screens.length;
    card.querySelector('.card-name').textContent = project.name;
    card.querySelector('.card-description').textContent = project.intro;
    card.querySelector('.tags').replaceChildren(...tags(project.stack));
    button.setAttribute('aria-label', `${project.name} proje detayını aç`);
    button.addEventListener('click', () => showProject(project));
    return card;
  }));
}

for (const category of categories) filters.add(new Option(category, category));
filters.addEventListener('change', renderProjects);
search.addEventListener('input', renderProjects);
document.querySelector('#reset').addEventListener('click', () => {
  search.value = '';
  filters.value = '';
  renderProjects();
  search.focus();
});

let touchStart;
detailImage.addEventListener('touchstart', e => {
  touchStart = e.touches.length === 1 ? e.touches[0] : null;
}, {passive: true});
detailImage.addEventListener('touchend', e => {
  if (!touchStart) return;
  const dx = e.changedTouches[0].clientX - touchStart.clientX;
  const dy = e.changedTouches[0].clientY - touchStart.clientY;
  if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4)) {
    (dx < 0 ? detailNext : detailPrevious).click();
  }
  touchStart = null;
});
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => setProjectAddress(null));

const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const copy = document.querySelector('#copy');
let messageTimer;
copy.addEventListener('click', async () => {
  const address = document.querySelector('#email');
  const status = copy.nextElementSibling;
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    status.textContent = 'Adres kopyalandı';
  } catch {
    window.getSelection().selectAllChildren(address);
    status.textContent = 'Kopyalamak için adresi seçin';
  }
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => {status.textContent = '';}, 3000);
});

renderProjects();

const requestedProject = new URLSearchParams(window.location.search).get('proje');
const linkedProject = projects.find(project => project.id === requestedProject);
if (linkedProject) {
  showProject(linkedProject);
}
