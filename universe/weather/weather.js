const wx = [
 ['16°C','Rain','Taking an umbrella makes sense for the walk to the shops.'],
 ['18°C','Cloudy','In this example, midday is the warmer, calmer part of the day for the walk.'],
 ['15°C','Windy','The evening is cooler and breezier, so you might choose an extra layer.']
];
const wxButtons=[...document.querySelectorAll('[data-wx]')];
const wxRows=[...document.querySelectorAll('[data-row]')];
wxButtons.forEach((button,i)=>button.addEventListener('click',()=>{
  wxButtons.forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)));
  wxRows.forEach((item,j)=>item.setAttribute('aria-current',String(i===j)));
  ['temp','cond','note'].forEach((piece,j)=>{document.querySelector('#wx-'+piece).textContent=wx[i][j]});
}));
