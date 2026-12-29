// Regras de cálculo, sem interface. Tudo aqui é função pura sobre o plano (p).
const COPA=['2030-06-13','2030-07-21'];
const FOOD={eco:{n:'Econômico',c:4,a:10,j:12,l:2,b:2},equ:{n:'Equilibrado',c:6,a:14,j:18,l:4,b:4},con:{n:'Confortável',c:9,a:20,j:30,l:6,b:7}};
const CAT={voo:'Passagens internacionais',hotel:'Hospedagem',comida:'Alimentação',transp:'Transporte',passeios:'Passeios',jogos:'Ingressos da Copa',outros:'Outras despesas'};
const SET0=()=>({inf:2.5,copa:25,iof:5,res:10,split:50,fx:{EUR:6.9,GBP:8.05,CZK:.28,HUF:.018},fly:8000,bag:0,miles:0,air:'GIG',hot:1,foodP:'eco',food:{c:4,a:10,j:12,l:2,b:2},metro:5,trans:8,jogoT:4,taxi:0,lug:0,seg:3.7,chip:20,etias:20,pass:430,lemb:100,compras:0,lav:12,marg:{}});
const PRI0=()=>({minD:15,maxD:0,minG:2,bra:true,maxT:0,maxB:0,priv:true});
const num=(v,d=0)=>Number.isFinite(+v)?Math.max(0,+v):d;
const cityOf=(ST,k)=>CIDADES[k]||ST.cidades?.[k];
const atrOf=(ST,k)=>ATR[k]||ST.atracoes?.[k];
const infl=s=>Math.pow(1+num(s.inf)/100,3.5);// fim de 2026 a meados de 2030
const kmB=(a,b)=>{const r=Math.PI/180,x=(b.lo-a.lo)*r*Math.cos((a.la+b.la)/2*r),y=(b.la-a.la)*r;return 6371*Math.hypot(x,y)};
const hh=t=>{const m=/(\d+) h(?: (\d+))?/.exec(t);return m?+m[1]+(+(m[2]||0))/60:1};
const htx=h=>{const m=Math.round(h*12)*5;return((m>=60?Math.floor(m/60)+' h ':'')+(m%60?m%60+(m<60?' min':''):'')).trim()||'0 min'};
function legOpts(ST,a,b){const A=cityOf(ST,a),B=cityOf(ST,b),d=kmB(A,B),k=TRECHOS[a+'-'+b]||TRECHOS[b+'-'+a],o=[];
 const mar=a==='lon'||b==='lon'||a==='lpa'||b==='lpa'||a==='cas'||b==='cas';
 if(k)o.push({m:k[0],h:hh(k[1]),e:k[2]});
 if(!o.some(x=>x.m==='Voo')&&d>280)o.push({m:'Voo',h:Math.round((d/750+.6)*4)/4,e:Math.round((65+d*.03)/5)*5});
 if(!o.some(x=>x.m==='Ônibus')&&!mar&&d<1200)o.push({m:'Ônibus',h:Math.round(d*1.25/80*2)/2,e:Math.round((12+d*.05)/5)*5});
 if(!o.length)o.push({m:'Trem',h:Math.max(1,d/90),e:Math.round((10+d*.09)/5)*5});
 return o.map(x=>({...x,km:Math.round(d*(x.m==='Voo'?1:1.25)),porta:x.h+(x.m==='Voo'?3:x.m==='Trem'?1:.8)}))}
const legOf=(ST,p,a,b)=>{const o=legOpts(ST,a,b),w=p.trechos?.[a+'-'+b];return o.find(x=>x.m===w)||o[0]};
const nights=p=>p.stops.reduce((a,x)=>a+x.n,0),totalDays=p=>nights(p)?nights(p)+2:0;
const gamesIn=(p,c)=>p.games.filter(g=>g.c===c);
const braN=p=>p.games.filter(g=>g.t==='bra').length;
const d0=s=>new Date(s+'T12:00'),addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function baseDays(ST,p){const st=p.stops;if(!st.length)return[];const D=d0(p.start),o=[{i:1,date:D,kind:'voo',c:null}];let i=2;
 st.forEach((s,j)=>{const from=j?st[j-1].c:null,f=s.n-1,gs=gamesIn(p,s.c),g=Math.min(gs.length,Math.max(0,f)),pos=Array.from({length:g},(_,q)=>Math.floor((q+.5)*f/g));
  o.push({i,date:addD(D,i-1),kind:'chegada',c:s.c,from,sj:j});i++;
  for(let q=0;q<f;q++){const k=pos.indexOf(q);o.push({i,date:addD(D,i-1),kind:k>=0?'jogo':'livre',c:s.c,sj:j,game:k>=0?gs[k]:null});i++}});
 o.push({i,date:addD(D,i-1),kind:'volta',c:null,from:st.at(-1).c});return o}
const PACE={t:{n:'Tranquilo',h:4.5},e:{n:'Equilibrado',h:6.5},i:{n:'Intenso',h:8.5}};
const cap=(p,d)=>{const h=PACE[p.ritmo]?.h||6.5;return d.kind==='livre'?h:d.kind==='chegada'?Math.max(2,h-4):d.kind==='jogo'?3:0};
const nivel=(ST,id)=>{const a=ST.pref?.[0]?.[id],b=ST.pref?.[1]?.[id];if(a==null&&b==null)return null;const x=a??1,y=b??1,hi=Math.max(x,y),lo=Math.min(x,y);
 if(lo===3)return{n:'Imperdível',v:5};if(hi===3&&lo===2)return{n:'Prioridade alta',v:4};if(lo===2)return{n:'Recomendado',v:3};if(hi>=2)return{n:lo===0?'Conversar':'Avaliar',v:2};return{n:'Baixa prioridade',v:0}};
