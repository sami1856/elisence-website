(() => {
  const system = document.querySelector('.orb-system--glass');
  if (!system) return;
  const satellite = system.querySelector('[data-orbit-satellite]');
  const depth = system.querySelector('[data-orbit-depth]');
  const icons = [...system.querySelectorAll('[data-orbit-icon]')];
  const pulse = system.querySelector('[data-orbit-pulse]');
  const button = system.querySelector('.hero-glass-toggle');
  const glyph = button.querySelector('[data-pause-glyph]');
  if (icons.length !== 5) return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const period = 10000, tilt = -.151, tau = 2 * Math.PI;
  let elapsed = 0, previous = null, raf = 0, active = -1, rear = null, paused = false, onScreen = true;
  function paint() {
    const phase = elapsed / period + .30;
    const index = Math.floor(phase) % icons.length;
    const t = (phase % 1) * tau - Math.PI / 2;
    const c = Math.cos(t), s = Math.sin(t);
    const x = 769 + 710 * c * Math.cos(tilt) - 212 * s * Math.sin(tilt);
    const y = 529 + 710 * c * Math.sin(tilt) + 212 * s * Math.cos(tilt);
    satellite.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + (.88 + .07 * (s + 1)) + ')');
    if (rear !== (s < 0)) {
      rear = s < 0;
      if (rear) depth.setAttribute('mask','url(#home-glass-occlusion)');
      else depth.removeAttribute('mask');
    }
    // The satellite is fully behind the globe from phase .945 through .055.
    if (pulse) {
      const p = (phase + .055) % 1;
      const inWindow = p < .11 && !preference.matches;
      const u = p / .11;
      const opacity = inWindow ? .86 * Math.min(1, u / .11, (1 - u) / .32) : 0;
      pulse.setAttribute('opacity', String(opacity));
      if (inWindow) pulse.setAttribute('stroke-dashoffset', String(1 - Math.min(1, u / .72)));
    }
    if (index !== active) {
      icons.forEach((icon, i) => i === index ? icon.removeAttribute('display') : icon.setAttribute('display','none'));
      active = index;
    }
  }
  function tick(now) {
    if (previous !== null) elapsed += Math.min(64, now - previous);
    previous = now;
    paint();
    raf = requestAnimationFrame(tick);
  }
  function sync() {
    const reduced = preference.matches;
    const moving = !paused && !reduced && onScreen && !document.hidden;
    button.hidden = reduced;
    button.setAttribute('aria-label', paused ? 'Play globe animation' : 'Pause globe animation');
    glyph.setAttribute('d', paused ? 'M6 4l5 4-5 4z' : 'M5.5 4v8m5-8v8');
    system.classList.toggle('is-moving', moving);
    if (moving && !raf) raf = requestAnimationFrame(tick);
    if (!moving && raf) { cancelAnimationFrame(raf); raf = 0; previous = null; }
    if (reduced) { elapsed = 1500; paint(); }
  }
  button.addEventListener('click', () => { paused = !paused; sync(); });
  document.addEventListener('visibilitychange', sync);
  if (preference.addEventListener) preference.addEventListener('change', sync);
  else if (preference.addListener) preference.addListener(sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); }).observe(system);
  }
  paint();
  sync();
})();