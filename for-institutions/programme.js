(() => {
  const section = document.getElementById('programme');
  if (!section) return;
  const list = section.querySelector('.programme-choices');
  const choices = [...list.querySelectorAll('a')];
  const pairs = choices.map(link => ({link, report: document.getElementById(link.hash.slice(1))}));
  if (pairs.some(({report}) => !report)) return;
  const announcement = section.querySelector('[role="status"]');
  function select(pair, notify) {
    for (const {link, report} of pairs) {
      const active = report === pair.report;
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      report.hidden = !active;
    }
    if (notify) announcement.textContent = pair.link.querySelector('strong').textContent + ' example shown.';
  }
  for (const pair of pairs) {
    pair.link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(pair, true);
      if (window.location.hash !== pair.link.hash) {
        window.history.pushState(null, '', pair.link.hash);
      }
      pair.report.focus({preventScroll: true});
      pair.report.scrollIntoView({block: 'start'});
    });
  }
  function fromHash() {
    const target = pairs.find(({link}) => link.hash === window.location.hash);
    if (target) select(target, false);
    else if (['#phase-4', '#programme', ''].includes(window.location.hash)) select(pairs[0], false);
  }
  select(pairs.find(({link}) => link.hash === window.location.hash) || pairs[0], false);
  window.addEventListener('hashchange', fromHash);
})();
