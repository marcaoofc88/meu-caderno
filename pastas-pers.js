/* Pastas personalizaveis (28/12 19h58, revisado 20h29): arquivo proprio
   carregado logo apos a abertura pela cola de personalizacao.
   Correcoes 20h29: previa fiel (mesma pintura da grade), entrada discreta
   no menu dos tres pontinhos, tipos de pasta, cores com nome em pt-BR,
   busca + galeria fatiada para nao virar bagunca. */
(()=>{const carregado=()=>window.__persEstado?.();
const TIPOS=[['classica','Clássica'],['aba-lateral','Aba lateral'],['fichario','Fichário'],['envelope','Envelope'],['elastico','Com elástico'],['vidro','Vidro'],['couro','Couro'],['neon','Neon'],['bolso','Com bolso'],['caixa','Caixa arquivo']];
/* Cadernos (29/12): as mesmas opcoes da pasta, com tipos de capa de
   caderno equivalentes. Aba lateral vira Com aba, Fichario vira
   Argolas e Caixa arquivo (que nao e caderno) da lugar a Espiral. */
const TIPOS_CAD=[['classica','Clássica'],['espiral','Espiral'],['argolas','Argolas'],['elastico','Com elástico'],['vidro','Vidro'],['couro','Couro'],['neon','Neon'],['bolso','Com bolso'],['envelope','Envelope'],['aba','Com aba']];
const cssPasta=document.createElement('style');cssPasta.textContent=`
#grid .pasta{position:relative}
#grid .pasta.pers:after{background:var(--pcapa,none),linear-gradient(var(--gd,160deg),var(--pc1),var(--pcm),var(--pc2))}
/* Blindagem da frente da pasta (09h06): a fita do caderno ja mirou
   '#grid .art:after' e, com especificidade maior, apagava (display:none
   sem fita) ou encolhia (tirinha de 16px com fita) a frente da pasta na
   grade -- capa salva e previa certa, grade normal. Estas regras, mais
   especificas, garantem a frente da pasta (com ou sem personalizacao)
   igual a previa, aconteca o que acontecer com regras do caderno. */
body #grid .it .pasta:after{content:"";display:block;position:absolute;left:0;right:0;bottom:0;top:34%;width:auto;height:auto;clip-path:none}
body #grid .it .pasta:not(.pers):after{background:linear-gradient(165deg,color-mix(in srgb,var(--c) 78%,#fff),var(--c) 70%)}
body #grid .it .pasta.pers:after{background:var(--pcapa,none),linear-gradient(var(--gd,160deg),var(--pc1),var(--pcm),var(--pc2))}
#grid .pasta .pemb{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:34%;aspect-ratio:1;z-index:2;pointer-events:none}
#grid .pasta .pemb .fig{width:100%;height:100%}
#grid .pasta .pfita{position:absolute;top:14%;right:14%;width:9.5%;height:44%;z-index:2;pointer-events:none}
body[data-tinta=tema] #grid .pasta.pers{--c:var(--pc0)!important}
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
#pprev{border-radius:16px;margin:8px 0;padding:14px 10px 10px;text-align:center;background:linear-gradient(var(--gd,160deg),color-mix(in srgb,var(--g1) 20%,var(--bg)),var(--bg));border:1px solid var(--bd)}
#pprev .pasta{position:relative;width:124px;aspect-ratio:5/4;margin:0 auto;border:0;border-radius:12px;background:none}
#pprev .pasta:before{content:"";position:absolute;inset:6% 0 0;background:color-mix(in srgb,var(--c) 76%,#000);border-radius:11px;clip-path:polygon(0 0,40% 0,50% 14%,100% 14%,100% 100%,0 100%)}
#pprev .pasta:after{content:"";position:absolute;left:0;right:0;bottom:0;top:34%;border-radius:9px 9px 12px 12px;background:var(--pcapa,none),linear-gradient(var(--gd,160deg),var(--pc1),var(--pcm),var(--pc2));box-shadow:0 4px 10px #0003,inset 0 1px #fff8}
#pprev .pasta i{position:absolute;left:10%;right:10%;top:22%;height:40%;background:#fff;border-radius:5px;transform:rotate(-2deg);z-index:1}
#pprev .pasta .pemb{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:34%;aspect-ratio:1;z-index:2;pointer-events:none}
#pprev .pasta .pemb .fig{width:100%;height:100%}
#pprev .pasta .pfita{position:absolute;top:14%;right:14%;width:9.5%;height:44%;z-index:2;pointer-events:none}
#pprev .pasta .ptipo{position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit}
#pprev b{display:block;margin-top:8px;font-size:13px;line-height:1.25;font-weight:800}
#pprev small{opacity:.65}
#pbusca{width:100%;margin:6px 0}
#pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;overflow:auto;max-height:36vh}
#pgrid button{min-height:64px;white-space:normal;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
#pgrid button.sel{border:3px solid var(--g2)}
#pgrid .fig{width:34px;height:34px}
#pgrid .pbase{width:44px;height:34px;border-radius:8px;background:linear-gradient(150deg,#64748b,#334155);color:#fff;display:flex;align-items:center;justify-content:center}
#pgrid .pbase .fig{width:30px;height:30px}
#pgrid .pmini{position:relative;width:52px;aspect-ratio:5/4;display:block}
#pgrid .pmini:before{content:"";position:absolute;inset:6% 0 0;background:color-mix(in srgb,var(--c,#64748b) 76%,#000);border-radius:6px;clip-path:polygon(0 0,40% 0,50% 14%,100% 14%,100% 100%,0 100%)}
#pgrid .pmini:after{content:"";position:absolute;left:0;right:0;bottom:0;top:34%;border-radius:5px 5px 7px 7px;background:linear-gradient(160deg,var(--pc1,#94a3b8),var(--pcm,#64748b),var(--pc2,#475569))}
#pgrid .pmini i{position:absolute;left:10%;right:10%;top:22%;height:40%;background:#fff;border-radius:3px;transform:rotate(-2deg);z-index:1}
#pgrid .pmini:after{box-shadow:0 2px 6px #0006,inset 0 0 0 1px #00000033,inset 0 1px #fff8}
#pgrid .pmini .ptipo{position:absolute;inset:0;z-index:1}
#pmais{grid-column:1/-1;padding:12px}
/* Caderno personalizado: a pintura manual manda sobre as regras
   globais do tema (capa/moldura/fita de todos os cadernos). A capa
   desenhada vai num span proprio (.ccapa) e os pseudo-elementos sao
   blindados, senao a capa/fita global do tema vazava por cima. */
#grid .livro.pers-cad i{z-index:1}
body #grid .it .livro.pers-cad:before{content:"";background:none!important}
body #grid .it .livro.pers-cad:after{content:"";display:block;position:absolute;top:0;bottom:0;left:auto;right:11%;width:5px;height:auto;background:#0003!important;clip-path:none!important}
#grid .livro .ccapa{position:absolute;inset:0;border-radius:inherit;pointer-events:none}
#grid .livro .cemb{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:38%;aspect-ratio:1;z-index:2;pointer-events:none}
#grid .livro .cemb .fig{width:100%;height:100%}
#grid .livro .cfita{position:absolute;top:0;right:12%;width:16px;height:44px;z-index:3;pointer-events:none}
.lista #grid .livro .cfita{width:7px;height:20px}
#grid .livro .ctipo{position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit}
#grid .livro[data-tipo=espiral] .ctipo{background-image:radial-gradient(circle at 50% 50%,transparent 0 3.5px,#e5e7eb 4px 5.5px,#64748b 6px 7px,transparent 7.5px),linear-gradient(90deg,#00000038 0 13%,transparent 13%);background-size:15% 17%,100% 100%;background-repeat:repeat-y,no-repeat;background-position:0 4%,0 0}
#grid .livro[data-tipo=espiral] i{left:24%}
#grid .livro[data-tipo=argolas] i{left:26%}
#grid .livro[data-tipo=argolas] .ctipo{background:radial-gradient(circle at 10% 25%,#f8fafc 0 4px,#64748b 4.5px 6px,transparent 6.5px),radial-gradient(circle at 10% 50%,#f8fafc 0 4px,#64748b 4.5px 6px,transparent 6.5px),radial-gradient(circle at 10% 75%,#f8fafc 0 4px,#64748b 4.5px 6px,transparent 6.5px),linear-gradient(90deg,#00000040 0 17%,#ffffff33 17% 19%,transparent 19%)}
#grid .livro[data-tipo=elastico] .ctipo{background:linear-gradient(90deg,transparent 76%,#111827cc 76% 82%,#ffffff55 82% 84%,#111827cc 84% 88%,transparent 88%)}
#grid .livro[data-tipo=vidro] i{background:#ffffffb8}
#grid .livro[data-tipo=vidro] .ctipo{background:linear-gradient(125deg,#ffffff70 0 18%,transparent 42%),linear-gradient(180deg,#ffffff40,transparent 55%);box-shadow:inset 0 0 0 2px #ffffff99,inset 0 0 22px #ffffff55}
#grid .livro[data-tipo=couro] .ctipo{background:repeating-linear-gradient(35deg,#00000014 0 3px,transparent 3px 7px),repeating-linear-gradient(-35deg,#ffffff10 0 3px,transparent 3px 7px);box-shadow:inset 0 0 0 3px #00000030;outline:2px dashed #fde68a99;outline-offset:-9px}
#grid .livro[data-tipo=neon]{filter:drop-shadow(0 0 7px var(--pc1))}
#grid .livro[data-tipo=neon] .ctipo{box-shadow:inset 0 0 0 2.5px var(--pc1),inset 0 0 16px var(--pc1)}
#grid .livro[data-tipo=bolso] .ctipo{background:linear-gradient(180deg,transparent 58%,#0000002e 58%);clip-path:polygon(6% 58%,94% 58%,88% 97%,12% 97%);box-shadow:inset 0 3px 0 #ffffff66}
#grid .livro[data-tipo=envelope] .ctipo{background:linear-gradient(155deg,transparent 49.4%,#00000030 49.4% 50.6%,transparent 50.6%),linear-gradient(-155deg,transparent 49.4%,#00000030 49.4% 50.6%,transparent 50.6%),radial-gradient(circle at 50% 52%,#ffffffd9 0 9px,#00000022 10px 11px,transparent 12px)}
#grid .livro[data-tipo=aba] i{right:30%}
#grid .livro[data-tipo=aba] .ctipo{background:linear-gradient(90deg,transparent 82%,#00000026 82% 84%,#ffffff38 84% 100%)}
#cprev{border-radius:16px;margin:8px 0;padding:14px 10px 10px;text-align:center;background:linear-gradient(var(--gd,160deg),color-mix(in srgb,var(--g1) 20%,var(--bg)),var(--bg));border:1px solid var(--bd)}
#cprev .livro{position:relative;width:96px;aspect-ratio:3/4;margin:0 auto;border-radius:5px 11px 11px 5px;background:linear-gradient(150deg,color-mix(in srgb,var(--c,#64748b) 82%,#fff),var(--c,#64748b) 45%,color-mix(in srgb,var(--c,#64748b) 75%,#000));box-shadow:inset 7px 0 #0003,inset 8px 0 #fff3,0 4px 10px #0003;overflow:hidden}
#cprev .livro i{position:absolute;left:22%;right:20%;top:14%;height:17%;border-radius:4px;background:#ffffffd9;z-index:1}
#cprev .livro .ccapa{position:absolute;inset:0;border-radius:inherit;pointer-events:none}
#cprev .livro .cemb{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:38%;aspect-ratio:1;z-index:2;pointer-events:none}
#cprev .livro .cemb .fig{width:100%;height:100%}
#cprev .livro .cfita{position:absolute;top:0;right:12%;width:16px;height:44px;z-index:3;pointer-events:none}
#cprev .livro .ctipo{position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit}
#cprev b{display:block;margin-top:8px;font-size:13px;line-height:1.25;font-weight:800}
#cprev small{opacity:.65}
#pgrid .cmini{position:relative;width:40px;aspect-ratio:3/4;display:block;border-radius:4px 8px 8px 4px;box-shadow:inset 5px 0 #0003,0 2px 6px #0006;overflow:hidden}
#pgrid .cmini i{position:absolute;left:22%;right:20%;top:14%;height:17%;border-radius:3px;background:#ffffffd9;z-index:1}
#pgrid .cmini .ctipo{position:absolute;inset:0;z-index:1}`;
document.head.append(cssPasta);
/* tipos de pasta tambem na previa e nas miniaturas: mesmas regras do grid */
const regrasTipo=[...cssPasta.sheet.cssRules].filter(r=>r.selectorText&&r.selectorText.includes('[data-tipo='));
const cssTipo=document.createElement('style');
cssTipo.textContent=regrasTipo.map(r=>r.cssText.replaceAll('#grid .pasta','#pprev .pasta').replaceAll('#grid .livro','#cprev .livro')).join('\n')
 +'\n'+regrasTipo.map(r=>r.cssText.replaceAll('#grid .pasta','#pgrid .pmini').replaceAll('#grid .livro','#pgrid .cmini')).join('\n');
document.head.append(cssTipo);
const classicasP={listras:'repeating-linear-gradient(45deg,#ffffff2e 0 6px,transparent 6px 14px)',bolas:'radial-gradient(#ffffff66 22%,transparent 25%) 0 0/16px 16px',xadrez:'repeating-linear-gradient(0deg,#ffffff24 0 8px,transparent 8px 16px),repeating-linear-gradient(90deg,#ffffff24 0 8px,transparent 8px 16px)',estrela:'radial-gradient(circle at 50% 38%,#ffe27a 0 9px,transparent 10px)',cruz:'linear-gradient(#ffe27a,#ffe27a) 50% 30%/6px 22px no-repeat,linear-gradient(#ffe27a,#ffe27a) 50% 34%/18px 6px no-repeat'};
const NOMES_CLASSICAS={listras:'Listras',bolas:'Bolinhas',xadrez:'Xadrez',estrela:'Estrela',cruz:'Cruz'};
const classicasCad={...classicasP,estrela:'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'><path fill=\'%23ffe27a\' d=\'M12 2l3 7h7l-6 5 2 8-6-4-6 4 2-8-6-5h7z\'/></svg>") center/34px no-repeat',cruz:'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'><path fill=\'%23ffe27a\' d=\'M10 2h4v6h5v4h-5v10h-4V12H5V8h5z\'/></svg>") center/34px no-repeat'};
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
 if(n.t=='n')return null;
 if(ap.pastaTema){const dg=degradeAtual();
  return{tema:1,tipo:tipoDoTema(),capa:ap.capa||'',emblema:ap.emblema||'',moldura:ap.moldura||'',fita:ap.fita||'',efeitoTitulo:ap.efeitoTitulo||'',efeitoCapa:ap.efeitoCapa||'',fonte:ap.fonte||'Padrão',cor:dg.gm,degrade:[dg.g[0],dg.gm,dg.g[1]],gd:dg.ang}}
 return null}
/* Estilo vigente do caderno: manual manda; sem manual, vale o que ja
   aparece hoje (cor propria do caderno + capa/moldura/fita/letra
   globais do tema). O emblema global e do fundo, nao da capa, entao
   nao entra: mexer numa coisa nao muda o resto. */
function estiloCaderno(n){
 if(n.pers&&n.pers.manual)return{...n.pers,manual:1};
 const cor=ap.tinta=='tema'?degradeAtual().g[0]:colorOf(n);
 return{tipo:'classica',cor,capa:ap.capa||'',emblema:'',moldura:ap.moldura||'',fita:ap.fita||'',efeitoTitulo:'',efeitoCapa:ap.efeitoCapa||'',fonte:ap.fonte||'Padrão'}}
/* Primeira mexida manual parte do estilo completo vigente (tema pronto,
   tema criado ou pasta antiga) e muda so o campo mexido. Campos novos
   (degrade/gd/fonte) sao opcionais: backup antigo ignora, pasta antiga
   sem eles continua abrindo igual. */
/* A arvore pode ser trocada com o dialogo aberto (sincronizacao da
   nuvem logo apos entrar, restaurar backup): editar o objeto velho
   salvava a arvore nova sem a escolha e a previa mentia. Sempre
   resolver a pasta atual pelo id antes de ler/gravar. */
function pastaViva(n){
 if(!n)return n;
 const viva=typeof tree!=='undefined'&&tree.find(x=>x.id==n.id);
 if(viva&&viva!==n){if(typeof pastaAtual!=='undefined'&&pastaAtual&&pastaAtual.id==n.id)pastaAtual=viva;return viva}
 return n}
function aplicarNaPasta(n,k,v){
 n=pastaViva(n);
 const vig=estiloPasta(n)||(n.t=='n'?estiloCaderno(n):null);
 const base=vig?{...vig}:{tipo:'classica',cor:colorOf(n),fonte:ap.fonte||'Padrão',capa:'',emblema:'',moldura:'',fita:'',efeitoTitulo:'',efeitoCapa:''};
 if(!base.fonte)base.fonte=ap.fonte||'Padrão';
 if(!base.cor&&!base.degrade)base.cor=colorOf(n);
 const novo={...base,manual:1,[k]:v};delete novo.tema;
 if(k==='capa')novo.efeitoCapa='';
 if(k==='efeitoCapa')novo.capa='';
 if(k==='cor')delete novo.degrade;
 if(n.t=='n'&&k==='cor'&&/^#[0-9a-f]{6}$/i.test(v||''))n.c=v;
 n.pers=novo;saveTree();render();return novo}
const hexOkP=c=>/^#[0-9a-f]{6}$/i.test(c||'');
function varsPasta(n,est){
 if(Array.isArray(est.degrade)&&est.degrade.length===3&&est.degrade.every(hexOkP))
  return[est.degrade[1],est.degrade[0],est.degrade[1],est.degrade[2]];
 const dg=degradeAtual();
 if(est.manual&&hexOkP(est.cor))return[est.cor,misturaHex(est.cor,'#ffffff',.3),est.cor,misturaHex(est.cor,'#000000',.25)];
 if(est.manual)return[colorOf(n),misturaHex(colorOf(n),'#ffffff',.3),colorOf(n),misturaHex(colorOf(n),'#000000',.25)];
 return[dg.gm,dg.g[0],dg.gm,dg.g[1]]}
function dividirCamadas(txt){const partes=[];let prof=0,aspas='',ini=0;
 for(let i=0;i<txt.length;i++){const ch=txt[i];
  if(aspas){if(ch===aspas)aspas=''}
  else if(ch==='"'||ch==="'")aspas=ch;
  else if(ch==='(')prof++;else if(ch===')')prof--;
  else if(ch===','&&prof===0){partes.push(txt.slice(ini,i).trim());ini=i+1}}
 partes.push(txt.slice(ini).trim());return partes.filter(Boolean)}
/* Efeito de capa vira camadas de background validas: imagem 'none' (so
   borda/sombra no extra) e tamanhos com varias camadas nao podem gerar
   'none center/auto' nem camada solta, senao a frente da pasta some. */
function efeitoCapaCss(ec){
 const img=ec.css['background-image'];
 if(!img||img==='none')return'none';
 const imgs=dividirCamadas(img),tams=dividirCamadas(ec.css['background-size']||'auto'),
  poss=dividirCamadas(ec.css['background-position']||'center');
 return imgs.map((im,i)=>im+' '+(poss[i]||poss[poss.length-1])+'/'+(tams[i]||tams[tams.length-1])).join(',')}
function capaCss(id,kind){
 if(!id)return'none';
 const classicas=kind=='n'?classicasCad:classicasP;
 if(classicas[id])return classicas[id];
 if(carregado()){const x=PERS_EXTRAS.find(x=>x.tipo=='capa'&&x.id===id);if(x)return x.css;
  const ec=PERS_EFEITOS.buscar(id);if(ec&&ec.tipo==='capa')return efeitoCapaCss(ec)}
 return'none'}
function efeitoExtraCss(est){
 if(!est.efeitoCapa||!carregado())return'';
 const ec=PERS_EFEITOS.buscar(est.efeitoCapa);
 return ec&&ec.tipo==='capa'?Object.entries(ec.extra||{}).map(([k,v])=>k+':'+v).join(';'):''}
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
 el.style.setProperty('--c',c);el.style.setProperty('--pc0',c);el.style.setProperty('--pc1',pc1);
 if(typeof est.gd==='number')el.style.setProperty('--gd',est.gd+'deg');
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
 if(mo)el.style.cssText+=';'+mo;
 const ex=efeitoExtraCss(est);
 if(ex)el.style.cssText+=';'+ex}
/* Pasta salva com desenho do catalogo (capa/emblema/moldura/fita/
   efeito/letra nova) pintada antes de o catalogo carregar ficava sem
   o desenho na grade, diferente da previa. Ao pintar, se falta
   catalogo, carrega e repinta grade + previa sozinho. */
let catalogoPedido=false,catalogoTentativa=0;
function garantirCatalogo(est){
 if(carregado()||catalogoPedido||!window.__persCarregar)return;
 if(Date.now()-catalogoTentativa<4000)return;
 const precisa=est&&(est.moldura||est.fita||est.efeitoTitulo||est.efeitoCapa||
  /^(cp|em|ad)-/.test(est.capa||'')||/^(em|ad)-/.test(est.emblema||'')||/^letra-/.test(est.fonte||''));
 if(!precisa)return;
 catalogoPedido=true;catalogoTentativa=Date.now();
 window.__persCarregar().then(()=>{catalogoPedido=false;pintarPastas();pintarCadernos();
  if(typeof pastaAtual!=='undefined'&&pastaAtual&&pdlg.open){previaPasta();opcoesPasta()}},
  ()=>{catalogoPedido=false})}
/* UMA pintura so do caderno, usada na grade, nas fileirinhas e na
   previa: a previa nao tem como mostrar diferente do resultado. */
function pintarUmCaderno(el,n,est){
 const[c,pc1,pcm,pc2]=varsPasta(n,est);
 el.style.cssText='';
 el.style.setProperty('--c',c);el.style.setProperty('--pc1',pc1);
 el.style.setProperty('--pcm',pcm);el.style.setProperty('--pc2',pc2);
 if(typeof est.gd==='number')el.style.setProperty('--gd',est.gd+'deg');
 el.style.background='linear-gradient('+(typeof est.gd==='number'?est.gd:150)+'deg,'+pc1+','+pcm+' 45%,'+pc2+')';
 el.style.boxShadow='inset 7px 0 #0003,inset 8px 0 #fff3,0 4px 10px #0003';
 el.style.outline='none';
 el.classList.add('pers-cad');
 el.dataset.tipo=TIPOS_CAD.some(([t])=>t==est.tipo)?est.tipo:'classica';
 el.querySelectorAll('.ccapa,.cemb,.cfita,.ctipo').forEach(x=>x.remove());
 const capa=capaCss(est.capa||est.efeitoCapa,'n');
 if(capa!='none'){const sp=document.createElement('span');sp.className='ccapa';sp.style.background=capa;el.append(sp)}
 if(el.dataset.tipo!='classica'){const sp=document.createElement('span');sp.className='ctipo';el.append(sp)}
 if(est.emblema&&typeof FIG!=='undefined'&&FIG[est.emblema]){
  const sp=document.createElement('span');sp.className='cemb';sp.innerHTML=figura(est.emblema);el.append(sp)}
 const fi=extraCss('fita',est.fita);
 if(fi){const sp=document.createElement('span');sp.className='cfita';sp.style.cssText=fi;el.append(sp)}
 const mo=extraCss('moldura',est.moldura);
 if(mo)el.style.cssText+=';'+mo;
 const ex=efeitoExtraCss(est);
 if(ex)el.style.cssText+=';'+ex}
function pintarCadernos(){
 document.querySelectorAll('#grid .it[data-t="n"]').forEach(d=>{
  try{
  const n=tree.find(x=>x.id==d.dataset.id);if(!n)return;
  const el=d.querySelector('.livro');if(!el)return;
  if(n.pers&&n.pers.manual){garantirCatalogo(n.pers);pintarUmCaderno(el,n,{...n.pers,manual:1});
   pintarNome(d.querySelector('.mt b'),n.pers)}
  else{el.classList.remove('pers-cad');delete el.dataset.tipo;
   el.querySelectorAll('.ccapa,.cemb,.cfita,.ctipo').forEach(x=>x.remove())}
  }catch(e){/* um caderno com dado estranho nao bloqueia os outros */}})}
let pintandoPastas=false;
function pintarPastas(){
 if(pintandoPastas)return;pintandoPastas=true;
 try{
  document.querySelectorAll('#grid .it[data-t="f"]').forEach(d=>{
   try{
   const n=tree.find(x=>x.id==d.dataset.id);if(!n)return;
   const est=estiloPasta(n),el=d.querySelector('.pasta');
   if(est)garantirCatalogo(est);
   if(est&&el){pintarUmaPasta(el,n,est);pintarNome(d.querySelector('.mt b'),est)}
   else if(el){el.classList.remove('pers');delete el.dataset.tipo;
    el.querySelectorAll('.pemb,.pfita,.ptipo').forEach(x=>x.remove());
    pintarNome(d.querySelector('.mt b'),{fonte:ap.fonte||'Padrão'})}
   }catch(e){/* uma pasta com dado estranho nao bloqueia as outras */}});
 }finally{pintandoPastas=false;pintarCadernos()}}
new MutationObserver(()=>pintarPastas()).observe(document.getElementById('grid'),{childList:true});
const enfeitarP=enfeitar;enfeitar=()=>{enfeitarP();pintarPastas()};
/* entrada discreta: Personalizar dentro do menu dos tres pontinhos */
document.addEventListener('click',e=>{
 const mais=e.target.closest?.('.mais');if(!mais)return;
 document.querySelectorAll('#acoes .pers-menu').forEach(x=>x.remove());
 const item=mais.closest('.it');if(!item||(item.dataset.t!='f'&&item.dataset.t!='n'))return;
 const n=tree.find(x=>x.id==item.dataset.id);if(!n)return;
 setTimeout(()=>{
  const dlg=document.getElementById('acoes'),linha=dlg?.querySelector('.row');
  if(!linha||linha.querySelector('.pers-menu'))return;
  const b=btn('',()=>{},'pers-menu');
  b.innerHTML=(typeof ic!=='undefined'?ic('cor'):'')+' Personalizar';
  b.onclick=ev=>{ev.stopPropagation();dlg.close();abrirPasta(n)};
  linha.insertBefore(b,linha.children[1]||null);
  const corBtn=linha.children[0];
  if(corBtn)corBtn.onclick=async ev=>{ev.stopPropagation();dlg.close();
   const viva=pastaViva(n);
   if(viva.t=='n'&&!(viva.pers&&viva.pers.manual)){
    const v=await pick(colorOf(viva));if(v){viva.c=v;saveTree();render()}return}
   const atual=viva.t=='n'?estiloCaderno(viva):estiloPasta(viva),v=await pick(atual&&atual.cor?atual.cor:colorOf(viva));
   if(v)aplicarNaPasta(n,'cor',v)}},0)},true);
/* dialogo de personalizar a pasta, com previa fiel */
const pdlg=document.createElement('dialog');pdlg.id='pasta-pers';
pdlg.innerHTML='<h3 id="ptit">Personalizar pasta</h3><div id="pprev"><div class="pasta"><i></i></div><b></b><small>Prévia de como a pasta fica</small></div><div id="cprev" hidden><div class="livro"><i></i></div><b></b><small>Prévia de como o caderno fica</small></div><div class="chips" id="pcats"></div><input id="pbusca" placeholder="Buscar opção"><div id="pgrid"></div><div class="row" style="margin-top:10px"><button id="pvoltar">Voltar ao tema</button><button id="pfechar" class="pri">Pronto</button></div>';
document.body.append(pdlg);
let pastaAtual=null,pcat='Tipo',plimite=36;
function previaPasta(){
 if(!pastaAtual)return;
 pastaAtual=pastaViva(pastaAtual);
 if(pastaAtual.t=='n'){
  const est=estiloCaderno(pastaAtual);
  garantirCatalogo(est);
  pintarUmCaderno(pdlg.querySelector('#cprev .livro'),pastaAtual,est);
  const b=pdlg.querySelector('#cprev b');b.textContent=pastaAtual.name;
  pintarNome(b,est);return}
 const est=estiloPasta(pastaAtual)||{manual:1,cor:colorOf(pastaAtual),tipo:'classica',fonte:ap.fonte||'Padrão'};
 garantirCatalogo(est);
 const el=pdlg.querySelector('#pprev .pasta');
 pintarUmaPasta(el,pastaAtual,est);
 const b=pdlg.querySelector('#pprev b');b.textContent=pastaAtual.name;
 pintarNome(b,est)}
/* Miniaturas montadas via DOM + style.cssText (nunca interpolando css
   dentro de style="...": a aspa do url('data:...') fechava o atributo
   e a previa ficava em branco). A base de cada miniatura e escolhida
   pelo contraste real do desenho (PERS.baseContraste): desenho claro
   sobre base escura, desenho escuro sobre base clara. */
function tileBase(txt){
 if(carregado()&&window.PERS&&PERS.baseContraste)return PERS.baseContraste(txt);
 return{base:'#1e293b',grad:'linear-gradient(150deg,#475569,#1e293b)',fg:'#f8fafc',contraste:0}}
function spanTile(css,txt){
 const s=document.createElement('span');
 s.style.cssText='width:44px;height:34px;border-radius:8px;display:block;box-shadow:inset 0 0 0 1px #0000002e;'+(css||'');
 if(txt)s.textContent=txt;
 return s}
function opcoesPasta(){
 pastaAtual=pastaViva(pastaAtual);
 const n=pastaAtual,atual=n.t=='n'?estiloCaderno(n):(estiloPasta(n)||{tipo:'classica',cor:colorOf(n),fonte:ap.fonte||'Padrão'});
 const set=(k,v)=>{aplicarNaPasta(n,k,v);previaPasta();opcoesPasta()};
 const semTile=()=>{const s=document.createElement('span');s.className='pbase';s.textContent='—';return s};
 const grade=pdlg.querySelector('#pgrid');grade.replaceChildren();
 const semAcento=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const q=semAcento(pdlg.querySelector('#pbusca').value||'');
 const itens=[];
 const item=(rotulo,sel,f,extra,cat)=>itens.push({rotulo,sel,f,extra,cat:cat||''});
 const cssObj=o=>Object.entries(o).map(([k,v])=>k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())+':'+v).join(';');
 if(pcat=='Tipo'){
  const[c,pc1,pcm,pc2]=varsPasta(n,atual.manual||atual.tema?atual:{manual:1,cor:colorOf(n)});
  (n.t=='n'?TIPOS_CAD:TIPOS).forEach(([t,nome])=>item(nome,(atual.tipo||'classica')==t,()=>set('tipo',t),()=>{
   const s=document.createElement('span');s.className=n.t=='n'?'cmini':'pmini';s.dataset.tipo=t;
   s.style.setProperty('--c',c);s.style.setProperty('--pc1',pc1);
   s.style.setProperty('--pcm',pcm);s.style.setProperty('--pc2',pc2);
   if(n.t=='n')s.style.background='linear-gradient(150deg,'+pc1+','+pcm+' 45%,'+pc2+')';
   s.innerHTML='<i></i>'+(t!='classica'?'<span class="'+(n.t=='n'?'ctipo':'ptipo')+'"></span>':'');
   return s}));
 }else if(pcat=='Cor'){
  const swatch=bg=>()=>spanTile('width:38px;height:38px;border-radius:10px;background:'+bg);
  for(const[fam,cores]of CORES_PASTA)for(const[nome,c]of cores)
   item(nome,atual.cor==c,()=>set('cor',c),swatch(c),fam);
  item('Outra cor',false,async()=>{const v=await pick(atual.cor||colorOf(n));if(v)set('cor',v)},
   swatch('conic-gradient(#f43f5e,#f59e0b,#22c55e,#06b6d4,#8b5cf6,#f43f5e)'),'Personalizada');
 }else if(pcat=='Capa'){
  item('Sem desenho',!(atual.capa||atual.efeitoCapa),()=>set('capa',''),semTile);
  const classicas=n.t=='n'?classicasCad:classicasP;
  Object.keys(classicas).forEach(k=>item(NOMES_CLASSICAS[k],(atual.capa||atual.efeitoCapa)==k,()=>set('capa',k),
   ()=>spanTile('background:'+classicas[k]+','+tileBase(classicas[k]).grad),'As de sempre'));
  if(carregado())PERS_EXTRAS.filter(x=>x.tipo=='capa').forEach(x=>
   item(x.nome,(atual.capa||atual.efeitoCapa)==x.id,()=>set('capa',x.id),
    ()=>spanTile('background:'+x.css+','+tileBase(x.css).grad),x.categoria));
  if(carregado()&&typeof PERS_EFEITOS!=='undefined')
   PERS_EFEITOS.lista.filter(e=>e.tipo=='capa').forEach(e=>
    item(e.nome,atual.efeitoCapa==e.id,()=>set('efeitoCapa',e.id),
     ()=>spanTile('background:'+tileBase(JSON.stringify(e.css)).grad+';'+cssObj(e.css)),'Efeito de capa'));
 }else if(pcat=='Emblema'){
  item('Nenhum',!atual.emblema,()=>set('emblema',''),semTile);
  const tileEmb=(id,svg)=>()=>{
   const s=document.createElement('span');s.className='pbase';
   s.style.background=tileBase(svg||'').grad;s.innerHTML=figura(id);return s};
  if(carregado()){
   const novos=new Set(PERS_EMBLEMAS.map(e=>e.id));
   Object.keys(FIG).filter(k=>!novos.has(k)).forEach(k=>
    item(k[0].toUpperCase()+k.slice(1),atual.emblema==k,()=>set('emblema',k),tileEmb(k,FIG[k]),'As de sempre'));
   PERS_EMBLEMAS.forEach(e=>item(e.nome,atual.emblema==e.id,()=>set('emblema',e.id),tileEmb(e.id,e.svg),e.categoria));
  }else Object.keys(FIG).forEach(k=>item(k,atual.emblema==k,()=>set('emblema',k),tileEmb(k,FIG[k])));
 }else if(pcat=='Moldura'||pcat=='Fita'){
  const tipo=pcat.toLowerCase();
  item('Nenhuma',!atual[tipo],()=>set(tipo,''),semTile);
  if(carregado())PERS_EXTRAS.filter(x=>x.tipo==tipo).forEach(x=>
   item(x.nome,atual[tipo]==x.id,()=>set(tipo,x.id),()=>{
    const b=tileBase(x.css);
    if(tipo=='fita'){
     const s=spanTile('position:relative;background:'+b.grad);
     const f=document.createElement('span');
     f.style.cssText='position:absolute;top:0;right:18%;width:12px;height:26px;'+x.css;
     s.append(f);return s}
    const extra=/box-shadow|outline/.test(x.css)?'':';box-shadow:inset 0 0 0 2px '+b.fg+'88';
    return spanTile('background:'+b.grad+';'+x.css+extra)},x.categoria));
 }else if(pcat=='Título'){
  item('Nenhum',!atual.efeitoTitulo,()=>set('efeitoTitulo',''),semTile);
  if(carregado())PERS_EFEITOS.lista.filter(e=>e.tipo=='titulo').forEach(e=>
   item(e.nome,atual.efeitoTitulo==e.id,()=>set('efeitoTitulo',e.id),()=>{
    /* base no span de fora: background-clip:text do efeito apagaria
       a base se ela estivesse no mesmo elemento do texto */
    const b=tileBase(JSON.stringify(e.css));
    const fora=document.createElement('span');
    fora.style.cssText='padding:6px 10px;border-radius:8px;background:'+b.grad;
    const s=document.createElement('span');
    s.style.cssText='font-weight:800;color:'+(e.css.color||b.fg)+';'+cssObj(e.css);
    s.textContent='Título';fora.append(s);return fora},e.categoria));
 }else if(pcat=='Letra'){
  const tileLetra=css=>()=>{
   const s=document.createElement('span');
   s.style.cssText='font-size:20px;padding:4px 12px;border-radius:8px;background:linear-gradient(150deg,#475569,#1e293b);color:#f8fafc;'+css;
   s.textContent='Aa';return s};
  Object.keys(FONTE).forEach(k=>item(k,(atual.fonte||'Padrão')==k,()=>set('fonte',k),
   tileLetra('font-family:'+FONTE[k]),'As de sempre'));
  if(carregado())PERS_LETRAS.lista.forEach(l=>
   item(l.nome,atual.fonte==l.id,()=>set('fonte',l.id),tileLetra(cssObj(l.css)),l.categoria));
 }
 const filtrados=itens.filter(i=>semAcento(i.rotulo+' '+i.cat).includes(q));
 filtrados.slice(0,plimite).forEach(i=>{
  const b=btn('',i.f,i.sel?'sel':'');
  if(i.extra)b.append(typeof i.extra==='function'?i.extra():i.extra);
  const sm=document.createElement('small');sm.textContent=i.rotulo;b.append(sm);
  if(i.cat){const ct=document.createElement('small');ct.style.opacity=.6;ct.textContent=i.cat;b.append(ct)}
  grade.append(b)});
 if(filtrados.length>plimite){
  const mais=btn('Mostrar mais ('+(filtrados.length-plimite)+' restantes)',()=>{plimite+=36;opcoesPasta()},'pri');
  mais.id='pmais';grade.append(mais)}
 if(!filtrados.length)grade.textContent='Nada encontrado com esse nome.'}
