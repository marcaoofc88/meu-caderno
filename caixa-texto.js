/* Caixa de texto do Meu Caderno: quadro com alcas nos quatro lados e nos
   cantos, texto que reflui (quebra de linha automatica) ao redimensionar.

   Modelo de dados (campos novos OPCIONAIS, o resto e o formato de sempre):
     {t:'x', a:[x,y], s:'texto', c:'#cor', w:17,        // formato antigo
      bg:'#ffe680', rot:0.2,                              // ja existiam
      W:260, H:90, al:'l'|'c'|'r', ff:'Nunito'}          // novos, opcionais
   - W/H: largura/altura do quadro em unidades da folha. Sem W e o texto
     antigo: abre exatamente como antes (linhas so onde ha \n) e so ganha
     W/H quando a pessoa redimensiona ou edita (converter()).
   - A altura efetiva nunca corta o texto: e max(H, altura do conteudo).
     Puxar cima/baixo muda a altura pedida e a largura e resolvida para o
     texto refluir com mais/menos linhas; nunca ha numero travado de linhas.
   - al: alinhamento horizontal (padrao 'l', omitido). ff: fonte (padrao
     'sans-serif', omitido). Versao antiga do app ignora W/H/al/ff e mostra
     o texto sem quebra: conteudo nao se perde, so o layout muda.

   Este arquivo e a frente isolada: logica pura (layout, quebra, resize,
   conversao) testavel em Node + interacao/editor no navegador. Os ganchos
   no index.html sao trechos minimos delimitados com "caixa-texto:". */
