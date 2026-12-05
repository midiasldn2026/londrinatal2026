/* saiba mais: destaques */
document.getElementById('destaques').innerHTML = DESTAQUES.map((d,i)=>`
  <div class="card"><div class="topo">${tiles(6,i*5+40)}</div><div class="in">
    <div class="quando">${d.quando}</div><h3>${d.titulo}</h3><p>${d.texto}</p>
    ${d.loc?`<a data-ir="${d.loc}">Ver no mapa →</a>`:''}</div></div>`).join('');

