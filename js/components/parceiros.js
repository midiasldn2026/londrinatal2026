/* parceiros */
const cardParc = p=>`
  <div class="logo-card"><div class="img"><img src="assets/parceiros/${p.id}.webp" loading="lazy" decoding="async" alt="${p.nome}" onerror="this.outerHTML='<span class=nome-logo>${p.nome}</span>'"></div>
    <div class="seg">${p.seg}</div>${p.apres?`<div class="apres" ${p.loc?`data-ir="${p.loc}"`:''}>${p.apres.toUpperCase()}</div>`:''}</div>`;
['real','patro','apoio'].forEach(c=>{ document.getElementById('logos-'+c).insertAdjacentHTML(c==='real'?'afterbegin':'beforeend', PARCEIROS.filter(p=>p.cat===c).map(cardParc).join('')); });

