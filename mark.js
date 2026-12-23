document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('.bio a[href^="#"]');
  if (!a) return;
  const title = document.querySelector(a.getAttribute('href') + ' h3');
  if (!title) return;
  title.style.animation = 'none';
  title.offsetWidth;
  title.style.animation = '';
});