async function abrirPasta(n){
 pastaAtual=n;pcat='Tipo';plimite=36;
 pdlg.querySelector('#ptit').textContent=(n.t=='n'?'Personalizar caderno: ':'Personalizar pasta: ')+n.name;
 pdlg.querySelector('#pprev').hidden=n.t=='n';
 pdlg.querySelector('#cprev').hidden=n.t!='n';
 pdlg.querySelector('#pbusca').value='';
 const cats=pdlg.querySelector('#pcats');cats.replaceChildren();
 ['Tipo','Cor','Capa','Emblema','Moldura','Fita','Título','Letra'].forEach(c=>{
  const b=btn(c,()=>{pcat=c;plimite=36;[...cats.children].forEach(x=>x.classList.toggle('on',x==b));opcoesPasta()},c==pcat?'on':'');
  cats.append(b)});
 previaPasta();opcoesPasta();pdlg.showModal();
 await window.__persCarregar();previaPasta();opcoesPasta();pintarPastas();pintarCadernos()}
pdlg.querySelector('#pbusca').oninput=()=>{plimite=36;opcoesPasta()};
/* Pronto grava e repinta a grade na hora: o que a previa mostra e o
   que fica salvo, sem depender de render posterior. */
pdlg.querySelector('#pfechar').onclick=()=>{
 if(pastaAtual){pastaAtual=pastaViva(pastaAtual);saveTree();render();pintarPastas();pintarCadernos()}
 pdlg.close()};
pdlg.querySelector('#pvoltar').onclick=()=>{
 if(pastaAtual){pastaAtual=pastaViva(pastaAtual);delete pastaAtual.pers;saveTree();render();pintarPastas();pintarCadernos();previaPasta();opcoesPasta()}};
pintarPastas();

})();
