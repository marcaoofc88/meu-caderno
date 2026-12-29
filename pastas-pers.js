/* Pastas personalizaveis (28/12 19h58, revisado 20h29): arquivo proprio
   carregado logo apos a abertura pela cola de personalizacao.
   Correcoes 20h29: previa fiel (mesma pintura da grade), entrada discreta
   no menu dos tres pontinhos, tipos de pasta, cores com nome em pt-BR,
   busca + galeria fatiada para nao virar bagunca. */
(()=>{const carregado=()=>window.__persEstado?.();
const TIPOS=[['classica','Clássica'],['aba-lateral','Aba lateral'],['fichario','Fichário'],['envelope','Envelope'],['elastico','Com elástico'],['vidro','Vidro'],['couro','Couro'],['neon','Neon'],['bolso','Com bolso'],['caixa','Caixa arquivo']];
const cssPasta=document.createElement('style');cssPasta.textContent=`
#grid .pasta{position:relative}
#grid .pasta.pers:after{background:var(--pcapa,none),linear-gradient(var(--gd,160deg),var(--pc1),var(--pcm),var(--pc2))}
#grid .pasta .pemb{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:34%;aspect-ratio:1;z-index:2;pointer-events:none}
#grid .pasta .pemb .fig{width:100%;height:100%}
#grid .pasta .pfita{position:absolute;top:14%;right:14%;width:14px;height:44%;z-index:2;pointer-events:none}
#grid .pasta .ptipo{position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit}
#grid .pasta[data-tipo=aba-lateral]:before{clip-path:polygon(0 0,58% 0,68% 14%,100% 14%,100% 100%,0 100%)}
#grid .pasta[data-tipo=aba-lateral] i{left:8%;right:44%}
#grid .pasta[data-tipo=aba-lateral] .ptipo{background:linear-gradient(90deg,#00000038 0 9%,transparent 9%)}
#grid .pasta[data-tipo=fichario] i{left:22%;right:8%}
#grid .pasta[data-tipo=fichario] .ptipo{background:radial-gradient(circle at 9% 30%,#f8fafc 0 4px,#64748b 4.5px 6px,transparent 6.5px),radial-gradient(circle at 9% 55%,#f8fafc 0 4px,#64748b 4.5px 6px,transparent 6.5px),radial-gradient(circle at 9% 80%,#f8fafc 0 4px,#64748b 4.5px 6px,transparent 6.5px),linear-gradient(90deg,#00000040 0 16%,#ffffff33 16% 18%,transparent 18%)}
#grid .pasta[data-tipo=envelope] .ptipo{background:linear-gradient(155deg,transparent 49.4%,#00000030 49.4% 50.6%,transparent 50.6%),linear-gradient(-155deg,transparent 49.4%,#00000030 49.4% 50.6%,transparent 50.6%),radial-gradient(circle at 50% 52%,#ffffffd9 0 9px,#00000022 10px 11px,transparent 12px)}
#grid .pasta[data-tipo=elastico] .ptipo{background:linear-gradient(90deg,transparent 76%,#111827cc 76% 82%,#ffffff55 82% 84%,#111827cc 84% 88%,transparent 88%)}
#grid .pasta[data-tipo=vidro]:after{opacity:.72}
#grid .pasta[data-tipo=vidro] i{background:#ffffffb8}
#grid .pasta[data-tipo=vidro] .ptipo{background:linear-gradient(125deg,#ffffff70 0 18%,transparent 42%),linear-gradient(180deg,#ffffff40,transparent 55%);box-shadow:inset 0 0 0 2px #ffffff99,inset 0 0 22px #ffffff55;border-radius:12px}
#grid .pasta[data-tipo=couro] .ptipo{background:repeating-linear-gradient(35deg,#00000014 0 3px,transparent 3px 7px),repeating-linear-gradient(-35deg,#ffffff10 0 3px,transparent 3px 7px);box-shadow:inset 0 0 0 3px #00000030,inset 0 0 0 6px transparent;outline:2px dashed #fde68a99;outline-offset:-9px;border-radius:12px}
#grid .pasta[data-tipo=neon]{filter:drop-shadow(0 0 7px var(--pc1))}
#grid .pasta[data-tipo=neon] .ptipo{box-shadow:inset 0 0 0 2.5px var(--pc1),inset 0 0 16px var(--pc1);border-radius:12px}
#grid .pasta[data-tipo=bolso] .ptipo{background:linear-gradient(180deg,transparent 58%,#0000002e 58%);clip-path:polygon(6% 58%,94% 58%,88% 97%,12% 97%);box-shadow:inset 0 3px 0 #ffffff66}
#grid .pasta[data-tipo=caixa] .ptipo{background:linear-gradient(180deg,#00000030 0 22%,#ffffff40 22% 24%,transparent 24%),linear-gradient(90deg,transparent 44%,#ffffff59 44% 56%,transparent 56%)}
.lista #grid .pasta.pers{background:linear-gradient(var(--gd,160deg),var(--pc1),var(--pcm),var(--pc2))}
#pprev{border-radius:16px;margin:8px 0;padding:14px 10px 10px;text-align:center;background:linear-gradient(var(--gd,160deg),color-mix(in srgb,var(--g1) 20%,var(--bg)),var(--bg));border:1px solid var(--bd)}
#pprev .pasta{position:relative;width:148px;aspect-ratio:5/4;margin:0 auto}
#pprev .pasta:before{content:"";position:absolute;inset:6% 0 0;background:color-mix(in srgb,var(--c) 76%,#000);border-radius:11px;clip-path:polygon(0 0,40% 0,50% 14%,100% 14%,100% 100%,0 100%)}
#pprev .pasta:after{content:"";position:absolute;left:0;right:0;bottom:0;top:34%;border-radius:9px 9px 12px 12px;background:var(--pcapa,none),linear-gradient(var(--gd,160deg),var(--pc1),var(--pcm),var(--pc2));box-shadow:0 4px 10px #0003,inset 0 1px #fff8}
#pprev .pasta i{position:absolute;left:10%;right:10%;top:22%;height:40%;background:#fff;border-radius:5px;transform:rotate(-2deg);z-index:1}
#pprev .pasta .pemb{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:34%;aspect-ratio:1;z-index:2;pointer-events:none}
#pprev .pasta .pemb .fig{width:100%;height:100%}
#pprev .pasta .pfita{position:absolute;top:14%;right:14%;width:14px;height:44%;z-index:2;pointer-events:none}
#pprev .pasta .ptipo{position:absolute;inset:0;z-index:1;pointer-events:none}
#pprev b{display:block;margin-top:8px}
#pprev small{opacity:.65}
#pbusca{width:100%;margin:6px 0}
#pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;overflow:auto;max-height:36vh}
#pgrid button{min-height:64px;white-space:normal;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
#pgrid button.sel{border:3px solid var(--g2)}
#pgrid .fig{width:34px;height:34px}
#pgrid .pmini{position:relative;width:52px;aspect-ratio:5/4;display:block}
#pgrid .pmini:before{content:"";position:absolute;inset:6% 0 0;background:color-mix(in srgb,var(--c,#64748b) 76%,#000);border-radius:6px;clip-path:polygon(0 0,40% 0,50% 14%,100% 14%,100% 100%,0 100%)}
#pgrid .pmini:after{content:"";position:absolute;left:0;right:0;bottom:0;top:34%;border-radius:5px 5px 7px 7px;background:linear-gradient(160deg,var(--pc1,#94a3b8),var(--pcm,#64748b),var(--pc2,#475569))}
#pgrid .pmini i{position:absolute;left:10%;right:10%;top:22%;height:40%;background:#fff;border-radius:3px;transform:rotate(-2deg);z-index:1}
#pgrid .pmini .ptipo{position:absolute;inset:0;z-index:1}
#pmais{grid-column:1/-1;padding:12px}`;
document.head.append(cssPasta);
/* tipos de pasta tambem na previa e nas miniaturas: mesmas regras do grid */
const regrasTipo=[...cssPasta.sheet.cssRules].filter(r=>r.selectorText&&r.selectorText.includes('[data-tipo='));
const cssTipo=document.createElement('style');
cssTipo.textContent=regrasTipo.map(r=>r.cssText.replaceAll('#grid .pasta','#pprev .pasta').replaceAll('#grid .pasta','#pprev .pasta')).join('\n')
 +'\n'+regrasTipo.map(r=>r.cssText.replaceAll('#grid .pasta','#pgrid .pmini')).join('\n');
document.head.append(cssTipo);
const classicasP={listras:'repeating-linear-gradient(45deg,#ffffff2e 0 6px,transparent 6px 14px)',bolas:'radial-gradient(#ffffff66 22%,transparent 25%) 0 0/16px 16px',xadrez:'repeating-linear-gradient(0deg,#ffffff24 0 8px,transparent 8px 16px),repeating-linear-gradient(90deg,#ffffff24 0 8px,transparent 8px 16px)',estrela:'radial-gradient(circle at 50% 38%,#ffe27a 0 9px,transparent 10px)',cruz:'linear-gradient(#ffe27a,#ffe27a) 50% 30%/6px 22px no-repeat,linear-gradient(#ffe27a,#ffe27a) 50% 34%/18px 6px no-repeat'};
const NOMES_CLASSICAS={listras:'Listras',bolas:'Bolinhas',xadrez:'Xadrez',estrela:'Estrela',cruz:'Cruz'};
/* cores com nome, organizadas por familia (nunca codigo para o usuario) */
const CORES_PASTA=[
 ['Verdes',[['Verde floresta','#14532d'],['Verde bandeira','#15803d'],['Verde menta','#0f766e'],['Verde limão','#65a30d'],['Verde musgo','#3f6212'],['Verde água','#0d9488']]],
 ['Azuis',[['Azul royal','#1d4ed8'],['Azul céu','#0284c7'],['Azul turquesa','#0891b2'],['Azul marinho','#1e3a8a'],['Azul petróleo','#155e75'],['Azul gelo','#38bdf8']]],
 ['Roxos e rosas',[['Roxo violeta','#7c3aed'],['Roxo uva','#581c87'],['Lilás','#a78bfa'],['Rosa choque','#db2777'],['Rosa claro','#f472b6'],['Magenta','#c026d3']]],
 ['Quentes',[['Vermelho vivo','#dc2626'],['Vermelho vinho','#7f1d1d'],['Laranja forte','#ea580c'],['Laranja suave','#f97316'],['Amarelo ouro','#ca8a04'],['Âmbar','#d97706']]],
 ['Neutros e terra',[['Grafite','#334155'],['Preto suave','#111827'],['Cinza pedra','#475569'],['Marrom couro','#78350f'],['Terracota','#9a3412'],['Areia','#b45309']]]];
function tipoDoTema(){
 if(ap.pastaTipo&&TIPOS.some(([t])=>t==ap.pastaTipo))return ap.pastaTipo;
 const mo=ap.moldura||'';
 if(mo.startsWith('mo-neon'))return'neon';
 if(mo=='mo-couro')return'couro';
 if(mo=='mo-vidro')return'vidro';
 const base=(ap.temaNome||'')+'|'+(ap.capa||'')+'|'+(ap.emblema||'')+'|'+(ap.g||[]).join(',');
 let h=0;for(const ch of base)h=(h*31+ch.charCodeAt(0))>>>0;
 return TIPOS[h%TIPOS.length][0]}
function estiloPasta(n){
 if(n.pers&&n.pers.manual)return{...n.pers,manual:1};
 if(ap.pastaTema)return{tema:1,tipo:tipoDoTema(),capa:ap.capa,emblema:ap.emblema,moldura:ap.moldura,fita:ap.fita,efeitoTitulo:ap.efeitoTitulo,efeitoCapa:ap.efeitoCapa};
 return null}
function varsPasta(n,est){
 const dg=degradeAtual();
 if(est.manual&&est.cor)return[est.cor,misturaHex(est.cor,'#ffffff',.3),est.cor,misturaHex(est.cor,'#000000',.25)];
 if(est.manual)return[colorOf(n),misturaHex(colorOf(n),'#ffffff',.3),colorOf(n),misturaHex(colorOf(n),'#000000',.25)];
 return[dg.gm,dg.g[0],dg.gm,dg.g[1]]}
function capaCss(id){
 if(!id)return'none';
 if(classicasP[id])return classicasP[id];
 if(carregado()){const x=PERS_EXTRAS.find(x=>x.tipo=='capa'&&x.id===id);if(x)return x.css;
  const ec=PERS_EFEITOS.buscar(id);if(ec)return ec.css['background-image']+' '+(ec.css['background-position']||'center')+'/'+ec.css['background-size']}
 return'none'}
function extraCss(tipo,id){
 if(!id||!carregado())return'';
 const x=PERS_EXTRAS.find(x=>x.tipo==tipo&&x.id===id);return x?x.css:''}
function pintarNome(nome,est){
 if(!nome)return;nome.removeAttribute('style');
 if(est.fonte){const lt=carregado()&&PERS_LETRAS.buscar(est.fonte);
  if(lt)for(const[k,v]of Object.entries(lt.css))nome.style.setProperty(k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),String(v));
  else if(typeof FONTE!=='undefined'&&FONTE[est.fonte])nome.style.fontFamily=FONTE[est.fonte]}
 if(est.efeitoTitulo&&carregado()){const et=PERS_EFEITOS.buscar(est.efeitoTitulo);
  if(et)for(const[k,v]of Object.entries(et.css))nome.style.setProperty(k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),String(v))}}
