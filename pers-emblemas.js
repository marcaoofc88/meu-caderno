/* Meu Caderno - catalogo de personalizacao: emblemas, adesivos e extras.
   Modulo autossuficiente, sem dependencias, sem imagem externa, sem emoji.
   Compativel com o preview: o campo `svg` e o conteudo interno de um
   <svg viewBox="0 0 100 100">, igual ao objeto FIG de index.html, entao
   basta registrar em FIG para figura(id) funcionar (ver integracao.md).
   Ids levam prefixo (em-, ad-, cp-, mo-, fi-, pa-) para nunca colidir com
   os desenhos que ja existem (cruz, calice, templario, bento, violao e os
   de extras.js/temas.js). Nada aqui salva nada: quem salva e o app, em ap. */
(() => {
'use strict';
const raiz = typeof window !== 'undefined' ? window : globalThis;

/* ---------- pecas basicas (formas parametrizadas) ---------- */
const P = (d, c) => `<path d='${d}' fill='${c}'/>`;
const S = (d, c, w = 6) => `<path d='${d}' fill='none' stroke='${c}' stroke-width='${w}' stroke-linecap='round' stroke-linejoin='round'/>`;
const C = (x, y, r, c) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${c}'/>`;
const ANEL = (x, y, r, c, w = 6) => `<circle cx='${x}' cy='${y}' r='${r}' fill='none' stroke='${c}' stroke-width='${w}'/>`;
const R = (x, y, w, h, c, rx = 0) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='${rx}' fill='${c}'/>`;
const EL = (x, y, rx, ry, c, rot = 0) => `<ellipse cx='${n1(x)}' cy='${n1(y)}' rx='${n1(rx)}' ry='${n1(ry)}' fill='${c}'${rot ? ` transform='rotate(${n1(rot)} ${n1(x)} ${n1(y)})'` : ''}/>`;
const TX = (t, x, y, s, c) => `<text x='${x}' y='${y}' font-size='${s}' font-weight='bold' text-anchor='middle' fill='${c}'>${t}</text>`;
const G = (inner, tr) => `<g transform='${tr}'>${inner}</g>`;
const n1 = v => Math.round(v * 10) / 10;
/* poligono regular / estrela de n pontas */
const poli = (cx, cy, r, n, rot = -90) => Array.from({ length: n }, (_, i) => {
  const a = (rot + i * 360 / n) * Math.PI / 180;
  return `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
}).join(' ');
const POLI = (cx, cy, r, n, c, rot) => `<polygon points='${poli(cx, cy, r, n, rot)}' fill='${c}'/>`;
const estrela = (cx, cy, r1, r2, n, c, rot = -90) => `<polygon points='${Array.from({ length: n * 2 }, (_, i) => {
  const a = (rot + i * 180 / n) * Math.PI / 180, r = i % 2 ? r2 : r1;
  return `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
}).join(' ')}' fill='${c}'/>`;
/* escudo heraldico com um simbolo (charge) no meio */
const escudo = (charge, fundo, borda) =>
  P('M50 4l36 10v34c0 24-16 38-36 48C30 86 14 72 14 48V14z', fundo) +
  S('M50 4l36 10v34c0 24-16 38-36 48C30 86 14 72 14 48V14z', borda, 4) + charge;
/* flor de n petalas */
const flor = (n, petala, centro, r = 30) => Array.from({ length: n }, (_, i) => {
  const a = i * 360 / n;
  return EL(50, 50 - r * .62, r * .34, r * .62, petala, a);
}).join('') + C(50, 50, r * .36, centro);
/* folha simples apontando para cima-direita */
const folha = (c, veia) => P('M22 80C18 38 44 14 84 14c0 42-24 68-62 66z', c) + S('M26 76C42 54 60 36 80 20', veia, 4);
/* coracao */
const coracao = (c, cx = 50, cy = 52, s = 1) =>
  G(P('M50 86C14 62 10 34 28 24c10-6 22 0 22 12 0-12 12-18 22-12 18 10 14 38-22 62z', c),
    `translate(${cx - 50 * s} ${cy - 52 * s}) scale(${s})`);
/* cruz latina */
const cruzLat = (c, x = 50, y = 50, s = 1) =>
  G(P('M44 8h12v26h24v12H56v46H44V46H20V34h24z', c), `translate(${x - 50 * s} ${y - 50 * s}) scale(${s})`);

/* ================================================================
   EMBLEMAS (>=100 novos). Cada linha: [id, nome, categoria, svg]
   ================================================================ */
