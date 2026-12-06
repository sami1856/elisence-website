(() => {
  const links = [...document.querySelectorAll('[data-planet]')];
  const update = (focus = false) => {
    const key = location.hash.slice(1);
    for (const link of links) {
      const current = key === link.dataset.planet;
      if (current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      if (current && focus) document.getElementById(key)?.focus({preventScroll:true});
    }
  };
  addEventListener('hashchange', () => update(true));
  update();
})();
