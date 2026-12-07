(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav turns solid once the intro scrolls away */
  const nav = document.querySelector('[data-nav]');
  const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Intro film: shown only when a source is present and it can actually play */
  const hero = document.querySelector('.hero');
  const film = document.querySelector('[data-hero-film]');
  if (film && film.querySelector('source')) {
    if (reduceMotion) film.removeAttribute('autoplay');
    film.addEventListener('canplay', () => {
      hero.classList.add('has-film');
      if (!reduceMotion) film.play().catch(() => {});
    }, { once: true });
    film.load();
  }

  /* Collections index: floating preview following the pointer */
  const list = document.querySelector('[data-index]');
  const box = document.querySelector('[data-preview-box]');
  if (list && box) {
    const img = box.querySelector('img');
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const w = () => box.offsetWidth, h = () => box.offsetHeight;
    const tick = () => {
      cx += (x - cx) * (reduceMotion ? 1 : 0.18);
      cy += (y - cy) * (reduceMotion ? 1 : 0.18);
      box.style.transform = `translate3d(${cx - w() / 2}px, ${cy - h() / 2}px, 0)`;
      if (Math.abs(x - cx) > 0.5 || Math.abs(y - cy) > 0.5) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    list.querySelectorAll('a[data-preview]').forEach((a) => {
      a.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse') return;
        img.src = a.dataset.preview;
        if (!box.classList.contains('is-on')) { cx = x = e.clientX + w() / 2 + 48; cy = y = e.clientY; }
        box.classList.add('is-on');
      });
    });
    list.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX + w() / 2 + 48; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    list.addEventListener('pointerleave', () => box.classList.remove('is-on'));
  }

  /* Image viewer */
  const viewer = document.querySelector('[data-viewer]');
  const vImg = document.querySelector('[data-viewer-img]');
  let opener = null;
  document.querySelectorAll('.piece-open').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.querySelector('img');
      vImg.src = btn.dataset.full;
      vImg.alt = src ? src.alt : '';
      opener = btn;
      viewer.showModal();
    });
  });
  const close = () => viewer.close();
  document.querySelector('[data-viewer-close]').addEventListener('click', close);
  viewer.addEventListener('click', (e) => { if (e.target === viewer) close(); });
  viewer.addEventListener('close', () => { if (opener) opener.focus(); });
})();