const EMB = [
/* --- Escudos e heraldica --- */
['escudo-cruz', 'Escudo da cruz', 'Escudos', escudo(cruzLat('#b91c1c', 50, 48, .72), '#fdfbf5', '#3f3f46')],
['escudo-faixa', 'Escudo da faixa', 'Escudos', escudo(P('M18 78L82 22v18L34 84c-6-2-11-4-16-6z', '#f59e0b'), '#1d4ed8', '#172554')],
['escudo-chevron', 'Escudo do chevron', 'Escudos', escudo(P('M24 66l26-26 26 26-10 10-16-16-16 16z', '#f8fafc'), '#0f766e', '#042f2e')],
['escudo-torre', 'Escudo da torre', 'Escudos', escudo(P('M36 78V34h6v8h6v-8h4v8h6v-8h6v44H56V64c0-7-12-7-12 0v14z', '#e2e8f0'), '#7c2d12', '#431407')],
['escudo-flor-lis', 'Escudo da flor-de-lis', 'Escudos', escudo(P('M50 22c7 10 7 20 0 28-7-8-7-18 0-28zM32 36c10 2 15 9 15 18-10-2-15-9-15-18zM68 36c-10 2-15 9-15 18 10-2 15-9 15-18zM38 60h24v7H38zM46 67h8l4 13H42z', '#fde047'), '#312e81', '#1e1b4b')],
['escudo-chave', 'Escudo da chave', 'Escudos', escudo(ANEL(50, 36, 11, '#fde047', 7) + S('M50 47v32M50 68h12M50 79h9', '#fde047', 7), '#581c87', '#2e1065')],
['escudo-espada', 'Escudo da espada', 'Escudos', escudo(P('M47 18h6l2 40h-10z', '#e2e8f0') + R(34, 58, 32, 6, '#f59e0b', 3) + R(46, 64, 8, 14, '#92400e', 3), '#164e63', '#082f3a')],
['escudo-estrela', 'Escudo da estrela', 'Escudos', escudo(estrela(50, 50, 26, 11, 5, '#fde047'), '#9d174d', '#500724')],
['escudo-lua', 'Escudo da lua', 'Escudos', escudo(P('M64 24a28 28 0 102 44C52 62 48 38 64 24z', '#fde68a') + estrela(66, 34, 9, 4, 4, '#f8fafc'), '#1e3a8a', '#172554')],
['escudo-sol', 'Escudo do sol', 'Escudos', escudo(C(50, 50, 15, '#fbbf24') + S('M50 22v8M50 70v8M22 50h8M70 50h8M30 30l6 6M64 64l6 6M70 30l-6 6M36 64l-6 6', '#fbbf24', 6), '#7f1d1d', '#450a0a')],
['escudo-ondas', 'Escudo das ondas', 'Escudos', escudo(S('M24 42q9-10 18 0t18 0 16 0M24 60q9-10 18 0t18 0 16 0', '#bae6fd', 7), '#0369a1', '#082f49')],
['escudo-montanha', 'Escudo da montanha', 'Escudos', escudo(P('M20 74l20-34 12 18 8-12 20 28z', '#e2e8f0') + C(68, 30, 7, '#fde047'), '#365314', '#1a2e05')],
['escudo-aguia', 'Escudo da águia', 'Escudos', escudo(P('M50 30l6 10 24-8-14 16 16 2-20 10 6 14-18-8-18 8 6-14-20-10 16-2-14-16 24 8z', '#f59e0b'), '#111827', '#000000')],
['escudo-leao', 'Escudo do leão', 'Escudos', escudo(estrela(50, 50, 30, 21, 12, '#d97706') + C(50, 50, 17, '#fbbf24') + C(44, 47, 2.6, '#451a03') + C(56, 47, 2.6, '#451a03') + S('M44 58q6 5 12 0', '#451a03', 3.5), '#7f1d1d', '#450a0a')],
/* --- Realeza --- */
['coroa-tres', 'Coroa de três pontas', 'Realeza', P('M12 78l-4-44 24 18L50 22l18 30 24-18-4 44z', '#f59e0b') + C(8, 30, 7, '#fbbf24') + C(50, 18, 8, '#fbbf24') + C(92, 30, 7, '#fbbf24') + R(12, 78, 76, 10, '#b45309', 4) + C(32, 66, 6, '#dc2626') + C(50, 62, 7, '#2563eb') + C(68, 66, 6, '#16a34a')],
['coroa-cinco', 'Coroa de cinco pontas', 'Realeza', P('M8 80l4-48 16 22 12-32 10 26 10-26 12 32 16-22 4 48z', '#eab308') + R(8, 80, 84, 9, '#a16207', 4) + C(28, 70, 5, '#7c3aed') + C(50, 66, 6, '#dc2626') + C(72, 70, 5, '#0891b2')],
['coroa-louros', 'Coroa de louros', 'Realeza', S('M28 88C12 70 12 34 34 16M72 88c16-18 16-54-6-72', '#65a30d', 5) + [0, 1, 2, 3, 4].map(i => EL(20 + i * 3, 74 - i * 15, 7, 13, '#84cc16', -38 + i * 12) + EL(80 - i * 3, 74 - i * 15, 7, 13, '#84cc16', 38 - i * 12)).join('') + estrela(50, 50, 15, 6, 5, '#f59e0b')],
['tiara', 'Tiara', 'Realeza', P('M18 72c4-26 18-40 32-40s28 14 32 40z', '#e2e8f0') + S('M24 62q26-14 52 0M30 48q20-12 40 0', '#94a3b8', 5) + cruzLat('#f59e0b', 50, 20, .34) + C(50, 72, 6, '#dc2626')],
['cetro', 'Cetro real', 'Realeza', S('M50 40v52', '#b45309', 8) + C(50, 28, 15, '#f59e0b') + cruzLat('#fff7ed', 50, 28, .3) + C(50, 58, 7, '#dc2626') + C(50, 76, 6, '#2563eb')],
['brasao-oval', 'Brasão oval', 'Realeza', EL(50, 50, 34, 44, '#fdfbf5') + `<ellipse cx='50' cy='50' rx='34' ry='44' fill='none' stroke='#b45309' stroke-width='5'/>` + P('M50 8v84M18 50h64', '#b91c1c') + estrela(50, 50, 13, 5, 5, '#f59e0b')],
/* --- Fe --- */
['cruz-malta', 'Cruz de Malta', 'Fé', P('M42 8l8 14 8-14 10 10-14 8 14 8-10 10-8-14-8 14-10-10 14-8-14-8zM42 92l8-14 8 14 10-10-14-8 14-8-10-10-8 14-8-14-10 10 14 8-14 8z', '#dc2626') + C(50, 50, 8, '#fdfbf5')],
['cruz-celta', 'Cruz celta', 'Fé', ANEL(50, 42, 24, '#0f766e', 7) + cruzLat('#0f766e', 50, 50, .95)],
['cruz-fina', 'Cruz fina', 'Fé', S('M50 6v88M24 34h52', '#d4a017', 7) + C(50, 34, 7, '#fff7ed')],
['peixe-fe', 'Peixe da fé', 'Fé', S('M12 50c18-20 44-20 62 0-18 20-44 20-62 0zM74 50l16-16M74 50l16 16', '#2563eb', 7) + C(30, 46, 4, '#2563eb')],
['biblia-aberta', 'Bíblia aberta', 'Fé', P('M50 26C38 16 20 14 8 20v58c12-6 30-4 42 6 12-10 30-12 42-6V20c-12-6-30-4-42 6z', '#7c2d12') + P('M50 32C40 24 24 22 14 26v46c10-4 26-2 36 6 10-8 26-10 36-6V26c-10-4-26-2-36 6z', '#fff7ed') + S('M50 32v46', '#d6c7a8', 4) + cruzLat('#b91c1c', 50, 50, .36)],
['rosario', 'Rosário', 'Fé', ANEL(50, 42, 30, '#92400e', 3) + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return C(n1(50 + 30 * Math.cos(a)), n1(42 + 30 * Math.sin(a)), 5, i % 3 ? '#b45309' : '#dc2626'); }).join('') + S('M50 72v8', '#92400e', 4) + cruzLat('#92400e', 50, 88, .3)],
['igreja', 'Igreja', 'Fé', P('M50 22l34 24v46H16V46z', '#f1f5f9') + P('M50 12l40 34H10z', '#b91c1c') + cruzLat('#f59e0b', 50, 14, .3) + P('M42 92V66c0-8 16-8 16 0v26z', '#7c2d12') + C(50, 46, 8, '#fde68a')],
['alfa-omega', 'Alfa e ômega', 'Fé', ANEL(50, 50, 42, '#b45309', 5) + TX('A', 34, 62, 34, '#7c2d12') + TX('Ω', 66, 62, 32, '#7c2d12') + cruzLat('#b91c1c', 50, 30, .3)],
['coracao-sagrado', 'Coração sagrado', 'Fé', coracao('#dc2626', 50, 58, .92) + P('M50 8c6 10-6 14 0 24 6-10-6-14 0-24zM38 16c4 7-4 10 0 17 4-7-4-10 0-17zM62 16c-4 7 4 10 0 17-4-7 4-10 0-17z', '#f59e0b') + S('M26 44q24 14 48 0', '#166534', 6)],
['maos-oracao', 'Mãos em oração', 'Fé', P('M50 8c8 18 14 40 14 62l-14 20-14-20c0-22 6-44 14-62z', '#fbbf24') + S('M50 14v72M38 40q-8 22 2 40M62 40q8 22-2 40', '#b45309', 4) + S('M18 24l8 8M82 24l-8 8M50 2v8', '#f59e0b', 5)],
['estrela-belem', 'Estrela de Belém', 'Fé', estrela(50, 38, 30, 8, 4, '#f59e0b') + S('M50 62v32', '#f59e0b', 7) + C(50, 38, 8, '#fff7ed') + P('M14 92l18-14 18 10 18-10 18 14z', '#334155')],
['anjo', 'Anjo', 'Fé', C(50, 26, 12, '#fde68a') + `<ellipse cx='50' cy='12' rx='14' ry='5' fill='none' stroke='#f59e0b' stroke-width='4'/>` + P('M50 38l20 54H30z', '#f8fafc') + P('M34 44C16 34 8 18 12 6c14 4 24 14 28 28zM66 44c18-10 26-26 22-38-14 4-24 14-28 28z', '#bae6fd')],
['coroa-espinhos', 'Coroa de espinhos', 'Fé', ANEL(50, 50, 32, '#365314', 7) + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return S(`M${n1(50 + 30 * Math.cos(a))} ${n1(50 + 30 * Math.sin(a))}l${n1(12 * Math.cos(a + .5))} ${n1(12 * Math.sin(a + .5))}`, '#4d7c0f', 4); }).join('') + C(50, 50, 6, '#dc2626')],
['cordeiro', 'Cordeiro', 'Fé', C(38, 52, 20, '#f8fafc') + C(58, 44, 18, '#f1f5f9') + C(78, 40, 11, '#e7c9a9') + EL(70, 32, 9, 5, '#d6a86c', -30) + C(80, 38, 2.6, '#1c1917') + S('M34 70v16M56 68v18', '#d6a86c', 7) + S('M76 30V8M64 16h24', '#b45309', 5)],
['ramo-oliveira', 'Ramo de oliveira', 'Fé', S('M24 90C36 60 56 34 84 16', '#4d7c0f', 5) + [0, 1, 2, 3].map(i => EL(38 + i * 13, 66 - i * 14, 7, 14, '#65a30d', 42) + EL(30 + i * 13, 74 - i * 14, 7, 14, '#84cc16', -18)).join('') + C(52, 62, 7, '#365314') + C(68, 42, 7, '#365314')],
['pomba-ramo', 'Pomba com ramo', 'Fé', P('M14 62c20 4 34-4 42-20l-6-14c10 2 18 10 20 20l16-6-8 14c2 22-18 38-42 34L14 96l10-18z', '#f8fafc') + S('M14 62c20 4 34-4 42-20l-6-14c10 2 18 10 20 20l16-6-8 14c2 22-18 38-42 34L14 96l10-18z', '#94a3b8', 3) + C(64, 40, 3.4, '#1e293b') + S('M84 46q10 8 8 18', '#65a30d', 4) + EL(92, 58, 5, 10, '#84cc16', 30)],
['hostia-raios', 'Hóstia com raios', 'Fé', S('M50 4v12M50 84v12M4 50h12M84 50h12M18 18l8 8M74 74l8 8M82 18l-8 8M26 74l-8 8', '#f59e0b', 6) + C(50, 50, 27, '#fffdf3') + ANEL(50, 50, 27, '#d4a017', 4) + cruzLat('#b45309', 50, 50, .52)],
];
EMB.push(
/* --- Estudo --- */
['mochila', 'Mochila', 'Estudo', R(24, 26, 52, 62, '#2563eb', 16) + S('M38 26c0-12 24-12 24 0', '#1e3a8a', 7) + R(36, 54, 28, 26, '#f59e0b', 8) + R(24, 38, 52, 10, '#1d4ed8', 5)],
['caderno-espiral', 'Caderno espiral', 'Estudo', R(26, 10, 56, 80, '#f8fafc', 6) + R(26, 10, 10, 80, '#dc2626', 5) + [22, 38, 54, 70].map(y => ANEL(26, y, 6, '#64748b', 4)).join('') + S('M46 32h26M46 48h26M46 64h18', '#94a3b8', 5)],
['caneta-tinteiro', 'Caneta-tinteiro', 'Estudo', G(P('M42 6h16l4 44-12 34L38 50z', '#1e293b') + P('M50 84l-7-20h14z', '#f59e0b') + C(50, 58, 4, '#f8fafc') + R(42, 6, 16, 10, '#b45309', 3), 'rotate(24 50 50)')],
['regua', 'Régua', 'Estudo', G(R(8, 38, 84, 24, '#fbbf24', 4) + [0, 1, 2, 3, 4, 5, 6].map(i => S(`M${18 + i * 11} 38v${i % 2 ? 9 : 14}`, '#92400e', 3.5)).join(''), 'rotate(-18 50 50)')],
['compasso', 'Compasso', 'Estudo', C(50, 16, 8, '#475569') + S('M50 22L28 88M50 22l24 62', '#2563eb', 8) + S('M36 62q14 8 28 0', '#94a3b8', 4) + P('M74 84l6 12-12-2z', '#1e293b')],
['esquadro', 'Esquadro', 'Estudo', P('M16 84V16l68 68z', '#38bdf8') + P('M32 72V40l32 32z', '#f0f9ff')],
['lupa', 'Lupa', 'Estudo', C(42, 42, 30, '#bae6fd') + ANEL(42, 42, 30, '#475569', 8) + S('M64 64l24 24', '#92400e', 13) + S('M28 34q6-8 16-8', '#ffffff', 6)],
['lampada-ideia', 'Lâmpada de ideia', 'Estudo', C(50, 42, 30, '#fde047') + S('M40 42l6-14 6 20 6-20 6 14', '#b45309', 5) + R(40, 72, 20, 8, '#64748b', 3) + R(42, 82, 16, 7, '#475569', 3) + S('M14 24l8 6M86 24l-8 6M50 4v10', '#f59e0b', 6)],
['cerebro', 'Cérebro', 'Estudo', P('M50 18c-6-8-24-6-28 6C12 28 10 44 18 52c-4 12 6 24 18 22 4 8 14 8 14-2V26c0-4 0-6 0-8zM50 18c6-8 24-6 28 6 10 4 12 20 4 28 4 12-6 24-18 22-4 8-14 8-14-2V26c0-4 0-6 0-8z', '#f9a8d4') + S('M30 38q8-6 14 2M70 38q-8-6-14 2M28 58q8 6 14-2M72 58q-8 6-14-2', '#db2777', 4.5)],
['oculos', 'Óculos de leitura', 'Estudo', ANEL(28, 54, 18, '#1e293b', 6) + ANEL(72, 54, 18, '#1e293b', 6) + S('M46 50q4-6 8 0M10 48l-6-12M90 48l6-12', '#1e293b', 6) + C(28, 54, 15, '#bae6fd') + C(72, 54, 15, '#bae6fd')],
['diploma', 'Diploma', 'Estudo', R(14, 22, 72, 44, '#fff7ed', 6) + S('M26 36h48M26 48h34', '#d6c7a8', 5) + C(70, 62, 11, '#dc2626') + P('M64 70l-4 20 10-6 10 6-4-20z', '#b91c1c') + estrela(70, 62, 6, 2.6, 5, '#fde047')],
['capelo', 'Capelo de formatura', 'Estudo', P('M50 26l46 20-46 20L4 46z', '#1e293b') + P('M28 56v22c0 10 44 10 44 0V56l-22 10z', '#334155') + S('M96 46v30', '#f59e0b', 6) + C(96, 82, 7, '#f59e0b')],
['microscopio', 'Microscópio', 'Estudo', G(R(42, 8, 16, 34, '#475569', 6) + R(38, 38, 24, 10, '#f59e0b', 4), 'rotate(18 50 30)') + S('M58 44q22 10 18 34', '#334155', 9) + R(22, 62, 52, 8, '#64748b', 4) + R(16, 84, 68, 9, '#1e293b', 4) + C(48, 58, 6, '#38bdf8')],
['proveta', 'Proveta', 'Estudo', P('M38 8h24l-4 26 16 34c6 14-4 26-24 26S20 82 26 68l16-34z', '#bae6fd') + P('M32 66h36l6 12c4 10-6 18-24 18S22 88 26 78z', '#22c55e') + C(44, 80, 5, '#bbf7d0') + C(58, 72, 4, '#bbf7d0') + R(34, 4, 32, 8, '#475569', 4)],
['calculadora', 'Calculadora', 'Estudo', R(26, 8, 48, 84, '#334155', 9) + R(34, 18, 32, 18, '#bbf7d0', 4) + [0, 1, 2].map(i => [0, 1, 2].map(j => R(35 + j * 11, 46 + i * 13, 8, 9, i == 2 && j == 2 ? '#f59e0b' : '#e2e8f0', 2)).join('')).join('')],
['marcador-texto', 'Marcador de texto', 'Estudo', G(R(38, 22, 24, 52, '#facc15', 6) + P('M38 74h24l-6 16H44z', '#fde047') + R(38, 22, 24, 12, '#eab308', 6), 'rotate(28 50 50)') + R(14, 84, 52, 9, '#fde047', 4)],
['borracha-escolar', 'Borracha escolar', 'Estudo', G(R(14, 36, 72, 30, '#f9a8d4', 8) + R(14, 36, 26, 30, '#2563eb', 8) + TX('ABC', 62, 57, 13, '#9d174d'), 'rotate(-14 50 50)')],
['tesoura', 'Tesoura', 'Estudo', ANEL(28, 78, 13, '#dc2626', 7) + ANEL(72, 78, 13, '#dc2626', 7) + P('M36 68L74 10l6 4L48 72zM64 68L26 10l-6 4 32 58z', '#94a3b8') + C(50, 52, 5, '#475569')],
['cola', 'Cola escolar', 'Estudo', P('M38 34h24l6 12v40a8 8 0 01-8 8H40a8 8 0 01-8-8V46z', '#f8fafc') + P('M42 34l8-24 8 24z', '#f97316') + R(38, 56, 24, 24, '#38bdf8', 5) + TX('COLA', 50, 72, 9, '#ffffff')],
['post-it', 'Bilhete adesivo', 'Estudo', P('M18 14h64v52L58 90H18z', '#fde047') + P('M82 66H58v24z', '#eab308') + S('M30 34h40M30 48h40M30 62h24', '#a16207', 5)],
['pomodoro', 'Relógio pomodoro', 'Estudo', C(50, 56, 36, '#dc2626') + P('M50 22c-4-8-16-10-24-4 8 2 12 6 14 12-8-2-16 2-20 8 10 4 22 0 30-8 8 8 20 12 30 8-4-6-12-10-20-8 2-6 6-10 14-12-8-6-20-4-24 4z', '#16a34a') + S('M50 56V38M50 56l12 8', '#fff7ed', 6)],
/* --- Natureza --- */
['girassol', 'Girassol', 'Natureza', flor(12, '#facc15', '#92400e', 42) + C(50, 50, 13, '#78350f') + [0, 1, 2, 3, 4, 5].map(i => C(42 + (i % 3) * 8, 44 + Math.floor(i / 3) * 11, 2.4, '#451a03')).join('')],
['rosa', 'Rosa', 'Natureza', S('M50 58v34', '#166534', 6) + EL(36, 78, 12, 6, '#22c55e', -28) + C(50, 38, 26, '#e11d48') + S('M36 34q14-14 28 0-4 16-14 16T36 34zM44 38q6-6 12 0', '#9f1239', 5)],
['tulipa', 'Tulipa', 'Natureza', S('M50 56v38', '#166534', 6) + EL(34, 80, 14, 6, '#22c55e', -34) + EL(66, 80, 14, 6, '#16a34a', 34) + P('M28 14c6 8 12 8 16 0 2 10 10 10 12 0 4 8 10 8 16 0 4 26-6 44-22 44S24 40 28 14z', '#ec4899')],
['margarida', 'Margarida', 'Natureza', flor(10, '#ffffff', '#f59e0b', 40) + ANEL(50, 50, 40, '#e2e8f0', 2)],
['folha-carvalho', 'Folha de carvalho', 'Natureza', P('M50 6c8 8 20 6 24 14 10 2 12 14 6 20 10 6 8 20-2 24 4 12-8 22-20 18l-2 12h-12l-2-12c-12 4-24-6-20-18-10-4-12-18-2-24-6-6-4-18 6-20 4-8 16-6 24-14z', '#65a30d') + S('M50 14v72', '#3f6212', 4)],
['pinha', 'Pinha', 'Natureza', EL(50, 56, 26, 38, '#92400e') + S('M28 40q22 12 44 0M26 58q24 12 48 0M30 76q20 10 40 0M50 20v72', '#451a03', 4.5) + S('M50 18V8', '#365314', 6)],
['montanha-sol', 'Montanha e sol', 'Natureza', C(72, 24, 14, '#fbbf24') + P('M4 92l34-52 20 28 12-16 26 40z', '#475569') + P('M38 40l10 14-8 4-6-8-6 6z', '#f8fafc')],
['concha', 'Concha', 'Natureza', P('M50 90C22 74 12 48 24 28c10-16 42-16 52 0 12 20 2 46-26 62z', '#fda4af') + S('M50 88L30 34M50 88V26M50 88l20-54', '#e11d48', 4.5)],
['estrela-mar', 'Estrela-do-mar', 'Natureza', estrela(50, 52, 44, 19, 5, '#fb923c') + [50, 34, 66, 40, 60].map((x, i) => C(x, [52, 44, 44, 68, 68][i], 3.4, '#fff7ed')).join('')],
['arvore', 'Árvore', 'Natureza', P('M44 92l4-34h4l4 34z', '#92400e') + C(50, 34, 28, '#16a34a') + C(30, 48, 18, '#22c55e') + C(70, 48, 18, '#15803d') + C(42, 30, 4, '#dc2626') + C(60, 42, 4, '#dc2626') + C(52, 54, 4, '#dc2626')],
['bambu', 'Bambu', 'Natureza', [30, 50, 70].map((x, i) => R(x - 7, 14 + i * 8, 14, 80 - i * 8, i % 2 ? '#65a30d' : '#84cc16', 7) + S(`M${x - 7} ${44 + i * 6}h14M${x - 7} ${70 + i * 4}h14`, '#3f6212', 4)).join('') + EL(24, 24, 14, 6, '#22c55e', -36) + EL(78, 18, 14, 6, '#16a34a', 30)],
['chuva-nuvem', 'Nuvem de chuva', 'Natureza', P('M28 56a18 18 0 01-2-36 26 26 0 0148-6 16 16 0 01-2 42z', '#94a3b8') + S('M30 66l-6 16M52 66l-6 16M74 66l-6 16', '#2563eb', 7)],
['cometa', 'Cometa', 'Natureza', C(68, 32, 18, '#fde68a') + P('M56 20L8 8l34 26L12 44l40 2z', '#38bdf8') + C(62, 28, 4, '#f59e0b') + C(74, 38, 3, '#f59e0b')],
['telescopio', 'Telescópio', 'Natureza', G(R(18, 30, 58, 20, '#2563eb', 9) + R(70, 34, 16, 12, '#f59e0b', 5) + R(10, 34, 12, 12, '#1e3a8a', 4), 'rotate(-28 50 40)') + S('M48 56L32 92M54 58l16 34M51 56v36', '#475569', 7) + estrela(84, 14, 10, 4, 4, '#fbbf24')],
['onda-mar', 'Onda do mar', 'Natureza', P('M6 78c14-34 40-54 66-48-18 8-24 22-16 34 6 10 22 12 34 4-8 16-30 24-52 20H6z', '#0284c7') + P('M6 78c14-34 40-54 66-48-8 4-14 10-16 16C38 44 22 58 14 78z', '#38bdf8') + C(28, 66, 5, '#e0f2fe') + C(52, 80, 4, '#e0f2fe')],
/* --- Animais --- */
['leao', 'Leão', 'Animais', estrela(50, 50, 46, 34, 12, '#d97706') + C(50, 50, 29, '#fbbf24') + C(40, 46, 3.6, '#451a03') + C(60, 46, 3.6, '#451a03') + P('M44 56h12l-6 7z', '#92400e') + S('M50 63v5M50 68q-6 6-12 2M50 68q6 6 12 2', '#92400e', 3.5)],
['coruja', 'Coruja', 'Animais', EL(50, 54, 32, 40, '#92400e') + P('M24 26l14 10M76 26L62 36', '#78350f') + C(38, 46, 13, '#fef3c7') + C(62, 46, 13, '#fef3c7') + C(38, 46, 6, '#1c1917') + C(62, 46, 6, '#1c1917') + P('M44 60h12l-6 9z', '#f59e0b') + EL(50, 78, 16, 12, '#d6a86c')],
['raposa', 'Raposa', 'Animais', P('M16 10l26 16h16l26-16-6 44c-4 22-16 34-28 40C38 88 26 76 22 54z', '#ea580c') + P('M28 62c6 14 14 24 22 28 8-4 16-14 22-28-8 6-36 6-44 0z', '#fff7ed') + C(38, 48, 4, '#1c1917') + C(62, 48, 4, '#1c1917') + P('M44 74h12l-6 8z', '#1c1917')],
['urso', 'Urso', 'Animais', C(26, 26, 15, '#92400e') + C(74, 26, 15, '#92400e') + C(26, 26, 7, '#d6a86c') + C(74, 26, 7, '#d6a86c') + C(50, 54, 36, '#b45309') + EL(50, 68, 17, 13, '#e7c9a9') + C(38, 48, 4.4, '#1c1917') + C(62, 48, 4.4, '#1c1917') + EL(50, 62, 7, 5, '#1c1917')],
['lobo', 'Lobo', 'Animais', P('M18 8l24 14h16L82 8l-4 40c-2 24-14 38-28 46C36 86 24 72 22 48z', '#64748b') + P('M34 62c4 14 10 24 16 28 6-4 12-14 16-28-10 6-22 6-32 0z', '#e2e8f0') + P('M30 44l14 4-12 6zM70 44l-14 4 12 6z', '#1e293b') + P('M44 76h12l-6 8z', '#0f172a')],
['aguia', 'Águia', 'Animais', P('M50 34l8 12 34-16-16 24 18 4-26 12 8 22-26-12-26 12 8-22-26-12 18-4L8 30l34 16z', '#92400e') + C(50, 30, 14, '#f8fafc') + P('M42 36h16l-8 14z', '#f59e0b') + C(44, 28, 3, '#1c1917') + C(56, 28, 3, '#1c1917')],
['tartaruga', 'Tartaruga', 'Animais', EL(46, 56, 36, 28, '#16a34a') + EL(46, 56, 24, 18, '#65a30d') + POLI(46, 56, 13, 6, '#365314') + C(88, 48, 11, '#4ade80') + C(91, 45, 2.6, '#14532d') + EL(24, 84, 12, 7, '#4ade80', -20) + EL(66, 84, 12, 7, '#4ade80', 20)],
['elefante', 'Elefante', 'Animais', EL(46, 54, 34, 30, '#94a3b8') + EL(24, 50, 16, 22, '#cbd5e1') + S('M76 48q16 22 2 40', '#94a3b8', 13) + C(62, 44, 4, '#1e293b') + S('M34 80v12M60 80v12', '#64748b', 11) + P('M70 62q10 4 12 14-8 2-14-4z', '#f8fafc')],
['panda', 'Panda', 'Animais', C(24, 24, 16, '#1c1917') + C(76, 24, 16, '#1c1917') + C(50, 54, 37, '#f8fafc') + EL(36, 50, 10, 13, '#1c1917', -18) + EL(64, 50, 10, 13, '#1c1917', 18) + C(37, 48, 3.4, '#ffffff') + C(63, 48, 3.4, '#ffffff') + EL(50, 66, 7, 5, '#1c1917')],
['cachorro', 'Cachorro', 'Animais', EL(22, 44, 13, 26, '#92400e', 14) + EL(78, 44, 13, 26, '#92400e', -14) + C(50, 52, 34, '#d6a86c') + EL(50, 68, 17, 13, '#fff7ed') + C(38, 48, 4.4, '#1c1917') + C(62, 48, 4.4, '#1c1917') + EL(50, 62, 8, 6, '#1c1917') + P('M44 76h12l-2 12h-8z', '#f472b6')],
['cavalo', 'Cavalo', 'Animais', P('M34 92l6-44-8-30 14-10 10 12 18 6-4 16-14 8-4 42z', '#92400e') + P('M32 18l14-10 10 12-12 6zM40 48c-10-2-16-14-14-28 10 4 16 14 18 26z', '#451a03') + C(54, 30, 3.4, '#ffffff') + C(68, 38, 3, '#451a03')],
['cervo', 'Cervo', 'Animais', S('M36 34C24 24 18 12 20 2M36 34C28 30 20 30 14 34M64 34c12-10 18-22 16-32M64 34c8-4 16-4 22 0', '#92400e', 6) + EL(50, 62, 24, 32, '#b45309') + EL(50, 78, 13, 12, '#e7c9a9') + C(41, 56, 3.6, '#1c1917') + C(59, 56, 3.6, '#1c1917') + EL(50, 72, 6, 4.4, '#1c1917')],
['baleia', 'Baleia', 'Animais', P('M10 58c10-22 38-32 62-20l18-14-2 24c4 20-14 36-40 36-20 0-34-10-38-26z', '#2563eb') + P('M16 66c14 10 44 12 66-2-8 14-24 20-40 18-12-2-22-8-26-16z', '#bae6fd') + C(34, 52, 4, '#172554') + S('M40 30q-4-14-16-18M48 28q0-16-8-24M56 30q6-14 16-18', '#38bdf8', 5)],
['polvo', 'Polvo', 'Animais', P('M22 62V44c0-20 12-32 28-32s28 12 28 32v18c-6-8-12 4-18-2-6 8-14 8-20 0-6 6-12-6-18 2z', '#c026d3') + S('M28 66q-4 16 8 20M44 70q0 16 10 18M62 70q2 16 12 16M76 64q8 12 2 22', '#a21caf', 8) + C(40, 46, 4.4, '#fdf4ff') + C(60, 46, 4.4, '#fdf4ff')],
['abelha', 'Abelha', 'Animais', EL(36, 30, 18, 11, '#bae6fd', -32) + EL(64, 30, 18, 11, '#e0f2fe', 32) + EL(50, 60, 24, 30, '#facc15') + S('M28 50q22 10 44 0M27 68q23 10 46 0', '#1c1917', 9) + C(42, 44, 3.6, '#1c1917') + C(58, 44, 3.6, '#1c1917')],
['joaninha', 'Joaninha', 'Animais', C(50, 56, 36, '#dc2626') + P('M26 34a36 36 0 0148 0c-8 10-40 10-48 0z', '#1c1917') + S('M50 36v56', '#1c1917', 5) + C(36, 58, 6, '#1c1917') + C(64, 58, 6, '#1c1917') + C(42, 78, 5, '#1c1917') + C(60, 78, 5, '#1c1917') + S('M38 24q-8-12-18-14M62 24q8-12 18-14', '#1c1917', 5)],
['caracol', 'Caracol', 'Animais', C(42, 52, 34, '#f59e0b') + ANEL(42, 52, 22, '#b45309', 6) + ANEL(42, 52, 11, '#92400e', 5) + P('M14 90c20-12 52-14 74-6l4 8H14z', '#84cc16') + S('M78 78q10-24 4-40M88 80q12-18 10-34', '#65a30d', 6) + C(82, 34, 6, '#a3e635') + C(98, 42, 6, '#a3e635')],
['sapo', 'Sapo', 'Animais', EL(50, 62, 38, 30, '#22c55e') + C(30, 36, 13, '#22c55e') + C(70, 36, 13, '#22c55e') + C(30, 36, 8, '#ffffff') + C(70, 36, 8, '#ffffff') + C(30, 37, 4, '#14532d') + C(70, 37, 4, '#14532d') + S('M32 68q18 14 36 0', '#14532d', 5) + C(24, 62, 7, '#f9a8d4') + C(76, 62, 7, '#f9a8d4')],
['pinguim', 'Pinguim', 'Animais', EL(50, 54, 32, 42, '#1e293b') + EL(50, 64, 20, 30, '#f8fafc') + C(40, 34, 4, '#ffffff') + C(60, 34, 4, '#ffffff') + P('M42 42h16l-8 10z', '#f59e0b') + EL(34, 96, 13, 6, '#f59e0b') + EL(66, 96, 13, 6, '#f59e0b')],
);
EMB.push(
/* --- Esporte --- */
['medalha', 'Medalha', 'Esporte', P('M36 6l14 30L64 6h18L58 52H42L18 6z', '#2563eb') + C(50, 68, 26, '#facc15') + ANEL(50, 68, 26, '#a16207', 4) + estrela(50, 68, 15, 6, 5, '#fff7ed')],
['haltere', 'Haltere', 'Esporte', R(30, 44, 40, 12, '#475569', 6) + R(14, 30, 14, 40, '#1e293b', 6) + R(72, 30, 14, 40, '#1e293b', 6) + R(4, 38, 10, 24, '#334155', 5) + R(86, 38, 10, 24, '#334155', 5)],
['bicicleta', 'Bicicleta', 'Esporte', ANEL(26, 70, 18, '#1e293b', 6) + ANEL(76, 70, 18, '#1e293b', 6) + S('M26 70l18-30h24l8 30M44 40l14 30H26M62 34h10M38 34h12', '#dc2626', 6)],
['skate', 'Skate', 'Esporte', G(R(6, 52, 88, 12, '#7c3aed', 6) + C(28, 74, 9, '#1e293b') + C(72, 74, 9, '#1e293b') + estrela(50, 58, 8, 3.4, 5, '#fde047'), 'rotate(-8 50 60)')],
['prancha-surf', 'Prancha de surf', 'Esporte', G(EL(50, 50, 20, 46, '#06b6d4') + S('M50 8v84M34 30q16 10 32 0M34 70q16-10 32 0', '#ecfeff', 5), 'rotate(24 50 50)') + S('M8 88q12-10 24 0t24 0 24 0 14 0', '#0284c7', 6)],
['luva-boxe', 'Luva de boxe', 'Esporte', P('M30 92V48c0-22 10-36 24-36 16 0 24 14 22 32l10 8c8 8 2 22-10 24l-8 16z', '#dc2626') + R(28, 78, 42, 14, '#f8fafc', 5) + S('M38 34q14-8 26 2', '#fecaca', 6)],
['raquete', 'Raquete de tênis', 'Esporte', G(EL(50, 38, 30, 34, '#bbf7d0') + `<ellipse cx='50' cy='38' rx='30' ry='34' fill='none' stroke='#166534' stroke-width='7'/>` + S('M36 10v56M50 6v64M64 10v56M24 26h52M22 42h56M26 58h48', '#86efac', 3) + R(44, 70, 12, 26, '#92400e', 5), 'rotate(20 50 50)')],
['alvo-flecha', 'Alvo com flecha', 'Esporte', C(46, 54, 40, '#f8fafc') + ANEL(46, 54, 40, '#dc2626', 10) + ANEL(46, 54, 24, '#2563eb', 9) + C(46, 54, 10, '#dc2626') + S('M46 54l38-38', '#92400e', 6) + P('M84 16l-16 2 8 8-2 14z', '#f59e0b')],
['bola-basquete', 'Bola de basquete', 'Esporte', C(50, 50, 44, '#ea580c') + S('M6 50h88M50 6v88M20 20q24 30 0 60M80 20q-24 30 0 60', '#7c2d12', 5)],
['bola-volei', 'Bola de vôlei', 'Esporte', C(50, 50, 44, '#f8fafc') + S('M14 30q36 18 72-6M22 78q10-44 44-62M78 78q-34-6-58-34', '#2563eb', 7) + S('M34 12q-8 38 8 76', '#f59e0b', 7)],
['apito', 'Apito', 'Esporte', P('M14 44h44l28 14c4 18-10 32-28 32-16 0-28-10-30-24l-14-6z', '#f59e0b') + C(58, 66, 11, '#fff7ed') + R(10, 38, 26, 12, '#b45309', 5) + S('M28 26q-6-10 2-18M48 24q-4-12 6-18', '#94a3b8', 5)],
['cronometro', 'Cronômetro', 'Esporte', R(42, 4, 16, 10, '#475569', 4) + S('M50 14v10', '#475569', 7) + C(50, 58, 36, '#f8fafc') + ANEL(50, 58, 36, '#dc2626', 8) + S('M50 58V36M50 58l14 10', '#1e293b', 6)],
['chuteira', 'Chuteira', 'Esporte', P('M8 66c18-2 28-10 36-24l10 8c12 6 24 8 38 8v14H8z', '#16a34a') + R(8, 72, 84, 8, '#14532d', 3) + [20, 42, 64, 84].map(x => P(`M${x} 80h8l-4 12z`, '#1e293b')).join('') + S('M40 48l12 8M48 40l12 8', '#f8fafc', 5)],
/* --- Musica --- */
['piano', 'Teclas de piano', 'Música', R(10, 24, 80, 52, '#f8fafc', 6) + [0, 1, 2, 3, 4, 5, 6].map(i => S(`M${21 + i * 11} 24v52`, '#cbd5e1', 3)).join('') + [0, 1, 3, 4, 5].map(i => R(17 + i * 11, 24, 8, 32, '#1e293b', 2)).join('') + R(10, 24, 80, 8, '#7c2d12', 4)],
['trompete', 'Trompete', 'Música', P('M62 34l34-18v56L62 54z', '#f59e0b') + R(14, 38, 52, 14, '#eab308', 6) + [30, 44, 58].map(x => R(x, 24, 8, 16, '#b45309', 3) + C(x + 4, 22, 6, '#fde047')).join('') + R(4, 40, 12, 10, '#92400e', 4)],
['bateria', 'Bateria', 'Música', EL(50, 62, 30, 30, '#dc2626') + C(50, 62, 19, '#f8fafc') + EL(22, 34, 18, 7, '#facc15') + EL(80, 30, 20, 7, '#eab308') + S('M30 52L14 20M72 52l16-28', '#92400e', 5)],
['microfone', 'Microfone', 'Música', R(38, 6, 24, 44, '#475569', 12) + S('M40 20h20M40 32h20M40 44h20', '#94a3b8', 4) + S('M28 38a22 22 0 0044 0M50 62v18M34 92h32', '#1e293b', 7)],
['fone', 'Fone de ouvido', 'Música', S('M20 72V52a30 30 0 0160 0v20', '#1e293b', 10) + R(8, 58, 22, 34, '#dc2626', 10) + R(70, 58, 22, 34, '#dc2626', 10) + S('M82 92q0 8-18 8', '#1e293b', 6)],
['clave-sol', 'Clave de sol', 'Música', S('M56 90c-16 6-30-6-26-20 4-16 26-18 34-6 8 12-2 28-16 28-16 0-24-18-14-32L58 8c2 22 2 52-2 82z', '#7c3aed', 7) + S('M16 34h68M16 52h68M16 70h68', '#cbd5e1', 3)],
['tambor', 'Tambor', 'Música', EL(50, 32, 36, 14, '#f8fafc') + P('M14 32v40c0 8 16 14 36 14s36-6 36-14V32c0 8-16 14-36 14S14 40 14 32z', '#dc2626') + S('M14 52l18 16 18-16 18 16 18-16', '#fde047', 6) + S('M26 18L10 4M74 18L90 4', '#92400e', 6) + C(9, 4, 6, '#b45309') + C(91, 4, 6, '#b45309')],
['flauta', 'Flauta', 'Música', G(R(8, 42, 84, 15, '#d6a86c', 7) + [30, 44, 58, 72].map(x => C(x, 49, 4.4, '#7c2d12')).join('') + R(8, 42, 14, 15, '#92400e', 6), 'rotate(-16 50 50)')],
['saxofone', 'Saxofone', 'Música', S('M38 10v46c0 22 34 24 36 4', '#eab308', 13) + P('M58 44l26-12-4 30-20-6z', '#f59e0b') + [26, 40, 54].map(y => C(38, y, 5, '#fff7ed')).join('') + R(30, 4, 16, 10, '#92400e', 4)],
['guitarra', 'Guitarra elétrica', 'Música', G(P('M30 62c-14 2-22 14-16 26 6 10 22 10 30 0 10 4 22-4 22-16 0-8-6-14-12-18L84 16l8 8-30 34c-8-2-20 0-32 4z', '#dc2626') + S('M54 58L88 20', '#7c2d12', 7) + R(38, 66, 18, 8, '#f8fafc', 3), 'rotate(-6 50 50)')],
/* --- Comida --- */
['pizza', 'Pizza', 'Comida', C(50, 50, 44, '#fbbf24') + C(50, 50, 36, '#f97316') + [[36, 36], [62, 32], [50, 56], [34, 64], [66, 62]].map(([x, y]) => C(x, y, 8, '#b91c1c')).join('') + EL(48, 42, 8, 4, '#16a34a', 30) + EL(58, 72, 8, 4, '#16a34a', -20)],
['hamburguer', 'Hambúrguer', 'Comida', P('M14 44c0-20 16-32 36-32s36 12 36 32z', '#f59e0b') + P('M12 50q10 10 20 0t20 0 20 0 16 0v8H12z', '#22c55e') + R(14, 60, 72, 12, '#92400e', 6) + P('M14 76h72c0 12-16 18-36 18S14 88 14 76z', '#fbbf24') + [34, 50, 66].map(x => EL(x, 28, 5, 2.6, '#fff7ed', 20)).join('')],
['cupcake', 'Cupcake', 'Comida', P('M28 52h44l-6 40H34z', '#38bdf8') + S('M40 54l3 36M60 54l-3 36', '#0284c7', 4) + P('M24 52c-8-16 8-24 14-32 2-10 22-10 24 0 6 8 22 16 14 32z', '#f9a8d4') + C(50, 14, 9, '#dc2626') + S('M50 8q4-6 12-6', '#166534', 4)],
['morango', 'Morango', 'Comida', P('M50 94C28 76 16 58 20 40c4-16 56-16 60 0 4 18-8 36-30 54z', '#e11d48') + P('M50 30c-6-12-20-16-32-10 8 4 12 10 14 16-8-2-14 2-18 8 12 4 26 0 36-8 10 8 24 12 36 8-4-6-10-10-18-8 2-6 6-12 14-16-12-6-26-2-32 10z', '#16a34a') + [[38, 52], [58, 48], [48, 66], [66, 64], [34, 70]].map(([x, y]) => EL(x, y, 3, 5, '#fecdd3')).join('')],
['abacaxi', 'Abacaxi', 'Comida', EL(50, 62, 28, 34, '#facc15') + S('M30 40l40 44M70 40L30 84M24 62h52M50 28v68', '#ca8a04', 4) + P('M50 30C44 16 34 8 22 8c4 10 12 18 22 20C40 16 42 6 50 0c8 6 10 16 6 28 10-2 18-10 22-20-12 0-22 8-28 22z', '#16a34a')],
['melancia', 'Melancia', 'Comida', P('M8 34a46 46 0 0084 0z', '#16a34a') + P('M16 34a38 38 0 0068 0z', '#f8fafc') + P('M22 34a32 32 0 0056 0z', '#f43f5e') + [[38, 48], [56, 44], [48, 62], [66, 56]].map(([x, y]) => EL(x, y, 3, 5, '#1c1917')).join('')],
['pipoca', 'Pipoca', 'Comida', P('M28 44h44l-6 50H34z', '#f8fafc') + S('M40 46l3 46M60 46l-3 46', '#dc2626', 9) + C(32, 36, 14, '#fef3c7') + C(50, 28, 16, '#fff7ed') + C(68, 36, 14, '#fef3c7') + C(42, 42, 12, '#fde68a') + C(60, 42, 12, '#fde68a')],
['rosquinha', 'Rosquinha', 'Comida', C(50, 52, 40, '#d6a86c') + P('M18 44c10-18 54-20 64-2 6 12-8 18-16 12-6 10-20 8-24-2-8 8-24 2-24-8z', '#ec4899') + C(50, 52, 13, '#ffffff') + S('M30 36l8 4M58 30l8-4M70 48l8 2M34 66l-8 4M62 70l6 6', '#fde047', 5)],
['croissant', 'Croissant', 'Comida', P('M14 70c-8-22 10-44 36-44 26 0 44 22 36 44-10-10-22-14-36-14S24 60 14 70z', '#d97706') + S('M32 34q-6 16 2 30M68 34q6 16-2 30M50 28v34', '#92400e', 5)],
['cenoura', 'Cenoura', 'Comida', G(P('M38 34h28l-8 58c-1 6-10 6-12 0z', '#f97316') + S('M42 52h16M45 68h12', '#c2410c', 4.5) + P('M52 34C46 20 36 12 24 12c4 10 12 18 24 20C44 20 46 8 54 2c6 8 6 20 0 30 8-8 20-10 30-4-6 8-18 12-32 6z', '#22c55e'), 'rotate(18 50 50)')],
/* --- Viagem e tecnologia --- */
['aviao', 'Avião', 'Viagem e tecnologia', P('M50 4l8 34 36 18v12L58 58v24l12 10v8L50 94 30 100v-8l12-10V58L6 68V56l36-18z', '#38bdf8')],
['trem', 'Trem', 'Viagem e tecnologia', R(24, 12, 52, 58, '#2563eb', 14) + R(32, 22, 36, 24, '#bae6fd', 6) + C(36, 58, 6, '#fde047') + C(64, 58, 6, '#fde047') + S('M32 78L18 96M68 78l14 18M26 88h48', '#475569', 6)],
['carro', 'Carro', 'Viagem e tecnologia', P('M14 66l8-24c2-6 8-10 16-10h24c8 0 14 4 18 12l6 14c6 2 8 6 8 12v10H6V72c0-4 4-6 8-6z', '#dc2626') + P('M30 44l-4 14h22V44zM54 44v14h24l-6-14z', '#bae6fd') + C(28, 80, 11, '#1e293b') + C(72, 80, 11, '#1e293b') + C(28, 80, 5, '#e2e8f0') + C(72, 80, 5, '#e2e8f0')],
['robo', 'Robô', 'Viagem e tecnologia', S('M50 18V8', '#475569', 6) + C(50, 8, 6, '#f59e0b') + R(20, 20, 60, 44, '#94a3b8', 12) + C(38, 40, 7, '#22d3ee') + C(62, 40, 7, '#22d3ee') + R(38, 54, 24, 6, '#334155', 3) + R(30, 68, 40, 24, '#64748b', 8) + C(50, 80, 7, '#f43f5e') + S('M20 44H8M80 44h12', '#475569', 8)],
['controle-jogo', 'Controle de jogo', 'Viagem e tecnologia', P('M26 34h48c12 0 20 12 22 30 1 12-12 18-22 10L62 64H38L26 74c-10 8-23 2-22-10 2-18 10-30 22-30z', '#334155') + S('M28 46v16M20 54h16', '#f8fafc', 7) + C(68, 48, 5, '#f43f5e') + C(78, 58, 5, '#facc15') + C(58, 58, 5, '#22c55e')],
['camera', 'Câmera fotográfica', 'Viagem e tecnologia', R(10, 30, 80, 52, '#334155', 10) + R(36, 18, 28, 14, '#475569', 5) + C(50, 56, 19, '#1e293b') + C(50, 56, 12, '#38bdf8') + C(44, 50, 4, '#e0f2fe') + C(78, 40, 4, '#f43f5e')],
['celular', 'Celular', 'Viagem e tecnologia', R(30, 6, 40, 88, '#1e293b', 10) + R(36, 16, 28, 58, '#38bdf8', 4) + C(50, 84, 4, '#e2e8f0') + estrela(50, 42, 13, 5.5, 5, '#fde047')],
['mala', 'Mala de viagem', 'Viagem e tecnologia', R(18, 30, 64, 58, '#b45309', 10) + S('M38 30v-8a12 12 0 0124 0v8', '#7c2d12', 7) + R(18, 52, 64, 10, '#92400e') + R(42, 48, 16, 18, '#facc15', 4) + C(32, 92, 6, '#1e293b') + C(68, 92, 6, '#1e293b')],
['pin-mapa', 'Pin de mapa', 'Viagem e tecnologia', P('M50 96C28 70 18 54 18 38a32 32 0 0164 0c0 16-10 32-32 58z', '#e11d48') + C(50, 38, 15, '#ffffff') + estrela(50, 38, 10, 4.2, 5, '#f59e0b')],
['bussola', 'Bússola', 'Viagem e tecnologia', C(50, 52, 42, '#f8fafc') + ANEL(50, 52, 42, '#b45309', 7) + P('M50 20l10 32-10-6-10 6z', '#dc2626') + P('M50 84L40 52l10 6 10-6z', '#334155') + C(50, 52, 6, '#b45309') + TX('N', 50, 16, 13, '#7c2d12')],
['farol', 'Farol', 'Viagem e tecnologia', P('M40 94l6-58h8l6 58z', '#f8fafc') + P('M43 66l14 0 2 14H41zM45 42h10l1 12H44z', '#dc2626') + R(40, 24, 20, 14, '#fde047', 3) + P('M36 24h28l-6-12H42z', '#334155') + P('M62 28l34-12v18zM38 28L4 16v18z', '#fde68a') + S('M8 94q12-8 24 0t24 0 24 0 14 0', '#0284c7', 6)],
['relogio-pulso', 'Relógio de pulso', 'Viagem e tecnologia', R(38, 2, 24, 96, '#7c2d12', 8) + C(50, 50, 32, '#f8fafc') + ANEL(50, 50, 32, '#b45309', 7) + S('M50 50V32M50 50l13 8', '#1e293b', 6)],
);

