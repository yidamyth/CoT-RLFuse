const links = [...document.querySelectorAll('#links a')];
const sections = links.map(link => document.querySelector(link.hash));
const header = document.querySelector('header');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function pulse(element) {
  if (reducedMotion.matches) return;
  element.animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }],
    { duration: 240, easing: 'ease-out' }
  );
}
links.forEach(link => link.addEventListener('click', () => pulse(link)));

let current = -1;
function markSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const offset = header.offsetHeight;
  let index = sections.findLastIndex(section => section.getBoundingClientRect().top < offset + 40);
  if (atEnd) {
    const target = sections.findIndex(section => '#' + section.id === location.hash);
    index = target >= 0 && sections[target].getBoundingClientRect().top >= offset
      ? target : sections.length - 1;
  }
  if (index === current) return;
  links[current]?.removeAttribute('aria-current');
  links[index]?.setAttribute('aria-current', 'location');
  current = index;
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('hashchange', markSection);
window.addEventListener('resize', markSection);
markSection();

const copyButton = document.querySelector('#copy-bibtex');
const citation = document.querySelector('#citation code');
if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      pulse(copyButton);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  });
}

// 原图均为两行五列，按原图像素定位各列和两行，分别显示场景与下方局部放大区域。
const panels = {
  'fig6-msrs': { x: [139, 662, 1184, 1707, 2229], y: [29, 613], detail: 372, height: 119 },
  'fig6-m3fd': { x: [137, 660, 1182, 1705, 2227], y: [36, 650], detail: 372, height: 162 },
  'fig7-fmb':  { x: [134, 657, 1179, 1702, 2224], y: [37, 651], detail: 373, height: 160 },
  'fig7-tno':  { x: [139, 662, 1184, 1707, 2229], y: [37, 649], detail: 362, height: 162, scene: 356 },
  fig8: { x: [144, 668, 1192, 1715, 2240], y: [31, 645], shift: -3, detail: 373, height: 165 },
  fig9: { x: [146, 670, 1194, 1718, 2242], y: [37, 633], shift: -3, detail: 372, height: 158 }
};
const methods = ['MetaLFusion', 'DATFuse', 'TIMFusion', 'LUT-Fuse', 'SMLNet', 'FreeFusion', 'DPOFusion', 'DRFusion'];

function showPanel(tile, source, slot, detail) {
  const layout = panels[source.closest('figure').id];
  const row = Math.floor(slot / 5);
  const x = layout.x[slot % 5] + row * (layout.shift || 0);
  const y = layout.y[row] + (detail ? layout.detail : 0);
  const width = 492;
  const height = detail ? layout.height : (layout.scene || 368);
  const fullWidth = Number(source.getAttribute('width'));
  const fullHeight = Number(source.getAttribute('height'));
  tile.style.backgroundImage = 'url("' + source.src + '")';
  tile.style.backgroundSize = (100 * fullWidth / width) + '% ' + (100 * fullHeight / height) + '%';
  tile.style.backgroundPosition = (100 * x / (fullWidth - width)) + '% ' + (100 * y / (fullHeight - height)) + '%';
  tile.style.aspectRatio = width + ' / ' + height;
}

function setupGallery(gallery) {
  const figures = [...gallery.querySelectorAll('figure')];
  const fusion = gallery.id === 'fusion-comparison';
  const order = fusion ? ['IR / VIS', ...methods, 'CoT-RLFuse'] : [...methods, 'CoT-RLFuse', 'Ground truth'];
  gallery.querySelector('h3').after(document.querySelector('#comparison').content.cloneNode(true));
  const sceneButtons = gallery.querySelector('.scenes');
  const all = gallery.querySelector('.all-methods');
  const compare = gallery.querySelector('.comparison');
  const select = gallery.querySelector('select');
  const range = gallery.querySelector('input');
  const split = gallery.querySelector('.split');
  let active = figures[0];

  for (const name of order) {
    if (name !== 'CoT-RLFuse') select.add(new Option(name, name));
  }
  select.value = fusion ? 'IR / VIS' : 'FreeFusion';
  function render() {
    const full = all.getAttribute('aria-pressed') === 'true';
    all.querySelector('span').textContent = full ? 'Compare' : 'All methods';
    compare.hidden = full;
    figures.forEach((figure, i) => {
      figure.hidden = figure !== active;
      figure.querySelector('.image').hidden = !full;
      sceneButtons.children[i].setAttribute('aria-pressed', figure === active);
    });
    if (full) return;
    const source = active.querySelector('img');
    gallery.querySelector('.method-name').textContent = select.value;
    compare.querySelectorAll('.crop').forEach(tile => {
      const name = tile.classList.contains('ours') ? 'CoT-RLFuse' : select.value;
      showPanel(tile, source, order.indexOf(name), tile.closest('.details'));
    });
    range.setAttribute('aria-label', 'Compare ' + select.value + ' on the left with CoT-RLFuse on the right');
    if (!reducedMotion.matches) compare.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 220 });
  }
  figures.forEach(figure => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = figure.dataset.label;
    button.addEventListener('click', () => {
      active = figure;
      render();
    });
    sceneButtons.append(button);
  });
  select.addEventListener('change', render);
  range.addEventListener('input', () => split.style.setProperty('--position', range.value + '%'));
  all.addEventListener('click', () => {
    all.setAttribute('aria-pressed', all.getAttribute('aria-pressed') !== 'true');
    render();
  });
  render();
}
document.querySelectorAll('.gallery').forEach(setupGallery);

// 按原始尺寸显示时，让用户点击的位置位于视窗中央。
const dialog = document.querySelector('dialog');
const viewport = dialog.querySelector('.viewport');
const image = viewport.querySelector('img');
const zoom = document.querySelector('#zoom');

function toggleSize(x, y) {
  const full = viewport.classList.toggle('full');
  zoom.setAttribute('aria-pressed', full);
  if (full) {
    viewport.scrollLeft = x * image.clientWidth - viewport.clientWidth / 2;
    viewport.scrollTop = y * image.clientHeight - viewport.clientHeight / 2;
  }
}
document.querySelectorAll('.image').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    dialog.querySelector('a').href = link.href;
    document.querySelector('#figure-title').textContent = link.closest('figure').querySelector('strong').textContent.replace(/\.$/, '');
    viewport.classList.remove('full');
    zoom.setAttribute('aria-pressed', 'false');
    dialog.showModal();
  });
});
image.addEventListener('click', event => {
  toggleSize(event.offsetX / image.clientWidth, event.offsetY / image.clientHeight);
});
zoom.addEventListener('click', () => toggleSize(.5, .5));
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
