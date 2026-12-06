const demo = [
  ['82.4 kg',2,'The first recorded weigh-in sits alongside two days with an activity note.'],
  ['82.0 kg',3,'Meals and water were recorded on several days. The weight entry is lower than the previous week.'],
  ['82.0 kg',4,'The recorded weight is unchanged, even though that week has more activity notes.'],
  [null,1,'There is one activity note, but no weight was recorded. The chart leaves a gap.'],
  ['82.2 kg',3,'Activity notes resume after the quieter week. The weight is a little higher than the last recorded entry.'],
  ['81.8 kg',4,'The same walking routine was logged again. That adds context without telling us why the weight changed.']
];
const weekButtons = [...document.querySelectorAll('[data-week]')];
const bars = [...document.querySelectorAll('.wl-bars li')];
weekButtons.forEach((button,index) => button.addEventListener('click', () => {
  const [weight,days,note] = demo[index];
  weekButtons.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
  bars.forEach((el,i)=>el.setAttribute('aria-current',String(i===index)));
  const marker = document.querySelector('#wl-marker');
  for(const attribute of ['x1','x2']) marker.setAttribute(attribute,String(80+62*index));
  document.querySelector('#wl-week').textContent='Week '+(index+1);
  document.querySelector('#wl-value').textContent=weight ?? 'No weigh-in';
  document.querySelector('#wl-source').textContent=weight ? 'Manual entry' : 'No weight entry';
  document.querySelector('#wl-activity').textContent=days+' '+(days===1 ? 'day' : 'days')+' with activity notes';
  document.querySelector('#wl-context').textContent=note;
}));