const PERS_EMBLEMAS = EMB.map(([id, nome, categoria, svg]) =>
  ({ id: 'em-' + id, nome, categoria, svg }));
const embPorId = Object.fromEntries(PERS_EMBLEMAS.map(e => [e.id, e]));

/* ================================================================
   ADESIVOS (>=100 novos). Mesmo formato de svg dos emblemas, entao
   entram no FIG igual e ap.ades continua [{e, x, y}] (ver integracao
   para tamanho/girar opcionais s e r, ignorados por versao antiga).
   ================================================================ */
/* carinha: olhos e boca sao trechos svg, fundo e a cor do rosto */
const carinha = (olhos, boca, fundo = '#fde047', extra = '') =>
  C(50, 50, 44, fundo) + ANEL(50, 50, 44, '#ffffff', 5) + olhos + boca + extra;
const olhosPonto = C(36, 44, 4.6, '#1c1917') + C(64, 44, 4.6, '#1c1917');
const bochecha = C(26, 60, 7, '#f9a8d4') + C(74, 60, 7, '#f9a8d4');
/* balao de fala com texto curto (sem emoji, texto de verdade) */
const balaoFala = (texto, fundo, corTexto = '#ffffff', rabo = 'M34 78l-8 18 26-12z') =>
  P(rabo, fundo) + R(8, 14, 84, 66, fundo, 18) +
  TX(texto, 50, texto.length > 7 ? 54 : 58, texto.length > 9 ? 17 : texto.length > 6 ? 20 : 25, corTexto);
