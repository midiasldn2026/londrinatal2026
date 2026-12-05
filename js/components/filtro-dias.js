/* filtro por dia */
let diaAtual=null;
const diasUnicos=[...new Set(P.map(e=>e[0]))].sort();
function renderDias(){
  document.getElementById('dias').innerHTML=`<button class="todos ${!diaAtual?'ativo':''}" data-d="">Todos os dias</button>`+
    diasUnicos.map(d=>{ const dt=new Date(d+'T12:00'); const sem=d===HOJE?'hoje':dt.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','');
      return `<button class="${d===diaAtual?'ativo':''}" data-d="${d}">${dt.getDate()}<small>${sem}</small></button>`; }).join('');
}
document.getElementById('dias').onclick=e=>{
  const b=e.target.closest('button'); if(!b) return;
  diaAtual=b.dataset.d||null; renderDias();
  LOCAIS.forEach(l=>{ const tem=!diaAtual||l.destaque||P.some(x=>x[2]===l.id&&x[0]===diaAtual);
    elsPin[l.id]?.classList.toggle('apagado',!tem); elsLista[l.id].classList.toggle('apagado',!tem); });
  if(painel.classList.contains('aberto')) abrir(painel.dataset.id,false);
};
renderDias();

