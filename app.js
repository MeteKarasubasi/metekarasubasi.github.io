import { projects } from './projects.js';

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
const categories = ['Tümü', ...new Set(projects.map(project => project.category))];

let category = 'Tümü';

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
  const buttons = screens.map(([, label], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => select(index));
    return button;
  });

  function select(index) {
    current = (index + screens.length) % screens.length;
    const [filename, label] = screens[current];
    buttons.forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === current));
    });
    const source = imagePath(project, filename);
    detailImage.src = source;
    detailImage.alt = `${project.name} · ${label}`;
    detailOriginal.href = source;
    detailCaption.textContent = label;
    detailPosition.value = `${current + 1} / ${screens.length}`;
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

  showGallery(project);
  dialog.scrollTop = 0;
  dialog.showModal();
  setProjectAddress(project.id);
}

function renderProjects() {
  const query = normalize(search.value);
  const matching = projects.filter((project) => {
    const matchesCategory = category === 'Tümü' || project.category === category;
    const searchable = [project.name, project.category, project.intro, ...project.stack].join(' ');
    return matchesCategory && normalize(searchable).includes(query);
  });

  results.textContent = `${matching.length} proje bulundu.`;
  if (!matching.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'Bu aramayla eşleşen proje bulunamadı.';
    grid.replaceChildren(empty);
    return;
  }

  grid.replaceChildren(...matching.map((project) => {
    const card = template.content.cloneNode(true);
    const media = card.querySelector('.card-media');
    const button = card.querySelector('button');
    const image = media.querySelector('img');
    const [filename] = project.screens[0];
    media.dataset.category = project.category;
    image.src = imagePath(project, filename);
    card.querySelector('.card-category').textContent = project.category;
    card.querySelector('.card-name').textContent = project.name;
    card.querySelector('.card-description').textContent = project.intro;
    card.querySelector('.tags').replaceChildren(...tags(project.stack));
    button.setAttribute('aria-label', `${project.name} proje detayını aç`);
    button.addEventListener('click', () => showProject(project));
    return card;
  }));
}

for (const option of categories) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = option;
  button.setAttribute('aria-pressed', String(option === category));
  button.addEventListener('click', () => {
    category = option;
    for (const control of filters.children) {
      control.setAttribute('aria-pressed', String(control === button));
    }
    renderProjects();
  });
  filters.append(button);
}

search.addEventListener('input', renderProjects);
document.querySelector('.feature').addEventListener('click', () => {
  showProject(projects.find(project => project.id === 'orbita'));
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    dialog.close();
  }
});
dialog.addEventListener('close', () => setProjectAddress(null));

renderProjects();

const requestedProject = new URLSearchParams(window.location.search).get('proje');
const linkedProject = projects.find(project => project.id === requestedProject);
if (linkedProject) {
  showProject(linkedProject);
}
