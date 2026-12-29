// Meu Caderno - planos.js (final) - carregar DEPOIS de nuvem.js
// Estado vem do servidor (assinaturas, RLS so a propria linha). localStorage e so cache.
(()=>{const U='https://ndwktxdrqwgalxepmcbl.supabase.co',K='sb_publishable_He6cWssNHWtQ1kaSbaqpPA_lboV7wOH';
const LIMITES={gratuito:{cadernos:8,pdfs:5,flashcards:100,temas:12,iaDia:5},teste:{cadernos:Infinity,pdfs:Infinity,flashcards:Infinity,temas:500,iaDia:30},pro:{cadernos:Infinity,pdfs:Infinity,flashcards:Infinity,temas:500,iaDia:30}};
let estado={estado:'gratuito',testeFim:null,proFim:null,jaTestou:false};try{const c=JSON.parse(localStorage.getItem('plano-cache'));if(c&&LIMITES[c.estado])estado=c}catch(e){}
const ses=()=>{try{return JSON.parse(localStorage.getItem('sb'))}catch(e){return null}};
async function token(){const s=ses();if(!s)return null;
 if(Date.now()<s.x-60000)return s.a;
 const r=await fetch(U+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:s.r})});
 if(!r.ok)return null;const j=await r.json();
 localStorage.setItem('sb',JSON.stringify({a:j.access_token,r:j.refresh_token,x:Date.now()+j.expires_in*1000,id:j.user.id,email:j.user.email}));
 return j.access_token}
const comPrazo=(prom,ms)=>Promise.race([prom,new Promise(r=>setTimeout(()=>r(null),ms))]);
async function carregar(){const t=await comPrazo(token(),8000);if(!t){estado={estado:'gratuito',testeFim:null,proFim:null,jaTestou:false};return estado}
 const r=await comPrazo(fetch(U+'/rest/v1/assinaturas?select=*',{headers:{apikey:K,Authorization:'Bearer '+t},cache:'no-store'}).catch(()=>null),8000);
 if(!r||!r.ok)return estado;const a=(await r.json())[0];const agora=Date.now();
 estado={estado:a?.pro_fim&&new Date(a.pro_fim)>agora?'pro':a?.teste_fim&&new Date(a.teste_fim)>agora?'teste':'gratuito',
  testeFim:a?.teste_fim||null,proFim:a?.pro_fim||null,jaTestou:!!a?.teste_inicio};try{localStorage.setItem('plano-cache',JSON.stringify(estado))}catch(e){}return estado}
window.planoAtual=()=>({...estado,limites:LIMITES[estado.estado]});window.atualizarPlano=carregar;
window.podeCriar=(tipo,atual)=>atual<LIMITES[estado.estado][tipo];
window.avisoLimite=(tipo)=>{const nomes={cadernos:'8 cadernos',pdfs:'5 PDFs',flashcards:'100 flashcards',temas:'12 temas'};
 const d=document.createElement('dialog');d.style.cssText='max-width:92vw;width:420px;border-radius:16px;padding:20px';
 d.innerHTML=`<h2 style="margin:0 0 8px">Limite do gratuito</h2><p>Você chegou ao limite do gratuito (${nomes[tipo]||tipo}). Nada do que você já fez some.</p><p>Teste o Pro por 14 dias, sem cartão, ou assine no lançamento: de <s>R$ 29,90</s> por <b>R$ 19,90 no primeiro ano</b>, com o mesmo valor travado na renovação seguinte. Sem renovação automática.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button id="pl-ver">Ver planos</button><button id="pl-ok">Continuar no gratuito</button></div>`;
 document.body.append(d);d.showModal();
 d.querySelector('#pl-ok').onclick=()=>{d.close();d.remove()};
 d.querySelector('#pl-ver').onclick=async()=>{d.close();d.remove();await carregar();abrir()}};
