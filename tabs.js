const $=s=>[...document.querySelectorAll(s)], el=(t,v)=>Object.assign(document.createElement(t),v);
const list=document.getElementById('list');
// Новини беруться напряму з GitHub, тому не витрачають кредити Netlify
const RAW='https://raw.githubusercontent.com/Jebnouer/gmf-site/main/';
const load=url=>fetch(url,{cache:'no-cache'}).then(r=>{if(!r.ok) throw new Error(r.status); return r.json()}).then(data=>({data,url}));
load(RAW+'news.json').catch(()=>load('news.json')).then(({data,url})=>{
  const base=url.startsWith(RAW)?RAW:'';
  const news=data.filter(n=>n.title).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  for(const n of news){
    const a=el('article',{});
    if(n.image) a.append(el('img',{loading:'lazy',alt:'',src:base+n.image.replace(/^\//,'')}));
    a.append(el('time',{textContent:String(n.date||'').split('-').reverse().join('.')}),el('h3',{textContent:n.title}),el('p',{textContent:n.text||''}));
    list.append(a);
  }
  if(!news.length) list.append(el('p',{textContent:'Поки що новин немає.'}));
}).catch(()=>list.append(el('p',{textContent:'Не вдалося завантажити новини.'})));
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

// Фото новин на весь екран
const box=el('dialog',{className:'lightbox'}), big=el('img',{alt:'Фото новини'});
const close=el('button',{type:'button',textContent:'×'});
close.setAttribute('aria-label','Закрити');
box.append(close,big); document.body.append(box);
const zoom=e=>{
  const img=e.target.closest('img');
  if(!img) return;
  if(e.type==='keydown'&&e.key!=='Enter') return;
  e.preventDefault(); big.src=img.src; box.showModal();
};
list.addEventListener('click',zoom);
list.addEventListener('keydown',zoom);
new MutationObserver(()=>list.querySelectorAll('img').forEach(i=>i.tabIndex=0)).observe(list,{childList:true,subtree:true});
box.addEventListener('click',()=>box.close());
addEventListener('hashchange',()=>box.close());
