/* Botoes da barra: catalogo "Todos os botoes" (ligar/desligar cada um) +
   botoes novos que funcionam sem backend. Frente missoes/botoes.
   - Nao altera ap.ordemBarra: a ordem salva do usuario e a base; expostos
     entram depois dela. Estado novo e opcional em ap.botoesNovos
     ({v:1,expostos:[],ocultos:[]}), dentro de mc/aparencia (backup v2 leva,
     app antigo ignora, backup sem o campo = padrao atual).
   - Botao novo nasce desligado da barra, dentro de Mais; ferramenta direta
     nasce dentro do grupo. Desligar item da barra manda para Mais.
     "Mais" e protegido para ninguem ficar preso sem o catalogo.
   - Icones: chaves estaveis bn-* em IC; botoes com data-botao="<id>" e
     classe bn-btn (existentes ganham so data-botao). Catalogo: classes bn-*.
   - Catalogo e busca sao montados sob demanda, nao na abertura do app. */
(() => {
'use strict';
/* ---------- catalogo (metadados puros) ---------- */
const BN_CATALOGO = [
  // id, nome, grupo (barra|mais|direta|novo), onde fica desligado, descricao
  ['pastas','Pastas','barra','Mais','Ir para outra pasta ou caderno'],
  ['canetas','Canetas','barra','Mais','Grupo: Caneta, Lápis, Tinteiro e Marcar'],
  ['borracha','Borracha','barra','Mais','Apagar traços e objetos'],
  ['formas','Formas','barra','Mais','Grupo: Reta, Seta, Retângulo, Elipse e Triângulo'],
  ['escrever','Escrever','barra','Mais','Grupo: Texto, Nota e Fita'],
  ['selecionar','Selecionar','barra','Mais','Selecionar para mover, girar e mudar'],
  ['mais','Mais','barra','','Abre o painel com o restante das ferramentas'],
  ['cor','Cor','barra','Mais','Cor e espessura da tinta'],
  ['mover','Mover','mais','Mais','Arrastar a folha sem escrever'],
  ['laser','Laser','mais','Mais','Ponteiro temporário para apresentar'],
  ['folha','Folha','mais','Mais','Tamanho, cor e linhas da folha'],
  ['barra','Barra','mais','Mais','Posição, tamanho, ordem e catálogo de botões'],
  ['ferr-p','Caneta','direta','grupo Canetas','Usar a caneta direto, sem abrir o grupo Canetas'],
  ['ferr-g','Lápis','direta','grupo Canetas','Usar o lápis direto, sem abrir o grupo Canetas'],
  ['ferr-t','Tinteiro','direta','grupo Canetas','Usar o tinteiro direto, sem abrir o grupo Canetas'],
  ['ferr-h','Marcar','direta','grupo Canetas','Usar o marca-texto direto, sem abrir o grupo Canetas'],
  ['ferr-l','Reta','direta','grupo Formas','Desenhar reta direto, sem abrir o grupo Formas'],
  ['ferr-a','Seta','direta','grupo Formas','Desenhar seta direto, sem abrir o grupo Formas'],
  ['ferr-r','Retângulo','direta','grupo Formas','Desenhar retângulo direto, sem abrir o grupo Formas'],
  ['ferr-e','Elipse','direta','grupo Formas','Desenhar elipse direto, sem abrir o grupo Formas'],
  ['ferr-v','Triângulo','direta','grupo Formas','Desenhar triângulo direto, sem abrir o grupo Formas'],
  ['ferr-x','Texto','direta','grupo Escrever','Texto digitado direto, sem abrir o grupo Escrever'],
  ['ferr-n','Nota','direta','grupo Escrever','Nota adesiva direta, sem abrir o grupo Escrever'],
  ['ferr-f','Fita','direta','grupo Escrever','Fita direta, sem abrir o grupo Escrever'],
  ['todos-botoes','Botões','novo','Mais','Abrir o catálogo para ligar e desligar botões'],
  ['desfazer','Desfazer','novo','Mais','Desfazer a última mudança'],
  ['refazer','Refazer','novo','Mais','Refazer o que foi desfeito'],
  ['buscar','Buscar','novo','Mais','Buscar texto digitado e notas neste caderno'],
  ['calculadora','Calculadora','novo','Mais','Calculadora sem sair da página'],
  ['foco','Foco','novo','Mais','Timer e cronômetro de estudo'],
  ['imagem','Imagem','novo','Mais','Inserir imagem na página'],
  ['nova-pagina','Nova página','novo','Mais','Adicionar página depois desta'],
  ['pauta','Pauta','novo','Mais','Pautado, quadriculado, pontilhado ou liso'],
  ['zoom','Zoom','novo','Mais','Aproximar, afastar e centralizar'],
  ['centralizar','Centralizar','novo','Mais','Enquadrar a folha na tela'],
  ['conta-gotas','Conta-gotas','novo','Mais','Pegar uma cor já usada na página'],
  ['selecionar-tudo','Tudo','novo','Mais','Selecionar tudo desta página'],
  ['duplicar','Duplicar','novo','Mais','Duplicar o que está selecionado'],
  ['copiar','Copiar','novo','Mais','Copiar a seleção (vale entre páginas)'],
  ['colar','Colar','novo','Mais','Colar o que foi copiado'],
  ['espelhar','Espelhar','novo','Mais','Espelhar a seleção na horizontal'],
  ['girar','Girar','novo','Mais','Girar a seleção em 90 graus'],
  ['alinhar','Alinhar','novo','Mais','Alinhar e distribuir a seleção'],
  ['camada','Camada','novo','Mais','Trazer para frente ou enviar para trás'],
  ['travar-vista','Travar vista','novo','Mais','Impedir pinça e rolagem acidentais'],
  ['tela-cheia','Tela cheia','novo','Mais','Entrar ou sair da tela cheia'],
  ['exportar','Exportar','novo','Mais','Exportar o caderno em PDF'],
].map(([id,nome,grupo,onde,desc]) => ({id,nome,grupo,onde,desc,protegido:id==='mais'}));
/* Organizacao por funcao (painel Mais + catalogo): cada um dos 47 botoes
   entra em exatamente um grupo; a ordem da lista e a ordem de exibicao
   dentro do grupo no catalogo. Nao muda estado salvo nem ordem da barra. */
const BN_FUNCOES = [
  ['escrever-apagar','Escrever e apagar',
    ['canetas','ferr-p','ferr-g','ferr-t','ferr-h','cor','conta-gotas','borracha']],
  ['formas-texto','Formas e texto',
    ['formas','ferr-l','ferr-a','ferr-r','ferr-e','ferr-v','escrever','ferr-x','ferr-n','ferr-f','imagem']],
  ['selecionar-editar','Selecionar e editar',
    ['selecionar','selecionar-tudo','duplicar','copiar','colar','espelhar','girar','alinhar','camada','desfazer','refazer']],
  ['estudo','Estudo',
    ['buscar','calculadora','foco']],
  ['pagina-caderno','Página e caderno',
    ['pastas','nova-pagina','folha','pauta','exportar']],
  ['vista-barra','Vista e barra',
    ['mover','laser','zoom','centralizar','travar-vista','tela-cheia','mais','barra','todos-botoes']],
].map(([id,titulo,ids]) => ({id,titulo,ids}));
const BN_FUNCAO_POR_ID = {};
for(const f of BN_FUNCOES) for(const id of f.ids) BN_FUNCAO_POR_ID[id] = f;
for(const b of BN_CATALOGO){
  const f = BN_FUNCAO_POR_ID[b.id];
  b.funcao = f ? f.id : '';
  b.tituloFuncao = f ? f.titulo : '';
}
const BN_POR_ID = Object.fromEntries(BN_CATALOGO.map(b => [b.id,b]));
const BN_BARRA = BN_CATALOGO.filter(b => b.grupo==='barra').map(b => b.id);
const BN_NOVOS = BN_CATALOGO.filter(b => b.grupo==='novo').map(b => b.id);

/* ---------- estado puro (testavel sem DOM) ---------- */
function bnSanear(bruto){
  const limpa = (lista, aceita) => Array.isArray(lista)
    ? lista.filter((id,i) => aceita(id) && lista.indexOf(id)===i) : [];
  const expostos = limpa(bruto && bruto.expostos, id => BN_POR_ID[id] && BN_POR_ID[id].grupo!=='barra');
  const ocultos = limpa(bruto && bruto.ocultos, id => BN_BARRA.includes(id) && !BN_POR_ID[id].protegido);
  return {v:1, expostos, ocultos};
}
function bnNaBarra(estado,id){
  const b = BN_POR_ID[id]; if(!b) return false;
  return b.grupo==='barra' ? !estado.ocultos.includes(id) : estado.expostos.includes(id);
}
function bnAlternar(bruto,id,ligar){
  const e = bnSanear(bruto), b = BN_POR_ID[id];
  if(!b || b.protegido) return e;
  if(b.grupo==='barra'){
    e.ocultos = ligar ? e.ocultos.filter(x => x!==id) : [...e.ocultos.filter(x => x!==id), id];
  } else {
    e.expostos = ligar ? [...e.expostos.filter(x => x!==id), id] : e.expostos.filter(x => x!==id);
  }
  return e;
}
function bnMoverExposto(bruto,id,dir){
  const e = bnSanear(bruto), i = e.expostos.indexOf(id), j = i + dir;
  if(i<0 || j<0 || j>=e.expostos.length) return e;
  [e.expostos[i],e.expostos[j]] = [e.expostos[j],e.expostos[i]];
  return e;
}
/* ordem = {barra:[ids], mais:[ids]} salva do usuario (nunca alterada aqui).
   Resultado: barra na ordem do usuario + expostos; Mais na ordem do usuario
   + itens da barra desligados + novos desligados. Diretas desligadas ficam
   no grupo, nao entram em Mais. */
function bnCompor(ordem, bruto){
  const e = bnSanear(bruto);
  const barraOrd = (ordem && ordem.barra || BN_BARRA).filter(id => BN_BARRA.includes(id));
  const maisOrd = (ordem && ordem.mais || []).filter(id => BN_POR_ID[id] && BN_POR_ID[id].grupo==='mais');
  return {
    barra: [...barraOrd.filter(id => !e.ocultos.includes(id)), ...e.expostos],
    mais: [...maisOrd.filter(id => !e.expostos.includes(id)),
           ...barraOrd.filter(id => e.ocultos.includes(id)),
           ...BN_NOVOS.filter(id => !e.expostos.includes(id))],
  };
}

/* ---------- funcoes puras das acoes novas ---------- */
const bnNormalizar = t => String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function bnBuscarTexto(paginas, termo){
  const q = bnNormalizar(termo).trim(); if(!q || !Array.isArray(paginas)) return [];
  const achados = [];
  paginas.forEach((pg,pagina) => (pg && pg.o || []).forEach((o,indice) => {
    if(!o || o.t!=='x' || typeof o.s!=='string') return;
    const i = bnNormalizar(o.s).indexOf(q); if(i<0) return;
    const ini = Math.max(0,i-24), fim = Math.min(o.s.length, i+q.length+36);
    achados.push({pagina, indice, texto:o.s,
      trecho:(ini?'…':'') + o.s.slice(ini,fim).replace(/\s+/g,' ') + (fim<o.s.length?'…':'')});
  }));
  return achados;
}
/* agrupa ids por funcao, na ordem dos grupos, estavel dentro do grupo
   (quem chama decide a ordem interna: catalogo usa a lista do grupo,
   painel Mais preserva a ordem que ja vinha de ordemMaisAtual). */
function bnAgrupar(ids){
  const vistos = new Set(), porFuncao = new Map(BN_FUNCOES.map(f => [f.id, []]));
  for(const id of ids || []){
    const b = BN_POR_ID[id];
    if(!b || vistos.has(id) || !porFuncao.has(b.funcao)) continue;
    vistos.add(id); porFuncao.get(b.funcao).push(id);
  }
  return BN_FUNCOES.filter(f => porFuncao.get(f.id).length)
    .map(f => ({funcao:f.id, titulo:f.titulo, ids:porFuncao.get(f.id)}));
}
/* busca do catalogo/painel: nome + descricao + grupo, sem acento;
   filtroEstado: 'todos' | 'barra' (expostos) | 'fora'. */
function bnFiltrarCatalogo(termo, filtroEstado, bruto){
  const q = bnNormalizar(termo).trim(), estado = bnSanear(bruto);
  const achados = BN_CATALOGO.filter(b => {
    const ligado = bnNaBarra(estado, b.id);
    if(filtroEstado==='barra' && !ligado) return false;
    if(filtroEstado==='fora' && ligado) return false;
    if(!q) return true;
    const alvo = bnNormalizar(b.nome + ' ' + b.desc + ' ' + b.tituloFuncao + ' ' + b.onde);
    return q.split(/\s+/).every(palavra => alvo.includes(palavra));
  });
  if(q) achados.sort((a,b) =>
    (bnNormalizar(b.nome).includes(q) ? 1 : 0) - (bnNormalizar(a.nome).includes(q) ? 1 : 0));
  return achados.map(b => b.id);
}
const bnClonar = v => (typeof structuredClone==='function' ? structuredClone(v) : JSON.parse(JSON.stringify(v)));
function bnEspelharObjetos(objs, cx, boxFn){
  return objs.map(o => {
    const n = {...o};
    if(o.q) n.q = o.q.map(p => [2*cx-p[0], p[1], ...p.slice(2)]);
    if(o.q && 'rev'.includes(o.t) && n.q.length===2)
      n.q = [[Math.min(n.q[0][0],n.q[1][0]), n.q[0][1]],[Math.max(n.q[0][0],n.q[1][0]), n.q[1][1]]];
    if(o.t==='F'){ if(n.esp) delete n.esp; else n.esp = 1; }
    if(o.t==='i' && o.a) n.a = [2*cx-o.a[0]-(o.W||0), o.a[1]];
    else if(o.a){ const b = boxFn(o); n.a = [2*cx-b[2]+(o.a[0]-b[0]), o.a[1]]; } /* caixa-texto: preserva o respiro do legado */
    if(o.rot){ n.rot = -o.rot; if(Math.abs(n.rot)<1e-9) delete n.rot; }
    return n;
  });
}
function bnAlinhar(objs, modo, boxFn){
  if(!objs || objs.length<2) return null;
  const bs = objs.map(boxFn);
  const u = [Math.min(...bs.map(b=>b[0])), Math.min(...bs.map(b=>b[1])),
             Math.max(...bs.map(b=>b[2])), Math.max(...bs.map(b=>b[3]))];
  return bs.map(b => {
    if(modo==='esq') return [u[0]-b[0],0];
    if(modo==='dir') return [u[2]-b[2],0];
    if(modo==='centro') return [(u[0]+u[2]-b[0]-b[2])/2,0];
    if(modo==='topo') return [0,u[1]-b[1]];
    if(modo==='base') return [0,u[3]-b[3]];
    if(modo==='meio') return [0,(u[1]+u[3]-b[1]-b[3])/2];
    return [0,0];
  });
}
function bnDistribuir(objs, eixo, boxFn){
  if(!objs || objs.length<3) return null;
  const bs = objs.map(boxFn), k = eixo==='y' ? 1 : 0;
  const centros = bs.map(b => (b[k]+b[k+2])/2);
  const ordem = objs.map((_,i) => i).sort((a,b) => centros[a]-centros[b]);
  const ini = centros[ordem[0]], fim = centros[ordem[ordem.length-1]];
  if(!(fim>ini)) return null;
  const passo = (fim-ini)/(ordem.length-1), desloc = objs.map(() => [0,0]);
  ordem.forEach((idx,pos) => { desloc[idx][k] = ini + passo*pos - centros[idx]; });
  return desloc;
}
function bnCamada(objs, selecionados, modo){
  const sel = new Set(selecionados), dentro = objs.filter(o => sel.has(o));
  if(!dentro.length) return objs.slice();
  if(modo==='frente') return [...objs.filter(o => !sel.has(o)), ...dentro];
  if(modo==='tras') return [...dentro, ...objs.filter(o => !sel.has(o))];
  const a = objs.slice();
  if(modo==='subir'){ for(let i=a.length-2;i>=0;i--) if(sel.has(a[i]) && !sel.has(a[i+1])) [a[i],a[i+1]]=[a[i+1],a[i]]; }
  if(modo==='descer'){ for(let i=1;i<a.length;i++) if(sel.has(a[i]) && !sel.has(a[i-1])) [a[i],a[i-1]]=[a[i-1],a[i]]; }
  return a;
}
function bnZoomVista(vista, fator, cx, cy){
  const s = Math.max(.2, Math.min(6, vista.s * fator));
  const wx = (cx-vista.x)/vista.s, wy = (cy-vista.y)/vista.s;
  return {x:cx-wx*s, y:cy-wy*s, s};
}
const BN_API = {catalogo:BN_CATALOGO, funcoes:BN_FUNCOES, agrupar:bnAgrupar,
  filtrarCatalogo:bnFiltrarCatalogo, sanear:bnSanear, naBarra:bnNaBarra, alternar:bnAlternar,
  moverExposto:bnMoverExposto, compor:bnCompor, buscarTexto:bnBuscarTexto, clonar:bnClonar,
  espelharObjetos:bnEspelharObjetos, alinhar:bnAlinhar, distribuir:bnDistribuir,
  camada:bnCamada, zoomVista:bnZoomVista, normalizar:bnNormalizar};
if(typeof document==='undefined'){ if(typeof module!=='undefined') module.exports = BN_API; return; }

/* ---------- DOM (app) ---------- */
Object.assign(IC,{
  'bn-botoes':'M4 7h16M4 17h16M9 4v6M15 14v6',
  'bn-buscar':'M11 5a6 6 0 100 12 6 6 0 000-12M16 16l5 5',
  'bn-calc':'M6 3h12v18H6zM9 7h6M9 12h0M12 12h0M15 12h0M9 16h0M12 16h0M15 16h0',
  'bn-foco':'M12 6a8 8 0 100 16 8 8 0 000-16M12 10v4l3 2M9 2h6',
  'bn-imagem':'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.5',
  'bn-nova':'M6 3h9l4 4v14H6zM12 11v6M9 14h6',
  'bn-pauta':'M4 6h16M4 11h16M4 16h16M4 21h10',
  'bn-zoom':'M11 5a6 6 0 100 12 6 6 0 000-12M16 16l5 5M8.5 11h5M11 8.5v5',
  'bn-centro':'M12 5a7 7 0 100 14 7 7 0 000-14M12 2v5M12 17v5M2 12h5M17 12h5',
  'bn-gotas':'M14 4l6 6M17 7l-9 9-4 4-1 1M13 7l4 4M7 13l4 4',
  'bn-tudo':'M4 4h16v16H4zM8 12l3 3 5-6',
  'bn-duplicar':'M9 9h11v11H9zM5 15V4h11',
  'bn-copiar':'M9 9h11v11H9zM5 15V4h11M13 13h4',
  'bn-colar':'M7 4h10v3H7zM7 6H5v15h14V6h-2M9 12h6M9 16h4',
  'bn-espelhar':'M12 3v18M8 8L4 12l4 4M16 8l4 4-4 4',
  'bn-girar':'M20 12a8 8 0 11-2.3-5.6M20 3v5h-5',
  'bn-alinhar':'M5 4v16M9 7h10M9 12h7M9 17h12',
  'bn-camada':'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  'bn-travar':'M7 11V8a5 5 0 0110 0v3M5 11h14v10H5zM12 15v3',
  'bn-cheia':'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  'bn-exportar':'M6 3h9l4 4v14H6zM12 17V9M8.5 12.5L12 9l3.5 3.5',
  'bn-desfazer':'M9 7L4 12l5 5M4 12h10a6 6 0 016 6',
  'bn-refazer':'M15 7l5 5-5 5M20 12H10a6 6 0 00-6 6',
});
const bnEstilo = document.createElement('style');
bnEstilo.textContent = `
#bc{overflow-y:auto;overscroll-behavior:none}
.bn-catalogo{margin-top:14px}
.bn-catalogo h3{margin:0 0 4px}
.bn-nota{margin:0 0 8px;opacity:.78;font-size:13px}
.bn-busca-campo{display:block;width:100%;box-sizing:border-box;min-height:44px;margin:0 0 8px;padding:8px 12px;border:1px solid color-mix(in srgb,var(--g1) 38%,var(--bd));border-radius:14px;background:var(--card);color:var(--tx);font-size:16px}
.bn-catalogo-topo{position:sticky;top:0;z-index:2;margin:0 -4px;padding:8px 4px;background:linear-gradient(var(--gd),color-mix(in srgb,var(--g1) 12%,var(--card)),color-mix(in srgb,var(--g2) 12%,var(--card)));border-bottom:1px solid color-mix(in srgb,var(--g1) 30%,var(--bd))}
.bn-filtros{display:flex;flex-wrap:wrap;gap:6px;margin:0}
.bn-filtros button{min-height:38px;padding:4px 12px;border-radius:99px;font-size:13px;font-weight:700;border:1px solid color-mix(in srgb,var(--g1) 38%,var(--bd));background:color-mix(in srgb,var(--g1) 10%,var(--card));color:var(--tx)}
.bn-filtros button.on{background:linear-gradient(var(--gd),color-mix(in srgb,var(--g1) 55%,#000),color-mix(in srgb,var(--g2) 55%,#000));color:#fff;border-color:transparent}
.bn-grupo{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:16px 0 6px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:color-mix(in srgb,var(--g1) 55%,var(--tx))}
.bn-grupo .bn-grupo-conta{flex:none;padding:2px 8px;border-radius:99px;letter-spacing:0;text-transform:none;font-size:11px;background:color-mix(in srgb,var(--g1) 16%,var(--card));color:var(--tx)}
.bn-linha{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:7px 8px;margin-bottom:6px;border:1px solid color-mix(in srgb,var(--g1) 32%,var(--bd));border-radius:16px;background:linear-gradient(var(--gd),color-mix(in srgb,var(--g1) 10%,var(--card)),color-mix(in srgb,var(--g2) 10%,var(--card)))}
.bn-linha[data-estado="na-barra"]{border-color:color-mix(in srgb,var(--g1) 62%,var(--bd));background:linear-gradient(var(--gd),color-mix(in srgb,var(--g1) 22%,var(--card)),color-mix(in srgb,var(--g2) 22%,var(--card)))}
.bn-linha .bn-ic{display:flex;flex:none;width:36px;height:36px;align-items:center;justify-content:center;border-radius:12px;background:color-mix(in srgb,var(--g1) 16%,var(--card))}
.bn-linha .bn-ic svg{width:21px;height:21px}
.bn-linha .bn-txt{flex:1 1 150px;min-width:0}
.bn-linha .bn-txt b{display:block;font-size:14px}
.bn-linha .bn-txt small{display:block;opacity:.75;font-size:12px;line-height:1.35}
.bn-selo{display:inline-flex;align-items:center;gap:5px;margin-left:7px;padding:1px 8px;border-radius:99px;vertical-align:2px;font-size:10px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;background:linear-gradient(var(--gd),color-mix(in srgb,var(--g1) 55%,#000),color-mix(in srgb,var(--g2) 55%,#000));color:#fff}
.bn-selo::before{content:"";width:6px;height:6px;border-radius:50%;background:#fff}
.bn-linha button{flex:none;min-height:42px;padding:4px 10px;border-radius:12px;font-size:13px}
.bn-linha .bn-seta{min-width:42px;padding:4px 6px;font-size:16px;font-weight:800}
.bn-linha .bn-seta:disabled{opacity:.32}
.bn-alterna{display:inline-flex;align-items:center;gap:8px;font-weight:700;border:1px solid color-mix(in srgb,var(--g1) 38%,var(--bd));background:color-mix(in srgb,var(--g1) 8%,var(--card));color:var(--tx)}
.bn-alterna .bn-bolinha{order:-1;position:relative;flex:none;width:30px;height:17px;border-radius:99px;background:color-mix(in srgb,var(--tx) 28%,var(--card));transition:background .15s}
.bn-alterna .bn-bolinha::after{content:"";position:absolute;top:2px;left:2px;width:13px;height:13px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0006;transition:left .15s}
.bn-alterna.on{background:linear-gradient(var(--gd),color-mix(in srgb,var(--g1) 55%,#000),color-mix(in srgb,var(--g2) 55%,#000));color:#fff;border-color:transparent}
.bn-alterna.on .bn-bolinha{background:#ffffff55}
.bn-alterna.on .bn-bolinha::after{left:15px}
.bn-alterna:disabled{opacity:.75}
.bn-vazio{margin:14px 0;padding:14px;border:1px dashed color-mix(in srgb,var(--g1) 40%,var(--bd));border-radius:16px;text-align:center;font-size:13px;opacity:.85}
.bn-catalogo button:focus-visible,.bn-busca-campo:focus-visible,#gp.bn-painel button:focus-visible,#gp.bn-painel input:focus-visible{outline:3px solid color-mix(in srgb,var(--g2) 70%,#fff);outline-offset:2px}
#gp.bn-painel{display:block;box-sizing:border-box;width:min(94vw,calc(3 * max(34px,54px*var(--s,1)) + 34px));max-width:min(94vw,calc(3 * max(34px,54px*var(--s,1)) + 34px));padding:10px;border:1px solid color-mix(in srgb,var(--g1) 38%,var(--bd));border-radius:22px;background:linear-gradient(var(--gd),color-mix(in srgb,var(--g1) 12%,var(--card)),color-mix(in srgb,var(--gm) 12%,var(--card)),color-mix(in srgb,var(--g2) 12%,var(--card)));box-shadow:0 10px 30px #0005}
#gp.bn-painel .bn-busca-campo{position:sticky;top:0;z-index:1;margin:0;min-height:42px}
#gp.bn-painel .bn-grupo{margin:12px 2px 6px}
#gp.bn-painel .bn-painel-grade{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
#gp.bn-painel .bn-painel-grade button{width:100%;min-width:0}
#gp.bn-painel .bn-vazio{margin:12px 0 2px}
#bn-busca{width:min(460px,94vw)}
#bn-busca input{width:100%;margin-bottom:8px}
.bn-resultados{display:flex;flex-direction:column;gap:6px;max-height:52dvh;overflow-y:auto}
.bn-resultados button{text-align:left;white-space:normal}
.bn-resultados small{display:block;opacity:.72}`;
document.head.append(bnEstilo);

const bnGuarda = document.createElement('div');
bnGuarda.id = 'bn-guarda'; bnGuarda.hidden = true; bnGuarda.style.display = 'none';
document.body.append(bnGuarda);

let bnArea = [], bnColagens = 0, bnTravado = false, bnAplicando = false, bnCatalogoPronto = false, bnBuscaPronta = false;
const bnEstado = () => bnSanear(ap.botoesNovos);
const bnSalvar = e => { ap.botoesNovos = bnSanear(e); aplicar(); bnMontarCatalogo(); };
const bnAviso = t => { warn(t); setTimeout(() => { if($('aviso').textContent===t) warn(''); }, 2200); };
const bnPrecisaNota = () => { if(note) return true; bnAviso('Abra um caderno primeiro.'); return false; };
const bnPrecisaEdicao = () => { if(!bnPrecisaNota()) return false;
  if(ver){ bnAviso('Volte para o modo de edição para fazer isso.'); return false; } return true; };
const bnPrecisaSel = n => { if(!bnPrecisaEdicao()) return false;
  if(sel.length >= n) return true;
  bnAviso(n>1 ? `Selecione pelo menos ${n} itens primeiro.` : 'Selecione algo primeiro, com a ferramenta Selecionar.');
  return false; };
function bnSubstituirSel(novos){
  const mapa = new Map(sel.map((o,i) => [o,novos[i]]));
  commit(P().o.map(o => mapa.get(o) || o)); sel = novos.slice(); draw();
}
function bnMenu(ancora, titulo, itens){
  const p = $('gp');
  if(!p.hidden && p.dataset.g === 'bn-' + titulo){ p.hidden = true; return; }
  p.classList.remove('bn-painel');
  $('opt').hidden = true; p.dataset.g = 'bn-' + titulo;
  p.replaceChildren(...itens.map(([rotulo, fn, ativo]) => {
    const b = btn(rotulo, () => { p.hidden = true; fn(); }, ativo ? 'on' : '');
    b.dataset.botaoMenu = titulo; return b;
  }));
  p.hidden = false;
  /* mesmo posicionamento dos outros paineis: nao cobre a barra, rola dentro */
  if(typeof posicionarPainel === 'function') posicionarPainel(p, ancora);
}

const bnAcoes = {
  'todos-botoes': () => { $('cfg').click();
    requestAnimationFrame(() => $('bn-catalogo')?.scrollIntoView({block:'start'})); },
  'desfazer': () => { if(bnPrecisaNota()){ if(undo.length) $('un').click(); else bnAviso('Nada para desfazer.'); } },
  'refazer': () => { if(bnPrecisaNota()){ if(redo.length) $('re').click(); else bnAviso('Nada para refazer.'); } },
  'buscar': () => bnAbrirBusca(),
  'calculadora': () => { if(!$('calc').open) $('calc').showModal(); },
  'foco': () => $('foco2').click(),
  'imagem': () => { if(bnPrecisaEdicao()) $('img').click(); },
  'nova-pagina': () => { if(!bnPrecisaEdicao()) return;
    if(note.mode==='inf'){ bnAviso('Tela infinita não tem páginas. Escreva à vontade.'); return; }
    $('ap').click(); },
  'pauta': el => { if(!bnPrecisaEdicao()) return;
    const opcoes = [['pautado','Pautado'],['quad','Quadriculado'],['pontos','Pontilhado'],['liso','Liso'],['caligrafia','Caligrafia']];
    bnMenu(el, 'pauta', opcoes.map(([v,n]) => [n, () => {
      P().paper = v; P().pautaLivre = 1; P().pautaLivreSeq = ap.pautaSeq || 0; $('paper').value = v; save(); draw(); bnAviso('Folha: ' + n + '.');
    }, P().paper===v])); },
  'zoom': el => { if(!bnPrecisaNota()) return;
    const zoom = f => { const r = $('c').getBoundingClientRect();
      Object.assign(V, bnZoomVista(V, f, r.width/2, r.height/2)); draw(); };
    bnMenu(el, 'zoom', [['Aproximar', () => zoom(1.25)], ['Afastar', () => zoom(1/1.25)],
      ['Centralizar', () => fit()], ['Tamanho real', () => zoom(1/(V.s||1))]]); },
  'centralizar': () => { if(bnPrecisaNota()) fit(); },
  'conta-gotas': () => { if(bnPrecisaNota()) cg.click(); },
  'selecionar-tudo': () => { if(!bnPrecisaEdicao()) return;
    if(!P().o.length){ bnAviso('Esta página está vazia.'); return; }
    tool = 's'; sel = P().o.slice(); marca(); draw();
    bnAviso(sel.length + (sel.length===1 ? ' item selecionado.' : ' itens selecionados.')); },
  'duplicar': () => { if(!bnPrecisaSel(1)) return;
    const c = sel.map(o => mapear(bnClonar(o), a => a.length>2 ? [a[0]+20, a[1]+20, a[2]] : [a[0]+20, a[1]+20]));
    commit([...P().o, ...c]); sel = c; draw(); },
  'copiar': () => { if(!bnPrecisaSel(1)) return;
    bnArea = bnClonar(sel); bnColagens = 0; bnAviso(bnArea.length + (bnArea.length===1 ? ' item copiado.' : ' itens copiados.')); },
  'colar': () => { if(!bnPrecisaEdicao()) return;
    if(!bnArea.length){ bnAviso('Nada copiado ainda. Selecione e toque em Copiar.'); return; }
    bnColagens++;
    const d = 20 * bnColagens;
    const c = bnClonar(bnArea).map(o => mapear(o, a => a.length>2 ? [a[0]+d, a[1]+d, a[2]] : [a[0]+d, a[1]+d]));
    tool = 's'; commit([...P().o, ...c]); sel = c; marca(); draw(); },
  'espelhar': () => { if(!bnPrecisaSel(1)) return;
    const u = uniaoSel(sel); bnSubstituirSel(bnEspelharObjetos(sel, (u[0]+u[2])/2, box)); },
  'girar': () => { if(!bnPrecisaSel(1)) return;
    const u = uniaoSel(sel);
    bnSubstituirSel(transformarObjetos(sel, 1, Math.PI/2, (u[0]+u[2])/2, (u[1]+u[3])/2)); },
  'alinhar': el => { if(!bnPrecisaSel(2)) return;
    const aplicarDesloc = desloc => { if(!desloc){ bnAviso('Não deu para distribuir: os itens estão no mesmo lugar.'); return; }
      bnSubstituirSel(sel.map((o,i) => mapear(o, a => [a[0]+desloc[i][0], a[1]+desloc[i][1], a[2]]))); };
    bnMenu(el, 'alinhar', [
      ['Esquerda', () => aplicarDesloc(bnAlinhar(sel,'esq',box))],
      ['Centro', () => aplicarDesloc(bnAlinhar(sel,'centro',box))],
      ['Direita', () => aplicarDesloc(bnAlinhar(sel,'dir',box))],
      ['Topo', () => aplicarDesloc(bnAlinhar(sel,'topo',box))],
      ['Meio', () => aplicarDesloc(bnAlinhar(sel,'meio',box))],
      ['Base', () => aplicarDesloc(bnAlinhar(sel,'base',box))],
      ['Distribuir na horizontal', () => { if(bnPrecisaSel(3)) aplicarDesloc(bnDistribuir(sel,'x',box)); }],
      ['Distribuir na vertical', () => { if(bnPrecisaSel(3)) aplicarDesloc(bnDistribuir(sel,'y',box)); }],
    ]); },
  'camada': el => { if(!bnPrecisaSel(1)) return;
    const mover = modo => { const novos = bnCamada(P().o, sel, modo);
      if(novos.every((o,i) => o===P().o[i])){ bnAviso('A seleção já está nesse limite.'); return; }
      commit(novos); draw(); };
    bnMenu(el, 'camada', [['Trazer para frente', () => mover('frente')],
      ['Subir um nível', () => mover('subir')], ['Descer um nível', () => mover('descer')],
      ['Enviar para trás', () => mover('tras')]]); },
  'travar-vista': el => { bnTravado = !bnTravado; el.classList.toggle('on', bnTravado);
    el.setAttribute('aria-pressed', String(bnTravado));
    bnAviso(bnTravado ? 'Vista travada: pinça e rolagem não mexem na folha. Toque de novo para destravar.'
                      : 'Vista destravada.'); },
  'tela-cheia': () => { if(document.body.classList.contains('full')) $('fs2').click(); else $('fs').click(); },
  'exportar': () => { if(bnPrecisaNota()) $('exp').click(); },
};
const BN_ICONE = {'todos-botoes':'bn-botoes','desfazer':'bn-desfazer','refazer':'bn-refazer',
  'buscar':'bn-buscar','calculadora':'bn-calc','foco':'bn-foco','imagem':'bn-imagem',
  'nova-pagina':'bn-nova','pauta':'bn-pauta','zoom':'bn-zoom','centralizar':'bn-centro',
  'conta-gotas':'bn-gotas','selecionar-tudo':'bn-tudo','duplicar':'bn-duplicar','copiar':'bn-copiar',
  'colar':'bn-colar','espelhar':'bn-espelhar','girar':'bn-girar','alinhar':'bn-alinhar',
  'camada':'bn-camada','travar-vista':'bn-travar','tela-cheia':'bn-cheia','exportar':'bn-exportar'};

const bnElementos = {};
for(const [id, par] of Object.entries(botoesBarra)) bnElementos[id] = par[1];
for(const [id, par] of Object.entries(botoesMais)) bnElementos[id] = par[1];
for(const k of ['p','g','t','h','l','a','r','e','v','x','n','f']) bnElementos['ferr-'+k] = ferr[k];
for(const id of BN_NOVOS){
  const meta = BN_POR_ID[id];
  const b = btn('', () => bnAcoes[id](b), 'bn-btn');
  b.innerHTML = ic(BN_ICONE[id]) + meta.nome;
  b.ariaLabel = meta.nome; b.title = meta.desc;
  if(id==='travar-vista') b.setAttribute('aria-pressed','false');
  bnElementos[id] = b;
}
for(const [id, el] of Object.entries(bnElementos)) if(el) el.dataset.botao = id;

function bnAplicarBotoes(){
  if(bnAplicando) return; bnAplicando = true;
  try {
    const comp = bnCompor(ordemAtualBarra(), bnEstado());
    for(const id of comp.barra) if(bnElementos[id]) T.append(bnElementos[id]);
    const naBarra = new Set(comp.barra);
    for(const [id, el] of Object.entries(bnElementos))
      if(el && !naBarra.has(id)) bnGuarda.append(el);
    ordemMaisAtual = comp.mais.map(id => [BN_POR_ID[id].nome, bnElementos[id]]);
    layout();
  } finally { bnAplicando = false; }
}

/* catalogo sob demanda, dentro do dialogo Barra (#bc): agrupado por
   funcao, com busca e filtro de estado. Busca/filtro vivem fora da
   montagem para sobreviver ao remontar depois de ligar/desligar. */
let bnTermoCatalogo = '', bnFiltroCatalogo = 'todos';
function bnMontarCatalogo(){
  const dialogo = $('bc'); if(!dialogo) return;
  let secao = $('bn-catalogo');
  if(!secao){
    secao = document.createElement('section');
    secao.id = 'bn-catalogo'; secao.className = 'bn-catalogo';
    const ordem = $('ordemBarra');
    if(ordem && ordem.parentNode===dialogo) ordem.after(secao); else dialogo.append(secao);
    bnCatalogoPronto = true;
  }
  const estado = bnEstado(), comp = bnCompor(ordemAtualBarra(), estado);
  const naBarra = comp.barra.length;
  const cab = document.createElement('div');
  cab.innerHTML = '<h3>Todos os botões</h3>';
  const nota = document.createElement('p'); nota.className = 'bn-nota';
  nota.textContent = 'Ligue o interruptor para o botão ficar exposto na barra; desligado, ele fica em Mais ou no grupo dele. '
    + 'A barra está com ' + naBarra + (naBarra===1 ? ' botão' : ' botões')
    + (naBarra>10 ? ': em tela pequena ela rola para o lado.' : '.');
  cab.append(nota); secao.replaceChildren(cab);

  const busca = document.createElement('input');
  busca.type = 'search'; busca.className = 'bn-busca-campo';
  busca.placeholder = 'Buscar botão (ex.: girar, cor, página)';
  busca.setAttribute('aria-label', 'Buscar botão no catálogo');
  busca.value = bnTermoCatalogo;

  const filtros = document.createElement('div'); filtros.className = 'bn-filtros';
  const botoesFiltro = [['todos','Todos (' + BN_CATALOGO.length + ')'],
    ['barra','Na barra (' + naBarra + ')'],
    ['fora','Fora da barra (' + (BN_CATALOGO.length - naBarra) + ')']].map(([valor, rotulo]) => {
    const b = btn(rotulo, () => { bnFiltroCatalogo = valor; bnAplicarFiltroCatalogo(); },
      valor===bnFiltroCatalogo ? 'on' : '');
    b.dataset.filtro = valor;
    b.setAttribute('aria-pressed', String(valor===bnFiltroCatalogo));
    filtros.append(b); return b;
  });
  /* busca + filtros grudados no topo do dialogo ao rolar o catalogo */
  const topo = document.createElement('div'); topo.className = 'bn-catalogo-topo';
  topo.append(busca, filtros); secao.append(topo);

  const gruposDom = [];
  for(const funcao of BN_FUNCOES){
    const metas = funcao.ids.map(id => BN_POR_ID[id]);
    const ligados = metas.filter(m => bnNaBarra(estado, m.id)).length;
    const h = document.createElement('h4'); h.className = 'bn-grupo'; h.dataset.funcao = funcao.id;
    const titulo = document.createElement('span'); titulo.textContent = funcao.titulo;
    const conta = document.createElement('span'); conta.className = 'bn-grupo-conta';
    conta.textContent = ligados + ' de ' + metas.length + ' na barra';
    h.append(titulo, conta); secao.append(h);
    const linhas = [];
    for(const meta of metas){
      const ligado = bnNaBarra(estado, meta.id);
      const linha = document.createElement('div'); linha.className = 'bn-linha';
      linha.dataset.botao = meta.id; linha.dataset.funcao = funcao.id;
      linha.dataset.estado = ligado ? 'na-barra' : 'fora-da-barra';
      const icone = document.createElement('span'); icone.className = 'bn-ic';
      icone.innerHTML = bnElementos[meta.id]?.querySelector('svg')?.outerHTML || ic('bn-botoes');
      const txt = document.createElement('span'); txt.className = 'bn-txt';
      const nome = document.createElement('b'); nome.textContent = meta.nome;
      if(ligado){
        const selo = document.createElement('span'); selo.className = 'bn-selo';
        selo.textContent = 'Exposto'; nome.append(selo);
      }
      const desc = document.createElement('small');
      const posicao = comp.barra.indexOf(meta.id) + 1;
      desc.textContent = meta.desc + '. ' + (meta.protegido
        ? 'Sempre na barra, para você não ficar preso sem o painel Mais.'
        : ligado
          ? 'Exposto na barra, posição ' + posicao + '.'
            + (estado.expostos.includes(meta.id)
              ? ' Use as setas para mudar a posição.'
              : ' A ordem dele se muda na seção Ordem dos botões, acima.')
          : 'Fora da barra: fica em ' + meta.onde + '.');
      txt.append(nome, desc); linha.append(icone, txt);
      if(estado.expostos.includes(meta.id)){
        const i = estado.expostos.indexOf(meta.id);
        const sobe = btn('↑', () => bnSalvar(bnMoverExposto(bnEstado(), meta.id, -1)), 'bn-seta');
        sobe.ariaLabel = 'Mover ' + meta.nome + ' para antes na barra';
        sobe.title = sobe.ariaLabel; sobe.disabled = i===0;
        const desce = btn('↓', () => bnSalvar(bnMoverExposto(bnEstado(), meta.id, 1)), 'bn-seta');
        desce.ariaLabel = 'Mover ' + meta.nome + ' para depois na barra';
        desce.title = desce.ariaLabel;
        desce.disabled = i===estado.expostos.length-1;
        linha.append(sobe, desce);
      }
      const alterna = btn(meta.protegido ? 'Sempre na barra' : ligado ? 'Na barra' : 'Fora da barra',
        () => { if(meta.protegido) return;
          bnSalvar(bnAlternar(bnEstado(), meta.id, !bnNaBarra(bnEstado(), meta.id)));
          const alvo = document.querySelector('#bn-catalogo .bn-linha[data-botao="' + meta.id + '"] button:last-child');
          if(alvo && alvo.offsetParent !== null) alvo.focus();
          else document.querySelector('#bn-catalogo .bn-busca-campo')?.focus(); },
        'bn-alterna' + (ligado ? ' on' : ''));
      const bolinha = document.createElement('span');
      bolinha.className = 'bn-bolinha'; bolinha.setAttribute('aria-hidden', 'true');
      alterna.append(bolinha);
      alterna.disabled = !!meta.protegido;
      alterna.setAttribute('aria-pressed', String(ligado));
      alterna.ariaLabel = (ligado ? 'Tirar ' : 'Pôr ') + meta.nome + (ligado ? ' da barra' : ' na barra');
      linha.append(alterna); secao.append(linha);
      linhas.push({meta, linha});
    }
    gruposDom.push({cab:h, linhas});
  }
  const vazio = document.createElement('p'); vazio.className = 'bn-vazio'; vazio.hidden = true;
  vazio.textContent = 'Nenhum botão encontrado. Limpe a busca ou troque o filtro.';
  secao.append(vazio);
  const padrao = btn('Voltar botões ao padrão', () => { delete ap.botoesNovos; aplicar(); bnMontarCatalogo(); });
  padrao.style.marginTop = '8px'; secao.append(padrao);

  /* filtro no lugar, sem remontar: a busca nao perde o foco ao digitar */
  function bnAplicarFiltroCatalogo(){
    const visiveis = new Set(bnFiltrarCatalogo(bnTermoCatalogo, bnFiltroCatalogo, bnEstado()));
    let algum = false;
    for(const g of gruposDom){
      let grupoVisivel = false;
      for(const {meta, linha} of g.linhas){
        const mostrar = visiveis.has(meta.id);
        linha.style.display = mostrar ? '' : 'none';
        if(mostrar){ grupoVisivel = true; algum = true; }
      }
      g.cab.style.display = grupoVisivel ? '' : 'none';
    }
    vazio.hidden = algum;
    for(const b of botoesFiltro){
      const ativo = b.dataset.filtro===bnFiltroCatalogo;
      b.classList.toggle('on', ativo);
      b.setAttribute('aria-pressed', String(ativo));
    }
  }
  busca.addEventListener('input', () => { bnTermoCatalogo = busca.value; bnAplicarFiltroCatalogo(); });
  bnAplicarFiltroCatalogo();
}

/* busca sob demanda: so texto digitado e nota adesiva (sem OCR da letra) */
function bnAbrirBusca(){
  if(!bnPrecisaNota()) return;
  let d = $('bn-busca');
  if(!d){
    d = document.createElement('dialog'); d.id = 'bn-busca';
    d.innerHTML = '<h3>Buscar neste caderno</h3>'
      + '<p class="bn-nota">Busca em texto digitado e notas adesivas. A letra à mão não entra, porque o app não reconhece a escrita.</p>'
      + '<input type="search" aria-label="Texto para buscar" placeholder="Digite uma palavra">'
      + '<div class="bn-resultados"></div>'
      + '<div class="row" style="margin-top:10px"><button data-fechar>Fechar</button></div>';
    document.body.append(d); bnBuscaPronta = true;
    const entrada = d.querySelector('input'), lista = d.querySelector('.bn-resultados');
    let espera = 0;
    const procurar = () => {
      const termo = entrada.value.trim(); lista.replaceChildren();
      if(!termo){ lista.textContent = 'Digite para buscar.'; return; }
      const achados = bnBuscarTexto(note.pages, termo);
      if(!achados.length){ lista.textContent = 'Nada encontrado com esse texto.'; return; }
      for(const a of achados.slice(0,60)){
        const b = btn('', () => {
          d.close();
          if(a.pagina!==pi) ir(a.pagina);
          const obj = note.pages[a.pagina].o[a.indice];
          tool = 's'; sel = obj ? [obj] : []; marca(); draw();
        });
        const forte = document.createElement('b'); forte.textContent = 'Página ' + (a.pagina+1);
        const trecho = document.createElement('small'); trecho.textContent = a.trecho;
        b.append(forte, trecho); lista.append(b);
      }
      if(achados.length>60){
        const mais = document.createElement('p'); mais.className = 'bn-nota';
        mais.textContent = 'Mostrando 60 de ' + achados.length + ' resultados. Refine a busca.';
        lista.append(mais);
      }
    };
    entrada.addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(procurar, 160); });
    d.querySelector('[data-fechar]').onclick = () => d.close();
    d.addEventListener('click', e => { if(e.target===d) d.close(); });
    d._procurar = procurar;
  }
  if(!d.open) d.showModal();
  d.querySelector('input').focus(); d._procurar();
}

