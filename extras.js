const PERF=()=>conta?.id??'',CH=()=>'cards'+suf(),dia=864e5;
const MAPA={'⭐':'estrela','✨':'estrela','💖':'coracao','💜':'coracao','🌸':'flor','🌻':'flor','🍃':'folha','❄️':'neve','🕊️':'pomba','✝️':'cruz','🎵':'nota','🎧':'nota','☕':'cafe','📚':'livro','🌙':'lua'};
Object.assign(FIG,{estrela:"<path d='M50 6l12 30 32 3-24 21 7 32-27-17-27 17 7-32L6 39l32-3z' fill='#f5b301'/>",coracao:"<path d='M50 88C-6 52 12 8 38 16q11 4 12 16 1-12 12-16c26-8 44 36-12 72z' fill='#e5487a'/>",flor:"<g fill='#f9a8d4'><circle cx='50' cy='24' r='18'/><circle cx='76' cy='44' r='18'/><circle cx='66' cy='74' r='18'/><circle cx='34' cy='74' r='18'/><circle cx='24' cy='44' r='18'/></g><circle cx='50' cy='50' r='13' fill='#f5b301'/>",folha:"<path d='M14 86C10 30 48 8 90 10c2 44-22 80-76 76z' fill='#22a06b'/>",neve:"<path d='M50 6v88M12 28l76 44M12 72l76-44' stroke='#60a5fa' stroke-width='9' stroke-linecap='round'/>",pomba:"<path d='M8 56l26-6C30 30 34 16 46 8c2 20 14 26 20 32 4-12 20-14 26-2l-12 4C78 70 56 82 30 72L8 80l12-16z' fill='#e2e8f0' stroke='#64748b' stroke-width='3'/>",nota:"<path d='M38 70V18l44-10v52' fill='none' stroke='#8b5cf6' stroke-width='9'/><circle cx='26' cy='72' r='14' fill='#8b5cf6'/><circle cx='70' cy='62' r='14' fill='#8b5cf6'/>",cafe:"<path d='M16 36h56v28c0 36-56 36-56 0z' fill='#92400e'/><path d='M72 42c22-4 22 30-2 26M32 8v16M52 8v16' fill='none' stroke='#92400e' stroke-width='7'/>",livro:"<path d='M8 16q24-10 42 8 18-18 42-8v66q-24-8-42 8-18-16-42-8z' fill='#3b82f6'/><path d='M50 24v66' stroke='#fff' stroke-width='4'/>",lua:"<path d='M62 8a44 44 0 1030 70C50 80 34 38 62 8z' fill='#fbbf24'/>"});
function semEmoji(){if(MAPA[ap.efeito])ap.efeito=MAPA[ap.efeito];(ap.ades||[]).forEach(a=>{if(!FIG[a.e])a.e=MAPA[a.e]||'estrela'})}
semEmoji();
/* adesivos desenhados */
const adBox=$('tm').querySelector('.figb').parentElement;
for(const k of['estrela','coracao','flor','folha','pomba','nota','cafe','livro','lua']){const b=btn('',()=>{const l=ap.ades||(ap.ades=[]);if(l.length<20){l.push({e:k,x:.08+(l.length*.17)%.75,y:.5+(l.length%4)*.07});aplicar()}$('tm').close()},'figb');b.innerHTML=figura(k);b.ariaLabel='Adesivo '+k;adBox.append(b)}
enfeitar();
/* foto de perfil */
const inFoto=document.createElement('input');inFoto.type='file';inFoto.accept='image/*';inFoto.hidden=true;inFoto.id='ffoto';document.body.append(inFoto);
function salvarConta(f){conta={...conta,foto:f};contas=contas.map(c=>c.id===conta.id?conta:c);alvo=conta;put('contas',contas);avatar()}
inFoto.onchange=()=>{const f=inFoto.files[0];inFoto.value='';if(!f||!conta)return;const u=URL.createObjectURL(f),m=new Image;m.onload=()=>{const c=document.createElement('canvas'),l=Math.min(m.width,m.height);c.width=c.height=192;c.getContext('2d').drawImage(m,(m.width-l)/2,(m.height-l)/2,l,l,0,0,192,192);URL.revokeObjectURL(u);salvarConta(c.toDataURL('image/jpeg',.82))};m.onerror=()=>warn('Não consegui abrir esta foto.');m.src=u};
function avatar(){const b=$('conta'),f=conta?.foto;b.classList.toggle('comfoto',!!f);b.textContent=f?'':'Conta';b.style.backgroundImage=f?`url(${f})`:'';b.ariaLabel='Conta'}
const tela0=tela;tela=m=>{tela0(m);if(m!='lista')return;const v=contas.filter(c=>!ocultas().includes(c.id));document.querySelectorAll('.linhaconta i').forEach((i,n)=>{if(v[n]?.foto){i.textContent='';i.style.background=`url(${v[n].foto}) center/cover`}})};
/* atalhos: continuar e revisar */
const atalhos=document.createElement('div');atalhos.id='atalhos2';$('trail').before(atalhos);
const reset0=reset;reset=()=>{reset0();if(note&&conta){(ap.ult||(ap.ult={}))[PERF()]={id:nid,pi};aplicar()}};
let cartoes=[];
async function lerCartoes(){cartoes=await get(CH())||[]}
const devidos=()=>cartoes.filter(c=>c.due<=Date.now());
function cartaHome(icone,titulo,sub,f){const b=btn('',f,'atl'),t=document.createElement('span'),s=document.createElement('small'),n=document.createElement('b');n.textContent=titulo;s.textContent=sub;t.append(n,s);b.innerHTML=ic(icone);b.append(t);return b}
function pintarAtalhos(){const u=ap.ult?.[PERF()],n=u&&tree.find(t=>t.id==u.id&&!path(t.id).some(y=>y.lixo)),d=devidos().length;
atalhos.replaceChildren(cartaHome('cad','Continuar',n?n.name+' · pág. '+(u.pi+1):'Nenhum caderno ainda',async()=>{if(!n)return;cur=n.p;await open(n);if(note?.pages[u.pi])ir(u.pi)}),cartaHome('cart','Revisar',d?d+(d>1?' cartões hoje':' cartão hoje'):cartoes.length?'Em dia':'Criar cartões',revisar))}
const render0=render;render=()=>{render0();pintarAtalhos();avatar()};
const perfil0=carregarPerfil;carregarPerfil=async id=>{await perfil0(id);conta=alvo;await lerCartoes();render();pull('cards'+(id?'.'+id:'')).then(async()=>{if(pid===id){await lerCartoes();render()}}).catch(()=>{});lembreteBackup()};
/* cartões salvos */
const rv=document.createElement('dialog');rv.id='rv';document.body.append(rv);
function salvarCartoes(l){let n=0,barrou=false;const norm=s=>String(s).trim().toLowerCase().replace(/\s+/g,' ');for(const q of l)if(!cartoes.some(c=>norm(c.p)==norm(q.p))){if(window.podeCriar&&!window.podeCriar('flashcards',cartoes.length)){barrou=true;break}cartoes.push({p:q.p,r:q.r,due:Date.now(),n:0});n++}if(barrou)window.avisoLimite('flashcards');put(CH(),cartoes);pintarAtalhos();warn(barrou&&!n?'':n?n+(n==1?' cartão salvo':' cartões salvos')+' para revisar.':'Esses cartões já estavam salvos.');setTimeout(()=>warn(''),1800)}
function revisar(){const fila=devidos(),voltaram=new Set();let virado=false;
const tit=t=>{const h=document.createElement('h3');h.textContent=t;return h},linha=(...e)=>{const d=document.createElement('div');d.className='par';d.append(...e);return d};
const ver=()=>{const c=fila[0];if(!c){const p=document.createElement('input'),r=document.createElement('input'),info=document.createElement('p');p.placeholder='Pergunta';r.placeholder='Resposta';p.id='cp';r.id='cr';info.textContent=cartoes.length+' cartões guardados. Nada mais para hoje.';rv.replaceChildren(tit('Revisão'),info,p,r,btn('Ver todos os cartões',()=>listarCartoes()),linha(btn('Fechar',()=>rv.close()),btn('Guardar cartão',()=>{if(!p.value.trim()||!r.value.trim())return;salvarCartoes([{p:p.value.trim(),r:r.value.trim()}]);fila.push(...devidos());virado=false;ver()},'pri')));return}
const marcar=ok=>{if(ok){c.n=c.n+1;c.due=Date.now()+[1,1,3,7,14,30,60][Math.min(c.n,6)]*dia}else{c.n=0;c.due=Date.now()+10*6e4;if(!voltaram.has(c)){voltaram.add(c);fila.push(c)}}fila.shift();virado=false;put(CH(),cartoes);pintarAtalhos();ver()};
rv.replaceChildren(tit('Faltam '+fila.length),btn(virado?c.r:c.p,()=>{virado=!virado;ver()},'flash'),virado?linha(btn('Errei',()=>marcar(false)),btn('Acertei',()=>marcar(true),'pri')):linha(btn('Fechar',()=>rv.close()),btn('Ver resposta',()=>{virado=true;ver()},'pri')),btn('Excluir este cartão',()=>{cartoes=cartoes.filter(k=>k!==c);fila.shift();put(CH(),cartoes);pintarAtalhos();ver()},'op'))};
ver();rv.showModal()}
function listarCartoes(){const busca=document.createElement('input');busca.placeholder='Buscar cartão';busca.setAttribute('aria-label','Buscar cartão');const lista=document.createElement('div');
const pintar=()=>{h.textContent='Todos os cartões ('+cartoes.length+')';const q=busca.value.toLowerCase();lista.replaceChildren(...cartoes.filter(c=>!q||c.p.toLowerCase().includes(q)||c.r.toLowerCase().includes(q)).map(c=>{const d=document.createElement('div');d.className='par';const t=document.createElement('span');t.textContent=c.p+' — '+c.r;d.append(t,btn('Editar',async()=>{const p=await ask('Pergunta',{value:c.p});if(p===null)return;const r=await ask('Resposta',{value:c.r});if(r===null)return;c.p=p;c.r=r;put(CH(),cartoes);pintarAtalhos();pintar()}),btn('Excluir',async()=>{if(!await ask('Excluir este cartão?',{yes:'Excluir'}))return;cartoes=cartoes.filter(k=>k!==c);put(CH(),cartoes);pintarAtalhos();pintar()}));return d}));if(!lista.children.length)lista.textContent='Nenhum cartão encontrado.'};
busca.oninput=pintar;const h=document.createElement('h3');h.textContent='Todos os cartões ('+cartoes.length+')';
rv.replaceChildren(h,busca,lista,btn('Voltar',()=>revisar()));pintar()}
/* backup */
const url64=b=>new Promise(ok=>{const f=new FileReader;f.onload=()=>ok(f.result);f.readAsDataURL(b)});
async function fazerBackup(){$('ct').close();warn('Preparando o backup…');try{const notas={},arq={};let faltou=0;
for(const t of tree)if(t.n!=0&&t.t=='n'&&!t.lixo){try{await pull('n:'+t.id)}catch(e){}const n=await get('n:'+t.id);if(!n){faltou++;continue}notas[t.id]=n;if(n.pdf){try{arq['pdf:'+n.pdf.id]=await url64(await arquivo(n.pdf.id))}catch(e){faltou++}}for(const p of n.pages)if(p.img){const d=await get(p.img);if(d)arq[p.img]=d;else faltou++}}
const dl=await window.claude.use('downloads');let aparencia=null;try{aparencia=JSON.parse(localStorage.getItem('mc'))}catch(e){}
await dl.save({filename:'meu-caderno-backup-'+new Date().toISOString().slice(0,10)+'.json',data:new Blob([JSON.stringify({app:'meu-caderno',v:2,quando:new Date().toISOString(),tree:tree.filter(t=>!path(t.id).some(x=>x.lixo)),notas,arq,cartoes,aparencia,chat:hist,fundo:await get('fundo'+suf())||null})],{type:'application/json'})});
try{localStorage.setItem('backup-ultimo',String(Date.now()))}catch(e){}warn(faltou?'Backup salvo, mas '+faltou+' item(ns) não estavam neste aparelho.':'Backup salvo nos Downloads.')}catch(e){warn('Não consegui criar o backup.')}}
async function restaurar(f){$('ct').close();try{const b=JSON.parse(await f.text());if(b.app!='meu-caderno')throw 0;const novos=b.tree.filter(t=>!tree.some(a=>a.id==t.id)).length,subst=b.tree.length-novos,cardsNovos=(b.cartoes||[]).filter(c=>!cartoes.some(a=>a.p==c.p)).length;
if(!await ask(`Prévia do backup${b.quando?' de '+new Date(b.quando).toLocaleDateString('pt-BR'):''}: ${b.tree.length} itens (${novos} novos, ${subst} substituem os atuais), ${cardsNovos} cartões novos${b.aparencia?', aparência e tema incluídos':''}. Nada é apagado além do que for substituído. Restaurar?`,{yes:'Restaurar'}))return;warn('Restaurando…');
for(const[k,v]of Object.entries(b.arq)){if(k.startsWith('pdf:'))lput(k,await(await fetch(v)).blob());else put(k,v)}
const ids={};for(const t of b.tree)ids[t.id]=!tree.some(a=>a.id==t.id)&&await get('n:'+t.id)?uid():t.id;
for(const t of b.tree){const n=b.notas[t.id],novo={...t,id:ids[t.id],p:t.p?ids[t.p]||t.p:null};if(n){if(n.pdf)delete n.pdf.parts;put('n:'+novo.id,n)}tree=[...tree.filter(a=>a.id!=novo.id),novo]}
saveTree();for(const c of b.cartoes||[])if(!cartoes.some(a=>a.p==c.p))cartoes.push(c);put(CH(),cartoes);
if(b.aparencia){try{localStorage.setItem('mc',JSON.stringify(b.aparencia));Object.assign(ap,b.aparencia);if(!('pautaPadraoV' in b.aparencia)){ap.pautaManual=ap.pauta&&!ap.temaNome?1:0;ap.pautaPadraoV=1}aplicar()}catch(e){}}
if(b.chat){hist=b.chat;put('chat'+suf(),hist)}if(b.fundo){lput('fundo'+suf(),b.fundo);fundoImg=b.fundo;enfeitar()}
render();warn('Backup restaurado.')}catch(e){warn('Este arquivo não é um backup válido do Meu Caderno.')}}
const inBk=document.createElement('input');inBk.type='file';inBk.accept='.json,application/json';inBk.hidden=true;inBk.id='fbk';document.body.append(inBk);inBk.onchange=()=>{const f=inBk.files[0];inBk.value='';if(f)restaurar(f)};
const grade=document.createElement('div');grade.id='ctg';
for(const[t,f]of[['Escolher foto',()=>inFoto.click()],['Remover foto',()=>salvarConta('')],['Fazer backup',fazerBackup],['Restaurar backup',()=>inBk.click()]])grade.append(btn(t,f));
$('st').after(grade);
function lembreteBackup(){try{const u=+localStorage.getItem('backup-ultimo')||0;if(tree.some(t=>t.t=='n'&&!t.lixo)&&Date.now()-u>30*864e5&&localStorage.getItem('backup-aviso')!=new Date().toDateString()){localStorage.setItem('backup-aviso',new Date().toDateString());warn('Faz mais de 30 dias do último backup. Em Conta, toque em Fazer backup para guardar uma cópia.')}}catch(e){}}
const lixDlg=document.createElement('dialog');lixDlg.id='lixeira';document.body.append(lixDlg);
const lixBtn=btn('Lixeira',()=>{const itens=tree.filter(t=>t.lixo);const h=document.createElement('h3');h.textContent='Lixeira';
const info=document.createElement('p');info.textContent=itens.length?'Itens aqui são apagados de vez depois de 30 dias.':'A lixeira está vazia.';
lixDlg.replaceChildren(h,info,...itens.map(n=>{const d=document.createElement('div');d.className='par';const t=document.createElement('span');const dias=Math.max(0,30-Math.floor((Date.now()-n.lixo)/864e5));t.textContent=n.name+' ('+dias+' dia(s) restantes)';
d.append(t,btn('Restaurar',()=>{path(n.id).forEach(y=>delete y.lixo);saveTree();render();lixDlg.close();warn('“'+n.name+'” restaurado.')}),btn('Excluir de vez',async()=>{if(!await ask('Excluir “'+n.name+'”'+(n.t=='f'?' e tudo o que está dentro':'')+' de vez? Não dá para desfazer.',{yes:'Excluir de vez'}))return;const gone=tree.filter(x=>path(x.id).includes(n));gone.forEach(x=>x.t=='n'&&limpar(x.id));tree=tree.filter(x=>!gone.includes(x));saveTree();render();lixDlg.close()}));return d}),btn('Fechar',()=>lixDlg.close()));lixDlg.showModal()});
lixBtn.id='lixbtn';$('ctg').append(lixBtn);
/* avisos somem sozinhos e não bloqueiam toques */
let someAviso;new MutationObserver(()=>{clearTimeout(someAviso);const t=$('aviso').textContent;if(t&&!t.endsWith('…'))someAviso=setTimeout(()=>warn(''),4500)}).observe($('aviso'),{childList:true,characterData:true,subtree:true});
$('aviso').style.pointerEvents='none';
/* quantidade de linhas pronta */
const qtd=document.createElement('div');qtd.id='qtd';
const linhasAtuais=()=>Math.ceil(PH/gapDe(P())-.001)-1;
const marcaQtd=()=>{if(note)[...qtd.children].forEach(b=>b.classList.toggle('on',+b.dataset.n==linhasAtuais()))};
for(const n of[15,20,30,45,60]){const b=btn(String(n),()=>{P().gap=PH/(n+1);P().pautaLivre=1;P().pautaLivreSeq=ap.pautaSeq||0;if(P().paper=='liso')P().paper=$('paper').value='pautado';save();$('dens').value=99-P().gap;draw();atualiza();marcaQtd()});b.dataset.n=n;b.ariaLabel=n+' linhas';qtd.append(b)}
const rotQtd=document.createElement('h3');rotQtd.textContent='Linhas por folha';$('dens').before(rotQtd,qtd);
new MutationObserver(marcaQtd).observe($('fo'),{attributes:true,attributeFilter:['open']});['click','input'].forEach(e=>$('fo').addEventListener(e,()=>setTimeout(marcaQtd)));
const estiloQtd=document.createElement('style');estiloQtd.textContent='#qtd{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:8px}#qtd button{padding:0;min-width:0}';document.head.append(estiloQtd);
