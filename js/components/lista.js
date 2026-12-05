/* lista arrastável no celular */
(function(){
  const el=document.getElementById('lista'), cab=document.getElementById('listaCab'), seta=document.getElementById('listaSeta');
  const celular=()=>window.innerWidth<=760;
  const hMin=()=>{ const tinha=el.classList.contains('min'); el.classList.add('min'); const h=cab.offsetHeight; if(!tinha) el.classList.remove('min'); return h; };
  const hMeio=()=>Math.round(innerHeight*0.45), hMax=()=>Math.round(innerHeight*0.82);
  function definir(h){ el.style.setProperty('--h',h+'px'); const min=h<=hMin()+4; el.classList.toggle('min',min);
    seta.setAttribute('aria-label',min?'Mostrar lista':'Minimizar lista'); }
  window.listaMin=()=>{ if(celular()) definir(hMin()); };
  window.listaAbrir=()=>{ if(celular()) definir(hMeio()); };
  let y0=0,h0=0,moveu=false,ativo=false;
  cab.addEventListener('pointerdown',e=>{ if(!celular()) return; ativo=true; moveu=false; y0=e.clientY; h0=el.offsetHeight;
    el.classList.add('arrastando'); cab.setPointerCapture(e.pointerId); });
  cab.addEventListener('pointermove',e=>{ if(!ativo) return; const dy=y0-e.clientY; if(Math.abs(dy)>6) moveu=true;
    if(moveu) el.style.setProperty('--h',Math.max(hMin(),Math.min(hMax(),h0+dy))+'px'); });
  cab.addEventListener('pointerup',e=>{ if(!ativo) return; ativo=false; el.classList.remove('arrastando');
    if(!moveu){ el.classList.contains('min')?definir(hMeio()):definir(hMin()); return; }
    const h=el.offsetHeight, alvos=[hMin(),hMeio(),hMax()];
    const vel=(y0-e.clientY); let alvo=alvos.reduce((a,b)=>Math.abs(b-h)<Math.abs(a-h)?b:a);
    definir(alvo); });
  if(celular()) definir(hMeio());
  addEventListener('resize',()=>{ if(!celular()){ el.classList.remove('min'); el.style.removeProperty('--h'); } });
})();

/* lista recolhível para a esquerda (desktop) */
document.getElementById('abaLista').addEventListener('click',e=>{
  const fechada=document.body.classList.toggle('lista-fechada');
  e.currentTarget.setAttribute('aria-label',fechada?'Mostrar lista':'Recolher lista');
});

