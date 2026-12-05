/* mapa */
const mapa = L.map('mapa',{zoomControl:false,minZoom:10,maxZoom:18});
L.control.zoom({position:'bottomright'}).addTo(mapa);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; OpenStreetMap',maxZoom:19}).addTo(mapa);
mapa.setView([-23.318,-51.160],14);
const ajustaRotulos=()=>mapa.getContainer().classList.toggle('longe',mapa.getZoom()<17);
mapa.on('zoomend',ajustaRotulos); ajustaRotulos();

const elsPin={}, elsLista={}; let num=0;
LOCAIS.forEach(l=>{
  const qtd=P.filter(e=>e[2]===l.id).length;
  const rot = ICONES[l.icone];
  const html=`<div class="pin ${l.destaque?'grande':''}" data-id="${l.id}" style="${cores(l)}"><div class="bola"></div><div class="num">${rot}</div><div class="rotulo">${l.nome}</div></div>`;
  const s=l.destaque?58:42;
  L.marker([l.lat,l.lng],{icon:L.divIcon({className:'',html,iconSize:[s,s],iconAnchor:[s/2,s/2]}),zIndexOffset:l.destaque?1000:0})
    .addTo(mapa).on('click',()=>abrir(l.id));
  const b=document.createElement('button'); b.dataset.id=l.id;
  b.innerHTML=`<span class="n" style="${cores(l)}">${rot}</span><span>${l.nome}<small>${qtd?qtd+(qtd>1?' atrações':' atração'):(l.sobre?'Ponto iluminado':'Programação em breve')} · ${l.tag.toLowerCase()}</small></span>`;
  b.onclick=()=>abrir(l.id);
  document.getElementById('itens').appendChild(b);
  setTimeout(()=>{ elsPin[l.id]=document.querySelector(`.pin[data-id="${l.id}"]`); },0);
  elsLista[l.id]=b;
});

document.getElementById('itens').insertAdjacentHTML('beforeend','<div class="legenda" id="legenda"></div>');
document.getElementById('legenda').innerHTML=[['sino','Concertos e musicais'],['estrela','Cantatas e espetáculos'],['arvore','Natal para Todos'],['bola','Luzes e passeio'],['presente','Oficinas e Mini Mundo']]
  .map(([i,t])=>`<span>${ICONES[i]}${t}</span>`).join('');

