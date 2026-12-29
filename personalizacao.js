(()=>{let pronto=null,carregado=false,abasProntas=false;
const precisa=()=>{const a=typeof ap!=='undefined'?ap:{};if(a.pastaTema)return true;try{if(note&&note.pages.some(p=>p.pautaEstilo))return true}catch(e){}try{if(typeof tree!=='undefined'&&tree.some(n=>n.pers&&n.pers.manual))return true}catch(e){}return /^letra-/.test(a.fonte||'')||/^pers:/.test(a.efeito||'')||a.efeitoTitulo||a.efeitoCapa||/^(em|cp|mo|fi|pa)-/.test(a.emblema||'')||/^(cp|mo|fi|pa)-/.test(a.capa||'')||a.moldura||a.fita||a.pauta||(a.ades||[]).some(x=>/^ad-/.test(x.e||''))};
const estilo=document.createElement('style');estilo.id='pers-estilo';
estilo.textContent='#gcats{display:flex;gap:6px;overflow-x:auto;flex:none;padding-bottom:2px}#gcats button{flex:none}#gmais{grid-column:1/-1;padding:12px}';
document.head.append(estilo);
for(const k of['efeitoTitulo','efeitoCapa','moldura','fita','pauta','pautaManual','temaNome','pastaTema','pastaTipo'])if(typeof chaves!=='undefined'&&!chaves.includes(k))chaves.push(k);
[...document.querySelectorAll('#tm h3')].forEach(h=>{if(h.textContent=='Letra'){h.hidden=true;if(h.nextElementSibling)h.nextElementSibling.hidden=true}});
let assinatura='',previaEl=null;
function dividirCamadas(txt){const partes=[];let prof=0,aspas='',ini=0;
 for(let i=0;i<txt.length;i++){const ch=txt[i];
  if(aspas){if(ch===aspas)aspas=''}
  else if(ch==='"'||ch==="'")aspas=ch;
  else if(ch==='(')prof++;else if(ch===')')prof--;
  else if(ch===','&&prof===0){partes.push(txt.slice(ini,i).trim());ini=i+1}}
 partes.push(txt.slice(ini).trim());return partes.filter(Boolean)}
function fundoEfeitoCapa(ec){const img=ec.css['background-image'];
 if(!img||img==='none')return'none';
 const imgs=dividirCamadas(img),tams=dividirCamadas(ec.css['background-size']||'auto'),
  poss=dividirCamadas(ec.css['background-position']||'center');
 return imgs.map((im,i)=>im+' '+(poss[i]||poss[poss.length-1])+'/'+(tams[i]||tams[tams.length-1])).join(',')}
function previa(){const gal=document.getElementById('gal');if(!gal)return;
 if(!previaEl){previaEl=document.createElement('div');previaEl.id='pers-prev';
  previaEl.style.cssText='flex:none;display:flex;gap:12px;align-items:center;padding:8px 10px;border:1px solid var(--bd);border-radius:14px;background:linear-gradient(150deg,color-mix(in srgb,var(--g1) 22%,var(--bg)),var(--bg))';
  previaEl.innerHTML='<div id="gp-livro" style="position:relative;flex:none;width:44px;height:58px;border-radius:4px 9px 9px 4px;background:linear-gradient(var(--gd,160deg),var(--g1),var(--gm,var(--g2)),var(--g2));box-shadow:inset 5px 0 #0003,0 3px 8px #0003;overflow:hidden"><i id="gp-capa" style="position:absolute;inset:0"></i><i id="gp-fita" style="position:absolute;top:0;right:18%;width:10px;height:26px"></i><span id="gp-emb" style="position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);width:26px;height:26px"></span><span id="gp-ades" style="position:absolute;right:1px;bottom:1px;width:20px;height:20px"></span></div><div style="min-width:0;flex:1"><div id="gp-titulo" style="font-size:20px;font-weight:800;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Meu Caderno</div><div id="gp-chuva" style="display:flex;gap:4px;height:22px;align-items:center"></div><div id="gp-pauta" style="height:34px;border-radius:4px;background:#fff"></div><small style="opacity:.65">Prévia do que você escolheu</small></div>';
  const topo=gal.querySelector('.gtopo');if(topo)topo.after(previaEl);else gal.prepend(previaEl)}
 previaEl.style.background=[(typeof PAD!=='undefined'&&PAD[ap.pat])||'',(window.CENAS&&window.CENAS[ap.cena])||''].filter(Boolean).join(',')+(PAD[ap.pat]||ap.cena?',':'')+'linear-gradient(var(--gd,160deg),color-mix(in srgb,var(--g1) 22%,var(--bg)),color-mix(in srgb,var(--gm,var(--g2)) 18%,var(--bg)),var(--bg))';
 const adesEl=previaEl.querySelector('#gp-ades'),ultAdes=(ap.ades||[]).at(-1);
 if(adesEl)adesEl.innerHTML=ultAdes&&typeof FIG!=='undefined'&&FIG[ultAdes.e]?figura(ultAdes.e):'';
 const livro=previaEl.querySelector('#gp-livro'),capaEl=previaEl.querySelector('#gp-capa'),
  fitaEl=previaEl.querySelector('#gp-fita'),embEl=previaEl.querySelector('#gp-emb'),
  titEl=previaEl.querySelector('#gp-titulo'),chuvaEl=previaEl.querySelector('#gp-chuva'),pautaEl=previaEl.querySelector('#gp-pauta');
 const classicas={listras:'repeating-linear-gradient(45deg,#ffffff2e 0 6px,transparent 6px 14px)',bolas:'radial-gradient(#ffffff66 22%,transparent 25%) 0 0/16px 16px',xadrez:'repeating-linear-gradient(0deg,#ffffff24 0 8px,transparent 8px 16px),repeating-linear-gradient(90deg,#ffffff24 0 8px,transparent 8px 16px)',estrela:'radial-gradient(circle at 50% 38%,#ffe27a 0 9px,transparent 10px)',cruz:'linear-gradient(#ffe27a,#ffe27a) 50% 30%/6px 22px no-repeat,linear-gradient(#ffe27a,#ffe27a) 50% 34%/18px 6px no-repeat'};
 let fundoCapa=classicas[ap.capa]||'',extraCapa='';
 if(carregado){const ec=ap.efeitoCapa&&PERS_EFEITOS.buscar(ap.efeitoCapa);
  if(ec){fundoCapa=fundoEfeitoCapa(ec);extraCapa=Object.entries(ec.extra||{}).map(([k,v])=>k+':'+v).join(';')}
  else{const cp=PERS_EXTRAS.find(x=>x.tipo=='capa'&&x.id===ap.capa);if(cp)fundoCapa=cp.css}}
 capaEl.style.background=fundoCapa;
 const mo=carregado&&PERS_EXTRAS.find(x=>x.tipo=='moldura'&&x.id===ap.moldura);
 livro.style.cssText='position:relative;flex:none;width:44px;height:58px;border-radius:4px 9px 9px 4px;background:linear-gradient(var(--gd,160deg),var(--g1),var(--gm,var(--g2)),var(--g2));box-shadow:inset 5px 0 #0003,0 3px 8px #0003;overflow:hidden'+(mo?';'+mo.css:'')+(extraCapa?';'+extraCapa:'');
 const fi=carregado&&PERS_EXTRAS.find(x=>x.tipo=='fita'&&x.id===ap.fita);
 fitaEl.style.cssText='position:absolute;top:0;right:18%;width:10px;height:26px;'+(fi?fi.css:'display:none');
 embEl.innerHTML=ap.emblema&&typeof FIG!=='undefined'&&FIG[ap.emblema]?figura(ap.emblema):'';
 titEl.removeAttribute('style');titEl.style.cssText='font-size:17px;font-weight:800;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
 titEl.textContent=ap.titulo||'Meu Caderno';
 if(carregado){const lt=PERS_LETRAS.buscar(ap.fonte);
  if(lt)for(const[k,v]of Object.entries(lt.css))titEl.style.setProperty(k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase()),String(v));
  const et=ap.efeitoTitulo&&PERS_EFEITOS.buscar(ap.efeitoTitulo);
  if(et)for(const[k,v]of Object.entries(et.css))titEl.style.setProperty(k,String(v))}
 let chuvaHtml='';
 if(ap.efeito){if(String(ap.efeito).startsWith('pers:')&&carregado){const e=PERS_EFEITOS.buscar(ap.efeito);if(e)chuvaHtml=PERS_EFEITOS.svgDe(e).repeat(5)}
  else{const f=String(ap.efeito).split(':')[0];if(typeof FIG!=='undefined'&&FIG[f])chuvaHtml=figura(f).repeat(5)}}
 chuvaEl.innerHTML=chuvaHtml;
 const pa=carregado&&ap.pautaManual&&PERS_EXTRAS.find(x=>x.tipo=='pauta'&&x.id===ap.pauta);
 pautaEl.style.background=pa?pa.css:'repeating-linear-gradient(0deg,transparent 0 10px,#94a3b866 10px 11px)';pautaEl.style.backgroundColor='#fff';pautaEl.style.backgroundPosition=Array(Math.max(1,((pa?pa.css:'').match(/gradient\(|url\(/g)||[]).length)).fill('0 -24px').join(',');
 chuvaEl.querySelectorAll('svg').forEach(s2=>{s2.style.width='18px';s2.style.height='18px'})}
function aplicarExtras(){if(!carregado){previa();return}const sig=JSON.stringify([ap.fonte,ap.efeito,ap.efeitoTitulo,ap.efeitoCapa,ap.capa,ap.moldura,ap.fita]);
 if(sig!==assinatura){assinatura=sig;document.body.dataset.moldura=ap.moldura||'';document.body.dataset.fita=ap.fita||'';
  const regras=['#grid .art{position:relative}','body[data-fita]:not([data-fita=""]) #grid .livro:after{content:"";position:absolute;top:0;right:12%;width:16px;height:44px;pointer-events:none;z-index:3}'];
  for(const x of PERS_EXTRAS){if(x.tipo=='capa'&&ap.capa===x.id)regras.push(`body[data-capa="${x.id}"] #grid .livro:before{background:${x.css}}`);
   else if(x.tipo=='moldura'&&ap.moldura===x.id)regras.push(`body[data-moldura="${x.id}"] #grid .livro{${x.css}}`);
   else if(x.tipo=='fita'&&ap.fita===x.id)regras.push(`body[data-fita="${x.id}"] #grid .livro:after{${x.css}}`)}
  estilo.textContent='#gcats{display:flex;gap:6px;overflow-x:auto;flex:none;padding-bottom:2px}#gcats button{flex:none}#gmais{grid-column:1/-1;padding:12px}\n'+regras.join('\n')}
 window.PERS_EFEITOS?.reaplicar({ap});previa()}
let tentouPers=0;
const enfeitar0=enfeitar;enfeitar=()=>{enfeitar0();if(carregado)aplicarExtras();else{previa();if(precisa()&&Date.now()-tentouPers>4000){tentouPers=Date.now();carregar().then(()=>{if(carregado)enfeitar()})}}};
function abas(){const A=window.ABAS;if(!A||abasProntas)return;abasProntas=true;const bc=t=>PERS.baseContraste(t);
 const efeitos0=A.Efeitos,emblemas0=A.Emblemas;
 A.Efeitos=()=>[...efeitos0(),...PERS_EFEITOS.lista.filter(e=>e.tipo=='chuva').map(e=>{const svg=PERS_EFEITOS.svgDe(e);return{n:e.nome,cat:'Chuva nova',svg,fundo:bc(svg).grad,on:ap.efeito=='pers:'+e.id,f:()=>ap.efeito='pers:'+e.id}})];
 A.Emblemas=()=>[...emblemas0().map(i=>({...i,cat:'Os de sempre'})),...PERS_EMBLEMAS.map(e=>({n:e.nome,cat:e.categoria,fig:e.id,fundo:bc(e.svg).grad,on:ap.emblema==e.id,f:()=>ap.emblema=e.id}))];
 A.Letras=()=>[['Padrão','Padrão'],['Fofa','Fofa'],['Manuscrita','Manuscrita'],['Clássica','Clássica'],['Máquina','Máquina'],['Medieval','Medieval']].map(([n,v])=>({n,cat:'As de sempre',texto:'Aa',estilo:{fontFamily:(typeof FONTE!=='undefined'&&FONTE[v])||'sans-serif',backgroundColor:'#1e293b',color:'#f8fafc'},on:(ap.fonte||'Padrão')==v,f:()=>ap.fonte=v}))
  .concat(PERS_LETRAS.lista.map(l=>({n:l.nome,cat:l.categoria,texto:'Aa',estilo:{...l.css,backgroundColor:'#1e293b',color:'#f8fafc'},on:ap.fonte==l.id,f:()=>ap.fonte=l.id})));
 A['Título']=()=>[{n:'Nenhum',cat:'Título',texto:'Título',on:!ap.efeitoTitulo,f:()=>ap.efeitoTitulo=''},...PERS_EFEITOS.lista.filter(e=>e.tipo=='titulo').map(e=>{const b=bc(JSON.stringify(e.css));return{n:e.nome,cat:e.categoria,texto:'Título',estilo:{...e.css,...(e.css['background-clip']?{}:{backgroundColor:b.base}),color:e.css.color||b.fg},on:ap.efeitoTitulo==e.id,f:()=>ap.efeitoTitulo=e.id}})];
 A['Efeito de capa']=()=>[{n:'A que escolhi',cat:'Capa',texto:'—',on:!ap.efeitoCapa,f:()=>ap.efeitoCapa=''},...PERS_EFEITOS.lista.filter(e=>e.tipo=='capa').map(e=>({n:e.nome,cat:e.categoria,fundo:e.css['background-image'],tam:e.css['background-size'],pos:e.css['background-position'],css:Object.entries(e.extra||{}).map(([k,v])=>k+':'+v).join(';')+';background-color:'+bc(JSON.stringify(e.css)+JSON.stringify(e.extra||{})).base,capa:1,on:ap.efeitoCapa==e.id,f:()=>{ap.efeitoCapa=e.id;ap.capa=''}}))];
 A.Adesivos=()=>PERS_ADESIVOS.map(e=>({n:e.nome,cat:e.categoria,fig:e.id,fundo:bc(e.svg).grad,on:false,f:()=>{const l=ap.ades||(ap.ades=[]);if(l.length>=20)return warn('Limite de 20 adesivos.');l.push({e:e.id,x:.08+(l.length*.17)%.75,y:.5+(l.length%4)*.07})}}));
 const extra=(tipo,pegar,por)=>()=>PERS_EXTRAS.filter(x=>x.tipo==tipo).map(x=>{const b=bc(x.css);return{n:x.nome,cat:x.categoria,fundo:tipo=='capa'?x.css+','+b.grad:tipo=='pauta'?x.css:b.grad,css:tipo=='fita'?x.css+';box-shadow:inset 0 0 0 2px #00000040':tipo=='moldura'&&!/box-shadow|outline/.test(x.css)?x.css+';box-shadow:inset 0 0 0 2px '+b.fg+'88':x.css,on:pegar()==x.id,f:()=>por(x.id)}});
 const classicasMini={listras:'repeating-linear-gradient(45deg,#ffffff2e 0 6px,transparent 6px 14px)',bolas:'radial-gradient(#ffffff66 22%,transparent 25%) 0 0/16px 16px',xadrez:'repeating-linear-gradient(0deg,#ffffff24 0 8px,transparent 8px 16px),repeating-linear-gradient(90deg,#ffffff24 0 8px,transparent 8px 16px)',estrela:'radial-gradient(circle at 50% 38%,#ffe27a 0 9px,transparent 10px)',cruz:'linear-gradient(#ffe27a,#ffe27a) 50% 30%/6px 22px no-repeat,linear-gradient(#ffe27a,#ffe27a) 50% 34%/18px 6px no-repeat'};
 A.Capas=()=>[['Clássica',''],['Listras','listras'],['Bolinhas','bolas'],['Estrela','estrela'],['Xadrez','xadrez'],['Cruz','cruz']].map(([n,v])=>({n,cat:'As de sempre',fundo:(classicasMini[v]||'linear-gradient(150deg,#64748b,#334155)')+','+bc(classicasMini[v]||'').grad,on:(ap.capa||'')==v,f:()=>{ap.capa=v;ap.efeitoCapa=''}}))
  .concat(extra('capa',()=>ap.capa,v=>{ap.capa=v;ap.efeitoCapa=''})());
 A.Molduras=()=>[{n:'Nenhuma',cat:'Molduras',texto:'—',on:!ap.moldura,f:()=>ap.moldura=''},...extra('moldura',()=>ap.moldura,v=>ap.moldura=v)()];
 A.Fitas=()=>[{n:'Nenhuma',cat:'Fitas e marcadores',texto:'—',on:!ap.fita,f:()=>ap.fita=''},...extra('fita',()=>ap.fita,v=>ap.fita=v)()];
 A.Pautas=()=>[{n:'Padrão da folha',cat:'Pautas e folhas',fundo:'repeating-linear-gradient(0deg,transparent 0 10px,#94a3b8 10px 11px)',on:!ap.pautaManual,f:()=>{ap.pauta='';ap.pautaManual=0;ap.pautaSeq=(ap.pautaSeq||0)+1}},...extra('pauta',()=>ap.pautaManual?ap.pauta:'',v=>{ap.pauta=v;ap.pautaManual=1;ap.pautaSeq=(ap.pautaSeq||0)+1})()]}
function carregar(){if(pronto)return pronto;
 pronto=Promise.all(['pers-letras.js','pers-emblemas.js'].map(src=>new Promise((ok,erro)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=erro;document.head.append(s)})))
 .then(()=>{carregado=true;PERS.registrarFIG(FIG);abas();enfeitar();try{if(note)draw()}catch(e){}})
 .catch(()=>{pronto=null;warn('Não consegui carregar a personalização agora. Confira a internet e tente de novo.')});
 return pronto}
window.__persCarregar=carregar;
const tm=$('tm'),abre=[...tm.querySelectorAll('button')].find(b=>b.textContent.startsWith('Abrir galeria'));
async function abrirAba(nome){await carregar();tm.close();abre?.click();const b=[...document.querySelectorAll('#gabas button')].find(x=>x.textContent==nome);b?.click()}
const sec=document.createElement('div');sec.className='chips';
['Letras','Adesivos','Capas','Molduras','Fitas','Pautas'].forEach(nome=>sec.append(btn(nome,()=>abrirAba(nome))));
const h=document.createElement('h3');h.textContent='Personalização';tm.append(h,sec);
window.__persEstado=()=>carregado;
setTimeout(()=>{const sc=document.createElement('script');sc.src='pastas-pers.js';document.head.append(sc)},0);
if(precisa())carregar();})();
