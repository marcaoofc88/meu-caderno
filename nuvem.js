(()=>{const U='https://ndwktxdrqwgalxepmcbl.supabase.co',K='sb_publishable_He6cWssNHWtQ1kaSbaqpPA_lboV7wOH';
let ses=null;try{ses=JSON.parse(localStorage.getItem('sb'))}catch(e){}
const guardar=s=>{ses=s&&{a:s.access_token,r:s.refresh_token,x:Date.now()+s.expires_in*1000,id:s.user.id,email:s.user.email};localStorage.setItem('sb',JSON.stringify(ses))};
async function auth(caminho,corpo){const r=await fetch(U+'/auth/v1/'+caminho,{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify(corpo)}),j=await r.json();if(!r.ok)throw Object.assign(new Error(j.msg||j.error_description||'Erro'),{code:j.error_code});return j}
let renovando=null;
async function token(){if(Date.now()>ses.x-60000){renovando=renovando||auth('token?grant_type=refresh_token',{refresh_token:ses.r}).then(guardar).finally(()=>renovando=null);await renovando}return ses.a}
async function api(caminho,op={}){const r=await fetch(U+caminho,{...op,cache:'no-store',headers:{apikey:K,Authorization:'Bearer '+await token(),...op.headers}});if(!r.ok)throw Object.assign(new Error('nuvem '+r.status),{code:r.status==413?'quota_or_state':r.status});return r}
const q=encodeURIComponent;
const db={collection:()=>({doc:id=>({
get:async()=>{const l=await(await api(`/rest/v1/docs?select=data&id=eq.${q(id)}`)).json();return{exists:!!l.length,data:()=>l[0]?.data}},
set:data=>api('/rest/v1/docs?on_conflict=user_id,id',{method:'POST',headers:{'Content-Type':'application/json',Prefer:'resolution=merge-duplicates'},body:JSON.stringify({id,data})}),
delete:()=>api(`/rest/v1/docs?id=eq.${q(id)}`,{method:'DELETE'})})})};
const assets={upload:async b=>{const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);await api(`/storage/v1/object/pdfs/${ses.id}/${id}`,{method:'POST',headers:{'Content-Type':'application/pdf'},body:b});return{id}},delete:id=>api(`/storage/v1/object/pdfs/${ses.id}/${id}`,{method:'DELETE'})};
window.baixarBlob=id=>api(`/storage/v1/object/authenticated/pdfs/${ses.id}/${id}`);
const downloads={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}};
const b64=b=>new Promise((ok,no)=>{const f=new FileReader;f.onload=()=>ok(f.result.split(',')[1]);f.onerror=no;f.readAsDataURL(b)});
const sample=async(entrada,op={})=>{const contents=(typeof entrada=='string'?[{role:'user',content:entrada}]:entrada).map(m=>({role:m.role=='assistant'?'model':'user',parts:[{text:m.content}]}));
for(const img of op.images||[])contents[contents.length-1].parts.push({inline_data:{mime_type:img.type||'image/png',data:await b64(img)}});
const j=await(await api('/functions/v1/hyper-endpoint',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents})}).catch(e=>{if(e.code==429)e.code='rate_limited';throw e})).json();op.onText?.({text:j.text});return j};
sample.limits=async()=>({images:{}});
window.claude={use:async n=>n=='downloads'?downloads:!ses?null:n=='sample'?sample:n=='db'?db:n=='user'?{id:async()=>ses.id}:n=='assets'?assets:null};
addEventListener('DOMContentLoaded',()=>{
const d=document.createElement('dialog');d.id='nv';
d.innerHTML='<h3>Nuvem</h3><p id="nvm"></p><input id="nve" type="email" placeholder="Seu e-mail" autocomplete="email"><input id="nvs" type="password" placeholder="Senha da nuvem (6 ou mais)" autocomplete="current-password"><div class="row"><button id="nvf">Fechar</button><button id="nvc">Criar conta</button><button id="nvi" class="pri">Entrar</button></div>';
document.body.append(d);const $=i=>document.getElementById(i);
const abrir=()=>{$('ct').close();const on=!!ses;$('nve').hidden=$('nvs').hidden=$('nvc').hidden=on;$('nvi').textContent=on?'Desconectar':'Entrar';$('nvm').textContent=on?'Conectado como '+ses.email:'Entre para salvar seus cadernos na nuvem.';d.showModal()};
const b=document.createElement('button');b.textContent='☁️ Nuvem';b.onclick=abrir;$('troca').parentElement.prepend(b);
$('nvf').onclick=()=>d.close();
async function entrar(novo){const email=$('nve').value.trim(),password=$('nvs').value,m=$('nvm');if(!email||password.length<6){m.textContent='Digite o e-mail e uma senha de 6 ou mais caracteres.';return}m.textContent='Conectando…';
try{const j=await auth(novo?'signup':'token?grant_type=password',{email,password});if(!j.access_token){m.textContent='Confirme o e-mail que enviamos e depois toque em Entrar.';return}guardar(j);location.reload()}
catch(e){m.textContent=e.code=='invalid_credentials'?'E-mail ou senha incorretos.':e.code=='signup_disabled'?'Novas contas estão desativadas.':e.code=='user_already_exists'?'Essa conta já existe. Toque em Entrar.':'Não deu certo: '+e.message}}
$('nvc').onclick=()=>entrar(true);$('nvi').onclick=()=>{if(ses){localStorage.removeItem('sb');location.reload()}else entrar(false)}})})();
