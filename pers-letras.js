/* Meu Caderno — catálogo de personalização: letras e efeitos (28/12/2026)
   Módulo autossuficiente, sem dependências e sem baixar nada (funciona offline).
   Uso: <script src="catalogo.js"></script>  ou colar este arquivo num <script>.
   Expõe window.PERS_LETRAS e window.PERS_EFEITOS.
   Compatível com o app atual: ap.fonte guarda o id da letra (nome antigo continua
   valendo) e ap.efeito guarda a chuva (id antigo continua valendo; chuva nova
   entra como "pers:<id>"). Efeito de título/capa usa campos novos e opcionais
   (ap.efeitoTitulo / ap.efeitoCapa), ignorados por backup antigo.
   Sem emoji. Animação leve: no máximo 14 elementos, some com
   prefers-reduced-motion e pausa com a aba oculta. */
(() => {
'use strict';
const raiz = typeof window !== 'undefined' ? window : globalThis;
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ================= LETRAS =================
   Só famílias do sistema/genéricas (nada de fonte externa). Cada estilo é uma
   combinação de família + peso + espaçamento + caixa + inclinação + sombra +
   variante, pensada para continuar distinto mesmo quando o aparelho troca a
   família nomeada pela genérica (ex.: Android sem Verdana cai em sans-serif).
   Espaçamento, caixa, sombra e variante valem para os títulos (h1/h2/h3);
   família, peso e inclinação valem para o app inteiro. Assim um estilo bem
   espaçado não quebra botão nem texto corrido. */
const FAM = {"S": "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", "R": "Roboto,'Noto Sans',sans-serif", "C": "'sans-serif-condensed','Arial Narrow','Roboto Condensed',sans-serif", "L": "'sans-serif-light',Roboto,sans-serif", "B": "'sans-serif-black','Arial Black',sans-serif", "G": "Georgia,'Noto Serif','Times New Roman',serif", "P": "'Palatino Linotype','Book Antiqua',Palatino,'Noto Serif',serif", "T": "'Times New Roman',Times,'Noto Serif',serif", "M": "ui-monospace,'Noto Sans Mono','Courier New',monospace", "U": "'Segoe Script','Brush Script MT',cursive", "K": "casual,'Comic Sans MS',cursive", "F": "'Arial Black',fantasy", "V": "Verdana,Geneva,sans-serif", "H": "'Trebuchet MS',Tahoma,sans-serif", "A": "Arial,Helvetica,sans-serif", "I": "'Segoe UI',Tahoma,sans-serif", "J": "'Noto Sans',Roboto,sans-serif", "N": "'Courier New',Courier,monospace", "O": "'Lucida Console',Monaco,monospace", "W": "'Century Gothic',Futura,sans-serif", "X": "'Gill Sans',Calibri,sans-serif", "Y": "Calibri,'Segoe UI',sans-serif", "Z": "'Franklin Gothic Medium','Arial Narrow',sans-serif"};
const SOMBRA = {
  '-': 'none',
  s: '0 1px 2px color-mix(in srgb,currentColor 32%,transparent)',
  d: '2px 2px 0 color-mix(in srgb,currentColor 45%,transparent)',
  b: '0 0 10px var(--g1,#2f80ed),0 0 22px color-mix(in srgb,var(--g2,#8e54e9) 65%,transparent)',
  r: '0 1px 0 rgba(255,255,255,.55),0 -1px 1px rgba(0,0,0,.35)',
  o: '1px 0 0 color-mix(in srgb,currentColor 55%,transparent),-1px 0 0 color-mix(in srgb,currentColor 55%,transparent),0 1px 0 color-mix(in srgb,currentColor 55%,transparent),0 -1px 0 color-mix(in srgb,currentColor 55%,transparent)'
};
const CAIXA = {'-': 'none', U: 'uppercase', l: 'lowercase', C: 'capitalize'};
const ESTILO = {'-': 'normal', i: 'italic', o: 'oblique'};
/* categoria|nome|família|peso|espaçamento(em)|caixa|estilo|sombra|variante */
const LETRAS_TXT = "Clássicas|Biblioteca Antiga|G|700|0.01|-|-|s|-\nClássicas|Carta de Família|P|500|0.02|-|i|-|-\nClássicas|Romance de Bolso|T|500|0|-|-|-|-\nClássicas|Jornal da Manhã|T|700|-0.01|U|-|-|-\nClássicas|Poesia Serena|G|500|0.04|-|i|s|-\nClássicas|Crônica da Cidade|P|700|0|C|-|-|sc\nClássicas|Diário de Bordo|G|600|0.06|-|-|-|-\nClássicas|Almanaque Velho|T|700|0.06|U|-|r|-\nClássicas|Soneto em Papel|P|500|0.05|-|i|-|-\nClássicas|História do Brasil|G|800|0|U|-|s|-\nClássicas|Fábula da Vovó|P|600|0.11|-|i|-|-\nClássicas|Pergaminho Real|G|700|0.08|U|-|d|sc\nClássicas|Leitura de Domingo|T|400|0.03|-|-|-|-\nClássicas|Clássico de Bolso|P|400|0|-|-|s|-\nModernas|Tela Limpa|S|500|0|-|-|-|-\nModernas|Aplicativo Novo|R|600|0.03|-|-|-|-\nModernas|Mensagem Direta|I|500|0.09|-|-|-|-\nModernas|Painel Claro|J|700|0|-|-|s|-\nModernas|Leitura Rápida|A|500|0.06|-|-|-|-\nModernas|Interface Suave|Y|400|0.03|-|-|-|-\nModernas|Quadro de Avisos|H|700|0.02|C|-|-|-\nModernas|Cartaz da Escola|V|700|0.04|-|-|s|-\nModernas|Nota no Celular|S|400|0.02|-|i|-|-\nModernas|Título de Hoje|R|800|-0.02|-|-|-|-\nModernas|Recado Curto|Z|600|0.03|U|-|-|-\nModernas|Página Inicial|X|500|0.12|-|-|-|-\nModernas|Conversa Boa|W|500|0.05|-|-|s|-\nModernas|Resumo do Dia|S|700|0.07|C|-|-|-\nFortes|Manchete Forte|B|900|0|U|-|d|-\nFortes|Cartaz de Rua|B|900|0.04|U|-|-|-\nFortes|Time Campeão|Z|800|0.02|U|i|s|-\nFortes|Grito de Torcida|F|800|0.03|U|-|d|-\nFortes|Peso Pesado|A|900|-0.02|U|-|-|-\nFortes|Título de Jornal|T|900|0|U|-|d|-\nFortes|Placa da Loja|C|800|0.06|U|-|s|-\nFortes|Faixa da Festa|V|900|0.05|U|-|d|-\nFortes|Nome no Muro|B|800|-0.01|-|-|o|-\nFortes|Chamada Urgente|R|900|0.02|U|-|b|-\nFortes|Letreiro Neon|F|700|0.08|U|-|b|-\nFortes|Soco Visual|S|900|0|-|i|d|-\nFortes|Capa de Revista|G|900|-0.01|C|-|s|-\nFortes|Anúncio Grande|H|900|0.07|U|-|-|-\nLeves|Brisa da Manhã|L|300|0.08|-|-|-|-\nLeves|Papel de Seda|L|300|0.08|-|i|-|-\nLeves|Névoa Leve|S|300|0.14|-|-|-|-\nLeves|Respiro Fundo|R|300|0.1|U|-|-|-\nLeves|Algodão Doce|Y|300|0.05|-|-|s|-\nLeves|Véu de Noiva|P|400|0.09|U|-|-|sc\nLeves|Amanhecer Calmo|G|400|0.11|-|i|-|-\nLeves|Sussurro Bom|I|300|0.11|-|i|-|-\nLeves|Pena ao Vento|L|400|0.16|U|-|-|-\nLeves|Luz da Janela|X|300|0.11|-|-|-|-\nLeves|Chá da Tarde|H|400|0.06|-|i|s|-\nLeves|Sonho Leve|W|300|0.09|C|-|-|-\nLeves|Maré Baixa|J|400|0.2|-|-|-|-\nLeves|Ar Puro|A|300|0.19|U|-|-|-\nEspaçadas|Letreiro de Cinema|C|700|0.3|U|-|s|-\nEspaçadas|Placa de Museu|G|600|0.28|U|-|-|sc\nEspaçadas|Convite Elegante|P|500|0.24|U|-|-|-\nEspaçadas|Nome da Fachada|S|700|0.22|U|-|d|-\nEspaçadas|Cartão de Visita|R|600|0.2|U|-|-|-\nEspaçadas|Selo de Qualidade|T|700|0.26|U|-|r|sc\nEspaçadas|Aviso Importante|A|800|0.18|U|-|-|-\nEspaçadas|Marca Registrada|Z|700|0.16|U|-|s|-\nEspaçadas|Título de Galeria|X|600|0.32|U|-|-|-\nEspaçadas|Entrada do Teatro|F|600|0.2|U|-|b|-\nEspaçadas|Etiqueta de Luxo|Y|700|0.14|U|-|-|-\nEspaçadas|Frase de Parede|V|600|0.12|U|-|s|-\nEspaçadas|Assinatura Chique|G|500|0.18|C|i|-|-\nEspaçadas|Código de Barras|M|700|0.34|U|-|-|-\nManuscritas simuladas|Bilhete na Geladeira|K|600|0.01|-|-|-|-\nManuscritas simuladas|Caderno de Recados|U|600|0.02|-|-|s|-\nManuscritas simuladas|Carta de Amor|U|500|0.04|-|i|-|-\nManuscritas simuladas|Recado da Mãe|K|700|0.03|C|-|s|-\nManuscritas simuladas|Diário Querido|U|700|0.01|C|-|-|-\nManuscritas simuladas|Anotação Rápida|K|500|-0.01|-|i|-|-\nManuscritas simuladas|Poema no Guardanapo|P|500|0.07|-|i|s|-\nManuscritas simuladas|Assinatura do Autor|U|600|0.06|C|i|-|-\nManuscritas simuladas|Lista de Compras|K|600|0.05|l|-|-|-\nManuscritas simuladas|Mensagem no Espelho|U|500|0.08|l|i|b|-\nManuscritas simuladas|Rascunho de Ideia|S|500|0.06|-|i|-|-\nManuscritas simuladas|Bilhete de Aula|H|600|0.01|-|i|s|-\nManuscritas simuladas|Carta Antiga|G|500|0.03|-|i|r|-\nManuscritas simuladas|Recado no Quadro|V|600|0.02|-|i|-|-\nMáquina e código|Máquina de Escrever|N|500|0.02|-|-|-|-\nMáquina e código|Terminal Verde|M|600|0.01|-|-|b|-\nMáquina e código|Código Limpo|O|500|0.08|-|-|-|-\nMáquina e código|Teletipo Antigo|N|700|0.04|U|-|s|-\nMáquina e código|Senha do Cofre|M|700|0.18|U|-|-|-\nMáquina e código|Etiqueta de Arquivo|N|600|0.08|U|-|-|-\nMáquina e código|Relatório Técnico|O|600|0.03|C|-|-|-\nMáquina e código|Ficha Catalográfica|M|500|0.05|-|-|s|-\nMáquina e código|Bilhete Impresso|N|400|0.14|-|-|-|-\nMáquina e código|Console de Jogo|O|700|0.02|U|-|b|-\nMáquina e código|Carimbo do Correio|N|700|0.12|U|-|d|-\nMáquina e código|Lista de Preços|M|600|0.12|-|-|-|-\nMáquina e código|Recibo da Loja|O|500|0.07|l|-|-|-\nMáquina e código|Tecla por Tecla|M|400|0.1|l|i|-|-\nDecorativas|Circo na Praça|F|700|0.04|C|-|d|-\nDecorativas|Festa Junina|B|800|0.03|C|-|s|-\nDecorativas|Era de Ouro|G|800|0.1|U|-|r|sc\nDecorativas|Noite de Gala|P|700|0.12|U|-|b|sc\nDecorativas|Conto de Fadas|U|700|0.03|C|-|b|-\nDecorativas|Reino Encantado|F|600|0.06|U|-|s|-\nDecorativas|Palco Principal|C|800|0.1|U|i|d|-\nDecorativas|Feira Livre|K|700|0.02|U|-|d|-\nDecorativas|Baile de Máscaras|T|700|0.14|U|-|o|sc\nDecorativas|Cartaz de Cinema Antigo|Z|800|0.08|C|-|r|-\nDecorativas|Jardim Secreto|P|600|0.05|C|i|s|-\nDecorativas|Tesouro Pirata|F|800|0|C|i|d|-\nDecorativas|Vitrine de Natal|Y|800|0.04|C|-|b|-\nDecorativas|Selo Real|G|700|0.2|U|-|o|sc";
const listaLetras = LETRAS_TXT.split('\n').map(l => {
  const [categoria, nome, fam, peso, esp, caixa, estilo, sombra, variante] = l.split('|');
  return {
    id: 'letra-' + slug(nome), nome, categoria,
    css: {
      fontFamily: FAM[fam],
      fontWeight: +peso,
      letterSpacing: (+esp ? esp + 'em' : 'normal'),
      textTransform: CAIXA[caixa],
      fontStyle: ESTILO[estilo],
      textShadow: SOMBRA[sombra],
      fontVariant: variante === 'sc' ? 'small-caps' : 'normal'
    }
  };
});
/* As 6 letras que já existiam: continuam funcionando pelo nome antigo. */
const LEGADO_LETRAS = {
  'Padrão': "'Bricolage Grotesque',system-ui,sans-serif",
  'Fofa': 'Nunito,sans-serif',
  'Manuscrita': 'Caveat,cursive',
  'Clássica': 'Lora,serif',
  'Máquina': 'ui-monospace,monospace',
  'Medieval': 'Cinzel,serif'
};
const porIdLetra = Object.fromEntries(listaLetras.map(x => [x.id, x]));

function docDe(opts) { return (opts && opts.document) || raiz.document; }
function apDe(opts) { return (opts && opts.ap) || raiz.ap || null; }
function garanteCss(doc) {
  if (!doc || !doc.createElement) return null;
  let st = doc.getElementById && doc.getElementById('pers-css');
  if (!st) {
    st = doc.createElement('style'); st.id = 'pers-css';
    st.textContent = CSS_BASE;
    (doc.body || doc.head || doc.documentElement).appendChild(st);
  }
  return st;
}
function aplicarLetra(id, opts) {
  const doc = docDe(opts), ap = apDe(opts);
  if (!doc || !doc.body) return null;
  garanteCss(doc);
  const b = doc.body, item = porIdLetra[id];
  if (item) {
    b.style.fontFamily = item.css.fontFamily;
    b.style.fontWeight = String(item.css.fontWeight);
    b.style.fontStyle = item.css.fontStyle;
    b.style.setProperty('--pers-esp', item.css.letterSpacing);
    b.style.setProperty('--pers-caixa', item.css.textTransform);
    b.style.setProperty('--pers-sombra', item.css.textShadow);
    b.style.setProperty('--pers-variante', item.css.fontVariant);
    b.dataset.persLetra = id;
    if (ap) ap.fonte = id;
    return item;
  }
  /* nome antigo, vazio ou desconhecido: volta ao comportamento atual do app */
  b.style.fontFamily = LEGADO_LETRAS[id] || '';
  b.style.fontWeight = ''; b.style.fontStyle = '';
  b.style.setProperty('--pers-esp', 'normal');
  b.style.setProperty('--pers-caixa', 'none');
  b.style.setProperty('--pers-sombra', 'none');
  b.style.setProperty('--pers-variante', 'normal');
  delete b.dataset.persLetra;
  if (ap && id !== undefined) ap.fonte = id || 'Padrão';
  return LEGADO_LETRAS[id] ? {id, nome: id, legado: true} : null;
}

/* ================= EFEITOS: desenhos da chuva =================
   Desenhos novos em SVG leve, gerados por código a partir de formas simples
   parametrizadas (polígono de n lados, estrela de n pontas, flor de n
   pétalas...) e de motivos desenhados à mão em poucos traços. Nenhum repete
   os desenhos que já existem no app (estrela, flor, folha, neve, coração,
   pomba, cruz, nota e os do temas.js). */
const R = n => Math.round(n * 10) / 10;
const pontos = (n, raio, rot, raio2) => Array.from({length: raio2 ? n * 2 : n}, (_, i) => {
  const a = (rot + i * 360 / (raio2 ? n * 2 : n)) * Math.PI / 180;
  const r = raio2 && i % 2 ? raio2 : raio;
  return R(50 + r * Math.cos(a)) + ',' + R(50 + r * Math.sin(a));
}).join(' ');
const pol = (n, c1, c2) => `<polygon points='${pontos(n, 44, -90)}' fill='${c1}' stroke='${c2}' stroke-width='4' stroke-linejoin='round'/>`;
const est = (n, dentro) => (c1, c2) => `<polygon points='${pontos(n, 46, -90, 46 * dentro)}' fill='${c1}' stroke='${c2}' stroke-width='3' stroke-linejoin='round'/>`;
const circ = (x, y, r, fill, extra) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${fill}'${extra || ''}/>`;
const traco = (d, cor, w, extra) => `<path d='${d}' fill='none' stroke='${cor}' stroke-width='${w}' stroke-linecap='round' stroke-linejoin='round'${extra || ''}/>`;
const coracao = (x, y, s, fill, extra) =>
  `<path transform='translate(${x} ${y}) scale(${s})' d='M0 34C-38 8-26-22-8-16q7 3 8 10 1-7 8-10C26-22 38 8 0 34z' fill='${fill}'${extra || ''}/>`;
const FORMAS = {
  pol3: (a, b) => pol(3, a, b), pol4: (a, b) => pol(4, a, b), pol5: (a, b) => pol(5, a, b),
  pol6: (a, b) => pol(6, a, b), pol7: (a, b) => pol(7, a, b), pol8: (a, b) => pol(8, a, b),
  pol9: (a, b) => pol(9, a, b), pol10: (a, b) => pol(10, a, b),
  est4: est(4, .38), est6: est(6, .55), est7: est(7, .58), est8: est(8, .6),
  est10: est(10, .66), est12: est(12, .7),
  brilhoF: (a, b) => `<path d='M50 2q4 40 48 48-44 8-48 48-4-40-48-48 44-8 48-48z' fill='${a}' stroke='${b}' stroke-width='2'/>`,
  brilhoG: (a, b) => `<path d='M50 4q10 34 46 46-36 12-46 46-10-34-46-46 36-12 46-46z' fill='${a}' stroke='${b}' stroke-width='3'/>`,
  anel: (a, b) => circ(50, 50, 36, 'none', ` stroke='${a}' stroke-width='13'`) + circ(50, 50, 36, 'none', ` stroke='${b}' stroke-width='3' stroke-dasharray='8 14'`),
  anel2: (a, b) => circ(38, 50, 28, 'none', ` stroke='${a}' stroke-width='11'`) + circ(64, 50, 28, 'none', ` stroke='${b}' stroke-width='11' opacity='.75'`),
  arco: (a, b) => traco('M8 82a42 42 0 0184 0', a, 11) + traco('M20 82a30 30 0 0160 0', '#f59e0b', 11) + traco('M32 82a18 18 0 0136 0', b, 11),
  eclipse: (a, b) => circ(42, 50, 36, a) + circ(66, 42, 32, b, " opacity='.88'"),
  cruzMalta: (a, b) => `<path d='M50 50L34 8h32zM50 50l42-16v32zM50 50l16 42H34zM50 50L8 66V34z' fill='${a}' stroke='${b}' stroke-width='3' stroke-linejoin='round'/>`,
  cruzVazada: (a) => `<path fill-rule='evenodd' fill='${a}' d='M40 6h20v34h34v20H60v34H40V60H6V40h34zM46 16h8v30h30v8H54v30h-8V54H16v-8h30z'/>`,
  losVazado: (a, b) => `<polygon points='${pontos(4, 44, -90)}' fill='none' stroke='${a}' stroke-width='9' stroke-linejoin='round'/><polygon points='${pontos(4, 20, -90)}' fill='${b}'/>`,
  triVazado: (a, b) => `<polygon points='${pontos(3, 44, -90)}' fill='none' stroke='${a}' stroke-width='9' stroke-linejoin='round'/><polygon points='${pontos(3, 18, -90)}' fill='${b}'/>`,
  cometa: (a, b) => `<polygon points='58,30 6,6 26,52 44,58' fill='${b}' opacity='.65'/><polygon points='62,44 14,38 40,66' fill='${b}' opacity='.4'/>` + circ(66, 58, 24, a) + circ(58, 50, 7, '#fff', " opacity='.8'"),
  espiral: (a, b) => traco('M50 50a6 6 0 016 6 12 12 0 01-12 12 20 20 0 01-20-20 30 30 0 0130-30 42 42 0 0142 42', a, 8) + circ(50, 50, 5, b),
  onda: (a, b) => traco('M4 38q12-18 24 0t24 0 24 0 20 0', a, 9) + traco('M4 66q12-18 24 0t24 0 24 0 20 0', b, 9),
  gaivota: (a, b) => traco('M6 52q22-26 44 0 22-26 44 0', a, 8) + traco('M22 78q14-16 28 0 14-16 28 0', b, 6),
  montanha: (a, b) => `<polygon points='4,88 38,30 56,58 70,38 96,88' fill='${a}'/><polygon points='38,30 47,45 38,50 30,44' fill='${b}'/><polygon points='70,38 77,49 70,53 64,48' fill='${b}'/>`,
  guardaChuva: (a, b) => `<path d='M8 54a42 42 0 0184 0q-10-9-21 0-10-9-21 0-11-9-21 0-11-9-21 0z' fill='${a}'/>` + traco('M50 12v58q0 14-14 12', b, 7) + traco('M50 14L22 50M50 14l28 36', b, 3, " opacity='.5'"),
  pipa: (a, b) => `<polygon points='50,4 82,40 50,76 18,40' fill='${a}'/><polygon points='50,4 82,40 50,40' fill='${b}'/><polygon points='50,76 18,40 50,40' fill='${b}' opacity='.65'/>` + traco('M50 76q-8 12 4 20', b, 4),
  flor6: (a, b) => Array.from({length: 6}, (_, i) => `<ellipse cx='50' cy='26' rx='13' ry='22' fill='${a}' transform='rotate(${i * 60} 50 50)'/>`).join('') + circ(50, 50, 11, b),
  flor8: (a, b) => Array.from({length: 8}, (_, i) => `<path d='M50 6q9 20 0 34-9-14 0-34z' fill='${a}' transform='rotate(${i * 45} 50 50)'/>`).join('') + circ(50, 50, 10, b),
  floco: (a, b) => Array.from({length: 6}, (_, i) => {
    const g = `transform='rotate(${i * 60} 50 50)'`;
    return `<g ${g}>${traco('M50 50V8M50 24L38 12M50 24l12-12M50 38L40 28M50 38l10-10', a, 6)}</g>`;
  }).join('') + circ(50, 50, 6, b),
  corVazado: (a, b) => coracao(50, 42, 1.15, 'none', ` stroke='${a}' stroke-width='7'`) + coracao(50, 44, .55, b),
  corDuplo: (a, b) => coracao(36, 40, 1, a) + coracao(66, 52, .8, b),
  abelha: (a, b) => `<ellipse cx='38' cy='30' rx='16' ry='10' fill='#e0f2fe' opacity='.9' transform='rotate(-24 38 30)'/><ellipse cx='66' cy='30' rx='16' ry='10' fill='#e0f2fe' opacity='.9' transform='rotate(24 66 30)'/><ellipse cx='50' cy='60' rx='30' ry='24' fill='${a}'/>` + traco('M38 40q-4 20 0 40M56 38q-4 22 0 44', b, 9) + circ(72, 54, 4, b),
  joaninha: (a, b) => circ(50, 56, 36, a) + `<path d='M18 44a36 36 0 0164 0z' fill='${b}'/>` + traco('M50 44v46', b, 5) + circ(34, 64, 6, b) + circ(66, 64, 6, b) + circ(50, 80, 5, b) + circ(38, 32, 4, '#fff') + circ(62, 32, 4, '#fff'),
  caracol: (a, b) => `<path d='M14 84q36-6 62-4 14 0 14-12 0-10-12-10' fill='${b}'/>` + circ(42, 52, 30, a) + traco('M42 52a8 8 0 018 8 15 15 0 01-15 15 24 24 0 01-24-24', '#fff7ed', 6) + traco('M82 58l8-18M74 56l2-18', b, 5) + circ(92, 38, 5, b) + circ(77, 36, 5, b),
  arvore: (a, b) => `<rect x='44' y='62' width='12' height='30' rx='4' fill='${b}'/>` + circ(50, 38, 30, a) + circ(28, 52, 19, a) + circ(72, 52, 19, a) + circ(38, 34, 5, '#f43f5e') + circ(62, 44, 5, '#f43f5e') + circ(50, 56, 5, '#f59e0b'),
  cereja: (a, b) => traco('M62 10q-4 26-24 44M62 10q14 20 12 42', b, 6) + `<path d='M62 10q22-10 30 4-18 10-30-4z' fill='${b}'/>` + circ(34, 68, 22, a) + circ(74, 70, 20, a) + circ(27, 60, 6, '#fff', " opacity='.75'") + circ(67, 62, 5, '#fff', " opacity='.75'"),
  morango: (a, b) => `<path d='M50 94C24 72 14 52 22 38q6-10 28-10t28 10c8 14-2 34-28 56z' fill='${a}'/><path d='M50 30q-4-16-18-18 10 12 14 16-14-6-24 2 16 6 28 4 12 2 28-4-10-8-24-2 4-4 14-16-14 2-18 18z' fill='${b}'/>` + circ(38, 52, 3, '#ffe4e6') + circ(56, 48, 3, '#ffe4e6') + circ(47, 66, 3, '#ffe4e6') + circ(63, 64, 3, '#ffe4e6'),
  cenoura: (a, b) => `<path d='M34 34q30-6 34 6-4 30-34 54-2-32 0-60z' fill='${a}'/>` + traco('M44 30q-8-18-20-22M50 28q0-20 8-26M56 30q10-16 22-18', b, 7) + traco('M40 52h16M44 68h12', '#9a3412', 5),
  pirulito: (a, b) => traco('M50 62v34', '#94a3b8', 7) + circ(50, 38, 32, a) + traco('M50 38a8 8 0 018 8 16 16 0 01-16 16 26 26 0 01-26-26', b, 8) + circ(50, 38, 6, b),
  fala: (a, b) => `<rect x='10' y='16' width='80' height='54' rx='16' fill='${a}'/><polygon points='30,68 30,92 56,68' fill='${a}'/>` + circ(32, 43, 6, b) + circ(50, 43, 6, b) + circ(68, 43, 6, b),
  envelope: (a, b) => `<rect x='8' y='24' width='84' height='54' rx='8' fill='${a}'/>` + traco('M10 28l40 30 40-30', b, 6) + circ(50, 58, 9, '#e11d48'),
  relogio: (a, b) => circ(50, 50, 40, '#fff', ` stroke='${a}' stroke-width='9'`) + traco('M50 50V28M50 50l16 10', a, 8) + circ(50, 50, 6, b) + circ(50, 20, 4, b) + circ(80, 50, 4, b) + circ(50, 80, 4, b) + circ(20, 50, 4, b),
  engrenagem: (a, b) => `<path fill-rule='evenodd' fill='${a}' d='M${pontos(8, 46, -90, 36).split(' ').join('L')}zM50 34a16 16 0 110 32 16 16 0 010-32z'/>` + circ(50, 50, 7, b)
};
/* nome|forma|movimento|cor1|cor2|quantidade|tamanho */
const CHUVA_TXT = "Triângulo Dançante|pol3|gira|#f59e0b|#b45309|10|16\nLosango Girando|pol4|gira|#06b6d4|#0369a1|10|15\nPentágono Sereno|pol5|flutua|#8b5cf6|#6d28d9|9|17\nHexágono de Mel|pol6|pisca|#eab308|#a16207|10|16\nHeptágono Violeta|pol7|balanca|#a855f7|#7e22ce|9|17\nOctógono do Sinal|pol8|pisca|#ef4444|#991b1b|8|18\nEneágono do Mar|pol9|deriva|#0ea5e9|#075985|9|16\nDecágono Dourado|pol10|flutua|#f59e0b|#92400e|8|18\nEstrela de Quatro Pontas|est4|pisca|#facc15|#ca8a04|12|15\nEstrela de Seis Pontas|est6|cai|#38bdf8|#0369a1|11|16\nEstrela de Sete Pontas|est7|gira|#f472b6|#be185d|10|16\nEstrela de Oito Pontas|est8|pisca|#a78bfa|#6d28d9|10|17\nEstrela de Dez Pontas|est10|cai|#fb923c|#c2410c|9|18\nEstrela de Doze Pontas|est12|gira|#34d399|#047857|8|19\nBrilho Fino|brilhoF|pisca|#fde68a|#d97706|14|14\nBrilho Gordo|brilhoG|pulsa|#f9a8d4|#db2777|10|17\nAnel Flutuante|anel|flutua|#22d3ee|#0e7490|10|16\nAnéis Gêmeos|anel2|balanca|#818cf8|#4338ca|9|18\nArco de Cores|arco|deriva|#ef4444|#3b82f6|8|22\nEclipse Lento|eclipse|deriva|#fbbf24|#1e293b|7|20\nCruz de Malta|cruzMalta|flutua|#dc2626|#7f1d1d|8|18\nCruz Vazada|cruzVazada|pisca|#d4a017|#7a5a0a|9|17\nLosango Vazado|losVazado|balanca|#14b8a6|#115e59|10|16\nTriângulo Vazado|triVazado|gira|#f97316|#9a3412|10|16\nCometa da Noite|cometa|deriva|#fde68a|#38bdf8|8|22\nEspiral Calma|espiral|gira|#c084fc|#7e22ce|9|17\nOnda do Mar|onda|deriva|#0284c7|#22d3ee|9|22\nGaivotas ao Vento|gaivota|deriva|#475569|#94a3b8|9|20\nMontanhas Longe|montanha|flutua|#475569|#e2e8f0|7|24\nGuarda-Chuva Vermelho|guardaChuva|cai|#dc2626|#7f1d1d|8|20\nPipa no Céu|pipa|balanca|#ec4899|#f59e0b|9|19\nFlor de Seis Pétalas|flor6|cai|#f472b6|#facc15|10|17\nFlor Pontuda|flor8|gira|#a855f7|#fde68a|9|18\nFloco Ramificado|floco|cai|#7dd3fc|#0369a1|11|17\nCoração Vazado|corVazado|sobe|#e11d48|#881337|10|16\nCorações Gêmeos|corDuplo|sobe|#f43f5e|#fb923c|8|20\nAbelhas Trabalhando|abelha|balanca|#facc15|#1c1917|8|18\nJoaninhas da Sorte|joaninha|flutua|#dc2626|#1c1917|9|17\nCaracol Sem Pressa|caracol|deriva|#d97706|#65a30d|7|20\nÁrvore Redonda|arvore|flutua|#16a34a|#92400e|8|20\nCerejas Doces|cereja|sobe|#dc2626|#166534|9|18\nMorangos do Campo|morango|cai|#e11d48|#16a34a|9|17\nCenouras da Horta|cenoura|cai|#f97316|#16a34a|9|18\nPirulitos Coloridos|pirulito|gira|#ec4899|#38bdf8|8|18\nBalões de Fala|fala|sobe|#38bdf8|#0369a1|8|20\nCartinhas Viajando|envelope|deriva|#f59e0b|#b45309|8|20\nRelógios Marcando|relogio|pisca|#334155|#facc15|8|18\nEngrenagens Girando|engrenagem|gira|#64748b|#1e293b|8|19";
const listaChuva = CHUVA_TXT.split('\n').map(l => {
  const [nome, forma, movimento, c1, c2, qtd, tam] = l.split('|');
  return {id: slug(nome), nome, categoria: 'Chuva animada', tipo: 'chuva',
    forma, movimento, cores: [c1, c2], quantidade: +qtd, tamanho: +tam};
});

/* ================= EFEITOS: título ================= */
const degradeCss = (ang, c1, c2, sombra) => ({
  'background-image': `linear-gradient(${ang}deg,${c1},${c2})`,
  '-webkit-background-clip': 'text', 'background-clip': 'text',
  '-webkit-text-fill-color': 'transparent', color: 'transparent',
  filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.35))',
  ...(sombra ? {filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.3))'} : {})
});
const TITULO_MODELOS = {
  degrade: p => degradeCss(p[0], p[1], p[2]),
  degradeSombra: p => degradeCss(p[0], p[1], p[2], true),
  metal: p => ({'background-image': `linear-gradient(180deg,${p[0]},${p[1]} 45%,${p[2]} 60%,${p[0]})`,
    '-webkit-background-clip': 'text', 'background-clip': 'text',
    '-webkit-text-fill-color': 'transparent', color: 'transparent',
    filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.4))'}),
  arcoiris: () => ({'background-image': 'linear-gradient(90deg,#ef4444,#f59e0b,#22c55e,#06b6d4,#8b5cf6,#ec4899,#ef4444)',
    'background-size': '200% 100%', '-webkit-background-clip': 'text', 'background-clip': 'text',
    '-webkit-text-fill-color': 'transparent', color: 'transparent',
    animation: 'pers-arcoiris 7s linear infinite'}),
  neon: p => ({color: p[0], 'text-shadow': `0 0 6px ${p[0]},0 0 16px ${p[0]},0 0 34px ${p[0]}`}),
  vazado: p => ({color: 'transparent', '-webkit-text-stroke': `${p[1]}px ${p[0]}`}),
  tresd: p => ({'text-shadow': `1px 1px 0 ${p[0]},2px 2px 0 ${p[0]},3px 3px 0 ${p[0]},4px 4px 0 ${p[0]},5px 6px 8px rgba(0,0,0,.35)`}),
  relevo: p => p[0] === 'claro'
    ? {'text-shadow': '0 1px 0 rgba(255,255,255,.8),0 2px 3px rgba(0,0,0,.25)'}
    : {'text-shadow': '0 -1px 1px rgba(0,0,0,.5),0 1px 0 rgba(255,255,255,.35)'},
  marca: p => ({'background-image': `linear-gradient(transparent 58%,${p[0]} 58%,${p[0]} 92%,transparent 92%)`,
    color: '#1c1917', 'padding': '0 .12em', 'border-radius': '.15em'}),
  sublinhado: p => ({'text-decoration': `underline ${p[0]} ${p[1]} 3px`, 'text-underline-offset': '6px'}),
  espacado: () => ({'letter-spacing': '.28em', 'text-transform': 'uppercase', 'font-weight': '600'}),
  caixaAlta: () => ({'text-transform': 'uppercase', 'font-weight': '900', 'letter-spacing': '.04em'}),
  serifada: () => ({'font-family': "Georgia,'Noto Serif',serif", color: '#d97706',
    'text-shadow': '0 1px 0 rgba(255,255,255,.5),0 2px 6px rgba(180,83,9,.35)'}),
  manuscrita: () => ({'font-family': "'Segoe Script','Brush Script MT',cursive", 'font-style': 'italic',
    'text-shadow': '0 0 12px var(--g1,#2f80ed)'}),
  pulso: p => ({color: p[0], animation: 'pers-pulso 2.6s ease-in-out infinite'}),
  balanco: () => ({display: 'inline-block', animation: 'pers-balanco 3.4s ease-in-out infinite'}),
  brilhoEstrela: () => ({'text-shadow': '0 0 4px #fff,0 0 14px var(--g1,#2f80ed),0 0 30px var(--g2,#8e54e9)'}),
  contornoSombra: p => ({color: 'transparent', '-webkit-text-stroke': `1.5px ${p[0]}`,
    'text-shadow': `3px 3px 0 color-mix(in srgb,${p[0]} 35%,transparent)`})
};
const TITULO_TXT = "Degradê do Amanhecer|degrade|90,#f59e0b,#ef4444\nDegradê do Oceano|degradeSombra|45,#0284c7,#22d3ee\nDegradê da Floresta|degrade|120,#15803d,#a3e635\nDegradê da Uva|degrade|135,#7c3aed,#ec4899\nOuro no Título|metal|#b45309,#fde68a,#d97706\nPrata no Título|metal|#64748b,#f8fafc,#94a3b8\nDegradê de Fogo|degrade|0,#dc2626,#f59e0b\nDegradê de Gelo|degrade|180,#0369a1,#38bdf8\nArco-Íris Animado|arcoiris|-\nNeon Rosa|neon|#ec4899\nNeon Azul|neon|#2563eb\nNeon Verde|neon|#16a34a\nNeon Roxo|neon|#9333ea\nContorno Azul|vazado|#2563eb,1.5\nContorno Rosa|vazado|#db2777,1.5\nContorno Grosso|vazado|#334155,2.5\nSombra 3D Vermelha|tresd|#dc2626\nSombra 3D Azul|tresd|#2563eb\nSombra 3D Verde|tresd|#16a34a\nRelevo Claro|relevo|claro\nRelevo Escuro|relevo|escuro\nMarca-Texto Amarelo|marca|#fde047\nMarca-Texto Verde|marca|#86efac\nMarca-Texto Rosa|marca|#f9a8d4\nSublinhado Ondulado|sublinhado|wavy,#db2777\nSublinhado Pontilhado|sublinhado|dotted,#2563eb\nSublinhado Duplo|sublinhado|double,#16a34a\nEspaçado Elegante|espacado|-\nCaixa Alta Forte|caixaAlta|-\nSerifada Dourada|serifada|-\nManuscrita Brilhante|manuscrita|-\nPulso Suave|pulso|#db2777\nBalanço Leve|balanco|-\nBrilho de Estrela|brilhoEstrela|-\nContorno com Sombra|contornoSombra|#7c3aed\nDegradê da Noite|degrade|90,#312e81,#7c3aed";
const listaTitulo = TITULO_TXT.split('\n').map(l => {
  const [nome, modelo, params] = l.split('|');
  return {id: 'titulo-' + slug(nome), nome, categoria: 'Título', tipo: 'titulo',
    css: TITULO_MODELOS[modelo](params === '-' ? [] : params.split(','))};
});

