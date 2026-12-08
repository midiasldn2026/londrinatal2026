/* ===================================================================== */
// data no fuso de Londrina (toISOString é UTC e virava o dia às 21h)
const HOJE = new Date().toLocaleDateString('en-CA',{timeZone:'America/Sao_Paulo'});
const fmtDia = d => { const s=new Date(d+'T12:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}); return (d===HOJE?'Hoje · ':'')+s[0].toUpperCase()+s.slice(1); };
const fmtHora = h => /^\d\d:\d\d$/.test(h) ? h.replace(':00','h').replace(':','h') : h;
const local = id => LOCAIS.find(l=>l.id===id);
const cores = l => `--cor:${COR[l.cor][0]};${COR[l.cor][1]?'--txt:'+COR[l.cor][1]:''}`;
const evHTML = (e, comLocal) => { const l=local(e[2]); return `
  <div class="ev"><div class="hora ${/^\d/.test(e[1])?'':'txt'}">${fmtHora(e[1])}</div><div>
    ${e[7]?`<img class="ev-foto" src="${e[7]}" alt="${e[3]}" loading="lazy">`:''}<h4>${e[3]}</h4><p>${e[4]}</p>
    ${comLocal?(l?`<p><a data-ir="${l.id}">● ${l.nome}</a></p>`:'<p class="sem-local">Localização exata e mais informações no Instagram da <a class="link-insta" href="https://www.instagram.com/secretariadeculturalondrina/" target="_blank" rel="noopener">Secretaria de Cultura de Londrina</a></p>'):''}
    <span class="info cat ${e[5]===TOP||e[5]===PAR?'top':''}">${e[5]}</span><span class="info">${e[6]}</span></div></div>`; };
function porDia(lista, comLocal){
  const k=e=>e[0]+(/^\d/.test(e[1])?e[1]:'00');
  const ord=[...lista].sort((a,b)=>k(a).localeCompare(k(b)));
  let html='',dia='';
  ord.forEach(e=>{ if(e[0]!==dia){dia=e[0]; html+=`<div class="dia ${dia===HOJE?'hoje':''}">${fmtDia(dia)}</div>`;} html+=evHTML(e,comLocal); });
  return html;
}

