'use strict';
const records = {
  glucose: ['Glucose reading', '8:15 am · 6.2 mmol/L'],
  medicine: ['Medication entry', '9:00 am · Morning dose logged'],
  note: ['Personal note', '10:30 am · I’d like to discuss my log at the visit.']
};
const input = [...document.querySelectorAll('.record input')];
const list = document.querySelector('#included');
function renderSummary() {
  const selected = input.filter(item => item.checked);
  const excluded = input.filter(item => !item.checked);
  list.replaceChildren(...selected.map(item => {
    const row = document.createElement('li');
    const title = document.createElement('strong');
    const detail = document.createElement('span');
    [title.textContent, detail.textContent] = records[item.value];
    row.append(title, detail);
    return row;
  }));
  document.querySelector('#tally').textContent = selected.length + ' of 3 included';
  document.querySelector('#empty').hidden = selected.length > 0;
  document.querySelector('#excluded').textContent = excluded.length
    ? excluded.map(item => records[item.value][0]).join(' · ')
    : 'None. All sample records are included.';
}
input.forEach(item => item.addEventListener('change', renderSummary));
document.querySelector('#reset').addEventListener('click', () => {
  input.forEach(item => { item.checked = item.defaultChecked; });
  renderSummary();
});
renderSummary();
const topicRoutes = {diabetes:'/universe/diabetes/',journey:'/universe/medical-journey/',brief:'/universe/daily-brief/',sharing:'/universe/connections-services/#passport'};
const topics = {
  diabetes: ['Diabetes', 'See your readings over time.', 'The Diabetes experience is designed to put glucose records in context, giving you a clearer record to revisit or discuss with your care team.'],
  journey: ['Medical Journey', 'Find the context behind a health event.', 'Bring records and milestones into a timeline so you can revisit what happened and when.'],
  brief: ['Daily Health Brief', 'Start with what matters today.', 'See relevant updates in one place so you can decide what to look at first.'],
  sharing: ['Trusted Sharing', 'Choose what others can see.', 'Select the information you want to share, and keep everything else out of that view.']
};
const nodes = [...document.querySelectorAll('.node')];
nodes.forEach(node => node.addEventListener('click', () => {
  nodes.forEach(button => button.setAttribute('aria-pressed', String(button === node)));
  const [name, title, copy] = topics[node.dataset.topic];
  document.querySelector('#topic-name').textContent = name;
  document.querySelector('#topic-title').textContent = title;
  document.querySelector('#topic-copy').textContent = copy;
  const route = document.querySelector('#topic-route');
  if (route) { route.href = topicRoutes[node.dataset.topic]; route.textContent = 'Explore ' + name; }
}));
