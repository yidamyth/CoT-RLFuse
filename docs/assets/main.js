const copyButton = document.querySelector('#copy');
const citation = document.querySelector('#citation code');
if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copyButton.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyButton.textContent = 'Text selected';
    }
    setTimeout(() => { copyButton.textContent = 'Copy BibTeX'; }, 2200);
  });
}
