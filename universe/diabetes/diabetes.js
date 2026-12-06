const examplePeriods = [
  ['24 hours','Zoom in on one day and see when meals or activity were recorded.','M0 90 C32 84 44 91 70 73 S104 39 134 62 S176 96 206 79 S249 54 272 67 S298 88 320 76'],
  ['7 days','Compare several days and look for a pattern that repeats.','M0 88 C14 39 36 40 48 81 S77 99 90 64 S115 38 130 70 S161 106 177 74 S203 39 221 68 S255 105 271 76 S297 49 320 71'],
  ['30 days','Step back from single readings and see how the pattern has shifted over a month.','M0 96 C34 99 46 79 69 81 S113 62 142 73 S170 87 196 69 S232 61 247 60 S287 68 320 55'],
  ['90 days','Take a longer view when preparing to discuss changes at a care visit.','M0 53 C25 50 51 64 80 66 S120 91 152 86 S182 67 214 71 S246 77 272 64 S294 54 320 58']
];
const exampleAxes = [['00:00','12:00','24:00'],['Day 1','Day 4','Day 7'],['Day 1','Day 15','Day 30'],['Day 1','Day 45','Day 90']];
const buttons = [...document.querySelectorAll('[data-period]')];
buttons.forEach(button => button.addEventListener('click', () => {
  const [name, description, curve] = examplePeriods[Number(button.dataset.period)];
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.getElementById('diab-trace').setAttribute('d', curve);
  [...document.querySelectorAll('#diab-axis span')].forEach((label,index) => { label.textContent = exampleAxes[Number(button.dataset.period)][index]; });
  const heading = document.createElement('strong');
  heading.textContent = name + ':';
  document.getElementById('diab-period-note').replaceChildren(heading, ' ' + description);
}));
