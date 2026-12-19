// SPDX-License-Identifier: AGPL-3.0-or-later
// AI Transformation Simulation. See LICENSE and README.md.
// Controls by group: [id, min, max, step, default, unit].
// Unit '%' is divided by 100 for the model, 'J' and 'H' are years, '' is a plain factor.
// Labels and hints for every id live in js/i18n.js, in German and English.
const CTL=[
 ['cap',[['F0',10,100,2.5,40,'%'],['F1',10,100,2.5,60,'%'],['Fm',10,100,2.5,80,'%'],['F2',10,100,2.5,90,'%'],['half',0,5,.5,1,'H']]],
 ['delay',[['tauP',1,10,.5,3,'J'],['tauR',2,15,.5,6,'J'],['tauO',3,20,.5,9,'J'],['law',0,5,.5,1,'J'],['sigma',0,100,10,60,'%']]],
 ['comp',[['C0',1,50,1,5,'%'],['g',10,150,5,40,'%']]],
 ['prod',[['sig',.1,2,.1,.5,''],['wfl',0,100,5,85,'%'],['mob',5,100,5,50,'%'],['xmob',0,50,5,10,'%']]],
 ['labour',[['r',0,80,5,20,'%'],['rho',0,25,1,6,'%']]],
 ['newwork',[['eta',0,1.5,.1,.5,'']]],
 ['hours',[['hmax',0,40,2.5,20,'%'],['hthr',2,30,1,8,'%'],['hcomp',0,100,10,50,'%'],['heff',0,100,10,50,'%']]],
 ['cons',[['sav',.5,8,.5,2,'J'],['resp',0,100,5,80,'%'],['cprof',0,100,5,60,'%'],['mult',0,2,.1,1,''],['phi',0,5,.5,2,'']]],
 ['sat',[['cmax',1.5,20,.5,4,''],['sppl',0,100,5,40,'%'],['sfree',0,100,5,30,'%']]],
 ['wage',[['prem',0,40,1,15,'%'],['afull',5,40,1,15,'%']]],
 ['pol',[['theta',3,25,1,6,'%'],['pol',0,3,.25,.5,'']]],
 ['budget',[['abg',20,60,1,47,'%'],['q',0,100,5,55,'%'],['pass',0,100,5,30,'%'],['dom',0,100,5,50,'%'],['tax',0,90,5,30,'%'],['gsave',0,100,5,70,'%'],['debt0',0,150,1,82,'%'],['def0',-3,6,.25,1.5,'%']]],
 ['div',[['gsp',0,100,5,100,'%']]],
 ['levy',[['lrate',0,60,2.5,5,'%'],['lbrake',0,100,10,50,'%'],['lexp',0,100,10,50,'%']]],
 ['limit',[['defmax',0,15,.5,1,'%'],['qmin',0,100,5,40,'%']]],
 ['pens',[['psh',5,20,.5,15,'%'],['pmin',30,100,5,65,'%']]],
 ['growth',[['trend',0,3,.25,1,'%'],['beta',0,3,.1,.5,''],['zins',0,6,.5,.5,'%']]],
 ['innov',[['ix',0,10,.5,3,'%'],['iphys',0,100,5,50,'%'],['iacc',0,50,5,10,'%'],['iexp',0,100,5,40,'%'],['ihum',0,100,5,50,'%']]],
 ['nat',[['kfall',0,50,2.5,10,'%'],['kdom',0,100,5,10,'%'],['kdomT',0,100,5,60,'%'],['khalf',1,20,1,6,'J'],['kleak',0,100,5,50,'%']]],
 ['rob',[['R0',0,50,1,5,'%'],['hr',2,25,.5,6,'H'],['Cr0',0,30,.5,2,'%'],['gr',5,100,5,30,'%'],['tr',1,15,.5,4,'J'],['eadvR',0,50,1,25,'%']]],
 ['inv',[['kc0',0,100,5,20,'%'],['kcf',0,60,5,30,'%'],['kr0',0,200,10,70,'%'],['krf',0,40,2,12,'%'],['krimp',0,100,5,70,'%']]],
 ['capx',[['ic0',0,3,.1,1,'%'],['icm',.5,10,.5,2,'%'],['ir0',0,1,.05,.05,'%'],['irm',.5,10,.5,2,'%'],['idc',0,3,.05,.15,'%']]],
 ['ppl',[['hsh',0,60,5,25,'%'],['hacc',0,100,5,20,'%'],['tauH',1,20,.5,8,'J']]],
 ['demo',[['demog',0,1.5,.1,.2,'%'],['vac',0,8,.5,3,'%']]],
 ['fund',[['fin',0,5,.25,1,'%'],['fyears',1,23,1,10,'J'],['fbase',0,8,.5,4,'%'],['fextra',0,3,.1,1,''],['fpay',0,10,.5,4,'%']]],
 ['exp',[['fspeed',30,300,5,70,'%'],['fbrake',0,100,10,0,'%'],['eadv',0,50,1,20,'%'],['elast',0,4,.25,1.5,''],['eshare',0,70,1,38,'%'],['egive',.5,10,.5,3,'%']]],
 ['xdem',[['xabs',0,150,5,100,'%']]]
];
// Capability scenarios, in slider units.
const PRESETS=[['asym',{F0:40,F1:60,Fm:80,F2:90,half:1}],['p95',{F0:40,F1:60,Fm:77.5,F2:95,half:0}],['p100',{F0:40,F1:60,Fm:80,F2:100,half:0}],['p80',{F0:40,F1:60,Fm:70,F2:80,half:0}]];
// Policy scenarios, in slider units: found by tools/optimize.js. Only levers that politics can decide are set; all starting values stay.
const POLICY=[['maxni',{law:0,hmax:37.5,hthr:2,hcomp:100,theta:10,pol:0.5,q:100,tax:90,lrate:35,lexp:0,defmax:1,qmin:40,pmin:65,kdomT:60,idc:2,fin:5,fyears:23,fpay:4,gsp:100}],
 ['minun',{law:5,hmax:32.5,hthr:2,hcomp:0,theta:6,pol:0.5,q:55,tax:90,lrate:60,lexp:0,defmax:1,qmin:40,pmin:65,kdomT:60,idc:0,fin:5,fyears:4,fpay:10,gsp:100}]];
// Mechanisms that can be switched off: group -> values the model receives while the switch is off.
const SWITCH={comp:{C0:1},newwork:{eta:0},hours:{hmax:0},cons:{mult:0,phi:0},sat:{cmax:0},wage:{prem:0},pol:{pol:0},levy:{lrate:0},limit:{defmax:1e9},pens:{pmin:1},div:{gsp:0},innov:{ix:0,iacc:0},nat:{kfall:0,khalf:1e9},rob:{Cr0:0},inv:{kc0:0,kr0:0},capx:{ivon:0},ppl:{hsh:0},demo:{demog:0,vac:0},fund:{fin:0},exp:{elast:0},xdem:{xabs:1e9}};
// Groups that belong to one way of calculating only: 0 = variant A (replacement of work), 1 = variant B (supply and demand).
const ONLY={labour:0,newwork:0,hours:0,wage:0,innov:0,prod:1};
function defaultParams(){const p={U0:.03};for(const [,items] of CTL)for(const [id,,,,def,unit] of items)p[id]=unit==='%'?def/100:def;return p;}
if(typeof module!=='undefined')module.exports={CTL,PRESETS,POLICY,SWITCH,ONLY,defaultParams};