function schedule(ST,p){const days=baseDays(ST,p).map(d=>({...d,items:[],used:0})),by=Object.fromEntries(days.map(d=>[d.i,d])),fora=[],av=[];
 const it=Object.entries(p.att).map(([id,x])=>{const a=x.livre?{id,n:x.livre,c:x.c,h:num(x.h,2),p:0,m:x.m||'t',off:[],livre:1}:atrOf(ST,id);return a&&{id,a,x}}).filter(Boolean).filter(q=>{const has=p.stops.some(s=>s.c===q.a.c);if(!has)fora.push({...q,why:'cidade fora do roteiro'});return has});
 const put=(d,q)=>{d.items.push(q);d.used+=q.a.h+.4};
 const isBV=a=>a.h>=6;
 for(const q of it)if(q.x.d&&by[q.x.d]?.c===q.a.c)put(by[q.x.d],q);
 const rest=it.filter(q=>!(q.x.d&&by[q.x.d]?.c===q.a.c)).sort((a,b)=>(b.x.lock?9:0)-(a.x.lock?9:0)||(nivel(ST,b.id)?.v??1)-(nivel(ST,a.id)?.v??1)||b.a.h-a.a.h);
 for(const q of rest){let best=null,bs=1e9;for(const d of days){if(d.c!==q.a.c)continue;if(q.a.off.includes(d.date.getDay()))continue;const C=cap(p,d),left=C-d.used;
   if(isBV(q.a)){if(d.kind!=='livre'||d.items.length)continue}else if(d.items.some(z=>isBV(z.a))||left+.6<q.a.h)continue;
   if(d.kind==='jogo'&&q.a.m==='n')continue;if(d.kind==='chegada'&&q.a.m==='m'&&!q.a.livre&&q.a.h>1.4)continue;
   const same=d.items.filter(z=>z.a.la!=null&&q.a.la!=null);let dist=same.length?same.reduce((s,z)=>s+kmB(z.a,q.a),0)/same.length:2.2;
   if(q.a.bv&&d.items.some(z=>z.a.bv?.g===q.a.bv.g))dist=0;else if(q.a.bv&&d.items.length)dist+=30;else if(d.items.some(z=>z.a.bv)&&!q.a.bv)dist+=30;
   const sc=dist+d.used*.25+(d.kind==='livre'?0:1.5);if(sc<bs){bs=sc;best=d}}
  if(best)put(best,q);else fora.push({...q,why:'sem espaço neste ritmo'})}
 const R={m:0,t:1,n:2};
 for(const d of days){if(!d.items.length)continue;let L=[...d.items].sort((a,b)=>(a.x.o??50)-(b.x.o??50)||R[a.a.m]-R[b.a.m]);
  if(L.every(q=>q.x.o==null)){const out=[];for(const k of['m','t','n']){let g=L.filter(q=>q.a.m===k);while(g.length){const last=out.at(-1);g.sort((a,b)=>(last&&last.a.la!=null&&a.a.la!=null?kmB(last.a,a.a):0)-(last&&last.a.la!=null&&b.a.la!=null?kmB(last.a,b.a):0));out.push(g.shift())}}L=out}
  let t=d.kind==='chegada'?15:9,lunch=d.kind==='chegada';const C=cityOf(ST,d.c);d.line=[];let prev=null;
  for(const q of L){let mv=null;if(prev&&prev.a.la!=null&&q.a.la!=null){const km=kmB(prev.a,q.a)*1.3;mv=km<=1.8?{m:'A pé',h:km/4.5,km}:km>25?{m:'Trem ou ônibus',h:.4+km/50,km}:{m:'Metrô ou ônibus',h:.25+km/20,km};t+=mv.h}
   else if(q.a.bv&&!prev){const km=kmB(C,q.a)*1.3;mv={m:'Trem ou ônibus',h:.4+km/60,km};t+=mv.h}
   if(!lunch&&(t>=12||q.a.m!=='m')){t=Math.max(t,12.5);d.line.push({t,lunch:1,h:1});t+=1;lunch=true}
   if(q.x.t){t=+q.x.t.slice(0,2)+(+q.x.t.slice(3))/60}else if(q.a.m==='n')t=Math.max(t,d.kind==='jogo'?t:18.5);
   d.line.push({t,q,mv});t+=q.a.h;prev=q}
  if(!lunch)d.line.push({t:Math.max(t+.2,12.5),lunch:1,h:1});d.line.sort((a,b)=>a.t-b.t);d.end=t;
  if(t>23)av.push({d:d.i,x:'Este dia passa das 23 h'});if(d.used>cap(p,d)+2)av.push({d:d.i,x:'Dia cheio para o ritmo escolhido'});
  for(const q of L)if(q.a.off.includes(d.date.getDay()))av.push({d:d.i,x:q.a.n+' não abre neste dia'})}
 return{days,fora,av}}
