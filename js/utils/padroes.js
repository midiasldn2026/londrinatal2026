
/* =====================================================================
   PADRÕES da ID 2026 (árvore em camadas, bola, selo, pontos, anel, estrela)
   ===================================================================== */
const PAL = {verde:'#0e6545',vermelho:'#931919',laranja:'#d37b33',azul:'#121e38',creme:'#e9e5e2'};
const FORMAS = {
  // árvore de triângulos sobrepostos, com estrela laranja (KV 1)
  arvore:(f,bg)=>`<path d="M50 22L84 86H16Z" fill="${f}"/><path d="M50 38L78 86H22Z" fill="#000" opacity=".22"/><path d="M50 54L72 86H28Z" fill="#000" opacity=".22"/><path d="M50 8l3.5 7 7.5 1-5.5 5 1.5 7.5-7-3.8-7 3.8 1.5-7.5-5.5-5 7.5-1z" fill="${f===PAL.laranja?PAL.creme:PAL.laranja}"/>`,
  // bola de Natal com tampa laranja e fio (KV 4)
  bola:(f,bg)=>`<path d="M50 0V22" stroke="${PAL.azul===bg?PAL.creme:PAL.azul}" stroke-width="2"/><circle cx="50" cy="60" r="30" fill="${f}"/><rect x="42" y="22" width="16" height="12" rx="2" fill="${f===PAL.laranja?PAL.creme:PAL.laranja}"/>`,
  // selo postal com bordas recortadas (KV 2)
  selo:(f,bg)=>{let c='';for(let k=0;k<4;k++){const p=17+k*22;c+=`<circle cx="${p}" cy="12" r="6" fill="${bg}"/><circle cx="${p}" cy="88" r="6" fill="${bg}"/><circle cx="12" cy="${p}" r="6" fill="${bg}"/><circle cx="88" cy="${p}" r="6" fill="${bg}"/>`;}
    return `<rect x="12" y="12" width="76" height="76" fill="${f}"/>${c}<circle cx="50" cy="50" r="12" fill="${bg}"/>`;},
  // pontos que vazam da borda (KV 2)
  pontos:(f,bg)=>`<circle cx="18" cy="16" r="20" fill="${f}"/><circle cx="64" cy="58" r="16" fill="${f}"/><circle cx="96" cy="100" r="18" fill="${f}"/>`,
  // anel grosso, como o "0" do 2026 (KV 3)
  anel:(f,bg)=>`<ellipse cx="50" cy="50" rx="27" ry="33" transform="rotate(28 50 50)" fill="none" stroke="${f}" stroke-width="13"/>`,
  estrela:(f,bg)=>`<path d="M50 14l9.5 19.5 21.5 3-15.5 15 3.7 21.5L50 62.8 30.8 73l3.7-21.5L19 36.5l21.5-3z" fill="${f}"/>`,
  meio:(f,bg)=>`<path d="M0 100A50 50 0 0 1 100 100Z" fill="${f}"/>`,
  quarto:(f,bg)=>`<path d="M0 0H100A100 100 0 0 1 0 100Z" fill="${f}"/>`
};
const NOMES = Object.keys(FORMAS), CORES = Object.keys(PAL);
function tile(i, seed=0){
  const r = n => Math.abs((Math.sin((i+1)*12.9898+(seed+1)*78.233+n)*43758.5453)%1);
  const bg = CORES[Math.floor(r(1)*CORES.length)];
  let fg = CORES[Math.floor(r(2)*CORES.length)]; if(fg===bg) fg = bg==='verde'?'vermelho':'verde';
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="${PAL[bg]}"/>${FORMAS[NOMES[Math.floor(r(3)*NOMES.length)]](PAL[fg],PAL[bg])}</svg>`;
}
const tiles = (n,seed) => Array.from({length:n},(_,i)=>tile(i,seed)).join('');
document.querySelectorAll('[data-grade]').forEach(g=>g.innerHTML=tiles(16,+g.dataset.grade));

