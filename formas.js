/* Formas 2D/3D do Meu Caderno (missao formas, 28/12/2026).
   Catalogo + desenho + janela de escolha. Carrega SOB DEMANDA (o index.html
   so busca este arquivo ao abrir o catalogo ou ao desenhar uma pagina que ja
   tem forma nova), entao a abertura do app nao fica mais pesada. Fica no
   cache do service worker para funcionar offline depois da primeira vez.
   Modelo de dados (mesmo das figuras atuais r/e/v, campos novos opcionais):
     {t:'F', f:'prisma-hexagonal', c:'#1d5fd1', w:2, q:[[x0,y0],[x1,y1]]}
     pre: preenchimento opcional. Ausente = sem preenchimento (2D) ou
          sombreamento automatico a partir de c (solidos 3D).
          '#rrggbb' = preenchimento nessa cor. null = solido so no contorno.
     rot: rotacao opcional em radianos, igual a r/e/v (pinca da selecao).
   Caderno antigo nao tem objetos 'F' e abre igual. Versao antiga do app,
   ao ver um 'F', desenha a diagonal de q (nao quebra). */
(function(){
'use strict';
const CATEGORIAS=[['basicas','Básicas'],['setas','Setas'],['baloes','Balões e caixas'],['matematica','Matemática e estudo'],['solidos','Sólidos 3D']];
/* [id, nome, categoria, tipo, parametro, proporcao largura/altura ao tocar] */
const DEFS=[
['quadrado','Quadrado','basicas','custom',null,1],
['retangulo-arredondado','Retângulo arredondado','basicas','custom',null,1.35],
['circulo','Círculo','basicas','custom',null,1],
['semicirculo','Semicírculo','basicas','custom',null,1.5],
['setor-circular','Setor circular','basicas','custom',null,1],
['anel','Anel (coroa circular)','basicas','custom',null,1],
['triangulo-retangulo','Triângulo retângulo','basicas','custom',null,1.15],
['triangulo-equilatero','Triângulo equilátero','basicas','custom',null,1.1],
['losango','Losango','basicas','pol',[[.5,0],[1,.5],[.5,1],[0,.5]],1.3],
['paralelogramo','Paralelogramo','basicas','pol',[[.24,0],[1,0],[.76,1],[0,1]],1.4],
['trapezio','Trapézio','basicas','pol',[[.24,0],[.76,0],[1,1],[0,1]],1.4],
['trapezio-retangulo','Trapézio retângulo','basicas','pol',[[0,0],[.62,0],[1,1],[0,1]],1.25],
['pentagono','Pentágono','basicas','regular',5,1],
['hexagono','Hexágono','basicas','regular',6,1.1],
['heptagono','Heptágono','basicas','regular',7,1],
['octogono','Octógono','basicas','regular',8,1],
['eneagono','Eneágono','basicas','regular',9,1],
['decagono','Decágono','basicas','regular',10,1],
['dodecagono','Dodecágono','basicas','regular',12,1],
['estrela-5','Estrela de 5 pontas','basicas','estrela',5,1],
['estrela-6','Estrela de 6 pontas','basicas','estrela',6,1],
['estrela-8','Estrela de 8 pontas','basicas','estrela',8,1],
['coracao','Coração','basicas','custom',null,1],
['gota','Gota','basicas','custom',null,.8],
['lua','Lua crescente','basicas','custom',null,.85],
['cruz','Cruz','basicas','pol',[[.38,0],[.62,0],[.62,.34],[1,.34],[1,.58],[.62,.58],[.62,1],[.38,1],[.38,.58],[0,.58],[0,.34],[.38,.34]],.85],
['nuvem','Nuvem','basicas','custom',null,1.45],
['sol','Sol','basicas','custom',null,1],
['seta-direita','Seta para a direita','setas','custom',null,1.6],
['seta-esquerda','Seta para a esquerda','setas','custom',null,1.6],
['seta-cima','Seta para cima','setas','custom',null,.62],
['seta-baixo','Seta para baixo','setas','custom',null,.62],
['seta-dupla-horizontal','Seta dupla horizontal','setas','custom',null,1.7],
['seta-dupla-vertical','Seta dupla vertical','setas','custom',null,.6],
['seta-diagonal','Seta diagonal','setas','custom',null,1],
['seta-curva-direita','Seta curva para a direita','setas','custom',null,1.15],
['seta-curva-esquerda','Seta curva para a esquerda','setas','custom',null,1.15],
['seta-retorno','Seta de retorno','setas','custom',null,1],
['seta-circular','Seta circular (girar)','setas','custom',null,1],
['seta-quatro-direcoes','Setas em quatro direções','setas','custom',null,1],
['seta-bifurcada','Seta bifurcada','setas','custom',null,1.1],
['seta-quebrada','Seta quebrada','setas','custom',null,1.3],
['balao-fala','Balão de fala','baloes','custom',null,1.3],
['balao-oval','Balão oval','baloes','custom',null,1.35],
['balao-pensamento','Balão de pensamento','baloes','custom',null,1.3],
['balao-arredondado','Balão arredondado','baloes','custom',null,1.3],
['moldura','Moldura de cantos','baloes','custom',null,1.35],
['moldura-dupla','Moldura dupla','baloes','custom',null,1.35],
['etiqueta','Etiqueta','baloes','custom',null,1.5],
['faixa','Faixa (banner)','baloes','custom',null,1.9],
['placa','Placa','baloes','custom',null,1.25],
['escudo','Escudo','baloes','custom',null,.85],
['selo','Selo','baloes','custom',null,1],
['explosao','Explosão (destaque)','baloes','custom',null,1.15],
['documento','Documento','baloes','custom',null,.8],
['terminador','Terminador (fluxograma)','baloes','custom',null,1.6],
['mais','Mais','matematica','custom',null,1],
['menos','Menos','matematica','custom',null,1.4],
['vezes','Vezes','matematica','custom',null,1],
['divisao','Divisão','matematica','custom',null,1],
['igual','Igual','matematica','custom',null,1.3],
['diferente','Diferente','matematica','custom',null,1.15],
['maior','Maior que','matematica','custom',null,.8],
['menor','Menor que','matematica','custom',null,.8],
['maior-igual','Maior ou igual','matematica','custom',null,.85],
['menor-igual','Menor ou igual','matematica','custom',null,.85],
['aproximadamente','Aproximadamente','matematica','custom',null,1.35],
['infinito','Infinito','matematica','custom',null,1.5],
['raiz-quadrada','Raiz quadrada','matematica','custom',null,1],
['pi','Pi','matematica','custom',null,1],
['porcentagem','Porcentagem','matematica','txt','%',1],
['delta','Delta','matematica','custom',null,1],
['somatorio','Somatório','matematica','custom',null,.9],
['integral','Integral','matematica','custom',null,.65],
['alfa','Alfa','matematica','txt','α',1],
['beta','Beta','matematica','txt','β',.9],
['teta','Teta','matematica','txt','θ',.9],
['angulo','Ângulo','matematica','custom',null,1.15],
['angulo-reto','Ângulo reto','matematica','custom',null,1],
['eixos-cartesianos','Eixos cartesianos','matematica','custom',null,1],
['reta-numerica','Reta numérica','matematica','custom',null,1.9],
['fracao','Fração (caixas)','matematica','custom',null,.8],
['parenteses','Parênteses','matematica','custom',null,.6],
['colchetes','Colchetes','matematica','custom',null,.6],
['chaves','Chaves','matematica','custom',null,.65],
['visto','Visto (certo)','matematica','custom',null,1.1],
['xis','Xis (errado)','matematica','custom',null,1],
['grafico-barras','Gráfico de barras','matematica','custom',null,1.15],
['grafico-pizza','Gráfico de pizza','matematica','custom',null,1],
['lampada','Lâmpada (ideia)','matematica','custom',null,.85],
['livro','Livro aberto','matematica','custom',null,1.25],
['alvo','Alvo','matematica','custom',null,1],
['esfera','Esfera','solidos','solido',null,1],
['hemisferio','Hemisfério','solidos','solido',null,1.25],
['elipsoide','Elipsoide','solidos','solido',null,1.3],
['cubo','Cubo','solidos','solido',null,1.05],
['paralelepipedo','Paralelepípedo','solidos','solido',null,1.4],
['cilindro','Cilindro','solidos','solido',null,.82],
['cilindro-deitado','Cilindro deitado','solidos','solido',null,1.35],
['cone','Cone','solidos','solido',null,.92],
['tronco-cone','Tronco de cone','solidos','solido',null,1.05],
['tronco-piramide','Tronco de pirâmide','solidos','solido',null,1.2],
['cunha','Cunha','solidos','solido',null,1.25],
['prisma-triangular','Prisma triangular','solidos','solido',3,1.15],
['prisma-quadrangular','Prisma quadrangular','solidos','solido',4,1.15],
['prisma-pentagonal','Prisma pentagonal','solidos','solido',5,1.15],
['prisma-hexagonal','Prisma hexagonal','solidos','solido',6,1.15],
['piramide-triangular','Pirâmide triangular','solidos','solido',3,1.15],
['piramide-quadrangular','Pirâmide quadrangular','solidos','solido',4,1.15],
['piramide-pentagonal','Pirâmide pentagonal','solidos','solido',5,1.15],
['piramide-hexagonal','Pirâmide hexagonal','solidos','solido',6,1.15],
['tetraedro','Tetraedro','solidos','solido',null,1.05],
['octaedro','Octaedro','solidos','solido',null,.9],
['dodecaedro','Dodecaedro','solidos','solido',null,1],
['icosaedro','Icosaedro','solidos','solido',null,1],
['toro','Toro (rosquinha)','solidos','solido',null,1.15]
];
const FORMAS=DEFS.map(([id,nome,categoria,tipo,param,proporcao])=>({id,nome,categoria,tipo,param,proporcao:proporcao||1}));
const POR_ID={};FORMAS.forEach(f=>POR_ID[f.id]=f);
const FAMILIAS={
 prisma:{nome:'Prisma',tipos:['prisma-triangular','prisma-quadrangular','prisma-pentagonal','prisma-hexagonal']},
 piramide:{nome:'Pirâmide',tipos:['piramide-triangular','piramide-quadrangular','piramide-pentagonal','piramide-hexagonal']}
};
const estado={ultima:null,prisma:'prisma-triangular',piramide:'piramide-quadrangular',preencher:true};
/* Clicar de novo na familia (ja sendo a ferramenta atual) abre os tipos;
   clicar com outra ferramenta ativa usa o ultimo tipo escolhido. */
function proximaAcaoFamilia(familia,ferramentaAtualId){
 return ferramentaAtualId&&FAMILIAS[familia]&&FAMILIAS[familia].tipos.includes(ferramentaAtualId)?'tipos':'usar';
}
function rgb(cor){
 if(typeof cor!=='string')return null;
 let m=cor.match(/^#([0-9a-f]{3})$/i);if(m)return m[1].split('').map(c=>parseInt(c+c,16));
 m=cor.match(/^#([0-9a-f]{6})$/i);if(m)return[0,2,4].map(i=>parseInt(m[1].substr(i,2),16));
 return null;
}
function mistura(cor,alvo,t){
 const a=rgb(cor),b=rgb(alvo);if(!a||!b)return cor;
 return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('');
}
/* tom(cor,1)=cor; >1 clareia; <1 escurece. Base do sombreamento 3D. */
function tom(cor,f){return f>=1?mistura(cor,'#ffffff',Math.min(.92,(f-1)*.85)):mistura(cor,'#000000',Math.min(.85,1-f))}
function tintura(cor){return tom(cor,1.72)}
function ehSolido(id){const f=POR_ID[id];return!!f&&f.categoria==='solidos'}
function criarObjeto(id,q,cor,w,preencher){
 const o={t:'F',f:id,c:cor,w:w,q:q.map(p=>p.slice())};
 if(preencher===undefined)preencher=estado.preencher;
 if(preencher&&!ehSolido(id))o.pre=tintura(cor);
 if(!preencher&&ehSolido(id))o.pre=null;
 return o;
}
/* Toque rapido (quase sem arrastar) poe a forma no tamanho padrao,
   centrada no toque e na proporcao natural dela. Arrastar manda no tamanho. */
function ajustarToque(o){
 if(!o||o.t!=='F'||!o.q||o.q.length<2)return o;
 const[a,b]=o.q,W=Math.abs(b[0]-a[0]),H=Math.abs(b[1]-a[1]);
 if(W>=7||H>=7)return o;
 const cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2,r=(POR_ID[o.f]||{}).proporcao||1;
 const larg=120,alt=larg/r;
 let x0=cx-larg/2,y0=cy-alt/2;
 try{ if(typeof PW==='number'&&typeof PH==='number'&&typeof pag==='function'&&pag()){
   x0=Math.max(0,Math.min(x0,PW-larg)); y0=Math.max(0,Math.min(y0,PH-alt)); } }catch(e){}
 return{...o,q:[[x0,y0],[x0+larg,y0+alt]]};
}

/* ---------- desenho ---------- */
/* estilo: {contorno, preenchimento (undefined=automatico/sem, null=sem,
   '#hex'=cor), largura} */
function desenharForma(ctx,id,x,y,w,h,estilo){
 estilo=estilo||{};
 const contorno=estilo.contorno||'#1c2540';
 const largura=Math.max(.4,estilo.largura||2);
 const def=POR_ID[id];
 const solido=!!def&&def.categoria==='solidos';
 const pre=estilo.preenchimento;
 const baseSolido=pre===undefined?contorno:pre; /* null = so contorno */
 const preench2d=typeof pre==='string'?pre:null;
 if(!(w>0)||!(h>0)){w=Math.max(w,1);h=Math.max(h,1)}
 const X=u=>x+u*w,Y=v=>y+v*h,P=(u,v)=>[X(u),Y(v)],menor=Math.min(w,h);
 ctx.save();
 ctx.lineCap='round';ctx.lineJoin='round';
 ctx.strokeStyle=contorno;ctx.fillStyle=contorno;ctx.lineWidth=largura;
 function caminho(pts,fechar){
  ctx.beginPath();
  pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
  if(fechar!==false)ctx.closePath();
 }
 function fechada(build,fill){
  ctx.beginPath();build();
  const f=fill===undefined?preench2d:fill;
  if(f){ctx.fillStyle=f;ctx.fill()}
  ctx.strokeStyle=contorno;ctx.lineWidth=largura;ctx.stroke();
 }
 function pol(pts,fill){fechada(()=>{pts.forEach((p,i)=>{const q=P(p[0],p[1]);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});ctx.closePath()},fill)}
 function linha(pts,extra){
  ctx.beginPath();
  pts.forEach((p,i)=>{const q=P(p[0],p[1]);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});
  ctx.strokeStyle=contorno;ctx.lineWidth=extra||Math.max(largura,menor*.085);ctx.stroke();
 }
 function reta(u1,v1,u2,v2,extra){linha([[u1,v1],[u2,v2]],extra)}
 function ponto(u,v,r,cor){
  ctx.beginPath();ctx.arc(X(u),Y(v),r*menor,0,Math.PI*2);
  ctx.fillStyle=cor||contorno;ctx.fill();
 }
 function elipse(u,v,ru,rv,fill){
  fechada(()=>ctx.ellipse(X(u),Y(v),Math.max(.5,ru*w),Math.max(.5,rv*h),0,0,Math.PI*2),fill);
 }
 function retArred(u,v,lu,lv,r,fill){
  const a=X(u),b=Y(v),L=lu*w,A=lv*h,rr=Math.min(r*menor,L/2,A/2);
  fechada(()=>{
   ctx.moveTo(a+rr,b);ctx.lineTo(a+L-rr,b);ctx.quadraticCurveTo(a+L,b,a+L,b+rr);
   ctx.lineTo(a+L,b+A-rr);ctx.quadraticCurveTo(a+L,b+A,a+L-rr,b+A);
   ctx.lineTo(a+rr,b+A);ctx.quadraticCurveTo(a,b+A,a,b+A-rr);
   ctx.lineTo(a,b+rr);ctx.quadraticCurveTo(a,b,a+rr,b);ctx.closePath();
  },fill);
 }
 function regular(n,cx,cy,rx,ry,giro){
  const pts=[];
  for(let i=0;i<n;i++){const a=(giro===undefined?-Math.PI/2:giro)+i*2*Math.PI/n;
   pts.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}
  return pts;
 }
 function faces(lista){
  for(const[pts,fator]of lista){
   caminho(pts.map(p=>P(p[0],p[1])));
   if(baseSolido){ctx.fillStyle=tom(baseSolido,fator);ctx.fill()}
   ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(.5,largura*.8);ctx.stroke();
  }
 }
 function gradH(u1,u2,paradas){
  const g=ctx.createLinearGradient(X(u1),0,X(u2),0);
  paradas.forEach(([t,f])=>g.addColorStop(t,tom(baseSolido||contorno,f)));
  return g;
 }
 function gradR(u,v,r,paradas){
  const g=ctx.createRadialGradient(X(u),Y(v),menor*.02,X(.5),Y(.5),r*menor);
  paradas.forEach(([t,f])=>g.addColorStop(t,tom(baseSolido||contorno,f)));
  return g;
 }
 function nuvemPath(u0,v0,lu,lv){
  const bumps=[[.16,.62,.17],[.34,.4,.21],[.55,.3,.24],[.76,.42,.2],[.9,.62,.15]];
  const pts=[];
  for(const[cu,cv,r]of bumps)
   for(let i=0;i<=8;i++){const a=Math.PI+(i/8)*Math.PI;
    pts.push([u0+(cu+r*Math.cos(a))*lu,v0+(cv+r*Math.sin(a)*.85)*lv])}
  pts.push([u0+lu,v0+.86*lv],[u0,v0+.86*lv]);
  return pts;
 }
 if(!def){ /* id desconhecido (versao futura): moldura com diagonal */
  fechada(()=>ctx.rect(x,y,w,h),null);reta(0,0,1,1,largura);ctx.restore();return;
 }
 if(def.tipo==='pol'){pol(def.param);ctx.restore();return}
 if(def.tipo==='regular'){pol(regular(def.param,.5,.5,.48,.48));ctx.restore();return}
 if(def.tipo==='estrela'){
  const n=def.param,pts=[];
  for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,r=i%2?.21:.48;
   pts.push([.5+r*Math.cos(a),.5+r*Math.sin(a)])}
  pol(pts);ctx.restore();return;
 }
 if(def.tipo==='txt'){
  ctx.fillStyle=typeof pre==='string'?pre:contorno;
  ctx.font='700 '+Math.round(menor*.94)+'px sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(def.param,X(.5),Y(.54));
  ctx.restore();return;
 }
 switch(id){
 case 'quadrado':{
  const s=menor*.94;fechada(()=>ctx.rect(x+(w-s)/2,y+(h-s)/2,s,s));break}
 case 'retangulo-arredondado':retArred(.03,.08,.94,.84,.16);break;
 case 'circulo':elipse(.5,.5,.48,.48);break;
 case 'semicirculo':
  fechada(()=>{ctx.ellipse(X(.5),Y(.78),w*.48,h*.72,0,Math.PI,Math.PI*2);ctx.closePath()});break;
 case 'setor-circular':
  fechada(()=>{ctx.moveTo(X(.18),Y(.84));
   ctx.ellipse(X(.18),Y(.84),w*.74,h*.74,0,-Math.PI/2,0);ctx.closePath()});break;
 case 'anel':
  ctx.beginPath();
  ctx.ellipse(X(.5),Y(.5),w*.48,h*.48,0,0,Math.PI*2);
  ctx.ellipse(X(.5),Y(.5),w*.27,h*.27,0,0,Math.PI*2);
  ctx.fillStyle=preench2d||tintura(contorno);
  try{ctx.fill('evenodd')}catch(e){ctx.fill()}
  elipse(.5,.5,.48,.48,null);elipse(.5,.5,.27,.27,null);break;
 case 'triangulo-retangulo':
  pol([[.08,.06],[.08,.94],[.94,.94]]);
  linha([[.08,.72],[.3,.72],[.3,.94]],Math.max(.6,largura*.75));break;
 case 'triangulo-equilatero':pol([[.5,.07],[.95,.88],[.05,.88]]);break;
 case 'coracao':
  fechada(()=>{
   ctx.moveTo(X(.5),Y(.92));
   ctx.bezierCurveTo(X(.05),Y(.62),X(.02),Y(.3),X(.2),Y(.14));
   ctx.bezierCurveTo(X(.34),Y(.02),X(.48),Y(.1),X(.5),Y(.24));
   ctx.bezierCurveTo(X(.52),Y(.1),X(.66),Y(.02),X(.8),Y(.14));
   ctx.bezierCurveTo(X(.98),Y(.3),X(.95),Y(.62),X(.5),Y(.92));
   ctx.closePath();
  });break;
 case 'gota':
  fechada(()=>{
   ctx.moveTo(X(.5),Y(.03));
   ctx.bezierCurveTo(X(.72),Y(.34),X(.9),Y(.52),X(.9),Y(.7));
   ctx.bezierCurveTo(X(.9),Y(.9),X(.72),Y(.98),X(.5),Y(.98));
   ctx.bezierCurveTo(X(.28),Y(.98),X(.1),Y(.9),X(.1),Y(.7));
   ctx.bezierCurveTo(X(.1),Y(.52),X(.28),Y(.34),X(.5),Y(.03));
   ctx.closePath();
  });break;
 case 'lua':{
  const pts=[];
  for(let i=0;i<=28;i++){const a=-1.18-(i/28)*(Math.PI*2-2.36);
   pts.push([.42+.4*Math.cos(a),.5+.48*Math.sin(a)])}
  for(let i=1;i<28;i++){const a=1.18+(i/28)*(Math.PI*2-2.36);
   pts.push([.63+.34*Math.cos(a),.5+.43*Math.sin(a)])}
  pol(pts,preench2d||tintura(contorno));break}
 case 'nuvem':pol(nuvemPath(.02,.08,.96,.84));break;
 case 'sol':{
  for(let i=0;i<8;i++){const a=i*Math.PI/4;
   reta(.5+.34*Math.cos(a),.5+.34*Math.sin(a),.5+.48*Math.cos(a),.5+.48*Math.sin(a))}
  elipse(.5,.5,.27,.27);break}
 case 'seta-direita':
  pol([[0,.32],[.56,.32],[.56,.07],[1,.5],[.56,.93],[.56,.68],[0,.68]]);break;
 case 'seta-esquerda':
  pol([[1,.32],[.44,.32],[.44,.07],[0,.5],[.44,.93],[.44,.68],[1,.68]]);break;
 case 'seta-cima':
  pol([[.32,1],[.32,.44],[.07,.44],[.5,0],[.93,.44],[.68,.44],[.68,1]]);break;
 case 'seta-baixo':
  pol([[.32,0],[.32,.56],[.07,.56],[.5,1],[.93,.56],[.68,.56],[.68,0]]);break;
 case 'seta-dupla-horizontal':
  pol([[0,.5],[.2,.12],[.2,.33],[.8,.33],[.8,.12],[1,.5],[.8,.88],[.8,.67],[.2,.67],[.2,.88]]);break;
 case 'seta-dupla-vertical':
  pol([[.5,0],[.88,.2],[.67,.2],[.67,.8],[.88,.8],[.5,1],[.12,.8],[.33,.8],[.33,.2],[.12,.2]]);break;
 case 'seta-diagonal':{
  ctx.save();ctx.translate(X(.5),Y(.5));ctx.rotate(-Math.PI/4);
  desenharForma(ctx,'seta-direita',-w*.42,-h*.3,w*.84,h*.6,estilo);
  ctx.restore();break}
 case 'seta-curva-direita':case 'seta-curva-esquerda':{
  const esp=id==='seta-curva-esquerda';
  ctx.save();
  if(esp){ctx.translate(X(1),0);ctx.scale(-1,1);ctx.translate(-X(0),0)}
  ctx.beginPath();
  ctx.ellipse(X(.42),Y(.55),w*.34,h*.38,0,Math.PI*.95,Math.PI*2.05);
  ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(largura,menor*.13);ctx.stroke();
  pol([[.98,.18],[.62,.1],[.74,.44]],contorno);
  ctx.restore();break}
 case 'seta-retorno':
  linha([[.28,.98],[.28,.34]],Math.max(largura,menor*.13));
  ctx.beginPath();ctx.ellipse(X(.5),Y(.34),w*.22,h*.26,0,Math.PI,Math.PI*2);
  ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(largura,menor*.13);ctx.stroke();
  linha([[.72,.34],[.72,.78]],Math.max(largura,menor*.13));
  pol([[.72,.99],[.55,.72],[.89,.72]],contorno);break;
 case 'seta-circular':{
  ctx.beginPath();ctx.ellipse(X(.5),Y(.52),w*.36,h*.36,0,-Math.PI*.35,Math.PI*1.25);
  ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(largura,menor*.13);ctx.stroke();
  pol([[.88,.2],[.6,.12],[.72,.42]],contorno);break}
 case 'seta-quatro-direcoes':
  pol([[.5,0],[.62,.2],[.62,.38],[.8,.38],[1,.5],[.8,.62],[.62,.62],[.62,.8],
       [.5,1],[.38,.8],[.38,.62],[.2,.62],[0,.5],[.2,.38],[.38,.38],[.38,.2]]);break;
 case 'seta-bifurcada':
  linha([[.5,.98],[.5,.55]],Math.max(largura,menor*.12));
  linha([[.5,.58],[.22,.3]],Math.max(largura,menor*.12));
  linha([[.5,.58],[.78,.3]],Math.max(largura,menor*.12));
  pol([[.16,.06],[.1,.34],[.36,.26]],contorno);
  pol([[.84,.06],[.9,.34],[.64,.26]],contorno);break;
 case 'seta-quebrada':
  linha([[.04,.82],[.34,.82],[.34,.42],[.68,.42]],Math.max(largura,menor*.13));
  pol([[.98,.42],[.66,.22],[.66,.62]],contorno);break;
 case 'balao-fala':
  pol([[.04,.05],[.96,.05],[.96,.68],[.42,.68],[.24,.98],[.26,.68],[.04,.68]]);break;
 case 'balao-arredondado':
  retArred(.04,.05,.92,.62,.14);
  pol([[.3,.64],[.52,.64],[.3,.97]]);break;
 case 'balao-oval':{
  const pts=[];
  for(let i=0;i<44;i++){const a=i/44*Math.PI*2;
   pts.push([.5+.47*Math.cos(a),.42+.36*Math.sin(a)]);
   if(i===14)pts.push([.22,.99])}
  pol(pts);break}
 case 'balao-pensamento':
  pol(nuvemPath(.04,.02,.92,.72));
  elipse(.3,.86,.07,.06);elipse(.18,.96,.045,.04);break;
 case 'moldura':{
  const L=Math.max(largura,menor*.07),c=.24;
  linha([[0,c],[0,0],[c,0]],L);linha([[1-c,0],[1,0],[1,c]],L);
  linha([[1,1-c],[1,1],[1-c,1]],L);linha([[c,1],[0,1],[0,1-c]],L);break}
 case 'moldura-dupla':
  fechada(()=>ctx.rect(X(.03),Y(.05),w*.94,h*.9),null);
  fechada(()=>ctx.rect(X(.1),Y(.13),w*.8,h*.74),null);break;
 case 'etiqueta':{
  ctx.beginPath();
  [[.03,.18],[.62,.18],[.98,.5],[.62,.82],[.03,.82]].forEach((p,i)=>{
   const q=P(p[0],p[1]);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});
  ctx.closePath();
  ctx.ellipse(X(.16),Y(.5),menor*.07,menor*.07,0,0,Math.PI*2);
  if(preench2d){ctx.fillStyle=preench2d;try{ctx.fill('evenodd')}catch(e){ctx.fill()}}
  ctx.strokeStyle=contorno;ctx.lineWidth=largura;ctx.stroke();
  ctx.beginPath();ctx.ellipse(X(.16),Y(.5),menor*.07,menor*.07,0,0,Math.PI*2);
  ctx.stroke();break}
 case 'faixa':
  pol([[0,.18],[.14,.3],[.14,.7],[0,.82],[.07,.5]]);
  pol([[1,.18],[.86,.3],[.86,.7],[1,.82],[.93,.5]]);
  retArred(.12,.14,.76,.56,.05);break;
 case 'placa':
  retArred(.04,.04,.92,.62,.1);
  reta(.3,.66,.3,.98);reta(.7,.66,.7,.98);break;
 case 'escudo':
  fechada(()=>{
   ctx.moveTo(X(.5),Y(.97));
   ctx.bezierCurveTo(X(.16),Y(.84),X(.06),Y(.62),X(.06),Y(.3));
   ctx.lineTo(X(.06),Y(.08));ctx.lineTo(X(.94),Y(.08));ctx.lineTo(X(.94),Y(.3));
   ctx.bezierCurveTo(X(.94),Y(.62),X(.84),Y(.84),X(.5),Y(.97));
   ctx.closePath();
  });
  linha([[.5,.2],[.5,.8]],Math.max(.6,largura*.7));break;
 case 'selo':{
  const pts=[];
  for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r=i%2?.42:.48;
   pts.push([.5+r*Math.cos(a),.5+r*Math.sin(a)])}
  pol(pts);elipse(.5,.5,.32,.32,null);break}
 case 'explosao':{
  const pts=[];
  for(let i=0;i<28;i++){const a=i/28*Math.PI*2,r=i%2?.3:.49;
   pts.push([.5+r*Math.cos(a),.5+r*Math.sin(a)])}
  pol(pts);break}
 case 'documento':
  pol([[.14,.03],[.68,.03],[.88,.22],[.88,.97],[.14,.97]]);
  pol([[.68,.03],[.68,.22],[.88,.22]],null);
  [.42,.58,.74].forEach(v=>reta(.26,v,.76,v,Math.max(.6,largura*.7)));break;
 case 'terminador':retArred(.03,.14,.94,.72,.36);break;
 case 'mais':reta(.5,.08,.5,.92);reta(.08,.5,.92,.5);break;
 case 'menos':reta(.08,.5,.92,.5);break;
 case 'vezes':reta(.14,.14,.86,.86);reta(.86,.14,.14,.86);break;
 case 'divisao':reta(.1,.5,.9,.5);ponto(.5,.2,.075);ponto(.5,.8,.075);break;
 case 'igual':reta(.1,.36,.9,.36);reta(.1,.64,.9,.64);break;
 case 'diferente':
  reta(.1,.36,.9,.36);reta(.1,.64,.9,.64);
  reta(.68,.08,.32,.92,Math.max(largura,menor*.07));break;
 case 'maior':linha([[.2,.1],[.82,.5],[.2,.9]]);break;
 case 'menor':linha([[.8,.1],[.18,.5],[.8,.9]]);break;
 case 'maior-igual':
  linha([[.2,.06],[.82,.42],[.2,.78]]);reta(.14,.94,.86,.94);break;
 case 'menor-igual':
  linha([[.8,.06],[.18,.42],[.8,.78]]);reta(.14,.94,.86,.94);break;
 case 'aproximadamente':
  [.36,.64].forEach(v=>{
   ctx.beginPath();ctx.moveTo(X(.06),Y(v));
   ctx.bezierCurveTo(X(.3),Y(v-.18),X(.42),Y(v+.18),X(.62),Y(v));
   ctx.bezierCurveTo(X(.78),Y(v-.15),X(.86),Y(v-.1),X(.95),Y(v-.04));
   ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(largura,menor*.08);ctx.stroke()});
  break;
 case 'angulo':
  reta(.16,.88,.94,.88);reta(.16,.88,.62,.14);
  ctx.beginPath();ctx.ellipse(X(.16),Y(.88),w*.34,h*.34,0,-1.02,0);
  ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(.6,largura*.8);ctx.stroke();break;
 case 'angulo-reto':
  reta(.14,.9,.94,.9);reta(.14,.9,.14,.1);
  linha([[.14,.62],[.42,.62],[.42,.9]],Math.max(.6,largura*.8));break;
 case 'eixos-cartesianos':
  reta(.14,.94,.14,.08);reta(.06,.86,.94,.86);
  pol([[.14,.02],[.07,.14],[.21,.14]],contorno);
  pol([[.99,.86],[.87,.79],[.87,.93]],contorno);
  ctx.beginPath();ctx.moveTo(X(.2),Y(.8));
  ctx.quadraticCurveTo(X(.55),Y(.78),X(.88),Y(.22));
  ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(largura,menor*.05);ctx.stroke();
  [.34,.54,.74].forEach(u=>reta(u,.82,u,.9,Math.max(.6,largura*.7)));
  [.66,.46,.26].forEach(v=>reta(.1,v,.18,v,Math.max(.6,largura*.7)));break;
 case 'reta-numerica':
  reta(.06,.5,.94,.5,Math.max(largura,menor*.05));
  pol([[.01,.5],[.11,.4],[.11,.6]],contorno);
  pol([[.99,.5],[.89,.4],[.89,.6]],contorno);
  [.2,.35,.5,.65,.8].forEach((u,i)=>{
   reta(u,.42,u,.58,Math.max(.6,largura*.8));
   if(i===2)ponto(u,.5,.055)});break;
 case 'fracao':
  retArred(.16,.04,.68,.36,.07,null);
  reta(.06,.5,.94,.5,Math.max(largura,menor*.07));
  retArred(.16,.6,.68,.36,.07,null);break;
 case 'parenteses':
  [[.4,-1],[.6,1]].forEach(([u,sinal])=>{
   ctx.beginPath();ctx.moveTo(X(u),Y(.05));
   ctx.quadraticCurveTo(X(u+sinal*.3),Y(.5),X(u),Y(.95));
   ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(largura,menor*.08);ctx.stroke()});
  break;
 case 'colchetes':
  linha([[.42,.06],[.18,.06],[.18,.94],[.42,.94]]);
  linha([[.58,.06],[.82,.06],[.82,.94],[.58,.94]]);break;
 case 'chaves':
  [.3,.7].forEach((u,i)=>{
   const s=i?1:-1;
   ctx.beginPath();
   ctx.moveTo(X(u+s*.12),Y(.05));
   ctx.bezierCurveTo(X(u-s*.08),Y(.12),X(u-s*.02),Y(.3),X(u-s*.02),Y(.42));
   ctx.lineTo(X(u-s*.16),Y(.5));
   ctx.lineTo(X(u-s*.02),Y(.58));
   ctx.bezierCurveTo(X(u-s*.02),Y(.7),X(u-s*.08),Y(.88),X(u+s*.12),Y(.95));
   ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(largura,menor*.075);ctx.stroke()});
  break;
 case 'visto':linha([[.06,.56],[.36,.88],[.95,.12]],Math.max(largura,menor*.12));break;
 case 'xis':reta(.14,.14,.86,.86);reta(.86,.14,.14,.86);break;
 case 'grafico-barras':{
  reta(.12,.94,.12,.08,Math.max(largura,menor*.05));
  reta(.08,.9,.96,.9,Math.max(largura,menor*.05));
  [[.22,.45],[.46,.72],[.7,.58]].forEach(([u,alt],i)=>{
   fechada(()=>ctx.rect(X(u),Y(.9-alt),w*.17,h*alt),
    preench2d||tom(contorno,1.15+i*.22))});break}
 case 'grafico-pizza':{
  const setores=[[0,2.2,1.45],[2.2,4.1,1.1],[4.1,Math.PI*2,.78]];
  for(const[a1,a2,f]of setores)
   fechada(()=>{ctx.moveTo(X(.5),Y(.5));
    ctx.ellipse(X(.5),Y(.5),w*.46,h*.46,0,a1,a2);ctx.closePath()},
    preench2d||tom(contorno,f));
  break}
 case 'lampada':
  elipse(.5,.4,.3,.32);
  reta(.38,.78,.62,.78);reta(.4,.88,.6,.88);reta(.46,.97,.54,.97);
  [[.5,.02,.5,.1],[.14,.14,.2,.2],[.86,.14,.8,.2],[.06,.42,.14,.42],[.94,.42,.86,.42]]
   .forEach(([a,b,c,d])=>reta(a,b,c,d,Math.max(.6,largura*.8)));break;
 case 'livro':
  fechada(()=>{
   ctx.moveTo(X(.5),Y(.16));
   ctx.bezierCurveTo(X(.36),Y(.05),X(.16),Y(.05),X(.05),Y(.12));
   ctx.lineTo(X(.05),Y(.88));
   ctx.bezierCurveTo(X(.18),Y(.8),X(.38),Y(.8),X(.5),Y(.92));
   ctx.bezierCurveTo(X(.62),Y(.8),X(.82),Y(.8),X(.95),Y(.88));
   ctx.lineTo(X(.95),Y(.12));
   ctx.bezierCurveTo(X(.84),Y(.05),X(.64),Y(.05),X(.5),Y(.16));
   ctx.closePath();
  });
  reta(.5,.16,.5,.92,Math.max(.6,largura*.75));
  [.34,.5,.66].forEach(v=>{
   reta(.15,v,.4,v-.03,Math.max(.5,largura*.6));
   reta(.6,v-.03,.85,v,Math.max(.5,largura*.6))});break;
 case 'alvo':
  [.47,.35,.23,.11].forEach((r,i)=>elipse(.5,.5,r,r,
   i%2?(preench2d||'#ffffff'):contorno));break;
 case 'infinito':
  ctx.beginPath();
  ctx.moveTo(X(.5),Y(.5));
  ctx.bezierCurveTo(X(.62),Y(.18),X(.96),Y(.18),X(.96),Y(.5));
  ctx.bezierCurveTo(X(.96),Y(.82),X(.62),Y(.82),X(.5),Y(.5));
  ctx.bezierCurveTo(X(.38),Y(.18),X(.04),Y(.18),X(.04),Y(.5));
  ctx.bezierCurveTo(X(.04),Y(.82),X(.38),Y(.82),X(.5),Y(.5));
  ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(largura,menor*.09);ctx.stroke();break;
 case 'raiz-quadrada':
  linha([[.04,.58],[.24,.58],[.4,.92],[.62,.14],[.96,.14]],
   Math.max(largura,menor*.09));break;
 case 'pi':
  reta(.12,.18,.88,.18,Math.max(largura,menor*.1));
  reta(.3,.18,.26,.88,Math.max(largura,menor*.09));
  reta(.7,.18,.74,.88,Math.max(largura,menor*.09));break;
 case 'delta':pol([[.5,.08],[.94,.9],[.06,.9]]);break;
 case 'somatorio':
  pol([[.84,.08],[.24,.08],[.58,.5],[.24,.92],[.84,.92],[.84,.74],[.46,.74],
       [.74,.5],[.46,.26],[.84,.26]],contorno);break;
 case 'integral':
  ctx.beginPath();
  ctx.moveTo(X(.68),Y(.1));
  ctx.bezierCurveTo(X(.5),Y(.02),X(.34),Y(.16),X(.4),Y(.34));
  ctx.bezierCurveTo(X(.46),Y(.52),X(.6),Y(.6),X(.58),Y(.76));
  ctx.bezierCurveTo(X(.56),Y(.92),X(.4),Y(.98),X(.28),Y(.9));
  ctx.strokeStyle=contorno;ctx.lineWidth=Math.max(largura,menor*.1);ctx.stroke();
  ponto(.7,.08,.05);ponto(.26,.92,.05);break;
 default:
  if(solido)desenharSolido();
  else fechada(()=>ctx.rect(X(.06),Y(.06),w*.88,h*.88),null);
 }
 ctx.restore();

 function desenharSolido(){
  const n=def.param;
  switch(id){
  case 'esfera':case 'elipsoide':{
   ctx.beginPath();ctx.ellipse(X(.5),Y(.5),w*.47,h*.47,0,0,Math.PI*2);
   if(baseSolido){ctx.fillStyle=gradR(.36,.3,.62,[[0,1.85],[.45,1.18],[.8,.82],[1,.55]]);ctx.fill()}
   ctx.strokeStyle=contorno;ctx.lineWidth=largura;ctx.stroke();
   ctx.save();ctx.setLineDash([menor*.05,menor*.04]);
   ctx.beginPath();ctx.ellipse(X(.5),Y(.5),w*.47,h*.16,0,0,Math.PI*2);
   ctx.strokeStyle=tom(contorno,.75);ctx.lineWidth=Math.max(.5,largura*.6);ctx.stroke();
   ctx.restore();
   if(baseSolido)ponto(.34,.28,.07,'rgba(255,255,255,.75)');
   break}
  case 'hemisferio':{
   ctx.beginPath();ctx.ellipse(X(.5),Y(.72),w*.46,h*.62,0,Math.PI,Math.PI*2);
   ctx.closePath();
   if(baseSolido){ctx.fillStyle=gradR(.36,.34,.6,[[0,1.8],[.5,1.15],[1,.6]]);ctx.fill()}
   ctx.strokeStyle=contorno;ctx.lineWidth=largura;ctx.stroke();
   elipse(.5,.72,.46,.15,baseSolido?tom(baseSolido,1.35):null);
   break}
  case 'cubo':case 'paralelepipedo':{
   const cubo=id==='cubo';
   const fx=cubo?.07:.04,fy=cubo?.3:.36,fl=cubo?.62:.7,fa=cubo?.62:.52,dx=.26,dy=-.24;
   const A=[fx,fy],B=[fx+fl,fy],C=[fx+fl,fy+fa],D=[fx,fy+fa];
   const A2=[A[0]+dx,A[1]+dy],B2=[B[0]+dx,B[1]+dy],C2=[C[0]+dx,C[1]+dy];
   faces([[[A,B,B2,A2],1.32],[[B,C,C2,B2],.68],[[A,B,C,D],1.02]]);
   break}
  case 'cilindro':case 'cilindro-deitado':{
   if(id==='cilindro-deitado'){
    ctx.save();ctx.translate(X(.5),Y(.5));ctx.rotate(Math.PI/2);
    desenharForma(ctx,'cilindro',-h/2,-w/2,h,w,estilo);
    ctx.restore();break}
   ctx.beginPath();
   ctx.moveTo(X(.2),Y(.16));ctx.lineTo(X(.2),Y(.84));
   ctx.ellipse(X(.5),Y(.84),w*.3,h*.13,0,Math.PI,0,true);
   ctx.lineTo(X(.8),Y(.16));
   if(baseSolido){ctx.fillStyle=gradH(.2,.8,[[0,.55],[.28,1.12],[.55,.95],[1,.48]]);ctx.fill()}
   ctx.strokeStyle=contorno;ctx.lineWidth=largura;ctx.stroke();
   elipse(.5,.16,.3,.13,baseSolido?tom(baseSolido,1.42):null);
   break}
  case 'cone':{
   ctx.beginPath();
   ctx.moveTo(X(.5),Y(.04));ctx.lineTo(X(.86),Y(.84));
   ctx.ellipse(X(.5),Y(.84),w*.36,h*.13,0,0,Math.PI);
   ctx.closePath();
   if(baseSolido){ctx.fillStyle=gradH(.14,.86,[[0,.5],[.42,1.18],[.7,.9],[1,.45]]);ctx.fill()}
   ctx.strokeStyle=contorno;ctx.lineWidth=largura;ctx.stroke();
   ctx.save();ctx.setLineDash([menor*.05,menor*.04]);
   ctx.beginPath();ctx.ellipse(X(.5),Y(.84),w*.36,h*.13,0,Math.PI,Math.PI*2);
   ctx.strokeStyle=tom(contorno,.8);ctx.lineWidth=Math.max(.5,largura*.6);ctx.stroke();
   ctx.restore();break}
  case 'tronco-cone':{
   ctx.beginPath();
   ctx.moveTo(X(.3),Y(.14));ctx.lineTo(X(.12),Y(.84));
   ctx.ellipse(X(.5),Y(.84),w*.38,h*.12,0,Math.PI,0,true);
   ctx.lineTo(X(.7),Y(.14));
   if(baseSolido){ctx.fillStyle=gradH(.12,.88,[[0,.55],[.35,1.12],[1,.48]]);ctx.fill()}
   ctx.strokeStyle=contorno;ctx.lineWidth=largura;ctx.stroke();
   elipse(.5,.14,.2,.09,baseSolido?tom(baseSolido,1.42):null);
   break}
  case 'tronco-piramide':{
   faces([
    [[[.28,.42],[.56,.42],[.78,.22],[.5,.22]],1.38],
    [[[.56,.42],[.72,.92],[.94,.72],[.78,.22]],.64],
    [[[.12,.92],[.28,.42],[.56,.42],[.72,.92]],1.0]
   ]);
   break}
  case 'cunha':{
   const A=[.06,.86],B=[.66,.86],C=[.06,.24],dx=.26,dy=-.16;
   const A2=[A[0]+dx,A[1]+dy],B2=[B[0]+dx,B[1]+dy],C2=[C[0]+dx,C[1]+dy];
   faces([[[C,B,B2,C2],1.25],[[A,B,B2,A2],.62],[[A,B,C],1.02]]);
   break}
  case 'prisma-triangular':case 'prisma-quadrangular':
  case 'prisma-pentagonal':case 'prisma-hexagonal':{
   const frente=regular(n,.37,.56,.31,.36,-Math.PI/2+(n===4?Math.PI/4:0));
   const tras=frente.map(p=>[p[0]+.26,p[1]-.2]);
   const lista=[];
   for(let i=0;i<n;i++){
    const j=(i+1)%n;
    const meioY=(frente[i][1]+frente[j][1])/2,meioX=(frente[i][0]+frente[j][0])/2;
    const fator=.55+.75*Math.max(0,1-meioY)+.25*Math.max(0,meioX-.37);
    lista.push([[frente[i],frente[j],tras[j],tras[i]],Math.min(1.4,fator)]);
   }
   faces([[tras,.82]]);
   faces(lista);
   faces([[frente,1.18]]);
   break}
  case 'piramide-triangular':case 'piramide-quadrangular':
  case 'piramide-pentagonal':case 'piramide-hexagonal':{
   const base=regular(n,.5,.74,.42,.2,-Math.PI/2+(n===4?Math.PI/4:0));
   const apice=[.5,.06],lista=[];
   for(let i=0;i<n;i++){
    const j=(i+1)%n;
    const meioX=(base[i][0]+base[j][0])/2;
    lista.push([[apice,base[i],base[j]],.55+1.05*Math.max(0,1-Math.abs(meioX-.5)*1.6)*(meioX<.5?1:.62)]);
   }
   faces(lista);
   /* arestas da base na frente */
   ctx.beginPath();
   base.forEach((p,i)=>{const q=P(p[0],p[1]);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});
   ctx.closePath();ctx.strokeStyle=contorno;
   ctx.lineWidth=Math.max(.5,largura*.7);ctx.stroke();
   break}
  case 'tetraedro':{
   const A=[.5,.05],B=[.05,.9],C=[.95,.9],M=[.52,.62];
   faces([[[A,B,M],.72],[[A,M,C],1.22],[[B,C,M],.5]]);
   break}
  case 'octaedro':{
   const T=[.5,.03],B=[.5,.97],L=[.06,.5],R=[.94,.5],F=[.5,.62],K=[.5,.38];
   faces([[[T,L,K],.85],[[T,K,R],1.25],[[T,R,F],.95],[[T,F,L],.6],
          [[B,L,F],.5],[[B,F,R],.78],[[B,R,K],.42],[[B,K,L],.66]]);
   break}
  case 'dodecaedro':{
   const fora=regular(10,.5,.5,.47,.47,-Math.PI/2);
   const dentro=regular(5,.5,.5,.2,.2,-Math.PI/2);
   const lista=[];
   for(let i=0;i<5;i++){
    const j=(i+1)%5;
    lista.push([[dentro[i],fora[(i*2)%10],fora[(i*2+1)%10],fora[(i*2+2)%10],dentro[j]],
      .62+.16*i]);
   }
   faces(lista);faces([[dentro,1.3]]);
   break}
  case 'icosaedro':{
   const fora=regular(6,.5,.5,.47,.47,0);
   const meio=regular(3,.5,.52,.24,.24,-Math.PI/2);
   const lista=[];
   for(let i=0;i<6;i++){
    const j=(i+1)%6;
    lista.push([[fora[i],fora[j],meio[i%3]],.58+.15*i]);
   }
   faces(lista);
   faces([[[meio[0],meio[1],meio[2]],1.28]]);
   break}
  case 'toro':{
   ctx.beginPath();
   ctx.ellipse(X(.5),Y(.5),w*.47,h*.44,0,0,Math.PI*2);
   ctx.ellipse(X(.5),Y(.5),w*.2,h*.18,0,0,Math.PI*2);
   if(baseSolido){
    ctx.fillStyle=gradR(.36,.3,.6,[[0,1.8],[.55,1.05],[1,.5]]);
    try{ctx.fill('evenodd')}catch(e){ctx.fill()}
   }
   elipse(.5,.5,.47,.44,null);
   ctx.beginPath();ctx.ellipse(X(.5),Y(.5),w*.2,h*.18,0,0,Math.PI*2);
   ctx.strokeStyle=tom(contorno,.65);ctx.lineWidth=largura;ctx.stroke();
   if(baseSolido)ponto(.3,.26,.055,'rgba(255,255,255,.7)');
   break}
  default:
   faces([[[[.1,.3],[.7,.3],[.7,.9],[.1,.9]],1.0]]);
  }
 }
}
function desenharObjeto(ctx,o,adapt){
 if(!o||!o.q||o.q.length<2)return;
 const[a,b]=o.q;
 const x=Math.min(a[0],b[0]),y=Math.min(a[1],b[1]);
 const w=Math.abs(b[0]-a[0]),h=Math.abs(b[1]-a[1]);
 if(o.esp){ctx.save();ctx.translate(x+w/2,0);ctx.scale(-1,1);ctx.translate(-(x+w/2),0)}
 desenharForma(ctx,o.f,x,y,Math.max(w,.5),Math.max(h,.5),{
  contorno:adapt?adapt(o.c):o.c,
  preenchimento:o.pre,
  largura:o.w||2
 });
 if(o.esp)ctx.restore();
}
/* Previa do catalogo: mesma funcao de desenho, com preenchimento visivel
   para nenhuma forma parecer em branco no cartao. */
function desenharPrevia(ctx,id,W,H,cor){
 const c=cor||'#1d5fd1',m=Math.min(W,H)*.08;
 desenharForma(ctx,id,m,m,W-2*m,H-2*m,{
  contorno:c,
  preenchimento:ehSolido(id)?undefined:tintura(c),
  largura:Math.max(1.6,Math.min(W,H)*.035)
 });
}

/* ---------- janela do catalogo (so no navegador) ---------- */
function ponte(){
 const p=(typeof window!=='undefined'&&window.__formasPonte)||{};
 return{
  cor:p.cor||(()=> '#1d5fd1'),
  warn:p.warn||(()=>{}),
  pick:p.pick||(()=>Promise.resolve(null)),
  sel:p.sel||(()=>[]),
  trocarSel:p.trocarSel||(()=>{}),
  ferramentaAtual:p.ferramentaAtual||(()=>estado.ultima),
  usarForma:p.usarForma||((id,nome)=>{estado.ultima=id})
 };
}
let dlg=null,grade=null,busca=null,chipsEl=null,tituloEl=null,voltaEl=null,preencheEl=null;
let categoriaAtual='todas',modoAtual='inserir',aoTrocar=null,observador=null;
function semAcento(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function montarDialogo(){
 if(dlg)return dlg;
 const estilo=document.createElement('style');
 estilo.textContent=
 '#catFormas{width:min(560px,96vw);max-height:88dvh;padding:14px}'+
 '#catFormas .cab{display:flex;align-items:center;gap:8px}'+
 '#catFormas h3{margin:0;flex:1}'+
 '#catFormas input[type=search]{width:100%;margin:10px 0 8px;padding:10px 12px;border-radius:12px;border:1px solid var(--bd,#ccc);background:var(--card,#fff);color:var(--tx,#111);font-size:15px}'+
 '#catFormas .chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px}'+
 '#catFormas .chips button{flex:0 0 auto;border-radius:16px;padding:7px 12px;font-size:13px}'+
 '#catFormas .chips button.on{background:var(--g1,#1d5fd1);color:#fff}'+
 '#catFormas .grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:8px;overflow-y:auto;max-height:52dvh;padding:4px 2px}'+
 '#catFormas .cartao{white-space:normal;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:14px;font-size:11.5px;line-height:1.15;min-height:104px}'+
 '#catFormas .cartao canvas{width:62px;height:62px}'+
 '#catFormas .cartao small{opacity:.72;font-size:10px}'+
 '#catFormas .cartao.atual{outline:2.5px solid var(--g1,#1d5fd1)}'+
 '#catFormas .rodape{display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap}'+
 '#catFormas .vazio{grid-column:1/-1;text-align:center;opacity:.75;padding:22px 0}';
 document.head.append(estilo);
 dlg=document.createElement('dialog');dlg.id='catFormas';
 dlg.setAttribute('aria-label','Catálogo de formas');
 const cab=document.createElement('div');cab.className='cab';
 voltaEl=document.createElement('button');voltaEl.textContent='‹ Voltar';voltaEl.hidden=true;
 voltaEl.onclick=()=>mostrarGrade();
 tituloEl=document.createElement('h3');tituloEl.textContent='Formas';
 const fechar=document.createElement('button');fechar.textContent='Fechar';
 fechar.onclick=()=>dlg.close();
 cab.append(voltaEl,tituloEl,fechar);
 busca=document.createElement('input');busca.type='search';
 busca.placeholder='Buscar forma (ex.: prisma, seta, balão)';
 busca.setAttribute('aria-label','Buscar forma');
 busca.oninput=()=>mostrarGrade();
 chipsEl=document.createElement('div');chipsEl.className='chips';
 [['todas','Todas'],...CATEGORIAS].forEach(([id,nome])=>{
  const b=document.createElement('button');b.textContent=nome;b.dataset.cat=id;
  b.onclick=()=>{categoriaAtual=id;mostrarGrade()};
  chipsEl.append(b);
 });
 grade=document.createElement('div');grade.className='grade';
 const rodape=document.createElement('div');rodape.className='rodape';
 preencheEl=document.createElement('button');
 preencheEl.onclick=()=>{
  estado.preencher=!estado.preencher;atualizarPreenche();
 };
 const dica=document.createElement('small');
 dica.textContent='Prisma e pirâmide: toque uma vez para usar, toque de novo neles para escolher o tipo.';
 dica.style.cssText='flex:1;opacity:.75;font-size:11.5px';
 rodape.append(preencheEl,dica);
 dlg.append(cab,busca,chipsEl,grade,rodape);
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 document.body.append(dlg);
 atualizarPreenche();
 return dlg;
}
function atualizarPreenche(){
 if(preencheEl){
  preencheEl.textContent='Preenchimento ao inserir: '+(estado.preencher?'sim':'não');
  preencheEl.className=estado.preencher?'on':'';
  preencheEl.setAttribute('aria-pressed',estado.preencher?'true':'false');
 }
}
function cartaoForma(f,aoClicar,extra){
 const b=document.createElement('button');b.className='cartao';
 b.setAttribute('aria-label',f.nome);
 const cv=document.createElement('canvas');cv.width=124;cv.height=124;
 cv.dataset.forma=f.id;
 const nome=document.createElement('span');nome.textContent=f.nome;
 b.append(cv,nome);
 if(extra){const s=document.createElement('small');s.textContent=extra;b.append(s)}
 if(ponte().ferramentaAtual()===f.id)b.classList.add('atual');
 b.onclick=aoClicar;
 return b;
}
function pintarPrevias(){
 const desenhar=cv=>{
  if(cv.dataset.pronto)return;cv.dataset.pronto='1';
  desenharPrevia(cv.getContext('2d'),cv.dataset.forma,cv.width,cv.height,ponte().cor());
 };
 const cvs=[...grade.querySelectorAll('canvas[data-forma]')];
 if(observador)observador.disconnect();
 if(typeof IntersectionObserver==='undefined'){cvs.forEach(desenhar);return}
 observador=new IntersectionObserver(entradas=>{
  for(const e of entradas)if(e.isIntersecting){desenhar(e.target);observador.unobserve(e.target)}
 },{root:grade,rootMargin:'160px'});
 cvs.forEach(cv=>observador.observe(cv));
}
function escolher(id){
 const f=POR_ID[id];if(!f)return;
 estado.ultima=id;
 if(FAMILIAS.prisma.tipos.includes(id))estado.prisma=id;
 if(FAMILIAS.piramide.tipos.includes(id))estado.piramide=id;
 if(modoAtual==='trocar'&&aoTrocar){const fn=aoTrocar;aoTrocar=null;dlg.close();fn(id);return}
 dlg.close();
 ponte().usarForma(id,f.nome);
}
function mostrarTipos(familia){
 const fam=FAMILIAS[familia];if(!fam)return;
 voltaEl.hidden=false;
 tituloEl.textContent='Tipo de '+fam.nome.toLowerCase();
 busca.hidden=true;chipsEl.hidden=true;
 grade.replaceChildren(...fam.tipos.map(id=>
  cartaoForma(POR_ID[id],()=>escolher(id),
   estado[familia]===id?'usado por último':'')));
 pintarPrevias();
}
function mostrarGrade(){
 voltaEl.hidden=true;busca.hidden=false;chipsEl.hidden=false;
 tituloEl.textContent=modoAtual==='trocar'?'Trocar tipo da forma':'Formas';
 [...chipsEl.children].forEach(b=>b.classList.toggle('on',b.dataset.cat===categoriaAtual));
 const q=semAcento(busca.value.trim());
 const itens=[];
 const casa=f=>(categoriaAtual==='todas'||f.categoria===categoriaAtual)&&
  (!q||semAcento(f.nome).includes(q)||semAcento(f.id.replace(/-/g,' ')).includes(q));
 /* cartoes de familia primeiro nos solidos (toque de novo abre os tipos) */
 if(categoriaAtual==='todas'||categoriaAtual==='solidos'){
  for(const fam of['prisma','piramide']){
   const atual=POR_ID[estado[fam]];
   if(q&&!semAcento(FAMILIAS[fam].nome).includes(q)&&!casa(atual))continue;
   const cartao=cartaoForma(
    {id:estado[fam],nome:FAMILIAS[fam].nome},
    ()=>{
     if(proximaAcaoFamilia(fam,ponte().ferramentaAtual())==='tipos')mostrarTipos(fam);
     else escolher(estado[fam]);
    },
    atual.nome.replace(FAMILIAS[fam].nome+' ','')+' · toque de novo: tipos');
   itens.push(cartao);
  }
 }
 for(const f of FORMAS)if(casa(f))itens.push(cartaoForma(f,()=>escolher(f.id)));
 if(!itens.length){
  const v=document.createElement('div');v.className='vazio';
  v.textContent='Nenhuma forma com esse nome. Tente outra busca.';
  itens.push(v);
 }
 grade.replaceChildren(...itens);
 pintarPrevias();
}
function abrirCatalogo(){
 montarDialogo();
 modoAtual='inserir';aoTrocar=null;
 mostrarGrade();
 if(!dlg.open)dlg.showModal();
}
/* Trocar o tipo de um prisma/piramide ja inserido (botao Tipo na selecao):
   abre direto a escolha de tipos da familia do objeto selecionado. */
function abrirTipo(){
 const sel=ponte().sel().filter(o=>o.t==='F');
 if(!sel.length)return;
 const fam=FAMILIAS.prisma.tipos.includes(sel[0].f)?'prisma'
  :FAMILIAS.piramide.tipos.includes(sel[0].f)?'piramide':null;
 montarDialogo();
 modoAtual='trocar';
 aoTrocar=id=>{
  ponte().trocarSel(o=>o.t==='F'&&fam&&FAMILIAS[fam].tipos.includes(o.f)?{...o,f:id}:o);
  estado.ultima=id;
  if(fam)estado[fam]=id;
  ponte().warn('Tipo trocado para '+POR_ID[id].nome+'.');
 };
 if(fam)mostrarTipos(fam);else mostrarGrade();
 if(!dlg.open)dlg.showModal();
}
let dlgPre=null;
function abrirPreenchimento(){
 const sel=ponte().sel().filter(o=>o.t==='F');
 if(!sel.length)return;
 if(!dlgPre){
  dlgPre=document.createElement('dialog');dlgPre.id='catFormasPre';
  dlgPre.setAttribute('aria-label','Preenchimento da forma');
  document.body.append(dlgPre);
 }
 const aplicar=fn=>{ponte().trocarSel(o=>o.t==='F'?fn({...o}):o);dlgPre.close()};
 const botao=(texto,fn)=>{
  const b=document.createElement('button');b.textContent=texto;
  b.className='op';b.onclick=fn;return b;
 };
 const titulo=document.createElement('h3');titulo.textContent='Preenchimento';
 const solido=sel.some(o=>ehSolido(o.f));
 dlgPre.replaceChildren(titulo,
  botao(solido?'Automático (sombreado da cor do contorno)':'Sem preenchimento',
   ()=>aplicar(o=>{delete o.pre;return o})),
  ...(solido?[botao('Sem preenchimento (só contorno)',
   ()=>aplicar(o=>{o.pre=null;return o}))]:[]),
  botao('Cor clara a partir do contorno',
   ()=>aplicar(o=>{o.pre=tintura(o.c);return o})),
  botao('Escolher uma cor…',async()=>{
   const atual=sel.find(o=>typeof o.pre==='string');
   const v=await ponte().pick(atual?atual.pre:ponte().cor());
   if(v)aplicar(o=>{o.pre=v;return o});
  }),
  botao('Cancelar',()=>dlgPre.close()));
 if(!dlgPre.open)dlgPre.showModal();
}
if(typeof window!=='undefined'){
 window.__formasDesenhar=desenharObjeto;
 window.__formasAbrirCatalogo=abrirCatalogo;
 window.__formasAbrirTipo=abrirTipo;
 window.__formasAbrirPreenchimento=abrirPreenchimento;
 window.__formasNovoObjeto=(p,cor,w)=>criarObjeto(estado.ultima||'circulo',[p,p],cor,w);
 window.__formasAjustarToque=ajustarToque;
 window.__formasCatalogo={FORMAS,CATEGORIAS,FAMILIAS,estado};
}
if(typeof module!=='undefined'&&module.exports){
 module.exports={FORMAS,CATEGORIAS,FAMILIAS,estado,proximaAcaoFamilia,
  criarObjeto,ajustarToque,desenharForma,desenharObjeto,desenharPrevia,
  tom,tintura,ehSolido,POR_ID,semAcento};
}
})();