/* travar vista: segundo dedo (pinca) e roda do mouse nao mexem na folha */
const bnToques = new Set();
$('c').addEventListener('pointerdown', e => {
  if(bnTravado && typeof tool !== 'undefined' && tool==='m'){
    e.stopPropagation(); e.preventDefault(); return; }
  if(e.pointerType!=='touch') return;
  if(bnTravado && bnToques.size>=1){ e.stopPropagation(); e.preventDefault(); return; }
  bnToques.add(e.pointerId);
}, true);
for(const tipo of ['pointerup','pointercancel'])
  $('c').addEventListener(tipo, e => bnToques.delete(e.pointerId), true);
$('c').addEventListener('wheel', e => { if(bnTravado){ e.stopPropagation(); e.preventDefault(); } },
  {capture:true, passive:false});

/* ganchos minimos: reaplicar visibilidade quando o app reaplica ordem,
   aparencia (inclusive restaurar backup) ou monta a ordem no dialogo Barra.
   A ordem salva (ap.ordemBarra) continua sendo so do codigo original. */
const bnAplicarOrig = aplicar;
aplicar = function(...args){ const r = bnAplicarOrig(...args); bnAplicarBotoes(); return r; };
const bnAplicarOrdemOrig = aplicarOrdemBarra;
aplicarOrdemBarra = function(...args){ const r = bnAplicarOrdemOrig(...args); bnAplicarBotoes(); return r; };
const bnMontarOrdemOrig = montarOrdemBarra;
montarOrdemBarra = function(...args){ const r = bnMontarOrdemOrig(...args); bnMontarCatalogo(); return r; };
/* Painel Mais (tres pontinhos): mesmo conteudo de ordemMaisAtual, mas
   agrupado por funcao com titulo visivel e busca. O clique de cada clone
   e o mesmo de antes (fecha o painel, clica no botao de verdade, Laser
   abre as opcoes dele). Posicionamento continua sendo o posicionarPainel
   do app: abre so na area livre, sem tampar a barra, e rola por dentro. */
