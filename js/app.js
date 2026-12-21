// SPDX-License-Identifier: AGPL-3.0-or-later
// AI Transformation Simulation. See LICENSE and README.md.
// User interface: language, controls, key figures, charts and table. All texts come from js/i18n.js.
let LANG='en',T=I18N.en;
function pickLang(){
  const h=location.hash.slice(1);if(I18N[h])return h;
  try{const s=localStorage.getItem('lang');if(I18N[s])return s;}catch(e){}
  return (navigator.language||'en').toLowerCase().startsWith('de')?'de':'en';
}
const nf=d=>new Intl.NumberFormat(T.locale,{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=(x,d=0)=>nf(d).format(x*100)+T.pctSign;
const spct=(x,d=0)=>{const r=Math.abs(x*100)<.5*Math.pow(10,-d)?0:x;return (r>0?'+':r<0?'−':'')+pct(Math.abs(r),d);};// signed, for gains and losses
const mpct=(x,d=0)=>(x<-.5*Math.pow(10,-d-2)?'−':'')+pct(Math.abs(x),d);// may be negative
const small=v=>v<.0005?'<'+pct(.001,1):pct(v,v<.0095?1:0);// a share that may be tiny
const mult=v=>nf(v<10?1:0).format(v);// a multiple of today's level
const $=id=>document.getElementById(id);
function el(tag,attrs,text){const e=document.createElement(tag);for(const k in attrs||{})e.setAttribute(k,attrs[k]);if(text!=null)e.textContent=text;return e;}
function sv(tag,attrs,style){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs||{})e.setAttribute(k,attrs[k]);for(const k in style||{})e.style[k]=style[k];return e;}
const DEFS={};
const n1=v=>new Intl.NumberFormat(T.locale,{maximumFractionDigits:1}).format(v);
function fmtCtl(v,u){return u==='H'?(v?T.every(v,n1(v)):T.constant):u==='%'?nf(v%1?(v*10%1?2:1):0).format(v)+T.pctSign:u==='J'?T.years(v,n1(v)):new Intl.NumberFormat(T.locale,{maximumFractionDigits:2}).format(v);}
const ON={};
function setGroup(g,on,open){
  if(on!=null&&g.sw){g.sw.checked=on;ON[g.key]=on;}
  const isOn=!g.sw||g.sw.checked;
  if(open!=null)g.open=open;
  g.box.classList.toggle('off',!isOn);
  g.btn.setAttribute('aria-expanded',String(isOn&&g.open));
  g.btn.disabled=!isOn;
  g.body.hidden=!(isOn&&g.open);
  g.state.textContent=isOn?'':T.off;
}
const GROUPS=[];
let VB=2;const VUI={btn:[]},VKEY=['a','b','c'],CTLBOX={};// way of calculating: 0 = variant A, 1 = variant B, 2 = variant C (shown at the start)
const defOf=(id,v)=>v===2&&id in DEFC?DEFC[id]:DEFS[id];
function setVariant(v){const ch=VB!==v;
  // a control with its own starting value in variant C follows the variant, unless the user has moved it
  if(ch)for(const id in DEFC)if(+$(id).value===defOf(id,VB))$(id).value=defOf(id,v);
  VB=v;if(ch)TXT.forEach(f=>f());GROUPS.forEach(g=>g.box.hidden=ONLY[g.key]!=null&&!ONLY[g.key].includes(VB));VUI.pol.hidden=VB!==0;
  for(const id in CTLBOX)CTLBOX[id].hidden=UNUSED[VB].includes(id);
  VUI.btn.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===VB)));VUI.hint.textContent=T.variants[VKEY[VB]][1];}
