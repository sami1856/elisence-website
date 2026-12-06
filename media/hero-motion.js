(() => {
  const runners = [...document.querySelectorAll('[data-hero-motion]')];
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = false;
  function sync() {
    const shouldMove = !preference.matches && runners.length > 0 &&
      runners.every(el => typeof el.beginElement === 'function');
    if (shouldMove === active) return;
    if (shouldMove) runners.forEach(el => el.beginElement());
    else runners.forEach(el => el.endElement());
    active = shouldMove;
    document.documentElement.classList.toggle('hero-motion-enabled', active);
  }
  sync();
  if (typeof preference.addEventListener === 'function') preference.addEventListener('change', sync);
  else if (typeof preference.addListener === 'function') preference.addListener(sync);
})();
