/* programação: barra de filtros com chips e menu "Adicionar filtro" em dois passos (campo → valor) */
const gratis=e=>/gratuit|livre/i.test(e[6]);
const CAMPOS=[
  {id:'cat',  rotulo:'Categoria', icone:'<path d="M4 6h16M4 12h10M4 18h6"/>', valor:e=>e[5]},
  {id:'dia',  rotulo:'Dia',       icone:'<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', valor:e=>e[0], texto:d=>rotuloDia(d)},
  {id:'local',rotulo:'Local',     icone:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', valor:e=>e[2]||'', texto:id=>local(id)?.nome||'Local no Instagram da Secretaria de Cultura'},
  {id:'entrada',rotulo:'Entrada', icone:'<path d="M4 8a2 2 0 0 0 2-2h12a2 2 0 0 0 2 2v8a2 2 0 0 0-2 2H6a2 2 0 0 0-2-2z"/><path d="M12 9v6"/>', valor:e=>gratis(e)?'gratis':'ingresso', texto:v=>v==='gratis'?'Gratuito':'Com ingresso ou doação'},
];
const svg=(d,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO={mais:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',dir:'<path d="M9 6l6 6-6 6"/>',esq:'<path d="M15 6l-6 6 6 6"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>'};
let filtrosAg={}; // {campo: valor}
const campo=id=>CAMPOS.find(c=>c.id===id);
const textoValor=(c,v)=>c.texto?c.texto(v):v;
const passa=(e,ignorar)=>Object.entries(filtrosAg).every(([id,v])=>id===ignorar||campo(id).valor(e)===v);

const raiz=document.getElementById('filtros');
raiz.innerHTML=`<div class="ft" role="group" aria-label="Filtros da programação">
  <div class="ft-chips" id="ftChips"></div>
  <div class="ft-acoes">
    <div class="ft-menu" id="ftMenu">
      <button class="ft-gatilho" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="ftPainel">${svg(ICO.mais)}Adicionar filtro</button>
      <div class="ft-painel" id="ftPainel" role="dialog" aria-labelledby="ftTitulo" tabindex="-1">
        <div class="ft-cab"><button class="ft-voltar" type="button" aria-label="Voltar para os campos">${svg(ICO.esq)}</button><span id="ftTitulo">Filtrar por</span></div>
        <div class="ft-palco"></div>
      </div>
    </div>
    <button class="ft-limpar" type="button">Limpar tudo</button>
  </div>
  <span class="ft-sr" role="status" id="ftStatus"></span>
</div>
<p class="ft-total" id="ftTotal"></p>`;
const chipsEl=document.getElementById('ftChips'), menu=document.getElementById('ftMenu'), gatilho=menu.querySelector('.ft-gatilho');
const painelF=document.getElementById('ftPainel'), palco=painelF.querySelector('.ft-palco'), titulo=document.getElementById('ftTitulo');
let campoAberto=null;

function renderChips(animarId){
  const ativos=Object.entries(filtrosAg);
  chipsEl.innerHTML=ativos.length?ativos.map(([id,v])=>{ const c=campo(id);
    return `<span class="ft-chip ${id===animarId?'novo':''}" data-id="${id}">${svg(c.icone,'ft-chip-ico')}<span>${c.rotulo}<span class="ft-sep"> · </span><b>${textoValor(c,v)}</b></span>
      <button type="button" data-remover="${id}" aria-label="Remover ${c.rotulo}: ${textoValor(c,v)}">${svg(ICO.x)}</button></span>`; }).join('')
    :`<span class="ft-vazio">Mostrando toda a programação</span>`;
  raiz.querySelector('.ft-limpar').classList.toggle('visivel',ativos.length>0);
}
function renderAgenda(animarId){
  renderChips(animarId);
  const lista=P.filter(e=>passa(e));
  document.getElementById('ftTotal').textContent=`${lista.length} ${lista.length===1?'atração':'atrações'}`;
  document.getElementById('agendaLista').innerHTML=lista.length?porDia(lista,true)
    :`<div class="vazio">Nenhuma atração com esses filtros. <a href="#" data-limpar>Limpar filtros</a></div>`;
}
const anunciar=t=>{ document.getElementById('ftStatus').textContent=t; };

/* passo 1: campos · passo 2: valores do campo, com a contagem respeitando os outros filtros */
function linhasCampos(){
  return CAMPOS.map(c=>`<button type="button" class="ft-item" role="menuitem" data-campo="${c.id}">${svg(c.icone,'ft-ico')}<span>${c.rotulo}</span>
    <span class="ft-meta">${filtrosAg[c.id]!=null?`<em>${textoValor(c,filtrosAg[c.id])}</em>`:''}${svg(ICO.dir)}</span></button>`).join('');
}
function linhasValores(c){
  const cont={}; P.filter(e=>passa(e,c.id)).forEach(e=>{ const v=c.valor(e); cont[v]=(cont[v]||0)+1; });
  let vals=[...new Set(P.map(c.valor))];
  if(c.id==='dia') vals.sort(); else if(c.id!=='entrada') vals.sort((a,b)=>textoValor(c,a).localeCompare(textoValor(c,b),'pt'));
  return vals.map(v=>{ const sel=filtrosAg[c.id]===v, n=cont[v]||0;
    return `<button type="button" class="ft-item ${n?'':'zero'}" role="menuitemradio" aria-checked="${sel}" data-valor="${v}"><span>${textoValor(c,v)}</span>
      <span class="ft-meta"><span class="ft-n">${n}</span><span class="ft-ok">${sel?svg(ICO.ok):''}</span></span></button>`; }).join('');
}
function mostrarPasso(c, dir, foco){
  campoAberto=c; menu.classList.toggle('passo2',!!c);
  titulo.textContent=c?c.rotulo:'Filtrar por';
  const novo=document.createElement('div'); novo.className='ft-lista'; novo.setAttribute('role','menu'); novo.setAttribute('aria-labelledby','ftTitulo');
  novo.innerHTML=c?linhasValores(c):linhasCampos();
  const velho=palco.querySelector('.ft-lista:not(.saindo)');
  if(velho&&dir){ velho.classList.add('saindo'); velho.style.setProperty('--dir',dir); setTimeout(()=>velho.remove(),180);
    novo.classList.add('entrando'); novo.style.setProperty('--dir',dir); }
  else if(velho) velho.remove();
  palco.appendChild(novo);
  requestAnimationFrame(()=>novo.classList.remove('entrando'));
  medirPainel();
  const alvo=foco==='sel'?(novo.querySelector('[aria-checked="true"]')||novo.querySelector('.ft-item')):foco?novo.querySelector(`[data-campo="${foco}"]`)||novo.querySelector('.ft-item'):null;
  (alvo||painelF).focus({preventScroll:true});
}
/* o botão vira o painel: a superfície cresce do tamanho do botão até o tamanho do conteúdo */
function medirPainel(){
  const lista=palco.querySelector('.ft-lista:not(.saindo)'); if(!lista) return;
  painelF.style.setProperty('--h',(painelF.querySelector('.ft-cab').offsetHeight+lista.offsetHeight+12)+'px');
}
function abrirMenu(teclado){
  const r=menu.getBoundingClientRect(), larg=Math.min(300,innerWidth-24);
  menu.style.setProperty('--bw',r.width+'px'); menu.style.setProperty('--bh',r.height+'px'); menu.style.setProperty('--pw',larg+'px');
  /* abre para a esquerda se não couber à direita */
  menu.classList.toggle('para-esq',r.left+larg>innerWidth-12);
  menu.classList.add('aberto'); gatilho.setAttribute('aria-expanded','true');
  mostrarPasso(null,0,teclado?CAMPOS[0].id:null);
}
function fecharMenu(focar){
  if(!menu.classList.contains('aberto')) return;
  menu.classList.remove('aberto','passo2'); gatilho.setAttribute('aria-expanded','false');
  if(focar) gatilho.focus({preventScroll:true});
}
gatilho.onclick=e=>abrirMenu(e.detail===0);
painelF.querySelector('.ft-voltar').onclick=()=>{ const id=campoAberto?.id; mostrarPasso(null,-1,id); };
palco.addEventListener('click',e=>{
  const b=e.target.closest('.ft-item'); if(!b) return;
  if(b.dataset.campo){ mostrarPasso(campo(b.dataset.campo),1,'sel'); return; }
  const c=campoAberto, v=b.dataset.valor, ja=filtrosAg[c.id];
  if(ja===v) delete filtrosAg[c.id]; else filtrosAg[c.id]=v;
  anunciar(ja===v?`Removido ${c.rotulo}`:`${c.rotulo}: ${textoValor(c,v)}`);
  fecharMenu(e.detail===0); renderAgenda(c.id);
});
palco.addEventListener('pointermove',e=>{ const b=e.target.closest('.ft-item'); if(b&&document.activeElement!==b) b.focus({preventScroll:true}); });
painelF.addEventListener('keydown',e=>{
  const itens=[...palco.querySelectorAll('.ft-lista:not(.saindo) .ft-item')], i=itens.indexOf(document.activeElement);
  const ir=n=>{ e.preventDefault(); itens[(n+itens.length)%itens.length]?.focus(); };
  if(e.key==='ArrowDown') ir(i+1); else if(e.key==='ArrowUp') ir(i<0?itens.length-1:i-1);
  else if(e.key==='Home') ir(0); else if(e.key==='End') ir(itens.length-1);
  else if(e.key==='ArrowRight'&&itens[i]?.dataset.campo){ e.preventDefault(); itens[i].click(); }
  else if(e.key==='ArrowLeft'&&campoAberto){ e.preventDefault(); painelF.querySelector('.ft-voltar').click(); }
});
menu.addEventListener('keydown',e=>{ if(e.key==='Escape'&&menu.classList.contains('aberto')){ e.stopPropagation(); fecharMenu(true); } });
document.addEventListener('pointerdown',e=>{ if(!menu.contains(e.target)) fecharMenu(false); });
menu.addEventListener('focusout',e=>{ if(e.relatedTarget&&!menu.contains(e.relatedTarget)) fecharMenu(false); });

/* remover chip: o chip encolhe e o foco passa para o vizinho */
chipsEl.addEventListener('click',e=>{
  const b=e.target.closest('[data-remover]'); if(!b) return;
  const chip=b.closest('.ft-chip'), id=b.dataset.remover, ids=Object.keys(filtrosAg), i=ids.indexOf(id), teclado=e.detail===0;
  chip.classList.add('saindo'); anunciar(`Removido ${campo(id).rotulo}`);
  setTimeout(()=>{ delete filtrosAg[id]; renderAgenda();
    if(teclado){ const prox=Object.keys(filtrosAg)[Math.min(i,Object.keys(filtrosAg).length-1)];
      (prox?chipsEl.querySelector(`[data-remover="${prox}"]`):gatilho).focus(); } },180);
});
const limparTudo=()=>{ if(!Object.keys(filtrosAg).length) return; chipsEl.querySelectorAll('.ft-chip').forEach(c=>c.classList.add('saindo'));
  anunciar('Todos os filtros removidos'); setTimeout(()=>{ filtrosAg={}; renderAgenda(); },180); };
raiz.querySelector('.ft-limpar').onclick=limparTudo;
document.getElementById('agendaLista').addEventListener('click',e=>{ if(e.target.closest('[data-limpar]')){ e.preventDefault(); limparTudo(); } });
renderAgenda();
