(() => {
  const menu=document.querySelector('.ep-nav'), toggle=document.querySelector('.ep-toggle'), services=document.querySelector('.ep-services');
  if(!menu||!toggle)return;
  function close(){menu.classList.remove('ep-open');toggle.setAttribute('aria-expanded','false');if(services)services.open=false;}
  toggle.addEventListener('click',()=>{const expanded=menu.classList.toggle('ep-open');toggle.setAttribute('aria-expanded',String(expanded));});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){const open=menu.classList.contains('ep-open');close();if(open)toggle.focus();}});
  document.addEventListener('click',e=>{if(services&&!services.contains(e.target))services.open=false;if(!menu.contains(e.target)&&!toggle.contains(e.target))close();});
  document.querySelectorAll('[data-ep-year]').forEach(el=>el.textContent=new Date().getFullYear());
})();