// Orçamento: linhas com moeda original. IOF e reserva entram uma vez só, no fim.
function budget(ST,p,over,includeZero=false){const s={...p.set,...over,fx:{...p.set.fx,...(over?.fx||{})}},cats=Object.fromEntries(Object.keys(CAT).map(k=>[k,{k,n:CAT[k],lines:[],t:0}])),st=p.stops,N=nights(p),D=totalDays(p),I=infl(s);
 let ext=0,aberto=0,pago=0;const PX=2;
 const add=(k,key,n,cur,amt,how,c,tipo='estimativa')=>{
  const o=p.ov?.[key],foreign=cur!=='BRL',originalCur=cur;let r=foreign?num(s.fx[cur],0):1,v=num(amt),pg=false;
  if(o?.pago!=null){v=num(o.pago);cur='BRL';r=1;pg=true;tipo='pago';how='Pagamento anotado em reais'}
  else if(o?.brl!=null&&o.brl!==''){v=num(o.brl);cur='BRL';r=1;tipo='personalizado';how='Total em reais informado por vocês, para o casal'}
  else if(o?.v!=null&&o.v!==''){v=num(o.v);tipo='personalizado';how='Valor personalizado da versão anterior: '+v.toLocaleString('pt-BR')+' '+originalCur+' para o casal'}
  const b=Math.round(v*r*100)/100;if(!includeZero&&!b&&!pg&&!o)return;
  cats[k].lines.push({key,n,cur,originalCur,foreign:foreign&&!pg,amt:v,b,how,c,tipo});cats[k].t+=b;
  if(pg)pago+=b;else{aberto+=b;if(foreign)ext+=b}
 };
 if(N){const a=cityOf(ST,st[0].c),z=cityOf(ST,st.at(-1).c);
  add('voo','voo','Ida e volta, 2 pessoas','BRL',Math.max(0,PX*num(s.fly)-num(s.miles)),`2 × ${num(s.fly)}`+(num(s.miles)?` menos ${num(s.miles)} em milhas`:''));
  add('voo','voo-x','Conexão extra','BRL',PX*(num(a.x)+num(z.x)),'Quando a viagem começa ou termina em cidade sem voo direto frequente');
  add('voo','bag','Bagagem despachada','BRL',PX*num(s.bag),'2 × valor por pessoa');
  st.forEach((x,i)=>{const C=cityOf(ST,x.c),h=x.hotel||{},cup=C.sede?1+num(s.copa)/100:1,di=h.diaria!=null&&h.diaria!==''?num(h.diaria):C.h*num(s.hot,1)*I*cup;
   add('hotel','h-'+x.c,C.n,'EUR',di*x.n,h.diaria!=null&&h.diaria!==''?`${x.n} noites × € ${num(h.diaria)} informados por vocês`:`${x.n} noites × € ${di.toFixed(0)} por quarto (base 2026 de € ${C.h}`+(num(s.hot,1)!==1?` × ${s.hot} de conforto`:'')+`, inflação`+(C.sede?` e ${s.copa}% de Copa`:'')+')',x.c,h.diaria!=null&&h.diaria!==''?'personalizado':'estimativa');
   add('outros','tx-'+x.c,'Taxa turística em '+C.n,'EUR',PX*x.n*num(C.tx),`2 pessoas × ${x.n} noites × € ${C.tx}`,x.c);
   if(i){const L=legOf(ST,p,st[i-1].c,x.c);add('transp','t-'+st[i-1].c+'-'+x.c,`${L.m}: ${cityOf(ST,st[i-1].c).n} a ${C.n}`,'EUR',PX*L.e*I,`2 × € ${(L.e*I).toFixed(0)}, já com inflação`,x.c)}
  });
  const F=s.food,G=N+1;[['c','Café da manhã'],['a','Almoço'],['j','Jantar'],['l','Lanches'],['b','Água e bebidas']].forEach(([k,n])=>{const inc=k==='c'?st.filter(x=>x.hotel?.cafe).reduce((a,x)=>a+x.n,0):0;add('comida','f-'+k,n,'EUR',PX*Math.max(0,G-inc)*num(F[k])*I,`2 pessoas × ${G-inc} dias em terra × € ${(num(F[k])*I).toFixed(1)}`)});
  add('transp','metro','Metrô e ônibus urbano','EUR',PX*G*num(s.metro)*I,`2 × ${G} dias × € ${(num(s.metro)*I).toFixed(1)}`);
  add('transp','aero','Aeroporto na chegada e na volta','EUR',PX*2*num(s.trans)*I,'2 pessoas × 2 trajetos');
  add('transp','est','Ida aos estádios','EUR',PX*p.games.length*num(s.jogoT)*I,`2 × ${p.games.length} jogos`);
  add('transp','lug','Bagagem em voos internos','EUR',PX*num(s.lug),'2 × valor por pessoa');
  add('transp','taxi','Táxi e aplicativos','EUR',num(s.taxi),'Valor total do casal');
  const bv={};for(const id in p.att){const a=!p.att[id].livre&&atrOf(ST,id);if(!a||!st.some(x=>x.c===a.c))continue;const cur=cityOf(ST,a.c).cur||'EUR';if(a.p||p.ov?.['at-'+id]||includeZero)add('passeios','at-'+id,a.n,cur,PX*a.p*I,`2 × ${a.p} ${cur} em 2026, mais inflação`,a.c,a.f?'pesquisado':'estimativa');if(a.bv&&!bv[a.bv.g]){bv[a.bv.g]=1;add('passeios','bv-'+a.bv.g,'Transporte do bate-volta: '+(a.h>=6?a.n:a.bv.g[0].toUpperCase()+a.bv.g.slice(1)),'EUR',PX*2*a.bv.e/2*I,`2 pessoas × € ${a.bv.e} ida e volta`,a.c)}}
  p.games.forEach((g,i)=>add('jogos','g-'+g.id,`Jogo ${i+1}: ${g.t==='bra'?'Brasil':g.t==='sel'&&g.sel?g.sel:'qualquer seleção'}`,'EUR',num(g.q,2)*num(g.p),`${num(g.q,2)} ingressos × € ${num(g.p)}`,g.c));
  add('outros','seg','Seguro viagem','EUR',PX*D*num(s.seg),`2 × ${D} dias × € ${s.seg}`);add('outros','chip','Internet no celular','EUR',PX*num(s.chip),'um para cada');
  if(st.some(x=>!['lon','cas'].includes(x.c)))add('outros','etias','Autorização de entrada na Europa (ETIAS)','EUR',PX*num(s.etias),'2 × € 20. Ainda sem data para começar');
  if(st.some(x=>x.c==='lon'))add('outros','eta','Autorização do Reino Unido (ETA)','GBP',PX*20,'2 × £ 20','lon','pesquisado');
  add('outros','pass','Passaporte','BRL',num(s.pass),'Um passaporte novo, com folga para reajuste');
  add('outros','lemb','Lembranças','EUR',PX*num(s.lemb),'2 × valor por pessoa');add('outros','comp','Compras','EUR',num(s.compras),'Valor total do casal');
  add('outros','lav','Lavanderia','EUR',Math.floor(N/7)*num(s.lav),`${Math.floor(N/7)} lavagem(ns)`);
 }
 // Pagamentos reais não desaparecem ao retirar uma cidade, passeio ou jogo.
 const ativos=new Set(Object.values(cats).flatMap(c=>c.lines.map(l=>l.key)));
 for(const [key,o] of Object.entries(p.ov||{}))if(o?.pago!=null&&!ativos.has(key)){
  const n=o.n||'Pagamento'+(key.startsWith('at-')&&atrOf(ST,key.slice(3))?' de '+atrOf(ST,key.slice(3)).n:' de item fora do roteiro');
  add('outros',key,n,'BRL',0,'Pagamento já realizado, fora do roteiro atual');
 }
 let mg=0;for(const k in s.marg){const m=num(s.marg[k]);if(!m||!cats[k])continue;const L=cats[k].lines.filter(x=>x.tipo!=='pago'),b=Math.round(L.reduce((a,x)=>a+x.b,0)*m)/100,e=L.filter(x=>x.foreign).reduce((a,x)=>a+x.b,0)*m/100;if(b){cats[k].lines.push({key:'mg-'+k,n:'Margem de segurança',cur:'BRL',amt:b,b,how:`${m}% sobre o que falta pagar`,tipo:'margem'});cats[k].t+=b;aberto+=b;ext+=e;mg+=b}}
 const io=Math.round(ext*num(s.iof))/100;if(io){cats.outros.lines.push({key:'iof',n:'Taxas para comprar moeda',cur:'BRL',amt:io,b:io,how:`${s.iof}% sobre ${Math.round(ext)} reais em moeda estrangeira ainda não pagos`,tipo:'imposto'});cats.outros.t+=io}
 const re=Math.round((aberto+io)*num(s.res))/100;if(re){cats.outros.lines.push({key:'res',n:'Folga para imprevistos',cur:'BRL',amt:re,b:re,how:`${s.res}% sobre o que ainda falta pagar`,tipo:'reserva'});cats.outros.t+=re}
 const list=Object.values(cats),total=Math.round(list.reduce((a,c)=>a+c.t,0)*100)/100;return{cats:list,total,pago,aberto:total-pago,ext,eur:s.fx.EUR?ext/s.fx.EUR:0,a:total*Math.min(100,num(s.split,50))/100,b:total*(1-Math.min(100,num(s.split,50))/100)}}