function bnAbrirMais(){
  const p = $('gp');
  if(!p.hidden && p.dataset.g === 'Mais'){ p.hidden = true; return; }
  $('opt').hidden = true; p.dataset.g = 'Mais';
  const itens = (ordemMaisAtual || [['Mover', bnElementos.mover], ['Laser', bnElementos.laser],
    ['Folha', bnElementos.folha], ['Barra', bnElementos.barra]])
    .map(([nome, el]) => ({nome, el, id: el && el.dataset.botao}))
    .filter(x => x.el && BN_POR_ID[x.id]);
  const porId = Object.fromEntries(itens.map(x => [x.id, x]));

  const busca = document.createElement('input');
  busca.type = 'search'; busca.className = 'bn-busca-campo';
  busca.placeholder = 'Buscar ferramenta';
  busca.setAttribute('aria-label', 'Buscar ferramenta no painel Mais');

  const secoes = [];
  const filhos = [busca];
  for(const grupo of bnAgrupar(itens.map(x => x.id))){
    const secao = document.createElement('section');
    secao.className = 'bn-painel-secao'; secao.dataset.funcao = grupo.funcao;
    const h = document.createElement('h4'); h.className = 'bn-grupo';
    const titulo = document.createElement('span'); titulo.textContent = grupo.titulo;
    h.append(titulo);
    const grade = document.createElement('div'); grade.className = 'bn-painel-grade';
    const botoes = grupo.ids.map(id => {
      const {nome, el} = porId[id], meta = BN_POR_ID[id];
      const ligado = el.classList.contains('on')
        || (id==='mover' && tool==='m') || (id==='laser' && tool==='k');
      const c = btn('', () => {
        p.hidden = true; el.click();
        if(id==='laser' && typeof laserOp === 'function'){
          laserOp(); $('lz').hidden = tool==='k' ? !$('lz').hidden : false; $('opt').hidden = true;
        }
        marca();
      }, 'bn-painel-btn' + (ligado ? ' on' : ''));
      c.innerHTML = el.innerHTML.includes('<svg') ? el.innerHTML : ic('bn-botoes') + nome;
      c.dataset.botao = id; c.dataset.funcao = grupo.funcao;
      c.title = meta.desc;
      c.ariaLabel = meta.nome + ': ' + meta.desc;
      grade.append(c);
      return {meta, botao:c};
    });
    secao.append(h, grade);
    secoes.push({secao, botoes});
    filhos.push(secao);
  }
  const vazio = document.createElement('p'); vazio.className = 'bn-vazio'; vazio.hidden = true;
  vazio.textContent = 'Nenhuma ferramenta encontrada com esse nome.';
  filhos.push(vazio);

  /* filtrar so encolhe o painel (nunca cresce alem do tamanho ja
     posicionado), entao nao reposiciona: a busca nao pula ao digitar */
  busca.addEventListener('input', () => {
    const visiveis = new Set(bnFiltrarCatalogo(busca.value, 'todos', bnEstado()));
    let algum = false;
    for(const {secao, botoes} of secoes){
      let secaoVisivel = false;
      for(const {meta, botao} of botoes){
        const mostrar = visiveis.has(meta.id);
        botao.style.display = mostrar ? '' : 'none';
        if(mostrar){ secaoVisivel = true; algum = true; }
      }
      secao.style.display = secaoVisivel ? '' : 'none';
    }
    vazio.hidden = algum;
  });

  if(!secoes.length){
    vazio.hidden = false;
    vazio.textContent = 'Todos os botões já estão na barra. Desligue algum no catálogo para ele voltar para cá.';
  }
  p.replaceChildren(...filhos);
  p.classList.add('bn-painel');
  p.hidden = false;
  if(typeof posicionarPainel === 'function') posicionarPainel(p, maisBtn);
}
maisBtn.onclick = function(){ bnAbrirMais(); };
/* tocar fora do painel (ex.: num grupo da barra) tira o visual de cartao
   antes do clique que abre o outro painel no mesmo #gp */
if(document.addEventListener) document.addEventListener('pointerdown', e => {
  const p = $('gp');
  if(p && !p.contains(e.target) && !maisBtn.contains(e.target)) p.classList.remove('bn-painel');
}, true);

bnAplicarBotoes();
window.BotoesNovos = {...BN_API, aplicarBotoes:bnAplicarBotoes, montarCatalogo:bnMontarCatalogo,
  catalogoPronto:() => bnCatalogoPronto, buscaPronta:() => bnBuscaPronta};
})();