/* UMA pintura so, usada na grade, nas fileirinhas e na previa: a previa
   nao tem como mostrar diferente do resultado. */
function pintarUmaPasta(el,n,est){
 const[c,pc1,pcm,pc2]=varsPasta(n,est);
 el.style.cssText='';
 el.style.setProperty('--c',c);el.style.setProperty('--pc1',pc1);
 el.style.setProperty('--pcm',pcm);el.style.setProperty('--pc2',pc2);
 el.style.setProperty('--pcapa',capaCss(est.capa||est.efeitoCapa));
 el.classList.add('pers');
 el.dataset.tipo=TIPOS.some(([t])=>t==est.tipo)?est.tipo:'classica';
 el.querySelectorAll('.pemb,.pfita,.ptipo').forEach(x=>x.remove());
 if(el.dataset.tipo!='classica'){const sp=document.createElement('span');sp.className='ptipo';el.append(sp)}
 if(est.emblema&&typeof FIG!=='undefined'&&FIG[est.emblema]){
  const sp=document.createElement('span');sp.className='pemb';sp.innerHTML=figura(est.emblema);el.append(sp)}
 const fi=extraCss('fita',est.fita);
 if(fi){const sp=document.createElement('span');sp.className='pfita';sp.style.cssText=fi;el.append(sp)}
 const mo=extraCss('moldura',est.moldura);
 if(mo)el.style.cssText+=';'+mo}
