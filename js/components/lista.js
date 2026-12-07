/* no celular a lista cobre o mapa: recolhe ao escolher um local */
window.listaMin=()=>{ if(window.innerWidth<=760&&!document.body.classList.contains('lista-fechada')) document.getElementById('abaLista').click(); };

/* lista recolhível para a esquerda  */
document.getElementById('abaLista').addEventListener('click',e=>{
  const fechada=document.body.classList.toggle('lista-fechada');
  e.currentTarget.setAttribute('aria-label',fechada?'Mostrar lista de locais':'Recolher lista de locais');
});

