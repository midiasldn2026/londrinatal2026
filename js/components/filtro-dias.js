/* filtro por dia */
let diaAtual=null;
const diasUnicos=[...new Set(P.map(e=>e[0]))].sort();
const calIcone='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const diasEl=document.getElementById('dias');
function rotuloDia(d){ const dt=new Date(d+'T12:00'), sem=dt.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','');
  return (d===HOJE?'Hoje':sem[0].toUpperCase()+sem.slice(1))+', '+dt.getDate()+' de dez'; }
function renderDias(){
  const aberto=diasEl.classList.contains('aberto');
  diasEl.innerHTML=`<button class="gatilho" aria-expanded="${aberto}" aria-controls="diasOpcoes">${calIcone}
      <span><small>Filtrar por dia</small>${diaAtual?rotuloDia(diaAtual):'Todos os dias'}</span>
      <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="opcoes" id="diasOpcoes"><div><div class="grade-dias">
      <button class="todos ${!diaAtual?'ativo':''}" data-d="">Todos os dias</button>`+
    diasUnicos.map(d=>{ const dt=new Date(d+'T12:00'); const sem=d===HOJE?'hoje':dt.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','');
      return `<button class="${d===diaAtual?'ativo':''} ${d===HOJE?'hoje':''}" data-d="${d}">${dt.getDate()}<small>${sem}</small></button>`; }).join('')+
    `</div></div></div>`;
}
function abrirDias(sim){ diasEl.classList.toggle('aberto',sim); diasEl.querySelector('.gatilho').setAttribute('aria-expanded',sim); }
diasEl.onclick=e=>{
  if(e.target.closest('.gatilho')){ abrirDias(!diasEl.classList.contains('aberto')); return; }
  const b=e.target.closest('button[data-d]'); if(!b) return;
  diaAtual=b.dataset.d||null; diasEl.classList.remove('aberto'); renderDias();
  LOCAIS.forEach(l=>{ const tem=!diaAtual||l.destaque||P.some(x=>x[2]===l.id&&x[0]===diaAtual);
    elsPin[l.id]?.classList.toggle('apagado',!tem); elsLista[l.id].classList.toggle('apagado',!tem); });
  if(painel.classList.contains('aberto')) abrir(painel.dataset.id,false);
};
document.addEventListener('click',e=>{ if(!diasEl.contains(e.target)&&diasEl.classList.contains('aberto')) abrirDias(false); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&diasEl.classList.contains('aberto')){ abrirDias(false); diasEl.querySelector('.gatilho').focus(); } });
renderDias();

