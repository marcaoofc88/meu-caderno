(()=>{const U='https://ndwktxdrqwgalxepmcbl.supabase.co',K='sb_publishable_He6cWssNHWtQ1kaSbaqpPA_lboV7wOH';
let ses=null;try{ses=JSON.parse(localStorage.getItem('sb'))}catch(e){}
const guardar=s=>{ses=s&&{a:s.access_token,r:s.refresh_token,x:Date.now()+s.expires_in*1000,id:s.user.id,email:s.user.email};localStorage.setItem('sb',JSON.stringify(ses))};
async function auth(caminho,corpo){const corta=new AbortController;const rel=setTimeout(()=>corta.abort(),15000);let r;try{r=await fetch(U+'/auth/v1/'+caminho,{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify(corpo),signal:corta.signal})}catch(e){throw Object.assign(new Error('Sem resposta da nuvem. Confira a internet e tente de novo.'),{code:'timeout'})}finally{clearTimeout(rel)}const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.msg||j.error_description||'Erro'),{code:j.error_code});return j}
let renovando=null;
async function token(){if(Date.now()>ses.x-60000){renovando=renovando||auth('token?grant_type=refresh_token',{refresh_token:ses.r}).then(guardar).finally(()=>renovando=null);await renovando}return ses.a}
async function api(caminho,op={}){const corta=new AbortController,rel=setTimeout(()=>corta.abort(),30000);let r;try{r=await fetch(U+caminho,{...op,cache:'no-store',signal:corta.signal,headers:{apikey:K,Authorization:'Bearer '+await token(),...op.headers}})}finally{clearTimeout(rel)}if(!r.ok)throw Object.assign(new Error('nuvem '+r.status),{code:r.status==413?'quota_or_state':r.status});return r}
const q=encodeURIComponent;
const db={collection:()=>({doc:id=>({
get:async()=>{const l=await(await api(`/rest/v1/docs?select=data&id=eq.${q(id)}`)).json();return{exists:!!l.length,data:()=>l[0]?.data}},
set:data=>api('/rest/v1/docs?on_conflict=user_id,id',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'resolution=merge-duplicates'},body:JSON.stringify({id,data})}),
delete:()=>api(`/rest/v1/docs?id=eq.${q(id)}`,{method:'DELETE'})})})};
const assets={upload:async b=>{const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);await api(`/storage/v1/object/pdfs/${ses.id}/${id}`,{method:'POST',headers:{'Content-Type':'application/pdf'},body:b});return{id}},delete:id=>api(`/storage/v1/object/pdfs/${ses.id}/${id}`,{method:'DELETE'})};
window.baixarBlob=id=>api(`/storage/v1/object/authenticated/pdfs/${ses.id}/${id}`);
const downloads={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}};
const b64=b=>new Promise((ok,no)=>{const f=new FileReader;f.onload=()=>ok(f.result.split(',')[1]);f.onerror=no;f.readAsDataURL(b)});
async function reduzir(img){try{const m=await createImageBitmap(img),k=Math.min(1,1280/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=Math.round(m.width*k);c.height=Math.round(m.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(m,0,0,c.width,c.height);return await new Promise(ok=>c.toBlob(ok,'image/jpeg',.8))||img}catch(e){return img}}
let aparelho=localStorage.getItem('aparelho');if(!aparelho){aparelho=Date.now().toString(36)+Math.random().toString(36).slice(2,10);localStorage.setItem('aparelho',aparelho)}
const falha=(code,msg)=>Object.assign(new Error(msg||code),{code});
const sample=async(entrada,op={})=>{const contents=(typeof entrada=='string'?[{role:'user',content:entrada}]:entrada).map(m=>({role:m.role=='assistant'?'model':'user',parts:[{text:String(m.content).slice(0,6000)}]}));
for(let img of op.images||[]){img=await reduzir(img);contents[contents.length-1].parts.push({inline_data:{mime_type:img.type||'image/jpeg',data:await b64(img)}})}
const h={apikey:K,'Content-Type':'application/json','x-aparelho':aparelho};if(ses){try{h.Authorization='Bearer '+await token()}catch(e){}}
const corta=new AbortController;let relogio,parouPor='';
const vivo=()=>{clearTimeout(relogio);relogio=setTimeout(()=>{parouPor='tempo';corta.abort()},45000)};vivo();
const teto=setTimeout(()=>{parouPor='tempo';corta.abort()},120000);
const externo=()=>{parouPor='usuario';corta.abort()};
if(op.signal){if(op.signal.aborted)externo();else op.signal.addEventListener('abort',externo,{once:true})}
let text='';
try{let r;
try{r=await fetch(U+'/functions/v1/hyper-endpoint',{method:'POST',headers:h,body:JSON.stringify({contents}),signal:corta.signal,cache:'no-store'})}
catch(e){throw falha(parouPor=='usuario'?'cancelado':parouPor=='tempo'?'tempo_esgotado':'sem_conexao')}
if(!r.ok){let msg='';try{const j=await r.clone().json();msg=j.mensagem||j.erro||j.message||''}catch(e){}
 throw falha(r.status==429?'rate_limited':r.status==401?'login_necessario':'erro_servidor',msg)}
if(!r.body)throw falha('resposta_vazia');
const leitor=r.body.getReader(),dec=new TextDecoder;
try{for(;;){const{done,value}=await leitor.read();if(done)break;vivo();text+=dec.decode(value,{stream:true});op.onText?.({text})}
 text+=dec.decode();if(text)op.onText?.({text})}
catch(e){if(text.trim()&&parouPor!='usuario')throw Object.assign(falha('resposta_cortada'),{parcial:text});
 throw falha(parouPor=='usuario'?'cancelado':parouPor=='tempo'?'tempo_esgotado':'sem_conexao')}
if(!text.trim())throw falha('resposta_vazia');
return{text,truncated:false}}
finally{clearTimeout(relogio);clearTimeout(teto);if(op.signal)op.signal.removeEventListener('abort',externo)}};
sample.limits=async()=>({images:{}});
window.claude={use:async n=>n=='downloads'?downloads:n=='sample'?sample:!ses?null:n=='db'?db:n=='user'?{id:async()=>ses.id}:n=='assets'?assets:null};
addEventListener('DOMContentLoaded',()=>{
const d=document.createElement('dialog');d.id='nv';
d.innerHTML='<h3>Nuvem</h3><p id="nvm"></p><input id="nve" type="email" placeholder="Seu e-mail" autocomplete="email"><input id="nvs" type="password" placeholder="Senha da nuvem (6 ou mais)" autocomplete="current-password"><div class="row"><button id="nvf">Fechar</button><button id="nvc">Criar conta</button><button id="nvi" class="pri">Entrar</button></div>';
document.body.append(d);const $=i=>document.getElementById(i);
const abrir=()=>{$('ct').close();const on=!!ses;$('nve').hidden=$('nvs').hidden=$('nvc').hidden=on;$('nvi').textContent=on?'Desconectar':'Entrar';$('nvm').textContent=on?'Conectado como '+ses.email:'Entre para salvar seus cadernos na nuvem.';d.showModal()};
const b=document.createElement('button');b.textContent='Nuvem';b.onclick=abrir;$('troca').parentElement.prepend(b);
$('nvf').onclick=()=>d.close();
const esq=document.createElement('button');esq.id='nvr';esq.textContent='Esqueci a senha';esq.style.width='100%';esq.style.marginTop='8px';d.append(esq);
esq.onclick=async()=>{const m=$('nvm');if(ses){novaSenha(await token());return}const email=$('nve').value.trim();if(!email){m.textContent='Digite seu e-mail e toque de novo.';return}
try{await auth('recover?redirect_to='+encodeURIComponent(location.origin+location.pathname),{email});m.textContent='Enviamos um link para o seu e-mail. Abra-o neste celular.'}catch(e){m.textContent='Não consegui enviar agora. Tente daqui a uma hora.'}};
function novaSenha(tk){const x=document.createElement('dialog');x.id='nvn';x.innerHTML='<h3>Nova senha da nuvem</h3><p id="nnm"></p><input id="nns" type="password" placeholder="Nova senha (6 ou mais)"><div class="row"><button id="nnf">Fechar</button><button id="nnk" class="pri">Salvar</button></div>';document.body.append(x);$('nnf').onclick=()=>{x.close();x.remove()};
$('nnk').onclick=async()=>{const p=$('nns').value;if(p.length<6){$('nnm').textContent='Use 6 ou mais caracteres.';return}const r=await fetch(U+'/auth/v1/user',{method:'PUT',headers:{apikey:K,Authorization:'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify({password:p})});$('nnm').textContent=r.ok?'Senha trocada.':'O link venceu ou a senha foi recusada.'};d.close();x.showModal()}
const h=new URLSearchParams(location.hash.slice(1));if(h.get('type')=='recovery'){history.replaceState(null,'',location.pathname);setTimeout(()=>novaSenha(h.get('access_token')),300)}
async function entrar(novo){const email=$('nve').value.trim(),password=$('nvs').value,m=$('nvm');if(!email||password.length<6){m.textContent='Digite o e-mail e uma senha de 6 ou mais caracteres.';return}m.textContent='Conectando…';
try{const j=await auth(novo?'signup':'token?grant_type=password',{email,password});if(!j.access_token){m.textContent='Confirme o e-mail que enviamos e depois toque em Entrar.';return}guardar(j);location.reload()}
catch(e){m.textContent=e.code=='invalid_credentials'?'E-mail ou senha incorretos.':e.code=='signup_disabled'?'Novas contas estão desativadas.':e.code=='user_already_exists'?'Essa conta já existe. Toque em Entrar.':'Não deu certo: '+e.message}}
$('nvc').onclick=()=>entrar(true);$('nvi').onclick=()=>{if(ses){localStorage.removeItem('sb');location.reload()}else entrar(false)}})})();