// Valores antigos (v) guardavam a moeda original; brl é sempre um total fixo em reais.
function clearEstimate(p,key){const o=p.ov?.[key];if(!o)return;if(o.pago!=null){delete o.v;delete o.brl}else delete p.ov[key]}
function priceKeys(p,path){
 const L=path.split('.'),k=L[2],map={fly:['voo'],miles:['voo'],bag:['bag'],metro:['metro'],trans:['aero'],jogoT:['est'],lug:['lug'],taxi:['taxi'],seg:['seg'],chip:['chip'],etias:['etias'],pass:['pass'],lemb:['lemb'],compras:['comp'],lav:['lav']};
 if(L[0]!=='p')return[];
 if(L[1]==='set'){if(k==='food')return['f-'+L[3]];if(k==='hot')return p.stops.map(x=>'h-'+x.c);return map[k]||[]}
 if(L[1]==='stops'&&L[3]==='hotel'&&L[4]==='diaria'&&p.stops[+L[2]])return['h-'+p.stops[+L[2]].c];
 if(L[1]==='games'&&['p','q'].includes(L[3]))return['g-'+(L[2].startsWith('#')?L[2].slice(1):p.games[+L[2]]?.id)];
 return[]
}
const CEN=[['Super econômico',{hot:.8,foodP:'eco',food:{c:3,a:9,j:8,l:1,b:1},lemb:40,metro:4,res:7}],['Econômico',{hot:1,foodP:'eco',food:{c:4,a:10,j:12,l:2,b:2},lemb:100,metro:5,res:10}],['Equilibrado',{hot:1.3,foodP:'equ',food:{c:6,a:14,j:18,l:4,b:4},lemb:120,metro:6,res:10}],['Confortável',{hot:1.7,foodP:'con',food:{c:9,a:20,j:30,l:6,b:7},lemb:200,metro:8,taxi:150,res:10}],['Desfavorável',{fx:{EUR:8,GBP:9.35,CZK:.325,HUF:.021},copa:60,inf:4,res:15,flyX:1.25}]];
const cenOver=(p,o)=>{const x={...o};if(x.flyX){x.fly=p.set.fly*x.flyX;delete x.flyX}return x};
// Otimização
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r]));
function routeStats(ST,p){let h=0,e=0,km=0;p.stops.slice(1).forEach((x,i)=>{const L=legOf(ST,p,p.stops[i].c,x.c);h+=L.porta;e+=L.e;km+=L.km});return{h,e,km}}
function optimize(ST,p,modo){if(p.stops.length<2)return null;const cl=x=>structuredClone(x);
 if(modo==='trocas'){const c=p.stops.map((s,i)=>i).filter(i=>!p.stops[i].lock&&!gamesIn(p,p.stops[i].c).length).sort((a,b)=>p.stops[a].n-p.stops[b].n);if(!c.length||p.stops.length<3)return null;const q=cl(p),r=q.stops.splice(c[0],1)[0],v=q.stops[Math.max(0,c[0]-1)];v.n+=r.n;return{p:q,tira:cityOf(ST,r.c).n}}
 const f=st=>{const q={...p,stops:st},r=routeStats(ST,q),x=2*(num(cityOf(ST,st[0].c).x)+num(cityOf(ST,st.at(-1).c).x)),b=2*r.e*num(p.set.fx.EUR)+x;return modo==='custo'?b+r.h:modo==='tempo'?r.h*1000+b/100:b/60+r.h*7};
 let L;if(p.stops.length<=7)L=perms(p.stops);else{L=[p.stops];let a=[...p.stops],go=1;while(go){go=0;for(let i=0;i<a.length-1;i++)for(let j=i+1;j<a.length;j++){const b=[...a.slice(0,i),...a.slice(i,j+1).reverse(),...a.slice(j+1)];if(f(b)<f(a)-1e-6){a=b;go=1}}}L.push(a)}
 let best=p.stops,v=f(p.stops);for(const x of L){const w=f(x);if(w<v-1e-6){v=w;best=x}}if(best===p.stops)return null;const q=cl(p);q.stops=cl(best);return{p:q}}