let pintandoPastas=false;
function pintarPastas(){
 if(pintandoPastas)return;pintandoPastas=true;
 try{
  document.querySelectorAll('#grid .it[data-t="f"]').forEach(d=>{
   const n=tree.find(x=>x.id==d.dataset.id);if(!n)return;
   const est=estiloPasta(n),el=d.querySelector('.pasta');
   if(est&&el){pintarUmaPasta(el,n,est);pintarNome(d.querySelector('.mt b'),est)}
   else if(el){el.classList.remove('pers');delete el.dataset.tipo;
    el.querySelectorAll('.pemb,.pfita,.ptipo').forEach(x=>x.remove())}});
 }finally{pintandoPastas=false}}
new MutationObserver(()=>pintarPastas()).observe(document.getElementById('grid'),{childList:true});
const enfeitarP=enfeitar;enfeitar=()=>{enfeitarP();pintarPastas()};
/* entrada discreta: Personalizar dentro do menu dos tres pontinhos */
document.addEventListener('click',e=>{
 const mais=e.target.closest?.('.mais');if(!mais)return;
 document.querySelectorAll('#acoes .pers-menu').forEach(x=>x.remove());
 const item=mais.closest('.it');if(!item||item.dataset.t!='f')return;
 const n=tree.find(x=>x.id==item.dataset.id);if(!n)return;
 setTimeout(()=>{
  const dlg=document.getElementById('acoes'),linha=dlg?.querySelector('.row');
  if(!linha||linha.querySelector('.pers-menu'))return;
  const b=btn('',()=>{},'pers-menu');
  b.innerHTML=(typeof ic!=='undefined'?ic('cor'):'')+' Personalizar';
  b.onclick=ev=>{ev.stopPropagation();dlg.close();abrirPasta(n)};
  linha.insertBefore(b,linha.children[1]||null)},0)},true);