const fmt=d=>d?new Date(d).toLocaleDateString('pt-BR'):'';
function abrir(){const d=document.createElement('dialog');d.style.cssText='max-width:92vw;width:420px;border-radius:16px;padding:20px';
 const nome=estado.estado==='pro'?'Pro até '+fmt(estado.proFim):estado.estado==='teste'?'Teste Pro até '+fmt(estado.testeFim):'Gratuito';
 d.innerHTML=`<h2 style="margin:0 0 8px">Planos</h2><p>Seu plano: <b>${nome}</b></p>
 <p><b>Gratuito:</b> 8 cadernos, pastas infinitas, 5 PDFs, 100 flashcards, 12 dos 500 temas, IA 5 perguntas por dia.</p>
 <p><b>Pro:</b> cadernos, PDFs e flashcards sem limite prático, todos os 500 temas, IA 30 perguntas por dia.</p>
 <p>No lançamento, de <s>R$ 29,90</s> por <b>R$ 19,90 no primeiro ano</b>, no Pix, com o mesmo valor travado na renovação do ano seguinte. Sem renovação automática.</p>
 <h3 style="margin:14px 0 6px">Como assinar, passo a passo</h3><ol style="margin:0;padding-left:20px">
 <li>Toque em Assinar e chame a gente na DM do Instagram (@codigoocultodev).</li>
 <li>A gente passa a chave Pix na conversa. O valor é R$ 19,90 no primeiro ano.</li>
 <li>Depois de conferir o Pix, a gente libera o Pro na sua conta e avisa na DM. A liberação é manual, feita por uma pessoa, então pode levar um tempo em horário comercial.</li>
 <li>Sem renovação automática: perto do vencimento, a gente avisa antes e você decide.</li></ol>
 <h3 style="margin:14px 0 6px">Perguntas frequentes</h3>
 <p><b>Precisa de cartão?</b> Não. O teste de 14 dias é sem cartão e a assinatura é no Pix.</p>
 <p><b>Se eu não assinar, perco meus cadernos?</b> Não. A conta volta ao gratuito e tudo continua visível e exportável.</p>
 <p><b>Funciona offline?</b> Sim, depois de abrir uma vez. A nuvem sincroniza quando houver internet.</p>
 <p><b>Como faço backup?</b> Em Conta, toque em Fazer backup e guarde o arquivo.</p>
 <p><b>E se eu me arrepender?</b> Chame a gente na DM em até 7 dias da assinatura que a gente resolve, inclusive devolvendo o valor.</p>
 <p id="pl-msg"></p><div style="display:flex;gap:8px;flex-wrap:wrap">
 ${estado.estado==='gratuito'&&!estado.jaTestou?'<button id="pl-teste">Testar o Pro por 14 dias</button>':''}
 <button id="pl-assinar">Assinar no lançamento</button><button id="pl-falar">Falar com a gente</button><button id="pl-fechar">Fechar</button></div>`;
 document.body.append(d);d.showModal();
 d.querySelector('#pl-fechar').onclick=()=>d.close();
 d.querySelector('#pl-assinar').onclick=()=>window.open('https://www.instagram.com/codigoocultodev/','_blank');
 d.querySelector('#pl-falar').onclick=()=>window.open('https://www.instagram.com/codigoocultodev/','_blank');
 const bt=d.querySelector('#pl-teste');if(bt)bt.onclick=async()=>{const t=await token();
  if(!t){d.querySelector('#pl-msg').textContent='Entre na sua conta gratuita pela Nuvem para ativar o teste.';return}
  const r=await fetch(U+'/functions/v1/ativar-teste',{method:'POST',headers:{apikey:K,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:'{}'});
  const j=await r.json().catch(()=>({}));d.querySelector('#pl-msg').textContent=j.mensagem||'Não deu agora. Tente de novo.';
  if(r.ok){await carregar();setTimeout(()=>{d.close();abrir()},900)}}}
function avisoVencimento(){const fim=estado.estado==='teste'?estado.testeFim:estado.estado==='pro'?estado.proFim:null;if(!fim)return;
 const dias=Math.ceil((new Date(fim)-Date.now())/86400000);if(dias>7||dias<0)return;
 const hoje=new Date().toDateString();if(localStorage.getItem('aviso-plano')===hoje)return;
 localStorage.setItem('aviso-plano',hoje);
 const d=document.createElement('dialog');d.style.cssText='max-width:92vw;width:420px;border-radius:16px;padding:20px';
 d.innerHTML=`<h2 style="margin:0 0 8px">${estado.estado==='teste'?'Seu teste':'Seu Pro'} termina em ${dias} dia(s)</h2><p>Nada some: sem assinar, a conta volta ao gratuito e tudo continua visível e exportável.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button id="pl-ver2">Ver planos</button><button id="pl-ok2">Entendi</button></div>`;
 document.body.append(d);d.showModal();
 d.querySelector('#pl-ok2').onclick=()=>{d.close();d.remove()};
 d.querySelector('#pl-ver2').onclick=()=>{d.close();d.remove();abrir()}}
carregar().catch(()=>{}).then(()=>{const por=()=>{const alvo=document.getElementById('troca');if(!alvo)return false;
  if(!document.getElementById('pl-abrir')){const b=document.createElement('button');b.id='pl-abrir';
  b.textContent='Planos';b.onclick=async()=>{await carregar().catch(()=>{});abrir()};alvo.parentElement.append(b)}return true};
 if(!por())document.addEventListener('DOMContentLoaded',por);avisoVencimento()});
})();
