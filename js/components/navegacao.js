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

