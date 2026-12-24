const menu = document.querySelector('.menu-toggle');
const links = [...document.querySelectorAll('#links a')];
const sections = links.map(link => document.querySelector(link.hash));

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

let current = -1;
function markSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let index = sections.findLastIndex(section => section.getBoundingClientRect().top < 120);
  if (atEnd) {
    const conclusion = document.querySelector('#conclusion');
    index = location.hash === '#conclusion' && conclusion.getBoundingClientRect().top >= 70
      ? sections.indexOf(conclusion) : sections.length - 1;
  }
  if (index === current) return;
  links[current]?.removeAttribute('aria-current');
  links[index]?.setAttribute('aria-current', 'location');
  current = index;
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('hashchange', markSection);
markSection();

const copyButton = document.querySelector('#copy');
const citation = document.querySelector('#citation code');
const statusText = document.querySelector('#copy-status');
let feedbackTimer;
if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    clearTimeout(feedbackTimer);
    copyButton.classList.remove('success');
    statusText.textContent = '';
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copyButton.classList.add('success');
      statusText.textContent = 'Citation added to clipboard.';
      feedbackTimer = setTimeout(() => copyButton.classList.remove('success'), 1050);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusText.textContent = 'Citation selected. Use your keyboard to copy.';
    }
  });
}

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
