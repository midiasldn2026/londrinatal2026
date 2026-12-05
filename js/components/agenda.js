/* programação */
const cats=['Todas',...new Set(P.map(e=>e[5]))];
let catAtual='Todas';
function renderAgenda(){
  document.getElementById('filtros').innerHTML=cats.map(c=>`<button class="${c===catAtual?'ativo':''}" data-c="${c}">${c}</button>`).join('');
  document.getElementById('agendaLista').innerHTML=porDia(catAtual==='Todas'?P:P.filter(e=>e[5]===catAtual),true);
}
document.getElementById('filtros').onclick=e=>{ if(e.target.dataset.c){catAtual=e.target.dataset.c;renderAgenda();} };
renderAgenda();