/* ================= EFEITOS: capa dos cadernos =================
   Padrão desenhado por cima da capa atual (no :before que o app já usa),
   sem trocar a cor escolhida da capa. */
const padrao = (fundo, tamanho, extra, posicao) => ({fundo, tamanho: tamanho || 'auto', extra: extra || {}, posicao: posicao || 'center'});
const CAPA_MODELOS = {
  listras: p => padrao(`repeating-linear-gradient(${p[0]}deg,${p[1]}33 0 ${p[2]}px,transparent ${p[2]}px ${p[2] * 2}px)`),
  cruzadas: p => padrao(`repeating-linear-gradient(45deg,${p[0]}2e 0 6px,transparent 6px 14px),repeating-linear-gradient(-45deg,${p[0]}2e 0 6px,transparent 6px 14px)`),
  bolas: p => padrao(`radial-gradient(${p[1]}59 26%,transparent 30%)`, `${p[0]}px ${p[0]}px`),
  grade: p => padrao(`linear-gradient(${p[0]}33 2px,transparent 2px),linear-gradient(90deg,${p[0]}33 2px,transparent 2px)`, '18px 18px'),
  xadrezDiag: p => padrao(`repeating-conic-gradient(${p[0]}26 0 25%,transparent 0 50%)`, '26px 26px'),
  losangos: p => padrao(`linear-gradient(135deg,transparent 46%,${p[0]}40 46% 54%,transparent 54%),linear-gradient(-135deg,transparent 46%,${p[0]}40 46% 54%,transparent 54%)`, '26px 26px'),
  triangulos: p => padrao(`conic-gradient(from 30deg at 50% 65%,${p[0]}38 60deg,transparent 60deg)`, '28px 24px'),
  escamas: p => padrao(`radial-gradient(circle at 50% 0,transparent 62%,${p[0]}45 63% 72%,transparent 73%)`, '30px 18px'),
  colmeia: p => padrao(`repeating-linear-gradient(60deg,${p[0]}40 0 3px,transparent 3px 22px),repeating-linear-gradient(-60deg,${p[0]}40 0 3px,transparent 3px 22px),repeating-linear-gradient(0deg,${p[0]}40 0 3px,transparent 3px 38px)`),
  tijolos: p => padrao(`linear-gradient(${p[0]}40 3px,transparent 3px),linear-gradient(90deg,${p[0]}40 3px,transparent 3px)`, '36px 18px'),
  confete: () => padrao('radial-gradient(#ec4899 22%,transparent 26%),radial-gradient(#3b82f6 22%,transparent 26%),radial-gradient(#f59e0b 22%,transparent 26%),radial-gradient(#22c55e 22%,transparent 26%)', '34px 34px', {}, '0 0,14px 18px,24px 6px,6px 26px'),
  ondas: p => padrao(`repeating-radial-gradient(circle at 0 50%,transparent 0 14px,${p[0]}3d 14px 17px,transparent 17px 30px)`, '30px 22px'),
  zigzag: p => padrao(`linear-gradient(135deg,transparent 42%,${p[0]}45 42% 58%,transparent 58%),linear-gradient(-135deg,transparent 42%,${p[0]}45 42% 58%,transparent 58%)`, '24px 14px'),
  raios: p => padrao(`repeating-conic-gradient(from -90deg at 50% 115%,${p[0]}38 0 9deg,transparent 9deg 20deg)`),
  pautado: p => padrao(`repeating-linear-gradient(0deg,transparent 0 17px,${p[0]}66 17px 19px)`),
  quadriculado: p => padrao(`linear-gradient(${p[0]}4d 1px,transparent 1px),linear-gradient(90deg,${p[0]}4d 1px,transparent 1px)`, '14px 14px'),
  galaxia: () => padrao('radial-gradient(#fff 12%,transparent 16%),radial-gradient(#fde68a 12%,transparent 16%),radial-gradient(#93c5fd 10%,transparent 15%),linear-gradient(160deg,#1e1b4b,#581c87)', '42px 42px,42px 42px,42px 42px,cover', {}, '0 0,18px 24px,30px 8px,center'),
  marmore: () => padrao('linear-gradient(115deg,transparent 42%,rgba(100,116,139,.35) 47%,transparent 52%),linear-gradient(65deg,transparent 62%,rgba(100,116,139,.28) 67%,transparent 72%),linear-gradient(160deg,#f8fafc,#e2e8f0)'),
  madeira: () => padrao('repeating-radial-gradient(ellipse at 18% 30%,#b45309 0 5px,#d97706 5px 11px,#92400e 11px 14px)'),
  couro: () => padrao('radial-gradient(rgba(255,255,255,.14) 18%,transparent 22%),linear-gradient(150deg,#92400e,#78350f)', '9px 9px,cover', {}, '0 0,center'),
  degradeCapa: p => padrao(`linear-gradient(${p[0]}deg,${p[1]},${p[2]})`),
  bordaNeon: p => padrao('none', 'auto', {'box-shadow': `inset 0 0 0 3px ${p[0]},0 0 14px ${p[0]}`}),
  bordaDourada: () => padrao('none', 'auto', {'box-shadow': 'inset 0 0 0 3px #d4a017,inset 0 0 0 6px rgba(212,160,23,.35)'}),
  moldura: p => padrao('none', 'auto', {outline: `3px solid ${p[0]}99`, 'outline-offset': '-11px'}),
  sombraCapa: p => padrao('none', 'auto', {'box-shadow': `6px 8px 0 ${p[0]}66,0 10px 22px rgba(0,0,0,.28)`}),
  vidro: () => padrao('linear-gradient(135deg,rgba(255,255,255,.5),rgba(255,255,255,.08) 45%,rgba(255,255,255,.32))'),
  brilhoDiag: () => padrao('linear-gradient(115deg,transparent 32%,rgba(255,255,255,.55) 46%,transparent 60%)'),
  poaInvertido: p => padrao(`radial-gradient(${p[0]}59 24%,transparent 28%)`, '22px 22px'),
  vichy: p => padrao(`repeating-linear-gradient(0deg,${p[0]}40 0 12px,transparent 12px 24px),repeating-linear-gradient(90deg,${p[0]}40 0 12px,transparent 12px 24px)`),
  estrelinhas: p => padrao(`radial-gradient(${p[0]} 16%,transparent 20%),radial-gradient(${p[0]}cc 12%,transparent 16%)`, '30px 30px', {}, '0 0,15px 16px'),
  temaMomento: () => padrao('linear-gradient(150deg,var(--g1,#2f80ed),var(--g2,#8e54e9))')
};
const CAPA_TXT = "Listras Finas|listras|45,#ffffff,6\nListras Grossas|listras|45,#ffffff,16\nListras Cruzadas|cruzadas|#ffffff\nBolinhas Pequenas|bolas|14,#ffffff\nBolinhas Grandes|bolas|30,#ffffff\nGrade de Caderno|grade|#ffffff\nXadrez Diagonal|xadrezDiag|#ffffff\nLosangos na Capa|losangos|#ffffff\nTriângulos na Capa|triangulos|#ffffff\nEscamas de Peixe|escamas|#ffffff\nColmeia de Mel|colmeia|#fde68a\nTijolinhos|tijolos|#ffffff\nConfete na Capa|confete|-\nOndas na Capa|ondas|#ffffff\nZigue-Zague|zigzag|#ffffff\nRaios de Sol|raios|#fde68a\nPapel Pautado|pautado|#93c5fd\nPapel Quadriculado|quadriculado|#93c5fd\nGaláxia na Capa|galaxia|-\nMármore Claro|marmore|-\nMadeira Clara|madeira|-\nCouro Marrom|couro|-\nDegradê Pôr do Sol|degradeCapa|160,#f43f5e,#f59e0b\nDegradê Oceano|degradeCapa|160,#0369a1,#22d3ee\nDegradê Floresta|degradeCapa|160,#14532d,#65a30d\nAlgodão Doce|degradeCapa|135,#f9a8d4,#93c5fd\nBorda Neon|bordaNeon|#22d3ee\nBorda Dourada Dupla|bordaDourada|-\nMoldura Interna|moldura|#ffffff\nSombra Colorida|sombraCapa|#db2777\nVidro Fosco|vidro|-\nBrilho Diagonal|brilhoDiag|-\nPoá Invertido|poaInvertido|#1e293b\nXadrez Vichy|vichy|#dc2626\nEstrelinhas na Capa|estrelinhas|#fde68a\nTema do Momento|temaMomento|-";
const listaCapa = CAPA_TXT.split('\n').map(l => {
  const [nome, modelo, params] = l.split('|');
  const m = CAPA_MODELOS[modelo](params === '-' ? [] : params.split(','));
  return {id: 'capa-' + slug(nome), nome, categoria: 'Capa dos cadernos', tipo: 'capa',
    css: {'background-image': m.fundo, 'background-size': m.tamanho, 'background-position': m.posicao}, extra: m.extra};
});

