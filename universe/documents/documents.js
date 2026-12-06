(() => {
  const save = document.querySelector('#file-sample');
  const reset = document.querySelector('#reset-sample');
  const status = document.querySelector('#file-result');
  save.hidden = false;
  save.addEventListener('click', () => {
    reset.hidden = false;
    status.textContent = 'Filed under GP Letters in this example. Nothing was uploaded, saved or shared.';
    save.textContent = 'Confirmed in this demo';
    save.disabled = true;
    reset.focus();
  });
  reset.addEventListener('click', () => {
    save.disabled = false;
    save.textContent = 'Confirm in this demo';
    status.textContent = 'Waiting for confirmation. No real file will be saved or sent.';
    reset.hidden = true;
    save.focus();
  });
})();
