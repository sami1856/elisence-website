(() => {
  const timeline = document.querySelector('[data-women-timeline]');
  if (!timeline) return;
  const days = [...timeline.querySelectorAll('input[name="wh-date"]')];
  const entries = [...timeline.querySelectorAll('.wh-entry')];
  function showDate() {
    const selected = days.find(day => day.checked);
    if (selected) entries.forEach(entry => { entry.hidden = entry.id !== selected.getAttribute('aria-controls'); });
  }
  timeline.addEventListener('change', showDate);
  window.addEventListener('pageshow', showDate);
  showDate();
})();