/* selo serrilhado com um simbolo no meio */
const selo = (simbolo, fundo, anel = '#ffffff') =>
  estrela(50, 50, 48, 41, 16, fundo) + C(50, 50, 33, anel) + simbolo;
/* molduras para reaproveitar um emblema como adesivo */
const MOLDURAS_ADESIVO = {
  selo: (inner, cor) => estrela(50, 50, 49, 42, 18, cor) + C(50, 50, 38, '#ffffff') + G(inner, 'translate(16 16) scale(.68)'),
  circulo: (inner, cor) => C(50, 50, 48, cor) + C(50, 50, 41, '#ffffff') + G(inner, 'translate(17 17) scale(.66)'),
  etiqueta: (inner, cor) => R(6, 14, 88, 72, cor, 16) + R(13, 21, 74, 58, '#ffffff', 12) + C(20, 28, 5, cor) + G(inner, 'translate(21 21) scale(.58)'),
  balao: (inner, cor) => P('M32 80l-8 18 28-12z', cor) + R(8, 8, 84, 76, cor, 20) + R(15, 15, 70, 62, '#ffffff', 15) + G(inner, 'translate(21 16) scale(.58)'),
};
const ADES = [
/* --- Carinhas --- */
['carinha-feliz', 'Carinha feliz', 'Carinhas', carinha(olhosPonto, S('M34 62q16 14 32 0', '#1c1917', 6), '#fde047', bochecha)],
['carinha-piscando', 'Carinha piscando', 'Carinhas', carinha(C(36, 44, 4.6, '#1c1917') + S('M56 44h16', '#1c1917', 6), S('M34 62q16 16 34 2', '#1c1917', 6), '#fde047', bochecha)],
['carinha-apaixonada', 'Carinha apaixonada', 'Carinhas', carinha(coracao('#e11d48', 36, 44, .34) + coracao('#e11d48', 64, 44, .34), S('M38 66q12 10 24 0', '#1c1917', 6), '#fbcfe8', bochecha)],
['carinha-surpresa', 'Carinha surpresa', 'Carinhas', carinha(C(36, 42, 6, '#1c1917') + C(64, 42, 6, '#1c1917'), EL(50, 68, 9, 12, '#7c2d12'), '#fde68a')],
['carinha-sonolenta', 'Carinha sonolenta', 'Carinhas', carinha(S('M28 44q8 7 16 0M56 44q8 7 16 0', '#1c1917', 6), EL(50, 68, 7, 5, '#b45309'), '#c7d2fe', TX('z', 82, 26, 26, '#4338ca') + TX('z', 70, 40, 18, '#6366f1'))],
['carinha-rindo', 'Carinha rindo', 'Carinhas', carinha(S('M28 46q8-9 16 0M56 46q8-9 16 0', '#1c1917', 6), P('M30 60h40c0 16-10 24-20 24S30 76 30 60z', '#7c2d12') + R(34, 60, 32, 8, '#ffffff', 3), '#fde047', bochecha)],
['carinha-pensando', 'Carinha pensando', 'Carinhas', carinha(C(38, 40, 4.6, '#1c1917') + C(64, 40, 4.6, '#1c1917') + S('M28 30q10-6 18-2M56 26q10-4 16 2', '#1c1917', 5), S('M40 70h22', '#1c1917', 6), '#fde68a', C(72, 78, 11, '#fbbf24'))],
['carinha-oculos-sol', 'Carinha de óculos de sol', 'Carinhas', carinha(R(16, 34, 30, 18, '#111827', 8) + R(54, 34, 30, 18, '#111827', 8) + S('M46 40h8', '#111827', 6), S('M36 68q14 10 28 0', '#1c1917', 6), '#fbbf24')],
['carinha-determinada', 'Carinha determinada', 'Carinhas', carinha(S('M27 34l17 8M73 34L56 42', '#1c1917', 6) + olhosPonto, S('M36 72q14-8 28 0', '#1c1917', 6), '#fdba74')],
['carinha-aliviada', 'Carinha aliviada', 'Carinhas', carinha(S('M28 42q8 8 16 0M56 42q8 8 16 0', '#1c1917', 6), S('M36 64q14 12 28 0', '#1c1917', 6), '#bbf7d0', bochecha)],
/* --- Baloes de fala --- */
['fala-foco', 'Balão: Foco!', 'Balões de fala', balaoFala('Foco!', '#2563eb')],
['fala-fe', 'Balão: Fé', 'Balões de fala', balaoFala('Fé', '#b45309')],
['fala-amem', 'Balão: Amém', 'Balões de fala', balaoFala('Amém', '#7c2d12')],
['fala-bora', 'Balão: Bora!', 'Balões de fala', balaoFala('Bora!', '#16a34a')],
['fala-top', 'Balão: Top!', 'Balões de fala', balaoFala('Top!', '#db2777')],
['fala-nota10', 'Balão: Nota 10', 'Balões de fala', balaoFala('Nota 10', '#dc2626')],
['fala-revisar', 'Balão: Revisar', 'Balões de fala', balaoFala('Revisar', '#7c3aed')],
['fala-feito', 'Balão: Feito!', 'Balões de fala', balaoFala('Feito!', '#0f766e')],
['fala-calma', 'Balão: Calma', 'Balões de fala', balaoFala('Calma', '#0891b2')],
['fala-respira', 'Balão: Respira', 'Balões de fala', balaoFala('Respira', '#65a30d')],
['fala-consegue', 'Balão: Você consegue', 'Balões de fala', balaoFala('Você consegue', '#ea580c')],
['fala-bom-estudo', 'Balão: Bom estudo', 'Balões de fala', balaoFala('Bom estudo', '#4338ca')],
/* --- Selos de merito --- */
['selo-aprovado', 'Selo aprovado', 'Selos de mérito', selo(S('M34 52l12 12 22-26', '#16a34a', 10), '#16a34a')],
['selo-estrela', 'Selo estrela', 'Selos de mérito', selo(estrela(50, 50, 24, 10, 5, '#f59e0b'), '#f59e0b')],
['selo-coracao', 'Selo coração', 'Selos de mérito', selo(coracao('#e11d48', 50, 52, .62), '#e11d48')],
['selo-raio', 'Selo raio', 'Selos de mérito', selo(P('M56 24L32 56h16l-6 22 26-34H50z', '#eab308'), '#ca8a04')],
['selo-dez', 'Selo nota dez', 'Selos de mérito', selo(TX('10', 50, 64, 34, '#dc2626'), '#dc2626')],
['selo-mais', 'Selo A mais', 'Selos de mérito', selo(TX('A+', 50, 64, 32, '#2563eb'), '#2563eb')],
['selo-livro', 'Selo do livro', 'Selos de mérito', selo(P('M50 38c-7-6-16-7-22-5v34c6-2 15-1 22 5 7-6 16-7 22-5V33c-6-2-15-1-22 5z', '#7c3aed') + S('M50 38v34', '#ffffff', 4), '#7c3aed')],
['selo-meta', 'Selo meta batida', 'Selos de mérito', selo(C(50, 50, 24, '#ffffff') + ANEL(50, 50, 19, '#dc2626', 8) + C(50, 50, 8, '#dc2626'), '#0f766e')],
['selo-parabens', 'Selo parabéns', 'Selos de mérito', selo(TX('Parabéns', 50, 58, 17, '#db2777'), '#db2777')],
['selo-campeao', 'Selo campeão', 'Selos de mérito', selo(P('M36 32h28v12c0 14-28 14-28 0zM45 56h10v12H45zM36 68h28v8H36z', '#f59e0b'), '#b45309')],
/* --- Objetos --- */
['caneca-cha', 'Caneca de chá', 'Objetos', P('M18 34h52v30c0 20-52 20-52 0z', '#db2777') + S('M70 40c20-2 20 26-2 24', '#db2777', 8) + S('M34 12q6 8 0 16M52 12q6 8 0 16', '#94a3b8', 5) + coracao('#ffffff', 44, 52, .4)],
['garrafa-agua', 'Garrafa de água', 'Objetos', R(42, 6, 16, 12, '#2563eb', 4) + P('M40 18h20l8 16v52a10 10 0 01-10 10H42a10 10 0 01-10-10V34z', '#38bdf8') + P('M32 58h36v28a10 10 0 01-10 10H42a10 10 0 01-10-10z', '#0284c7') + C(44, 74, 4, '#bae6fd') + C(56, 84, 3, '#bae6fd')],
['guarda-chuva', 'Guarda-chuva', 'Objetos', P('M6 52a44 44 0 0188 0c-8-8-16-8-22 0-6-8-16-8-22 0-6-8-14-8-22 0-6-8-14-8-22 0z', '#dc2626') + S('M50 10v62q0 16-16 14', '#7c2d12', 7)],
['oculos-sol', 'Óculos de sol', 'Objetos', R(8, 36, 36, 26, '#111827', 12) + R(56, 36, 36, 26, '#111827', 12) + S('M44 44h12M8 42L2 30M92 42l6-12', '#111827', 7) + S('M16 56l14-14M64 56l14-14', '#38bdf8', 5)],
['bone', 'Boné', 'Objetos', P('M18 62c0-26 14-40 32-40s32 14 32 40z', '#2563eb') + P('M10 62h80c6 0 8 10 2 14H16c-8 0-12-8-6-14z', '#1d4ed8') + C(50, 22, 6, '#f59e0b') + estrela(50, 48, 12, 5, 5, '#fde047')],
['tenis', 'Tênis', 'Objetos', P('M8 70c16-2 26-10 34-26l10 10c12 6 24 8 40 8v14H8z', '#7c3aed') + R(8, 76, 84, 10, '#f8fafc', 4) + S('M38 52l12 8M46 42l12 8', '#ffffff', 5)],
['despertador', 'Despertador', 'Objetos', C(50, 56, 34, '#f8fafc') + ANEL(50, 56, 34, '#dc2626', 8) + C(24, 22, 13, '#f59e0b') + C(76, 22, 13, '#f59e0b') + S('M50 56V38M50 56l13 8M34 88l-8 10M66 88l8 10', '#1e293b', 6)],
['chave-sorte', 'Chave da sorte', 'Objetos', ANEL(32, 32, 19, '#f59e0b', 10) + S('M45 45l38 38M70 70l14-4M80 80l12-2', '#f59e0b', 11)],
['cadeado', 'Cadeado', 'Objetos', S('M32 46V32a18 18 0 0136 0v14', '#64748b', 10) + R(20, 44, 60, 46, '#f59e0b', 10) + C(50, 62, 8, '#7c2d12') + R(46, 62, 8, 14, '#7c2d12', 4)],
['ferradura', 'Ferradura da sorte', 'Objetos', S('M28 88V48a22 22 0 0144 0v40', '#64748b', 16) + [30, 50, 70].map(x => C(x, x == 50 ? 26 : 40, 4, '#e2e8f0')).join('') + C(28, 74, 4, '#e2e8f0') + C(72, 74, 4, '#e2e8f0')],
['dado', 'Dado', 'Objetos', R(14, 14, 72, 72, '#f8fafc', 14) + ANEL(50, 50, 36, '#cbd5e1', 3) + [[32, 32], [68, 32], [50, 50], [32, 68], [68, 68]].map(([x, y]) => C(x, y, 8, '#1e293b')).join('')],
['carta-as', 'Carta ás', 'Objetos', R(26, 8, 48, 84, '#ffffff', 8) + TX('A', 38, 30, 20, '#dc2626') + coracao('#dc2626', 50, 56, .62)],
['pipa', 'Pipa', 'Objetos', P('M50 6l30 34-30 34L20 40z', '#f43f5e') + P('M50 6l30 34H50zM50 74L20 40h30z', '#38bdf8') + S('M50 74q-6 12 4 20', '#475569', 4) + P('M46 84l12 4-10 8z', '#f59e0b')],
['catavento', 'Catavento', 'Objetos', [0, 90, 180, 270].map(a => G(P('M50 50L50 8c14 6 20 20 14 34z', ['#f43f5e', '#f59e0b', '#22c55e', '#38bdf8'][a / 90]), `rotate(${a} 50 50)`)).join('') + C(50, 50, 8, '#ffffff') + S('M50 58v40', '#92400e', 6)],
['bolo-aniversario', 'Bolo de aniversário', 'Objetos', R(16, 56, 68, 34, '#f9a8d4', 6) + R(24, 38, 52, 22, '#fbcfe8', 6) + S('M16 66q9 10 17 0t17 0 17 0 17 0', '#ffffff', 7) + [36, 50, 64].map(x => R(x - 3, 20, 6, 18, '#38bdf8', 2) + EL(x, 14, 5, 8, '#f59e0b')).join('')],
['aviao-papel', 'Avião de papel', 'Objetos', P('M96 14L14 46l34 12 10 34 14-26 24 16z', '#e2e8f0') + P('M96 14L48 58l10 34 14-26z', '#94a3b8') + S('M14 46l34 12 48-44', '#64748b', 4)],
['barco-papel', 'Barco de papel', 'Objetos', P('M50 10l26 44H50zM50 10L24 54h26z', '#f8fafc') + P('M8 58h84l-14 26H24z', '#38bdf8') + S('M8 58h84', '#0284c7', 5)],
['lanterna', 'Lanterna', 'Objetos', R(38, 8, 24, 14, '#475569', 5) + P('M32 24h36l8 20v40a10 10 0 01-10 10H34a10 10 0 01-10-10V44z', '#f59e0b') + C(50, 62, 17, '#fef3c7') + EL(50, 62, 7, 11, '#f97316')],
/* --- Natureza e frutas --- */
['banana', 'Banana', 'Natureza e frutas', P('M22 14c-8 40 16 72 58 78C52 78 34 52 36 18c0-8-12-12-14-4z', '#facc15') + S('M30 22c0 30 18 54 42 64', '#ca8a04', 5)],
['uva', 'Uva', 'Natureza e frutas', S('M50 22q2-12 14-16', '#365314', 6) + EL(66, 16, 14, 8, '#22c55e', -24) + [[38, 36], [62, 36], [26, 54], [50, 54], [74, 54], [38, 72], [62, 72], [50, 88]].map(([x, y]) => C(x, y, 14, '#7c3aed')).join('')],
['laranja', 'Laranja', 'Natureza e frutas', C(50, 58, 38, '#f97316') + EL(64, 24, 16, 8, '#22c55e', -28) + S('M50 24v-8', '#365314', 6) + C(38, 48, 4, '#fdba74') + C(60, 68, 4, '#fdba74')],
['limao', 'Limão', 'Natureza e frutas', EL(50, 54, 42, 32, '#fde047', -24) + C(16, 72, 8, '#facc15') + C(84, 36, 8, '#facc15') + EL(62, 22, 14, 7, '#22c55e', -30)],
['pera', 'Pera', 'Natureza e frutas', P('M50 30c8 0 12 8 14 16 12 6 18 16 18 28a32 24 0 01-64 0c0-12 6-22 18-28 2-8 6-16 14-16z', '#84cc16') + S('M50 30q0-14 10-20', '#365314', 6) + EL(68, 18, 14, 7, '#22c55e', -26)],
['cereja', 'Cereja', 'Natureza e frutas', S('M38 58q0-34 30-46M68 66q-2-30 0-54', '#365314', 5) + EL(76, 16, 16, 8, '#22c55e', -24) + C(36, 74, 22, '#dc2626') + C(70, 80, 19, '#b91c1c') + C(29, 66, 6, '#fecaca') + C(63, 73, 5, '#fecaca')],
['kiwi', 'Kiwi', 'Natureza e frutas', C(50, 50, 42, '#65a30d') + C(50, 50, 34, '#a3e635') + C(50, 50, 13, '#ecfccb') + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return EL(n1(50 + 22 * Math.cos(a)), n1(50 + 22 * Math.sin(a)), 3, 5, '#1a2e05', i * 36); }).join('')],
['coco', 'Coco', 'Natureza e frutas', C(50, 58, 38, '#92400e') + EL(50, 34, 26, 12, '#ffffff') + S('M56 30l18-24', '#f43f5e', 9) + C(38, 62, 5, '#451a03') + C(58, 70, 5, '#451a03')],
['folha-outono', 'Folha de outono', 'Natureza e frutas', P('M50 4l8 20 20-10-6 22 22 2-16 16 18 12-24 4 8 22-20-12-6 18h-8l-6-18-20 12 8-22-24-4 18-12-16-16 22-2-6-22 20 10z', '#ea580c') + S('M50 30v62', '#9a3412', 5)],
['sol-sorrindo', 'Sol sorrindo', 'Natureza e frutas', S('M50 4v12M50 84v12M4 50h12M84 50h12M18 18l8 8M74 74l8 8M82 18l-8 8M26 74l-8 8', '#f59e0b', 8) + C(50, 50, 30, '#fde047') + olhosPonto + S('M38 60q12 10 24 0', '#92400e', 5) + bochecha],
['lua-dormindo', 'Lua dormindo', 'Natureza e frutas', P('M66 8a44 44 0 1030 70C52 80 38 40 66 8z', '#fbbf24') + S('M34 46q7 6 14 0', '#92400e', 5) + S('M36 64q8 6 16 2', '#92400e', 5) + TX('z', 84, 30, 24, '#4338ca')],
['nuvem-fofa', 'Nuvem fofa', 'Natureza e frutas', P('M28 76a20 20 0 01-4-40 28 28 0 0152-8 18 18 0 01-2 48z', '#f8fafc') + olhosPonto + S('M40 62q10 8 20 0', '#475569', 5) + bochecha],
['gota-sorrindo', 'Gota sorrindo', 'Natureza e frutas', P('M50 6c14 24 30 40 30 58a30 30 0 01-60 0c0-18 16-34 30-58z', '#38bdf8') + C(40, 64, 4.4, '#0c4a6e') + C(60, 64, 4.4, '#0c4a6e') + S('M40 76q10 8 20 0', '#0c4a6e', 5)],
['chama', 'Chama', 'Natureza e frutas', P('M50 4c10 22 30 34 30 58a30 30 0 01-60 0c0-16 10-26 16-38 2 8 6 12 10 14-2-14 0-24 4-34z', '#f97316') + P('M50 52c6 10 14 14 14 24a14 14 0 01-28 0c0-10 8-14 14-24z', '#fde047')],
['cogumelo-fofo', 'Cogumelo fofo', 'Natureza e frutas', P('M10 52a40 34 0 0180 0z', '#dc2626') + C(34, 34, 8, '#ffffff') + C(62, 28, 6, '#ffffff') + C(70, 44, 5, '#ffffff') + R(36, 52, 28, 36, '#fef3c7', 10) + C(44, 68, 3.4, '#451a03') + C(56, 68, 3.4, '#451a03') + S('M44 78q6 5 12 0', '#451a03', 4)],
['trevo-quatro', 'Trevo de quatro folhas', 'Natureza e frutas', [45, 135, 225, 315].map(a => G(EL(50, 30, 17, 21, '#22c55e'), `rotate(${a} 50 50)`)).join('') + S('M50 54q4 24-8 40', '#166534', 6)],
/* --- Simbolos --- */
['simbolo-check', 'Símbolo de certo', 'Símbolos', C(50, 50, 44, '#16a34a') + S('M30 52l14 14 28-32', '#ffffff', 11)],
['simbolo-xis', 'Símbolo de errado', 'Símbolos', C(50, 50, 44, '#dc2626') + S('M34 34l32 32M66 34L34 66', '#ffffff', 11)],
['simbolo-exclamacao', 'Ponto de exclamação', 'Símbolos', R(42, 8, 16, 56, '#f59e0b', 8) + C(50, 82, 10, '#f59e0b')],
['simbolo-interrogacao', 'Ponto de interrogação', 'Símbolos', TX('?', 50, 84, 88, '#7c3aed')],
['seta-cima', 'Seta para cima', 'Símbolos', P('M50 6l34 38H62v50H38V44H16z', '#16a34a')],
['brilho', 'Brilho de quatro pontas', 'Símbolos', estrela(50, 50, 46, 13, 4, '#facc15') + estrela(78, 22, 16, 5, 4, '#fde047') + estrela(20, 80, 13, 4, 4, '#fde68a')],
['infinito', 'Símbolo do infinito', 'Símbolos', S('M50 50c-14-18-38-14-38 0s24 18 38 0c14-18 38-14 38 0s-24 18-38 0z', '#2563eb', 10)],
['simbolo-pi', 'Símbolo pi', 'Símbolos', TX('π', 50, 78, 84, '#0f766e')],
['simbolo-soma', 'Símbolo de soma', 'Símbolos', R(42, 14, 16, 72, '#db2777', 6) + R(14, 42, 72, 16, '#db2777', 6)],
['simbolo-hashtag', 'Hashtag', 'Símbolos', S('M38 10L30 90M70 10L62 90M14 38h76M10 64h76', '#334155', 10)],
['simbolo-arroba', 'Arroba', 'Símbolos', TX('@', 50, 80, 84, '#ea580c')],
['estrela-cadente', 'Estrela cadente', 'Símbolos', estrela(70, 34, 24, 10, 5, '#facc15') + S('M52 48L14 84M62 56L34 90M44 38L10 58', '#38bdf8', 7)],
];
/* Versoes com moldura: 32 emblemas diferentes, cada um numa moldura
   (selo, circulo, etiqueta ou balao). Sao opcoes reais de escolha e o
   desenho muda de verdade com a moldura, nao e so a cor. */
