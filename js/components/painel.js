/* painel */
const painel=document.getElementById('painel');
function abrir(id, voar=true){
  const l=local(id); mostrar('mapa'); painel.dataset.id=id; window.listaMin&&listaMin();
  const capa=document.getElementById('pCapa'); capa.setAttribute('style',cores(l));
  capa.innerHTML=(l.foto?`<div class="p-foto" style="background-image:url('${l.foto}')"></div>`
      :`<div class="p-padrao">${tiles(8,LOCAIS.indexOf(l)+11)}</div>`)
    +`<div class="p-txt"><span class="tag">${l.tag}</span><h2>${l.nome}</h2><p>${l.end}</p>${l.aprox?'<span class="aprox">Posição no mapa aproximada</span>':''}</div>`;
  let evs=P.filter(e=>e[2]===id); const total=evs.length;
  if(diaAtual) evs=evs.filter(e=>e[0]===diaAtual);
  let corpo = (l.sobre?`<p class="sobre-local">${l.sobre}</p>`:'')
    + (l.insta?`<p class="sobre-local">Para mais informações, acesse o Instagram: <a class="link-insta" href="${l.insta}" target="_blank" rel="noopener">@${l.insta.replace(/\/$/,'').split('/').pop()}</a></p>`:'');
  corpo += total===0
    ? (l.sobre?'':`<div class="vazio">Ainda não há atrações natalinas confirmadas para este local. A programação entra aqui assim que for confirmada.</div>`)
    : evs.length===0 ? `<div class="vazio">Nenhuma atração neste dia. <a href="#" onclick="document.querySelector('#dias .todos').click();return false">Ver todos os dias</a></div>`
    : porDia(evs);
  corpo += `<div class="p-acoes"><a target="_blank" href="https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}">Como chegar</a>
    <a class="sec" href="#" onclick="navigator.share?navigator.share({title:'${l.nome} · LondriNatal 2026',url:location.href}):0;return false">Compartilhar</a></div>`;
  document.getElementById('pCorpo').innerHTML=corpo; document.getElementById('pCorpo').scrollTop=0;
  painel.classList.add('aberto');
  document.querySelectorAll('.pin,#lista button').forEach(el=>el.classList.toggle('sel',el.dataset.id===id));
  if(voar){
    const z=Math.max(mapa.getZoom(),15), desloc=window.innerWidth>760?[-80,0]:[0,window.innerHeight*0.3];
    mapa.flyTo(mapa.unproject(mapa.project([l.lat,l.lng],z).subtract(L.point(desloc)),z),z,{duration:.8});
  }
}
function fechar(){ painel.classList.remove('aberto'); document.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel')); }
document.querySelector('.fechar').onclick=fechar;
mapa.on('click',fechar);
document.addEventListener('keydown',e=>{ if(e.key==='Escape') fechar(); });

