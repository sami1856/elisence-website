(() => {
  const get = id => document.getElementById(id);
  const show = (id, text) => { get(id).textContent = text; };
  const format = n => n.toLocaleString('en-GB') + ' kcal';
  const goal = 2000, breakfast = 720, dinner = 830;
  let lunch = null, dinnerAdded = false;
  function render() {
    const choice = Number(get('sauce').value);
    const sauce = choice === 15 ? 20 : 40;
    const draftLunch = 460 + sauce;
    const logged = breakfast + (lunch ?? 0) + (dinnerAdded ? dinner : 0);
    const delta = goal - logged;
    const pct = logged / goal * 100;
    show('sauce-kcal', String(sauce));
    show('lunch-preview', String(draftLunch));
    show('food-logged', format(logged));
    show('food-balance-label', delta < 0 ? 'Above goal' : 'Remaining');
    show('food-balance', format(Math.abs(delta)));
    show('food-lunch', lunch === null ? 'Not added' : format(lunch));
    show('food-dinner', dinnerAdded ? format(dinner) : 'Not added');
    show('save-lunch', lunch === null ? 'Add sample lunch' : 'Update sample lunch');
    show('lunch-note', lunch === null ? 'Review the portion before adding it.' : 'Lunch is in the sample log. To use a different portion, update sample lunch.');
    get('save-lunch').disabled = draftLunch === lunch;
    get('save-dinner').disabled = lunch === null || dinnerAdded;
    get('food-fill').style.width = Math.min(100, pct / 1.2) + '%';
    const meter = get('food-meter');
    meter.dataset.over = String(delta < 0);
    meter.setAttribute('aria-valuenow', String(pct));
    meter.setAttribute('aria-valuetext', `${format(logged)} logged against ${format(goal)}`);
    show('food-status', `${format(logged)} logged. ${format(Math.abs(delta))} ${delta < 0 ? 'above the example goal' : 'remaining'}.`);
    return draftLunch;
  }
  get('sauce').addEventListener('change', render);
  get('save-lunch').addEventListener('click', () => { lunch = render(); render(); });
  get('save-dinner').addEventListener('click', () => { if (lunch !== null) { dinnerAdded = true; render(); } });
  get('reset-food').addEventListener('click', () => { lunch = null; dinnerAdded = false; get('sauce').value = '30'; render(); });
  render();
})();
