const $=s=>[...document.querySelectorAll(s)], el=(t,v)=>Object.assign(document.createElement(t),v);
const list=document.getElementById('list');
const news=[...(window.NEWS||[])].sort((a,b)=>b.date.localeCompare(a.date));
for(const n of news){
  const a=el('article',{});
  if(n.image) a.append(el('img',{src:n.image,alt:''}));
  a.append(el('time',{textContent:n.date.split('-').reverse().join('.')}),el('h3',{textContent:n.title}),el('p',{textContent:n.text}));
  list.append(a);
}
if(!news.length) list.append(el('p',{textContent:'Поки що новин немає.'}));
const specs=$('.spec').map(e=>e.id);
function show(){
  let h=location.hash.slice(1)||'top';
  const spec=specs.includes(h)?h:h==='specs'?specs[0]:null;
  const tab=spec?'specs':['news','career','life','contacts'].includes(h)?h:'top';
  let cur;
  $('.hero,main>*,footer').forEach(e=>{
    if(e.id) cur=e.classList.contains('spec')?'specs':e.id;
    e.hidden=cur!==tab||(e.classList.contains('spec')&&e.id!==spec);
  });
  $('.top a[href],.index a').forEach(a=>{
    const t=a.hash.slice(1), on=t===tab||t===spec;
    a.classList.toggle('on',on);
  });
  scrollTo({top:0,behavior:'instant'});
}
addEventListener('hashchange',show); show();
