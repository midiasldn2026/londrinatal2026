/* painel: card que abre logo acima do ponto escolhido no mapa */
const painel=document.getElementById('painel');
mapa.getContainer().appendChild(painel);
L.DomEvent.disableClickPropagation(painel); L.DomEvent.disableScrollPropagation(painel);
const VAO_PIN=12;
/* espaço livre no topo do mapa, abaixo da barra de dias */
const espacoTopo=()=>{ if(celular()&&document.body.classList.contains('card-aberto')) return 12; const d=document.getElementById('dias').getBoundingClientRect(); return Math.max(16,d.bottom-mapa.getContainer().getBoundingClientRect().top+12); };
let pinAtual=null;
const celular=()=>window.innerWidth<=760;
/* no celular o card ocupa o mapa inteiro e o mapa fica parado enquanto ele está aberto */
const GESTOS=['dragging','touchZoom','doubleClickZoom','scrollWheelZoom','boxZoom','keyboard','tap'];
function travarMapa(sim){ GESTOS.forEach(g=>mapa[g]&&mapa[g][sim?'disable':'enable']()); }

function abrir(id, voar=true){
  const l=local(id), reabrir=painel.classList.contains('aberto')&&painel.dataset.id===id;
  mostrar('mapa'); painel.dataset.id=id; window.listaMin&&listaMin();
  pinAtual={latlng:L.latLng(l.lat,l.lng),raio:(l.destaque?58:42)/2};
  const capa=document.getElementById('pCapa'); capa.setAttribute('style',cores(l));
  capa.innerHTML=(l.foto?`<div class="p-foto" style="background-image:url('${l.foto}')"></div>`
      :`<div class="p-padrao">${tiles(8,LOCAIS.indexOf(l)+11)}</div>`)
    +`<div class="p-txt"><span class="tag">${l.tag}</span><h2>${l.nome}</h2><p>${l.end}</p>${l.aprox?'<span class="aprox">Posição no mapa aproximada</span>':''}</div>`;
  let evs=P.filter(e=>e[2]===id); const total=evs.length;
  if(diaAtual) evs=evs.filter(e=>e[0]===diaAtual);
  let corpo = galeriaHTML(l) + (l.sobre?`<p class="sobre-local">${l.sobre}</p>`:'')
    + (l.insta?`<p class="sobre-local">Para mais informações, acesse o Instagram: <a class="link-insta" href="${l.insta}" target="_blank" rel="noopener">@${l.insta.replace(/\/$/,'').split('/').pop()}</a></p>`:'');
  corpo += total===0
    ? (l.sobre?'':`<div class="vazio">Ainda não há atrações natalinas confirmadas para este local. A programação entra aqui assim que for confirmada.</div>`)
    : evs.length===0 ? `<div class="vazio">Nenhuma atração neste dia. <a href="#" onclick="document.querySelector('#dias .todos').click();return false">Ver todos os dias</a></div>`
    : porDia(evs);
  const resumo = evs.length ? `${evs.length} ${evs.length>1?'atrações':'atração'}${diaAtual?' neste dia':''}`
    : total ? 'Nenhuma atração neste dia' : l.sobre ? 'Sobre este local' : 'Programação em breve';
  document.getElementById('pCorpo').innerHTML=
    `<button class="p-resumo" aria-expanded="false" aria-controls="pDetalhe"><span class="ponto"></span>${resumo}<span class="ver">Ver detalhes</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="p-expande" id="pDetalhe"><div><div class="p-detalhe">${corpo}</div></div></div>
    <div class="p-fim" aria-hidden="true"><span>Sem outros eventos marcados</span></div>
    <div class="p-acoes"><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}">Como chegar</a>
    <a class="sec" href="#" onclick="navigator.share?navigator.share({title:'${l.nome.replace(/'/g,"\\'")} · LondriNatal 2026',url:location.href}):0;return false">Compartilhar</a></div>`;
  iniciaGaleria();
  document.querySelector('.p-resumo').onclick=()=>expandir(!painel.classList.contains('expandido'));
  /* só 1 atração: mostra direto, sem "Ver detalhes" (e no celular não vai para a tela toda) */
  /* celular: todo card abre pequeno; "Ver detalhes" leva o card para a tela toda; o mapa fica parado enquanto houver card aberto */
  const mob=celular(), direto=evs.length===1;
  painel.classList.remove('tela-cheia');
  document.body.classList.toggle('card-aberto',mob); travarMapa(mob);
  painel.classList.toggle('direto',direto);
  if(direto) painel.classList.add('expandido');
  else if(!reabrir||voar) painel.classList.remove('expandido');
  painel.classList.remove('entrando'); void painel.offsetWidth;
  painel.classList.add('aberto','entrando');
  expandir(painel.classList.contains('expandido'),false);
  document.querySelectorAll('.pin,#lista button').forEach(el=>el.classList.toggle('sel',el.dataset.id===id));
  mapa.getContainer().classList.add('foco');
  posicionar();
  if(voar) enquadrar(Math.max(mapa.getZoom(),15));
}

