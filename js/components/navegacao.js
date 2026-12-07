/* navegação entre páginas */
const dias=document.getElementById('dias'), lista=document.getElementById('lista');
function mostrar(pag){
  if(pag!=='mapa') fechar();
  document.querySelectorAll('.pagina').forEach(p=>p.classList.toggle('aberto',p.id===pag));
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('ativo',b.dataset.pag===pag));
  dias.style.display = pag==='mapa'?'':'none';
  if(pag!=='mapa') document.getElementById(pag).scrollTop=0;
  if(location.hash.slice(1)!==pag) history.replaceState(null,'','#'+pag);
}
document.addEventListener('click',e=>{
  const p=e.target.closest('[data-pag],[data-ir-pag]'); if(p){ mostrar(p.dataset.pag||p.dataset.irPag); return; }
  const ir=e.target.closest('[data-ir]'); if(ir){ abrir(ir.dataset.ir); }
});
window.addEventListener('hashchange',()=>{ const h=location.hash.slice(1); if(['mapa','agenda','sobre','parceiros'].includes(h)) mostrar(h); });
const inicial=location.hash.slice(1);
if(['agenda','sobre','parceiros'].includes(inicial)) mostrar(inicial);


/* menu compacto com 3 linhas quando os botões não cabem na barra */
(function(){
  const header=document.querySelector('header'), barra=header.querySelector('.barra'), nav=header.querySelector('nav');
  const ham=header.querySelector('.hamburguer'), itens=header.querySelector('.gaveta-itens');
  function abrirMenu(sim){
    header.classList.toggle('menu-aberto',sim); ham.setAttribute('aria-expanded',sim); ham.setAttribute('aria-label',sim?'Fechar menu':'Abrir menu');
    if(sim) itens.innerHTML=[...nav.querySelectorAll('button:not(.ativo)')].map(b=>`<button data-pag="${b.dataset.pag}">${b.textContent}</button>`).join('');
  }
  function medir(){
    header.classList.remove('compacto');
    const cabe=barra.scrollWidth<=barra.clientWidth+1 && nav.scrollWidth<=nav.clientWidth+1;
    header.classList.toggle('compacto',!cabe);
    if(cabe) abrirMenu(false);
  }
  ham.onclick=()=>abrirMenu(!header.classList.contains('menu-aberto'));
  itens.addEventListener('click',()=>abrirMenu(false));
  document.addEventListener('click',e=>{ if(!header.contains(e.target)) abrirMenu(false); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&header.classList.contains('menu-aberto')){ abrirMenu(false); ham.focus(); } });
  addEventListener('resize',medir); document.fonts?.ready.then(medir); medir();
})();