// Respeito às prioridades
function viola(ST,p){const r=p.pri,o=[],D=totalDays(p);if(num(r.minD)&&D<r.minD)o.push(`menos de ${r.minD} dias`);if(num(r.maxD)&&D>r.maxD)o.push(`mais de ${r.maxD} dias`);if(p.games.length<num(r.minG))o.push(`menos de ${r.minG} jogos`);if(r.bra&&!braN(p))o.push('sem jogo do Brasil');if(num(r.maxT)&&p.stops.length-1>r.maxT)o.push(`mais de ${r.maxT} deslocamentos`);if(r.priv&&num(p.set.hot,1)<.8)o.push('quarto privativo em risco');return o}
function suggest(ST,p){const base=budget(ST,p).total,out=[],had=new Set(viola(ST,p)),D=totalDays(p);
 const tr=(n,imp,f)=>{const q=structuredClone(p);if(f(q)===false)return;if(viola(ST,q).some(x=>!had.has(x)))return;for(const s of p.stops)if(s.lock&&!q.stops.some(z=>z.c===s.c))return;for(const id in p.att)if(p.att[id].lock&&!q.att[id])return;const t=budget(ST,q).total,ec=base-t;if(ec>50)out.push({n,imp,p:q,ec,t,d:[D,totalDays(q)],g:[p.games.length,q.games.length],c:q.stops.filter(x=>{const o=p.stops.find(z=>z.c===x.c);return!o||o.n!==x.n}).map(x=>cityOf(ST,x.c).n)})};
 const o=optimize(ST,p,'custo');if(o)tr('Mudar a ordem das cidades','Nenhum: mesmas cidades, noites e jogos',q=>{q.stops=o.p.stops});
 const pr=x=>cityOf(ST,x.c).h*(cityOf(ST,x.c).sede?1.25:1),ord=[...p.stops].filter(x=>!x.hotel?.diaria).sort((a,b)=>pr(b)-pr(a));
 if(ord.length>1)tr(`Passar uma noite de ${cityOf(ST,ord[0].c).n} para ${cityOf(ST,ord.at(-1).c).n}`,'Pequeno: a viagem dura o mesmo',q=>{const a=q.stops.find(x=>x.c===ord[0].c),b=q.stops.find(x=>x.c===ord.at(-1).c);if(a.n<=Math.max(2,gamesIn(q,a.c).length+1)||a.lock)return false;a.n--;b.n++});
 if(num(p.set.hot,1)>1)tr('Escolher hotéis mais simples','Médio: quarto privativo, menos conforto',q=>{q.set.hot=1});else if(num(p.set.hot,1)>.85)tr('Ficar um pouco mais longe do centro','Médio: mais 15 a 20 minutos de metrô por dia',q=>{q.set.hot=.85});
 if(p.set.foodP!=='eco')tr('Usar o perfil econômico de comida','Médio: mais mercado e menu do dia',q=>{q.set.foodP='eco';const{n,...f}=FOOD.eco;q.set.food=f});else if(num(p.set.food.j)>8)tr('Trocar metade dos jantares por mercado','Pequeno: jantar simples dia sim, dia não',q=>{q.set.food.j=8});
 const pg=Object.keys(p.att).map(id=>atrOf(ST,id)).filter(a=>a&&a.p&&!p.att[a.id].lock).map(a=>({a,b:2*a.p*num(p.set.fx[cityOf(ST,a.c).cur||'EUR'])})).sort((x,y)=>(nivel(ST,x.a.id)?.v??1)-(nivel(ST,y.a.id)?.v??1)||y.b-x.b)[0];
 if(pg){const fr=Object.values(ATR).filter(x=>x.c===pg.a.c&&!x.p&&!p.att[x.id]&&!x.bv).sort((x,y)=>(nivel(ST,y.id)?.v??1)-(nivel(ST,x.id)?.v??1)||y.s-x.s)[0];tr(fr?`Trocar ${pg.a.n} por ${fr.n}, grátis`:`Tirar ${pg.a.n}`,'Pequeno: um passeio pago a menos',q=>{delete q.att[pg.a.id];if(fr)q.att[fr.id]={}})}
 if(!p.ov.lemb&&num(p.set.lemb)>40)tr('Reduzir as lembranças','Pequeno',q=>{q.set.lemb=40});
 const ch=p.stops.slice(1).map((x,i)=>({a:p.stops[i].c,b:x.c,o:legOpts(ST,p.stops[i].c,x.c),w:legOf(ST,p,p.stops[i].c,x.c)})).map(x=>({...x,m:[...x.o].sort((a,b)=>a.e-b.e)[0]})).filter(x=>x.m.e<x.w.e-10&&x.m.porta<x.w.porta+4)[0];
 if(ch)tr(`Ir de ${ch.m.m.toLowerCase()} de ${cityOf(ST,ch.a).n} a ${cityOf(ST,ch.b).n}`,`Trajeto de ${htx(ch.m.porta)}, porta a porta, em vez de ${htx(ch.w.porta)}`,q=>{q.trechos={...q.trechos,[ch.a+'-'+ch.b]:ch.m.m}});
 const gx=p.games.find(g=>g.t!=='bra'&&num(g.p)>130&&!g.lock);if(gx)tr('Buscar categoria mais barata no jogo sem o Brasil','Pequeno: lugar mais distante do campo',q=>{const g=q.games.find(z=>z.id===gx.id);g.p=130;g.cat='3'});
 const lg=[...p.stops].filter(x=>!x.lock&&x.n>2&&x.n-1>gamesIn(p,x.c).length).sort((a,b)=>pr(b)-pr(a))[0];if(lg)tr(`Uma noite a menos em ${cityOf(ST,lg.c).n}`,'Médio: a viagem fica um dia mais curta',q=>{q.stops.find(x=>x.c===lg.c).n--});
 const ge=[...p.games].filter(g=>g.t!=='bra'&&!g.lock).at(-1);if(ge)tr('Um jogo a menos','Grande: perde um jogo da Copa',q=>{q.games=q.games.filter(z=>z.id!==ge.id)});
 return out.sort((a,b)=>(a.g[0]-a.g[1])-(b.g[0]-b.g[1])||(a.d[0]-a.d[1])-(b.d[0]-b.d[1])||b.ec-a.ec)}
