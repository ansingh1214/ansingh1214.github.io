(() => {
  const dialog = document.getElementById('zoom');
  if (!dialog || !dialog.showModal) return;
  const stage = dialog.querySelector('.stage');
  let opener = null;

  function open(fig) {
    const src = fig.dataset.zoom;
    let big;
    if (src.startsWith('#')) {
      big = document.querySelector(src).content.cloneNode(true);
    } else {
      big = new Image();
      big.src = src;
      big.alt = fig.querySelector('img').alt;
    }
    stage.style.setProperty('--ar', fig.dataset.zoomAr);
    stage.replaceChildren(big);
    opener = fig;
    dialog.showModal();
  }

  for (const fig of document.querySelectorAll('button.fig[data-zoom]')) fig.addEventListener('click', () => open(fig));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    if (opener) opener.focus({ preventScroll: true });
    opener = null;
  });
})();
