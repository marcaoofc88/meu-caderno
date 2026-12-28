// Meu Caderno - planos.js (final) - carregar DEPOIS de nuvem.js
// Estado vem do servidor (assinaturas, RLS so a propria linha). localStorage e so cache.
(()=>{const U='https://ndwktxdrqwgalxepmcbl.supabase.co',K='sb_publishable_He6cWssNHWtQ1kaSbaqpPA_lboV7wOH';
const LIMITES={gratuito:{cadernos:8,pdfs:5,flashcards:100,temas:12,iaDia:5},teste:{cadernos:Infinity,pdfs:Infinity,flashcards:Infinity,temas:57,iaDia:30},pro:{cadernos:Infinity,pdfs:Infinity,flashcards:Infinity,temas:57,iaDia:30}};
let estado={estado:'gratuito',testeFim:null,proFim:null,jaTestou:false};try{const c=JSON.parse(localStorage.getItem('plano-cache'));if(c&&LIMITES[c.estado])estado=c}catch(e){}
const ses=()=>{try{return JSON.parse(localStorage.getItem('sb'))}catch(e){return null}};
async function token(){const s=ses();if(!s)return null;
 if(Date.now()<s.x-60000)return s.a;
 const r=await fetch(U+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:s.r})});
 if(!r.ok)return null;const j=await r.json();
 localStorage.setItem('sb',JSON.stringify({a:j.access_token,r:j.refresh_token,x:Date.now()+j.expires_in*1000,id:j.user.id,email:j.user.email}));
 return j.access_token}
async function carregar(){const t=await token();if(!t){estado={estado:'gratuito',testeFim:null,proFim:null,jaTestou:false};return estado}
 const r=await fetch(U+'/rest/v1/assinaturas?select=*',{headers:{apikey:K,Authorization:'Bearer '+t},cache:'no-store'});
 if(!r.ok)return estado;const a=(await r.json())[0];const agora=Date.now();
 estado={estado:a?.pro_fim&&new Date(a.pro_fim)>agora?'pro':a?.teste_fim&&new Date(a.teste_fim)>agora?'teste':'gratuito',
  testeFim:a?.teste_fim||null,proFim:a?.pro_fim||null,jaTestou:!!a?.teste_inicio};try{localStorage.setItem('plano-cache',JSON.stringify(estado))}catch(e){}return estado}
window.planoAtual=()=>({...estado,limites:LIMITES[estado.estado]});window.atualizarPlano=carregar;
window.podeCriar=(tipo,atual)=>atual<LIMITES[estado.estado][tipo];
window.avisoLimite=(tipo)=>{const nomes={cadernos:'8 cadernos',pdfs:'5 PDFs',flashcards:'100 flashcards',temas:'12 temas'};
 alert('Você chegou ao limite do gratuito ('+nomes[tipo]+'). Teste o Pro por 14 dias ou assine no lançamento: de R$ 29,90 por R$ 19,90 no primeiro ano, com o mesmo valor travado na renovação seguinte.')};
const fmt=d=>d?new Date(d).toLocaleDateString('pt-BR'):'';
function abrir(){const d=document.createElement('dialog');d.style.cssText='max-width:92vw;width:420px;border-radius:16px;padding:20px';
 const nome=estado.estado==='pro'?'Pro até '+fmt(estado.proFim):estado.estado==='teste'?'Teste Pro até '+fmt(estado.testeFim):'Gratuito';
 d.innerHTML=`<h2 style="margin:0 0 8px">Planos</h2><p>Seu plano: <b>${nome}</b></p>
 <p><b>Gratuito:</b> 8 cadernos, pastas infinitas, 5 PDFs, 100 flashcards, 12 dos 57 temas, IA 5 perguntas por dia.</p>
 <p><b>Pro:</b> cadernos, PDFs e flashcards sem limite prático, todos os 57 temas, IA 30 perguntas por dia.</p>
 <p>No lançamento, de <s>R$ 29,90</s> por <b>R$ 19,90 no primeiro ano</b>, no Pix, com o mesmo valor travado na renovação do ano seguinte. Sem renovação automática.</p>
 <p id="pl-msg"></p><div style="display:flex;gap:8px;flex-wrap:wrap">
 ${estado.estado==='gratuito'&&!estado.jaTestou?'<button id="pl-teste">Testar o Pro por 14 dias</button>':''}
 <button id="pl-assinar">Assinar no lançamento</button><button id="pl-fechar">Fechar</button></div>`;
 document.body.append(d);d.showModal();
 d.querySelector('#pl-fechar').onclick=()=>d.close();
 d.querySelector('#pl-assinar').onclick=()=>window.open('https://www.instagram.com/codigoocultodev/','_blank');
 const bt=d.querySelector('#pl-teste');if(bt)bt.onclick=async()=>{const t=await token();
  if(!t){d.querySelector('#pl-msg').textContent='Entre na sua conta gratuita pela Nuvem para ativar o teste.';return}
  const r=await fetch(U+'/functions/v1/ativar-teste',{method:'POST',headers:{apikey:K,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:'{}'});
  const j=await r.json().catch(()=>({}));d.querySelector('#pl-msg').textContent=j.mensagem||'Não deu agora. Tente de novo.';
  if(r.ok){await carregar();setTimeout(()=>{d.close();abrir()},900)}}}
function avisoVencimento(){const fim=estado.estado==='teste'?estado.testeFim:estado.estado==='pro'?estado.proFim:null;if(!fim)return;
 const dias=Math.ceil((new Date(fim)-Date.now())/86400000);if(dias>7||dias<0)return;
 const hoje=new Date().toDateString();if(localStorage.getItem('aviso-plano')===hoje)return;
 localStorage.setItem('aviso-plano',hoje);
 alert((estado.estado==='teste'?'Seu teste':'Seu Pro')+' termina em '+dias+' dia(s). Nada some: sem assinar, a conta volta ao gratuito e tudo continua visível e exportável.')}
carregar().then(()=>{const alvo=document.getElementById('troca');if(alvo){const b=document.createElement('button');
 b.textContent='Planos';b.onclick=async()=>{await carregar();abrir()};alvo.parentElement.append(b)}avisoVencimento()});
})();