// Dinheiro guardado
const APORTE=['aporte','extra','decimo','plr','bonus'];
// Resultado separa: destinado (tudo que guardaram), avulso (gasto em viagem que não vale mais) e util (o que serve para esta viagem)
function finance(ST,p,B,today=iso(new Date())){
 const f=ST.fin,validMonth=k=>/^\d{4}-(0[1-9]|1[0-2])$/.test(k||''),ini=validMonth(f.ini)?f.ini:'2027-01',fim=p.start.slice(0,7),hoje=today.slice(0,7),r=num(f.rend)/100,meta=f.meta!==''&&f.meta!=null?num(f.meta):B.total;
 const lim=validMonth(f.prazo)&&f.prazo>=ini&&f.prazo<fim?f.prazo:fim,M=[];let[y,m]=ini.split('-').map(Number);
 while(M.length<120){const k=y+'-'+String(m).padStart(2,'0');if(k>fim)break;M.push(k);if(++m>12){m=1;y++}}
 const mv=ST.fin.mov||[],pg=Object.entries(p.ov||{}).filter(([,o])=>o?.pago!=null).map(([key,o])=>({key,v:num(o.pago),q:o.q??2,d:o.d||today})),av=(f.avulso||[]).map(o=>({av:1,v:num(o.v),q:o.q??2,d:o.d||today}));
 pg.push(...av);
 const cx=ST.cambio||[],cxv=c=>num(c.q)*num(c.r)*(1+num(c.i)/100)+num(c.t),sum=(L,fn=z=>num(z.v))=>L.reduce((a,z)=>a+fn(z),0),actual=L=>L.filter(z=>(z.d||today)<=today);
 const am=actual(mv),apg=actual(pg),acx=actual(cx),gu=[0,1].map(q=>sum(am.filter(z=>z.q===q&&APORTE.includes(z.t)))-sum(am.filter(z=>z.q===q&&z.t==='saque')));
 const rend=sum(am.filter(z=>z.t==='rend')),destinado=gu[0]+gu[1]+rend,pago=sum(apg),euros=sum(acx,cxv),avulso=sum(apg.filter(z=>z.av)),util=destinado-avulso,disp=destinado-pago-euros;
 const MR=M.filter(k=>k>=hoje&&k<=lim),future=M.filter(k=>k>=hoje),n=MR.length,fal=Math.max(0,meta-util);
 const lack=Object.fromEntries(B.cats.map(c=>[c.k,sum(c.lines.filter(l=>l.tipo!=='pago'),l=>l.b)]));
 const pay=[['voo','2029-10'],['jogos','2030-01']].map(([c,k])=>[c,k<future[0]?future[0]:k>fim?fim:k]);
 const at=(L,k)=>L.filter(z=>(z.d||today).slice(0,7)===k),byMonth=(L,k,i)=>L.filter(z=>{const d=(z.d||today).slice(0,7);return d===k||i===0&&d<k});
 const planned=k=>[0,1].map(q=>num(f.plano?.[k.slice(0,4)]?.[q])+(k.endsWith('-12')?num(f.decimo?.[q]):0));
 const byK=Object.fromEntries(future.map(k=>[k,{had:at(am,k),pending:at(mv.filter(z=>z.d>today),k),avp:sum(at(pg.filter(z=>z.d>today&&z.av),k)),payments:sum(at(pg.filter(z=>z.d>today),k)),fx:sum(at(cx.filter(z=>(z.d||today)>today),k),cxv)}]));
 // Realizado até hoje + previsão da parcela mensal ainda não depositada. Extras não substituem o aporte regular.
 function step(S,T,k,constant=null,rate=r){
  const {had,pending,avp,payments,fx}=byK[k],all=[...had,...pending];
  const dep=[0,1].reduce((acc,q)=>{
   const regular=sum(all.filter(z=>z.q===q&&z.t==='aporte')),thirteenth=sum(all.filter(z=>z.q===q&&z.t==='decimo'));
   const plannedRegular=constant==null?num(f.plano?.[k.slice(0,4)]?.[q]):constant/2;
   const planned13=constant==null&&k.endsWith('-12')?num(f.decimo?.[q]):0;
   return acc+Math.max(0,plannedRegular-regular)+Math.max(0,planned13-thirteenth);
  },0);
  const extra=sum(pending.filter(z=>APORTE.includes(z.t))),withdraw=sum(pending.filter(z=>z.t==='saque')),realRend=sum(pending.filter(z=>z.t==='rend'));
  const i=had.some(z=>z.t==='rend')||realRend?realRend:Math.max(0,S)*rate;
  T+=dep+extra+i-withdraw-avp;S+=dep+extra+i-withdraw-payments-fx;
  for(const[c,q]of pay)if(k===q)S-=lack[c]||0;
  return{S,T,dep,i}
 }
 const forecast=(constant,rate=r)=>{let S=disp,T=util,A=0,I=0;for(const k of MR){const x=step(S,T,k,constant,rate);S=x.S;T=x.T;A+=x.dep;I+=x.i}return{T,A,I}};
 const solve=rate=>{if(!n)return fal;if(!rate&&!am.length&&!mv.length&&!pg.some(x=>x.d>today))return fal/n;if(forecast(0,rate).T>=meta)return 0;let lo=0,hi=Math.max(1,fal/n+sum(am.filter(z=>z.t==='aporte'))/n);while(forecast(hi,rate).T<meta&&hi<1e12)hi*=2;for(let i=0;i<55;i++){const mid=(lo+hi)/2;if(forecast(mid,rate).T<meta)lo=mid;else hi=mid}return hi};
 const mensal=solve(r),mensal0=solve(0),rec=forecast(mensal),aportes=n?rec.A:fal,rendEst=n?rec.I:0;
 let sal=0,dest=0,plan=0,proj=util,projS=disp;const rows=M.map((k,i)=>{
  const a=byMonth(am,k,i),g=byMonth(apg,k,i),c=byMonth(acx,k,i),ap=planned(k),re=[0,1].map(q=>sum(a.filter(z=>z.q===q&&APORTE.includes(z.t)))),ren=sum(a.filter(z=>z.t==='rend')),sq=sum(a.filter(z=>z.t==='saque')),dp=sum(g),eu=sum(c,cxv),da=sum(g.filter(z=>z.av));
  sal+=re[0]+re[1]+ren-sq-dp-eu;dest+=re[0]+re[1]+ren-sq-da;plan=plan*(1+r)+ap[0]+ap[1];
  const fut=k>=hoje;if(fut){const x=step(projS,proj,k);proj=x.T;projS=x.S}
  const real=at(am,k),realAp=sum(real.filter(z=>APORTE.includes(z.t)));
  return{k,ap,re,ren,dp,sal,dest,plan,proj:fut?proj:dest,projS:fut?projS:sal,fut,st:k>hoje?'Futuro':realAp>=ap[0]+ap[1]?'Em dia':k===hoje?'Este mês':realAp>0?'Parcial':'Atrasado'}
 });
 const fimP=rows.find(x=>x.k===lim)?.proj??util,ating=util>=meta?hoje:rows.find(x=>x.proj>=meta)?.k||null,pq=[0,1].map(q=>sum(apg.filter(z=>z.q===q))),ac=am.filter(z=>z.t==='acerto'),split=Math.min(100,num(p.set.split,50))/100;
 const dif=pq[0]*(1-split)-pq[1]*split-sum(ac.filter(z=>z.q===1))+sum(ac.filter(z=>z.q===0));
 return{rows,meta,destinado,pago,euros,disp,gu,rend,falta:fal,pct:meta?Math.min(100,Math.max(0,util)/meta*100):100,meses:n,util,avulso,lim,de:MR[0]||null,mensal0,aportes,rendEst,r,mensal,fimP,ating,dif,minS:Math.min(0,...rows.filter(x=>x.fut).map(x=>x.projS))}
}
function simula(v,r,n,prog=0,extra=0,ret=0){let s=0;for(let i=0;i<n;i++){s=s*(1+r)+2*v*Math.pow(1+prog,Math.floor(i/12))+(i%12===11?extra:0)}return Math.max(0,s-ret)}
function cambioRes(ST,B){const L=ST.cambio||[],E=L.filter(x=>x.m==='EUR'),q=E.reduce((a,x)=>a+num(x.q),0),us=E.reduce((a,x)=>a+Math.min(num(x.u),num(x.q)),0),c=E.reduce((a,x)=>a+num(x.q)*num(x.r)*(1+num(x.i)/100)+num(x.t),0);return{q,saldo:q-us,c,med:q?c/q:0,precisa:B.eur,falta:Math.max(0,B.eur-(q-us)),pct:B.eur?Math.min(100,(q-us)/B.eur*100):0}}