/* dialogo de personalizar a pasta, com previa fiel */
const pdlg=document.createElement('dialog');pdlg.id='pasta-pers';
pdlg.innerHTML='<h3 id="ptit">Personalizar pasta</h3><div id="pprev"><div class="pasta"><i></i></div><b></b><small>Prévia de como a pasta fica</small></div><div class="chips" id="pcats"></div><input id="pbusca" placeholder="Buscar opção"><div id="pgrid"></div><div class="row" style="margin-top:10px"><button id="pvoltar">Voltar ao tema</button><button id="pfechar" class="pri">Pronto</button></div>';
document.body.append(pdlg);
let pastaAtual=null,pcat='Tipo',plimite=36;
function previaPasta(){
 if(!pastaAtual)return;
 const est=estiloPasta(pastaAtual)||{manual:1,cor:colorOf(pastaAtual),tipo:'classica'};
 const el=pdlg.querySelector('#pprev .pasta');
 pintarUmaPasta(el,pastaAtual,est);
 const b=pdlg.querySelector('#pprev b');b.textContent=pastaAtual.name;
 pintarNome(b,est)}
function opcoesPasta(){
 const n=pastaAtual,est=n.pers||{},atual=estiloPasta(n)||{};
 const set=(k,v)=>{if(!(n.pers&&n.pers.manual)){const vig=estiloPasta(n);
   n.pers={manual:1,...(vig&&vig.tema?{tipo:vig.tipo,capa:vig.capa,emblema:vig.emblema,moldura:vig.moldura,fita:vig.fita,efeitoTitulo:vig.efeitoTitulo,efeitoCapa:vig.efeitoCapa,cor:degradeAtual().gm}:{})}}
  n.pers={...n.pers,manual:1,[k]:v};saveTree();render();previaPasta();opcoesPasta()};
 const grade=pdlg.querySelector('#pgrid');grade.replaceChildren();
 const semAcento=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const q=semAcento(pdlg.querySelector('#pbusca').value||'');
 const itens=[];
 const item=(rotulo,sel,f,extra,cat)=>itens.push({rotulo,sel,f,extra,cat:cat||''});
 if(pcat=='Tipo'){
  const[c,pc1,pcm,pc2]=varsPasta(n,atual.manual||atual.tema?atual:{manual:1,cor:colorOf(n)});
  TIPOS.forEach(([t,nome])=>item(nome,(atual.tipo||'classica')==t,()=>set('tipo',t),
   `<span class="pmini" data-tipo="${t}" style="--c:${c};--pc1:${pc1};--pcm:${pcm};--pc2:${pc2}"><i></i>${t!='classica'?'<span class="ptipo"></span>':''}</span>`));
 }else if(pcat=='Cor'){
  for(const[fam,cores]of CORES_PASTA)for(const[nome,c]of cores)
   item(nome,est.cor==c,()=>set('cor',c),`<span style="width:38px;height:38px;border-radius:10px;background:${c};display:block"></span>`,fam);
  item('Outra cor',false,async()=>{const v=await pick(est.cor||colorOf(n));if(v)set('cor',v)},'','Personalizada');
 }else if(pcat=='Capa'){
  item('Sem desenho',!est.capa,()=>set('capa',''));
  Object.keys(classicasP).forEach(k=>item(NOMES_CLASSICAS[k],est.capa==k,()=>set('capa',k),
   `<span style="width:44px;height:34px;border-radius:8px;background:${classicasP[k]},linear-gradient(150deg,var(--g1),var(--g2));display:block"></span>`,'As de sempre'));
  if(carregado())PERS_EXTRAS.filter(x=>x.tipo=='capa').forEach(x=>
   item(x.nome,est.capa==x.id,()=>set('capa',x.id),
    `<span style="width:44px;height:34px;border-radius:8px;background:${x.css},linear-gradient(150deg,var(--g1),var(--g2));display:block"></span>`,x.categoria));
 }else if(pcat=='Emblema'){
  item('Nenhum',!est.emblema,()=>set('emblema',''));
  if(carregado())PERS_EMBLEMAS.forEach(e=>item(e.nome,est.emblema==e.id,()=>set('emblema',e.id),figura(e.id),e.categoria));
  else Object.keys(FIG).forEach(k=>item(k,est.emblema==k,()=>set('emblema',k),figura(k)));
 }else if(pcat=='Moldura'||pcat=='Fita'){
  const tipo=pcat.toLowerCase();
  item('Nenhuma',!est[tipo],()=>set(tipo,''));
  if(carregado())PERS_EXTRAS.filter(x=>x.tipo==tipo).forEach(x=>
   item(x.nome,est[tipo]==x.id,()=>set(tipo,x.id),
    `<span style="width:44px;height:34px;border-radius:8px;background:linear-gradient(150deg,#334155,#0f172a);display:block;${tipo=='fita'?'position:relative;':x.css}">${tipo=='fita'?`<span style="position:absolute;top:0;right:18%;width:12px;height:26px;${x.css}"></span>`:''}</span>`,x.categoria));
 }else if(pcat=='Título'){
  item('Nenhum',!est.efeitoTitulo,()=>set('efeitoTitulo',''));
  if(carregado())PERS_EFEITOS.lista.filter(e=>e.tipo=='titulo').forEach(e=>
   item(e.nome,est.efeitoTitulo==e.id,()=>set('efeitoTitulo',e.id),
    `<span style="font-weight:800;${Object.entries(e.css).map(([k,v])=>k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())+':'+v).join(';')}">Título</span>`,e.categoria));
 }else if(pcat=='Letra'){
  Object.keys(FONTE).forEach(k=>item(k,(est.fonte||'Padrão')==k,()=>set('fonte',k),
   `<span style="font-family:${FONTE[k]};font-size:20px">Aa</span>`,'As de sempre'));
  if(carregado())PERS_LETRAS.lista.forEach(l=>
   item(l.nome,est.fonte==l.id,()=>set('fonte',l.id),
    `<span style="font-size:20px;${Object.entries(l.css).map(([k,v])=>k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())+':'+v).join(';')}">Aa</span>`,l.categoria));
 }
 const filtrados=itens.filter(i=>semAcento(i.rotulo+' '+i.cat).includes(q));
 filtrados.slice(0,plimite).forEach(i=>{
  const b=btn('',i.f,i.sel?'sel':'');
  if(i.extra)b.innerHTML=i.extra;
  const sm=document.createElement('small');sm.textContent=i.rotulo;b.append(sm);
  if(i.cat){const ct=document.createElement('small');ct.style.opacity=.6;ct.textContent=i.cat;b.append(ct)}
  grade.append(b)});
 if(filtrados.length>plimite){
  const mais=btn('Mostrar mais ('+(filtrados.length-plimite)+' restantes)',()=>{plimite+=36;opcoesPasta()},'pri');
  mais.id='pmais';grade.append(mais)}
 if(!filtrados.length)grade.textContent='Nada encontrado com esse nome.'}
async function abrirPasta(n){
 pastaAtual=n;pcat='Tipo';plimite=36;
 pdlg.querySelector('#ptit').textContent='Personalizar pasta: '+n.name;
 pdlg.querySelector('#pbusca').value='';
 const cats=pdlg.querySelector('#pcats');cats.replaceChildren();
 ['Tipo','Cor','Capa','Emblema','Moldura','Fita','Título','Letra'].forEach(c=>{
  const b=btn(c,()=>{pcat=c;plimite=36;[...cats.children].forEach(x=>x.classList.toggle('on',x==b));opcoesPasta()},c==pcat?'on':'');
  cats.append(b)});
 previaPasta();opcoesPasta();pdlg.showModal();
 await window.__persCarregar();previaPasta();opcoesPasta()}
pdlg.querySelector('#pbusca').oninput=()=>{plimite=36;opcoesPasta()};
pdlg.querySelector('#pfechar').onclick=()=>pdlg.close();
pdlg.querySelector('#pvoltar').onclick=()=>{
 if(pastaAtual){delete pastaAtual.pers;saveTree();render();previaPasta();opcoesPasta()}};
pintarPastas();

})();