/* abre/fecha os detalhes e ajusta o mapa para o card caber na tela */
function expandir(sim, ajustar=true){
  painel.classList.toggle('expandido',sim);
  document.querySelector('.p-resumo')?.setAttribute('aria-expanded',sim);
  if(celular()){
    /* com 1 atração o card fica pequeno, já mostrando o evento */
    const cheia=sim&&!painel.classList.contains('direto');
    painel.classList.toggle('tela-cheia',cheia);
    if(cheia){ document.getElementById('pCorpo').scrollTop=0; return; }
    posicionar();
  }
  limitarAltura();
  if(sim) document.querySelector('.p-detalhe').scrollTop=0;
  if(ajustar) enquadrar(mapa.getZoom(),true);
}

/* altura máxima dos detalhes: o card inteiro precisa caber entre o topo do mapa e o ponto */
function limitarAltura(){
  const h=mapa.getSize().y, celular=window.innerWidth<=760;
  const fixo=painel.offsetHeight-(painel.querySelector('.p-expande')?.offsetHeight||0);
  const alvoPin=celular?h*0.86:h-40;
  painel.style.setProperty('--max-detalhe',Math.max(140,alvoPin-VAO_PIN-30-espacoTopo()-fixo)+'px');
}

/* move o mapa só o necessário para o ponto e o card ficarem visíveis */
function enquadrar(z, suave=false){
  if(!pinAtual) return;
  const exp=painel.querySelector('.p-expande'), det=painel.querySelector('.p-detalhe');
  const final=painel.offsetHeight-(exp?.offsetHeight||0)+(painel.classList.contains('expandido')&&det?Math.min(det.scrollHeight,parseFloat(painel.style.getPropertyValue('--max-detalhe'))||det.scrollHeight):0);
  const tam=mapa.getSize(), alturaCard=final+pinAtual.raio+VAO_PIN;
  const celular=window.innerWidth<=760;
  const alvoY=Math.min(celular?tam.y*0.86:tam.y-40, Math.max(alturaCard+espacoTopo(), tam.y/2));
  const alvo=L.point(celular?tam.x/2:Math.max(tam.x/2,(painel.offsetWidth/2)+Math.max(0,document.getElementById('lista').getBoundingClientRect().right-mapa.getContainer().getBoundingClientRect().left)+24),alvoY);
  if(suave){
    /* ao expandir: mesmo zoom, só desliza o mapa se o card não couber */
    const p=mapa.latLngToContainerPoint(pinAtual.latlng);
    const falta=Math.min(0,p.y-alturaCard-espacoTopo());
    if(falta<0) mapa.panBy([0,falta],{duration:.35,easeLinearity:.5});
    return;
  }
  const pinPx=mapa.project(pinAtual.latlng,z), centro=pinPx.add(tam.divideBy(2)).subtract(alvo);
  mapa.flyTo(mapa.unproject(centro,z),z,{duration:.8});
}

/* card acompanha o ponto enquanto o mapa se move */
function posicionar(){
  if(painel.classList.contains('tela-cheia')||!pinAtual||!painel.classList.contains('aberto')) return;
  const p=mapa.latLngToContainerPoint(pinAtual.latlng), larg=painel.offsetWidth, tamX=mapa.getSize().x;
  const x=Math.min(Math.max(p.x,larg/2+8),tamX-larg/2-8);
  painel.style.left=x+'px'; painel.style.top=(p.y-pinAtual.raio-VAO_PIN)+'px';
  painel.style.setProperty('--seta',Math.min(Math.max(p.x-x+larg/2,22),larg-22)+'px');
}
mapa.on('move zoom viewreset resize',posicionar);
mapa.on('zoomstart',()=>painel.classList.add('zoom')); mapa.on('zoomend moveend',()=>{ posicionar(); painel.classList.remove('zoom'); });
window.addEventListener('resize',()=>{ if(painel.classList.contains('aberto')){ limitarAltura(); posicionar(); } });