const listaEfeitos = [...listaChuva, ...listaTitulo, ...listaCapa];
const porIdEfeito = Object.fromEntries(listaEfeitos.map(x => [x.id, x]));
const svgDe = item => item && item.tipo === 'chuva'
  ? `<svg class="fig pers-fig" viewBox="0 0 100 100" aria-hidden="true">${FORMAS[item.forma](item.cores[0], item.cores[1])}</svg>` : '';

const CSS_BASE = `
#h1 h1,h2,h3{letter-spacing:var(--pers-esp,normal);text-transform:var(--pers-caixa,none);text-shadow:var(--pers-sombra,none);font-variant:var(--pers-variante,normal)}
#chuva .pers-span{position:absolute;pointer-events:none;will-change:transform,opacity}
#chuva .pers-fig{width:1.4em;height:1.4em;display:block}
#chuva.pers-pausado .pers-span{animation-play-state:paused!important}
@keyframes pers-cai{to{transform:translate(40px,112vh) rotate(300deg)}}
@keyframes pers-sobe{to{transform:translate(-30px,-116vh) rotate(-120deg)}}
@keyframes pers-pisca{from{opacity:.08;transform:scale(.55)}to{opacity:.95;transform:scale(1.08)}}
@keyframes pers-flutua{to{transform:translate(26px,-34px) rotate(14deg)}}
@keyframes pers-deriva{to{transform:translate(118vw,36px) rotate(160deg)}}
@keyframes pers-gira{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes pers-balanca{from{transform:translateX(-16px) rotate(-13deg)}to{transform:translateX(16px) rotate(13deg)}}
@keyframes pers-pulsa{from{transform:scale(.72);opacity:.55}to{transform:scale(1.16);opacity:1}}
@keyframes pers-arcoiris{to{background-position:200% 0}}
@keyframes pers-pulso{0%,100%{text-shadow:0 0 4px currentColor}50%{text-shadow:0 0 18px currentColor,0 0 34px currentColor}}
@keyframes pers-balanco{0%,100%{transform:rotate(-1.1deg)}50%{transform:rotate(1.1deg)}}
@media(prefers-reduced-motion:reduce){#chuva .pers-span{display:none}}`;

