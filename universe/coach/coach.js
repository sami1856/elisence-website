(() => {
  const week = document.querySelector('[data-co-week]');
  if (!week) return;
  const days = [...week.querySelectorAll('input[name="co-day"]')];
  const notes = [...week.querySelectorAll('.co-day-panel')];
  function showDay() {
    const current = days.find(day => day.checked);
    if (current) notes.forEach(note => { note.hidden = note.id !== current.getAttribute('aria-controls'); });
  }
  week.addEventListener('change', showDay);
  window.addEventListener('pageshow', showDay);
  showDay();
})();
