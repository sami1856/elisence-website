(() => {
  function cardAt(hash) {
    return Array.from(document.querySelectorAll('.audience-card'))
      .find((card) => '#' + card.id === hash);
  }
  function revealTarget() {
    const card = cardAt(window.location.hash);
    if (card) card.open = true;
  }
  document.querySelectorAll('.jump a').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const card = cardAt(link.hash);
      if (card) {
        card.open = true;
        requestAnimationFrame(() => {
          const summary = card.querySelector('summary');
          summary.focus({preventScroll: true});
          card.scrollIntoView({block: 'start'});
        });
      }
    });
  });
  window.addEventListener('hashchange', revealTarget);
  revealTarget();
})();