const TXT=[];// functions that (re)write language-dependent texts of the controls
function buildControls(){
  const form=$('controls'),pre=$('presets');
  PRESETS.forEach(([key,vals],i)=>{const b=el('button',{type:'button',id:'preset'+i,'aria-pressed':'false'});
    TXT.push(()=>b.textContent=T.presets[key]);
    b.addEventListener('click',()=>{for(const k in vals){$(k).value=vals[k];}update();});pre.append(b);});
  const rs=el('button',{type:'button',id:'reset'});TXT.push(()=>rs.textContent=T.reset);
  rs.addEventListener('click',()=>{for(const k in DEFS)$(k).value=defOf(k,VB);GROUPS.forEach(g=>setGroup(g,true));update();});pre.append(rs);
  // policy scenarios: they set every policy lever and switch all mechanisms on, so that the result does not depend on earlier settings
  const pol=el('div',{class:'presets',id:'policies'}),pl=el('span',{class:'plabel'});TXT.push(()=>pl.textContent=T.policyLabel);pol.append(pl);
  POLICY.forEach(([key,vals],i)=>{const b=el('button',{type:'button',id:'policy'+i,'aria-pressed':'false'});
    TXT.push(()=>{b.textContent=T.policy[key][0];b.title=T.policy[key][1];});
    b.addEventListener('click',()=>{for(const k in vals){$(k).value=vals[k];}GROUPS.forEach(g=>setGroup(g,true));update();});pol.append(b);});
  pre.after(pol);
  // the three ways of calculating
  const vr=el('div',{class:'presets',id:'variants'}),vl=el('span',{class:'plabel'}),vh=el('p',{class:'vhint',id:'vhint'});TXT.push(()=>vl.textContent=T.variantLabel);vr.append(vl);
  VKEY.forEach((key,i)=>{const b=el('button',{type:'button',id:'variant'+i,'aria-pressed':'false'});TXT.push(()=>b.textContent=T.variants[key][0]);
    b.addEventListener('click',()=>{setVariant(i);update();});vr.append(b);VUI.btn.push(b);});
  pre.before(vr,vh);VUI.pol=pol;VUI.hint=vh;
  CTL.forEach(([key,items],gi)=>{
    const sw=SWITCH[key],g={key,open:gi===0};
    g.box=el('div',{class:'grp'});
    const head=el('div',{class:'grp-h'});
    g.btn=el('button',{type:'button',class:'grp-t',id:'grp'+gi,'aria-controls':'grpb'+gi});
    g.state=el('span',{class:'grp-s'});
    const name=el('span');
    g.btn.append(el('span',{class:'chev','aria-hidden':'true'}),name,g.state);
    const ib=el('button',{type:'button',class:'info',id:'info_'+key,'aria-expanded':'false','aria-controls':'infob_'+key},'i');
    const ip=el('div',{class:'grp-i',id:'infob_'+key});ip.hidden=true;
    const p1=el('p'),p2=el('p'),b1=el('strong'),b2=el('strong'),t1=el('span'),t2=el('span');p1.append(b1,' ',t1);p2.append(b2,' ',t2);ip.append(p1,p2);
    ib.addEventListener('click',()=>{ip.hidden=!ip.hidden;ib.setAttribute('aria-expanded',String(!ip.hidden));});
    head.append(g.btn,ib);
    if(sw){g.sw=el('input',{type:'checkbox',role:'switch',class:'sw',id:'sw_'+key});g.sw.checked=true;ON[key]=true;
      g.sw.addEventListener('change',()=>{ON[key]=g.sw.checked;setGroup(g,null,g.sw.checked?true:g.open);update();});head.append(g.sw);}
    TXT.push(()=>{const [n,what,why]=(VB===2&&T.groupsC[key])||T.groups[key];name.textContent=n;ib.setAttribute('aria-label',T.infoBtn(n));ib.title=T.infoBtn(n);
      b1.textContent=T.what;t1.textContent=what;b2.textContent=T.why;t2.textContent=why;if(g.sw)g.sw.setAttribute('aria-label',T.switchOn(n));setGroup(g);});
    g.body=el('div',{class:'grp-b',id:'grpb'+gi,role:'group','aria-labelledby':'grp'+gi});
    for(const [id,min,max,step,def,unit] of items){
      DEFS[id]=def;
      const d=el('div',{class:'ctl'}),lab=el('label',{for:id}),hint=el('small');
      d.append(lab,el('output',{id:id+'_o',for:id}),el('input',{type:'range',id,min,max,step,value:defOf(id,VB),'data-unit':unit}),hint);
      TXT.push(()=>{const c=(VB===2&&T.ctlC[id])||T.ctl[id];lab.textContent=c[0];hint.textContent=c[1];hint.hidden=!c[1];});
      g.body.append(d);CTLBOX[id]=d;
    }
    g.btn.addEventListener('click',()=>setGroup(g,null,!g.open));
    g.box.append(head,ip,g.body);form.append(g.box);GROUPS.push(g);
  });
  form.addEventListener('input',e=>{if(e.target.type==='range')update();});
  form.addEventListener('submit',e=>e.preventDefault());
}
function setLang(l){
  LANG=l;T=I18N[l];document.documentElement.lang=l;
  try{localStorage.setItem('lang',l);}catch(e){}
  for(const b of document.querySelectorAll('.lang button'))b.setAttribute('aria-pressed',String(b.dataset.lang===l));
  $('langs').setAttribute('aria-label',T.langLabel);$('controls').setAttribute('aria-label',T.controls);
  for(const e of document.querySelectorAll('[data-i18n]'))e.textContent=T[e.dataset.i18n];
  for(const e of document.querySelectorAll('[data-i18n-html]'))e.innerHTML=T[e.dataset.i18nHtml];
  for(const id in T.sections){const sec=$(id).closest('section'),[h,sub,aria]=T.sections[id];
    sec.querySelector('h2').textContent=h;sec.querySelector('.sub').textContent=sub;$(id).setAttribute('aria-label',aria+' '+T.arrowKeys);
    // (i) next to the heading: what the chart shows and how to read it
    let ip=$('rib_'+id);if(!ip){ip=el('div',{class:'grp-i',id:'rib_'+id});ip.hidden=true;sec.querySelector('.sub').after(ip);const hd=el('div',{class:'ch'});sec.querySelector('h2').before(hd);hd.append(sec.querySelector('h2'));}
    ip.textContent=infoOf(id);const ob=$('ri_'+id);if(ob)ob.remove();sec.querySelector('.ch').append(infoBtn(id,h,ip));}
  TXT.forEach(f=>f());setVariant(VB);update();
}
function readParams(){
  const p={U0:.03,vb:VB};
  for(const [key,items] of CTL){
    for(const [id,,,,,unit] of items){
      const v=+$(id).value;$(id+'_o').textContent=fmtCtl(v,unit);p[id]=unit==='%'?v/100:v;}
    if(SWITCH[key]&&!ON[key])Object.assign(p,SWITCH[key]);
  }
  PRESETS.forEach(([,vals],i)=>{$('preset'+i).setAttribute('aria-pressed',Object.keys(vals).every(k=>+$(k).value===vals[k]));});
  POLICY.forEach(([,vals],i)=>{$('policy'+i).setAttribute('aria-pressed',GROUPS.every(g=>!g.sw||g.sw.checked)&&Object.keys(vals).every(k=>+$(k).value===vals[k]));});
  return p;
}
const YEARS=[];for(let y=2027;y<=2050;y++)YEARS.push(y);
function chart(host,cfg){
  const W=Math.max(300,host.clientWidth),H=260,m={l:44,r:52,t:12,b:26};
  const pw=W-m.l-m.r,ph=H-m.t-m.b,n=cfg.t.length;
  const y0=cfg.ymin||0,x=i=>m.l+pw*i/(n-1),y=v=>m.t+ph*(1-(Math.max(y0,Math.min(v,cfg.ymax))-y0)/(cfg.ymax-y0));
  host.querySelector('svg')?.remove();
  const svg=sv('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,'aria-hidden':'true'});
  const nt=cfg.nticks||4;for(let k=0;k<=nt;k++){const v=y0+(cfg.ymax-y0)*k/nt,yy=y(v);
    svg.append(sv('line',{x1:m.l,x2:m.l+pw,y1:yy,y2:yy,'stroke-width':1},{stroke:Math.abs(v)>1e-9?'var(--grid)':'var(--axis)'}));
    const t=sv('text',{x:m.l-8,y:yy+4,'text-anchor':'end'},{fill:'var(--ink2)'});t.textContent=cfg.tick?cfg.tick(v):nf((cfg.ymax*25)%1>1e-9?1:0).format(v*100)+T.pctSign;svg.append(t);}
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
    tip.replaceChildren(el('div',{class:'h'},T.startOf(YEARS[cur])));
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
  host.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(cur<0?0:cur+(e.key==='ArrowRight'?1:-1));}else if(e.key==='Escape')hide();};
}
function legend(id,series,ref){
  const h=$(id);h.replaceChildren();
  for(const s of series){const sp=el('span');const k=el('i',{class:s.dash?'key dash':'key'});if(!s.dash)k.style.borderColor=s.color;sp.append(k,document.createTextNode(s.name));h.append(sp);}
  if(ref){const sp=el('span');sp.append(el('i',{class:'key dash'}),document.createTextNode(ref.name+' ('+pct(ref.value)+')'));h.append(sp);}
}
const infoOf=k=>(VB===2&&T.infoC[k])||T.info[k],OPENI=new Set();// explanations of the result boxes; the open ones stay open when the figures change
function infoBtn(key,name,panel){const b=el('button',{type:'button',class:'info ib',id:'ri_'+key,'aria-controls':panel.id,'aria-expanded':String(!panel.hidden),'aria-label':T.infoBtn(name),title:T.infoBtn(name)});
  b.addEventListener('click',()=>{panel.hidden=!panel.hidden;b.setAttribute('aria-expanded',String(!panel.hidden));if(panel.hidden)OPENI.delete(key);else OPENI.add(key);});return b;}