/* leve inclinação 3D ao passar o mouse, só no card fechado */
const podeInclinar=matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
painel.addEventListener('mousemove',e=>{
  if(!podeInclinar.matches||painel.classList.contains('expandido')) return;
  const r=painel.getBoundingClientRect(), dx=(e.clientX-r.left)/r.width-.5, dy=(e.clientY-r.top)/r.height-.5;
  painel.style.setProperty('--rx',(-dy*6).toFixed(2)+'deg'); painel.style.setProperty('--ry',(dx*6).toFixed(2)+'deg');
});
painel.addEventListener('mouseleave',()=>{ painel.style.setProperty('--rx','0deg'); painel.style.setProperty('--ry','0deg'); });

/* galeria de fotos do local (carrossel: arrastar, setas, bolinhas e troca automática com os detalhes abertos) */
let galeriaTimer;
function galeriaHTML(l){
  if(!l.fotos||!l.fotos.length) return '';
  return `<div class="galeria" aria-roledescription="carrossel" aria-label="Fotos: ${l.nome}">
    <div class="g-trilho">${l.fotos.map((f,i)=>`<figure class="g-slide"><img src="${f}" alt="${l.nome}, foto ${i+1} de ${l.fotos.length}" ${i?'loading="lazy"':''} decoding="async"></figure>`).join('')}</div>
    <button class="g-seta ant" aria-label="Foto anterior">‹</button><button class="g-seta prox" aria-label="Próxima foto">›</button>
    <div class="g-pontos">${l.fotos.map((_,i)=>`<button aria-label="Foto ${i+1}" class="${i?'':'ativo'}"></button>`).join('')}</div></div>${l.credito?`<p class="g-credito">${l.credito}</p>`:''}`;
}
function iniciaGaleria(){
  clearInterval(galeriaTimer);
  const g=document.querySelector('#pCorpo .galeria'); if(!g) return;
  const trilho=g.querySelector('.g-trilho'), pontos=[...g.querySelectorAll('.g-pontos button')], n=pontos.length;
  const atual=()=>trilho.clientWidth?Math.round(trilho.scrollLeft/trilho.clientWidth):0;
  let idx=0, fim;
  const ir=i=>{ idx=(i+n)%n; trilho.scrollTo({left:idx*trilho.clientWidth,behavior:'smooth'}); };
  const parar=()=>clearInterval(galeriaTimer);
  g.querySelector('.ant').onclick=()=>{parar();ir(idx-1);};
  g.querySelector('.prox').onclick=()=>{parar();ir(idx+1);};
  pontos.forEach((p,i)=>p.onclick=()=>{parar();ir(i);});
  trilho.addEventListener('scroll',()=>{const a=atual();pontos.forEach((p,i)=>p.classList.toggle('ativo',i===a)); clearTimeout(fim); fim=setTimeout(()=>idx=atual(),150);},{passive:true});
  trilho.addEventListener('pointerdown',parar,{once:true}); trilho.addEventListener('touchstart',parar,{once:true,passive:true});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) galeriaTimer=setInterval(()=>{
    if(!painel.classList.contains('aberto')||!g.isConnected) return parar();
    if(painel.classList.contains('expandido')&&trilho.clientWidth) ir(idx+1);
  },4500);
}

function fechar(){ clearInterval(galeriaTimer); document.body.classList.remove('card-aberto'); travarMapa(false); painel.classList.remove('tela-cheia'); painel.classList.remove('aberto','expandido','entrando','direto'); mapa.getContainer().classList.remove('foco'); pinAtual=null; document.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel')); }
document.querySelector('.fechar').onclick=fechar;
mapa.on('click',fechar);
document.addEventListener('keydown',e=>{ if(e.key==='Escape') fechar(); });
