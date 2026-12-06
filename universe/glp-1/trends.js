(() => {
  const chart = document.querySelector('[data-diary-chart]');
  if (!chart) return;
  const choices = Array.from(chart.querySelectorAll('input[name="diary-week"]'));
  const panels = Array.from(chart.querySelectorAll('.c-week-panel'));
  const update = () => {
    const current = choices.find((choice) => choice.checked);
    if (!current) return;
    for (const panel of panels) panel.hidden = panel.id !== current.getAttribute('aria-controls');
  };
  chart.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
})();
