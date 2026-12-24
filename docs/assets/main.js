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
document.querySelectorAll('#links a, .actions a, .note a, .orcid').forEach(link => {
  link.addEventListener('click', () => pulse(link));
});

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

// 每个标签只切换整张原图及其图注。无脚本时原图依次展示。
function setupFigureTabs(group) {
  const figures = [...group.querySelectorAll('figure')];
  const tabs = document.createElement('div');
  tabs.className = 'figure-tabs';
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', group.getAttribute('aria-label'));
  group.querySelector('h3').after(tabs);

  function activate(index) {
    figures.forEach((figure, i) => {
      const selected = i === index;
      figure.hidden = !selected;
      tabs.children[i].tabIndex = selected ? 0 : -1;
      tabs.children[i].setAttribute('aria-selected', selected);
    });
  }

  figures.forEach((figure, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'tab-' + figure.id;
    button.textContent = figure.dataset.label;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', figure.id);
    figure.setAttribute('role', 'tabpanel');
    figure.setAttribute('aria-labelledby', button.id);
    button.addEventListener('click', () => {
      activate(i);
      pulse(button);
    });
    button.addEventListener('keydown', event => {
      const count = figures.length;
      const target = {
        ArrowLeft: (i + count - 1) % count,
        ArrowRight: (i + 1) % count,
        Home: 0,
        End: count - 1
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      activate(target);
      tabs.children[target].focus();
    });
    tabs.append(button);
  });
  const linked = figures.findIndex(figure => '#' + figure.id === location.hash);
  activate(linked < 0 ? 0 : linked);
}
document.querySelectorAll('.results-figures').forEach(setupFigureTabs);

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
    document.querySelector('#figure-title').textContent = link.getAttribute('aria-label').replace(/^Enlarge /, '');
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
