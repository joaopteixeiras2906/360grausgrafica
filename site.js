const CONFIG={zap:'5513981633282',ga4:'[PREENCHER]',
// Flyer: aparece quando nenhum campo tiver [PREENCHER]. Prévia: index.html?previa
promo:{faixa:'[PREENCHER]',oferta:'[PREENCHER]',preco:'[PREENCHER]',validade:'[PREENCHER]'}};
const CAT=[['🖨️','Impressão digital','Cartões de visitas|Timbrados|Marca páginas|Folders|Folhetos|Encartes|Convites|Banners|Adesivos|Pastas|Cardápios|Ímãs de geladeira'],
['📚','Impressão offset','Apostilas|Cadernos|Calendários|Cartões de visita|Catálogos|Embalagens|Envelopes|Folders|Folhetos'],
['🪧','Comunicação visual','Adesivos para vitrines|Rótulos|Banners|Lonas|Ploter de recorte|Placas de sinalização em PVC'],
['☕','Sublimação','Sacos (saquinhos) de TNT|Canecas em cerâmica|Mouse Pad|Papel de seda|Pratos|Taças|Azulejos personalizados|Bandeiras'],
['📄','Cópias e impressão','Cópia e impressão PB|Cópia e impressão colorida'],
['📘','Encadernação','Tipo revista|Espiral|Wire-o|Capa dura (empastada)'],
['✨','Laminação e plastificação','Laminação BOPP brilho|Laminação BOPP fosco|Plastificação dura (Polaseal)'],
['🎟️','Material para eventos','Folders para evento|Panfletos|Cartazes|Convites para evento|Crachás|Ingressos de segurança numerados|Cartão de identificação|Placas de sinalização para evento|Canetas|Cadernetas']];
const $=s=>document.querySelector(s);
const zap=m=>`https://wa.me/${CONFIG.zap}?text=${encodeURIComponent(m)}`;
const ler=()=>{try{return JSON.parse(localStorage.getItem('consent'))}catch{return null}};
const ICO=['M2 6h20v13H2zM6 11h6M6 15h10','M12 6C10 4 7 4 3 5v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1v14','M3 4h18M5 4v13l7-3 7 3V4M12 14v7','M4 8h12v9a3 3 0 01-3 3H7a3 3 0 01-3-3zM16 10h2a3 3 0 010 6h-2M8 3v2M12 3v2','M8 3h8l4 4v10H8zM4 7v14h12','M7 3h12v18H7zM4 7h5M4 12h5M4 17h5','M12 3l9 5-9 5-9-5zM3 13l9 5 9-5','M3 7h18v3a2 2 0 000 4v3H3v-3a2 2 0 000-4zM14 7v10'];
CAT.forEach(([,nome,itens],n)=>{if(!$('#catalogo'))return;
$('#atalhos').insertAdjacentHTML('beforeend',`<button aria-pressed="${!n}" data-n="${n}">${nome}</button>`);
$('#catalogo').insertAdjacentHTML('beforeend',`<div id="c${n}" ${n?'hidden':''}><h3>${nome}</h3><div class="grade">${itens.split('|').map(i=>`<div class="item"><div class="arte k${n%4}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[n]}"/></svg></div><h4>${i}</h4><span>Consulte o valor</span><a target="_blank" rel="noopener" class="btn" aria-label="Pedir ${i} (${nome})" href="${zap(`Olá! Quero pedir: ${i} (${nome}).`)}">Pedir</a></div>`).join('')}</div></div>`)});
if($('#atalhos'))$('#atalhos').onclick=e=>{const n=e.target.dataset.n;if(n==null)return;CAT.forEach((_,i)=>{$('#c'+i).hidden=i!=n;$(`[data-n="${i}"]`).setAttribute('aria-pressed',i==n)})};
const P=CONFIG.promo;
if($('#promo')&&(location.search.includes('previa')||!Object.values(P).join().includes('[PREENCHER]'))){for(const k in P)$('#'+k).textContent=P[k];$('#querPromo').href=zap('Olá! Quero a promoção: '+P.oferta);$('#promo').hidden=false}
const HORAS=['Fechado','09:00–20:00','09:00–20:00','09:00–20:00','09:00–20:00','09:00–18:00','09:00–12:00'];
function horario(){const d=new Date(),n=d.toLocaleDateString('pt-BR',{weekday:'long'});document.querySelectorAll('.hoje').forEach(e=>e.textContent=`Hoje, ${n}: ${HORAS[d.getDay()]}`)}
let querMapa=false;
const mapa=()=>{querMapa=true;$('#mapa').innerHTML='<iframe title="Mapa da Gráfica 360 Graus" loading="lazy" src="https://www.google.com/maps?q=Gr%C3%A1fica+360+Graus+em+Santos&ll=-23.9687125,-46.3520617&z=18&output=embed"></iframe>'};
const botaoMapa=$('#mapa').innerHTML;
let ga=false;
function aplicar(c){if(c.mapa)mapa();else if(querMapa){$('#mapa').innerHTML=botaoMapa;querMapa=false}if(c.stats&&!ga&&CONFIG.ga4.startsWith('G-')){ga=true;const s=document.createElement('script');s.src='https://www.googletagmanager.com/gtag/js?id='+CONFIG.ga4;document.head.append(s);window.dataLayer=[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',CONFIG.ga4)}}
function limpar(){try{localStorage.removeItem('consent')}catch{}try{document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>n.startsWith('_ga')).forEach(n=>{const h=location.hostname.split('.');['',...h.map((_,i)=>';domain=.'+h.slice(i).join('.'))].forEach(d=>document.cookie=`${n}=;max-age=0;path=/${d}`)})}catch{}}
let atual=ler();
function salvar(c){const revogou=ga&&!c.stats;limpar();atual=c;try{localStorage.setItem('consent',JSON.stringify(c))}catch{}$('#aviso')?.remove();fechar();if(revogou)location.reload();else aplicar(c)}
function fechar(){document.querySelectorAll('dialog[open]').forEach(d=>d.close())}
const url=h=>{try{history.replaceState(null,'',h||location.pathname+location.search)}catch{}};
function ir(id){fechar();const d=document.getElementById('p-'+id);if(d){if(id==='cookies'){$('#cs').checked=!!atual?.stats;$('#cm').checked=!!atual?.mapa}horario();d.showModal();d.scrollTop=0;url('#'+id)}else{const a=document.getElementById(id);if(a){a.scrollIntoView();a.focus({preventScroll:true})}url('')}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();ir(a.getAttribute('href').slice(1))}else if(e.target.closest('.x')){fechar();url('')}else if(e.target.id==='verMapa'){salvar_mapa()}});
function salvar_mapa(){atual={stats:false,...atual,mapa:true};try{localStorage.setItem('consent',JSON.stringify(atual))}catch{}$('#aviso')?.remove();mapa()}
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('cancel',()=>url('')));
addEventListener('hashchange',()=>ir(location.hash.slice(1)));
function aviso(){document.body.insertAdjacentHTML('beforeend','<section id="aviso" aria-label="Aviso de cookies"><p>Usamos recursos do Google para estatísticas e mapa, só se você permitir.</p><div><button class="btn" id="sim">Aceitar</button><button class="btn" id="nao">Recusar</button><a class="btn" href="#cookies">Personalizar</a></div></section>');$('#sim').onclick=()=>salvar({stats:true,mapa:true});$('#nao').onclick=()=>salvar({stats:false,mapa:false})}
$('#ct').onclick=()=>salvar({stats:true,mapa:true});$('#cn').onclick=()=>salvar({stats:false,mapa:false});$('#cg').onclick=()=>salvar({stats:$('#cs').checked,mapa:$('#cm').checked});
atual?aplicar(atual):aviso();horario();
$('#apagar').onclick=()=>{limpar();atual=null;aplicar({});$('#status').textContent='Preferências apagadas deste aparelho.'};
$('#form').onsubmit=e=>{e.preventDefault();open(zap(`Olá! Sou ${$('#nome').value}. Contato: ${$('#fone').value}. Pedido: ${$('#pedido').value}. Promoções: ${$('#mkt').checked?'aceito':'não aceito'}.`),'_blank','noopener')};
if(location.hash)ir(location.hash.slice(1));
addEventListener('load',()=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('.palco')?.classList.add('tem3d')});

$('#ano').textContent=new Date().getFullYear();
