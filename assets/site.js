'use strict';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
if (menu && nav) {
  const close = () => { menu.setAttribute('aria-expanded','false'); nav.classList.remove('open'); };
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open',open); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && menu.getAttribute('aria-expanded')==='true'){close();menu.focus();} });
  window.addEventListener('resize',()=>{if(window.innerWidth>960)close();});
}
const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.research-card')];
filters.forEach(button => button.addEventListener('click', () => {
  const filter=button.dataset.filter; let count=0;
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  cards.forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter;if(!card.hidden)count++;});
  const result=document.querySelector('#filter-result'); if(result)result.textContent=`${count} ${count===1?'study':'studies'}`;
}));
const copy=document.querySelector('#copy-email');
if(copy)copy.addEventListener('click', async()=>{
  const status=document.querySelector('#copy-status');
  try {await navigator.clipboard.writeText(copy.dataset.email);status.textContent='Email address copied.';}
  catch {status.textContent='Please select and copy the email address above.';}
});
const form=document.querySelector('#contact-form');
if(form)form.addEventListener('submit',e=>{
  e.preventDefault(); const d=new FormData(form); const subject=String(d.get('subject')).trim(); const body=`Hello Abdullah,\n\n${String(d.get('message')).trim()}\n\nFrom: ${String(d.get('name')).trim()}`;
  const address=document.querySelector('#copy-email').dataset.email;
  window.location.href=`mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
const print=document.querySelector('#print-cv'); if(print)print.addEventListener('click',()=>window.print());
const projectFilters=[...document.querySelectorAll('[data-project-filter]')];
const projectCards=[...document.querySelectorAll('[data-project-category]')];
projectFilters.forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.projectFilter;
  let count=0;
  projectFilters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  projectCards.forEach(card=>{
    card.hidden=filter!=='all'&&card.dataset.projectCategory!==filter;
    if(!card.hidden)count++;
  });
  const result=document.querySelector('#project-filter-result');
  if(result)result.textContent=`${count} ${count===1?'project':'projects'}`;
}));