// Arredonda as partes para que a soma mostrada seja igual ao total mostrado
function parc(L,total){const T=Math.round(total),f=L.map(v=>Math.floor(v+1e-9)),o=L.map((v,i)=>[v-f[i],i]).sort((a,b)=>b[0]-a[0]);let d=T-f.reduce((a,b)=>a+b,0);for(let i=0;d>0&&o.length;i++,d--)f[o[i%o.length][1]]++;return f}
// Quanto um passeio soma ao total, item por item
function acresc(ST,p,id){const a=atrOf(ST,id);if(!a||!p.stops.some(s=>s.c===a.c))return null;const sem=structuredClone(p),com=structuredClone(p);delete sem.att[id];com.att[id]??={};const x=budget(ST,sem),y=budget(ST,com),k=b=>Object.fromEntries(b.cats.flatMap(c=>c.lines).map(l=>[l.key,l])),A=k(x),C=k(y),o=[];
 for(const q in C){const d=C[q].b-(A[q]?.b||0);if(Math.abs(d)>.004)o.push({n:q==='at-'+id?'Ingresso para os dois':C[q].n,v:d,key:q})}return{L:o,t:y.total-x.total}}
const deltaNoite=(ST,p,i,d)=>{const q=structuredClone(p);q.stops[i].n+=d;if(q.stops[i].n<1)return 0;return budget(ST,q).total-budget(ST,p).total};
// Números de um roteiro, usados nos cartões, no comparador e nas recomendações
function metricas(ST,p){const b=budget(ST,p),r=routeStats(ST,p),S=schedule(ST,p),D=totalDays(p),f=finance({...ST,fin:{...ST.fin,meta:''}},p,b);
 return{b,r,S,D,N:nights(p),t:b.total,h:r.h,paises:[...new Set(p.stops.map(s=>cityOf(ST,s.c).pais))],cid:p.stops.map(s=>s.c),j:p.games.length,bra:braN(p),atr:Object.keys(p.att).filter(k=>!p.att[k].livre&&p.stops.some(s=>s.c===atrOf(ST,k)?.c)).length,m:f.mensal/2,livre:S.days.reduce((a,d)=>a+Math.max(0,cap(p,d)-d.used),0),porDia:b.total/Math.max(1,D)}}
// ---- Recomendações. Tudo é determinístico: as mesmas respostas dão sempre os mesmos roteiros.
const ESTILOS=['Super econômico','Econômico','Equilibrado','Confortável'];
const GOSTOS=[['f','Futebol'],['e','Estádios'],['c','Gastronomia'],['h','História'],['m','Museus'],['a','Arquitetura'],['k','Compras'],['p','Praias'],['n','Natureza'],['r','Experiências românticas'],['o','Vida noturna'],['g','Passeios gratuitos']];
const FOCOS=[['custo','Gastar menos'],['destinos','Conhecer mais destinos'],['tempo','Reduzir deslocamentos'],['conforto','Ter mais conforto'],['jogos','Assistir a mais jogos'],['calma','Aproveitar melhor cada cidade']];
const minN=s=>Math.max(2,s.g+1);
function poeJogos(S,J){const H=S.filter(s=>CIDADES[s.c]?.sede===1);let t=S.reduce((a,s)=>a+s.g,0);if(J&&!H.length)return false;while(t<J){H.sort((a,b)=>(b.n-b.g)-(a.n-a.g))[0].g++;t++}while(t>J){S.filter(s=>s.g).sort((a,b)=>b.g-a.g)[0].g--;t--}return true}
function encaixa(S,N){if(S.reduce((a,s)=>a+minN(s),0)>N)return false;const T=S.reduce((a,s)=>a+s.n,0);if(T!==N)S.forEach(s=>s.n=Math.max(minN(s),Math.round(s.n/T*N)));let d=N-S.reduce((a,s)=>a+s.n,0),q=s=>s.n/(CIDADES[s.c]?.q||3);while(d){const L=S.filter(s=>d>0||s.n>minN(s)).sort((a,b)=>d>0?q(a)-q(b):q(b)-q(a));if(!L.length)return false;L[0].n+=Math.sign(d);d-=Math.sign(d)}return true}
const refDe=(S,e,bra,r)=>'c-'+S.map(s=>s.c+s.n+(s.g?'x'+s.g:'')).join('_')+`-${e}-${bra?1:0}-${r}`;
function candidatos(a){const N=a.dias-2,J=a.jogos,req=a.paises||[],cid=a.cid||[],out=new Map(),e=a.est??1,rit=a.ritmo||'e',bra=J>0&&a.bra!=='tanto';
 const obr=(S,s)=>cid.includes(s.c)||(req.includes(CIDADES[s.c].pais)&&S.filter(z=>CIDADES[z.c].pais===CIDADES[s.c].pais).length<2)||(J&&CIDADES[s.c].sede===1&&S.filter(z=>CIDADES[z.c].sede===1).length<2);
 const tenta=(S,id)=>{S=S.map(s=>({...s}));const ori=S.map(s=>s.c+s.n+s.g).join();for(const k of cid)if(!S.some(s=>s.c===k))S.push({c:k,n:CIDADES[k].q,g:0});
  while(S.length>1){const X=S.map(s=>({...s}));if(poeJogos(X,J)&&encaixa(X,N)){S=X;break}const t=S.filter(s=>!obr(S,s)).sort((x,y)=>req.includes(CIDADES[x.c].pais)-req.includes(CIDADES[y.c].pais)||x.g-y.g||S.indexOf(y)-S.indexOf(x))[0];if(!t)return;S=S.filter(s=>s!==t)}
  if(S.length===1&&!(poeJogos(S,J)&&encaixa(S,N)))return;if(S.reduce((x,s)=>x+s.n,0)!==N)return;
  const igual=S.map(s=>s.c+s.n+s.g).join()===ori;if(!igual&&S.length>2){const p={stops:S,games:[],set:SET0(),trechos:{}};const o=optimize({cidades:{},atracoes:{}},p,'equil');if(o)S=o.p.stops}
  const k=S.map(s=>s.c).sort().join();if(!out.has(k)||igual)out.set(k,{ref:refDe(S,e,bra,rit),mod:igual?id:'',igual})};
 const ex=m=>m.s.split(',').map(x=>{const q=/^([a-z]+)(\d+)(\**)$/.exec(x);return{c:q[1],n:+q[2],g:q[3].length}});
 for(const m of MODELOS)tenta(ex(m),m.id);
 if(req.length||cid.length){const V=Object.keys(CIDADES).filter(k=>!CIDADES[k].hide),de=p=>V.filter(k=>CIDADES[k].pais===p).sort((x,y)=>CIDADES[x].h-CIDADES[y].h),L=n=>[...new Set([...cid,...req.flatMap(p=>de(p).slice(0,n))])];
  for(const n of[1,2]){let K=L(n);if(J&&!K.some(k=>CIDADES[k].sede===1))K=['mad',...K];tenta(K.map(c=>({c,n:CIDADES[c].q,g:0})),'')}}
 return[...out.values()]}