(function (global) {
'use strict';

/* ---------- constantes e fontes ---------- */
var FONTES = [
  { id: 'sans-serif', nome: 'Padrao' },
  { id: 'Nunito', nome: 'Nunito' },
  { id: 'Lora', nome: 'Lora' },
  { id: 'Caveat', nome: 'Caveat (mao)' },
  { id: 'Cinzel', nome: 'Cinzel' }
];
var ALCANCE_ALCA = 24;   /* px de tela: alvo generoso para o dedo */
var ALCANCE_BORDA = 16;  /* px de tela: agarrar a borda perto da alca */
/* Correcao 09h06 (paisagem): o alcance NAO pode ser fixo. Com o celular
   deitado a folha encolhe na tela (ou o zoom afasta) e uma caixa de uma
   linha fica com ~14-27px de altura: com margem fixa de 16px o CENTRO
   da caixa virava alca de cima e nao dava para mover, so redimensionar.
   A geometria abaixo adapta o toque ao tamanho da caixa NA TELA:
   margem generosa para FORA (onde nao ha nada para roubar) e margem
   de dentro proporcional (no maximo 1/4 do lado), preservando o centro
   como area de mover em qualquer zoom/orientacao. */
function geometriaAlcas(b, escala) {
  var largTela = Math.max(1, (b[2] - b[0]) * escala);
  var altTela = Math.max(1, (b[3] - b[1]) * escala);
  return {
    largTela: largTela, altTela: altTela,
    alcanceCanto: Math.min(ALCANCE_ALCA, Math.max(12, Math.min(largTela, altTela) / 2)),
    margemFora: ALCANCE_BORDA,
    margemDentroX: Math.min(ALCANCE_BORDA, largTela / 4),
    margemDentroY: Math.min(ALCANCE_BORDA, altTela / 4),
    raioCanto: Math.min(8, Math.max(5, Math.min(largTela, altTela) / 4)),
    pilulaNS: [Math.min(30, Math.max(14, largTela - 28)),
               Math.min(10, Math.max(6, altTela / 3))],
    pilulaEW: [Math.min(30, Math.max(14, altTela - 28)),
               Math.min(10, Math.max(6, largTela / 3))]
  };
}

function fonteDe(o) {
  var ff = o && o.ff;
  return FONTES.some(function (f) { return f.id === ff; }) ? ff : 'sans-serif';
}
function alinhamentoDe(o) { return o && (o.al === 'c' || o.al === 'r') ? o.al : 'l'; }
function respiro(o) { return o && o.bg ? 10 : 6; } /* nota adesiva antiga tinha 10 */
function alturaLinha(o) { return (o.w || 16) * 1.25; } /* mesmo 1.25 de sempre */
function cssFonte(o) {
  var ff = fonteDe(o);
  return (o.w || 16) + 'px ' + (ff === 'sans-serif' ? 'sans-serif' : "'" + ff + "',sans-serif");
}

/* ---------- medicao de texto (com cache por palavra/trecho) ---------- */
var cacheMedida = new Map();
var ctxMedida = null;
function medirCanvas(texto, o) {
  if (!ctxMedida) ctxMedida = document.createElement('canvas').getContext('2d');
  var chave = fonteDe(o) + '|' + (o.w || 16) + '|' + texto;
  var v = cacheMedida.get(chave);
  if (v !== undefined) return v;
  ctxMedida.font = cssFonte(o);
  v = ctxMedida.measureText(texto).width;
  if (cacheMedida.size > 4000) cacheMedida.clear();
  cacheMedida.set(chave, v);
  return v;
}
/* Reserva fora do navegador (testes podem passar a propria medida). */
function medirSimples(texto, o) { return texto.length * (o.w || 16) * 0.5; }
function medidaPadrao() {
  return typeof document !== 'undefined' ? medirCanvas : medirSimples;
}

/* ---------- quebra de linha (reflow) ---------- */
/* Quebra `s` para caber em `largura` (parte interna do quadro). Respeita
   os \n digitados, quebra palavra maior que o quadro por letras e nunca
   perde caractere do modelo (so o desenho das linhas muda). */
function quebrar(s, largura, medir, o) {
  var linhas = [];
  var paragrafos = String(s == null ? '' : s).split('\n');
  paragrafos.forEach(function (par) {
    if (par === '') { linhas.push({ t: '', w: 0 }); return; }
    var tokens = par.split(/(\s+)/).filter(function (t) { return t !== ''; });
    var atual = '';
    var empurrar = function () {
      var t = atual.replace(/\s+$/, '');
      linhas.push({ t: t, w: t ? medir(t, o) : 0 });
      atual = '';
    };
    tokens.forEach(function (tok) {
      if (/^\s+$/.test(tok)) {
        if (atual && medir(atual + tok, o) <= largura) atual += tok;
        else if (atual) { empurrar(); }
        return;
      }
      var candidato = atual ? atual + tok : tok;
      if (medir(candidato, o) <= largura) { atual = candidato; return; }
      if (atual) empurrar();
      /* palavra sozinha maior que o quadro: quebra por letras */
      while (tok && medir(tok, o) > largura) {
        var corte = 1;
        while (corte < tok.length && medir(tok.slice(0, corte + 1), o) <= largura) corte++;
        linhas.push({ t: tok.slice(0, corte), w: medir(tok.slice(0, corte), o) });
        tok = tok.slice(corte);
      }
      atual = tok;
    });
    if (atual || !linhas.length) empurrar();
  });
  return linhas;
}

/* ---------- layout de um objeto de texto ---------- */
var cacheLayoutObj = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
var cacheLayoutChave = new Map();

function layoutSemCache(o, medir) {
  var pad = respiro(o), lh = alturaLinha(o), legado = !(o.W > 0);
  var linhas, W;
  if (legado) {
    /* Texto antigo: linhas exatamente como foram salvas, sem reflow. */
    linhas = String(o.s == null ? '' : o.s).split('\n')
      .map(function (t) { return { t: t, w: t ? medir(t, o) : 0 }; });
    W = Math.max.apply(null, linhas.map(function (l) { return l.w; }).concat(0)) + pad * 2;
  } else {
    W = Math.max(o.W, pad * 2 + 8);
    linhas = quebrar(o.s, W - pad * 2, medir, o);
  }
  var hConteudo = linhas.length * lh + pad * 2;
  var hEfetiva = Math.max(o.H > 0 ? o.H : 0, hConteudo);
  /* No legado, `a` e a origem dos glifos; o quadro comeca um respiro antes,
     para converter sem mover nenhuma letra. Com W, `a` ja e o canto. */
  var a = o.a && o.a.length >= 2 ? o.a : [0, 0];
  var origem = legado ? [a[0] - pad, a[1] - pad] : [a[0], a[1]];
  return {
    linhas: linhas, W: W, H: hEfetiva, hConteudo: hConteudo,
    pad: pad, lh: lh, legado: legado, origem: origem
  };
}

function layout(o, medir) {
  medir = medir || medidaPadrao();
  var sig = [o.W || 0, o.H || 0, o.w || 0, o.al || '', o.ff || '', o.bg ? 1 : 0].join('|');
  if (cacheLayoutObj) {
    var c = cacheLayoutObj.get(o);
    if (c && c.sig === sig && c.s === o.s && c.medir === medir) {
      /* origem sempre do `a` atual: o resize muda o canto no mesmo objeto */
      var aC = o.a && o.a.length >= 2 ? o.a : [0, 0];
      return Object.assign({}, c.valor, {
        origem: c.valor.legado ? [aC[0] - c.valor.pad, aC[1] - c.valor.pad] : [aC[0], aC[1]]
      });
    }
  }
  var chave = sig + '|' + o.s;
  var valor = medir === medidaPadrao() ? cacheLayoutChave.get(chave) : undefined;
  if (!valor) {
    valor = layoutSemCache(o, medir);
    if (medir === medidaPadrao()) {
      if (cacheLayoutChave.size > 400) cacheLayoutChave.clear();
      cacheLayoutChave.set(chave, valor);
    }
  }
  /* origem depende de `a`, que nao entra na chave: recalcula barato */
  var pad = valor.pad;
  var aV = o.a && o.a.length >= 2 ? o.a : [0, 0];
  valor = Object.assign({}, valor, {
    origem: valor.legado ? [aV[0] - pad, aV[1] - pad] : [aV[0], aV[1]]
  });
  if (cacheLayoutObj) cacheLayoutObj.set(o, { sig: sig, s: o.s, medir: medir, valor: valor });
  return valor;
}

function caixa(o, medir) {
  var l = layout(o, medir);
  return [l.origem[0], l.origem[1], l.origem[0] + l.W, l.origem[1] + l.H];
}
function centro(o, medir) {
  var b = caixa(o, medir);
  return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
}

/* Converte o texto antigo para quadro sem mover letra nem perder campo:
   mesmo s/c/w/bg/rot, so acrescenta W/H (e desloca `a` pelo respiro). */
function converter(o, medir) {
  if (o.W > 0) {
    /* Texto novo nasce so com W: completa o H para escalar/girar nunca
       gravar H invalido (NaN virava null no backup). */
    return o.H > 0 ? Object.assign({}, o)
      : Object.assign({}, o, { H: layout(o, medir).H });
  }
  var l = layout(o, medir);
  var novo = Object.assign({}, o, { a: l.origem.slice(), W: l.W, H: l.H });
  return novo;
}

/* ---------- desenho no canvas da folha ---------- */
function desenhar(x, o, adaptar, medir) {
  var l = layout(o, medir);
  if (o.bg) {
    x.fillStyle = o.bg;
    x.fillRect(l.origem[0], l.origem[1], l.W, l.H);
  }
  x.fillStyle = o.bg ? o.c : (adaptar ? adaptar(o.c) : o.c);
  x.font = cssFonte(o);
  x.textBaseline = 'top';
  x.textAlign = 'left';
  var al = alinhamentoDe(o), interna = l.W - l.pad * 2;
  l.linhas.forEach(function (linha, i) {
    if (!linha.t) return;
    var dx = al === 'c' ? (interna - linha.w) / 2 : al === 'r' ? interna - linha.w : 0;
    x.fillText(linha.t, l.origem[0] + l.pad + Math.max(0, dx), l.origem[1] + l.pad + i * l.lh);
  });
}

/* ---------- alcas ---------- */
var ALCAS = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
function posicoesAlcas(b) {
  var cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
  return {
    nw: [b[0], b[1]], n: [cx, b[1]], ne: [b[2], b[1]], e: [b[2], cy],
    se: [b[2], b[3]], s: [cx, b[3]], sw: [b[0], b[3]], w: [b[0], cy]
  };
}
/* Ponto ja no referencial do quadro (sem rotacao). escala = zoom da folha.
   Cantos primeiro, depois a borda inteira perto da alca do lado. */
function acertarAlca(b, p, escala) {
  var pos = posicoesAlcas(b), g = geometriaAlcas(b, escala), i, id;
  var r = g.alcanceCanto / escala;
  /* Canto MAIS PERTO ganha: numa caixa baixinha na tela os alcances dos
     cantos de cima e de baixo se sobrepoem, e o primeiro da lista
     roubava o toque do canto de baixo. */
  var cantos = ['nw', 'ne', 'se', 'sw'], melhor = null, melhorDist = r;
  for (i = 0; i < cantos.length; i++) {
    id = cantos[i];
    var dist = Math.hypot(p[0] - pos[id][0], p[1] - pos[id][1]);
    if (dist <= melhorDist) { melhor = id; melhorDist = dist; }
  }
  if (melhor) return melhor;
  /* Borda: 16px de tela para fora, so 1/4 do lado para dentro. Assim a
     alca continua facil de agarrar mesmo com a caixa minuscula na tela,
     mas o meio do quadro segue sendo "mover". */
  var fora = g.margemFora / escala;
  var dentroX = g.margemDentroX / escala, dentroY = g.margemDentroY / escala;
  var faixaX = p[0] >= b[0] - fora && p[0] <= b[2] + fora;
  var faixaY = p[1] >= b[1] - fora && p[1] <= b[3] + fora;
  if (faixaX && p[1] >= b[1] - fora && p[1] <= b[1] + dentroY) return 'n';
  if (faixaX && p[1] >= b[3] - dentroY && p[1] <= b[3] + fora) return 's';
  if (faixaY && p[0] >= b[0] - fora && p[0] <= b[0] + dentroX) return 'w';
  if (faixaY && p[0] >= b[2] - dentroX && p[0] <= b[2] + fora) return 'e';
  return null;
}

/* Cores do tema ativo para o quadro/alcas combinarem com o app inteiro.
   Fora do navegador (testes) cai no azul de sempre. */
function coresTema() {
  var padrao = { g1: '#1d5fd1', gm: '#1d5fd1', g2: '#1d5fd1', card: '#ffffff' };
  try {
    if (typeof document === 'undefined' || !document.documentElement) return padrao;
    var cs = getComputedStyle(document.documentElement);
    var ler = function (nome, reserva) {
      var v = cs.getPropertyValue(nome).trim();
      return v || reserva;
    };
    return {
      g1: ler('--g1', padrao.g1), gm: ler('--gm', ler('--g1', padrao.gm)),
      g2: ler('--g2', padrao.g2), card: ler('--card', padrao.card)
    };
  } catch (e) { return padrao; }
}

function desenharAlcas(x, o, escala, medir) {
  var b = caixa(o, medir), pos = posicoesAlcas(b), u = 1 / escala;
  var tema = coresTema();
  x.save();
  if (o.rot) {
    var c = centro(o, medir);
    x.translate(c[0], c[1]); x.rotate(o.rot); x.translate(-c[0], -c[1]);
  }
  /* Quadro arredondado com veu leve do tema e borda em degrade, discreto */
  var raio = Math.min(10 * u, (b[2] - b[0]) / 2, (b[3] - b[1]) / 2);
  var degrade = x.createLinearGradient
    ? x.createLinearGradient(b[0], b[1], b[2], b[3]) : null;
  if (degrade) {
    degrade.addColorStop(0, tema.g1);
    degrade.addColorStop(0.5, tema.gm);
    degrade.addColorStop(1, tema.g2);
  }
  x.beginPath();
  if (x.roundRect) x.roundRect(b[0], b[1], b[2] - b[0], b[3] - b[1], raio);
  else x.rect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
  x.globalAlpha = 0.07; x.fillStyle = tema.g1; x.fill(); x.globalAlpha = 1;
  x.strokeStyle = degrade || tema.g1; x.lineWidth = 1.8 * u; x.setLineDash([]);
  x.stroke();
  x.fillStyle = tema.card;
  x.shadowColor = 'rgba(0,0,0,.28)'; x.shadowBlur = 3 * u; x.shadowOffsetY = 1 * u;
  /* Desenho acompanha o tamanho na tela: em paisagem/zoom afastado as
     alcas encolhem em vez de se sobrepor e tampar o quadro inteiro. */
  var g = geometriaAlcas(b, escala);
  ALCAS.forEach(function (id) {
    var p = pos[id];
    x.beginPath();
    if (id.length === 2) {
      x.arc(p[0], p[1], g.raioCanto * u, 0, 7);
    } else if (id === 'n' || id === 's') {
      var lw = g.pilulaNS[0] * u, lh2 = g.pilulaNS[1] * u;
      if (x.roundRect) x.roundRect(p[0] - lw / 2, p[1] - lh2 / 2, lw, lh2, lh2 / 2);
      else x.rect(p[0] - lw / 2, p[1] - lh2 / 2, lw, lh2);
    } else {
      var lw2 = g.pilulaEW[1] * u, lh3 = g.pilulaEW[0] * u;
      if (x.roundRect) x.roundRect(p[0] - lw2 / 2, p[1] - lh3 / 2, lw2, lh3, lw2 / 2);
      else x.rect(p[0] - lw2 / 2, p[1] - lh3 / 2, lw2, lh3);
    }
    x.fill(); x.stroke();
  });
  x.shadowColor = 'transparent'; x.shadowBlur = 0; x.shadowOffsetY = 0;
  x.restore();
}

/* ---------- redimensionar ---------- */
function limitar(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function limitesPadrao(orig, extra) {
  var pad = respiro(orig);
  var lim = {
    minW: Math.max(48, pad * 2 + (orig.w || 16) * 1.2),
    maxW: Math.max(4000, orig.W || 0),
    minH: alturaLinha(orig) + pad * 2,
    maxH: 4000,
    esquerda: null, direita: null, topo: null, fundo: null /* bordas da folha */
  };
  if (extra) for (var k in extra) if (extra[k] !== undefined) lim[k] = extra[k];
  lim.maxW = Math.max(lim.maxW, lim.minW);
  lim.maxH = Math.max(lim.maxH, lim.minH);
  return lim;
}

/* Largura que faz o conteudo ter altura perto do alvo (reflow vertical):
   puxar para baixo = mais linhas e quadro mais estreito; para cima =
   menos linhas e quadro mais largo. Empate fica com a largura atual,
   para o quadro nao pular com arrasto pequeno. */
function larguraParaAltura(o, alvoH, lim, medir, preferida) {
  var alturaCom = function (W) {
    return layout(Object.assign({}, o, { W: W, H: 0 }), medir).hConteudo;
  };
  var candidatos = [lim.minW, lim.maxW, limitar(preferida || o.W, lim.minW, lim.maxW)];
  var lo = lim.minW, hi = lim.maxW;
  for (var i = 0; i < 22; i++) {
    var meio = (lo + hi) / 2;
    candidatos.push(meio);
    if (alturaCom(meio) > alvoH) lo = meio; else hi = meio;
  }
  var melhor = candidatos[0], melhorDif = Infinity;
  candidatos.forEach(function (W) {
    var dif = Math.abs(alturaCom(W) - alvoH);
    var empate = Math.abs(dif - melhorDif) < 0.01;
    if (dif < melhorDif - 0.01 ||
        (empate && Math.abs(W - (preferida || o.W)) < Math.abs(melhor - (preferida || o.W)))) {
      melhor = W; melhorDif = dif;
    }
  });
  return melhor;
}

/* Redimensiona `orig` (ja convertido, com W) arrastando a alca `alca`
   ate o ponto `p`, tudo no referencial do quadro. Cada lado e
   independente: o lado oposto fica ancorado. Cantos mexem nos dois
   eixos de uma vez, sem resolver largura pela altura. */
function redimensionar(orig, alca, p, lim, medir, preferidaW) {
  lim = limitesPadrao(orig, lim);
  var b = caixa(orig, medir);
  var esq = b[0], topo = b[1], dir = b[2], fundo = b[3];
  var W = orig.W, H = orig.H > 0 ? orig.H : b[3] - b[1];
  var temE = alca.indexOf('w') >= 0, temD = alca.indexOf('e') >= 0;
  var temN = alca.indexOf('n') >= 0, temS = alca.indexOf('s') >= 0;
  var canto = alca.length === 2;

  if (temD) {
    var novaDir = lim.direita !== null ? Math.min(p[0], Math.max(lim.direita, dir)) : p[0];
    W = limitar(novaDir - esq, lim.minW, lim.maxW);
  }
  if (temE) {
    var novaEsq = lim.esquerda !== null ? Math.max(p[0], Math.min(lim.esquerda, esq)) : p[0];
    W = limitar(dir - novaEsq, lim.minW, lim.maxW);
  }
  if ((temN || temS) && !canto) {
    /* lado de cima/baixo sozinho: altura pedida manda, largura reflui */
    var alvo = temS ? p[1] - topo : fundo - p[1];
    if (temS && lim.fundo !== null) alvo = Math.min(alvo, Math.max(lim.fundo, fundo) - topo);
    if (temN && lim.topo !== null) alvo = Math.min(alvo, fundo - Math.min(lim.topo, topo));
    H = limitar(alvo, lim.minH, lim.maxH);
    W = larguraParaAltura(orig, H, lim, medir, preferidaW);
    /* Reflow nao pode jogar as alcas para fora da folha pelas laterais */
    if (lim.direita !== null) W = Math.min(W, Math.max(lim.minW, lim.direita - esq));
    if (lim.esquerda !== null && esq < lim.esquerda)
      W = Math.min(W, Math.max(lim.minW, (lim.direita !== null ? lim.direita : esq + W) - lim.esquerda));
  } else if (temN || temS) {
    var alvoC = temS ? p[1] - topo : fundo - p[1];
    if (temS && lim.fundo !== null) alvoC = Math.min(alvoC, Math.max(lim.fundo, fundo) - topo);
    if (temN && lim.topo !== null) alvoC = Math.min(alvoC, fundo - Math.min(lim.topo, topo));
    H = limitar(alvoC, lim.minH, lim.maxH);
  }

  var novo = Object.assign({}, orig, { W: W, H: H });
  var hEf = layout(novo, medir).H;
  var x = temE ? dir - W : esq;
  var y = temN ? fundo - hEf : topo;
  novo.a = [x, y];
  return novo;
}

/* Com rotacao, o resize acontece no referencial do quadro; depois o
   canto `a` e corrigido para o centro girado acompanhar a ancora. */
function girar(p, g, c) {
  var dx = p[0] - c[0], dy = p[1] - c[1], cos = Math.cos(g), sin = Math.sin(g);
  return [c[0] + dx * cos - dy * sin, c[1] + dx * sin + dy * cos];
}
function pontoNoQuadro(o, pMundo, medir) {
  if (!o.rot) return pMundo;
  return girar(pMundo, -o.rot, centro(o, medir));
}
function ajustarRotacao(orig, novo, medir) {
  if (!orig.rot) return novo;
  var cOrig = centro(orig, medir), cNovoQuadro = centro(novo, medir);
  var desloc = [cNovoQuadro[0] - cOrig[0], cNovoQuadro[1] - cOrig[1]];
  var cos = Math.cos(orig.rot), sin = Math.sin(orig.rot);
  var deslocMundo = [desloc[0] * cos - desloc[1] * sin, desloc[0] * sin + desloc[1] * cos];
  var cMundo = [cOrig[0] + deslocMundo[0], cOrig[1] + deslocMundo[1]];
  var l = layout(novo, medir);
  return Object.assign({}, novo, { a: [cMundo[0] - l.W / 2, cMundo[1] - l.H / 2] });
}

/* Texto de cima sob o ponto (respeita rotacao), ou null. */
function textoSob(objetos, p, escala, medir) {
  var margem = 8 / escala;
  for (var i = objetos.length - 1; i >= 0; i--) {
    var o = objetos[i];
    if (!o || o.t !== 'x') continue;
    var q = pontoNoQuadro(o, p, medir), b = caixa(o, medir);
    if (q[0] >= b[0] - margem && q[0] <= b[2] + margem &&
        q[1] >= b[1] - margem && q[1] <= b[3] + margem) return { obj: o, indice: i };
  }
  return null;
}

function limparCache() { cacheMedida.clear(); cacheLayoutChave.clear(); }

/* =====================================================================
   Navegador: interacao (arrasto das alcas, toque, editor)
   O index.html passa um contexto `ctx` com acesso ao estado do app:
   {e,p,ferramenta(),selecao(),objetos(),definirObjetos(),definirSelecao(),
    definirFerramenta(),definirAcao(),limparPontos(),confirmar(),desenhar(),
    agendarDesenho(),invalidarFundo(),folha:{pag,PW,PH},zoom(),corAtual(),
    grossura(),selecaoLivre(),avisar()}
   ===================================================================== */
var arrasto = null;      /* resize em andamento (previa fora da pagina) */
var editor = null;       /* {el,...} quando aberto */
var ultimoToque = null;  /* toque duplo para editar */
var fabricaCtx = null;   /* para o botao "Editar texto" da selecao */
var botaoEditar = null;  /* cache: aoDesenhar roda a cada quadro */

function registrar(fabrica) {
  fabricaCtx = fabrica;
  if (typeof document === 'undefined') return;
  var barra = document.getElementById('asel');
  var apagar = document.getElementById('del');
  if (barra && apagar && !document.getElementById('editarTexto')) {
    var b = document.createElement('button');
    b.id = 'editarTexto'; b.textContent = 'Editar texto'; b.hidden = true;
    b.onclick = function () {
      var ctx = fabricaCtx && fabricaCtx();
      var sel = ctx && ctx.selecao();
      if (sel && sel.length === 1 && sel[0].t === 'x') abrirEditor(ctx, { editar: sel[0] });
    };
    botaoEditar = b;
    barra.insertBefore(b, apagar);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      limparCache();
      var ctx = fabricaCtx && fabricaCtx();
      if (ctx) { ctx.invalidarFundo(); ctx.desenhar(); }
    });
  }
}

function aoDesenhar(d) {
  /* d = {x, sel, V, adaptar, pag, PW, PH} chamado no fim do draw() */
  if (arrasto) {
    d.x.save();
    if (d.pag) { d.x.beginPath(); d.x.rect(0, 0, d.PW, d.PH); d.x.clip(); }
    desenhar(d.x, arrasto.atual, d.adaptar);
    d.x.restore();
  }
  var unico = d.sel && d.sel.length === 1 && d.sel[0].t === 'x' ? d.sel[0] : null;
  if (unico) desenharAlcas(d.x, unico, d.V.s);
  if (botaoEditar) botaoEditar.hidden = !unico || !!editor;
}

function limitesDaFolha(ctx, orig) {
  if (!ctx.folha.pag || orig.rot) return null;
  return { esquerda: 0, topo: 0, direita: ctx.folha.PW, fundo: ctx.folha.PH };
}

function comecarArrasto(ctx, obj, alca) {
  var objetos = ctx.objetos();
  var indice = objetos.indexOf(obj);
  if (indice < 0) return false;
  var convertido = converter(obj);
  arrasto = {
    base: objetos, original: obj, convertido: convertido, atual: convertido,
    alca: alca, indice: indice, limites: limitesDaFolha(ctx, convertido),
    pagina: ctx.folha && ctx.folha.pagina ? ctx.folha.pagina() : null
  };
  /* O objeto FICA na pagina durante o arrasto (so some do fundo, via
     oculto): salvar/fechar o app no meio do resize nunca grava a pagina
     sem o texto, e trocar de pagina com outro dedo nao sobrescreve a
     pagina nova com os objetos da antiga. */
  ctx.definirSelecao([convertido]);
  ctx.definirAcao('txt');
  ctx.invalidarFundo();
  ctx.desenhar();
  return true;
}

function paginaMudou(ctx) {
  return !!(arrasto && arrasto.pagina && ctx.folha && ctx.folha.pagina &&
    ctx.folha.pagina() !== arrasto.pagina);
}
function encerrarArrastoSemSalvar(ctx) {
  arrasto = null;
  ctx.definirSelecao([]);
  ctx.definirAcao(null);
  ctx.invalidarFundo();
  ctx.desenhar();
}

function aoMover(ctx) {
  if (!arrasto) return false;
  if (paginaMudou(ctx)) { encerrarArrastoSemSalvar(ctx); return true; }
  var q = pontoNoQuadro(arrasto.convertido, ctx.p);
  var novo = redimensionar(arrasto.convertido, arrasto.alca, q,
    arrasto.limites, null, arrasto.atual.W);
  arrasto.atual = ajustarRotacao(arrasto.convertido, novo);
  ctx.definirSelecao([arrasto.atual]);
  ctx.agendarDesenho();
  return true;
}

function mudouArrasto() {
  var a = arrasto.atual, c = arrasto.convertido;
  return Math.abs(a.W - c.W) > 0.01 || Math.abs((a.H || 0) - (c.H || 0)) > 0.01 ||
    Math.abs(a.a[0] - c.a[0]) > 0.01 || Math.abs(a.a[1] - c.a[1]) > 0.01;
}

function aoSubir(ctx) {
  if (!arrasto) return false;
  if (paginaMudou(ctx)) { encerrarArrastoSemSalvar(ctx); return true; }
  var mudou = mudouArrasto();
  var final = mudou ? arrasto.atual : arrasto.original; /* sem mexer, nem converte */
  var base = arrasto.base, original = arrasto.original;
  arrasto = null;
  try {
    if (mudou) ctx.confirmar(base.map(function (o) { return o === original ? final : o; }));
  } finally {
    /* Mesmo se o desenho falhar, nunca fica acao/selecao fantasma */
    ctx.definirSelecao([final]);
    ctx.definirAcao(null);
    ctx.invalidarFundo();
    ctx.desenhar();
  }
  return true;
}

/* Pinca comecando no meio do resize: volta ao original e deixa a pinca
   da selecao (que ja existe) assumir, sem brigar com o zoom. */
function cancelarArrasto(ctx) {
  if (!arrasto) return false;
  var original = arrasto.original;
  arrasto = null;
  ctx.definirSelecao(paginaMudou(ctx) ? [] : [original]);
  ctx.invalidarFundo();
  ctx.desenhar();
  return true;
}

/* Durante o resize o fundo nao desenha o original (so a previa reflui) */
function oculto(o) { return !!(arrasto && o === arrasto.original); }

function ehToqueDuplo(indice, p, objetos) {
  var agora = Date.now();
  var objAtual = objetos && objetos[indice];
  var duplo = ultimoToque && ultimoToque.indice === indice &&
    (ultimoToque.objetos === objetos ||
     (ultimoToque.s === (objAtual && objAtual.s) &&
      Math.abs((ultimoToque.a || [0])[0] - ((objAtual && objAtual.a) || [0])[0]) < 40)) &&
    agora - ultimoToque.quando < 450 &&
    Math.hypot(p[0] - ultimoToque.p[0], p[1] - ultimoToque.p[1]) < 30;
  ultimoToque = duplo ? null
    : { indice: indice, quando: agora, p: p.slice(), objetos: objetos,
        s: objAtual && objAtual.s, a: objAtual && objAtual.a && objAtual.a.slice() };
  return !!duplo;
}

/* Chamado no pointerdown da folha. true = consumiu o toque. */
function aoBaixar(ctx) {
  if (editor) return true;
  var ferramenta = ctx.ferramenta();
  var objetos = ctx.objetos();
  var achado = textoSob(objetos, ctx.p, ctx.zoom());

  if (ferramenta === 'x' || ferramenta === 'n') {
    ctx.limparPontos();
    if (achado && (ferramenta === 'x' || achado.obj.bg)) {
      if (ehToqueDuplo(achado.indice, ctx.p, objetos)) abrirEditor(ctx, { editar: achado.obj });
      else {
        ctx.definirSelecao([achado.obj]);
        ctx.definirFerramenta('s');
        ctx.desenhar();
      }
      return true;
    }
    abrirEditor(ctx, ferramenta === 'n' ? { nota: true, ponto: ctx.p } : { ponto: ctx.p });
    return true;
  }

  if (ferramenta !== 's' || ctx.selecaoLivre()) return false;
  var sel = ctx.selecao();

  /* alca do texto selecionado tem prioridade sobre mover/marquee */
  if (sel.length === 1 && sel[0].t === 'x') {
    var q = pontoNoQuadro(sel[0], ctx.p);
    var alca = acertarAlca(caixa(sel[0]), q, ctx.zoom());
    if (alca) return comecarArrasto(ctx, sel[0], alca);
  }
  if (!achado) return false;
  if (ehToqueDuplo(achado.indice, ctx.p, objetos)) {
    ctx.limparPontos();
    abrirEditor(ctx, { editar: achado.obj });
    return true;
  }
  if (sel.indexOf(achado.obj) >= 0) return false; /* ja selecionado: arrasto move */
  /* Toque seleciona e ja entra em arrasto (mover), como encostar na selecao. */
  ctx.definirSelecao([achado.obj]);
  ctx.definirAcao('drag');
  ctx.desenhar();
  return true;
}

/* ---------- editor (criar/editar, fonte/tamanho/cor/alinhamento) ---------- */
var CORES = ['#1c2540', '#1d5fd1', '#d2323f', '#168a52', '#b56a17', '#8a4f9e'];

/* Correcao 09h06: em paisagem a tela tem ~360px de altura e o editor
   antigo media ~402px sem teto nem rolagem: o topo (titulo e campo)
   saia da tela e, com o teclado aberto, Cancelar/Salvar ficavam atras
   do teclado, porque o fundo fixo nao acompanha o visualViewport.
   geometriaEditor decide, a partir da area REALMENTE visivel, onde o
   editor mora e se ele entra compacto (altura curta) e/ou em duas
   colunas (largo e curto = celular deitado). Pura, para testar. */
function geometriaEditor(largura, altura, vv) {
  var topo = vv && vv.offsetTop > 0 ? vv.offsetTop : 0;
  var alt = vv && vv.height > 0 ? Math.min(vv.height, altura) : altura;
  var curto = alt <= 520;
  return {
    topo: topo, altura: alt, curto: curto,
    colunas: curto && largura >= 560
  };
}

/* Largura do quadro novo: a de sempre (260 / nota 190), mas sem passar
   de ~260px NA TELA. Em paisagem o zoom da pagina sobe (folha larga) e
   com zoom aproximado o quadro antigo nascia maior que a tela, com as
   alcas fora do alcance. Em retrato nada muda. */
function larguraNovoQuadro(zoom, larguraTela, nota, pag, PW) {
  var padrao = nota ? 190 : (pag ? Math.min(260, PW - 16) : 260);
  if (!(zoom > 0) || !(larguraTela > 0)) return padrao;
  var tetoTela = Math.min(260, Math.max(140, larguraTela - 24)) / zoom;
  return Math.max(60, Math.min(padrao, tetoTela));
}

/* Desloca o canto `a` (unidades da folha) o minimo para o quadro nascer
   inteiro dentro do canvas, sem ficar embaixo das barras (reservaTopo/
   reservaBaixo em px de tela). Se o quadro nao cabe entre as barras,
   pelo menos fica dentro do canvas. Nao move nada se ja estiver bem. */
function ajustarNaTela(a, W, H, zoom, pontoTela, ret, reservaTopo, reservaBaixo) {
  if (!pontoTela || !ret || !(zoom > 0)) return a;
  var larg = W * zoom, alt = H * zoom;
  var esq = pontoTela[0], topo = pontoTela[1];
  var minEsq = ret.left + 8, maxEsq = Math.max(minEsq, ret.right - 8 - larg);
  esq = limitar(esq, minEsq, maxEsq);
  var minTopo = ret.top + reservaTopo, maxTopo = ret.bottom - reservaBaixo - alt;
  if (maxTopo < minTopo) { minTopo = ret.top + 8; maxTopo = Math.max(minTopo, ret.bottom - 8 - alt); }
  topo = limitar(topo, minTopo, maxTopo);
  return [a[0] + (esq - pontoTela[0]) / zoom, a[1] + (topo - pontoTela[1]) / zoom];
}

function garantirEstilo() {
  if (document.getElementById('caixa-texto-estilo')) return;
  var st = document.createElement('style');
  st.id = 'caixa-texto-estilo';
  st.textContent =
    /* Fundo acompanha a area visivel: o JS ajusta top/height pelo
       visualViewport (teclado), 100dvh e a reserva. A caixa tem teto
       de altura, o miolo rola e as acoes ficam sempre visiveis. */
    '#ct-fundo{position:fixed;left:0;right:0;top:0;height:100dvh;z-index:60;' +
    'background:rgba(10,14,24,.45);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);' +
    'display:flex;align-items:flex-end;justify-content:center}' +
    /* Folha no tema: acento em degrade no topo, cantos generosos, sombra suave */
    '#ct-caixa{position:relative;background:var(--card,#fff);color:var(--tx,#14201e);width:min(560px,100%);' +
    'max-height:100%;box-sizing:border-box;border-radius:24px 24px 0 0;overflow:hidden;' +
    'border:1px solid var(--bd,#ccc);border-bottom:none;' +
    'padding:20px 16px calc(16px + env(safe-area-inset-bottom,0px));' +
    'box-shadow:0 -12px 40px rgba(0,0,0,.32);display:flex;flex-direction:column;gap:12px;' +
    'animation:ct-sobe .22s ease-out}' +
    '#ct-caixa:before{content:"";position:absolute;top:0;left:0;right:0;height:5px;' +
    'background:linear-gradient(var(--gd,90deg),var(--g1,#1d5fd1),var(--gm,var(--g1,#1d5fd1)),var(--g2,#1d5fd1))}' +
    '#ct-caixa:after{content:"";position:absolute;top:11px;left:50%;transform:translateX(-50%);' +
    'width:42px;height:4px;border-radius:2px;background:var(--bd,#ccc)}' +
    '@keyframes ct-sobe{from{transform:translateY(26px);opacity:.4}to{transform:none;opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){#ct-caixa{animation:none}}' +
    '.ct-rola{display:flex;flex-direction:column;gap:12px;overflow-y:auto;min-height:0;' +
    'touch-action:pan-y;overscroll-behavior:contain}' +
    '#ct-caixa h3{margin:2px 0 0;font-size:17px;letter-spacing:.2px}' +
    '#ct-texto{width:100%;box-sizing:border-box;font:inherit;border:1.5px solid var(--bd,#ccc);' +
    'border-radius:16px;padding:12px 14px;resize:vertical;min-height:110px;background:var(--bg,#fff);color:inherit;' +
    'outline:none;transition:border-color .15s,box-shadow .15s}' +
    '#ct-texto:focus{border-color:var(--g1,#1d5fd1);' +
    'box-shadow:0 0 0 3px color-mix(in srgb,var(--g1,#1d5fd1) 28%,transparent)}' +
    '#ct-texto::placeholder{opacity:.45}' +
    '.ct-linha{display:flex;gap:8px;align-items:center;flex-wrap:wrap}' +
    '.ct-linha label{font-size:12.5px;font-weight:600;letter-spacing:.4px;text-transform:uppercase;opacity:.62}' +
    '.ct-linha select,.ct-linha input[type=color]{min-height:44px;border-radius:12px;' +
    'border:1.5px solid var(--bd,#ccc);background:var(--bg,#fff);color:inherit;padding:0 10px}' +
    '.ct-linha input[type=range]{flex:1;min-width:90px;accent-color:var(--g1,#1d5fd1)}' +
    '.ct-cor{width:40px;height:40px;min-height:40px;border-radius:50%;padding:0;' +
    'border:2px solid color-mix(in srgb,var(--tx,#14201e) 18%,transparent);' +
    'box-shadow:inset 0 1px 3px rgba(255,255,255,.45),0 1px 3px rgba(0,0,0,.22);transition:transform .12s}' +
    '.ct-cor:active{transform:scale(.92)}' +
    '.ct-cor[aria-pressed=true]{border-color:var(--card,#fff);' +
    'box-shadow:0 0 0 2.5px var(--g1,#1d5fd1),0 2px 6px rgba(0,0,0,.28)}' +
    '.ct-alinha{min-height:44px;min-width:52px;border-radius:12px}' +
    '.ct-alinha[aria-pressed=true]{color:#fff;border-color:transparent;text-shadow:0 1px 2px #0006;' +
    'background:linear-gradient(var(--gd,160deg),color-mix(in srgb,var(--g1,#1d5fd1) 55%,#000),' +
    'color-mix(in srgb,var(--gm,var(--g2,#1d5fd1)) 55%,#000),color-mix(in srgb,var(--g2,#1d5fd1) 55%,#000))}' +
    '.ct-acoes{display:flex;gap:8px;justify-content:flex-end;flex:none}' +
    '.ct-acoes button{min-height:48px;padding:8px 22px;border-radius:14px}' +
    /* Altura curta (paisagem ou teclado aberto): compacto, sem estourar */
    '#ct-caixa.ct-curto{padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));gap:8px}' +
    '#ct-caixa.ct-curto .ct-rola{gap:8px}' +
    '#ct-caixa.ct-curto h3{font-size:15px}' +
    '#ct-caixa.ct-curto #ct-texto{min-height:56px;padding:9px 11px}' +
    '#ct-caixa.ct-curto .ct-linha{gap:6px}' +
    '#ct-caixa.ct-curto .ct-linha select,#ct-caixa.ct-curto .ct-linha input[type=color]{min-height:40px}' +
    '#ct-caixa.ct-curto .ct-alinha{min-height:40px}' +
    '#ct-caixa.ct-curto .ct-acoes button{min-height:44px}' +
    /* Largo e curto (celular deitado): texto a esquerda, controles a
       direita; cabe nos ~360px sem precisar rolar na maioria dos casos */
    '#ct-caixa.ct-colunas{width:min(680px,100%)}' +
    '#ct-caixa.ct-colunas .ct-rola{display:grid;grid-template-columns:1fr 1.1fr;' +
    'column-gap:16px;align-items:start}' +
    '#ct-caixa.ct-colunas h3{grid-column:1/-1}' +
    '#ct-caixa.ct-colunas #ct-texto{grid-column:1;grid-row:2/span 3;align-self:stretch;min-height:64px}' +
    '#ct-caixa.ct-colunas .ct-linha{grid-column:2;flex-wrap:nowrap}' +
    '#ct-caixa.ct-colunas .ct-rotulo{display:none}' +
    '#ct-caixa.ct-colunas .ct-linha select{min-width:0}' +
    '#ct-caixa.ct-colunas .ct-linha input[type=range]{min-width:56px}' +
    '#ct-caixa.ct-colunas .ct-cor{width:38px;height:38px;min-height:38px}';
  document.head.appendChild(st);
}

function abrirEditor(ctx, opcoes) {
  if (typeof document === 'undefined' || editor) return;
  garantirEstilo();
  var editando = opcoes.editar || null;
  var base = editando ? converter(editando) : null;
  var estado = {
    s: editando ? editando.s : '',
    c: editando ? editando.c : (opcoes.nota ? '#1c2540' : ctx.corAtual()),
    w: editando ? editando.w : (opcoes.nota ? 17 : Math.round(14 + ctx.grossura() * 3)),
    al: editando ? alinhamentoDe(editando) : 'l',
    ff: editando ? fonteDe(editando) : 'sans-serif'
  };

  var fundo = document.createElement('div'); fundo.id = 'ct-fundo';
  var caixaEl = document.createElement('div'); caixaEl.id = 'ct-caixa';
  caixaEl.setAttribute('role', 'dialog');
  caixaEl.setAttribute('aria-label', editando ? 'Editar texto' : opcoes.nota ? 'Nota adesiva' : 'Texto');
  var titulo = document.createElement('h3');
  titulo.textContent = editando ? 'Editar texto' : opcoes.nota ? 'Nota adesiva' : 'Texto';
  var area = document.createElement('textarea');
  area.id = 'ct-texto'; area.rows = 5;
  area.placeholder = 'Escreva o texto';
  area.value = estado.s;
  area.setAttribute('aria-label', 'Texto da caixa');

  var linhaFonte = document.createElement('div'); linhaFonte.className = 'ct-linha';
  var rotFonte = document.createElement('label'); rotFonte.className = 'ct-rotulo'; rotFonte.textContent = 'Fonte';
  var selFonte = document.createElement('select'); selFonte.setAttribute('aria-label', 'Fonte');
  FONTES.forEach(function (f) {
    var op = document.createElement('option'); op.value = f.id; op.textContent = f.nome;
    selFonte.appendChild(op);
  });
  selFonte.value = estado.ff;
  var rotTam = document.createElement('label'); rotTam.className = 'ct-rotulo'; rotTam.textContent = 'Tamanho';
  var faixa = document.createElement('input');
  faixa.type = 'range'; faixa.step = 1;
  /* Faixa acompanha o tamanho atual: editar nunca encolhe/cresce sozinho */
  faixa.min = Math.min(10, estado.w); faixa.max = Math.max(72, estado.w);
  faixa.value = estado.w;
  faixa.setAttribute('aria-label', 'Tamanho da letra');
  var valorTam = document.createElement('span'); valorTam.textContent = estado.w;
  linhaFonte.append(rotFonte, selFonte, rotTam, faixa, valorTam);

  var linhaCor = document.createElement('div'); linhaCor.className = 'ct-linha';
  var rotCor = document.createElement('label'); rotCor.className = 'ct-rotulo'; rotCor.textContent = 'Cor';
  linhaCor.appendChild(rotCor);
  var botoesCor = CORES.map(function (cor) {
    var b = document.createElement('button');
    b.className = 'ct-cor'; b.style.background = cor;
    b.setAttribute('aria-label', 'Cor ' + cor);
    b.onclick = function () { estado.c = cor; pintar(); };
    linhaCor.appendChild(b);
    return b;
  });
  var corLivre = document.createElement('input');
  corLivre.type = 'color'; corLivre.value = /^#[0-9a-f]{6}$/i.test(estado.c) ? estado.c : '#1c2540';
  corLivre.setAttribute('aria-label', 'Escolher qualquer cor');
  corLivre.oninput = function () { estado.c = corLivre.value; pintar(); };
  linhaCor.appendChild(corLivre);

  var linhaAlinha = document.createElement('div'); linhaAlinha.className = 'ct-linha';
  var rotAlinha = document.createElement('label'); rotAlinha.className = 'ct-rotulo'; rotAlinha.textContent = 'Alinhamento';
  linhaAlinha.appendChild(rotAlinha);
  var botoesAlinha = [['l', 'Esquerda'], ['c', 'Centro'], ['r', 'Direita']].map(function (par) {
    var b = document.createElement('button');
    b.className = 'ct-alinha'; b.textContent = par[1];
    b.onclick = function () { estado.al = par[0]; pintar(); };
    linhaAlinha.appendChild(b);
    return b;
  });

  var acoes = document.createElement('div'); acoes.className = 'ct-acoes';
  var cancelar = document.createElement('button'); cancelar.textContent = 'Cancelar';
  var salvar = document.createElement('button');
  salvar.textContent = editando ? 'Salvar' : 'Adicionar';
  salvar.className = 'pri';
  acoes.append(cancelar, salvar);

  var rola = document.createElement('div'); rola.className = 'ct-rola';
  rola.append(titulo, area, linhaFonte, linhaCor, linhaAlinha);
  caixaEl.append(rola, acoes);
  fundo.appendChild(caixaEl);
  document.body.appendChild(fundo);
  editor = { el: fundo };
  /* Onde o dedo tocou na tela: para o quadro novo nascer visivel. */
  var pontoTela = ctx.e && typeof ctx.e.clientX === 'number'
    ? [ctx.e.clientX, ctx.e.clientY] : null;
  var curtoAtual = false;
  /* Acompanha a area visivel de verdade: girar o celular e abrir/fechar
     o teclado mudam o visualViewport, e o editor vai junto em vez de
     ficar com os botoes atras do teclado ou o topo fora da tela. */
  var vv = typeof window !== 'undefined' ? window.visualViewport : null;
  function aplicarGeometria() {
    var larg = typeof window !== 'undefined' ? window.innerWidth : 0;
    var alt = typeof window !== 'undefined' ? window.innerHeight : 0;
    if (!larg || !alt) return;
    var g = geometriaEditor(larg, alt, vv);
    fundo.style.top = g.topo + 'px';
    fundo.style.height = g.altura + 'px';
    curtoAtual = g.curto;
    caixaEl.className = (g.curto ? 'ct-curto' : '') + (g.colunas ? ' ct-colunas' : '');
    area.style.fontSize = Math.min(estado.w, curtoAtual ? 22 : 34) + 'px';
  }
  aplicarGeometria();
  if (vv && vv.addEventListener) {
    vv.addEventListener('resize', aplicarGeometria);
    vv.addEventListener('scroll', aplicarGeometria);
  }
  if (typeof window !== 'undefined' && window.addEventListener)
    window.addEventListener('resize', aplicarGeometria);

  function pintar() {
    estado.ff = selFonte.value;
    estado.w = +faixa.value;
    valorTam.textContent = estado.w;
    area.style.fontFamily = estado.ff === 'sans-serif' ? 'sans-serif' : "'" + estado.ff + "',sans-serif";
    area.style.fontSize = Math.min(estado.w, curtoAtual ? 22 : 34) + 'px';
    area.style.color = estado.c;
    area.style.textAlign = estado.al === 'c' ? 'center' : estado.al === 'r' ? 'right' : 'left';
    if (opcoes.nota || (editando && editando.bg)) area.style.background = (editando && editando.bg) || '#ffe680';
    botoesCor.forEach(function (b, i) { b.setAttribute('aria-pressed', CORES[i] === estado.c); });
    botoesAlinha.forEach(function (b, i) {
      b.setAttribute('aria-pressed', ['l', 'c', 'r'][i] === estado.al);
    });
    if (/^#[0-9a-f]{6}$/i.test(estado.c)) corLivre.value = estado.c;
  }
  selFonte.onchange = pintar;
  faixa.oninput = pintar;
  pintar();

  function fechar() {
    fundo.remove();
    editor = null;
    document.removeEventListener('keydown', teclado, true);
    if (vv && vv.removeEventListener) {
      vv.removeEventListener('resize', aplicarGeometria);
      vv.removeEventListener('scroll', aplicarGeometria);
    }
    if (typeof window !== 'undefined' && window.removeEventListener)
      window.removeEventListener('resize', aplicarGeometria);
    ctx.desenhar();
  }
  function teclado(e) {
    if (e.key === 'Escape') { e.stopPropagation(); fechar(); }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); salvar.click(); }
  }
  document.addEventListener('keydown', teclado, true);
  fundo.addEventListener('pointerdown', function (e) { if (e.target === fundo) fechar(); });
  cancelar.onclick = fechar;

  salvar.onclick = function () {
    var texto = area.value.replace(/\s+$/, '');
    var objetos = ctx.objetos();
    if (!texto.trim()) {
      /* Esvaziar editando apaga a caixa (desfazer traz de volta);
         criar vazio so fecha, sem criar nada. Fecha antes de confirmar
         para um erro de desenho nunca deixar o editor aberto duplicando. */
      fechar();
      if (editando) {
        ctx.confirmar(objetos.filter(function (o) { return o !== editando; }));
        ctx.definirSelecao([]);
      }
      return;
    }
    var comum = { t: 'x', s: texto, c: estado.c, w: estado.w };
    if (estado.al !== 'l') comum.al = estado.al;
    if (estado.ff !== 'sans-serif') comum.ff = estado.ff;
    var novo;
    if (editando) {
      novo = Object.assign({}, base, comum);
      if (!comum.al) delete novo.al;
      if (!comum.ff) delete novo.ff;
    } else {
      var largTela = typeof window !== 'undefined' ? window.innerWidth : 0;
      var W = larguraNovoQuadro(ctx.zoom(), largTela, !!opcoes.nota,
        ctx.folha.pag, ctx.folha.PW);
      var a = opcoes.ponto.slice();
      var prenderNaFolha = function () {
        if (!ctx.folha.pag) return;
        a[0] = limitar(a[0], 0, Math.max(0, ctx.folha.PW - W));
        a[1] = limitar(a[1], 0, Math.max(0, ctx.folha.PH - alturaLinha(comum) - 12));
      };
      prenderNaFolha();
      novo = Object.assign({}, comum, { a: a, W: W });
      if (opcoes.nota) novo.bg = '#ffe680';
      /* Nascer inteiro na tela, sem alcas embaixo da barra de ferramentas
         nem da barra da selecao (que aparece logo depois de criar). */
      var cv = document.getElementById('c');
      if (pontoTela && cv && cv.getBoundingClientRect) {
        var pos = document.body && document.body.dataset
          ? document.body.dataset.pos : null;
        /* Reserva das barras so em altura curta (paisagem): em retrato o
           quadro nasce onde a pessoa tocou, como sempre, so sem sair
           da tela. */
        var curtoTela = window.innerHeight <= 520;
        var reservaTopo = !curtoTela ? 8 : pos === 'cima' ? 76 : 104;
        var reservaBaixo = !curtoTela ? 8
          : pos === 'cima' ? 114 : pos === 'lat' ? 8 : 76;
        novo.a = ajustarNaTela(novo.a, W, layout(novo).H, ctx.zoom(),
          pontoTela, cv.getBoundingClientRect(), reservaTopo, reservaBaixo);
        a = novo.a; prenderNaFolha(); novo.a = a;
      }
    }
    fechar();
    ctx.confirmar(editando
      ? objetos.map(function (o) { return o === editando ? novo : o; })
      : objetos.concat(novo));
    ctx.definirSelecao([novo]);
    ctx.definirFerramenta('s'); /* ja mostra as alcas para ajustar o quadro */
    ctx.desenhar();
  };

  setTimeout(function () {
    area.focus();
    area.setSelectionRange(area.value.length, area.value.length);
  }, 30);
}

