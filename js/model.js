// SPDX-License-Identifier: AGPL-3.0-or-later
// AI Transformation Simulation. See LICENSE and README.md.
// The model: a pure function with no access to the page.
// Input: parameters as decimals (40% = 0.4). Output: time series in tenths of a year from the start of 2027.
// The formulas are explained in both languages on the page ("How the model works").
function simulate(p){
  const t0=2027,t1=2050,dt=0.1,n=Math.round((t1-t0)/dt);
  const w=[0.40,0.35,0.25],tau=[p.tauP,p.tauR,p.tauO];
  // Three kinds of work: work with people (ppl, share of all work), and of the rest 55% cognitive and 45% physical work.
  const ppl=p.hsh,cog=0.55*(1-ppl),wage=0.58;
  // ys: share of the extra output that found buyers in the last step; D0: today's public debt on its path without AI
  let m0=0; // what today's machines cost
  // Capacity from investment (unless switched off with ivon = 0, or machines cost nothing): Kw is the computing capacity the economy can use,
  // Kd the part of it in domestic data centres, Kb the capacity of robots; Ipc, Ipr: investment in the last step; Ypv: output of the last step.
  // Hardware lasts Lc years, a robot Lr years; a factory or data centre takes about two years to build.
  const ivc=p.ivon!==0&&p.kc0>0,ivr=p.ivon!==0&&p.kr0>0,Lc=5,Lr=8;
  let Kw=p.C0,Kd=p.kdom*p.C0,Kb=p.Cr0,Ipc=0,Ipr=0,Ypv=1;
  let Uh=0; // work with people that customers have left to machines
  let Ui=[p.U0,p.U0,p.U0],A=0,Ar=-p.vac,Fr=p.R0,Ur=[0,0,0],Urf=[0,0,0];let Cs=0,pr=p.prem,om=1,Ac=0,ys=1,D0=p.debt0;const phys=0.45*(1-ppl),sh=[cog,phys,ppl],wr=[.35,.35,.30],sum3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  let h=0,NJ=0; // working-time reduction so far, new jobs from growth
  let Q=1,Qy=0,IJ=0; // thinking power and innovation: output level from new products and markets, the part younger than about five years, jobs in it
  // Variant B (p.vb): output comes from a production function over tasks, done by people or by machines; wages follow from scarcity.
  // sg: how well tasks can stand in for each other; nk: people in cognitive work, physical work and work with people, Ek: those of them in work (today = 1);
  // wk: their wages against the trend; yv: output against the trend in the last step.
  const vb=!!p.vb,sg=vb?(Math.abs(p.sig-1)<1e-3?.999:p.sig):1,rh=(sg-1)/sg;
  const ces=(u,k,l)=>Math.pow((u>1e-12?Math.pow(u,1-rh)*Math.pow(k,rh):0)+Math.pow(1-u,1-rh)*Math.pow(Math.max(1e-6,l),rh),1/rh);
  const fc0=vb?ces(p.U0,Math.max(p.U0,p.C0*p.F0),1):1;
  let nk=[1,1,1],Ek=[1,1,1],wk=[1,1,1],yv=1;
  // lz: share of working time that people give up for free time once they have enough goods.
  let lz=0;
  let D=0,X=0,Uf=[p.U0,p.U0,p.U0];let S=0,WfP=null;const out={xu:[],cw:[],cg:[],un:[],lz:[],Ic:[],Ir:[],Kw:[],Kb:[],Mc:[],Mi:[],cc:[],cr:[],Uh:[],Fh:[],wh:[],uh:[],wc:[],wp:[],uc:[],up:[],ls:[],Dt:[],Dn:[],Bn:[],Div:[],Pd:[],sold:[],M:[],In:[],Nx:[],IJ:[],fo:[],Ks:[],Po:[],Fi:[],NI:[],h:[],Hj:[],NJ:[],Gs:[],Lv:[],Pc:[],pen:[],om:[],Hs:[],Yl:[],S:[],P:[],ret:[],Fr:[],Cr:[],Ur:[],Urs:[[],[],[]],V:[],Uf:[],X:[],t:[],F:[],C:[],U:[],Us:[[],[],[]],A:[],G:[],T:[],B:[],D:[],R:[],L:[],E:[],Z:[],Y:[],Yt:[],qe:[],brake:[]};
  const Fat=t=>{const k=[[2027,p.F0],[2028,p.F1],[2029,p.Fm],[2030,p.F2]];
    if(t>=2030)return p.half>0?1-(1-p.F2)*Math.pow(.5,(t-2030)/p.half):p.F2;
    const i=Math.min(2,Math.floor(t-2027+1e-9));const a=k[i],b=k[i+1];
    return a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0]);};
  for(let s=0;s<=n;s++){
    const t=t0+s*dt,F=Fat(t),Cw=ivc?Kw:p.C0*Math.pow(1+p.g,t-t0),Crw=ivr?Kb:p.Cr0*Math.pow(1+p.gr,t-t0),C=Math.min(1,Cw);
    const U=w[0]*Ui[0]+w[1]*Ui[1]+w[2]*Ui[2],UrT=sum3(wr,Ur),Cr=Math.min(1,Crw);const Ab=Math.max(0,Ar),Hj=Math.min(Ab,p.heff*(1-Ab)*(h/(1-h)+lz/(1-lz))),mH=(1-h*(1-p.hcomp))/(1-h);const ef=1/(1-lz);A=vb?Math.max(0,sum3(sh,nk)-sum3(sh,Ek)*ef):Ab-Hj;const hum=1-cog*U-phys*UrT-ppl*Uh; // shorter hours spread the remaining work over more people; with wage compensation an hour of work costs more
    // Thinking power of society, today = 1: people plus whatever computing capacity is left once AI has replaced their work.
    // dbl counts its doublings; they speed up the changeover (mS) and, further down, raise output.
    const M=1+Math.max(0,Cw*F-U),dbl=Math.log2(M),mS=vb?1:1+p.iacc*dbl;
    // Variant B: cognitive tasks, physical tasks and tasks with people are each done partly by machines (as far as adopted) and partly by people.
    // Machines can become plentiful; the tasks that still need people then limit output.
    // Machines cost money: cc and cr are the yearly cost of AI and of a robot that do the work of one person, as a share of that person's wage today.
    // Both fall every year. In variant A one machine replaces one person. In variant B firms buy machines as long as one more pays for itself,
    // up to the capacity that exists (kq); gk: replacing a person only pays as far as the machine is cheaper than the wage.
    const cc=p.kc0*Math.pow(1-p.kcf,t-t0),cr=p.kr0*Math.pow(1-p.krf,t-t0),Kc=Cw*F,kq=(cap,u,c)=>vb?(c>0?Math.min(cap,yv*u/Math.pow(c,sg)):cap):u;
    const Km=[kq(Math.max(U,Kc),U/(1-p.U0),cc),kq(Math.max(UrT,Crw*Fr),UrT,cr),kq(Math.max(Uh,Kc),Uh,cc)],gk=[cc,cr,cc].map((c,i)=>Math.max(0,1-c/(vb?wk[i]:om)));
    const yB=vb?Math.pow(cog*Math.pow(ces(U,Km[0],Ek[0])/fc0,rh)+phys*Math.pow(ces(UrT,Km[1],Ek[1]),rh)+ppl*Math.pow(ces(Uh,Km[2],Ek[2]),rh),1/rh):1,ok=wk.map((v,i)=>(vb?Math.min(1.5,v):om)*gk[i]);
    const Yt=Math.pow(1+p.trend,t-t0),dY=vb?Yt*Math.max(0,yB-1):Yt*p.beta/.55*(cog*Math.max(0,U-p.U0)+phys*UrT+ppl*Uh),N=(Yt+dY)*(Q-1),Yp=(Yt+dY)*(1-p.eshare*X)+N*(1-p.iexp*X),bn=p.def0*Yt+p.zins*D0,Z=p.zins*Math.max(D,-D0); // bn: budget gap the state has anyway; additional debt bears interest, a surplus saves interest on the old debt
    const Wf=cog*sum3(w,Uf)+phys*sum3(wr,Urf),ga=WfP==null?0:(Wf-WfP)/dt,ret=p.fbase+p.fextra*ga;WfP=Wf;
    const paying=t-t0>=p.fyears-1e-9,pay=paying?p.fpay*S:0,contrib=paying?0:p.fin*Yp;
    const W=wage*A*Yt,W2=vb?wage*Yt*(sum3(sh,nk)-A-sum3(sh,Ek.map((e,i)=>e*wk[i]))):wage*(1-A)*(1-om*(1-h*(1-p.hcomp))*(1-lz))*Yt;
    // Public sector: the state itself is the employer. It keeps the whole wage of every post it replaces (less the cost of the AI),
    // so this part of the lost wages is not a saving of firms that turns into prices and profit.
    const posP=cog*w[2]*Math.max(0,Ui[2]-p.U0),posAll=cog*Math.max(0,U-p.U0)+phys*UrT+ppl*Uh,Wp=posAll>0?W*posP/posAll:0,Gs=p.gsave*wage*posP*(1-p.r)*Yt;
    // Profits that flow abroad: today's foreign share (1 - dom) belongs to the AI providers. It shrinks as AI gets cheaper every year
    // and as domestic data centres take over (Ks); of what they earn, the share kleak still goes abroad for chips and licences.
    const Ks=ivc&&p.khalf<1e8?Math.min(1,Kd/Kw):p.kdomT-(p.kdomT-p.kdom)*Math.pow(.5,(t-t0)/p.khalf),fo=Math.min(1,(1-p.dom)*Math.pow(1-p.kfall,t-t0)*(1-Ks*(1-p.kleak))/Math.max(1e-9,1-p.kdom*(1-p.kleak)));
    // Innovation output is a gain like the extra output from adoption, less the wages of the people who still work in the young markets.
    // Only output that found buyers turns into profit: the extra output counts with the share sold in the last step.
    if(s===0)m0=cog*Km[0]*cc;
    // Spending on machines above today's level: for AI the share not covered by domestic data centres is imported, for robots the share krimp.
    // Investment: Qc and Qr are the prices of capacity for all cognitive and all physical work. Investment starts from today's share of GDP,
    // can at most double within a year and stays below its ceiling. Computing capacity is always useful, so it is built as fast as that allows;
    // robots are only built as far as they can do the work (Fr) or, in variant B, pay for themselves.
    const Qc=cc*wage*cog*Yt*Lc,Qr=cr*wage*phys*Yt*Lr,Ic=ivc?Math.min(p.icm*Ypv,Math.max(p.ic0*Ypv,Ipc*Math.pow(2,dt))):0;
    const Ir=ivr?Math.min(p.irm*Ypv,Math.max(p.ir0*Ypv,Ipr*Math.pow(2,dt)),Math.max(0,(Math.max(Fr,vb?yv*UrT/Math.pow(cr,sg):0)-Kb)/2+Kb/Lr)*Qr):0;
    const Mcc=ivc?Math.max(0,Ic-p.ic0*Yt):Math.max(0,wage*Yt*((cog*Km[0]+ppl*Km[2])*cc-m0)),Mcr=ivr?Math.max(0,Ir-p.ir0*Yt):wage*Yt*phys*Km[1]*cr,Mc=Mcc+Mcr,Mi=Mcc*(1-Ks*(1-p.kleak))+Mcr*p.krimp;
    const Ni=(N-wage*IJ*Yt)*ys,base=Math.max(0,W-Wp+W2+dY*ys+Ni-Mc),Lv=base*(1-p.pass)*p.lrate,Po=(base*(1-p.pass)-Lv)*fo,Pt=base*(1-p.pass)*(1-fo)*p.tax,Pd=Math.max(0,base*(1-p.pass)-Lv-Po-Pt),R=Pt+pay+Lv+Gs,L=p.abg*(W+W2),Tw=p.q*W*(1-p.abg),cap=p.defmax*Yp;
    const T=Math.min(Tw,Math.max(p.qmin/p.q*Tw||0,cap+R-L-Z)),need=Math.max(0,T+L+Z-R-cap),Pn=p.psh*Yt,Pc=Math.min(need,(1-p.pmin)*Pn),E=need-Pc,B0=T+L+Z-R-Pc-E; // cuts: wage replacement first, then pensions, then other spending
    // A surplus beyond the gap the state has anyway is paid out to households.
    const Div=p.gsp*Math.max(0,-B0-bn),B=B0+Div;
    // Demand: the extra output for the home market needs buyers. Households buy less (or more, with the payout), the state cuts,
    // lower prices and the profits that stay at home and are spent buy the rest. What is left over is the demand gap.
    // Saturation: goods consumption can at most reach cmax times today's level; sat turns the extra consumption people could afford into the part they buy.
    // Exports: foreign markets buy more only as far as they grow themselves. Their possible growth is ours, scaled by how far they have adopted (rel);
    // of it the share xabs turns into demand, and saturation applies there too. Extra exports beyond that (Xu) need buyers at home.
    const sat=x=>p.cmax>1?x*(p.cmax-1)/(p.cmax-1+x):x,ad=cog*Math.max(0,U-p.U0)+phys*UrT+ppl*Uh,af=cog*Math.max(0,sum3(w,Uf)-p.U0)+phys*sum3(wr,Urf)+ppl*Uh;
    const Xu=p.xabs<100?Math.max(0,dY*p.eshare+N*p.iexp-p.eshare*Yt*sat(p.xabs*(dY+N)/Yt*(ad>1e-9?Math.min(2,af/ad):1))):0;
    // Households want net more consumption than today (payout, lower prices, spent profits; cb: today's consumption, half of GDP).
    // Of the income that is not spent on goods (Uns), the share sppl buys work with people; the rest is saved or given up for free time and finds no buyer.
    const Hs=(W+W2)*(1-p.abg)-T+Pc-Div,Xs=dY*(1-p.eshare)+N*(1-p.iexp)+Xu,net=p.resp*p.pass*(base-p.iexp*Ni)+p.cprof*Pd-Cs,cb=.5*Yt,cx=Math.max(0,net)/cb,Uns=cb*(cx-sat(cx));
    const Gabs=Math.max(0,Xs+E-net-(Mc-Mi)+Uns*(1-p.sppl)),Y=Math.max(.3*Yp,Yp-p.mult*Gabs),G=Gabs/Y,qe=Tw>1e-9?p.q*T/Tw:p.q;
    const mF=1-p.sigma*(1-F), mD=Math.max(0.2,1-p.phi*G), mP=1/(1+p.pol*Math.max(0,1-p.eshare*Math.max(0,X)/p.egive)*Math.max(0,A-p.theta)/p.theta);
    const mL=1-p.lbrake*p.lrate,kx=1-p.lexp*p.lrate; // automation levy: slows the changeover and reduces the cost advantage in exports
    const d=Ui.map((u,i)=>Math.max(0,F-u)/(tau[i]+p.law)*mF*mD*mP*mL*mH*mS*ok[0]*dt);
    let dU=w[0]*d[0]+w[1]*d[1]+w[2]*d[2];
    let sC=1; if(dU>0&&U+dU>C) sC=Math.max(0,C-U)/dU;
    const m={compute:sC,politics:mP,demand:mD,immature:mF,levy:mL,cost:gk[0]};
    let br='sectors',mn=0.85;
    for(const k in m) if(m[k]<mn){mn=m[k];br=k;}
    if(dU<1e-6&&F-U<0.02) br='none';
    out.t.push(t);out.F.push(F);out.C.push(C);out.U.push(U);
    Ui.forEach((u,i)=>out.Us[i].push(u));
    out.om.push(om);out.Hs.push(Hs/Y);out.Yl.push(1-Y/Yp);out.S.push(S/Y);out.P.push(pay/Y);out.ret.push(ret);out.Fr.push(Fr);out.Cr.push(Cr);out.Ur.push(UrT);Ur.forEach((u,i)=>out.Urs[i].push(u));out.V.push(vb?0:Math.max(0,-Ar));out.Uf.push(Uf[0]);out.X.push(X);out.A.push(A);out.G.push(G);out.T.push(T/Y);out.B.push(B/Y);out.D.push(D/Y);out.R.push(R/Y);out.L.push(L/Y);out.E.push(E/Y);out.Dt.push((D0+D)/Y);out.Dn.push(D0/Yt);out.Bn.push(bn/Y);out.Div.push(Div/Y);out.Pd.push(Pd/Y);out.sold.push(dY+N>0?1-(Yp-Y)/(dY+N):1);out.M.push(M);out.In.push(N/Y);out.Nx.push(p.iexp*N/Y);out.IJ.push(IJ);out.fo.push(fo);out.Ks.push(Ks);out.Po.push(Po/Y);out.Fi.push(ret*S/Y);out.NI.push(Y-Po-Mi+ret*S);out.Ic.push(Ic/Y);out.Ir.push(Ir/Y);out.Kw.push(Cw);out.Kb.push(Crw);out.Mc.push(Mc/Y);out.Mi.push(Mi/Y);out.cc.push(cc);out.cr.push(cr);out.h.push(h);out.Hj.push(Hj);out.NJ.push(NJ);out.Gs.push(Gs/Y);out.Lv.push(Lv/Y);out.Pc.push(Pc/Y);out.pen.push(Pn>0?1-Pc/Pn:1);out.Z.push(Z/Y);out.Y.push(Y);out.Yt.push(Yt);out.qe.push(qe);out.brake.push(br);out.Uh.push(Uh);out.Fh.push(p.hacc*F);out.wc.push(vb?wk[0]:om);out.wp.push(vb?wk[1]:om);out.wh.push(vb?wk[2]:om);out.uc.push(vb?Math.max(0,1-Ek[0]*ef/nk[0]):A);out.up.push(vb?Math.max(0,1-Ek[1]*ef/nk[1]):A);out.uh.push(vb?Math.max(0,1-Ek[2]*ef/nk[2]):A);const WB=vb?wage*Yt*sum3(sh,Ek.map((e,i)=>e*wk[i])):wage*Yt-W-W2;out.ls.push(WB/Y);out.cw.push(1+cx);out.cg.push(1+cx-Uns/cb);out.un.push(Uns/Y);out.xu.push(Xu/Y);out.lz.push(lz);D+=(B+contrib)*dt;D0+=bn*dt;ys=dY+N>0?Math.max(0,1-p.mult*Gabs/(dY+N)):1;S+=(ret*S-pay+contrib)*dt;
    Ui=Ui.map((u,i)=>u+d[i]*sC); dU*=sC;
    const fb=1-p.fbrake*(1-mD*mP); // share of the domestic brakes that also applies abroad
    const df=Uf.map((u,i)=>Math.max(0,F-u)/((tau[i]+p.law)*p.fspeed)*mF*fb*mS*Math.max(0,1-cc)*dt),Ufs=w[0]*Uf[0]+w[1]*Uf[1]+w[2]*Uf[2],dfs=w[0]*df[0]+w[1]*df[1]+w[2]*df[2];
    const sf=dfs>0&&Ufs+dfs>C?Math.max(0,C-Ufs)/dfs:1;
    const dr=Ur.map((u,i)=>Math.max(0,Fr-u)/(p.tr*(i+1)+p.law)*mD*mP*mL*mH*mS*ok[1]*dt),drf=Urf.map((u,i)=>Math.max(0,Fr-u)/((p.tr*(i+1)+p.law)*p.fspeed)*fb*mS*Math.max(0,1-cr)*dt);
    let dUr=sum3(wr,dr);const sr=dUr>0&&UrT+dUr>Cr?Math.max(0,Cr-UrT)/dUr:1,drfs=sum3(wr,drf),UrfT=sum3(wr,Urf),srf=drfs>0&&UrfT+drfs>Cr?Math.max(0,Cr-UrfT)/drfs:1;
    Ur=Ur.map((u,i)=>u+dr[i]*sr);Urf=Urf.map((u,i)=>u+drf[i]*srf);dUr*=sr;
    // Work with people: AI could do it as far as it is capable, but customers leave only the share hacc to machines.
    const dUh=Math.max(0,p.hacc*F-Uh)/(p.tauH+p.law)*mF*mD*mP*mL*mH*mS*ok[2]*dt;Uh+=dUh;
    const xT=Math.max(-.5,Math.min(.9,p.elast*(p.eadv*(Uf[0]-kx*Ui[0])+p.eadvR*(Urf[0]-kx*Ur[0])))),dX=(xT-X)/3*dt;
    Uf=Uf.map((u,i)=>u+df[i]*sf);X+=dX;
    // Free time: the share sfree of the income that is not spent turns into shorter working time within about three years, at most half.
    lz=Math.min(.5,lz+Math.min(p.sfree,1-p.sppl)*Uns/WB/3*dt);
    if(vb){
      // Firms want as many people as pay at least the lowest wage (wfl) on the tasks that are left; output of the last step counts,
      // so missing demand also costs jobs. Dismissals are fast, hiring takes time (mob). People move to the better-paid kind of work (xmob).
      const U2=w[0]*Ui[0]+w[1]*Ui[1]+w[2]*Ui[2],Ur2=sum3(wr,Ur),fl=Math.pow(p.wfl,sg);yv=Y/Yt;
      const rem=[(1-U2)/(1-p.U0),1-Ur2,1-Uh];nk=nk.map(v=>v*(1-p.demog*dt));
      for(const [i,j] of [[0,1],[0,2],[1,2]])if(sh[i]*sh[j]>0){const m=p.xmob*dt*(wk[j]-wk[i])/(wk[j]+wk[i]),mv=m*(m>0?nk[i]*sh[i]:nk[j]*sh[j]);nk[i]-=mv/sh[i];nk[j]+=mv/sh[j];}
      Ek=Ek.map((e,i)=>{const tg=Math.min(nk[i]*(1-lz),yv*rem[i]/fl);return Math.min(nk[i]*(1-lz),e+(tg-e)*(tg<e?2:p.mob)*dt);});
      wk=Ek.map((e,i)=>Math.max(p.wfl,Math.pow(yv*rem[i]/Math.max(1e-6,e),1/sg)));
      om=sum3(sh,Ek.map((e,i)=>e*wk[i]))/sum3(sh,Ek);Cs+=(Hs-Cs)/p.sav*dt;
    }else{
      Ar=Math.max(-.1,Ar+cog*(1-p.r)*dU+phys*(1-p.r)*dUr+ppl*(1-p.r)*dUh-p.rho*(1-UrT)*A*dt+p.eshare*dX-p.demog*hum*dt+(.5*p.mult*Gabs/Yp*hum-Ac));
      const dNJ=(p.eta*Math.max(0,Y/Yt-1-Qy)*hum-NJ)/2*dt;NJ+=dNJ;Ar-=dNJ; // new work from growth, as far as people still do the work
      // New products and markets: growth on top of the trend that rises with adoption. Young markets employ people until they are automated too.
      // Every doubling lifts output by a fixed percentage, with a delay of about two years; the part that depends on the physical world only arrives as far as robots are in use.
      const dQ=(Math.pow(1+p.ix,dbl*(1-p.iphys*(1-UrT)))-Q)/2*dt;Q+=dQ;Qy+=Math.max(0,dQ)-Qy/5*dt;
      const dIJ=p.ihum*Math.min(Qy,Q-1)-IJ;IJ+=dIJ;Ar-=dIJ;
      if(A>p.hthr)h=Math.min(p.hmax,h+.02*dt);
      Ac=.5*p.mult*Gabs/Yp*hum;Cs+=(Hs-Cs)/p.sav*dt;pr+=(p.prem*Math.max(0,1-A/p.afull)-pr)/4*dt;om=(1+pr)/(1+p.prem);
    }
    if(ivc){Kw+=(Ic/Qc-Kw/Lc)*dt;Kd+=(Math.min(p.idc*Ypv,Ic)/Qc-Kd/Lc)*dt;Ipc=Ic;}
    if(ivr){Kb+=(Ir/Qr-Kb/Lr)*dt;Ipr=Ir;}
    Ypv=Y;
    Fr+=Math.LN2/p.hr*F*(1-Fr)*dt;
  }
  return out;
}
if(typeof module!=='undefined')module.exports={simulate};