const cssTexto = obj => Object.entries(obj).map(([k, v]) => `${k}:${v}`).join(';');
let regraTitulo = '', regraCapa = '';
function pintaDinamico(doc) {
  garanteCss(doc);
  let st = doc.getElementById && doc.getElementById('pers-efeito-dinamico');
  if (!st) {
    st = doc.createElement('style'); st.id = 'pers-efeito-dinamico';
    (doc.body || doc.head || doc.documentElement).appendChild(st);
  }
  st.textContent = regraTitulo + regraCapa;
}
function reduzMovimento(opts) {
  const w = (opts && opts.window) || raiz;
  try { return !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  catch (e) { return false; }
}
let escutaVisibilidade = false;
function vigiaVisibilidade(doc) {
  if (escutaVisibilidade || !doc.addEventListener) return;
  escutaVisibilidade = true;
  doc.addEventListener('visibilitychange', () => {
    const ch = doc.getElementById && doc.getElementById('chuva');
    if (ch && ch.classList) ch.classList.toggle('pers-pausado', !!doc.hidden);
  });
}
const ALTERNADO = {pisca: 1, flutua: 1, balanca: 1, pulsa: 1};
function renderChuva(doc, item, opts) {
  garanteCss(doc); vigiaVisibilidade(doc);
  let ch = doc.getElementById && doc.getElementById('chuva');
  if (!ch) {
    ch = doc.createElement('div'); ch.id = 'chuva';
    ch.setAttribute && ch.setAttribute('aria-hidden', 'true');
    doc.body.appendChild(ch);
  }
  ch.dataset.e = 'pers:' + item.id;
  ch.dataset.mov = item.movimento;
  ch.dataset.pers = '1';
  if (reduzMovimento(opts)) { ch.replaceChildren(); return 0; }
  const spans = Array.from({length: item.quantidade}, (_, i) => {
    const e = doc.createElement('span');
    e.className = 'pers-span';
    e.innerHTML = svgDe(item);
    const dur = item.movimento === 'pisca' || item.movimento === 'pulsa' ? 2.8
      : item.movimento === 'balanca' ? 3.6 : 11 + (i % 5) * 2;
    const pos = item.movimento === 'deriva'
      ? `left:-44px;top:${(i * 83) % 88}%`
      : item.movimento === 'sobe'
        ? `left:${(i * 83) % 100}%;top:104%`
        : ALTERNADO[item.movimento] || item.movimento === 'gira'
          ? `left:${(i * 83) % 94}%;top:${(i * 37) % 88}%`
          : `left:${(i * 83) % 100}%;top:-34px`;
    e.style.cssText = `${pos};font-size:${item.tamanho + (i % 3) * 5}px;` +
      `animation:pers-${item.movimento} ${dur}s ${ALTERNADO[item.movimento] ? 'ease-in-out' : 'linear'} ` +
      `${-(i * 1.7).toFixed(1)}s infinite${ALTERNADO[item.movimento] ? ' alternate' : ''}`;
    return e;
  });
  ch.replaceChildren(...spans);
  return spans.length;
}
function limpaChuvaPers(doc) {
  const ch = doc.getElementById && doc.getElementById('chuva');
  if (ch && ch.dataset.pers && String(ch.dataset.e||'').startsWith('pers:')) { ch.replaceChildren(); delete ch.dataset.pers; ch.dataset.e = ''; } else if (ch) delete ch.dataset.pers;
}
function aplicarEfeito(id, opts) {
  const doc = docDe(opts), ap = apDe(opts);
  if (!doc || !doc.body) return null;
  const limpo = typeof id === 'string' && id.startsWith('pers:') ? id.slice(5) : id;
  const item = porIdEfeito[limpo];
  if (item && item.tipo === 'chuva') {
    if (ap) ap.efeito = 'pers:' + item.id;
    const n = renderChuva(doc, item, opts);
    return {...item, elementos: n};
  }
  if (item && item.tipo === 'titulo') {
    if (ap) ap.efeitoTitulo = item.id;
    doc.body.dataset.persTitulo = item.id;
    regraTitulo = `body[data-pers-titulo="${item.id}"] #h1 h1{${cssTexto(item.css)}}` +
      '@media(prefers-reduced-motion:reduce){body[data-pers-titulo] #h1 h1{animation:none}}';
    pintaDinamico(doc);
    return item;
  }
  if (item && item.tipo === 'capa') {
    if (ap) ap.efeitoCapa = item.id;
    doc.body.dataset.persCapa = item.id;
    regraCapa = `body[data-pers-capa="${item.id}"] #grid .livro:before{content:"";` +
      `background-image:${item.css['background-image']}!important;` +
      `background-size:${item.css['background-size']};background-position:${item.css['background-position'] || 'center'}}` +
      (Object.keys(item.extra).length
        ? `body[data-pers-capa="${item.id}"] #grid .livro{${cssTexto(item.extra)}}` : '');
    pintaDinamico(doc);
    return item;
  }
  if (!id) { /* Nenhum: limpa só a chuva, como o app faz hoje */
    if (ap) ap.efeito = '';
    limpaChuvaPers(doc);
    return null;
  }
  /* id antigo (estrela, flor, estrela:pisca...): quem desenha é o app atual */
  if (ap) ap.efeito = id;
  limpaChuvaPers(doc);
  const enfeitar = (opts && opts.enfeitar) || raiz.enfeitar;
  if (typeof enfeitar === 'function' && !(opts && opts.semEnfeitar)) enfeitar();
  return {id, legado: true, desenhadoPeloApp: typeof enfeitar === 'function'};
}
function limparTitulo(opts) {
  const doc = docDe(opts), ap = apDe(opts);
  if (ap) delete ap.efeitoTitulo;
  if (doc && doc.body) { delete doc.body.dataset.persTitulo; regraTitulo = ''; pintaDinamico(doc); }
}
function limparCapa(opts) {
  const doc = docDe(opts), ap = apDe(opts);
  if (ap) delete ap.efeitoCapa;
  if (doc && doc.body) { delete doc.body.dataset.persCapa; regraCapa = ''; pintaDinamico(doc); }
}
/* Reaplica o que está salvo em ap (chamar junto do enfeitar do app). */
function reaplicar(opts) {
  const ap = apDe(opts);
  if (!ap) return;
  aplicarLetra(ap.fonte || 'Padrão', opts);
  if (ap.efeitoTitulo) aplicarEfeito(ap.efeitoTitulo, opts); else limparTitulo(opts);
  if (ap.efeitoCapa) aplicarEfeito(ap.efeitoCapa, opts); else limparCapa(opts);
  const doc = docDe(opts);
  if (typeof ap.efeito === 'string' && ap.efeito.startsWith('pers:'))
    aplicarEfeito(ap.efeito, opts);
  else if (doc) limpaChuvaPers(doc);
}

raiz.PERS_LETRAS = {
  lista: listaLetras,
  categorias: [...new Set(listaLetras.map(x => x.categoria))],
  legado: LEGADO_LETRAS,
  buscar: id => porIdLetra[id] || null,
  aplicarLetra
};
raiz.PERS_EFEITOS = {
  lista: listaEfeitos,
  categorias: [...new Set(listaEfeitos.map(x => x.categoria))],
  buscar: id => porIdEfeito[typeof id === 'string' && id.startsWith('pers:') ? id.slice(5) : id] || null,
  svgDe, aplicarEfeito, limparTitulo, limparCapa, reaplicar
};
if (typeof module !== 'undefined' && module.exports)
  module.exports = {PERS_LETRAS: raiz.PERS_LETRAS, PERS_EFEITOS: raiz.PERS_EFEITOS};
})();