// Critérios de 0 a 2 pontos. "falha" lista o que era obrigatório e não foi atendido.
function avalia(a,C){const f0={custo:c=>c.m.t,destinos:c=>-c.m.cid.length,tempo:c=>c.m.h,conforto:c=>c.m.cid.length*10+c.m.h,jogos:c=>-c.p.stops.filter(s=>CIDADES[s.c]?.sede).reduce((x,s)=>x+s.n,0),calma:c=>-c.m.N/c.m.cid.length}[a.foco];const ord=f0?[...new Set(C.map(f0))].sort((x,y)=>x-y):[];
 for(const c of C){const m=c.m,K=[],falha=[],ced=[],ad=(n,v,x)=>K.push({n,v,x});
  if(a.dias)m.D===a.dias?ad('Duração',2,`${m.D} dias, como pediram`):falha.push(`tem ${m.D} dias, e não ${a.dias}`);
  if(a.jogos!=null)(a.minimo?m.j>=a.jogos:m.j===a.jogos||a.jogos>=5&&m.j>=5)?ad('Jogos',2,a.jogos?`${m.j} ${m.j===1?'jogo':'jogos'}`:'sem jogos, como pediram'):falha.push(`tem ${m.j} jogos, e não ${a.jogos}`);
  if(a.jogos!==0&&a.bra==='sim')m.bra?ad('Brasil',2,'inclui um jogo do Brasil'):falha.push('não tem jogo do Brasil');else if(a.jogos!==0&&a.bra==='quer'){ad('Brasil',m.bra?2:0,m.bra?'inclui um jogo do Brasil':'sem jogo do Brasil')}
  const fp=(a.paises||[]).filter(x=>!m.paises.includes(x)),ep=a.paises?.length?m.paises.filter(x=>!a.paises.includes(x)):[];if(a.paises?.length){if(fp.length)falha.push('não passa por '+fp.join(' e '));else ad('Países',ep.length?1:2,ep.length?`passa por todos, e também por ${ep.join(' e ')}`:'exatamente os países escolhidos');if(ep.length)ced.push('Inclui '+ep.join(' e ')+', que vocês não pediram')}
  const fc=(a.cid||[]).filter(x=>!m.cid.includes(x));if(fc.length)falha.push('não passa por '+fc.map(x=>CIDADES[x].n).join(' e '));
  if(a.orc){const d=m.t-a.orc,R=x=>'R$\u00a0'+Math.round(x).toLocaleString('pt-BR');c.dif=d;ad('Orçamento',d<=0?2:d<=a.orc*.1?1:0,d<=0?`sobram ${R(-d)}`:`passa ${R(d)} do limite`);if(d>0)ced.push(`Gastar ${R(d)} a mais, ou cortar esse valor`)}
  const q=m.N/m.cid.length,rt=a.ritmo||'e',v=rt==='t'?(q>=4?2:q>=3.3?1:0):rt==='i'?(q<=3?2:q<=3.7?1:0):(q>=3&&q<=4.4?2:1);ad('Ritmo',v,`${q.toFixed(1).replace('.',',')} noites por cidade em média`);if(v===0)ced.push(rt==='t'?'Trocar de cidade mais vezes do que gostariam':'Ver menos cidades do que gostariam');
  if(a.gostos?.length){const A=Object.values(ATR).filter(z=>m.cid.includes(z.c)),ok=a.gostos.filter(g=>A.filter(z=>z.k.includes(g)).length>=2),no=a.gostos.filter(g=>!ok.includes(g)),nm=x=>x.map(g=>GOSTOS.find(z=>z[0]===g)[1].toLowerCase()).join(', ');ad('Gostos',ok.length===a.gostos.length?2:ok.length?1:0,ok.length?'tem '+nm(ok):'poucas opções do que gostam');if(no.length)ced.push('Poucas opções de '+nm(no))}
  if(f0){const i=ord.indexOf(f0(c)),k=ord.length;ad('Prioridade: '+FOCOS.find(x=>x[0]===a.foco)[1].toLowerCase(),i<k/3?2:i<k*2/3?1:0,i===0?'o melhor da lista neste ponto':i<k/3?'entre os melhores neste ponto':i<k*2/3?'no meio da lista':'há opções melhores neste ponto')}
  Object.assign(c,{K,falha,ced,pt:K.reduce((x,k)=>x+k.v,0),max:K.length*2})}
 return C.sort((x,y)=>x.falha.length-y.falha.length||y.pt-x.pt||(y.igual-x.igual)||x.m.t-y.m.t)}