var api = {
  FONTES: FONTES,
  fonteDe: fonteDe, alinhamentoDe: alinhamentoDe, respiro: respiro,
  alturaLinha: alturaLinha, cssFonte: cssFonte,
  quebrar: quebrar, layout: layout, caixa: caixa, centro: centro,
  converter: converter, desenhar: desenhar,
  posicoesAlcas: posicoesAlcas, acertarAlca: acertarAlca, desenharAlcas: desenharAlcas,
  limitesPadrao: limitesPadrao, larguraParaAltura: larguraParaAltura,
  redimensionar: redimensionar, pontoNoQuadro: pontoNoQuadro,
  ajustarRotacao: ajustarRotacao, textoSob: textoSob, limparCache: limparCache,
  registrar: registrar, aoDesenhar: aoDesenhar, aoBaixar: aoBaixar,
  aoMover: aoMover, aoSubir: aoSubir, cancelarArrasto: cancelarArrasto,
  abrirEditor: abrirEditor, oculto: oculto,
  geometriaAlcas: geometriaAlcas, geometriaEditor: geometriaEditor,
  larguraNovoQuadro: larguraNovoQuadro, ajustarNaTela: ajustarNaTela,
  _estado: function () { return { arrasto: !!arrasto, editor: !!editor }; }
};

if (typeof module !== 'undefined' && module.exports) module.exports = api;
global.CaixaTexto = api;
})(typeof window !== 'undefined' ? window : globalThis);
