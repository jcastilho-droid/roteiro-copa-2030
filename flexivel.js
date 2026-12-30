// Orçamento de baixo para cima: a capacidade de poupança é o limite, não o custo sugerido.
const flexMonth=k=>/^\d{4}-(0[1-9]|1[0-2])$/.test(k||'');
const flexPrev=k=>{const d=d0(k+'-01');d.setMonth(d.getMonth()-1);return iso(d).slice(0,7)};
const flexMonths=(a,b)=>{if(!flexMonth(a)||!flexMonth(b)||a>b)return[];return meses(a,b).map(x=>x[0])};
const flexRound=n=>Math.round(n*100)/100;
const flexPaid=p=>Object.values(p.ov||{}).reduce((t,o)=>t+(o?.pago!=null?num(o.pago):0),0);
const flexHas=()=>MAIN().stops.length>0;
const flexPlanKey=f=>JSON.stringify([f.ini,f.prazo,f.plano,f.decimo]);
const flexEnd=()=>flexPrev(MAIN().start.slice(0,7));
function flexDefaults(){
 const p=MAIN(),f=ST.fin,t=iso(new Date()).slice(0,7),end=flexEnd(),begin=flexMonth(f.ini)&&f.ini>=t?f.ini:t,base=flexHas(),stored=f.flex||{},q=ST.quiz;
 const def={by:[base?num(f.plano[begin.slice(0,4)]?.[0]):'',base?num(f.plano[begin.slice(0,4)]?.[1]):''],extra:[num(f.decimo[0]),num(f.decimo[1])],
  from:begin<=end?begin:end,to:flexMonth(f.prazo)&&f.prazo>=begin&&f.prazo<=end?f.prazo:end,
  mode:base?'atual':'novo',days:base?totalDays(p):(q?.dias||15),games:base?p.games.length:(q?.jogos??3),
  minDays:base?Math.min(totalDays(p),num(p.pri.minD)||totalDays(p)):10,minGames:base?Math.min(p.games.length,num(p.pri.minG)):(q?.jogos===0?0:1),
  bra:base?!!(p.pri.bra||braN(p)):q?q.bra!=='tanto':true,style:base?Math.max(0,CEN.slice(0,4).findIndex(x=>x[1].hot===p.set.hot)):q?.est??1,
  countries:base?[...new Set(p.stops.map(s=>city(s.c).pais))]:q?.paises?.length?q.paises:['Portugal','Espanha'],
  economy:true,lessCities:true,searched:false};
 const a={...def,...stored};
 // Se editaram a poupança em outra tela, voltar a usar os dados atualizados, não a simulação antiga.
 if(stored.planKey&&stored.planKey!==flexPlanKey(f)){
  a.by=[0,1].map(i=>num(f.plano[begin.slice(0,4)]?.[i]));a.extra=def.extra;a.from=def.from;a.to=def.to;a.searched=false;
 }
 if(!base)a.mode='novo';
 if(!flexMonth(a.from)||a.from<t)a.from=t;
 if(!flexMonth(a.to)||a.to>end)a.to=end;
 if(a.from>a.to)a.from=a.to;
 if(!Array.isArray(a.by)||a.by.length!==2)a.by=def.by;
 if(!Array.isArray(a.extra)||a.extra.length!==2)a.extra=def.extra;
 a.countries=Array.isArray(a.countries)?a.countries.filter(x=>typeof x==='string'):def.countries;
 if(!['atual','novo'].includes(a.mode))a.mode=def.mode;
 a.style=Math.min(3,Math.max(0,Math.round(num(a.style,def.style))));
 if(a.mode==='atual'){a.days=totalDays(p);a.games=p.games.length;a.bra=a.bra||p.games.some(g=>g.lock&&g.t==='bra')}
 a.minDays=Math.min(a.days,Math.max(3,num(a.minDays,def.minDays)));a.minGames=Math.min(a.games,Math.max(0,num(a.minGames,def.minGames)));
 if(a.bra&&a.games===0)a.bra=false;
 return a
}
// Usa a mesma contabilidade da poupança, com rendimento zero. O saldo já anotado não é contado duas vezes.
function flexForecast(s,p,a,today=iso(new Date())){
 const cap=flexPrev(p.start.slice(0,7)),hoje=today.slice(0,7),valid=flexMonth(a.from)&&flexMonth(a.to)&&a.from>=hoje&&a.to<=cap&&a.from<=a.to,
  nums=[...a.by,...a.extra],ok=valid&&nums.every(v=>v!==''&&Number.isFinite(+v)&&+v>=0&&+v<=1e7);
 if(!ok)return null;
 const M=flexMonths(a.from,a.to),plano=Object.fromEntries([...new Set(M.map(k=>k.slice(0,4)))].map(y=>[y,a.by.map(Number)]));
 const f=finance({...s,fin:{...s.fin,ini:a.from,prazo:a.to,plano,decimo:a.extra.map(Number),rend:0,meta:0}},p,budget(s,p),today);
 // Em uma viagem diferente, o dinheiro já pago na atual não pode ser usado novamente.
 const sunk=a.mode==='novo'?flexPaid(p):0,raw=f.fimP-sunk;
 return{n:M.length,monthly:nums[0]*1+nums[1]*1,initial:flexRound(f.util-sunk),
  additions:flexRound(f.fimP-f.util),total:Math.max(0,flexRound(raw)),raw:flexRound(raw),sunk,first:a.from,last:a.to}
}
function flexSavePlan(s,a,f,plan){
 const ys=new Set(flexMonths(a.from,a.to).map(k=>k.slice(0,4)));
 s.fin.ini=a.from;s.fin.prazo=a.to;s.fin.decimo=a.extra.map(Number);
 for(const y of ys)s.fin.plano[y]=a.by.map(Number);
 // O planejador detalhado pode incluir rendimento; aqui é uma projeção conservadora.
 s.fin.flexLimit=f.total;s.fin.flex={...structuredClone(a),planKey:flexPlanKey(s.fin),searched:true};
 if(s.quiz)s.quiz.orc=f.total;
 if(plan&&plan.stops.length)plan.teto=f.total
}
const flexBooked=x=>!!(x.hotel?.st&&x.hotel.st!=='Pesquisar')||x.hotel?.diaria!=null&&x.hotel.diaria!=='';
const flexOverride=(p,k)=>!!p.ov?.[k];
const flexNames=(s,p)=>p.stops.map(x=>cityOf(s,x.c).n).join(' → ');
function flexLimits(s,base,a){
 const country=Object.fromEntries(base.stops.map(x=>[x.c,cityOf(s,x.c).pais]));
 const mustCountries=new Set(Object.values(country));
 const minDays=Math.max(3,num(a.minDays)),minGames=Math.max(num(a.minGames),a.bra?1:0);
 return q=>{
  if(q.stops.length===0||totalDays(q)<minDays||q.games.length<minGames||a.bra&&!braN(q))return false;
  if([...mustCountries].some(k=>!q.stops.some(x=>cityOf(s,x.c).pais===k)))return false;
  if(base.stops.some(x=>(x.lock||flexBooked(x))&&!q.stops.some(y=>y.c===x.c&&y.n===x.n)))return false;
  if(base.games.some(g=>(g.lock||flexOverride(base,'g-'+g.id)||g.st==='Comprado')&&!q.games.some(x=>x.id===g.id)))return false;
  if(Object.keys(base.att).some(id=>(base.att[id].lock||flexOverride(base,'at-'+id))&&!q.att[id]))return false;
  if(q.games.some(g=>!q.stops.some(x=>x.c===g.c)))return false;
  return q.stops.every(x=>x.n>=Math.max(1,gamesIn(q,x.c).length+1)||base.stops.some(y=>y.c===x.c&&y.n===x.n))
 }
}
function flexEconomy(s,p){
 const q=structuredClone(p),changes=[];
 if(!q.stops.some(flexBooked)&&num(q.set.hot,1)>.85){q.set.hot=.85;changes.push('Hospedagem mais simples, com quarto privativo')}
 const food=Object.fromEntries(Object.entries(FOOD.eco).filter(([k])=>k!=='n'));let foodChanged=false;
 for(const k of Object.keys(food))if(!flexOverride(q,'f-'+k)&&num(q.set.food[k])>food[k]){q.set.food[k]=food[k];foodChanged=true}
 if(foodChanged){q.set.foodP='eco';changes.push('Refeições econômicas e mercados')}
 if(!flexOverride(q,'lemb')&&q.set.lemb>40){q.set.lemb=40;changes.push('Menos gastos com lembranças')}
 if(!flexOverride(q,'taxi')&&q.set.taxi>0){q.set.taxi=0;changes.push('Priorizar transporte público, sem táxis previstos')}
 let transport=false;
 q.stops.slice(1).forEach((x,i)=>{const a=q.stops[i].c,b=x.c,k=a+'-'+b;if(flexOverride(q,'t-'+k))return;const w=legOf(s,q,a,b),o=legOpts(s,a,b).filter(z=>z.e<w.e&&z.porta<=w.porta+3).sort((x,y)=>x.e-y.e)[0];if(o){q.trechos[k]=o.m;transport=true}});
 if(transport)changes.push('Trajetos mais baratos, com até 3 horas extras por trecho');
 return{p:q,changes}
}
function flexFree(s,p){
 const q=structuredClone(p),changes=[];let removed=0;
 for(const id of Object.keys(q.att)){
  const a=atrOf(s,id);if(!a||q.att[id].lock||flexOverride(q,'at-'+id)||!q.stops.some(x=>x.c===a.c)||!(a.p||a.bv)||a.bv&&flexOverride(q,'bv-'+a.bv.g))continue;
  const fr=Object.values(ATR).filter(x=>x.c===a.c&&!x.p&&!x.bv&&!q.att[x.id]).sort((x,y)=>(nivel(s,y.id)?.v??1)-(nivel(s,x.id)?.v??1)||y.s-x.s)[0];
  delete q.att[id];if(fr)q.att[fr.id]={};removed++
 }
 if(removed)changes.push(removed+' passeio(s) pago(s) substituído(s) por opções gratuitas ou tempo livre');
 return{p:q,changes}
}
function flexAdjust(s,base,a,limit){
 const out=[],ok=flexLimits(s,base,a),cost=p=>budget(s,p).total,old=cost(base);
 const add=(p,changes)=>{const t=cost(p);if(ok(p)&&t<old-.01)out.push({p,changes,t,kind:'atual'})};
 const econ=a.economy?flexEconomy(s,base):{p:structuredClone(base),changes:[]};
 add(econ.p,econ.changes);
 const free=a.economy?flexFree(s,econ.p):{p:structuredClone(econ.p),changes:[]};
 const initial={p:free.p,changes:[...econ.changes,...free.changes]};add(initial.p,initial.changes);
 const steps=(q,kind)=>{
  const L=[],push=(p,desc)=>{if(ok(p)){const t=cost(p);if(t<cost(q)-.01)L.push({p,t,desc})}};
  if(kind==='dias')for(const x of q.stops){if(x.lock||flexBooked(x)||flexOverride(q,'h-'+x.c)||x.n<=Math.max(2,gamesIn(q,x.c).length+1))continue;const n=structuredClone(q);n.stops.find(y=>y.c===x.c).n--;push(n,'Uma noite a menos em '+cityOf(s,x.c).n)}
  if(kind==='jogos')for(const g of q.games){if(g.lock||g.st==='Comprado'||flexOverride(q,'g-'+g.id)||g.t==='bra'&&a.bra)continue;const n=structuredClone(q);n.games=n.games.filter(x=>x.id!==g.id);push(n,'Menos um jogo'+(g.t==='bra'?' do Brasil':' de outra seleção'))}
  if(kind==='cidades'&&a.lessCities&&q.stops.length>1)for(const x of q.stops){
   if(x.lock||flexBooked(x)||gamesIn(q,x.c).length||flexOverride(q,'h-'+x.c)||flexOverride(q,'tx-'+x.c))continue;
   const ats=Object.keys(q.att).filter(id=>(q.att[id].livre?q.att[id].c:atrOf(s,id)?.c)===x.c);
   if(ats.some(id=>q.att[id].lock||flexOverride(q,'at-'+id)||atrOf(s,id)?.bv&&flexOverride(q,'bv-'+atrOf(s,id).bv.g)))continue;
   if(Object.keys(q.ov||{}).some(k=>k.startsWith('t-')&&k.split('-').slice(1).includes(x.c)))continue;
   const n=structuredClone(q),i=n.stops.findIndex(y=>y.c===x.c);n.stops.splice(i,1);ats.forEach(id=>delete n.att[id]);
   // A retirada de cidade pode liberar noites; manter a duração mínima escolhida.
   const missing=Math.max(0,num(a.minDays)-totalDays(n));if(missing){const dest=n.stops.filter(y=>!y.lock&&!flexBooked(y)&&!flexOverride(n,'h-'+y.c)).sort((u,v)=>cityOf(s,u.c).h-cityOf(s,v.c).h)[0];if(!dest||dest.n+missing>30)continue;dest.n+=missing}
   push(n,'Retirar '+cityOf(s,x.c).n+(missing?' e redistribuir '+missing+' noite(s)':''))
  }
  return L.sort((x,y)=>x.t-y.t)[0]
 };
 for(const order of [['dias','cidades','jogos'],['cidades','dias','jogos'],['jogos','dias','cidades']]){
  let q=initial.p,C=[...initial.changes];for(const kind of order){for(let i=0;i<60;i++){const n=steps(q,kind);if(!n)break;q=n.p;C=[...C,n.desc];add(q,C);if(cost(q)<=limit)break}if(cost(q)<=limit)break}
 }
 return out
}
// Gera combinações de destinos reais do catálogo, inclusive permanências em uma ou duas cidades.
function flexNew(s,reference,a,limit){
 const allowed=a.countries.length?Object.keys(CIDADES).filter(k=>!CIDADES[k].hide&&a.countries.includes(CIDADES[k].pais)):Object.keys(CIDADES).filter(k=>!CIDADES[k].hide&&['Portugal','Espanha'].includes(CIDADES[k].pais));
 const combos=new Map(),push=K=>{K=[...new Set(K)].filter(k=>allowed.includes(k));if(!K.length||a.countries.some(c=>!K.some(k=>CIDADES[k].pais===c)))return;const key=[...K].sort().join(',');if(!combos.has(key))combos.set(key,K)};
 MODELOS.forEach(m=>push(m.s.split(',').map(x=>x.replace(/[\d*]/g,''))));
 allowed.forEach((k,i)=>{push([k]);allowed.slice(i+1).forEach(l=>push([k,l]))});
 if(a.countries.length>2){push(a.countries.map(c=>allowed.filter(k=>CIDADES[k].pais===c).sort((x,y)=>CIDADES[x].h-CIDADES[y].h)[0]).filter(Boolean))}
 const days=[...new Set([a.days,a.minDays,...[7,10,12,15,18,20,25,30].filter(d=>d>=a.minDays&&d<=a.days)])],games=[...new Set([a.games,a.minGames,...[1,2,3,4].filter(g=>g>=a.minGames&&g<=a.games)])],styles=[...new Set([a.style,...(a.economy?[Math.min(a.style,1),0]:[])])],out=[];
 for(const K of combos.values())for(const D of days)for(const J of games){
  if(a.bra&&!J)continue;const S=K.map(c=>({c,n:CIDADES[c].q,g:0}));
  if(!poeJogos(S,J)||!encaixa(S,D-2)||S.some(x=>x.n>30))continue;
  const shape=S.map(x=>x.c+x.n+'*'.repeat(x.g)).join(',');
  for(const st of styles){
   let p=newPlan('Copa em '+[...new Set(K.map(k=>CIDADES[k].pais))].join(' e '),shape);
   p.start=reference.start;p.ritmo='e';p.set={...structuredClone(reference.set),miles:0,...structuredClone(CEN[st][1])};p.set.fx={...reference.set.fx};p.set.marg={...reference.set.marg};p.set.res=Math.max(num(reference.set.res),num(p.set.res));p.set.iof=reference.set.iof;
   if(!a.bra)p.games.forEach(g=>{g.t='any';g.p=180;g.fase='Fase de grupos'});
   p.pri={...PRI0(),minD:a.minDays,minG:a.minGames,bra:!!a.bra};p.teto=limit;
   if(!J)p.nome=p.nome.replace('Copa em','Viagem por');
   const changes=[];if(D<a.days)changes.push((a.days-D)+' dia(s) a menos que o desejado');if(J<a.games)changes.push((a.games-J)+' jogo(s) a menos que o desejado');if(st!==a.style)changes.push('Estilo '+ESTILOS[st].toLowerCase());
   out.push({p,t:budget(s,p).total,changes,kind:'novo',style:st});
   if(a.economy){const f=flexFree(s,p),t=budget(s,f.p).total;if(t<out.at(-1).t)out.push({p:f.p,t,changes:[...changes,...f.changes],kind:'novo',style:st})}
  }
 }
 return out
}
function flexRank(list,a,f,base){
 const unique=new Map();
 for(const c of list){const p=c.p,k=JSON.stringify([p.stops.map(x=>[x.c,x.n]),p.games.map(g=>g.c+':'+g.t),Object.keys(p.att).sort(),p.set.hot,p.set.food,p.set.lemb,p.trechos]);if(!unique.has(k))unique.set(k,c)}
 const L=[...unique.values()],loss=c=>Math.max(0,a.days-totalDays(c.p))*2+Math.max(0,a.games-c.p.games.length)*5+(c.kind==='atual'?Math.max(0,base.stops.length-c.p.stops.length)*3:Math.max(0,(a.style??1)-(c.style??1))*2)+c.changes.length*.1;
 const fit=L.filter(c=>c.t<=f.total).sort((x,y)=>loss(x)-loss(y)||x.t-y.t),near=L.filter(c=>c.t>f.total).sort((x,y)=>x.t-y.t||loss(x)-loss(y));
 const result=[],seen=new Set(),give=(c,label)=>{if(!c)return;const k=c.p.stops.map(x=>x.c).join(',')+'|'+totalDays(c.p)+'|'+c.p.games.length;if(seen.has(k))return;seen.add(k);result.push({...c,label})};
 if(fit.length){
  give(fit[0],'Mais próxima das preferências');
  give([...fit].sort((x,y)=>totalDays(y.p)-totalDays(x.p)||loss(x)-loss(y)||x.t-y.t).find(c=>totalDays(c.p)>totalDays(fit[0].p)),'Mais dias de viagem');
  const cheapest=[...fit].sort((x,y)=>x.t-y.t)[0];give(cheapest,'Menor custo encontrado');
  for(const c of fit){if(result.length>=3)break;give(c,'Outra opção dentro do limite')}
 }else for(const c of near){if(result.length>=3)break;give(c,result.length?'Outra alternativa':'Mais próxima do limite')}
 const exact=L.filter(c=>totalDays(c.p)===a.days&&c.p.games.length===a.games).sort((x,y)=>x.t-y.t)[0];
 return{result,fit:fit.length,closest:near[0]||null,cheapest:[...L].sort((x,y)=>x.t-y.t)[0]||null,exact:exact||null,all:L.length}
}
// Interface
const flexInput=(name,label,value,opts='')=>`<label class="f">${label}<input name="${name}" type="number" inputmode="decimal" value="${esc(value)}" ${opts} ${opts.includes('min=')?'':'min="0"'} ${opts.includes('max=')?'':'max="10000000"'} ${opts.includes('step=')?'':'step="0.01"'}></label>`;
const flexMonthSelect=(name,label,opts,value)=>`<label class="f">${label}<select name="${name}">${opts.map(k=>`<option value="${k}" ${k===value?'selected':''}>${mesL(k)}</option>`).join('')}</select></label>`;
function flexRead(){
 const form=$('flex-form');if(!form)return null;const d=new FormData(form),val=k=>d.get(k)===''?'':Number(d.get(k)),a={...flexDefaults(),by:[val('v0'),val('v1')],extra:[val('e0'),val('e1')],from:d.get('from'),to:d.get('to'),mode:d.get('mode')||'novo',days:val('days'),games:val('games'),minDays:val('minDays'),minGames:val('minGames'),bra:d.has('bra'),style:val('style'),countries:d.getAll('country'),economy:d.has('economy'),lessCities:d.has('lessCities')};
 if(a.mode==='atual'){a.days=totalDays(MAIN());a.games=MAIN().games.length;a.bra=a.bra||MAIN().games.some(g=>g.lock&&g.t==='bra');a.style=flexDefaults().style}
 if(a.games===0)a.bra=false;return a
}
function flexSummary(a){
 const f=flexForecast(ST,MAIN(),a);if(!f)return '<p class="mut">Informe os dois valores mensais e escolha um período válido. Use 0 se uma pessoa não for contribuir.</p>';
 const b=flexHas()&&a.mode==='atual'?budget(ST,MAIN()).total:null,delta=b==null?0:f.total-b;
 return `<p class="mut sm">Orçamento final projetado do casal</p><p class="big" id="flex-total">${brlDetalhe(f.total)}</p><p class="sm">${brlDetalhe(f.monthly)} por mês · ${pl(f.n,'mês','meses')} · sem rendimento futuro</p>
 <div class="flex-break"><span>Já destinado à viagem${a.mode==='novo'?' (disponível)':''}<b>${brlDetalhe(f.initial)}</b></span><span>Novos aportes e extras previstos<b>${brlDetalhe(f.additions)}</b></span></div>
 ${b==null?'':`<div class="bar" style="margin:12px 0 8px"><i style="width:${Math.max(0,Math.min(100,b?f.total/b*100:100))}%;background:${delta<0?'var(--red)':'var(--ok)'}"></i></div><p><b>${delta<-.01?brlDetalhe(-delta)+' a menos que o custo atual':'Sobram '+brlDetalhe(Math.max(0,delta))}</b> · viagem de ${brlDetalhe(b)}</p>`}
 ${f.sunk?`<p class="sm mut" style="margin-top:8px">${brlDetalhe(f.sunk)} já pagos na viagem atual não entram como dinheiro disponível para outra.</p>`:''}`;
}
function flexCard(c,i,f,base){
 const p=c.p,dt=totalDays(p),gn=p.games.length,left=f.total-c.t,baseCost=base?budget(ST,base).total:0;
 const notes=[...new Set(c.changes)],first=p.stops[0].c;
 return `<article class="flex-option"><div class="ph">${fotoDe([first],first,city(first).n)}</div><div class="flex-option-body"><p class="sm mut">${esc(c.label||'')}</p><span class="tag ${left>=0?'conf':'cand'}">${left>=0?'Cabe no orçamento':'Acima do orçamento'}</span><h3>${esc(c.kind==='atual'?p.stops.map(x=>city(x.c).n).join(' + '):p.nome)}</h3><p class="sm mut">${esc(flexNames(ST,p))}</p><p class="flex-option-meta">${pl(dt,'dia','dias')} · ${pl(gn,'jogo','jogos')}${braN(p)?' · Brasil previsto':''}</p><p class="flex-price">${brlDetalhe(c.t)}</p><p class="sm"><b class="${left>=0?'pos1':''}">${left>=0?'Sobram '+brlDetalhe(left):'Faltam '+brlDetalhe(-left)}</b>${c.kind==='atual'?' · Economia de '+brlDetalhe(baseCost-c.t):''}</p>${notes.length?`<details class="cat"><summary>O que muda (${notes.length})</summary><ul class="flex-list">${notes.map(n=>'<li>'+esc(n)+'</li>').join('')}</ul></details>`:'<p class="sm mut" style="margin:10px 0">Mantém os dias, jogos e estilo solicitados.</p>'}<details class="cat"><summary>Ver composição do valor</summary>${budget(ST,p).cats.map(c=>`<p class="sb sm" style="padding:5px 0"><span>${c.n}</span><b>${brlDetalhe(c.t)}</b></p>`).join('')}</details><button class="pri larga" style="margin-top:12px" data-a="flexchoose" data-x="${i}">${c.kind==='atual'?'Aplicar estes ajustes':flexHas()?'Salvar como alternativa':'Escolher este roteiro'}</button></div></article>`
}
function flexResults(a,f){
 const p=MAIN(),base=a.mode==='atual'&&flexHas()?p:null,cost=base?budget(ST,p).total:null;
 if(!f||!a.searched)return '';
 const C=base?flexAdjust(ST,p,a,f.total):flexNew(ST,p,a,f.total),R=flexRank(C,a,f,p);ui.flexOptions=R.result;ui.flexProjection=f;ui.flexSearch=structuredClone(a);
 const gap=R.cheapest?Math.max(0,R.cheapest.t-f.total):cost==null?0:Math.max(0,cost-f.total);
 return `<section id="flex-results"><h2>${base?'Ajustes possíveis no seu roteiro':'Roteiros para o seu orçamento'}</h2>
 ${base&&cost<=f.total?`<div class="res" style="margin-top:12px"><b>Seu roteiro atual já cabe!</b><p>Não é necessário cortar nada. Sobram ${brlDetalhe(f.total-cost)}.</p></div>`:''}
 ${!R.fit&&!(base&&cost<=f.total)?`<div class="res no" style="margin-top:12px"><b>${R.cheapest?'Nenhuma das opções testadas cabe inteiramente no limite':'Não encontramos opções com as condições escolhidas'}</b><p style="margin-top:6px">${R.cheapest?`A alternativa mais barata encontrada com essas condições custa ${brlDetalhe(R.cheapest.t)}. Faltariam ${brlDetalhe(gap)}${f.n?' (cerca de '+brlDetalhe(gap/f.n)+'/mês a mais para o casal)':''}.`:'Revise os dias mínimos, os jogos ou os destinos. As condições protegidas não serão alteradas automaticamente.'}</p>${R.cheapest?'<p class="sm" style="margin-top:6px">As opções abaixo continuam acima do limite. Ajuste os aportes ou flexibilize as preferências antes de escolher.</p>':''}</div>`:R.fit?`<p class="mut" style="margin-top:8px">Encontramos opções dentro do limite, incluindo alternativas que mantêm mais do que vocês querem fazer.</p>`:''}
 ${R.exact&&R.exact.t>f.total&&R.fit&&!(base&&cost<=f.total)?`<div class="al" style="margin-top:14px"><span>Para manter ${a.days} dias e ${a.games} jogos, a menor estimativa encontrada é ${brlDetalhe(R.exact.t)}. Precisariam aumentar o orçamento em ${brlDetalhe(R.exact.t-f.total)}${f.n?' (cerca de '+brlDetalhe((R.exact.t-f.total)/f.n)+' por mês, juntos)':''}.</span></div>`:''}
 ${R.result.length?`<div class="flex-options">${R.result.map((c,i)=>flexCard(c,i,f,base)).join('')}</div>`:base&&cost<=f.total?'<p class="mut sm" style="margin-top:12px">Não há outros cortes úteis sem mudar as condições escolhidas.</p>':''}
 <p class="sm mut" style="margin-top:16px">Valores estimados para 2030 com as premissas do site: passagens, hospedagem, alimentação, transporte, passeios, ingressos, taxas e reserva. Não há garantia de disponibilidade nem de jogo do Brasil nessas cidades. Mesmo cabendo no valor final, ingressos e passagens podem exigir dinheiro antecipado.</p></section>`
}
function flexFormHTML(a){
 const month=iso(new Date()).slice(0,7),end=flexEnd(),opts=flexMonths(month,end),base=flexHas(),p=MAIN(),countries=[...new Set([...Object.values(CIDADES).filter(c=>!c.hide).map(c=>c.pais),...a.countries])],from=a.from,to=a.to;
 if(!opts.length)return `<section><h1>Orçamento flexível</h1><p>O prazo para juntar antes da viagem já terminou. Confira a data de partida em Minha viagem.</p></section>`;
 return `<section class="flex-page"><h1>Orçamento flexível</h1><p class="mut" style="margin:6px 0 18px">Comece pelo que cabe no bolso. Veja quanto vocês terão antes da Copa e quais viagens esse valor permite.</p>
 <form id="flex-form" novalidate>
 <h2>Quanto conseguem guardar?</h2><div class="g2" style="margin:12px 0">${flexInput('v0',esc(ST.nomes[0])+' por mês (R$)',a.by[0],'required placeholder="0"')}${flexInput('v1',esc(ST.nomes[1])+' por mês (R$)',a.by[1],'required placeholder="0"')}</div>
 <div class="g2">${flexMonthSelect('from','Primeiro aporte',opts,from)}${flexMonthSelect('to','Último aporte',opts,to)}</div>
 <details class="cat" id="flex-extras"><summary>13º e extras anuais</summary><div class="g2" style="padding-bottom:12px">${flexInput('e0',esc(ST.nomes[0])+' em dezembro (R$)',a.extra[0])}${flexInput('e1',esc(ST.nomes[1])+' em dezembro (R$)',a.extra[1])}</div><p class="sm mut" style="padding-bottom:12px">O extra de dezembro conta apenas nos anos do período escolhido. O saldo já anotado em Nosso dinheiro entra automaticamente na projeção. Não informe os valores já guardados novamente como aportes.</p></details>
 <div class="flex-proj" id="flex-summary" aria-live="polite">${flexSummary(a)}</div>
 <h2 style="margin-top:24px">Que viagem vocês querem?</h2>
 ${base?`<label class="f" style="margin:12px 0">Buscar opções para<select name="mode"><option value="atual" ${a.mode==='atual'?'selected':''}>Ajustar minha viagem atual</option><option value="novo" ${a.mode==='novo'?'selected':''}>Descobrir outro roteiro</option></select></label>`:'<input type="hidden" name="mode" value="novo">'}
 <div id="flex-novo" ${a.mode==='atual'?'hidden':''}><details class="cat" id="flex-pref"><summary>Destinos, dias, jogos e estilo</summary><p class="sm mut" id="flex-pref-summary">${a.days} dias · ${a.games} jogos · ${esc(a.countries.join(' e ')||'Portugal e Espanha')} · ${ESTILOS[a.style]}</p><div class="g2" style="margin-top:12px">${flexInput('days','Dias desejados',a.days,'max="60" min="5" step="1" required')}${flexInput('games','Jogos desejados',a.games,'max="9" min="0" step="1" required')}</div><label class="f" style="margin-top:12px">Estilo preferido<select name="style">${ESTILOS.map((n,k)=>`<option value="${k}" ${a.style===k?'selected':''}>${n}</option>`).join('')}</select></label>
 <details class="cat" id="flex-dest" open><summary>Países da viagem</summary><div class="flex-countries">${countries.map(c=>`<label class="ck"><input name="country" type="checkbox" value="${esc(c)}" ${a.countries.includes(c)?'checked':''}>${esc(c)}</label>`).join('')}</div><p class="mut sm" style="padding:8px 0 12px">Todos os países selecionados precisam aparecer; sem seleção, buscamos Portugal e Espanha.</p></details></details><p class="sm mut" id="flex-pref-short" style="margin-top:5px">${a.days} dias · ${a.games} jogos · ${esc(a.countries.join(' e ')||'Portugal e Espanha')} · ${ESTILOS[a.style]}</p></div>
 <p id="flex-atual" class="mut sm" style="margin:10px 0" ${a.mode==='atual'?'':'hidden'}>${base?`Hoje: ${totalDays(p)} dias, ${p.games.length} jogos e ${esc(flexNames(ST,p))}. Os países atuais, reservas, valores personalizados por item, pagamentos e itens com cadeado serão respeitados.`:''}</p>
 <details class="cat" id="flex-conditions"><summary>O que pode mudar para caber no bolso?</summary><div class="g2" style="padding:8px 0">${flexInput('minDays','Mínimo de dias',a.minDays,'min="3" max="60" step="1" required')}${flexInput('minGames','Mínimo de jogos',a.minGames,'min="0" max="9" step="1" required')}</div>
 <label class="ck"><input type="checkbox" name="bra" ${a.bra?'checked':''}>Preservar pelo menos um jogo do Brasil</label><label class="ck"><input type="checkbox" name="economy" ${a.economy?'checked':''}>Aceito opções mais econômicas de hotel, comida e passeios</label>
 <label class="ck" id="flex-city-opt" ${a.mode==='atual'?'':'hidden'}><input type="checkbox" name="lessCities" ${a.lessCities?'checked':''}>Aceito retirar cidades, mantendo os países</label></details><p id="flex-min-short" class="sm mut" style="margin-top:5px">Mínimo de ${a.minDays} dias e ${a.minGames} jogo(s)${a.bra?', com Brasil':''}.</p>
 <div class="row" style="margin-top:16px"><button type="button" class="pri larga" data-a="flexsearch">Ver o que cabe no orçamento</button><button type="button" class="larga" data-a="flexsave">Salvar limite e plano mensal</button></div><p class="sm mut" style="margin-top:8px">Salvar atualiza o plano de aportes. No modo de ajustar a viagem atual, atualiza também seu limite, sem mudar o roteiro ou os pagamentos. A projeção é sem rendimento; o rendimento configurado e eventual meta fixa da poupança permanecem.</p>
 </form></section>`
}
VIEWS['financas/flexivel']=()=>{const a=flexDefaults(),f=flexForecast(ST,MAIN(),a);return flexFormHTML(a)+flexResults(a,f)};
function flexToggle(a){
 $('flex-novo').hidden=a.mode==='atual';$('flex-atual').hidden=a.mode!=='atual';$('flex-city-opt').hidden=a.mode!=='atual';
}
function flexRefresh(e){
 if(!e.target.closest?.('#flex-form'))return;const a=flexRead();if(!a)return;
 flexToggle(a);$('flex-summary').innerHTML=flexSummary(a);
 const pref=[a.days+' dias',a.games+' jogos',a.countries.join(' e ')||'Portugal e Espanha',ESTILOS[a.style]].join(' · ');
 if($('flex-pref-short'))$('flex-pref-short').textContent=pref;if($('flex-pref-summary'))$('flex-pref-summary').textContent=pref;
 $('flex-min-short').textContent='Mínimo de '+a.minDays+' dias e '+a.minGames+' jogo(s)'+(a.bra?', com Brasil.':'.');
 const r=$('flex-results');if(r){r.hidden=true;ui.flexOptions=null}
}
document.addEventListener('input',flexRefresh);document.addEventListener('change',flexRefresh);document.addEventListener('submit',e=>{if(e.target.id==='flex-form'){e.preventDefault();ACT.flexsearch()}});
function flexValidate(){
 const a=flexRead();if(!a)return null;
 if(!flexForecast(ST,MAIN(),a)){toast('Confira os valores e o período dos aportes',0);return null}
 if(!Number.isInteger(a.days)||a.days<(a.mode==='novo'?5:3)||a.days>60||!Number.isInteger(a.games)||a.games<0||a.games>9||!Number.isInteger(a.minDays)||a.minDays<3||a.minDays>a.days||!Number.isInteger(a.minGames)||a.minGames<0||a.minGames>a.games||a.bra&&!a.games||!Number.isInteger(a.style)||a.style<0||a.style>3){$('flex-conditions').open=true;if($('flex-pref'))$('flex-pref').open=true;toast('Confira os dias e jogos: o mínimo não pode superar o desejado',0);return null}
 if(a.bra&&a.minGames===0)a.minGames=1;a.searched=true;a.planKey=flexPlanKey(ST.fin);return a
}
ACT.flexsearch=()=>{const a=flexValidate();if(!a)return;change(s=>{s.fin.flex=a},'Simulação atualizada',1);$('flex-results')?.scrollIntoView({behavior:'smooth',block:'start'})};
ACT.flexsave=()=>{const a=flexValidate();if(!a)return;const f=flexForecast(ST,MAIN(),a);change(s=>flexSavePlan(s,a,f,a.mode==='atual'?MAIN():null),'Plano mensal e limite salvos')};
ACT.flexchoose=async i=>{
 const c=ui.flexOptions?.[+i],a=ui.flexSearch,f=ui.flexProjection;if(!c||!a||!f)return;
 const name=c.kind==='atual'?'Aplicar ajustes à viagem atual?':flexHas()?'Salvar uma alternativa?':'Escolher este roteiro?';
 const hadCurrent=flexHas(),gap=c.t-f.total,desc=gap>0?' Esta opção ainda ultrapassa o limite em '+brlDetalhe(gap)+'.':' Esta opção está dentro do limite.';
 if(!await ask(name,esc(flexNames(ST,c.p)+'. '+brlDetalhe(c.t)+'.'+desc+(c.kind==='novo'&&hadCurrent?' A viagem e o plano mensal atuais não serão alterados.':' O plano mensal também será salvo.')),'Confirmar'))return;
 // Uma alternativa nova não sobrescreve o roteiro principal nem copia reservas de outro roteiro.
 if(c.kind==='novo'&&ST.planos.length>=30)return toast('Limite de 30 roteiros. Revise os salvos antes de criar outro.',0);
 change(s=>{
  if(c.kind==='atual'){const p=MAIN();Object.assign(p,structuredClone(c.p));p.pri={...p.pri,minD:a.minDays,minG:a.minGames,bra:a.bra};flexSavePlan(s,a,f,p)}
  else{const p=structuredClone(c.p);p.id=uid();p.et=0;p.teto=f.total;s.planos.push(p);if(!hadCurrent){s.principal=s.atual=p.id;flexSavePlan(s,{...a,mode:'atual',searched:false},f,p)}}
 },c.kind==='atual'?'Ajustes aplicados':flexHas()?'Roteiro salvo':'Roteiro escolhido');
 if(c.kind==='atual'||!hadCurrent)ir('financas/orcamento');else ir('mais/salvos')
};
