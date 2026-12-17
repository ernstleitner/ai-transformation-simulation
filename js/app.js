// SPDX-License-Identifier: AGPL-3.0-or-later
// KI-Automatisierung Rechner. Siehe LICENSE und README.md.
// Oberfläche: Regler, Kennzahlen, Diagramme und Tabelle.
const nf=d=>new Intl.NumberFormat('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=(x,d=0)=>nf(d).format(x*100)+' %';
const $=id=>document.getElementById(id);
function el(tag,attrs,text){const e=document.createElement(tag);for(const k in attrs||{})e.setAttribute(k,attrs[k]);if(text!=null)e.textContent=text;return e;}
function sv(tag,attrs,style){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs||{})e.setAttribute(k,attrs[k]);for(const k in style||{})e.style[k]=style[k];return e;}
const DEFS={};
function fmtCtl(v,u){return u==='H'?(v?'alle '+nf(1).format(v)+' Jahre':'konstant'):u==='%'?nf(v%1?(v*10%1?2:1):0).format(v)+' %':u==='J'?nf(1).format(v)+' Jahre':nf(2).format(v).replace(/,?0+$/,'')||'0';}
const ON={};
function setGroup(g,on,open){
  if(on!=null&&g.sw){g.sw.checked=on;ON[g.key]=on;}
  const isOn=!g.sw||g.sw.checked;
  if(open!=null)g.open=open;
  g.box.classList.toggle('off',!isOn);
  g.btn.setAttribute('aria-expanded',String(isOn&&g.open));
  g.btn.disabled=!isOn;
  g.body.hidden=!(isOn&&g.open);
  g.state.textContent=isOn?'':'aus';
}
const GROUPS=[];
function buildControls(){
  const form=$('controls'),pre=$('presets');
  PRESETS.forEach(([name,vals],i)=>{const b=el('button',{type:'button',id:'preset'+i,'aria-pressed':'false'},name);
    b.addEventListener('click',()=>{for(const k in vals){$(k).value=vals[k];}update();});pre.append(b);});
  const rs=el('button',{type:'button',id:'reset'},'Alles zurücksetzen');
  rs.addEventListener('click',()=>{for(const k in DEFS)$(k).value=DEFS[k];GROUPS.forEach(g=>setGroup(g,true));update();});pre.append(rs);
  CTL.forEach(([group,items],gi)=>{
    const sw=SWITCH[group],g={key:sw&&sw.key,open:gi===0};
    g.box=el('div',{class:'grp'});
    const head=el('div',{class:'grp-h'});
    g.btn=el('button',{type:'button',class:'grp-t',id:'grp'+gi,'aria-controls':'grpb'+gi});
    g.state=el('span',{class:'grp-s'});
    g.btn.append(el('span',{class:'chev','aria-hidden':'true'}),el('span',null,group),g.state);
    head.append(g.btn);
    if(sw){g.sw=el('input',{type:'checkbox',role:'switch',class:'sw',id:'sw_'+sw.key,'aria-label':group+' einschalten'});g.sw.checked=true;ON[sw.key]=true;
      g.sw.addEventListener('change',()=>{ON[sw.key]=g.sw.checked;setGroup(g,null,g.sw.checked?true:g.open);update();});head.append(g.sw);}
    g.body=el('div',{class:'grp-b',id:'grpb'+gi,role:'group','aria-labelledby':'grp'+gi});
    for(const [id,label,min,max,step,def,unit,hint] of items){
      DEFS[id]=def;
      const d=el('div',{class:'ctl'});
      d.append(el('label',{for:id},label),el('output',{id:id+'_o',for:id}),
        el('input',{type:'range',id,min,max,step,value:def,'data-unit':unit}));
      if(hint)d.append(el('small',null,hint));
      g.body.append(d);
    }
    g.btn.addEventListener('click',()=>setGroup(g,null,!g.open));
    g.box.append(head,g.body);form.append(g.box);GROUPS.push(g);setGroup(g);
  });
  form.addEventListener('input',e=>{if(e.target.type==='range')update();});
  form.addEventListener('submit',e=>e.preventDefault());
}
function readParams(){
  const p={U0:.03};
  for(const [group,items] of CTL){
    for(const [id,,,,,,unit] of items){
      const v=+$(id).value;$(id+'_o').textContent=fmtCtl(v,unit);p[id]=unit==='%'?v/100:v;}
    const sw=SWITCH[group];if(sw&&!ON[sw.key])Object.assign(p,sw.off);
  }
  PRESETS.forEach(([,vals],i)=>{$('preset'+i).setAttribute('aria-pressed',Object.keys(vals).every(k=>+$(k).value===vals[k]));});
  return p;
}
const YEARS=[];for(let y=2027;y<=2050;y++)YEARS.push(y);
function chart(host,cfg){
  const W=Math.max(300,host.clientWidth),H=260,m={l:44,r:52,t:12,b:26};
  const pw=W-m.l-m.r,ph=H-m.t-m.b,n=cfg.t.length;
  const x=i=>m.l+pw*i/(n-1),y=v=>m.t+ph*(1-Math.min(v,cfg.ymax)/cfg.ymax);
  host.querySelector('svg')?.remove();
  const svg=sv('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,'aria-hidden':'true'});
  for(let k=0;k<=4;k++){const v=cfg.ymax*k/4,yy=y(v);
    svg.append(sv('line',{x1:m.l,x2:m.l+pw,y1:yy,y2:yy,'stroke-width':1},{stroke:k?'var(--grid)':'var(--axis)'}));
    const t=sv('text',{x:m.l-8,y:yy+4,'text-anchor':'end'},{fill:'var(--ink2)'});t.textContent=cfg.tick?cfg.tick(v):nf((cfg.ymax*25)%1>1e-9?1:0).format(v*100)+' %';svg.append(t);}
  for(const yr of [2027,2030,2035,2040,2045,2050]){const i=(yr-2027)*10;
    const t=sv('text',{x:x(i),y:H-6,'text-anchor':yr===2027?'start':'middle'},{fill:'var(--ink2)'});t.textContent=yr;svg.append(t);}
  if(cfg.ref){const yy=y(cfg.ref.value);
    svg.append(sv('line',{x1:m.l,x2:m.l+pw,y1:yy,y2:yy,'stroke-width':1.5,'stroke-dasharray':'6 4'},{stroke:'var(--ink2)'}));}
  for(const s of cfg.series){
    const pts=s.v.map((v,i)=>x(i).toFixed(1)+','+y(v).toFixed(1));
    if(s.area)svg.append(sv('path',{d:'M'+pts.join('L')+`L${x(n-1)},${y(0)}L${x(0)},${y(0)}Z`,'fill-opacity':.1},{fill:s.color}));
    svg.append(sv('path',Object.assign({d:'M'+pts.join('L'),fill:'none','stroke-width':s.dash?1.5:2,'stroke-linejoin':'round','stroke-linecap':'round'},s.dash?{'stroke-dasharray':'6 4'}:{}),{stroke:s.color}));
    if(s.end){const v=s.v[n-1];
      svg.append(sv('circle',{cx:x(n-1),cy:y(v),r:4,'stroke-width':2},{fill:s.color,stroke:'var(--surface)'}));
      const t=sv('text',{x:x(n-1)+8,y:y(v)+4,'font-weight':600},{fill:'var(--ink)'});t.textContent=cfg.fmt?cfg.fmt(v):pct(v,cfg.ymax<0.2?1:0);svg.append(t);}
  }
  const cross=sv('line',{y1:m.t,y2:m.t+ph,'stroke-width':1,visibility:'hidden'},{stroke:'var(--axis)'});svg.append(cross);
  const dots=cfg.series.map(s=>{const c=sv('circle',{r:4,'stroke-width':2,visibility:'hidden'},{fill:s.color,stroke:'var(--surface)'});svg.append(c);return c;});
  host.prepend(svg);
  let tip=host.querySelector('.tip');if(!tip){tip=el('div',{class:'tip'});host.append(tip);}
  let cur=-1;
  function show(yi){
    cur=Math.max(0,Math.min(YEARS.length-1,yi));const i=cur*10;
    cross.setAttribute('x1',x(i));cross.setAttribute('x2',x(i));cross.setAttribute('visibility','visible');
    cfg.series.forEach((s,k)=>{dots[k].setAttribute('cx',x(i));dots[k].setAttribute('cy',y(s.v[i]));dots[k].setAttribute('visibility','visible');});
    tip.replaceChildren(el('div',{class:'h'},'Anfang '+YEARS[cur]));
    cfg.series.forEach(s=>{const r=el('div',{class:'r'}),sp=el('span');const k=el('i',{class:s.dash?'key dash':'key'});if(!s.dash)k.style.borderColor=s.color;
      sp.append(k,document.createTextNode(s.name));r.append(sp,el('b',null,cfg.fmt?cfg.fmt(s.v[i]):pct(s.v[i],1)));tip.append(r);});
    if(cfg.ref){const r=el('div',{class:'r'}),sp=el('span');sp.append(el('i',{class:'key dash'}),document.createTextNode(cfg.ref.name));
      r.append(sp,el('b',null,pct(cfg.ref.value,1)));tip.append(r);}
    if(cfg.note)[].concat(cfg.note(i)).forEach((x,k)=>tip.append(el('div',{class:k?'n2':'n'},x)));
    tip.style.display='block';
    const left=x(i)+12+tip.offsetWidth>W?x(i)-12-tip.offsetWidth:x(i)+12;tip.style.left=Math.max(0,left)+'px';
  }
  function hide(){cur=-1;cross.setAttribute('visibility','hidden');dots.forEach(d=>d.setAttribute('visibility','hidden'));tip.style.display='none';}
  host.onpointermove=e=>{const r=svg.getBoundingClientRect();show(Math.round(((e.clientX-r.left)*W/r.width-m.l)/pw*(YEARS.length-1)));};
  host.onpointerleave=hide;host.onblur=hide;
  host.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show((cur<0?0:cur)+(e.key==='ArrowRight'?1:-1));}else if(e.key==='Escape')hide();};
}
function legend(id,series,ref){
  const h=$(id);h.replaceChildren();
  for(const s of series){const sp=el('span');const k=el('i',{class:s.dash?'key dash':'key'});if(!s.dash)k.style.borderColor=s.color;sp.append(k,document.createTextNode(s.name));h.append(sp);}
  if(ref){const sp=el('span');sp.append(el('i',{class:'key dash'}),document.createTextNode(ref.name+' ('+pct(ref.value)+')'));h.append(sp);}
}
function tile(label,value,sub){const d=el('div',{class:'tile'});d.append(el('div',{class:'l'},label),el('div',{class:'v'},value),el('div',{class:'s'},sub||''));return d;}
function update(){
  const p=readParams(),o=simulate(p),n=o.t.length;
  const Fe=o.F[n-1];const when=f=>{const i=o.U.findIndex(u=>u>=f*Fe-1e-9);return i<0?null:i;};
  const i50=when(.5),i90=when(.9);
  const yr=i=>i==null?'nach 2050':String(Math.floor(o.t[i]+1e-9));
  const xm=Math.max(...o.X),ix=o.X.indexOf(xm),gp=o.Uf.map((u,i)=>u-o.Us[0][i]),gm=Math.max(...gp),ig=gp.indexOf(gm);const am=Math.max(...o.A),ia=o.A.indexOf(am),bm=Math.max(...o.B),ib=o.B.indexOf(bm),qm=Math.min(...o.qe),em=Math.max(...o.E);
  const lim=i90==null?n:Math.max(i90,1),cnt={};
  for(let i=0;i<lim;i++)cnt[o.brake[i]]=(cnt[o.brake[i]]||0)+1;
  const top=Object.entries(cnt).filter(e=>e[0]!=='keine').sort((a,b)=>b[1]-a[1])[0]||['keine',0];
  
  $('tiles').replaceChildren(
    tile('Zur Hälfte umgesetzt',yr(i50),'50 % der Fähigkeit von 2050 ('+pct(Fe)+') ersetzt'),
    tile('Denkarbeit ersetzt 2050',pct(o.U[n-1]),'90 % der Fähigkeit erreicht: '+yr(i90)),
    ON.rob?tile('Körperliche Arbeit ersetzt 2050',pct(o.Ur[n-1]),'Fähigkeit der Roboter dann: '+pct(o.Fr[n-1])):tile('Körperliche Arbeit ersetzt 2050','aus','Roboter sind ausgeschaltet'),
    tile('Stärkste Bremse',top[0],'bindend in '+nf(0).format(top[1]/10)+' von '+nf(0).format(lim/10)+' Jahren'),
    tile('Höchste zusätzliche Arbeitslosigkeit',pct(am,1),'erreicht '+Math.floor(o.t[ia])+', Anfang 2050: '+pct(o.A[n-1],1)),
    ON.fund?tile('Staatsfonds 2050',pct(o.S[n-1])+' des BIP','Ausschüttung dann '+pct(o.P[n-1],1)+' des BIP pro Jahr'):tile('Staatsfonds 2050','aus','Der Staatsfonds ist ausgeschaltet'),
    tile('Zusätzliche Staatsschuld 2050',pct(o.D[n-1])+' des BIP',ON.fund?'mit Zinsen und Einzahlungen in den Fonds':'mit Zinsen'),
    tile('Niedrigster Lohnersatz',pct(qm),qm<p.q-1e-6?'statt der gewollten '+pct(p.q)+', wegen der Haushaltsgrenze':ON.limit?'wie gewollt, die Haushaltsgrenze greift nicht':'wie gewollt, die Haushaltsgrenze ist ausgeschaltet'),
    !ON.exp?tile('Höchster Exportverlust','aus','Der Exportwettbewerb ist ausgeschaltet'):tile('Höchster Exportverlust',pct(Math.max(0,xm),1),'der Exporte, erreicht '+Math.floor(o.t[ix])+', das sind '+pct(Math.max(0,xm)*p.eshare,1)+' des BIP'),
    !ON.cons?tile('Größte Konsumlücke','aus','Konsum und Nachfrage sind ausgeschaltet'):tile('Größte Konsumlücke',pct(Math.max(...o.G),1)+' des BIP','erreicht '+Math.floor(o.t[o.G.indexOf(Math.max(...o.G))])+', BIP-Verlust bis '+pct(Math.max(...o.Yl),1)),
    !ON.wage?tile('Löhne der Beschäftigten 2050','aus','Der Lohnrückgang ist ausgeschaltet'):tile('Löhne der Beschäftigten 2050','−'+pct(1-o.om[n-1],1),'real gegenüber dem Trend, Untergrenze −'+pct(p.prem/(1+p.prem),1)),
    tile('BIP 2050','+'+pct(o.Y[n-1]-1)+' real','gegenüber heute, davon Trend ohne KI +'+pct(o.Yt[n-1]-1)));
  const s1=[{name:'Fähigkeit der KI',color:'var(--s2)',v:o.F},{name:'Rechenkapazität',color:'var(--s3)',v:o.C},{name:'Umsetzung',color:'var(--s1)',v:o.U,area:true,end:true}];
  const s2=[{name:'Wenig regulierte Privatwirtschaft',color:'var(--s5)',v:o.Us[0]},{name:'Regulierte Branchen',color:'var(--s6)',v:o.Us[1]},{name:'Öffentlicher Sektor',color:'var(--s7)',v:o.Us[2]},{name:'Privatwirtschaft im Ausland',color:'var(--ink2)',v:o.Uf,dash:true}];
  const sR=[{name:'Fähigkeit der Roboter',color:'var(--s2)',v:o.Fr},{name:'Produktionskapazität',color:'var(--s3)',v:o.Cr},{name:'Umsetzung',color:'var(--s1)',v:o.Ur,area:true,end:true}];
  const s7=[{name:'Verlorene Exporte',color:'var(--s3)',v:o.X.map(x=>Math.max(0,x)),area:true,end:true}];
  const s3=[{name:'Zusätzliche Arbeitslosigkeit',color:'var(--s4)',v:o.A,area:true,end:true}];
  const ref=ON.pol?{name:'Schwelle der Politik',value:p.theta}:undefined;
  const s4=[{name:'Haushaltslücke',color:'var(--s8)',v:o.B,area:true,end:true}],ref4=ON.limit?{name:'Höchste Lücke',value:p.defmax}:undefined;
  const y4=Math.max(.04,Math.ceil(Math.max(bm,ON.limit?p.defmax:0)*1.15*50)/50);
  const y3=Math.max(.12,Math.ceil(Math.max(am,ON.pol?p.theta:0)*1.15*25)/25);
  legend('lg1',s1);legend('lg2',s2);legend('lg3',[],ref);legend('lg4',[],ref4);
  const s5=[{name:'Trend ohne KI',color:'var(--ink2)',v:o.Yt,dash:true},{name:'Mit Automatisierung',color:'var(--s6)',v:o.Y,area:true,end:true}];
  const ym=o.Y[n-1],u5=ym<=2?.4:ym<=4?.8:ym<=10?2:4,idx=v=>nf(0).format(v*100);
  const dm=Math.max(...o.D),s6=[{name:'Zusätzliche Staatsschuld',color:'var(--s8)',v:o.D.map(d=>Math.max(0,d)),end:true},{name:'Vermögen des Staatsfonds',color:'var(--s6)',v:o.S,area:true,end:true}];legend('lg6',s6);
  legend('lg5',s5);
  chart($('c5'),{t:o.t,series:s5,ymax:Math.ceil(ym*1.05/u5)*u5,fmt:idx,tick:idx});
  chart($('c6'),{t:o.t,series:s6,ymax:Math.max(.2,Math.ceil(Math.max(dm,...o.S)*1.1*5)/5),note:i=>['Zinsen pro Jahr: '+pct(o.Z[i],1)+' des BIP','Rendite des Fonds: '+pct(o.ret[i],1),'Ausschüttung: '+pct(o.P[i],1)+' des BIP']});
  chart($('c1'),{t:o.t,series:s1,ymax:1,note:i=>'Bremse: '+o.brake[i]});
  chart($('c2'),{t:o.t,series:s2,ymax:1});
  chart($('c3'),{t:o.t,series:s3,ymax:y3,ref,note:i=>['Konsumlücke: '+pct(o.G[i],1)+' des BIP','Unbesetzte Stellen: '+pct(o.V[i],1)]});
  legend('lgR',sR);chart($('cR'),{t:o.t,series:sR,ymax:1,note:i=>['Fabrik und Logistik: '+pct(o.Urs[0][i]),'Bau und Handwerk: '+pct(o.Urs[1][i]),'Pflege und persönliche Dienste: '+pct(o.Urs[2][i])]});
  chart($('c7'),{t:o.t,series:s7,ymax:Math.max(.08,Math.ceil(xm*1.15*25)/25),note:i=>['Rückstand der Privatwirtschaft: '+nf(0).format(gp[i]*100)+' Punkte','Verlust: '+pct(Math.max(0,o.X[i])*p.eshare,1)+' des BIP']});
  const s9=[{name:'Konsumlücke',color:'var(--s5)',v:o.G,area:true,end:true}];
  chart($('c9'),{t:o.t,series:s9,ymax:Math.max(.04,Math.ceil(Math.max(...o.G)*1.15*50)/50),note:i=>['Einkommensverlust der Haushalte: '+pct(o.Hs[i],1)+' des BIP','BIP-Verlust dadurch: '+pct(o.Yl[i],1),'Löhne der Beschäftigten: −'+pct(1-o.om[i],1)]});
  chart($('c4'),{t:o.t,series:s4,ymax:y4,ref:ref4,note:i=>['Lohnersatz: '+pct(o.T[i],1),'Entgangene Abgaben: '+pct(o.L[i],1),'Neue Einnahmen: '+pct(o.R[i],1),'davon Ausschüttung des Fonds: '+pct(o.P[i],1),'Zinsen: '+pct(o.Z[i],1),'Gekürzte Ausgaben: '+pct(o.E[i],1)]});
  $('cR').closest('section').hidden=!ON.rob;$('c7').closest('section').hidden=!ON.exp;$('c9').closest('section').hidden=!ON.cons;
  const tb=$('tbl');tb.replaceChildren();
  const hr=el('tr');['Anfang','Fähigkeit','Rechenkapazität','Umsetzung','Privat','Reguliert','Öffentlich','Privat Ausland','Roboter Fähigkeit','Roboter Umsetzung','Exportverlust','Arbeitslosigkeit','Konsumlücke','Lohnrückgang','Lohnersatz','Haushaltslücke','Zinsen','Staatsschuld','Staatsfonds','Ausschüttung','BIP (heute = 100)','Bremse'].forEach(h=>hr.append(el('th',{scope:'col'},h)));tb.append(hr);
  YEARS.forEach((y,k)=>{const i=k*10,tr=el('tr');
    [String(y),pct(o.F[i]),pct(o.C[i]),pct(o.U[i]),pct(o.Us[0][i]),pct(o.Us[1][i]),pct(o.Us[2][i]),pct(o.Uf[i]),pct(o.Fr[i]),pct(o.Ur[i]),pct(Math.max(0,o.X[i]),1),pct(o.A[i],1),pct(o.G[i],1),pct(1-o.om[i],1),pct(o.qe[i]),pct(o.B[i],1),pct(o.Z[i],1),pct(o.D[i]),pct(o.S[i]),pct(o.P[i],1),nf(0).format(o.Y[i]*100),o.brake[i]].forEach(c=>tr.append(el('td',null,c)));tb.append(tr);});
}
buildControls();update();
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(update,120);});