const COM_MOLDURA = [
  'em-escudo-cruz', 'em-coroa-tres', 'em-biblia-aberta', 'em-mochila',
  'em-girassol', 'em-leao', 'em-medalha', 'em-piano',
  'em-pizza', 'em-aviao', 'em-coruja', 'em-lampada-ideia',
  'em-estrela-belem', 'em-raposa', 'em-bicicleta', 'em-microfone',
  'em-morango', 'em-robo', 'em-escudo-estrela', 'em-capelo',
  'em-tartaruga', 'em-alvo-flecha', 'em-cupcake', 'em-bussola',
  'em-anjo', 'em-abelha', 'em-fone', 'em-melancia',
  'em-camera', 'em-ramo-oliveira', 'em-panda', 'em-cronometro',
];
const CORES_MOLDURA = ['#b91c1c', '#b45309', '#2563eb', '#0f766e', '#db2777', '#7c3aed', '#ea580c', '#0891b2'];
const NOMES_MOLDURA = { selo: 'em selo', circulo: 'em círculo', etiqueta: 'em etiqueta', balao: 'em balão' };
COM_MOLDURA.forEach((id, i) => {
  const emb = embPorId[id], tipo = Object.keys(MOLDURAS_ADESIVO)[i % 4];
  ADES.push([id.slice(3) + '-' + tipo, emb.nome + ' ' + NOMES_MOLDURA[tipo],
    'Com moldura', MOLDURAS_ADESIVO[tipo](emb.svg, CORES_MOLDURA[i % CORES_MOLDURA.length])]);
});
const PERS_ADESIVOS = ADES.map(([id, nome, categoria, svg]) =>
  ({ id: 'ad-' + id, nome, categoria, svg }));