function tile(key,label,value,sub){const d=el('div',{class:'tile'}),ip=el('div',{class:'grp-i',id:'rib_'+key},infoOf(key)),h=el('div',{class:'th'});ip.hidden=!OPENI.has(key);
  h.append(el('div',{class:'l'},label),infoBtn(key,label,ip));d.append(h,el('div',{class:'v'},value),el('div',{class:'s'},sub||''),ip);return d;}
function update(){
  const p=readParams(),o=VB===2?simulateC(p):simulate(p),n=o.t.length,L=T.tiles,S=T.series,N=T.notes;
  for(const id in T.sections)$('rib_'+id).textContent=infoOf(id);   // the explanation of a chart can differ in variant C
  const Fe=o.F[n-1];const when=f=>{const i=o.U.findIndex(u=>u>=f*Fe-1e-9);return i<0?null:i;};
  const h50=o.U.findIndex(u=>u>=.5-1e-9),i50=h50<0?null:h50,i90=when(.9);// half of the cognitive work of that year; 90% of what AI is able to do in 2050
  const yr=i=>i==null?T.after2050:String(Math.floor(o.t[i]+1e-9));
  const xm=Math.max(...o.X),ix=o.X.indexOf(xm),xn=Math.min(...o.X),in_=o.X.indexOf(xn),gain=-xn>xm,gp=o.Uf.map((u,i)=>u-o.Us[0][i]);const am=Math.max(...o.A),ia=o.A.indexOf(am),bm=Math.max(...o.B),qm=Math.min(...o.qe),njm=Math.max(...o.NJ),pom=Math.max(...o.Po),idv=o.Div.findIndex(v=>v>1e-4),pmn=Math.min(...o.pen),gmx=Math.max(...o.G);
  const B=VB>=1,CV=VB===2,gr=o.Y.map((y,i)=>i<10?0:y/o.Y[i-10]-1),grm=Math.max(...gr),ucm=Math.max(...o.uc),upm=Math.max(...o.up);
  const lim=i90==null?n:Math.max(i90,1),cnt={};
  for(let i=0;i<lim;i++)cnt[o.brake[i]]=(cnt[o.brake[i]]||0)+1;
  const top=Object.entries(cnt).filter(e=>e[0]!=='none').sort((a,b)=>b[1]-a[1])[0]||['none',0];
  $('tiles').replaceChildren(
    tile('half',L.half,yr(i50),L.halfSub(pct(o.F[i50==null?n-1:i50]))),
    tile('cog',L.cog,pct(o.U[n-1]),L.cogSub(yr(i90))),
    ON.rob?tile('phys',L.phys,pct(o.Ur[n-1]),L.physSub(pct(o.Fr[n-1]))):tile('phys',L.phys,T.off,L.physOff),
    ON.ppl?tile('ppl',L.ppl,pct(o.Uh[n-1]),L.pplSub(pct(p.hsh),pct(p.hacc))):tile('ppl',L.ppl,T.off,L.pplOff),
    tile('brake',L.brake,T.brakes[top[0]],L.brakeSub(nf(0).format(top[1]/10),nf(0).format(lim/10))),
    tile('unemp',L.unemp,pct(am,1),L.unempSub(Math.floor(o.t[ia]),pct(o.A[n-1],1))),
    B?tile('wcog',L.wcog,spct(o.wc[n-1]-1),L.wSub(pct(ucm,1),Math.floor(o.t[o.uc.indexOf(ucm)]+1e-9))):ON.newwork?tile('nw',L.nw,L.nwVal(pct(o.NJ[n-1],1)),L.nwSub(pct(njm,1),Math.floor(o.t[o.NJ.indexOf(njm)]+1e-9))):tile('nw',L.nw,T.off,L.nwOff),
    B?tile('wphys',L.wphys,spct(o.wp[n-1]-1),L.wSub(pct(upm,1),Math.floor(o.t[o.up.indexOf(upm)]+1e-9))):!ON.hours?tile('hours',L.hours,T.off,L.hoursOff):tile('hours',L.hours,spct(-o.h[n-1]),o.h[n-1]>0?L.hoursSub(pct(o.Hj[n-1],1),pct(o.h[n-1]*(1-p.hcomp),1)):L.hoursNone),
    ON.fund?tile('fund',L.fund,L.ofGdp(pct(o.S[n-1])),L.fundSub(pct(o.P[n-1],1))):tile('fund',L.fund,T.off,L.fundOff),
    tile('debt',L.debt,L.ofGdp((o.Dt[n-1]<-.005?'−':'')+pct(Math.abs(o.Dt[n-1]))),L.debtSub(pct(o.Dt[0]),pct(o.Dn[n-1]))),
    !ON.div?tile('div',L.div,T.off,L.divOff):tile('div',L.div,L.ofGdp(pct(o.Div[n-1],1)),idv<0?L.divNone:L.divSub(Math.floor(o.t[idv]+1e-9))),
    ON.levy?tile('levy',L.levy,L.ofGdp(pct(o.Lv[n-1],1)),L.levySub(pct(p.lrate,p.lrate*1000%10?1:0))):tile('levy',L.levy,T.off,L.levyOff),
    tile('repl',L.repl,pct(qm),qm<p.q-1e-6?L.replCut(pct(p.q)):ON.limit?L.replOk:L.replOff),
    !ON.pens?tile('pens',L.pens,T.off,L.pensOff):tile('pens',L.pens,L.pensVal(pct(pmn)),pmn<1-1e-6?L.pensSub(Math.floor(o.t[o.pen.indexOf(pmn)]+1e-9),pct(Math.max(...o.E),1)):L.pensOk(pct(Math.max(...o.E),1))),
    !ON.exp?tile('exp',L.exp,T.off,L.expOff):gain?tile('expGain',L.expGain,spct(-xn,1),L.expSub(Math.floor(o.t[in_]),pct(-xn*p.eshare,1))):tile('exp',L.exp,pct(Math.max(0,xm),1),L.expSub(Math.floor(o.t[ix]),pct(Math.max(0,xm)*p.eshare,1))),
    !ON.cons?tile('gap',L.gap,T.off,L.gapOff):tile('gap',L.gap,L.ofGdp(pct(gmx,1)),L.gapSub(Math.floor(o.t[o.G.indexOf(gmx)]),pct(Math.max(...o.Yl),1))),
    B?tile('lshare',L.lshare,L.ofGdp(pct(o.ls[n-1])),L.lshareSub(pct(o.ls[0]),spct(o.om[n-1]-1))):!ON.wage?tile('wage',L.wage,T.off,L.wageOff):tile('wage',L.wage,'−'+pct(1-o.om[n-1],1),L.wageSub(pct(p.prem/(1+p.prem),1))),
    B||ON.innov?tile('think',L.think,L.thinkVal(mult(o.M[n-1])),L.thinkSub(nf(1).format(Math.log2(o.M[n-1])))):tile('think',L.think,T.off,L.thinkOff),
    B?tile('grow',L.grow,pct(grm,1),L.growSub(Math.floor(o.t[gr.indexOf(grm)]+1e-9))):ON.innov?tile('inn',L.inn,L.ofGdp(pct(o.In[n-1],1)),L.innSub(pct(o.Nx[n-1],1),pct(o.IJ[n-1],1))):tile('inn',L.inn,T.off,L.innOff),
    ON.nat?tile('out',L.out,L.outVal(pct(o.fo[n-1])),L.outSub(pct(o.fo[0]),pct(o.Ks[n-1]))):tile('out',L.out,T.off,L.outOff(pct(o.fo[0]))),
    ON.inv?tile('mach',L.mach,L.ofGdp(pct(o.Mc[n-1],1)),L.machSub(pct(o.Mi[n-1],1),small(o.cc[n-1]),small(o.cr[n-1]))):tile('mach',L.mach,T.off,L.machOff),
    ON.capx&&ON.inv?tile('capx',L.capx,L.ofGdp(pct(Math.max(...o.Ic.map((v,i)=>v+o.Ir[i])),1)),L.capxSub(pct(o.Ic[n-1],1),pct(o.Ir[n-1],1),pct(o.Ks[n-1]))):tile('capx',L.capx,T.off,ON.inv?L.capxOff:L.capxNoCost),
    ON.sat?tile('sat',L.sat,L.satVal(nf(2).format(o.cg[n-1])),L.satSub(nf(2).format(o.cw[n-1]),pct(o.lz[n-1]),pct(o.xu[n-1],1))):tile('sat',L.sat,T.off,L.satOff(pct(o.xu[n-1],1))),
    tile('gdp',L.gdp,L.gdpVal(pct(o.Y[n-1]-1)),L.gdpSub(pct(o.Yt[n-1]-1))),
    tile('ni',L.ni,L.gdpVal(pct(o.NI[n-1]-1)),L.niSub(pct(pom,1),Math.floor(o.t[o.Po.indexOf(pom)]+1e-9))));
  if(CV){const pvm=Math.max(...o.pov),fm=Math.max(...o.fte);$('tiles').append(
    tile('ca',L.ca,L.ofGdp(spct(o.CA[n-1],1)),L.caSub(mpct(o.NFA[n-1]),mpct(o.NFA[0]))),
    tile('price',L.price,spct(o.pr[n-1]-1),L.priceSub(mpct(o.rr[n-1],1),pct(o.Wh[n-1]))),
    tile('pov',L.pov,pct(pvm),L.povSub(Math.floor(o.t[o.pov.indexOf(pvm)]+1e-9),pct(o.pov[0]),pct(o.pov[n-1]))),
    tile('fte',L.fte,pct(fm),L.fteSub(Math.floor(o.t[o.fte.indexOf(fm)]+1e-9),pct(o.h[n-1]),pct(o.rt[n-1],1))));}
  // show or hide sections first: a chart takes its width from the visible page
  $('c10').closest('section').hidden=!B;$('c11').closest('section').hidden=!CV;$('c12').closest('section').hidden=!CV;$('cR').closest('section').hidden=!ON.rob;$('c7').closest('section').hidden=!ON.exp;$('c9').closest('section').hidden=!ON.cons;
  const s1=[{name:S.F,color:'var(--s2)',v:o.F},{name:S.C,color:'var(--s3)',v:o.C},{name:S.U,color:'var(--s1)',v:o.U,area:true,end:true}];
  const s2=[{name:S.priv,color:'var(--s5)',v:o.Us[0]},{name:S.reg,color:'var(--s6)',v:o.Us[1]},{name:S.pub,color:'var(--s7)',v:o.Us[2]},{name:S.abroad,color:'var(--ink2)',v:o.Uf,dash:true}];if(ON.ppl)s2.splice(3,0,{name:S.hum,color:'var(--s8)',v:o.Uh});
  const sR=[{name:S.Fr,color:'var(--s2)',v:o.Fr},{name:S.Cr,color:'var(--s3)',v:o.Cr},{name:S.U,color:'var(--s1)',v:o.Ur,area:true,end:true}];
  const xc=o.X.map(x=>-x),s7=[{name:S.X,color:'var(--s3)',v:xc,area:true,end:true}];
  const xs=[.02,.04,.05,.1,.2,.25,.5,1,2,5,10,25].find(s=>(Math.max(.04,xm)+Math.max(0,-xn))*1.1/s<=5),x7lo=-Math.max(1,Math.ceil(xm*1.1/xs))*xs,x7hi=Math.max(xn<-1e-4?1:0,Math.ceil(-xn*1.1/xs))*xs;
  const s3=[{name:S.A,color:'var(--s4)',v:o.A,area:true,end:true}];
  const ref=ON.pol?{name:S.polRef,value:p.theta}:undefined;
  const s4=[{name:S.B,color:'var(--s8)',v:o.B,area:true,end:true}],ref4=ON.limit?{name:S.limRef,value:p.defmax}:undefined;
  const y4=Math.max(.04,Math.ceil(Math.max(bm,ON.limit?p.defmax:0)*1.15*50)/50);
  const y3=Math.max(.12,Math.ceil(Math.max(am,ON.pol?p.theta:0)*1.15*25)/25);
  legend('lg1',s1);legend('lg2',s2);legend('lg3',[],ref);legend('lg4',[],ref4);
  const s5=[{name:S.Yt,color:'var(--ink2)',v:o.Yt,dash:true},{name:S.Y,color:'var(--s6)',v:o.Y,area:true,end:true},{name:S.NI,color:'var(--s3)',v:o.NI}];
  const ym=o.Y[n-1],u5=ym<=2?.4:ym<=4?.8:ym<=10?2:4,idx=v=>nf(0).format(v*100);
  const dm=Math.max(...o.Dt,...o.Dn),s6=[{name:S.Dn,color:'var(--ink2)',v:o.Dn,dash:true},{name:S.D,color:'var(--s8)',v:o.Dt.map(d=>Math.max(0,d)),end:true},{name:S.S,color:'var(--s6)',v:o.S,area:true,end:true}];legend('lg6',s6);
  legend('lg5',s5);
  chart($('c5'),{t:o.t,series:s5,ymax:Math.ceil(ym*1.05/u5)*u5,fmt:idx,tick:idx,note:i=>[B?N.growth(spct(gr[i],1)):N.innov(pct(o.In[i],1)),N.outflow(pct(o.Po[i],1)),N.foShare(pct(o.fo[i])),N.dc(pct(o.Ks[i])),N.fundInc(pct(o.Fi[i],1)),N.mach(pct(o.Mc[i],1)),N.machImp(pct(o.Mi[i],1))]});
  chart($('c6'),{t:o.t,series:s6,ymax:Math.max(.2,Math.ceil(Math.max(dm,...o.S)*1.1*5)/5),note:i=>[N.interest(mpct(o.Z[i],1)),N.ret(pct(o.ret[i],1)),N.payout(pct(o.P[i],1)),N.addDebt(spct(o.D[i],1))]});
  chart($('c1'),{t:o.t,series:s1,ymax:1,note:i=>[N.brake(T.brakes[o.brake[i]]),N.think(mult(o.M[i])),N.capw(mult(o.Kw[i])),N.invC(pct(o.Ic[i],1))]});
  chart($('c2'),{t:o.t,series:s2,ymax:1});
  chart($('c3'),{t:o.t,series:s3,ymax:y3,ref,note:i=>B?[N.ucog(pct(o.uc[i],1)),N.uphys(pct(o.up[i],1)),N.uhum(pct(o.uh[i],1)),N.gap(pct(o.G[i],1))]:[N.nw(pct(o.NJ[i],1)),N.ij(pct(o.IJ[i],1)),N.hj(pct(o.Hj[i],1)),N.vac(pct(o.V[i],1)),N.gap(pct(o.G[i],1))]});
  legend('lgR',sR);chart($('cR'),{t:o.t,series:sR,ymax:1,note:i=>[N.fab(pct(o.Urs[0][i])),N.build(pct(o.Urs[1][i])),N.care(pct(o.Urs[2][i])),N.capr(mult(o.Kb[i])),N.invR(pct(o.Ir[i],1))]});
  chart($('c7'),{t:o.t,series:s7,ymin:x7lo,ymax:x7hi,nticks:Math.round((x7hi-x7lo)/xs),fmt:v=>spct(v,1),tick:v=>spct(v),note:i=>[gp[i]<-.005?N.lead(nf(0).format(-gp[i]*100)):N.lag(nf(0).format(Math.max(0,gp[i])*100)),N.loss(spct(-o.X[i]*p.eshare,1))]});
  const s9=[{name:S.G,color:'var(--s5)',v:o.G,area:true,end:true}];
  chart($('c9'),{t:o.t,series:s9,ymax:Math.max(.04,Math.ceil(gmx*1.15*25)/25),note:i=>[N.sold(pct(Math.max(0,Math.min(1,o.sold[i])))),N.pd(pct(o.Pd[i],1)),N.inc(spct(-o.Hs[i],1)),N.gdpLoss(pct(o.Yl[i],1)),N.cons(nf(2).format(o.cg[i]),nf(2).format(o.cw[i])),N.uns(pct(o.un[i],1)),N.free(pct(o.lz[i])),N.xu(pct(o.xu[i],1)),B?N.wavg(spct(o.om[i]-1,1)):N.wages(pct(1-o.om[i],1))]});
  chart($('c4'),{t:o.t,series:s4,ymax:y4,ref:ref4,note:i=>[N.repl(pct(o.T[i],1)),N.levies(pct(o.L[i],1)),N.rev(pct(o.R[i],1)),N.revPub(pct(o.Gs[i],1)),N.revLevy(pct(o.Lv[i],1)),N.revFund(pct(o.P[i],1)),N.int(mpct(o.Z[i],1)),N.divN(pct(o.Div[i],1)),N.baseGap(pct(o.Bn[i],1)),N.pcut(pct(o.Pc[i],1)),N.cuts(pct(o.E[i],1))]});
  const s10=[{name:S.wc,color:'var(--s1)',v:o.wc,end:true},{name:S.wp,color:'var(--s4)',v:o.wp,end:true}];if(ON.ppl)s10.push({name:S.wh,color:'var(--s8)',v:o.wh,end:true});
  const wm=Math.max(...s10.flatMap(s=>s.v)),u10=wm<=2?.5:wm<=4?1:wm<=10?2:wm<=20?5:Math.ceil(wm/40)*10;
  legend('lg10',s10);chart($('c10'),{t:o.t,series:s10,ymax:Math.ceil(wm*1.05/u10)*u10,fmt:idx,tick:idx,note:i=>[N.ls(pct(o.ls[i])),N.ucog(pct(o.uc[i],1)),N.uphys(pct(o.up[i],1))].concat(ON.ppl?[N.uhum(pct(o.uh[i],1))]:[])});
  if(CV){
    const s11=[{name:S.Cq,color:'var(--s1)',v:o.Cq,end:true},{name:S.Iq,color:'var(--s3)',v:o.Iq,end:true},{name:S.Gq,color:'var(--s8)',v:o.Gq,end:true},{name:S.NX,color:'var(--s4)',v:o.Xq.map((x,i)=>x-o.Mq[i]),end:true}];
    const lo=Math.min(0,Math.floor(Math.min(...s11[3].v)*10)/10),hi=Math.max(.6,Math.ceil(Math.max(...s11.flatMap(s=>s.v))*10)/10);
    legend('lg11',s11);chart($('c11'),{t:o.t,series:s11,ymin:lo,ymax:hi,nticks:Math.round((hi-lo)*10),fmt:v=>mpct(v,1),tick:v=>mpct(v),note:i=>[N.xq(pct(o.Xq[i])),N.mq(pct(o.Mq[i])),N.caN(spct(o.CA[i],1)),N.nfa(mpct(o.NFA[i])),N.prN(spct(o.pr[i]-1,1)),N.whN(pct(o.Wh[i])),N.rrN(mpct(o.rr[i],1))]});
    const s12=[{name:S.iw,color:'var(--s1)',v:o.iw,end:true},{name:S.id,color:'var(--s4)',v:o.id,end:true},{name:S.ip,color:'var(--s8)',v:o.ip,end:true}];
    const im=Math.max(...s12.flatMap(s=>s.v)),u12=im<=2?.5:im<=4?1:im<=10?2:5;
    legend('lg12',s12);chart($('c12'),{t:o.t,series:s12,ymax:Math.ceil(im*1.05/u12)*u12,fmt:idx,tick:idx,note:i=>[N.io(nf(0).format(o.io[i]*100)),N.povN(pct(o.pov[i])),N.fteN(pct(o.fte[i])),N.rtN(pct(o.rt[i],1)),N.tsN(pct(o.ts[i],1))]});
  }
  const tb=$('tbl');tb.replaceChildren();
  const hr=el('tr');T.cols.forEach(h=>hr.append(el('th',{scope:'col'},h)));tb.append(hr);
  YEARS.forEach((y,k)=>{const i=k*10,tr=el('tr');
    [String(y),pct(o.F[i]),pct(o.C[i]),pct(o.U[i]),pct(o.Us[0][i]),pct(o.Us[1][i]),pct(o.Us[2][i]),pct(o.Uf[i]),pct(o.Fr[i]),pct(o.Ur[i]),pct(o.Uh[i]),spct(-o.X[i],1),pct(o.A[i],1),pct(o.NJ[i],1),spct(-o.h[i]),pct(o.G[i],1),nf(0).format(o.cg[i]*100),pct(o.lz[i]),pct(o.xu[i],1),mpct(1-o.om[i],1),nf(0).format(o.wc[i]*100),nf(0).format(o.wp[i]*100),pct(o.Lv[i],1),pct(o.qe[i]),pct(o.pen[i]),pct(o.B[i],1),mpct(o.Z[i],1),pct(o.Div[i],1),pct(o.Dt[i]),pct(o.S[i]),pct(o.P[i],1),pct(o.Po[i],1),pct(o.Mc[i],1),pct(o.Ic[i]+o.Ir[i],1),mult(o.M[i]),pct(o.In[i],1),nf(0).format(o.Y[i]*100),nf(0).format(o.NI[i]*100),T.brakes[o.brake[i]]].forEach(c=>tr.append(el('td',null,c)));tb.append(tr);});
}
buildControls();
for(const b of document.querySelectorAll('.lang button'))b.addEventListener('click',()=>{setLang(b.dataset.lang);try{history.replaceState(null,'','#'+b.dataset.lang);}catch(e){}});
setLang(pickLang());

let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(update,120);});
