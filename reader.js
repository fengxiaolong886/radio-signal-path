(()=>{
 const menu=document.querySelector('#topics'), meter=document.querySelector('#readProgress');
 const sections=[...document.querySelectorAll('.reading-section[id]')];
 const key='radio:v2:'+location.pathname;
 let last;
 try{last=JSON.parse(localStorage.getItem(key))}catch{}
 const part=last&&sections.find(s=>s.id===last.part);
 if(part){
  const a=document.createElement('a');
  a.id='resume';a.href='#'+part.id;
  a.textContent='继续阅读 · '+(part.querySelector('h2 small')||part.querySelector('h2')).textContent;
  a.onclick=e=>{
   e.preventDefault();
   const item=part.children[last.item]||part;
   if(item.matches('details')&&last.open)item.open=true;
   item.scrollIntoView({block:'start'});
  };
  menu.parentElement.after(a);
 }
 let timer, pending=false;
 function paint(){
  pending=false;
  const extent=document.documentElement.scrollHeight-innerHeight;
  meter.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,extent)))+')';
 }
 function remember(){
  if(document.querySelector('dialog[open]'))return;
  const s=sections.filter(v=>v.getBoundingClientRect().top<=90).pop();
  if(!s)return;
  const item=Math.max(0,Array.from(s.children).findLastIndex(el=>el.getBoundingClientRect().top<=90));
  try{localStorage.setItem(key,JSON.stringify({part:s.id,item,open:!!s.children[item].open}))}catch{}
 }
 addEventListener('scroll',()=>{
  if(!pending){pending=true;requestAnimationFrame(paint)}
  clearTimeout(timer);timer=setTimeout(remember,250);
 },{passive:true});
 addEventListener('pagehide',remember);
 addEventListener('resize',paint);
 document.addEventListener('toggle',paint,true);
 document.querySelectorAll('.backTopics').forEach(link=>link.onclick=()=>{menu.open=true});
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.open=false}));
 if(location.hash==='#topics')menu.open=true;
 paint();
})();