/* ================================================================
   EXTRAS (>=100 somando): capas, molduras, fitas e pautas.
   - capa:    css e o valor de `background` do :before da capa
              (body[data-capa="cp-..."] #grid .livro:before), igual
              as capas que ja existem (listras, bolas, xadrez...).
   - moldura: css sao declaracoes para a capa do caderno (.livro),
              aplicadas com body[data-moldura="mo-..."].
   - fita:    css sao declaracoes da fita/marcador no canto do
              caderno (.art:after), com body[data-fita="fi-..."].
   - pauta:   css e a previa para a galeria; `desenho` traz os
              parametros para o canvas da folha (a pauta de verdade
              e desenhada no canvas, ver integracao.md).
   ================================================================ */
/* Aspas simples + %27: com url("...") a aspa dupla fechava o atributo
   style="..." das miniaturas e 33 capas + 3 fitas ficavam em branco
   no dialogo da pasta (print 29/12). Assim o css vale em qualquer
   contexto: atributo, cssText ou folha de estilos. */
const tile = (inner, tamanho, vb = 24) =>
  `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${vb} ${vb}'>${inner}</svg>`).replace(/'/g, '%27')}') 0 0/${tamanho}px ${tamanho}px`;
const MOTIVOS_CAPA = {
  estrela: c => `<path d='M12 3l2.6 5.6 6 .7-4.4 4.1 1.2 5.9L12 16.4l-5.4 2.9 1.2-5.9L3.4 9.3l6-.7z' fill='${c}'/>`,
  coracao: c => `<path d='M12 20C5 15 3.5 10 6.5 7.5 8.7 5.7 12 7 12 9.6 12 7 15.3 5.7 17.5 7.5 20.5 10 19 15 12 20z' fill='${c}'/>`,
  cruz: c => `<path d='M10 3h4v5h5v4h-5v9h-4v-9H5V8h5z' fill='${c}'/>`,
  folha: c => `<path d='M5 19C4 10 10 4 20 4c0 10-6 16-15 15z' fill='${c}'/>`,
  lua: c => `<path d='M15 3a9 9 0 108 12C17 15 14 9 15 3z' fill='${c}'/>`,
  raio: c => `<path d='M13 2L5 14h5l-2 8 9-13h-6z' fill='${c}'/>`,
  flor: c => `<g fill='${c}'><circle cx='12' cy='6' r='4'/><circle cx='18' cy='11' r='4'/><circle cx='15' cy='18' r='4'/><circle cx='9' cy='18' r='4'/><circle cx='6' cy='11' r='4'/></g>`,
  losango: c => `<path d='M12 2l8 10-8 10L4 12z' fill='${c}'/>`,
  triangulo: c => `<path d='M12 4l9 16H3z' fill='${c}'/>`,
  onda: c => `<path d='M0 12q6-7 12 0t12 0' fill='none' stroke='${c}' stroke-width='2.6'/>`,
  nota: c => `<path d='M10 18V5l10-2v12' fill='none' stroke='${c}' stroke-width='2.4'/><circle cx='7' cy='18' r='3.4' fill='${c}'/><circle cx='17' cy='15' r='3.4' fill='${c}'/>`,
  pata: c => `<g fill='${c}'><ellipse cx='12' cy='16' rx='6' ry='5'/><circle cx='5' cy='10' r='2.8'/><circle cx='9.5' cy='6.5' r='2.8'/><circle cx='14.5' cy='6.5' r='2.8'/><circle cx='19' cy='10' r='2.8'/></g>`,
  coroa: c => `<path d='M3 18l-1-11 6 5 4-8 4 8 6-5-1 11z' fill='${c}'/>`,
  livro: c => `<path d='M12 6C9.5 4 6 3.5 3 4.5v14c3-1 6.5-.5 9 1.5 2.5-2 6-2.5 9-1.5v-14c-3-1-6.5-.5-9 1.5z' fill='${c}'/>`,
  ancora: c => `<path d='M12 3v16M6 8h12M5 14c0 5 3 7 7 7s7-2 7-7M5 14l-2 4M5 14l4 2M19 14l2 4M19 14l-4 2' fill='none' stroke='${c}' stroke-width='2.4' stroke-linecap='round'/>`,
  chave: c => `<circle cx='8' cy='8' r='5' fill='none' stroke='${c}' stroke-width='2.6'/><path d='M12 12l9 9M17 17l3-3M20 20l2-2' stroke='${c}' stroke-width='2.6' stroke-linecap='round'/>`,
};
/* arranjos: grade, alternado (dois motivos desencontrados), grande
   (um desenho grande no meio), faixa (fileira no topo), diagonal */
function capaMotivo(motivo, tamanho, arranjo, cor = '#ffffff59', cor2 = '#ffffff38') {
  const m = MOTIVOS_CAPA[motivo];
  if (arranjo === 'grande') return tile(m(cor), 58).replace('0 0/', 'center 22%/') + ' no-repeat';
  if (arranjo === 'faixa') return tile(m(cor), tamanho).replace(/\/\d+px \d+px$/, `/${tamanho}px ${tamanho}px repeat-x`);
  if (arranjo === 'alternado') {
    const dois = `<g>${m(cor)}</g><g transform='translate(12 12) scale(.62)'>${m(cor2)}</g>`;
    return tile(dois, tamanho * 2, 36);
  }
  if (arranjo === 'diagonal') return tile(`<g transform='rotate(24 12 12)'>${m(cor)}</g>`, tamanho);
  return tile(m(cor), tamanho);
}
const CAPAS = [
  ['estrelas-grade', 'Estrelas em grade', capaMotivo('estrela', 30, 'grade')],
  ['estrelas-alternadas', 'Estrelas alternadas', capaMotivo('estrela', 26, 'alternado')],
  ['estrela-grande', 'Estrela grande no meio', capaMotivo('estrela', 58, 'grande', '#ffe27a')],
  ['coracoes-grade', 'Corações em grade', capaMotivo('coracao', 30, 'grade')],
  ['coracoes-faixa', 'Faixa de corações', capaMotivo('coracao', 26, 'faixa')],
  ['coracao-grande', 'Coração grande no meio', capaMotivo('coracao', 58, 'grande', '#ffd1dc')],
  ['cruzes-grade', 'Cruzes em grade', capaMotivo('cruz', 32, 'grade')],
  ['cruz-grande', 'Cruz grande no meio', capaMotivo('cruz', 58, 'grande', '#ffe27a')],
  ['folhas-diagonal', 'Folhas na diagonal', capaMotivo('folha', 34, 'diagonal')],
  ['folhas-alternadas', 'Folhas alternadas', capaMotivo('folha', 28, 'alternado')],
  ['luas-grade', 'Luas em grade', capaMotivo('lua', 32, 'grade')],
  ['lua-grande', 'Lua grande no meio', capaMotivo('lua', 58, 'grande', '#fde68a')],
  ['raios-diagonal', 'Raios na diagonal', capaMotivo('raio', 30, 'diagonal')],
  ['raios-faixa', 'Faixa de raios', capaMotivo('raio', 24, 'faixa')],
  ['flores-grade', 'Flores em grade', capaMotivo('flor', 32, 'grade')],
  ['flores-alternadas', 'Flores alternadas', capaMotivo('flor', 26, 'alternado')],
  ['losangos-grade', 'Losangos em grade', capaMotivo('losango', 26, 'grade')],
  ['triangulos-grade', 'Triângulos em grade', capaMotivo('triangulo', 28, 'grade')],
  ['ondas-fileiras', 'Ondas em fileiras', capaMotivo('onda', 36, 'grade')],
  ['notas-grade', 'Notas musicais em grade', capaMotivo('nota', 34, 'grade')],
  ['patas-grade', 'Patinhas em grade', capaMotivo('pata', 34, 'grade')],
  ['patas-alternadas', 'Patinhas alternadas', capaMotivo('pata', 28, 'alternado')],
  ['coroas-faixa', 'Faixa de coroas', capaMotivo('coroa', 30, 'faixa')],
  ['coroa-grande', 'Coroa grande no meio', capaMotivo('coroa', 58, 'grande', '#ffe27a')],
  ['livros-grade', 'Livros em grade', capaMotivo('livro', 34, 'grade')],
  ['ancoras-grade', 'Âncoras em grade', capaMotivo('ancora', 34, 'grade')],
  ['chaves-diagonal', 'Chaves na diagonal', capaMotivo('chave', 32, 'diagonal')],
  ['listras-finas-verticais', 'Listras finas verticais', 'repeating-linear-gradient(90deg,#ffffff30 0 3px,transparent 3px 11px)'],
  ['listras-largas-horizontais', 'Listras largas horizontais', 'repeating-linear-gradient(0deg,#ffffff40 0 12px,transparent 12px 26px)'],
  ['listras-duplas-diagonal', 'Listras duplas na diagonal', 'repeating-linear-gradient(45deg,#ffffff2e 0 5px,transparent 5px 10px,#ffffff18 10px 13px,transparent 13px 24px)'],
  ['faixas-arco-iris', 'Faixas coloridas', 'linear-gradient(180deg,#f43f5e66 0 16%,#f59e0b66 16% 33%,#facc1566 33% 50%,#22c55e66 50% 66%,#38bdf866 66% 83%,#a78bfa66 83%)'],
  ['raios-de-sol', 'Raios de sol', 'repeating-conic-gradient(from -90deg at 50% 30%,#ffffff30 0 10deg,transparent 10deg 24deg)'],
  ['xadrez-grande', 'Xadrez grande', 'repeating-linear-gradient(0deg,#ffffff42 0 18px,transparent 18px 36px),repeating-linear-gradient(90deg,#ffffff42 0 18px,transparent 18px 36px)'],
  ['bolas-grandes', 'Bolas grandes', 'radial-gradient(#ffffff4d 30%,transparent 33%) 0 0/34px 34px'],
  ['grade-caderno', 'Grade de caderno', 'repeating-linear-gradient(0deg,#ffffff2b 0 1.5px,transparent 1.5px 18px),repeating-linear-gradient(90deg,#ffffff2b 0 1.5px,transparent 1.5px 18px)'],
  ['confete', 'Confete', tile("<path d='M4 6l6 2' stroke='#f9a8d4' stroke-width='3'/><path d='M15 14l5 4' stroke='#7dd3fc' stroke-width='3'/><circle cx='18' cy='6' r='2.6' fill='#fde047'/><circle cx='7' cy='18' r='2.6' fill='#86efac'/>", 44)],
  ['tijolos', 'Tijolos', tile("<path d='M0 8h24M0 16h24M12 0v8M6 8v8M18 8v8M12 16v8' stroke='#ffffff40' stroke-width='2'/>", 36)],
  ['escamas', 'Escamas', tile("<path d='M0 12a12 12 0 0024 0M-12 24a12 12 0 0024 0M12 24a12 12 0 0024 0' fill='none' stroke='#ffffff45' stroke-width='2.4'/>", 36)],
  ['colmeia', 'Colmeia', tile("<path d='M8 2h8l4 7-4 7H8L4 9zM20 14h8l4 7-4 7h-8l-4-7zM-4 14h8l4 7-4 7H-4l-4-7z' fill='none' stroke='#ffffff45' stroke-width='2'/>", 40, 32)],
  ['zigue-zague', 'Zigue-zague', tile("<path d='M0 16l6-9 6 9 6-9 6 9' fill='none' stroke='#ffffff50' stroke-width='2.8'/>", 36)],
  ['montanhas-capa', 'Montanhas na base', tile("<path d='M0 24L14 8l9 10 8-13 17 19z' fill='#00000038'/>", 72, 48).replace('0 0/', 'bottom/') + ' repeat-x'],
  ['ondas-camadas', 'Ondas em camadas', 'radial-gradient(circle at 50% 120%,#ffffff38 32%,transparent 33%),radial-gradient(circle at 50% 135%,#ffffff2b 42%,transparent 43%),radial-gradient(circle at 50% 150%,#ffffff1f 52%,transparent 53%)'],
];
const MOLDURAS = [
  ['dourada-dupla', 'Moldura dourada dupla', 'outline:3px double #d4a017;outline-offset:-7px'],
  ['prateada-fina', 'Moldura prateada fina', 'outline:1.5px solid #c0c8d4;outline-offset:-5px;box-shadow:inset 0 0 0 4px #ffffff40'],
  ['tracejada-branca', 'Moldura tracejada branca', 'outline:2.5px dashed #ffffffb3;outline-offset:-8px'],
  ['pontilhada', 'Moldura pontilhada', 'outline:3px dotted #ffffffb3;outline-offset:-8px'],
  ['neon-azul', 'Moldura neon azul', 'box-shadow:inset 0 0 0 2.5px #38bdf8,0 0 14px #38bdf8aa'],
  ['neon-rosa', 'Moldura neon rosa', 'outline:2.5px dashed #f472b6;outline-offset:-8px;box-shadow:0 0 14px #f472b6aa'],
  ['neon-verde', 'Moldura neon verde', 'box-shadow:inset 0 0 0 2px #4ade80,inset 0 0 16px #4ade8088,0 0 10px #4ade80aa'],
  ['sombra-dura', 'Sombra dura', 'box-shadow:6px 6px 0 #00000055'],
  ['sombra-suave', 'Sombra suave e funda', 'box-shadow:0 14px 24px #00000059'],
  ['relevo', 'Relevo de capa dura', 'box-shadow:inset 0 2px 3px #ffffff80,inset 0 -4px 6px #00000055,0 5px 12px #00000040'],
  ['couro', 'Borda de couro', 'box-shadow:inset 0 0 0 4px #7c2d12,inset 0 0 0 6px #a16207'],
  ['madeira', 'Borda de madeira', 'box-shadow:inset 0 0 0 5px #92400e,inset 0 0 0 7px #d6a86c'],
  ['metal', 'Borda de metal', 'box-shadow:inset 0 0 0 3px #94a3b8,inset 0 0 0 5px #e2e8f0,inset 0 0 0 7px #64748b'],
  ['vidro', 'Borda de vidro', 'box-shadow:inset 0 0 0 2px #ffffff99,inset 0 0 18px #ffffff55'],
  ['cantos-dourados', 'Cantos dourados', 'box-shadow:inset 4px 4px 0 -1px #d4a017,inset -4px 4px 0 -1px #d4a017,inset 4px -4px 0 -1px #d4a017,inset -4px -4px 0 -1px #d4a017'],
  ['linha-fina', 'Linha fina interna', 'outline:1.5px solid #ffffff80;outline-offset:-6px'],
  ['linha-grossa', 'Linha grossa interna', 'outline:5px solid #00000038;outline-offset:-10px'],
  ['costura', 'Costura de caderno', 'outline:2.5px dashed #00000066;outline-offset:-9px'],
  ['brilho-topo', 'Brilho no topo', 'box-shadow:inset 0 16px 18px -10px #ffffff99'],
  ['vinheta', 'Vinheta escura', 'box-shadow:inset 0 0 26px #00000066'],
  ['moldura-arco-iris', 'Moldura colorida', 'outline:3.5px solid transparent;outline-offset:-8px;background-clip:padding-box;box-shadow:inset 0 0 0 3.5px #f43f5e,inset 0 0 0 7px #f59e0b,inset 0 0 0 10.5px #22c55e'],
  ['moldura-ceu', 'Moldura céu', 'box-shadow:inset 0 0 0 3px #7dd3fc,inset 0 0 0 6px #e0f2fe'],
  ['moldura-floresta', 'Moldura floresta', 'box-shadow:inset 0 0 0 5px #166534,inset 0 0 0 8px #86efac,inset 0 0 0 10px #14532d'],
  ['moldura-noite', 'Moldura noite', 'box-shadow:inset 0 0 0 3px #312e81,inset 0 0 0 6px #a5b4fc,0 0 12px #6366f166'],
  ['sem-borda-redonda', 'Cantos bem redondos', 'border-radius:22px 22px 22px 22px'],
];
const FORMAS_FITA = {
  bandeira: 'polygon(0 0,100% 0,100% 100%,50% 78%,0 100%)',
  seta: 'polygon(0 0,100% 0,100% 72%,50% 100%,0 72%)',
  reta: 'polygon(0 0,100% 0,100% 100%,0 100%)',
  diagonal: 'polygon(0 0,100% 0,78% 100%,0 78%)',
};
const fita = (forma, fundo) => `background:${fundo};clip-path:${FORMAS_FITA[forma]}`;
const FITAS = [
  ['vermelha-bandeira', 'Fita vermelha bandeira', fita('bandeira', 'linear-gradient(180deg,#ef4444,#b91c1c)')],
  ['azul-seta', 'Fita azul seta', fita('seta', 'linear-gradient(180deg,#38bdf8,#2563eb)')],
  ['verde-reta', 'Fita verde reta', fita('reta', 'linear-gradient(180deg,#4ade80,#16a34a)')],
  ['dourada-diagonal', 'Fita dourada diagonal', fita('diagonal', 'linear-gradient(180deg,#fde047,#d97706)')],
  ['listrada-bandeira', 'Fita listrada bandeira', fita('bandeira', 'repeating-linear-gradient(0deg,#dc2626 0 7px,#ffffff 7px 14px)')],
  ['bolinhas-seta', 'Fita de bolinhas seta', fita('seta', 'radial-gradient(#ffffff 26%,transparent 29%) 0 0/13px 13px,#db2777')],
  ['xadrez-reta', 'Fita xadrez reta', fita('reta', 'repeating-linear-gradient(0deg,#00000030 0 8px,transparent 8px 16px),repeating-linear-gradient(90deg,#00000030 0 8px,transparent 8px 16px),#f59e0b')],
  ['degrade-bandeira', 'Fita degradê bandeira', fita('bandeira', 'linear-gradient(135deg,#a78bfa,#ec4899 55%,#f59e0b)')],
  ['degrade-seta', 'Fita degradê seta', fita('seta', 'linear-gradient(90deg,#22d3ee,#22c55e 60%,#a3e635)')],
  ['preta-dourada', 'Fita preta e dourada', fita('bandeira', 'linear-gradient(90deg,#111827 70%,#d4a017 70%)')],
  ['branca-vermelha', 'Fita branca e vermelha', fita('seta', 'linear-gradient(90deg,#f8fafc 62%,#dc2626 62%)')],
  ['roxa-bolinhas', 'Fita roxa de bolinhas', fita('bandeira', 'radial-gradient(#fde047 24%,transparent 27%) 0 0/12px 12px,#7c3aed')],
  ['turquesa-ondas', 'Fita turquesa de ondas', fita('reta', 'repeating-radial-gradient(circle at 50% 0,#ffffff40 0 5px,transparent 5px 11px),#0d9488')],
  ['laranja-listras', 'Fita laranja listrada', fita('diagonal', 'repeating-linear-gradient(45deg,#f97316 0 8px,#fdba74 8px 16px)')],
  ['rosa-coracoes', 'Fita rosa de corações', fita('bandeira', tile(MOTIVOS_CAPA.coracao('#ffffff'), 16) + ',#ec4899')],
  ['azul-estrelas', 'Fita azul de estrelas', fita('seta', tile(MOTIVOS_CAPA.estrela('#fde047'), 16) + ',#1d4ed8')],
  ['verde-folhas', 'Fita verde de folhas', fita('reta', tile(MOTIVOS_CAPA.folha('#bbf7d0'), 16) + ',#15803d')],
  ['marrom-couro', 'Fita marrom couro', fita('bandeira', 'repeating-linear-gradient(0deg,transparent 0 9px,#fde68a88 9px 11px),linear-gradient(180deg,#92400e,#78350f)')],
  ['prata-metal', 'Fita prateada', fita('seta', 'linear-gradient(180deg,#f1f5f9 42%,#64748b 42% 58%,#cbd5e1 58%)')],
  ['arco-iris-fita', 'Fita arco-íris', fita('bandeira', 'linear-gradient(180deg,#f43f5e,#f59e0b,#facc15,#22c55e,#38bdf8,#a78bfa)')],
];
/* pautas: [id, nome, cssPrevia, desenho] - desenho.tipo casa com os
   tipos que traco() ja conhece (pautado, quad, pontos, caligrafia)
   mais os novos propostos (musical, isometrica, margem, pauta-dupla) */
const linha = (espaco, cor) => `repeating-linear-gradient(0deg,transparent 0 ${espaco - 1}px,${cor} ${espaco - 1}px ${espaco}px)`;
const PAUTAS = [
  ['pautado-fino', 'Pautado fino', linha(18, '#7f9fbd88'), { tipo: 'pautado', espaco: 24, cor: '#7f9fbd' }],
  ['pautado-largo', 'Pautado largo', linha(30, '#7f9fbd88'), { tipo: 'pautado', espaco: 44, cor: '#7f9fbd' }],
  ['pautado-azul-fino', 'Pautado azul fino', linha(20, '#2563eb99'), { tipo: 'pautado', espaco: 29, cor: '#2563eb' }],
  ['pautado-verde-largo', 'Pautado verde largo', linha(26, '#16a34a88'), { tipo: 'pautado', espaco: 38, cor: '#16a34a' }],
  ['pautado-rosa-margem', 'Pautado rosa com margem', linha(24, '#ec489988') + ',linear-gradient(90deg,transparent 30px,#ec489999 30px 32px,transparent 32px)', { tipo: 'pautado', espaco: 36, cor: '#ec4899', margem: '#ec4899' }],
  ['pautado-roxo-tracejado', 'Pautado roxo tracejado', linha(24, '#7c3aed99') + ',repeating-linear-gradient(90deg,#ffffff 0 7px,transparent 7px 14px)', { tipo: 'pautado', espaco: 36, cor: '#7c3aed', tracejado: true }],
  ['margem-vermelha', 'Pautado com margem vermelha', linha(22, '#7f9fbd88') + ',linear-gradient(90deg,transparent 34px,#f43f5e99 34px 36px,transparent 36px)', { tipo: 'pautado', espaco: 32, cor: '#7f9fbd', margem: '#f43f5e' }],
  ['margem-azul-dupla', 'Pautado com margem azul dupla', linha(22, '#94a3b888') + ',linear-gradient(90deg,transparent 30px,#2563eb99 30px 32px,transparent 32px 36px,#2563eb66 36px 37px,transparent 37px)', { tipo: 'pautado', espaco: 32, cor: '#94a3b8', margem: '#2563eb', margemDupla: true }],
  ['quad-fino', 'Quadriculado fino', linha(14, '#7f9fbd77') + ',' + linha(14, '#7f9fbd77').replace('0deg', '90deg'), { tipo: 'quad', espaco: 18, cor: '#7f9fbd' }],
  ['quad-medio', 'Quadriculado médio', linha(22, '#7f9fbd88') + ',' + linha(22, '#7f9fbd88').replace('0deg', '90deg'), { tipo: 'quad', espaco: 32, cor: '#7f9fbd' }],
  ['quad-grande', 'Quadriculado grande', linha(36, '#7f9fbd88') + ',' + linha(36, '#7f9fbd88').replace('0deg', '90deg'), { tipo: 'quad', espaco: 52, cor: '#7f9fbd' }],
  ['quad-verde-largo', 'Quadriculado verde largo', linha(30, '#16a34a77') + ',' + linha(30, '#16a34a77').replace('0deg', '90deg'), { tipo: 'quad', espaco: 44, cor: '#16a34a' }],
  ['pontos-finos', 'Pontilhado fino', 'radial-gradient(#64748b99 1.4px,transparent 1.6px) 0 0/16px 16px', { tipo: 'pontos', espaco: 20, cor: '#64748b' }],
  ['pontos-largos', 'Pontilhado largo', 'radial-gradient(#64748b99 1.8px,transparent 2px) 0 0/28px 28px', { tipo: 'pontos', espaco: 40, cor: '#64748b' }],
  ['pontos-azul', 'Pontilhado azul', 'radial-gradient(#2563eb99 1.6px,transparent 1.8px) 0 0/22px 22px', { tipo: 'pontos', espaco: 30, cor: '#2563eb' }],
  ['caligrafia-classica', 'Caligrafia clássica', linha(34, '#7f9fbd88') + ',' + linha(34, '#f43f5e55').replace('transparent 0 33px', 'transparent 0 18px').replace('#f43f5e55 33px 34px', '#f43f5e55 18px 19px'), { tipo: 'caligrafia', espaco: 48, cor: '#7f9fbd' }],
  ['caligrafia-larga', 'Caligrafia larga', linha(46, '#7f9fbd88'), { tipo: 'caligrafia', espaco: 64, cor: '#7f9fbd' }],
  ['pauta-dupla', 'Pauta dupla', 'repeating-linear-gradient(0deg,transparent 0 16px,#7f9fbd88 16px 17px,transparent 17px 24px,#7f9fbd88 24px 25px,transparent 25px 44px)', { tipo: 'pauta-dupla', espaco: 44, cor: '#7f9fbd' }],
  ['musical', 'Pauta musical', 'repeating-linear-gradient(0deg,#33415588 0 1.5px,transparent 1.5px 9px,#33415588 9px 10.5px,transparent 10.5px 18px,#33415588 18px 19.5px,transparent 19.5px 27px,#33415588 27px 28.5px,transparent 28.5px 36px,#33415588 36px 37.5px,transparent 37.5px 58px)', { tipo: 'musical', espaco: 58, cor: '#334155' }],
  ['isometrica', 'Grade isométrica', 'repeating-linear-gradient(30deg,#7f9fbd99 0 1.5px,transparent 1.5px 22px),repeating-linear-gradient(150deg,#7f9fbd99 0 1.5px,transparent 1.5px 22px),repeating-linear-gradient(90deg,#7f9fbd99 0 1.5px,transparent 1.5px 22px)', { tipo: 'isometrica', espaco: 26, cor: '#7f9fbd' }],
  ['hexagonal', 'Grade hexagonal', tile("<path d='M12 2l9 5v10l-9 5-9-5V7z' fill='none' stroke='#7f9fbd99' stroke-width='1.6'/>", 30), { tipo: 'hexagonal', espaco: 30, cor: '#7f9fbd' }],
  ['linhas-numeradas', 'Linhas com margem numerável', linha(24, '#94a3b888') + ',linear-gradient(90deg,#f1f5f9 0 30px,transparent 30px)', { tipo: 'pautado', espaco: 34, cor: '#94a3b8', margem: '#cbd5e1' }],
  ['quad-margem', 'Quadriculado com margem', linha(22, '#7f9fbd77') + ',' + linha(22, '#7f9fbd77').replace('0deg', '90deg') + ',linear-gradient(90deg,transparent 34px,#f43f5e99 34px 36px,transparent 36px)', { tipo: 'quad', espaco: 32, cor: '#7f9fbd', margem: '#f43f5e' }],
  ['pontos-margem', 'Pontilhado com margem', 'radial-gradient(#64748b99 1.6px,transparent 1.8px) 0 0/22px 22px,linear-gradient(90deg,transparent 34px,#f43f5e99 34px 36px,transparent 36px)', { tipo: 'pontos', espaco: 30, cor: '#64748b', margem: '#f43f5e' }],
  ['pautado-suave', 'Pautado bem suave', linha(24, '#94a3b8b3'), { tipo: 'pautado', espaco: 34, cor: '#cbd5e1' }],
];
/* bordas neon: espectro completo organizado por familia (28/12 20h29) */
const MOLDURAS_NEON = [
  ['neon-bordo', 'Neon bordô', 'box-shadow:inset 0 0 0 2.5px #9f1239,inset 0 0 14px #9f123988,0 0 14px #9f1239aa', 'Neon · Vermelhos'],
  ['neon-carmim', 'Neon carmim', 'box-shadow:inset 0 0 0 2.5px #e11d48,inset 0 0 14px #e11d4888,0 0 14px #e11d48aa', 'Neon · Vermelhos'],
  ['neon-vermelho-neon', 'Neon vermelho neon', 'box-shadow:inset 0 0 0 2.5px #ff2a2a,inset 0 0 14px #ff2a2a88,0 0 14px #ff2a2aaa', 'Neon · Vermelhos'],
  ['neon-coral-vivo', 'Neon coral vivo', 'box-shadow:inset 0 0 0 2.5px #ff6b4a,inset 0 0 14px #ff6b4a88,0 0 14px #ff6b4aaa', 'Neon · Vermelhos'],
  ['neon-salmao-neon', 'Neon salmão neon', 'box-shadow:inset 0 0 0 2.5px #ff8a70,inset 0 0 14px #ff8a7088,0 0 14px #ff8a70aa', 'Neon · Vermelhos'],
  ['neon-cereja', 'Neon cereja', 'box-shadow:inset 0 0 0 2.5px #d90429,inset 0 0 14px #d9042988,0 0 14px #d90429aa', 'Neon · Vermelhos'],
  ['neon-laranja-neon', 'Neon laranja neon', 'box-shadow:inset 0 0 0 2.5px #ff7b00,inset 0 0 14px #ff7b0088,0 0 14px #ff7b00aa', 'Neon · Laranjas'],
  ['neon-tangerina', 'Neon tangerina', 'box-shadow:inset 0 0 0 2.5px #ff9500,inset 0 0 14px #ff950088,0 0 14px #ff9500aa', 'Neon · Laranjas'],
  ['neon-ambar-neon', 'Neon âmbar neon', 'box-shadow:inset 0 0 0 2.5px #ffb300,inset 0 0 14px #ffb30088,0 0 14px #ffb300aa', 'Neon · Laranjas'],
  ['neon-pessego-neon', 'Neon pêssego neon', 'box-shadow:inset 0 0 0 2.5px #ffb38a,inset 0 0 14px #ffb38a88,0 0 14px #ffb38aaa', 'Neon · Laranjas'],
  ['neon-ferrugem-viva', 'Neon ferrugem viva', 'box-shadow:inset 0 0 0 2.5px #e85d04,inset 0 0 14px #e85d0488,0 0 14px #e85d04aa', 'Neon · Laranjas'],
  ['neon-abobora-neon', 'Neon abóbora neon', 'box-shadow:inset 0 0 0 2.5px #fb8500,inset 0 0 14px #fb850088,0 0 14px #fb8500aa', 'Neon · Laranjas'],
  ['neon-amarelo-neon', 'Neon amarelo neon', 'box-shadow:inset 0 0 0 2.5px #f5d90a,inset 0 0 14px #f5d90a88,0 0 14px #f5d90aaa', 'Neon · Amarelos'],
  ['neon-limao-siciliano', 'Neon limão siciliano', 'box-shadow:inset 0 0 0 2.5px #e4f50a,inset 0 0 14px #e4f50a88,0 0 14px #e4f50aaa', 'Neon · Amarelos'],
  ['neon-dourado-neon', 'Neon dourado neon', 'box-shadow:inset 0 0 0 2.5px #ffd60a,inset 0 0 14px #ffd60a88,0 0 14px #ffd60aaa', 'Neon · Amarelos'],
  ['neon-mostarda-viva', 'Neon mostarda viva', 'box-shadow:inset 0 0 0 2.5px #e0aa00,inset 0 0 14px #e0aa0088,0 0 14px #e0aa00aa', 'Neon · Amarelos'],
  ['neon-baunilha-neon', 'Neon baunilha neon', 'box-shadow:inset 0 0 0 2.5px #fff3b0,inset 0 0 14px #fff3b088,0 0 14px #fff3b0aa', 'Neon · Amarelos'],
  ['neon-sol-neon', 'Neon sol neon', 'box-shadow:inset 0 0 0 2.5px #ffea00,inset 0 0 14px #ffea0088,0 0 14px #ffea00aa', 'Neon · Amarelos'],
  ['neon-verde-neon', 'Neon verde neon', 'box-shadow:inset 0 0 0 2.5px #39ff14,inset 0 0 14px #39ff1488,0 0 14px #39ff14aa', 'Neon · Verdes'],
  ['neon-verde-menta-neon', 'Neon verde menta neon', 'box-shadow:inset 0 0 0 2.5px #00f5a0,inset 0 0 14px #00f5a088,0 0 14px #00f5a0aa', 'Neon · Verdes'],
  ['neon-esmeralda-neon', 'Neon esmeralda neon', 'box-shadow:inset 0 0 0 2.5px #00e676,inset 0 0 14px #00e67688,0 0 14px #00e676aa', 'Neon · Verdes'],
  ['neon-limao-neon', 'Neon limão neon', 'box-shadow:inset 0 0 0 2.5px #a6ff00,inset 0 0 14px #a6ff0088,0 0 14px #a6ff00aa', 'Neon · Verdes'],
  ['neon-verde-agua-neon', 'Neon verde água neon', 'box-shadow:inset 0 0 0 2.5px #00e5c7,inset 0 0 14px #00e5c788,0 0 14px #00e5c7aa', 'Neon · Verdes'],
  ['neon-floresta-neon', 'Neon floresta neon', 'box-shadow:inset 0 0 0 2.5px #00c853,inset 0 0 14px #00c85388,0 0 14px #00c853aa', 'Neon · Verdes'],
  ['neon-azul-neon', 'Neon azul neon', 'box-shadow:inset 0 0 0 2.5px #2979ff,inset 0 0 14px #2979ff88,0 0 14px #2979ffaa', 'Neon · Azuis'],
  ['neon-azul-eletrico', 'Neon azul elétrico', 'box-shadow:inset 0 0 0 2.5px #00b0ff,inset 0 0 14px #00b0ff88,0 0 14px #00b0ffaa', 'Neon · Azuis'],
  ['neon-ciano-neon', 'Neon ciano neon', 'box-shadow:inset 0 0 0 2.5px #00e5ff,inset 0 0 14px #00e5ff88,0 0 14px #00e5ffaa', 'Neon · Azuis'],
  ['neon-turquesa-neon', 'Neon turquesa neon', 'box-shadow:inset 0 0 0 2.5px #1de9b6,inset 0 0 14px #1de9b688,0 0 14px #1de9b6aa', 'Neon · Azuis'],
  ['neon-azul-gelo-neon', 'Neon azul gelo neon', 'box-shadow:inset 0 0 0 2.5px #82b1ff,inset 0 0 14px #82b1ff88,0 0 14px #82b1ffaa', 'Neon · Azuis'],
  ['neon-marinho-neon', 'Neon marinho neon', 'box-shadow:inset 0 0 0 2.5px #304ffe,inset 0 0 14px #304ffe88,0 0 14px #304ffeaa', 'Neon · Azuis'],
  ['neon-roxo-neon', 'Neon roxo neon', 'box-shadow:inset 0 0 0 2.5px #aa00ff,inset 0 0 14px #aa00ff88,0 0 14px #aa00ffaa', 'Neon · Roxos'],
  ['neon-violeta-neon', 'Neon violeta neon', 'box-shadow:inset 0 0 0 2.5px #7c4dff,inset 0 0 14px #7c4dff88,0 0 14px #7c4dffaa', 'Neon · Roxos'],
  ['neon-lilas-neon', 'Neon lilás neon', 'box-shadow:inset 0 0 0 2.5px #b388ff,inset 0 0 14px #b388ff88,0 0 14px #b388ffaa', 'Neon · Roxos'],
  ['neon-uva-neon', 'Neon uva neon', 'box-shadow:inset 0 0 0 2.5px #651fff,inset 0 0 14px #651fff88,0 0 14px #651fffaa', 'Neon · Roxos'],
  ['neon-ametista', 'Neon ametista', 'box-shadow:inset 0 0 0 2.5px #d500f9,inset 0 0 14px #d500f988,0 0 14px #d500f9aa', 'Neon · Roxos'],
  ['neon-lavanda-neon', 'Neon lavanda neon', 'box-shadow:inset 0 0 0 2.5px #ea80fc,inset 0 0 14px #ea80fc88,0 0 14px #ea80fcaa', 'Neon · Roxos'],
  ['neon-rosa-neon', 'Neon rosa neon', 'box-shadow:inset 0 0 0 2.5px #ff2e88,inset 0 0 14px #ff2e8888,0 0 14px #ff2e88aa', 'Neon · Rosas'],
  ['neon-pink-vivo', 'Neon pink vivo', 'box-shadow:inset 0 0 0 2.5px #ff1493,inset 0 0 14px #ff149388,0 0 14px #ff1493aa', 'Neon · Rosas'],
  ['neon-fucsia-neon', 'Neon fúcsia neon', 'box-shadow:inset 0 0 0 2.5px #f500a5,inset 0 0 14px #f500a588,0 0 14px #f500a5aa', 'Neon · Rosas'],
  ['neon-rosa-chiclete', 'Neon rosa chiclete', 'box-shadow:inset 0 0 0 2.5px #ff6ec7,inset 0 0 14px #ff6ec788,0 0 14px #ff6ec7aa', 'Neon · Rosas'],
  ['neon-rosa-bebe-neon', 'Neon rosa bebê neon', 'box-shadow:inset 0 0 0 2.5px #ffb3d9,inset 0 0 14px #ffb3d988,0 0 14px #ffb3d9aa', 'Neon · Rosas'],
  ['neon-magenta-neon', 'Neon magenta neon', 'box-shadow:inset 0 0 0 2.5px #ff00e5,inset 0 0 14px #ff00e588,0 0 14px #ff00e5aa', 'Neon · Rosas'],
  ['neon-branco-neon', 'Neon branco neon', 'box-shadow:inset 0 0 0 2.5px #ffffff,inset 0 0 14px #ffffff88,0 0 14px #ffffffaa', 'Neon · Neutros'],
  ['neon-gelo-neon', 'Neon gelo neon', 'box-shadow:inset 0 0 0 2.5px #e0f7fa,inset 0 0 14px #e0f7fa88,0 0 14px #e0f7faaa', 'Neon · Neutros'],
  ['neon-prata-neon', 'Neon prata neon', 'box-shadow:inset 0 0 0 2.5px #cfd8dc,inset 0 0 14px #cfd8dc88,0 0 14px #cfd8dcaa', 'Neon · Neutros'],
  ['neon-champanhe', 'Neon champanhe', 'box-shadow:inset 0 0 0 2.5px #ffe9b8,inset 0 0 14px #ffe9b888,0 0 14px #ffe9b8aa', 'Neon · Neutros'],
  ['neon-grafite-neon', 'Neon grafite neon', 'box-shadow:inset 0 0 0 2.5px #90a4ae,inset 0 0 14px #90a4ae88,0 0 14px #90a4aeaa', 'Neon · Neutros'],
  ['neon-preto-brilhante', 'Neon preto brilhante', 'box-shadow:inset 0 0 0 2.5px #37474f,inset 0 0 14px #37474f88,0 0 14px #37474faa', 'Neon · Neutros'],
];
const FITAS_NEON = [
  ['neon-vermelhos', 'Fita neon vermelhos', fita('bandeira', 'linear-gradient(180deg,#ff2a2a,#ff2a2a99)'), 'Neon'],
  ['neon-laranjas', 'Fita neon laranjas', fita('bandeira', 'linear-gradient(180deg,#ff7b00,#ff7b0099)'), 'Neon'],
  ['neon-amarelos', 'Fita neon amarelos', fita('bandeira', 'linear-gradient(180deg,#f5d90a,#f5d90a99)'), 'Neon'],
  ['neon-verdes', 'Fita neon verdes', fita('bandeira', 'linear-gradient(180deg,#39ff14,#39ff1499)'), 'Neon'],
  ['neon-azuis', 'Fita neon azuis', fita('bandeira', 'linear-gradient(180deg,#00e5ff,#00e5ff99)'), 'Neon'],
  ['neon-roxos', 'Fita neon roxos', fita('bandeira', 'linear-gradient(180deg,#aa00ff,#aa00ff99)'), 'Neon'],
  ['neon-rosas', 'Fita neon rosas', fita('bandeira', 'linear-gradient(180deg,#ff2e88,#ff2e8899)'), 'Neon'],
  ['neon-neutros', 'Fita neon neutros', fita('bandeira', 'linear-gradient(180deg,#ffffff,#ffffff99)'), 'Neon'],
];
const PERS_EXTRAS = [
  ...CAPAS.map(([id, nome, css]) => ({ id: 'cp-' + id, nome, categoria: 'Capas', tipo: 'capa', css })),
  ...MOLDURAS.map(([id, nome, css]) => ({ id: 'mo-' + id, nome, categoria: 'Clássicas', tipo: 'moldura', css })),
  ...MOLDURAS_NEON.map(([id, nome, css, categoria]) => ({ id: 'mo-' + id, nome, categoria, tipo: 'moldura', css })),
  ...FITAS.map(([id, nome, css]) => ({ id: 'fi-' + id, nome, categoria: 'Fitas e marcadores', tipo: 'fita', css })),
  ...FITAS_NEON.map(([id, nome, css, categoria]) => ({ id: 'fi-' + id, nome, categoria, tipo: 'fita', css })),
  ...PAUTAS.map(([id, nome, css, desenho]) => ({ id: 'pa-' + id, nome, categoria: 'Pautas e folhas', tipo: 'pauta', css, desenho })),
];

/* ---------- ajuda para integrar (opcional, sem efeito colateral) ---------- */
const porId = id => PERS_EMBLEMAS.find(e => e.id === id) ||
  PERS_ADESIVOS.find(e => e.id === id) || PERS_EXTRAS.find(e => e.id === id) || null;
/* Base da miniatura escolhida pelo contraste real do desenho: extrai as
   cores (hex/rgba, com alfa) do css/svg da opcao, mistura cada uma sobre
   a base candidata e fica com a base (escura ou clara) de maior
   contraste. Desenho branco/claro ganha base escura; desenho escuro
   (montanhas, sombra, hashtag...) ganha base clara. Sem cor no desenho
   (so forma, ex.: cantos redondos) cai na base escura. */
function baseContraste(txt) {
  const dec = String(txt || '').replace(/%23/g, '#');
  const cores = [];
  for (const m of dec.matchAll(/#([0-9a-f]{3,8})\b/gi)) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map(c => c + c).join('');
    if (h.length === 6 || h.length === 8)
      cores.push([parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16),
        parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1]);
  }
  for (const m of dec.matchAll(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,/]\s*([\d.]+)%?)?\)/gi))
    cores.push([+m[1], +m[2], +m[3], m[4] === undefined ? 1 : Math.min(1, +m[4] > 1 ? +m[4] / 100 : +m[4])]);
  const lum = ([r, g, b]) => {
    const f = c => { c /= 255; return c <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); };
    return .2126 * f(r) + .7152 * f(g) + .0722 * f(b);
  };
  const contraste = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + .05) / (y + .05);
  };
  const bases = [
    { base: '#1e293b', rgb: [30, 41, 59], grad: 'linear-gradient(150deg,#475569,#1e293b)', fg: '#f8fafc' },
    { base: '#f1f5f9', rgb: [241, 245, 249], grad: 'linear-gradient(150deg,#f8fafc,#cbd5e1)', fg: '#1e293b' },
  ];
  for (const b of bases) {
    b.contraste = 0;
    for (const c of cores) {
      if (c[3] <= .03) continue;
      const mix = c.slice(0, 3).map((v, i) => v * c[3] + b.rgb[i] * (1 - c[3]));
      b.contraste = Math.max(b.contraste, contraste(mix, b.rgb));
    }
  }
  const escolhida = bases[1].contraste > bases[0].contraste ? bases[1] : bases[0];
  return { base: escolhida.base, grad: escolhida.grad, fg: escolhida.fg, contraste: escolhida.contraste };
}
const PERS = {
  baseContraste,
  /* svg completo, igual ao figura(k) do preview */
  figura(id) { const it = porId(id); return it && it.svg ? `<svg class="fig" viewBox="0 0 100 100" aria-hidden="true">${it.svg}</svg>` : ''; },
  /* registra emblemas e adesivos num objeto FIG existente */
  registrarFIG(FIG) {
    for (const e of [...PERS_EMBLEMAS, ...PERS_ADESIVOS]) if (!(e.id in FIG)) FIG[e.id] = e.svg;
    return FIG;
  },
  /* CSS de capas, molduras e fitas (pauta e canvas, nao entra aqui).
     Gerar uma vez e por num <style>: sao regras curtas, uma por item. */
  folhaDeEstilos() {
    const regras = [
      '#grid .art:after{content:"";position:absolute;top:0;right:12%;width:16px;height:44px;pointer-events:none;z-index:3}',
      'body:not([data-fita]) #grid .art:after{display:none}',
    ];
    for (const x of PERS_EXTRAS) {
      if (x.tipo === 'capa') regras.push(`body[data-capa="${x.id}"] #grid .livro:before{background:${x.css}}`);
      else if (x.tipo === 'moldura') regras.push(`body[data-moldura="${x.id}"] #grid .livro{${x.css}}`);
      else if (x.tipo === 'fita') regras.push(`body[data-fita="${x.id}"] #grid .art:after{${x.css}}`);
    }
    return regras.join('\n');
  },
  porId,
};
raiz.PERS_EMBLEMAS = PERS_EMBLEMAS;
raiz.PERS_ADESIVOS = PERS_ADESIVOS;
raiz.PERS_EXTRAS = PERS_EXTRAS;
raiz.PERS = PERS;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PERS_EMBLEMAS, PERS_ADESIVOS, PERS_EXTRAS, PERS };
}
})();
