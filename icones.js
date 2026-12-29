/* Meu Caderno — conjunto de icones da barra de ferramentas (missao icones).
   Linguagem unica: grade 24x24, area util 3..21, traco 1.7 com pontas e
   juncoes arredondadas, detalhe interno no mesmo traco, acento preenchido
   em currentColor com opacidade baixa (profundidade sem poluir) e pontos
   preenchidos so onde sao o significado (laser, mais, alvos).
   Cor: tudo currentColor — herda a cor do botao, logo acompanha tema claro,
   escuro e o degradê do estado selecionado (.on/.pri: branco sobre o
   degradê) sem nenhuma cor fixa. Sem emoji, sem fonte externa, SVG inline.
   Registro extensivel por id: MC_ICONES[id] = {nome, d:[tracos],
   a:[acentos preenchidos], dash:[tracos tracejados], pts:[[x,y,r]]}.
   Para um botao novo: mcRegistrarIcone('id',{nome:'...',d:[...]}) e usar
   mcIcone('id') (ou ic('id'), que delega para ca). Alias em MC_ALIAS. */
(function(){
'use strict';
var n1=function(v){return Math.round(v*10)/10};
var R=function(x,y,w,h,r){return 'M'+n1(x+r)+' '+y+'h'+n1(w-2*r)+'a'+r+' '+r+' 0 0 1 '+r+' '+r+'v'+n1(h-2*r)+'a'+r+' '+r+' 0 0 1-'+r+' '+r+'H'+n1(x+r)+'a'+r+' '+r+' 0 0 1-'+r+'-'+r+'V'+n1(y+r)+'a'+r+' '+r+' 0 0 1 '+r+'-'+r+'Z'};
var C=function(cx,cy,r){return 'M'+cx+' '+n1(cy-r)+'a'+r+' '+r+' 0 1 0 0 '+n1(2*r)+'a'+r+' '+r+' 0 1 0 0-'+n1(2*r)+'Z'};
var I={
/* ---- ferramentas de escrita (grupo Canetas) ---- */
p:{nome:'Caneta',d:['M5 19l1.3-4.3L14.7 6.3a2.3 2.3 0 0 1 3.2 3.2L9.5 18Z','M13.2 7.8l3 3','M17.9 6.1l1.7 1.7a1.25 1.25 0 0 1-1.8 1.8'],a:['M6.3 14.7L9.5 18l-1.6.7-2.2-2.8Z']},
g:{nome:'Lápis',d:['M5 19l1.2-4.2L15.8 5.2a2.12 2.12 0 0 1 3 3L9.2 17.8Z','M14.2 6.8l3 3','M6.2 14.8l3 3'],a:['M5 19l1.2-4.2 3 3Z'],pts:[[5.6,18.4,.95]]},
t:{nome:'Tinteiro',d:['M12 3.2c3.5 3.6 5.8 7.2 5.8 10.4a5.8 5.8 0 0 1-11.6 0c0-3.2 2.3-6.8 5.8-10.4Z','M12 20.4v-7.8'],a:['M12 3.2c-3.5 3.6-5.8 7.2-5.8 10.4a5.8 5.8 0 0 0 5.8 5.8Z'],pts:[[12,11,1.15]]},
h:{nome:'Marcar',d:['M10 13l6.2-8.2a1.7 1.7 0 0 1 2.5.3l.9 1.2a1.7 1.7 0 0 1-.3 2.3L13.4 15','M10 13l-4.2 4.2a1.5 1.5 0 0 0 2.1 2.1L12 15.2'],a:[R(3.6,19.4,13,2,.9)]},
/* ---- borracha e tipos ---- */
z:{nome:'Borracha',d:['M6.6 18.6L4.1 16.1a2 2 0 0 1 0-2.8L12.4 5a2.3 2.3 0 0 1 3.3 0l3.4 3.4a2.3 2.3 0 0 1 0 3.3l-6.1 6.9','M8.4 11.2l6.2 6.2','M4 20.9h16'],a:['M6.6 18.6L4.1 16.1a2 2 0 0 1 0-2.8l2-2 6.5 7.3Z']},
zin:{nome:'Traço inteiro',d:['M6.6 18.6L4.1 16.1a2 2 0 0 1 0-2.8L12.4 5a2.3 2.3 0 0 1 3.3 0l3.4 3.4a2.3 2.3 0 0 1 0 3.3l-6.1 6.9','M8.4 11.2l6.2 6.2'],a:['M6.6 18.6L4.1 16.1a2 2 0 0 1 0-2.8l2-2 6.5 7.3Z',R(3.6,20,16.8,1.7,.8)]},
zpar:{nome:'Só onde encosta',d:['M7.4 17.8L5.2 15.6a1.8 1.8 0 0 1 0-2.5L12.6 5.7a2 2 0 0 1 2.9 0l2.9 2.9a2 2 0 0 1 0 2.9l-5.3 6','M8.4 11.2l1.8 1.8M12.2 15l2.4 2.4'],a:['M7.4 17.8L5.2 15.6a1.8 1.8 0 0 1 0-2.5l1.7-1.7 5.7 6.4Z'],dash:['M3.6 20.9h16.8']},
/* ---- formas ---- */
l:{nome:'Reta',d:['M5.4 18.6L18.6 5.4'],pts:[[5,19,1.55],[19,5,1.55]]},
a:{nome:'Seta',d:['M5 19L18.2 5.8','M10.2 5.2h8.6v8.6'],a:['M18.8 5.2h-6.4l6.4 6.4Z'],pts:[[5,19,1.35]]},
r:{nome:'Retângulo',d:[R(4,5.5,16,13,2.2)],a:[R(7.6,8.6,8.8,6.8,1.4)]},
e:{nome:'Elipse',d:[C(12,12,7.8)],a:[C(12,12,4.4)]},
v:{nome:'Triângulo',d:['M12 4.8L19.9 19a1.05 1.05 0 0 1-.9 1.6H5a1.05 1.05 0 0 1-.9-1.6Z'],a:['M12 10.4l3.9 6.8H8.1Z']},
formas:{nome:'Formas',d:['M8.2 3.8L12.4 11H4Z',R(13.4,13.4,7.2,7.2,1.6),C(7.4,16.8,3.8)],a:['M8.2 3.8L12.4 11H4Z']},
/* ---- escrever ---- */
x:{nome:'Texto',d:['M5.2 6.4V5a1 1 0 0 1 1-1h11.6a1 1 0 0 1 1 1v1.4','M12 4v15.4','M8.6 20h6.8']},
n:{nome:'Nota',d:['M5 4.6A1.6 1.6 0 0 1 6.6 3h10.8A1.6 1.6 0 0 1 19 4.6V14l-5.6 5.6H6.6A1.6 1.6 0 0 1 5 18Z','M19 14h-4.1a1.5 1.5 0 0 0-1.5 1.5v4.1','M8.4 8.4h7.2','M8.4 11.8h4.4'],a:['M19 14h-4.1a1.5 1.5 0 0 0-1.5 1.5v4.1Z']},
f:{nome:'Fita',d:[C(10,12,7),'M16.3 8.4l4.2 1.8v6.6a1.7 1.7 0 0 1-1.7 1.7h-3.1'],a:[C(10,12,2.9)]},
i:{nome:'Conta-gotas',d:['M14.8 4.2a2.45 2.45 0 0 1 3.4 0l1.6 1.6a2.45 2.45 0 0 1 0 3.4l-1.2 1.2','M15.6 6L6.4 15.2 4 20l4.8-2.4L18 8.4','M12.8 8.8l2.4 2.4'],pts:[[18.7,18.7,1.35]]},
/* ---- seleção, mover, laser ---- */
s:{nome:'Selecionar',dash:[R(4.6,4.6,14.8,14.8,2.4)],pts:[[4.6,4.6,1.5],[19.4,4.6,1.5],[4.6,19.4,1.5],[19.4,19.4,1.5]]},
laco:{nome:'Mão livre',dash:['M12.4 4.2c4.6 0 8.2 2.3 8.2 5.4s-3.6 5.4-8.2 5.4-8.2-2.3-8.2-5.4 3.6-5.4 8.2-5.4','M6.8 14.6c-1.8 1.8-1.4 4.6 1.4 5.2'],pts:[[4.2,9.6,1.4]]},
tudo:{nome:'Tudo',d:[R(4,4,16,16,2.6),'M8.4 12.4l2.6 2.6 4.8-5.4']},
m:{nome:'Mover',d:['M12 3.6v16.8','M3.6 12h16.8','M8.7 6.5L12 3.6l3.3 2.9','M8.7 17.5L12 20.4l3.3-2.9','M6.5 8.7L3.6 12l2.9 3.3','M17.5 8.7L20.4 12l-2.9 3.3'],pts:[[12,12,1.3]]},
k:{nome:'Laser',d:['M12 3.4v2.7','M12 17.9v2.7','M3.4 12h2.7','M17.9 12h2.7','M5.9 5.9l1.9 1.9','M16.2 16.2l1.9 1.9','M18.1 5.9l-1.9 1.9','M7.8 16.2l-1.9 1.9'],a:[C(12,12,5)],pts:[[12,12,2.05]]},
/* ---- barra principal / mais / painéis ---- */
pasta:{nome:'Pastas',d:['M3.6 6.4A1.8 1.8 0 0 1 5.4 4.6h4l2.2 2.4h6.8a1.8 1.8 0 0 1 1.8 1.8v8.4a1.8 1.8 0 0 1-1.8 1.8H5.4a1.8 1.8 0 0 1-1.8-1.8Z','M3.6 10h16.6'],a:['M3.6 10h16.6v7.2a1.8 1.8 0 0 1-1.8 1.8H5.4a1.8 1.8 0 0 1-1.8-1.8Z']},
folha:{nome:'Folha',d:['M6 3.6A1.6 1.6 0 0 1 7.6 2h6.2L19 7.2v13.2a1.6 1.6 0 0 1-1.6 1.6H7.6A1.6 1.6 0 0 1 6 20.4Z','M13.8 2v4a1.6 1.6 0 0 0 1.6 1.6H19','M9.2 12h5.6','M9.2 15.6h5.6'],a:['M13.8 2L19 7.6h-3.6a1.6 1.6 0 0 1-1.6-1.6Z']},
barra:{nome:'Barra',d:['M4 7.4h16','M4 16.6h16'],pts:[[9,7.4,2.15],[15,16.6,2.15]]},
cor:{nome:'Cor',d:['M12 3.4a8.6 8.6 0 1 0 0 17.2c1.7 0 2.4-1 2.4-2.1 0-1-.7-1.6-.7-2.5 0-1 .8-1.7 1.9-1.7h1.7a3.9 3.9 0 0 0 3.9-3.9c0-3.9-4.1-7-9.2-7Z'],pts:[[7.8,9.4,1.25],[12,6.8,1.25],[16.2,9.4,1.25],[7.4,14,1.25]]},
more:{nome:'Mais',pts:[[5.4,12,1.85],[12,12,1.85],[18.6,12,1.85]]},
olho:{nome:'Visualizar',d:['M2.8 12s3.7-6.4 9.2-6.4S21.2 12 21.2 12s-3.7 6.4-9.2 6.4S2.8 12 2.8 12Z',C(12,12,3.1)],pts:[[12,12,1.15]]},
'olho-fechado':{nome:'Ocultar',d:['M4 4l16 16','M9.9 6.2A9.6 9.6 0 0 1 12 6c5.5 0 9.2 6 9.2 6a17 17 0 0 1-3 3.4','M6.1 8A16.4 16.4 0 0 0 2.8 12s3.7 6 9.2 6c1.5 0 2.9-.4 4.1-1.1']},
/* ---- barra superior / páginas / flutuante ---- */
back:{nome:'Voltar',d:['M14.6 5.4L8 12l6.6 6.6']},
un:{nome:'Desfazer',d:['M9.2 6.4L4.6 11l4.6 4.6','M4.8 11h9.4a5.6 5.6 0 0 1 0 11.2h-3.4']},
re:{nome:'Refazer',d:['M14.8 6.4l4.6 4.6-4.6 4.6','M19.2 11h-9.4a5.6 5.6 0 0 0 0 11.2h3.4']},
fs:{nome:'Tela cheia',d:['M9 4.2H5.4A1.6 1.6 0 0 0 3.8 5.8V9','M15 4.2h3.6a1.6 1.6 0 0 1 1.6 1.6V9','M20.2 15v3.6a1.6 1.6 0 0 1-1.6 1.6H15','M9 20.2H5.4a1.6 1.6 0 0 1-1.6-1.6V15']},
bm:{nome:'Matérias',d:['M12 6.2C10.3 4.7 7.9 4 4.6 4v14.6c3.3 0 5.7.7 7.4 2.2 1.7-1.5 4.1-2.2 7.4-2.2V4c-3.3 0-5.7.7-7.4 2.2Z','M12 6.2v14.6'],a:['M12 6.2C10.3 4.7 7.9 4 4.6 4v14.6c3.3 0 5.7.7 7.4 2.2Z']},
paginas:{nome:'Páginas',d:[R(4,4,16,16,2.4),'M9.6 4v16'],a:[R(4,4,5.6,16,2.4)]},
fechar:{nome:'Fechar',d:['M6.4 6.4l11.2 11.2','M17.6 6.4L6.4 17.6']},
'nova-pagina':{nome:'Nova página',d:['M12 5v14','M5 12h14']},
anterior:{nome:'Anterior',d:['M14.6 5.4L8 12l6.6 6.6']},
proxima:{nome:'Próxima',d:['M9.4 5.4L16 12l-6.6 6.6']},
subir:{nome:'Mover para cima',d:['M12 19.4V5.6','M6.2 11L12 5.4 17.8 11']},
descer:{nome:'Mover para baixo',d:['M12 4.6v13.8','M6.2 13L12 18.6 17.8 13']},
ia:{nome:'Assistente de estudos',d:['M10.6 3.6l1.7 5.1 5.1 1.7-5.1 1.7-1.7 5.1-1.7-5.1-5.1-1.7 5.1-1.7Z','M18.6 14.8l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9Z'],a:['M10.6 3.6l1.7 5.1 5.1 1.7-5.1 1.7-1.7 5.1-1.7-5.1-5.1-1.7 5.1-1.7Z']},
/* ---- painéis ligados / menu da página / seleção ---- */
foto:{nome:'Inserir imagem',d:[R(3.8,5,16.4,14,2.2),'M4.4 17.4l4.8-4.8 3.6 3.6 2.8-2.8 4 4'],pts:[[15.8,9.2,1.45]]},
exp:{nome:'Exportar',d:['M6 3.6A1.6 1.6 0 0 1 7.6 2h6.2L19 7.2v13.2a1.6 1.6 0 0 1-1.6 1.6H7.6A1.6 1.6 0 0 1 6 20.4Z','M13.8 2v4a1.6 1.6 0 0 0 1.6 1.6H19','M12 17.4V10','M8.8 13l3.2-3.2L15.2 13']},
imp:{nome:'Importar',d:['M6 3.6A1.6 1.6 0 0 1 7.6 2h6.2L19 7.2v13.2a1.6 1.6 0 0 1-1.6 1.6H7.6A1.6 1.6 0 0 1 6 20.4Z','M13.8 2v4a1.6 1.6 0 0 0 1.6 1.6H19','M12 9.8v7.4','M8.8 14l3.2 3.2L15.2 14']},
alvo:{nome:'Centralizar',d:[C(12,12,6.6),'M12 2.8v4','M12 17.2v4','M2.8 12h4','M17.2 12h4'],pts:[[12,12,1.4]]},
rel:{nome:'Foco',d:[C(12,13.4,7.2),'M12 9.6v3.8l2.8 1.8','M9.4 2.8h5.2','M12 2.8v3.4']},
lix:{nome:'Apagar',d:['M4.4 6.4h15.2','M9.4 6.4V4.8A1.4 1.4 0 0 1 10.8 3.4h2.4a1.4 1.4 0 0 1 1.4 1.4v1.6','M6.2 6.4l.9 12.4A1.8 1.8 0 0 0 8.9 20.4h6.2a1.8 1.8 0 0 0 1.8-1.6l.9-12.4','M10 10.4v6','M14 10.4v6']},
dup:{nome:'Duplicar',d:[R(9,9,11.4,11.4,2),'M5.6 15H5a1.6 1.6 0 0 1-1.6-1.6V5A1.6 1.6 0 0 1 5 3.4h8.4A1.6 1.6 0 0 1 15 5v.6'],a:[R(9,9,11.4,11.4,2)]},
cad:{nome:'Caderno',d:['M7 3.4h11.4A1.6 1.6 0 0 1 20 5v14a1.6 1.6 0 0 1-1.6 1.6H7Z','M7 3.4v17.2','M11 8.4h5.4','M11 12h5.4'],a:[R(4,3.4,3,17.2,1.2)],pts:[[5.5,7,1],[5.5,12,1],[5.5,17,1]]},
inf:{nome:'Tela infinita',d:['M7.2 9.2a3.1 3.1 0 1 0 0 5.6c3.1 0 6.5-5.6 9.6-5.6a3.1 3.1 0 1 1 0 5.6c-3.1 0-6.5-5.6-9.6-5.6Z']},
mic:{nome:'Falar',d:[R(9,3,6,11.4,3),'M5.4 11.4a6.6 6.6 0 0 0 13.2 0','M12 18v3.2'],a:[R(9,3,6,11.4,3)]},
mv:{nome:'Mover para pasta',d:['M3.6 6.4A1.8 1.8 0 0 1 5.4 4.6h4l2.2 2.4h6.8a1.8 1.8 0 0 1 1.8 1.8v8.4a1.8 1.8 0 0 1-1.8 1.8H5.4a1.8 1.8 0 0 1-1.8-1.8Z','M8.8 14h6.4','M13.4 11.4L16 14l-2.6 2.6']},
modo:{nome:'Grade e lista',d:['M8.6 6h11','M8.6 12h11','M8.6 18h11'],pts:[[4.8,6,1.35],[4.8,12,1.35],[4.8,18,1.35]]},
tema:{nome:'Aparência',d:[C(12,12,8.2),'M12 3.8v16.4'],a:['M12 3.8a8.2 8.2 0 0 1 0 16.4Z']},
/* ---- ícones já usados fora da barra (mesma linguagem) ---- */
plano:{nome:'Plano',d:[R(5,4.6,14,16,2),'M5 9.6h14','M9 2.8v3.4','M15 2.8v3.4','M9.2 15l2 2 3.8-3.8']},
lamp:{nome:'Ideia',d:['M9.4 18.4h5.2','M10.2 21h3.6','M12 3.2a6 6 0 0 0-3.4 10.9c.6.5 1 1.2 1 2.1h4.8c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3.2Z'],a:[C(12,9.2,3.2)]},
cart:{nome:'Cartões',d:[R(7,7,13.4,11.4,2),'M4.6 15.4H4A1.6 1.6 0 0 1 2.4 13.8V5A1.6 1.6 0 0 1 4 3.4h13.4A1.6 1.6 0 0 1 19 5v.6','M10.6 12.7h6.2']},
quiz:{nome:'Perguntas',d:[R(4,4.6,16,14.8,2.2),'M8 10.2l1.9 1.9L13.4 8.6','M8 15.8h8']},
alvo2:{nome:'Meta',d:[C(12,12,8.6),C(12,12,4.8)],pts:[[12,12,1.5]]},
resumo:{nome:'Resumo',d:['M5 6.4h14','M5 11h14','M5 15.6h9']},
corr:{nome:'Correção',d:['M4 19.6h16','M6.4 12.4l3.8 3.8 7.4-8.4']},
texto:{nome:'Texto e IA',d:['M4.4 7V5.4A1 1 0 0 1 5.4 4.4h9.2a1 1 0 0 1 1 1V7','M10 4.4v13','M13.6 13.4h6','M16.6 13.4v6.2']},
rev:{nome:'Revisar',d:['M4.6 12a7.6 7.6 0 0 1 13-5.2L19.8 9','M19.8 4v5h-5','M19.4 12a7.6 7.6 0 0 1-13 5.2L4.2 15','M4.2 20v-5h5']},
/* ---- botões prováveis novos (frente de botões) ---- */
regua:{nome:'Régua',d:[R(3,9,18,6.4,1.6),'M7 9v3','M11 9v4.2','M15 9v3','M18.6 9v2.2']},
transferidor:{nome:'Transferidor',d:['M3.6 18.4a8.4 8.4 0 0 1 16.8 0Z','M12 18.4L16.8 12','M7.2 18.4a4.8 4.8 0 0 1 9.6 0','M12 10v2.4','M6.4 12.4l1.8 1.4','M17.6 12.4l-1.8 1.4'],pts:[[12,18.4,1.25]]},
timer:{nome:'Timer',d:[C(12,13.4,7.2),'M12 9.6v3.8l2.8 1.8','M9.4 2.8h5.2','M12 2.8v3.4']},
calculadora:{nome:'Calculadora',d:[R(5.4,3.4,13.2,17.2,2.2),'M8.6 7.6h6.8'],pts:[[9,12,1.15],[12,12,1.15],[15,12,1.15],[9,15.4,1.15],[12,15.4,1.15],[15,15.4,1.15]]},
camadas:{nome:'Camadas',d:['M12 3.8l8.4 4.4L12 12.6 3.6 8.2Z','M4.4 12.6L12 16.6l7.6-4','M4.4 16.8L12 20.8l7.6-4'],a:['M12 3.8l8.4 4.4L12 12.6 3.6 8.2Z']},
busca:{nome:'Buscar',d:[C(10.8,10.8,6.6),'M15.8 15.8L20.4 20.4']},
'so-caneta':{nome:'Só caneta',d:['M6.4 17.6l.9-3L14.6 7.3a1.9 1.9 0 0 1 2.7 2.7L10 17.3Z','M4 20.4c2.6-2.4 5.8-3.6 9.2-3.6','M4 4l16 16'],a:['M6.4 17.6l.9-3 2.7 2.7Z']},
'zoom-mais':{nome:'Aproximar',d:[C(10.8,10.8,6.6),'M15.8 15.8L20.4 20.4','M10.8 8v5.6','M8 10.8h5.6']},
'zoom-menos':{nome:'Afastar',d:[C(10.8,10.8,6.6),'M15.8 15.8L20.4 20.4','M8 10.8h5.6']},
espessura:{nome:'Espessura',d:['M4 6.6h16','M4 12h16','M4 17.4h16']},
check:{nome:'Confirmar',d:['M5 12.6l4.4 4.4L19 7.4']},
grade:{nome:'Grade',d:[R(4,4,7,7,1.8),R(13,4,7,7,1.8),R(4,13,7,7,1.8),R(13,13,7,7,1.8)]},
'bn-botoes':{nome:'Botões',d:['M4 7h16','M4 17h16','M9.5 4.2v5.6','M15 14.2v5.6'],pts:[[9.5,7,1.6],[15,17,1.6]]},
'bn-nova':{nome:'Nova página',d:['M6.4 3.4h7.8l3.4 3.4v13.8H6.4Z','M14.2 3.4v3.4h3.4','M12 11v6','M9 14h6'],a:['M14.2 3.4v3.4h3.4Z']},
'bn-pauta':{nome:'Pauta',d:['M4.4 6.4h15.2','M4.4 11h15.2','M4.4 15.6h15.2','M4.4 20h9.6']},
'bn-zoom':{nome:'Zoom',d:[C(10.8,10.8,6.6),'M15.8 15.8L20.4 20.4','M10.8 8v5.6','M8 10.8h5.6']},
'bn-centro':{nome:'Centralizar',d:[C(12,12,6.4),'M12 2.8v4.4','M12 16.8v4.4','M2.8 12h4.4','M16.8 12h4.4'],pts:[[12,12,1.4]]},
'bn-tudo':{nome:'Selecionar tudo',d:[R(4.2,4.2,15.6,15.6,2),'M8.4 12.4l2.6 2.6 4.8-5.4'],a:[R(4.2,4.2,15.6,15.6,2)]},
'bn-copiar':{nome:'Copiar',d:[R(9,9,11,11,2),'M5.4 15.4V5.8A1.8 1.8 0 0 1 7.2 4h8.6','M12.6 13.4h3.8']},
'bn-colar':{nome:'Colar',d:[R(7.4,3.6,9.2,3.6,1.4),'M6 6.4H5a1 1 0 0 0-1 1v12.2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7.4a1 1 0 0 0-1-1h-1','M8.6 12.4h6.8','M8.6 16.2h4.6']},
'bn-espelhar':{nome:'Espelhar',d:['M12 3.4v17.2','M8.2 8.2L4.4 12l3.8 3.8','M15.8 8.2l3.8 3.8-3.8 3.8'],dash:['M12 3.4v17.2']},
'bn-girar':{nome:'Girar',d:['M19.6 12a7.6 7.6 0 1 1-2.2-5.3','M19.8 3.4v4.8h-4.8']},
'bn-alinhar':{nome:'Alinhar',d:['M5.2 3.8v16.4','M9.4 7.2h10.2','M9.4 12h7.2','M9.4 16.8h11.4']},
'bn-travar':{nome:'Travar vista',d:['M7.4 11V8.2a4.6 4.6 0 0 1 9.2 0V11',R(5,11,14,9.6,2),'M12 14.8v2.8'],a:[R(5,11,14,9.6,2)]},
lista:{nome:'Lista',d:['M9 6h11','M9 12h11','M9 18h11'],pts:[[4.8,6,1.35],[4.8,12,1.35],[4.8,18,1.35]]}
};
var ALIAS={caneta:'p',lapis:'g',tinteiro:'t',marcar:'h','marca-texto':'h',borracha:'z',
reta:'l',seta:'a',retangulo:'r',elipse:'e',triangulo:'v',nota:'n',fita:'f',
'conta-gotas':'i',selecionar:'s',mover:'m',laser:'k',mais:'more',pastas:'pasta',
imagem:'foto',exportar:'exp',importar:'imp',centralizar:'alvo',foco:'rel',
apagar:'lix',duplicar:'dup',caderno:'cad',voltar:'back',desfazer:'un',refazer:'re',
'tela-cheia':'fs',materias:'bm',aparencia:'tema','bn-buscar':'busca','bn-calc':'calculadora','bn-foco':'timer','bn-imagem':'foto','bn-gotas':'i','bn-duplicar':'dup','bn-camada':'camadas','bn-cheia':'fs','bn-exportar':'exp','bn-desfazer':'un','bn-refazer':'re'};
function def(id){return I[id]||I[ALIAS[id]]}
function mcIcone(id){
 var e=def(id);if(!e)return '';
 var s='<svg class="mc-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">';
 (e.a||[]).forEach(function(d){s+='<path class="mc-a" d="'+d+'"/>'});
 (e.d||[]).forEach(function(d){s+='<path d="'+d+'"/>'});
 (e.dash||[]).forEach(function(d){s+='<path class="mc-t" d="'+d+'"/>'});
 (e.pts||[]).forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'"/>'});
 return s+'</svg>';
}
var CSS='.mc-ic path{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}'
+'.mc-ic .mc-a{fill:currentColor;stroke:none;opacity:.16}'
+'.mc-ic .mc-t{stroke-dasharray:3.4 2.6}.mc-ic circle{fill:currentColor;stroke:none}';
if(typeof document!=='undefined'&&!document.getElementById('mc-icones-css')){
 var st=document.createElement('style');st.id='mc-icones-css';st.textContent=CSS;document.head.append(st)}
var W=typeof window!=='undefined'?window:globalThis;
W.MC_ICONES=I;W.MC_ALIAS=ALIAS;W.mcIcone=mcIcone;
W.mcRegistrarIcone=function(id,e){I[id]=e;return id};
W.mcNomeIcone=function(id){var e=def(id);return e?e.nome:id};
if(typeof module!=='undefined'&&module.exports)module.exports={MC_ICONES:I,MC_ALIAS:ALIAS,mcIcone:mcIcone,MC_ICONES_CSS:CSS};
})();
