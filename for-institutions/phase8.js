(() => {
  const nav = document.querySelector('.p8-tabs');
  if (!nav) return;
  const tabs = [...nav.querySelectorAll('a')];
  const panels = tabs.map(t => document.getElementById(t.hash.slice(1)));
  if (panels.some(p => !p)) return;
  nav.setAttribute('role','tablist');
  tabs.forEach((t,i) => {
    t.id = 'p8-tab-' + i;
    t.setAttribute('role','tab');
    t.setAttribute('aria-controls',panels[i].id);
    panels[i].setAttribute('role','tabpanel');
    panels[i].setAttribute('aria-labelledby',t.id);
    panels[i].tabIndex = 0;
  });
  const select = (index, update = false) => {
    tabs.forEach((t,i) => {
      t.tabIndex = i === index ? 0 : -1;
      t.setAttribute('aria-selected', String(i === index));
      panels[i].hidden = i !== index;
    });
    if (update && location.hash !== tabs[index].hash) {
      try { history.replaceState(null, '', tabs[index].hash); } catch {}
    }
  };
  const sync = () => {
    const i = tabs.findIndex(t => t.hash === location.hash);
    if (i >= 0) select(i);
  };
  tabs.forEach((t,i) => {
    t.addEventListener('click', e => {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      select(i,true);
    });
    t.addEventListener('keydown', e => {
      const indices = {ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1,' ':i,Enter:i};
      if (!(e.key in indices)) return;
      e.preventDefault();
      select(indices[e.key],true);
      tabs[indices[e.key]].focus();
    });
  });
  document.querySelectorAll('.p8-map-branches a').forEach(link => {
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
      const index = tabs.findIndex(tab => tab.hash === link.hash);
      if (index >= 0) select(index);
    });
  });
  select(0);
  sync();
  window.addEventListener('hashchange',sync);
})();
