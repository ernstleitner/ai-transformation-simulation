// SPDX-License-Identifier: AGPL-3.0-or-later
// AI Transformation Simulation. See LICENSE and README.md.
// Variant C: a closed circular flow. It answers the findings of the model review (docs/REVIEW.md).
// Output is what is sold: GDP = consumption + investment + state + exports - imports. Prices, wages, wealth,
// capital and the claims on other countries are stocks that react, so that supply and demand find each other.
// Input and output have the same form as in js/model.js; the additional series are listed at the end.
function simulateC(p){
  // The rest of the world is calculated first, with the same model: a closed economy (no trade, no owners or suppliers outside) that changes
  // over at its own pace (fspeed). What it sells is the demand for our exports, its unsold share the yardstick for our prices, its adoption
  // the yardstick for our costs. It uses the same values as the home country, also for policy; only its labour force does not shrink.
  const isW=!!p._world,pace=isW?p.fspeed:1;
  const W=isW?null:simulateC({...p,_world:1,eshare:0,elast:0,fown:0,pshift:0,krimp:0,kleak:0,demog:0,age:0,gx:0,zp0:1,dmon:p.xabs>100?0:p.dmon});
  const t0=2027,t1=p.t1||2050,dt=p.dt||0.1,n=Math.round((t1-t0)/dt); // t1 and dt can be set for tests
  // Fixed assumptions (see docs/ASSUMPTIONS.md): wage share, capital share in production, wear of capital, investment and public
  // purchases as shares of GDP, household wealth and net foreign assets in GDPs, usual profit tax abroad, share of research in
  // cognitive work, life of computing hardware and of robots in years, share of transfers that is spent.
  const WAGE=0.58,ALPHA=0.3,DELTA=0.07,I0=0.22,G0=0.20,WH0=4,NFA0=isW?0:0.2,TAXW=0.25,RSH=0.05,LC=5,LR=8,MPCT=0.95;
  const w=[0.40,0.35,0.25],wr=[0.35,0.35,0.30],tau=[p.tauP,p.tauR,p.tauO],over=[1,2,2].map(k=>Math.min(1,k*p.over));
  const ppl=p.hsh,cog=0.55*(1-ppl),phys=0.45*(1-ppl),sh=[cog,phys,ppl];
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const near1=s=>Math.abs(s-1)<1e-3?0.999:s,so=near1(p.sig),si=near1(p.sigi),ro=(so-1)/so,ri=(si-1)/si;
  // Tasks of one kind of work: the share u is done by machines (k), the rest by people (l). si says how well one can stand in for the other.
  const ces=(u,k,l)=>Math.pow((u>1e-12?Math.pow(u,1-ri)*Math.pow(Math.max(1e-9,k),ri):0)+Math.pow(Math.max(0,1-u),1-ri)*Math.pow(Math.max(1e-6,l),ri),1/ri);
  const Fat=t=>{const k=[[2027,p.F0],[2028,p.F1],[2029,p.Fm],[2030,p.F2]];
    if(t>=2030)return p.half>0?1-(1-p.F2)*Math.pow(.5,(t-2030)/p.half):p.F2;
    const i=Math.min(2,Math.floor(t-2027+1e-9)),a=k[i],b=k[i+1];
    return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0]);};
  const robOn=p.Cr0>0,ivr=p.ivon!==0&&p.kr0>0&&robOn,ivc=p.ivon!==0&&p.kc0>0,demandOn=p.dmon!==0;
  const sat=(x,c)=>p.cmax>1?x*(c-1)/(c-1+x):x;

  // ---- Accounts of the starting year (GDP = 1). C0 follows from the incomes, imports are what is left over.
  const PW=WAGE/(1-p.U0);                    // labour cost of one person, labour force = 1
  const K0=I0/(DELTA+p.trend),RK0=ALPHA/K0,dep0=DELTA*K0,T0=p.q*(1-p.abg)*PW*p.U0,shift0=Math.max(0,1-p.pshift*Math.max(0,p.tax-TAXW));
  let C0=0.55,oth=0,PB0=0,YD0=0,Yo0=0,Pnet0=0;
  for(let k=0;k<60;k++){
    PB0=Math.max(0,1-WAGE-p.tc*C0-dep0);const Pt0=p.tax*PB0*shift0;Pnet0=PB0*shift0-Pt0;
    Yo0=Pnet0-Math.min((1-p.pay)*Pnet0,Math.max(0,I0-dep0))+p.zins*p.debt0+p.zins*NFA0;
    oth=p.abg*WAGE+p.tc*C0+Pt0+p.def0-G0-p.psh-T0;
    YD0=WAGE*(1-p.abg)+T0+p.psh+oth+Yo0;C0=YD0-p.trend*WH0;
  }
  const prof0=1-WAGE-p.tc*C0,NX0=1-C0-I0-G0,X0=Math.max(p.eshare,NX0),M0=X0-NX0;
  const Cs0=p.resp*WAGE*(1-p.abg)+MPCT*(T0+p.psh+oth)+p.cprof*Yo0,kc=C0/Cs0,nu=WH0/YD0,finc0=p.fown*(Yo0-p.zins*p.debt0-p.zins*NFA0);

  // ---- State
  let Ui=[p.U0,p.U0,p.U0],Ur=[0,0,0],Uh=0,Fr=robOn?p.R0:0,Kb=p.Cr0,Ipr=0,Kd=-1;
  let Ue=[p.U0,0,0],NT=0,hab=0,Q=1,Qw=1,Qg=1,free=0;                  // adoption that already works, new tasks, habit, level from new products
  let N=[1,1,1],L=[1-p.U0,1-p.U0,1-p.U0],wc=[1,1,1],eff=[1,1,1],RT=[0,0,0],moved=[0,0,0],ER=0; // people, wages, retraining
  let hs=0,hf=[0,0,0],hfi=[0,0,0],hz=0,satA=0,stim=0,zavg=1,dist=[0,0,0];                // hours: by law, by choice; usual utilisation; hardship that politics sees
  let K=K0,Ye=1,Cs=Cs0,YDs=YD0,Wh=WH0,NFA=NFA0,D=p.debt0,Dn=p.debt0,S=0,Kp=0,use=0,reff=p.zins,rT=p.zins;
  let rks=RK0,rB=p.zins,gapW=0,prs=1,zp=p.zp0||1,wantP=1,Xv=X0,yw=1,WfP=null,rates=[0,0,0],gapS=0,Yprev=1,lim=0;
  let YDw=WAGE*(1-p.abg),YDd=T0,YDp=p.psh+oth,YDo=Yo0,A=p.U0,mai0=0,gs=1,m0=0,mpl0=null,nrm=null,omS=0;
  const names='t F C U A G T B D R L E Z Y Yt qe brake om Hs Yl S P ret Fr Cr Ur V Uf X Dt Dn Bn Div Pd sold M In Nx IJ fo Ks Po Fi NI Ic Ir Kw Kb Mc Mi cc cr h Hj NJ Gs Lv Pc pen Uh Fh wc wp wh uc up uh ls cw cg un xu lz '+
    'Cq Iq Gq Xq Mq CA NFA Wh pr rr Kq yw Yp iw id ip io pov part fte rt lim ts res sv gw gs Qw hz st wr Qg'.split(' ').join(' ');
  const out={Us:[[],[],[]],Urs:[[],[],[]]};for(const k of names.split(' '))out[k]=[];

  for(let s=0;s<=n;s++){
    const t=t0+s*dt,x=t-t0,F=Fat(t),Yt=Math.pow(1+p.trend,x);
    // ---- A. Machines: capacity, prices, thinking power
    // Computing capacity is a world market (Cw: share of all cognitive work it could do). The price of AI is its cost plus the margin of the
    // providers; both fall, but not below a floor. Robots are bought and owned; their capacity follows from investment.
    const Cw=p.C0*Math.pow(1+p.g,x),C=Math.min(1,Cw),Crw=!robOn?0:ivr?Kb:p.Cr0*Math.pow(1+p.gr,x),Cr=Math.min(1,Crw);
    const mk=Math.pow(1-p.kfall,x),cc=p.kc0>0?Math.max(p.cfl,p.kc0*Math.pow(1-p.kcf,x)*(1+mk)/2):0,cr=p.kr0>0?Math.max(p.rfl,p.kr0*Math.pow(1-p.krf,x)):0;
    const U=dot(w,Ui),UrT=dot(wr,Ur),Ufs=isW?U:W.U[s],UrfT=isW?UrT:W.Ur[s];   // adoption in the world
    // Thinking power for research: only what is bought counts. A research budget buys 1/cc times as much work from machines as from people,
    // limited by the capacity the world has left. Its doublings (dbl) lift the level of what the world can produce (Qw) and speed up the changeover.
    free=Math.max(free,Cw-Ufs);   // research does not hand back capacity it already has
    const M=1+F*Math.max(0,Math.min(free/RSH,cc>0?1/cc-1:1e6)),dbl=Math.log2(M),mS=1+p.iacc*dbl;
    const QwP=Qw;if(isW)Qw+=(Math.pow(1+p.ix,dbl*(1-p.iphys*(1-UrfT)))-Qw)/2*dt;else Qw=W.Qw[s];
    out.Qw.push(Qw);
    // End state: once the tasks are with machines, the push from research levels off, but progress does not stop. AI keeps adding gai per year
    // to what the world can make and to what people want (Qg), in proportion to how far the changeover has come and as far as the push
    // of the changeover itself adds less than that. The home country takes this over as far as it uses AI itself.
    const done=Math.min(1,Ufs/Math.max(0.05,1-over[0])),absb=p.iabs+(1-p.iabs)*Math.min(1.2,U/Math.max(1e-6,Ufs));
    if(isW)Qg*=Math.pow(1+Math.max(0,(p.gai||0)*done-Math.max(0,Qw/QwP-1)/dt),dt);else Qg=1+(W.Qg[s]-1)*Math.min(1,absb);
    out.Qg.push(Qg);
    const Qo=Q*Qg;Q+=(1+(Qw-1)*absb-Q)*dt;const QQ=Q*Qg;
    // New tasks for people arise with new products and are automated later like the old ones. They do not undo what machines do:
    // they come on top, make the work of people worth more (ntA) and are things that people want in addition.
    NT+=p.newt*(dot(sh,rates)*dt+Math.max(0,QQ/Qo-1))-NT*F/(p.tauP+p.law)*dt;
    // ---- B. Production: what the economy could make
    const lagJ=p.conv>0?1:dt,aNow=[U,UrT,Uh];Ue=Ue.map((u,i)=>u+(aNow[i]-u)/lagJ*dt);
    const nt=clamp(NT/Math.max(1e-6,dot(sh,Ue)),0,0.9),ntA=Math.min(0.9,NT),ae=Ue,tool=[1+p.aug*ae[0],1,1+p.aug*ae[0]/2].map(v=>v*(1+ntA)),cost=[cc,cr,cc];
    const mH=1+p.hcomp*hs/(1-hs),wcost=wc.map(v=>v*mH);       // wage compensation makes an hour of work dearer
    const oP=ppl>0?ppl+(1-ppl)*omS:0,om=[cog*(1-oP)/(1-ppl),phys*(1-oP)/(1-ppl),oP];
    // Machine work for the share a of the tasks: firms use as much as pays at its price (the cheaper, the more). Robots must exist first (cap):
    // if there are too few, the tasks they cannot serve stay with people. Computing power limits the share itself, further down.
    const serve=(a,E,cap)=>Math.min(a,cap/(E+cap)),mach=(i,a,E,wv,cap)=>a>0?Math.min(cap,a*E/Math.max(1e-6,1-a)*Math.pow(Math.min(1e6,wv/Math.max(1e-9,cost[i])),si)):0;
    if(s===0)nrm=[ces(p.U0,mach(0,p.U0,1+p.aug*p.U0,1,1e9),1+p.aug*p.U0),1,1+p.aug*p.U0/2];
    const capR=ivr?Math.max(Kb,1e-9):1e9;
    const kind=(i,a,E,wv,cap=1e9)=>{const b=serve(a,E,cap);return ces(b,mach(i,b,E,wv,cap),E)/nrm[i];};
    const outer=T=>Math.pow(om[0]*Math.pow(T[0],ro)+om[1]*Math.pow(T[1],ro)+om[2]*Math.pow(T[2],ro),1/ro);
    const kq=K/(K0*Yt);
    const gross=E=>gs*Yt*Q*Math.pow(Qg,1-ALPHA)*Math.pow(kq,ALPHA)*Math.pow(outer(E.map((e,i)=>kind(i,ae[i],e*tool[i],wcost[i],i===1?capR:1e9))),1-ALPHA);
    // el: work one person delivers (hours by law, by choice, short-time work, skill after a change of occupation)
    const hk=p.kua*Math.max(0,zavg-Math.min(1,wantP)),hpp=hf.map(v=>(1-hs)*(1-v)*(1-hk));
    const el=hf.map((v,i)=>(1-hs*p.heff)*(1-v)*(1-hk)*eff[i]);
    const LF=dot(sh,N),RTt=RT[0]+RT[1]+RT[2];
    // public jobs: the state employs people without work, in work with people where that exists
    const jk=ppl>0?2:0,Lpub=Math.min(p.pjob*LF,Math.max(0,dot(sh,N.map((v,i)=>v-L[i]))-p.U0*LF));
    const Lall=L.map((v,i)=>i===jk?v+Lpub/sh[i]:v);
    const Efull=N.map((v,i)=>v*el[i]),Ecur=Lall.map((v,i)=>v*el[i]/(1-p.U0));
    if(s===0){mai0=cc*WAGE*(cog*mach(0,ae[0],tool[0],1,1e9)+ppl*mach(2,ae[2],tool[2],1,1e9))*(1-p.kdom*(1-p.kleak));gs=1+mai0;m0=Math.max(0,M0-mai0)/(C0+I0+G0+X0);}
    const Yp=gross(Efull),Ys=gross(Ecur);
    // Wage that clears the market: what one more person adds to output, against the start and the trend.
    const mpl=sh.map((v,i)=>v>0?(gross(Efull.map((e,k)=>k===i?e*1.001:e))-Yp)/(0.001*Efull[i]*v):1);
    if(s===0)mpl0=mpl.slice();
    const wstar=mpl.map((v,i)=>sh[i]>0?Math.max(0.05,v/(mpl0[i]*Yt)):1);
    // ---- C. Demand: who buys
    // Households in four groups: people in work, people without work, pensioners and other recipients, owners. They spend different shares
    // of their income, with a delay, and part of their wealth; fear of losing the job makes people in work save more.
    const mw=p.resp*Math.max(0.5,1-p.prec*Math.max(0,A-p.U0)),craw=mw*YDw+MPCT*(YDd+YDp)+p.cprof*YDo,YDn=YDw+YDd+YDp+YDo;
    Cs+=(craw-Cs)/p.sav*dt;YDs+=(YDn-YDs)/p.sav*dt;
    const stm=isW?stim:W.st[s];out.st.push(stm);      // stance of demand policy (see section I)
    const Cdes=Math.max(0.2*C0*Yt,kc*Cs*(1+stm)+p.omega*(Wh*(1+0.5*(1/zp-1))-nu*YDs)); // lower prices make savings worth more
    // Saturation: goods can reach cmax times today's level at most; the ceiling moves up with new products. Of what is not spent on goods,
    // the share sppl buys services from people instead; the rest is saved and stays in wealth.
    const cb=C0*Yt,cx=Math.max(0,Cdes/cb-1),cxs=sat(cx,1+(p.cmax-1)*Q*Qg*(1+ntA)),Uns=cb*(cx-cxs),Csv=ppl>0?p.sppl*Uns:0;
    let Cn=Math.min(Cdes,cb)+cb*cxs+Csv;
    satA=clamp((Uns-Csv)/Math.max(1e-9,Cdes),0,1);    // share of what households would spend that finds nothing they want
    // Investment: firms want capital in proportion to what they expect to sell, less when interest is high. Robots and data centres are
    // built as far as they are needed and affordable. Converting work to machines costs money before it pays (conv).
    Ye+=(Yprev-Ye)*dt;
    const Ks_=K0*Ye*(1+p.trend)*clamp(RK0/Math.max(0.03,rB+RK0-p.zins),0.7,1.5),Ik=Math.max(0.2*DELTA*K,(DELTA+p.trend)*K+(Ks_-K)/4);
    const gk=cost.map((c,i)=>Math.max(0,1-c/Math.max(1e-9,wcost[i])));
    const Qr=cr*WAGE*phys*Yt*LR,topR=gk[1]>0?Math.max(Fr*(1-over[0]),ae[1]*Ecur[1]/Math.max(1e-6,1-ae[1])*Math.pow(Math.min(1e6,wcost[1]/cr),si)):0;
    // Robots must be delivered: the world builds Wr; a country where a robot saves more than elsewhere gets more of them (adv).
    const Wr=p.Cr0*Math.pow(1+p.gr,x),adv=clamp(gk[1]/Math.max(0.05,1-cr),0,2);
    const Ir=ivr?Math.min(Math.max(0,Wr*adv-Kb+Kb/LR)*Qr,Math.max(p.ir0*Yprev,Ipr*Math.pow(2,dt)),Math.max(0,(topR-Kb)/2+Kb/LR)*Qr):0;
    const use0=cog*mach(0,ae[0],Ecur[0]*tool[0],wcost[0],1e9)+ppl*mach(2,ae[2],Ecur[2]*tool[2],wcost[2],1e9); // machine work in use, in units of all work
    const ksT=p.khalf<1e8?p.kdomT-(p.kdomT-p.kdom)*Math.pow(.5,x/p.khalf):p.kdom;
    if(Kd<0)Kd=p.kdom*use0;
    const Qc=cc/(1+mk)*WAGE*Yt*LC,Idc=ivc?Math.min(p.idc*Yprev,Math.max(0,(ksT*use0-Kd)/2+Kd/LC)*Qc):0;
    const Ksh=ivc?Math.min(1,Kd/Math.max(1e-9,use0)):ksT;
    const Icv=p.conv*WAGE*Yt*dot(sh,rates),Inv=Ik+Ir+Idc+Icv,Mr=p.krimp*Ir,Mdc=p.kleak*Idc;
    // State: purchases follow partly the trend, partly the economy; ageing adds to them; what the public sector saves with AI lowers them.
    const posP=cog*w[2]*Math.max(0,Ui[2]-p.U0),Gs=PW*Yt*posP*Math.max(0,1-cc);   // pay in the public service does not follow the market down
    const Cpj=Lpub*PW*Yt*p.wfl,Gage=p.age*x*Yt/2,Gpub=p.gpub*use;
    const Gb=G0*Yt*(1-p.gy+p.gy*Yprev/Yt)+Gage-Gs+Cpj+Gpub+(p.gx&&x>=p.gxt?p.gx*Yt:0);
    // consolidation package (Kp): taxes take the share ctax, the rest is cut: wage replacement down to qmin, then pensions down to pmin, then purchases
    const Un=Math.max(0,dot(sh,N.map((v,i)=>v-L[i]))-Lpub),Tfull=p.q*(1-p.abg)*PW*Yt*dot(sh,N.map((v,i)=>(v-L[i])*Math.max(p.wfl,wc[i])))*(Un/Math.max(1e-9,Un+Lpub));
    const wav=dot(sh,L.map((v,i)=>v*wc[i]))/dot(sh,L),Pfull=p.psh*Yt*(1+0.5*(wav-1))+Gage+ER*p.pmin*PW*Yt*(1-p.abg);
    const Ksp=Kp*(1-p.ctax),Tcut=Math.min(Ksp,p.q>0?(1-Math.min(1,p.qmin/p.q))*Tfull:0),Pc=Math.min(Ksp-Tcut,(1-p.pmin)*Pfull),E=Math.min(Ksp-Tcut-Pc,0.1*Gb),Tx=Kp*p.ctax;
    const Gv=Gb-E;
    // Exports and imports: volumes react to the price of our goods against the world (pr). A lower price sells more abroad, but imports cost more.
    const Dm=Cn+Ik+Icv+(Ir-Mr)+(Idc-Mdc)+Gv+Xv,Mf=m0*Dm*Math.pow(pr(),p.elast/2-1);
    function pr(){return p.elast>0?prs*zp:1;}
    let Dg=Cn+Inv+Gv+Xv-Mf-Mr-Mdc,Mx=0;
    if(!demandOn){Cn+=Ys-Dg;Dg=Ys;}            // switch off: everything that can be made is bought
    if(Dg>Ys)Mx=Dg-Ys;                 // more is wanted than can be made: the rest is imported
    const Yg=Math.min(Dg,Ys),ut=Yg/Ys;
    const aiSpend=cc*WAGE*Yt*use0*ut,Mai=isW?0:aiSpend*(1-Ksh*(1-p.kleak)),Y=Yg-Mai,Mall=Mf+Mr+Mdc+Mx+Mai;
    gapS=1-Dg/Yp;const G=Math.max(0,1-Yg/Yp);
    // ---- D. Incomes
    const WB=PW*Yt*dot(sh,L.map((v,i)=>v*hpp[i]*(1+p.hcomp*hs/(1-hs))*wc[i])),Tkua=p.q*(1-p.abg)*PW*Yt*dot(sh,L.map((v,i)=>v*wc[i]*(1-hs)*(1-hf[i])*hk));
    const Tind=p.tc*Cn,prof=Y-WB-Cpj-Tind,dep=DELTA*K+Kb*Qr/LR+Kd*Qc/LC,PB=Math.max(0,prof-dep-Icv);
    // Levy on value added that is not paid out as wages, above today's share. It is deducted before the profit tax.
    // Profits move abroad as far as the tax is higher than elsewhere (pshift).
    const Lv=p.lrate*Math.max(0,prof-prof0*Y),shift=Math.max(0,1-p.pshift*Math.max(0,p.tax+p.lrate*p.lbrake-TAXW)),after=Math.max(0,PB-Lv);
    const Pt=p.tax*after*shift,lost=after*(1-shift),Pnet=after-Pt-lost,dist_=Pnet-Math.min((1-p.pay)*Pnet,Math.max(0,Inv-dep)),Pown=p.fown*dist_,finc=finc0*Yt*yw;
    const T=Tfull-Tcut,Tr=(p.q*(1-p.abg)+0.2)*PW*Yt*RTt,Pn=Pfull-Pc,Z=reff*D;
    const Wf=cog*Ufs+phys*UrfT,ga=WfP==null?0:(Wf-WfP)/dt,ret=p.fbase+p.fextra*ga;WfP=Wf;
    const paying=x>=p.fyears-1e-9,payF=paying?p.fpay*S:0,contrib=paying?0:p.fin*Y;
    const Lab=p.abg*(WB+Cpj),R=Lab+Tind+Pt+Lv+payF+Tx,bn=p.def0*Yt+p.zins*Dn;
    const Sp0=Gv+Pn+T+Tkua+Tr+oth*Yt+Z+contrib,sur=Math.max(0,R-Sp0+Gpub),Div=(1-p.gpub)*use,B=Sp0+Div-R,Badd=B-bn;
    // people: in work, without work (incl. retraining), pensioners (as many as a third of the labour force, plus early retirement)
    const Emp=dot(sh,L)+Lpub,nd=Un+RTt,np=0.35+ER,heads=Emp+nd+np,dv=Div/heads;
    YDw=(WB+Cpj)*(1-p.abg)+Tkua+dv*Emp;YDd=T+Tr+dv*nd;YDp=Pn+oth*Yt+dv*np;YDo=(1-p.fown)*dist_+finc+Z+reff*NFA;
    const txs=1-Tx/(YDw+YDd+YDp+YDo);YDw*=txs;YDd*=txs;YDp*=txs;YDo*=txs;   // the taxes of the package are paid by all households in proportion
    const YD=YDw+YDd+YDp+YDo,CA=Xv-Mall+finc-Pown-lost+reff*NFA,NI=Y+reff*NFA+finc-Pown-lost+ret*S;
    // ---- E. Record
    const hsum=1-dot(sh,L.map((v,i)=>v*hpp[i]))/dot(sh,L),lz=dot(sh,L.map((v,i)=>v*hf[i]))/dot(sh,L);
    A=Math.max(0,1-Emp/(LF+RTt));
    const uk=N.map((v,i)=>sh[i]>0?Math.max(0,1-Lall[i]/v):0),iw=YDw/Emp/((WAGE*(1-p.abg))/(1-p.U0)),idp=nd>1e-9?YDd/nd/((WAGE*(1-p.abg))/(1-p.U0)):p.q,ipn=YDp/np/((p.psh+oth)/0.35);
    const pov=0.14+0.5*nd/heads*clamp((0.6*iw-idp)/(0.3*iw),0,1)+0.25*np/heads*clamp((0.9*iw-ipn*0.9)/(0.4*iw),0,1);
    const d=Ui.map((u,i)=>0),m={};let br='sectors';// filled in below
    out.t.push(t);out.F.push(F);out.C.push(C);out.U.push(U);Ui.forEach((u,i)=>out.Us[i].push(u));out.Uf.push(isW?Ui[0]:W.Us[0][s]);
    out.Fr.push(Fr);out.Cr.push(Cr);out.Ur.push(UrT);Ur.forEach((u,i)=>out.Urs[i].push(u));out.Uh.push(Uh);
    out.A.push(Math.max(0,A-p.U0));out.G.push(G);out.Yl.push(G);out.sold.push(clamp(Yg/Yp,0,1));out.Y.push(Y);out.Yt.push(Yt);out.Yp.push(Yp);out.NI.push(NI);
    out.T.push((T+Tkua+Tr)/Y);out.L.push(Math.max(0,p.abg*(PW*Yt*(1-p.U0)-WB))/Y);out.R.push(R/Y);out.E.push(E/Y);out.Z.push(Z/Y);out.B.push(Badd/Y);out.D.push((D-Dn)/Y);
    out.Dt.push(D/Y);out.Dn.push(Dn/Yt);out.Bn.push(bn/Y);out.Div.push((Div+Gpub)/Y);out.Gs.push(Gs/Y);out.Lv.push(Lv/Y);out.Pc.push(Pc/Y);out.pen.push(Pfull>0?1-Pc/Pfull:1);
    out.qe.push(Tfull>1e-9?p.q*T/Tfull:p.q);out.S.push(S/Y);out.P.push(payF/Y);out.ret.push(ret);out.Fi.push(ret*S/Y);
    out.om.push(wav);out.wc.push(wc[0]);out.wp.push(wc[1]);out.wh.push(wc[2]);out.uc.push(Math.max(0,uk[0]-p.U0));out.up.push(Math.max(0,uk[1]-p.U0));out.uh.push(Math.max(0,uk[2]-p.U0));out.ls.push((WB+Cpj)/Y);
    out.Hs.push((WAGE*(1-p.abg)*Yt-YDw)/Y);out.Pd.push(dist_*(1-p.fown)/Y);out.M.push(M);out.In.push(1-1/Q);out.Nx.push(nt);out.IJ.push(nt*(cog*Ue[0]+phys*Ue[1]+ppl*Ue[2]));
    out.fo.push(1-Ksh*(1-p.kleak));out.Ks.push(Ksh);out.Po.push((Mai+lost)/Y);out.Mc.push((aiSpend+Ir+Idc)/Y);out.Mi.push((Mai+Mr+Mdc)/Y);out.Ic.push(Idc/Y);out.Ir.push(Ir/Y);out.Kw.push(Cw);out.Kb.push(Crw);out.cc.push(cc);out.cr.push(cr);
    out.h.push(hsum);out.Hj.push(hs);out.NJ.push(Lpub);out.V.push(0);out.lz.push(lz);out.hz.push(hz);out.cw.push(1+cx);out.cg.push(Math.min(Cdes,cb)/cb+cxs);out.un.push(Uns*(1-(ppl>0?p.sppl:0))/Y);
    out.Cq.push(Cn/Y);out.Iq.push(Inv/Y);out.Gq.push(Gv/Y);out.Xq.push(Xv/Y);out.Mq.push(Mall/Y);out.CA.push(CA/Y);out.NFA.push(NFA/Y);out.Wh.push(Wh/Y);out.pr.push(pr());out.rr.push(rT);out.Kq.push(kq);out.yw.push(yw);
    out.iw.push(iw);out.id.push(idp);out.ip.push(ipn);out.io.push(YDo/(Yo0*Yt));out.pov.push(pov);out.part.push(LF+RTt);out.fte.push(Math.max(0,1-dot(sh,Lall.map((v,i)=>v*hpp[i]))/((1-p.U0)*(LF+RTt))));out.rt.push(RTt);out.ts.push(Tx/Y);
    out.res.push(((YD-Cn)+(Pnet-dist_)+dep+Icv-Inv+(R-(Sp0-contrib)-Div)-CA-payF)/Y);out.sv.push((YD-Cn+(1-p.fown)*(Pnet-dist_))/Y);
    out.Fh.push(Math.min(1-over[0],p.hacc*(1+p.hpr*Math.max(0,wc[2]-1))+hab)*F);
    // ---- F. Stocks
    Wh+=(YD-Cn+(1-p.fown)*(Pnet-dist_))*dt;NFA+=CA*dt;D+=B*dt;Dn+=bn*dt;S+=(ret*S-payF+contrib)*dt;K+=(Ik-DELTA*K)*dt;
    if(ivr){Kb+=(Ir/Qr-Kb/LR)*dt;Ipr=Ir;}
    if(ivc)Kd+=(Idc/Qc-Kd/LC)*dt;
    // the package grows while the additional deficit is above the limit and shrinks below it; a surplus is used with a delay
    Kp=clamp(Kp+(Badd-p.defmax*Y)*dt,0,0.3*Y);use+=(p.gsp*sur-use)*dt;
    // ---- G. Labour market
    // Firms want the work that sells, and no more people than pay at the agreed wage. Dismissal is delayed by notice periods, hiring takes time.
    // (want: sales against what the people in work could make at full hours, so that short-time work does not hide its own cause)
    const want=Math.min(1.3,Dg/(hk>0?gross(Ecur.map(e=>e/(1-hk))):Ys)),top=N.map(v=>v*(1-p.U0)),Lw=top.map((v,i)=>v*Math.min(1,Math.pow(wstar[i]/wcost[i],si)));
    const zf=Math.min(1,1.02*Dg/gross(Lw.map((v,i)=>v*el[i]/(1-p.U0))));  // could everything be sold if all of them worked?
    L=L.map((v,i)=>{if(sh[i]===0)return v;
      const tg=Math.min(Lw[i]*zf,top[i]-(i===jk?Lpub/sh[i]:0));
      return Math.max(0,v+(tg-v)*(tg<v?1/(0.5+p.law):p.mob)*dt);});
    // Agreed wages follow the market-clearing wage slowly upwards (wsp); downwards only overpayments melt, never below the floor (wfl).
    wc=wc.map((v,i)=>{const tg=wstar[i]*Math.max(0.3,1-p.wu*Math.max(0,uk[i]-p.U0));return tg>v?v+(tg-v)*p.wsp*dt:Math.max(Math.min(v,p.wfl),v+(tg-v)/4*dt);});
    // Hours: by law while unemployment is high (and back when it is low); by choice as wages rise (hinc); short-time work while sales fall.
    if(A-p.U0>p.hthr)hs=Math.min(p.hmax,hs+0.02*dt);else if(A-p.U0<p.hthr/2)hs=Math.max(0,hs-0.02*dt);
    const rich=Math.max(1,Wh/YDs/nu/1.15);hfi=hfi.map((v,i)=>v+(Math.min(0.5,1-Math.pow(Math.max(1,wc[i])*rich,-p.hinc))-v)/3*dt);
    // Saturation: while households find nothing to buy for part of what they would spend, nobody needs that output, and people work less
    // (hsat: speed). Hours come back slowly once everything finds a buyer again. At most 70% of the hours are given up this way.
    hz=clamp(hz+((p.hsat||0)*satA*(1-hz)-0.05*hz*Math.max(0,1-satA/0.01))*dt,0,0.7);hf=hfi.map(v=>1-(1-v)*(1-hz));
    zavg+=(Math.min(1,want)-zavg)/2*dt;wantP=want;
    // People change to the kind of work with better prospects: after retraining (retr years), only the mobile part, less productive at first.
    const v_=wc.map((v,i)=>v*(1-uk[i]));
    for(const [i,j] of [[0,1],[0,2],[1,2]])if(sh[i]*sh[j]>0){
      const mm=p.xmob*dt*(v_[j]-v_[i])/(v_[j]+v_[i]),a=mm>0?i:j,b=mm>0?j:i;
      const mv=Math.min(Math.abs(mm)*N[a]*sh[a],Math.max(0,(1-p.immob)*sh[a]-moved[a]));
      N[a]-=mv/sh[a];moved[a]+=mv;if(p.retr>0)RT[b]+=mv;else N[b]+=mv/sh[b];}
    RT=RT.map((v,i)=>{if(v<=0)return 0;const arr=Math.min(v,v/p.retr*dt),nn=N[i]+arr/sh[i];eff[i]=(eff[i]*N[i]+p.mprod*arr/sh[i])/nn;N[i]=nn;return v-arr;});
    eff=eff.map(v=>v+(1-v)/10*dt);
    // Each year new people enter working life and choose the kind of work with good prospects; the labour force shrinks with demography,
    // grows by immigration when work is scarce and well paid, and loses people who give up and retire early.
    const TURN=0.025,wg=sh.map((v,i)=>v*N[i]*v_[i]*v_[i]),wgs=wg[0]+wg[1]+wg[2],ent=TURN*dot(sh,N)*dt;
    N=N.map((v,i)=>sh[i]>0?v-TURN*v*dt+ent*wg[i]/wgs/sh[i]:v);
    const exits=N.map((v,i)=>p.early*Math.max(0,uk[i]-p.U0)*v*dt);
    N=N.map((v,i)=>v*(1-p.demog*dt)-exits[i]+v*p.mig*clamp(wc[i]-1,0,1)*Math.max(0,1-uk[i]/(2*p.U0))*dt);
    L=L.map((v,i)=>Math.min(v,N[i]*(1-p.U0)));ER+=dot(sh,exits)-ER/10*dt;
    // ---- H. Changeover
    // Machines take over tasks up to a ceiling (people keep the share over for supervision), faster once others have shown the way (imi),
    // and only as far as a machine is cheaper than the wage. The demand effect can have either sign (phic); politics reacts to the hardship
    // in the kind of work concerned, with a year's delay.
    dist=dist.map((v,i)=>v+(uk[i]+Math.max(0,1-wc[i])-v)*dt);
    const mP=dist.map(v=>1/(1+p.pol*Math.max(0,v-p.theta)/p.theta)),mF=1-p.sigma*(1-F),mD=clamp(1-p.phic*G,0.2,1.5),mL=1-p.lbrake*p.lrate;
    const im=(a,top)=>1-p.imi+p.imi*Math.min(2,2*a/Math.max(1e-6,top)),ok=wcost.map((v,i)=>Math.min(1.5,v)*gk[i]);
    for(let i=0;i<3;i++){const top=F*(1-over[i]);d[i]=Math.max(0,top-Ui[i])/pace/(tau[i]+p.law)*mF*mD*mP[0]*mL*mS*ok[0]*im(Ui[i],top)*dt;}
    d[2]=Math.min(d[2],p.attr*(1-Ui[2])*dt);           // the public sector sheds posts as people leave, change jobs or are not replaced
    let dU=dot(w,d),sC=1;if(dU>0&&U+dU>C)sC=Math.max(0,C-U)/dU;
    Object.assign(m,{compute:sC,politics:mP[0],demand:mD,immature:mF,levy:mL,cost:gk[0]});
    let mn=0.85;for(const k in m)if(m[k]<mn){mn=m[k];br=k;}
    if(dU<1e-6&&F*(1-over[0])-Ui[0]<0.02)br='none';
    out.brake.push(br);
    Ui=Ui.map((u,i)=>u+d[i]*sC);dU*=sC;
    const topB=Fr*(1-over[0]);
    const dr=Ur.map((u,i)=>Math.max(0,topB-u)/pace/(p.tr*(i+1)+p.law)*mD*mP[1]*mL*mS*ok[1]*im(u+0.02,topB)*dt);
    let dUr=dot(wr,dr);const sr=dUr>0&&UrT+dUr>Cr?Math.max(0,Cr-UrT)/dUr:1;
    Ur=Ur.map((u,i)=>u+dr[i]*sr);dUr*=sr;
    // Work with people: customers accept machines for the share hacc; more when the human service gets dearer (hpr) and as they get used to it.
    const acc=Math.min(1-over[0],p.hacc*(1+p.hpr*Math.max(0,wc[2]-1))+hab),dUh=Math.max(0,acc*F-Uh)/pace/(p.tauH+p.law)*mF*mD*mP[2]*mL*mS*ok[2]*dt;
    Uh+=dUh;hab+=0.02*Uh*dt;rates=[dU/dt,dUr/dt,dUh/dt];
    if(robOn)Fr+=Math.LN2/p.hr*F*(1-Fr)*dt;
    // ---- I. Prices, the world and interest
    // Our price against the world: cost advantage from machines at home and abroad, wages above what clears the market (here against there), and slack:
    // while a larger share of what could be made stays unsold at home than in the world, prices give way (pflex).
    const kx=1-p.lexp*p.lrate,wr0=Math.sqrt(dot(sh,wcost)/dot(sh,wstar)),wrel=isW?1:wr0/W.wr[s];out.wr.push(wr0);
    const prT=Math.max(0.2,(1-p.eadv*kx*Math.max(0,U-p.U0)-p.eadvR*kx*UrT)/Math.max(0.2,1-p.eadv*Math.max(0,Ufs-p.U0)-p.eadvR*UrfT)*wrel);
    prs+=(prT-prs)/2*dt;const zn=isW?1:zp*Math.exp(-p.pflex*(gapS-gapW)*dt);zp=clamp(zn,0.3,3);if(zp!==zn)lim++;
    // Monetary and demand policy is common to the world: while part of what the world could make stays unsold, it makes households spend
    // a larger share of their income (kpol: speed), less so where they are saturated. The home country receives the stance of the world.
    stim=clamp(stim+(p.kpol||0)*gapS*(1-satA)*dt,-0.3,1.5);
    // The world: what it sells beyond its trend pulls our exports (xabs: the share of that growth that is demand for goods like ours);
    // the share of its possible output that stays unsold is the yardstick for our prices.
    const k=Math.min(s+1,W?W.Y.length-1:0);
    yw=isW?1:Math.max(0.2,1+(p.xabs>100?1:p.xabs)*(W.Y[k]/W.Y[0]/(Yt*Math.pow(1+p.trend,dt))-1));gapW=isW?0:W.gs[s];
    out.gs.push(gapS);
    out.X.push(1-Xv/(X0*Yt));out.gw.push(gapW);out.xu.push(0);
    Xv+=(X0*Yt*yw*Math.pow(pr(),-p.elast)-Xv)/3*dt;
    // Interest follows the return on capital at home (half of its change) and falls a little in a slump; the state pays more as its debt ratio rises;
    // the debt is refinanced over about eight years.
    rks+=(ALPHA*Y/K-rks)/2*dt;
    rB=Math.max(-0.02,p.zins+0.5*(rks-RK0)-0.1*gapS);rT=rB+p.rprem*Math.max(0,D/Y-p.debt0)/0.1;   // firms pay rB, the state rT
    reff+=(rT-reff)/8*dt;
    omS=Math.min(0.5,Csv/Y);Yprev=Y;out.lim.push(lim);
  }
  return out;
}
if(typeof module!=='undefined')module.exports={simulateC};
