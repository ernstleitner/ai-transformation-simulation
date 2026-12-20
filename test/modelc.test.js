// SPDX-License-Identifier: AGPL-3.0-or-later
// Tests of variant C (closed circular flow): accounting identities, stocks and flows, the limiting cases that the model
// review found wanting in variants A and B (docs/REVIEW.md), and the direction of every mechanism.
const test = require('node:test');
const assert = require('node:assert/strict');
const { simulateC } = require('../js/modelc.js');
const { simulate } = require('../js/model.js');
const { defaultParams, SWITCH, CTL, ONLY } = require('../js/config.js');

const run = (over = {}) => simulateC({ ...defaultParams(2), ...over });
const last = (a) => a[a.length - 1];
const max = (a) => Math.max(...a);
const min = (a) => Math.min(...a);
const amax = (a) => Math.max(...a.map(Math.abs));
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} expected ${b}, got ${a}`);
const NO_AI = { F0: 0, F1: 0, Fm: 0, F2: 0, half: 0 };
const CALM = { ...NO_AI, demog: 0, fin: 0, Cr0: 0, age: 0 };
const flat = (o) => Object.entries(o).flatMap(([k, v]) => (Array.isArray(v[0]) ? v.flat() : k === 'brake' ? [] : v));
const D = run();
const N = D.t.length;

test('shape: 231 points from 2027 to 2050, every series complete and finite', () => {
  assert.equal(N, 231);
  near(D.t[0], 2027, 1e-9); near(last(D.t), 2050, 1e-9);
  for (const [k, v] of Object.entries(D)) {
    if (Array.isArray(v[0])) { assert.equal(v.length, 3, k); for (const s of v) assert.equal(s.length, N, k); } else assert.equal(v.length, N, k);
  }
  assert.ok(flat(D).every(Number.isFinite));
  assert.ok(D.brake.every((b) => ['compute', 'politics', 'demand', 'immature', 'levy', 'cost', 'sectors', 'none'].includes(b)));
});

test('shape: variant C delivers every series that variants A and B deliver', () => {
  const a = simulate(defaultParams());
  for (const k of Object.keys(a)) assert.ok(D[k] && D[k].length === a[k].length, k);
});

test('accounts: GDP is consumption plus investment plus state plus exports minus imports, in every step', () => {
  for (const o of [D, run({ defmax: 0, q: 0.8, qmin: 0.8 }), run({ eshare: 0, elast: 0 }), run(SWITCH.cons)]) {
    assert.ok(amax(o.Cq.map((c, i) => c + o.Iq[i] + o.Gq[i] + o.Xq[i] - o.Mq[i] - 1)) < 1e-12);
  }
});

test('accounts: what households, firms and the state save beyond investment equals the current account – no income vanishes', () => {
  for (const over of [{}, { defmax: 0, q: 0.8, qmin: 0.8, tax: 0, lrate: 0 }, { lrate: 0.3, tax: 0.6, pjob: 0.05, fin: 0.03, fyears: 3 }, { eshare: 0.7, fspeed: 0.5 }]) {
    assert.ok(amax(run(over).res) < 1e-10, JSON.stringify(over));
  }
});

test('stocks: net foreign assets add up the current account, debt adds up the deficits, the fund its flows', () => {
  for (let i = 0; i < N - 1; i++) {
    near(D.NFA[i + 1] * D.Y[i + 1] - D.NFA[i] * D.Y[i], D.CA[i] * D.Y[i] * 0.1, 1e-9, 'NFA');
    near(D.Dt[i + 1] * D.Y[i + 1] - D.Dt[i] * D.Y[i], (D.B[i] + D.Bn[i]) * D.Y[i] * 0.1, 1e-9, 'debt');
    near(D.Wh[i + 1] * D.Y[i + 1] - D.Wh[i] * D.Y[i], D.sv[i] * D.Y[i] * 0.1, 1e-9, 'wealth');
    near(D.S[i + 1] * D.Y[i + 1] - D.S[i] * D.Y[i], (D.Fi[i] - D.P[i] + (D.t[i] - 2027 >= 10 - 1e-9 ? 0 : 0.01)) * D.Y[i] * 0.1, 1e-9, 'fund');
  }
  near(D.Dt[0], 0.82, 1e-4); near(D.NFA[0], 0.2, 1e-3); near(D.Wh[0], 4, 0.01);
});

test('start: the accounts of 2027 are those of today', () => {
  near(D.Y[0], 1, 1e-4, 'GDP');
  near(D.A[0], 0, 1e-9, 'no additional unemployment');
  near(D.ls[0], 0.58, 1e-4, 'wage share');
  near(D.Xq[0], 0.38, 1e-4, 'exports');
  near(D.Iq[0], 0.22, 0.01, 'investment'); near(D.Gq[0], 0.2, 0.001, 'state');
  near(D.pr[0], 1, 1e-12); near(D.wc[0], 1, 1e-12); near(D.iw[0], 1, 1e-9); near(D.pov[0], 0.14, 0.005);
  near(D.qe[0], 0.55, 1e-12); near(D.pen[0], 1, 1e-12);
  assert.ok(D.Cq[0] > 0.5 && D.Cq[0] < 0.6, 'consumption follows from the incomes');
});

test('without AI the economy follows its trend: no unemployment, stable prices and shares', () => {
  const o = run(CALM);
  for (let i = 0; i < N; i++) {
    assert.ok(Math.abs(o.Y[i] / o.Yt[i] - 1) < 0.03, 'GDP within 3% of trend in ' + o.t[i]); // the rising debt of the baseline raises interest a little
    assert.ok(o.A[i] < 0.005 && Math.abs(o.pr[i] - 1) < 0.05 && Math.abs(o.ls[i] - 0.58) < 0.015);
    assert.ok(Math.abs(o.wc[i] - 1) < 0.02 && o.U[i] === 0.03 && o.h[i] < 0.01);
  }
  assert.ok(max(o.G) < 0.02 && Math.abs(last(o.B)) < 0.01);
});

test('review finding 1, closure: the gap stays bounded, also far beyond 2050, and follows the gap abroad', () => {
  assert.ok(max(D.G) < 0.2, 'default: ' + max(D.G));
  const long = run({ t1: 2090 });
  assert.equal(long.t.length, 631);
  assert.ok(flat(long).every(Number.isFinite));
  assert.ok(max(long.G) < 0.2 && max(long.A) < 0.2, 'bounded until 2090');
  // prices move until as much stays unsold at home as abroad
  const diff = long.G.map((g, i) => g - long.gw[i]).slice(130);
  assert.ok(max(diff) < 0.08 && min(diff) > -0.08, 'the gap at home stays near the gap abroad until 2090');
  // what closes the gap: demand policy for missing demand, shorter hours for saturation
  assert.ok(max(run({ t1: 2090, kpol: 0 }).G) > 0.5, 'without demand policy the world does not sell what it can make');
  assert.ok(last(run({ t1: 2090, hsat: 0 }).G) > last(long.G) + 0.02, 'without shorter hours saturation leaves a gap');
  assert.ok(max(run({ t1: 2090, ...SWITCH.sat }).G) < 0.2, 'without saturation it stays bounded as well');
  // variants A and B: the gap is 23% and 35% of GDP in 2050 and keeps growing
  assert.ok(last(simulate(defaultParams()).G) > 0.2 && last(simulate({ ...defaultParams(), vb: 1 }).G) > 0.3);
});

test('review finding 1, closure: a closed economy gains from AI instead of falling below its trend', () => {
  const o = run({ eshare: 0, elast: 0 });
  assert.ok(last(o.Y) > 1.5 * last(o.Yt), 'C: ' + last(o.Y) / last(o.Yt));
  assert.ok(last(simulate({ ...defaultParams(), eshare: 0, iexp: 0, elast: 0 }).Y) < last(o.Yt), 'A falls below trend');
  assert.ok(last(simulate({ ...defaultParams(), vb: 1, eshare: 0, iexp: 0, elast: 0 }).Y) < last(o.Yt), 'B falls below trend');
  assert.ok(last(run({ eshare: 0, elast: 0, defmax: 1e9, pjob: 0.1 }).Y) > last(o.Y), 'fiscal policy and public jobs close part of the gap');
});

test('review finding 1, closure: flexible prices bring the gap to that of the world, rigid prices leave it open', () => {
  const rigid = run({ pflex: 0 }), flex = run({ pflex: 2 }), away = (o) => Math.abs(last(o.G) - last(o.gw));
  assert.ok(last(rigid.G) > last(D.G) + 0.05);
  const far = (o) => max(o.G.map((g, i) => Math.abs(g - o.gw[i])));
  assert.ok(far(flex) < far(D) && far(D) < far(rigid) && away(D) < away(rigid), 'the more flexible prices are, the closer the gap at home is to the gap abroad');
  assert.ok(last(flex.Y) > last(rigid.Y) && last(D.Y) > last(rigid.Y));
  assert.ok(max(rigid.A) > max(D.A) && last(rigid.A) > last(D.A) + 0.03);
});

test('demand switch: without it everything that can be made is sold', () => {
  const o = run(SWITCH.cons);
  assert.ok(max(o.G) < 0.03 && last(o.Y) > last(D.Y));
  for (let i = 0; i < N; i++) assert.ok(o.sold[i] > 0.97);
});

test('review finding 2, external side: a lower price sells more abroad, and wages or a slump no longer cost exports', () => {
  assert.ok(min(D.pr) < 0.95 && last(D.Xq) > D.Xq[0], 'slack lowers the price and raises exports');
  const ahead = run({ fspeed: 3 }), noAdv = run({ fspeed: 3, eadv: 0, eadvR: 0 });
  assert.ok(noAdv.pr[80] > ahead.pr[80] + 0.01, 'a country that changes over before the others sells cheaper');
  const stiff = run({ wfl: 1 }), soft = run({ wfl: 0.5, wu: 2 });
  assert.ok(min(soft.pr) <= min(stiff.pr) + 0.01, 'lower wages do not raise our price');
  const off = run(SWITCH.exp);
  assert.ok(off.pr.every((v) => v === 1), 'switch off: trade does not react to prices');
});

test('review finding 2, external side: exports are pulled by growth abroad, imports follow domestic spending', () => {
  const slow = run({ fspeed: 3 }), fast = run({ fspeed: 0.5 });
  const i35 = 80;
  assert.ok(fast.yw[i35] > D.yw[i35] && D.yw[i35] > slow.yw[i35], 'the world grows with its own changeover');
  assert.ok(last(run({ xabs: 0 }).yw) === 1 && last(run({ xabs: 0 }).Y) < last(D.Y), 'no demand abroad, fewer exports');
  assert.ok(last(run(SWITCH.xdem).yw) > last(D.yw), 'switch off: other countries buy all they could make');
  assert.ok(D.Mq[0] > 0.3 && last(D.Mq) > 0.3, 'imports are a third of GDP, not zero');
  assert.ok(Math.abs(last(run({ fspeed: 1 }).Y) / last(D.Y) - 1) < 0.1, 'abroad as fast as we are: about the same, not a collapse');
});

test('review finding 2, external side: ownership, profit shifting and the price of AI decide what stays in the country', () => {
  const o = run({ tax: 0.9 });
  assert.ok(last(o.NI) < 0.95 * last(D.NI), 'a 90% profit tax drives profits abroad');
  assert.ok(last(run({ tax: 0.9, ...SWITCH.ext }).NI) > last(o.NI));
  assert.ok(last(run({ fown: 0.8 }).NFA) < last(D.NFA), 'foreign owners take profits out');
  assert.ok(last(D.NI) < last(D.Y) * 1.02 && last(D.Po) > 0, 'AI services are imported');
  assert.ok(max(run({ kdomT: 1, idc: 0.03 }).Ks) > max(D.Ks), 'domestic data centres keep the money at home');
  assert.ok(last(run({ kleak: 1 }).fo) === 1);
  assert.ok(last(run(SWITCH.nat).Ks) <= 0.1001, 'switch off: the domestic share stays');
  assert.ok(D.cc[0] === 0.2 && last(D.cc) === 0.01 && last(D.cr) === 0.1, 'prices fall to their floors');
  assert.ok(run({ kfall: 0.5 }).cc[30] < D.cc[30], 'a shrinking provider margin lowers the price');
});

test('review finding 3, labour: one equation – jobs need both a wage that pays and sales', () => {
  // where machines replace people well, a wage that cannot give way costs jobs in that kind of work ...
  const dear = run({ sigi: 1, xmob: 0, wfl: 1 }), soft = run({ sigi: 1, xmob: 0, wfl: 0.85 });
  assert.ok(max(dear.uc) > max(soft.uc) + 0.01 && min(soft.wc) < 0.87, 'wages that cannot give way cost jobs');
  // ... but lower wages are also lower demand: overall unemployment hardly falls
  assert.ok(Math.abs(max(dear.A) - max(soft.A)) < 0.02, 'wage cuts do not cure missing demand');
  assert.ok(max(run({ pflex: 0 }).A) > max(D.A), 'missing sales cost jobs');
  assert.ok(max(run({ mob: 1 }).A) < max(D.A) + 0.01, 'faster hiring does not raise unemployment');
  assert.ok(max(run({ law: 5 }).A) !== max(D.A), 'notice periods matter');
  assert.ok(max(D.wc) > 1.5 && max(D.wh) > 1.5, 'wages share in productivity');
  assert.ok(min(run({ wfl: 0.95 }).wc) >= 0.95 - 1e-9 && min(D.wc) >= 0.85 - 1e-9, 'agreed wages never fall below the floor');
  assert.ok(last(D.ls) < 0.5 && last(D.ls) > 0.2, 'the wage share falls, but wages do not collapse');
});

test('review finding 3, labour: retraining takes time, not everybody can move, and the labour force reacts', () => {
  assert.ok(max(D.rt) > 0.005, 'people are in retraining');
  const inst = run(SWITCH.lab);
  assert.ok(max(inst.rt) === 0 && last(inst.Y) > last(D.Y), 'switch off: instant and free moves give more output');
  const stuck = run({ immob: 1 });
  assert.ok(max(stuck.rt) === 0 && last(stuck.wh) > last(D.wh), 'nobody can move: work with people stays scarce');
  assert.ok(max(run({ xmob: 0 }).rt) === 0);
  assert.ok(last(run({ retr: 5 }).Y) < last(run({ retr: 0.5 }).Y), 'longer retraining costs output');
  assert.ok(last(run({ mprod: 0.5 }).Y) < last(run({ mprod: 1 }).Y));
  assert.ok(last(run({ early: 0.2 }).part) < last(run({ early: 0 }).part), 'early retirement shrinks the labour force');
  assert.ok(last(run({ mig: 0.01 }).part) > last(run({ mig: 0 }).part), 'immigration enlarges it');
  assert.ok(last(run({ demog: 0.01 }).part) < last(D.part));
});

test('review finding 4, hours: they follow income, stay bounded and are reported as missing full-time jobs', () => {
  assert.ok(last(D.lz) > 0.05 && max(D.lz) <= 0.85, 'voluntary shorter hours');
  assert.ok(max(run({ hinc: 1, hsat: 0, t1: 2080 }).lz) <= 0.5 + 1e-9, 'for income never more than half');
  assert.ok(max(run({ hinc: 1, hsat: 1, t1: 2080 }).lz) <= 0.85 + 1e-9 && max(run({ hsat: 1, t1: 2090 }).hz) <= 0.7 + 1e-9, 'bounded with saturation too');
  // saturation: what nobody wants to buy, nobody needs to make – hours fall instead of jobs
  const noH = run({ hsat: 0 });
  assert.ok(max(noH.hz) === 0 && last(D.hz) > 0.1 && last(noH.A) > last(D.A) + 0.02, 'saturation becomes free time instead of unemployment');
  assert.ok(max(run(SWITCH.sat).hz) === 0, 'no saturation, no such free time');
  const none = run({ hinc: 0, hsat: 0 });
  assert.ok(max(none.lz) === 0 && last(none.Yp) > last(D.Yp), 'shorter hours cost possible output');
  assert.ok(max(D.fte) > max(D.A), 'missing full-time jobs exceed unemployment: hours hide part of it');
  const law = run({ hthr: 0.02, hmax: 0.3 }), off = run(SWITCH.hours);
  assert.ok(max(law.Hj) > max(D.Hj) && max(off.Hj) === 0);
  assert.ok(last(run({ hthr: 0.02, hmax: 0.3, heff: 1 }).Yp) < last(run({ hthr: 0.02, hmax: 0.3, heff: 0 }).Yp), 'statutory cuts are not free');
  assert.ok(run({ hthr: 0.02, hmax: 0.3, hcomp: 1 }).U[100] >= run({ hthr: 0.02, hmax: 0.3, hcomp: 0 }).U[100], 'wage compensation makes machines pay sooner');
});

test('statutory hours are taken back when unemployment falls', () => {
  // a slump without AI: unemployment rises, prices give way, unemployment falls again
  const o = run({ ...CALM, gx: -0.06, gxt: 3, hthr: 0.012, hmax: 0.1, t1: 2065 });
  const peak = max(o.Hj), i = o.Hj.indexOf(peak);
  assert.ok(peak > 0.01 && peak < 0.1);
  assert.ok(min(o.Hj.slice(i)) < peak - 0.005, 'hours rise again');
});

test('review finding 4, saturation: it shifts demand to work with people and turns unspent income into wealth', () => {
  const sat = run({ cmax: 1.5 }), off = run(SWITCH.sat);
  assert.ok(last(sat.cg) < last(off.cg) && last(sat.cg) <= 1 + 0.5 * 1.3, 'goods stay below the ceiling');
  assert.ok(last(sat.un) > 0 && max(off.un) === 0);
  assert.ok(last(sat.wh) > last(run({ cmax: 1.5, sppl: 0.2 }).wh), 'services by people are in demand: their wage rises');
  assert.ok(last(sat.NFA) + last(sat.Wh) > 0, 'what is saved remains as wealth');
  assert.ok(last(run({ cmax: 1.5, sppl: 0 }).Y) < last(sat.Y) * 0.9, 'without the shift to services by people the demand is missing, at home and abroad');
  assert.ok(last(sat.Y) < last(off.Y));
});

test('wealth: unspent income accumulates and is spent later; fear for the job raises saving', () => {
  assert.ok(run({ omega: 0.1 }).Cq[80] > run({ omega: 0 }).Cq[80]);
  assert.ok(max(run({ prec: 3 }).G) > max(run({ prec: 0 }).G));
  assert.ok(last(run({ pay: 1 }).io) >= last(run({ pay: 0 }).io));
  const off = run(SWITCH.wealth);
  assert.ok(last(off.Y) !== last(D.Y));
  assert.ok(run({ sav: 8 }).Cq[40] !== D.Cq[40], 'drawing on savings delays the fall of consumption');
  const cons = (o) => o.Cq[150] * o.Y[150];
  assert.ok(cons(run({ resp: 1, cprof: 1 })) > cons(run({ resp: 0.5, cprof: 0.2 })));
});

test('review finding 5, state: spending follows the economy, ageing costs money and interest reacts to debt', () => {
  assert.ok(last(run({ gy: 1 }).Gq) > last(run({ gy: 0 }).Gq), 'purchases follow GDP');
  assert.ok(last(run({ ...NO_AI, age: 0.005 }).Dt) > last(run({ ...NO_AI, age: 0 }).Dt) + 0.1, 'ageing raises the debt');
  const hi = run({ ...NO_AI, def0: 0.05, rprem: 0.01, defmax: 1e9 }), lo = run({ ...NO_AI, def0: 0.05, rprem: 0, defmax: 1e9 });
  assert.ok(last(hi.rr) > last(lo.rr) + 0.01 && last(hi.Dt) > last(lo.Dt), 'the premium raises interest and debt');
  assert.ok(last(run({ zins: 0.04 }).Z) > last(D.Z));
  assert.ok(last(run({ tc: 0.3 }).R) > last(run({ tc: 0.1 }).R) - 0.05);
  assert.ok(max(run({ trend: 0.02 }).Yt) > max(D.Yt));
  assert.ok(D.rr.every((r) => r >= -0.02));
});

test('review finding 5, state: tax and levy never take more than the profit, and the levy is deducted first', () => {
  const o = run({ tax: 0.9, lrate: 0.6, ...SWITCH.ext });
  for (let i = 0; i < N; i++) assert.ok(o.Pd[i] >= -1e-12, 'owners keep a non-negative remainder');
  assert.ok(last(o.Lv) > 0.05);
  assert.ok(last(run({ lrate: 0.3 }).Lv) > 0 && max(run(SWITCH.levy).Lv) === 0);
  assert.ok(last(run({ lrate: 0.3, lbrake: 1 }).U) <= last(run({ lrate: 0.3, lbrake: 0 }).U), 'the levy slows the changeover');
  assert.ok(last(run({ lrate: 0.3, lexp: 1 }).pr) >= last(run({ lrate: 0.3, lexp: 0 }).pr) - 0.02);
  assert.ok(last(run({ abg: 0.3 }).R) < last(D.R));
});

test('review finding 5, state: the deficit limit works through a package that grows step by step', () => {
  const T0 = { defmax: 0, tax: 0, lrate: 0, fin: 0, gsp: 0 };
  const cut = run({ ...T0, ctax: 0, q: 0.8, qmin: 0.4 }), taxed = run({ ...T0, ctax: 1, q: 0.8, qmin: 0.4 }), free = run({ ...T0, q: 0.8, qmin: 0.4, ...SWITCH.limit });
  assert.ok(min(cut.qe) < 0.8 - 1e-6 && min(cut.qe) >= 0.4 - 1e-9, 'wage replacement is cut first, down to its floor');
  assert.ok(max(cut.ts) === 0 && max(taxed.ts) > 0.003 && min(taxed.qe) > 0.8 - 1e-9 && min(taxed.pen) === 1, 'or taxes carry the package');
  assert.ok(min(free.qe) > 0.8 - 1e-9 && min(free.pen) === 1 && max(free.E) === 0, 'switch off: no package');
  assert.ok(last(free.Dt) > last(cut.Dt), 'without a limit the debt is higher');
  const H = { ...T0, ctax: 0, q: 0.8, qmin: 0.8, age: 0.005 }, hard = run({ ...H, pmin: 0.5 }), harder = run({ ...H, pmin: 0.9 });
  assert.ok(min(hard.pen) < 1 - 1e-6 && min(hard.pen) >= 0.5 - 1e-9 && max(hard.E) < max(harder.E), 'then pensions, down to their floor');
  assert.ok(Math.abs(min(harder.pen) - 0.9) < 1e-9 && max(harder.E) > 0 && max(harder.E) < 0.03, 'then other spending, by a tenth at most');
  assert.ok(max(harder.B) > 0.005, 'what is still missing remains as a deficit');
  assert.ok(max(hard.pov) > max(run({ ...H, pmin: 0.5, ...SWITCH.limit }).pov) + 0.02, 'cuts raise the risk of poverty');
  const pk = run({ ...T0, ctax: 0, q: 0.8, qmin: 0.8, ...SWITCH.pens });
  assert.ok(min(pk.pen) === 1, 'pensions switch off: they are not cut');
  assert.ok(cut.B[5] > 0 && cut.qe[1] > 0.79, 'the package needs time');
});

test('review finding 5, state: surpluses are used, public jobs and short-time work are instruments', () => {
  assert.ok(max(D.Div) > 0, 'the default ends in surplus and uses it');
  const keep = run(SWITCH.div);
  assert.ok(max(keep.Div) === 0 && last(keep.Dt) < last(D.Dt), 'switch off: the surplus pays down debt');
  assert.ok(last(run({ gpub: 1 }).Gq) > last(run({ gpub: 0 }).Gq), 'more public services');
  const pj = run({ pjob: 0.1 });
  assert.ok(max(pj.NJ) > 0.01 && max(pj.NJ) <= 0.1 + 1e-9 && max(pj.A) < max(D.A), 'public jobs lower unemployment');
  assert.ok(max(run({ pjob: 0.1, hsh: 0 }).NJ) > 0, 'without work with people they are created in cognitive work');
  const slump = { ...CALM, gx: -0.02, gxt: 3 }, k1 = run({ ...slump, kua: 1 }), k0 = run({ ...slump, kua: 0 });
  assert.ok(max(k1.A) < max(k0.A) - 1e-3 && k1.h.some((v, i) => v > k0.h[i] + 1e-3), 'short-time work replaces dismissals in a slump');
  assert.ok(last(run({ attr: 0.01 }).Us[2]) < last(run({ attr: 0.2 }).Us[2]), 'the public sector only sheds posts as people leave');
  assert.ok(last(D.Gs) > 0);
  const off = run(SWITCH.gov);
  assert.ok(flat(off).every(Number.isFinite) && last(off.Y) !== last(D.Y));
});

test('review finding 5, state: incomes of the groups and the poverty risk are results', () => {
  assert.ok(last(D.iw) > 1.5 && last(D.ip) > 1, 'people in work and pensioners gain');
  assert.ok(D.id[0] > 0.5 && D.id[0] < 0.6, 'without work: 55% of the net wage');
  assert.ok(max(run({ q: 0.2, qmin: 0.2, gsp: 0 }).pov) > max(run({ q: 0.9, qmin: 0.9, gsp: 0 }).pov), 'low wage replacement means more poverty');
  assert.ok(D.pov.every((v) => v >= 0.13 && v < 0.6));
  assert.ok(last(D.io) > 1, 'owners gain most');
  assert.ok(last(run({ psh: 0.2 }).Dt) > last(run({ psh: 0.1 }).Dt));
});

test('fund: contributions for the chosen years, then payouts; it counts under the deficit limit', () => {
  assert.ok(D.S[50] > 0.03 && D.P[50] === 0 && last(D.P) > 0);
  const off = run(SWITCH.fund);
  assert.ok(max(off.S) === 0 && max(off.P) === 0);
  assert.ok(last(run({ fpay: 0.1 }).S) < last(run({ fpay: 0.02 }).S));
  assert.ok(max(run({ fextra: 3 }).ret) > max(run({ fextra: 0 }).ret) && run({ fbase: 0.08 }).ret[0] === 0.08);
  assert.ok(run({ fin: 0.05, fyears: 20 }).B[10] > D.B[10], 'contributions are part of the gap that the limit sees');
});

test('review finding 6, technology: ceilings, imitation, start-up cost, tools and new tasks', () => {
  assert.ok(last(D.U) < 0.9 * last(D.F) && last(D.Us[2]) <= last(D.F) * 0.8 + 1e-9, 'a share of the tasks stays with people');
  const free = run({ over: 0 });
  assert.ok(last(free.U) > last(D.U) && last(run({ over: 0.3 }).U) < last(D.U));
  assert.ok(run({ imi: 1 }).U[20] < run({ imi: 0 }).U[20], 'imitation: slow at the start');
  const j = run({ conv: 2 }), nj = run({ conv: 0 });
  assert.ok(j.Iq[30] > nj.Iq[30], 'the changeover costs investment first');
  assert.ok(last(run({ aug: 1 }).Yp) > last(run({ aug: 0 }).Yp), 'tools make people more productive');
  assert.ok(last(run({ newt: 1 }).IJ) > last(D.IJ) && max(run({ newt: 0 }).Nx) === 0, 'new tasks for people');
  // second evaluation, point 7: new tasks are additional demand for labour – wages, output and the goods people want all rise
  const nt1 = run({ newt: 1 }), nt0 = run({ newt: 0 });
  assert.ok(last(nt1.wc) > last(nt0.wc) * 1.05 && last(nt1.wh) > last(nt0.wh) && last(nt1.Y) > last(nt0.Y) * 1.03, 'new tasks raise wages and GDP');
  assert.ok(last(nt1.cg) > last(nt0.cg) && Math.abs(last(nt1.U) - last(nt0.U)) < 0.02, 'they raise what people want to buy and do not undo automation');
  const off = run(SWITCH.tec);
  assert.ok(last(off.U) > last(D.U) && last(off.cc) < 0.001, 'switch off: no ceiling, no floor');
  assert.ok(last(run({ sigi: 1 }).Y) > last(D.Y) && last(run({ sigi: 0.1 }).Y) < last(D.Y), 'the tasks that stay with people are the bottleneck');
  assert.ok(last(run({ sig: 1 }).Y) > 0 && last(run({ sig: 1.5 }).Y) > last(run({ sig: 0.2 }).Y));
});

test('review finding 6, technology: the demand effect on replacement can have either sign, and politics sees the kind of work', () => {
  const slow = run({ phic: 5, pflex: 0 }), quick = run({ phic: -2, pflex: 0 }), none = run({ pflex: 0 });
  assert.ok(slow.U[100] < none.U[100] && quick.U[100] > none.U[100]);
  assert.ok(slow.brake.includes('demand'));
  const pol = run({ pol: 3, theta: 0.03 }), off = run(SWITCH.pol);
  assert.ok(pol.U[120] < off.U[120] && pol.brake.includes('politics'));
  assert.ok(run({ sigma: 1, C0: 1 }).U[30] < run({ sigma: 0, C0: 1 }).U[30] && run({ sigma: 1 }).brake.includes('immature'));
  assert.ok(run({ tauP: 10, tauR: 15, tauO: 20 }).U[60] < D.U[60]);
  assert.ok(D.brake.includes('sectors') && run({ lrate: 0.6, lbrake: 1 }).brake.includes('levy') && run({ kc0: 1, kcf: 0 }).brake.includes('cost'));
  assert.ok(run({ F0: 0.2, F1: 0.2, Fm: 0.2, F2: 0.2, half: 0, tauP: 1, tauR: 2, tauO: 3, attr: 0.2, law: 0 }).brake.includes('none'));
});

test('review finding 6, technology: thinking power must be paid for, and the cost floor bounds it', () => {
  assert.ok(max(D.M) <= 100 + 1e-9 && max(D.M) > 50, 'at most 1/floor times the research of people');
  assert.ok(max(run({ cfl: 0.05 }).M) <= 20 + 1e-9);
  assert.ok(max(run({ kc0: 0, kr0: 0 }).M) > 100, 'free machines: only the capacity of the world limits it');
  assert.ok(last(D.In) > 0.05 && last(D.In) < 0.3);
  const off = run(SWITCH.innov);
  assert.ok(max(off.In) < 1e-9 && last(off.Y) < last(D.Y));
  assert.ok(last(run({ iabs: 1 }).In) >= last(run({ iabs: 0 }).In) - 1e-9);
  assert.ok(last(run({ iphys: 1 }).In) < last(run({ iphys: 0 }).In));
  assert.ok(run({ iacc: 0.5 }).U[80] > run({ iacc: 0 }).U[80]);
  const slowC = run({ C0: 0.01, g: 0.1 });
  assert.ok(slowC.brake.includes('compute') && last(slowC.U) < last(D.U), 'the capacity of the world can limit the changeover');
  assert.ok(last(run(SWITCH.comp).C) === 1);
});

test('robots, work with people and capacity: switches and directions', () => {
  const noRob = run(SWITCH.rob);
  assert.ok(max(noRob.Ur) === 0 && max(noRob.Fr) === 0 && max(noRob.Ir) === 0 && last(noRob.Y) < last(D.Y), 'review finding 7: the robot switch really switches robots off');
  // second evaluation, point 5: no fixed ceiling on robot investment – it follows from what pays and what the world can deliver
  assert.ok(last(D.Ur) > 0.5 && max(D.Ir) > 0.03 && max(D.Ir) < 0.1, 'robot investment ' + max(D.Ir));
  assert.deepEqual(run({ irm: 0.005 }).Ir, D.Ir, 'the ceiling of variants A and B has no effect');
  const few = run({ gr: 0.1 });
  assert.ok(last(few.Ur) < last(D.Ur) / 2 && max(few.Ir) < max(D.Ir) / 2, 'what the world can deliver limits robots');
  assert.ok(D.Ir.every((v, i) => i === 0 || v < 0.002 || v / D.Ir[i - 1] < 1.2), 'investment cannot jump');
  const fixed = run(SWITCH.capx);
  assert.ok(max(fixed.Ir) === 0 && max(fixed.Ic) === 0 && last(fixed.Ur) > 0.3, 'capacity at fixed rates');
  assert.ok(last(run({ ...SWITCH.capx, gr: 0.05 }).Ur) < last(fixed.Ur));
  assert.ok(max(run(SWITCH.inv).cc) === 0 && last(run(SWITCH.inv).Y) > last(D.Y), 'free machines');
  const noPpl = run(SWITCH.ppl);
  assert.ok(noPpl.wh.every((v) => v === 1) && max(noPpl.uh) === 0);
  assert.ok(last(run({ hacc: 1 }).Uh) > last(D.Uh) && last(run({ hpr: 2 }).Uh) >= last(run({ hpr: 0 }).Uh));
  assert.ok(last(run({ tauH: 20 }).Uh) < last(D.Uh));
  assert.ok(last(run({ R0: 0.3 }).Ur) > last(run({ R0: 0.01, hr: 25 }).Ur) && last(run({ tr: 15 }).Ur) < last(D.Ur));
  assert.ok(last(run({ krimp: 1 }).Mi) > last(run({ krimp: 0 }).Mi), 'imported robots');
  assert.ok(last(run({ kr0: 2, krf: 0 }).Ur) < last(D.Ur), 'dear robots are not bought');
  assert.ok(last(run({ rfl: 0.5 }).cr) === 0.5);
});

test('abroad: the world is calculated with the same values, and it shares one computing capacity', () => {
  const o = run({ pol: 3, theta: 0.03 }), p = run({ pol: 0 });
  assert.ok(o.Uf[120] < p.Uf[120], 'a political brake applies abroad as well');
  assert.deepEqual(run({ fbrake: 1 }).Y, D.Y, 'the separate brake of variants A and B has no effect');
  assert.ok(last(run({ C0: 0.01, g: 0.1 }).Uf) < last(D.Uf));
  assert.ok(last(run({ ...SWITCH.capx, Cr0: 0.01, gr: 0.05 }).Ur) < 0.1);
});

test('numerics: half the time step changes the result by little', () => {
  const h = run({ dt: 0.05 });
  assert.equal(h.t.length, 461);
  assert.ok(Math.abs(last(h.Y) / last(D.Y) - 1) < 0.02 && Math.abs(max(h.A) - max(D.A)) < 0.01 && Math.abs(last(h.Dt) - last(D.Dt)) < 0.02);
});

test('robustness: every switch alone, all switches together and the corners of every control give finite results', () => {
  const ok = (o, msg) => assert.ok(flat(o).every(Number.isFinite) && min(o.Y) > 0 && max(o.A) <= 1 && min(o.A) >= 0, msg);
  for (const [k, v] of Object.entries(SWITCH)) ok(run(v), 'switch ' + k);
  ok(run(Object.assign({}, ...Object.values(SWITCH))), 'all switches off');
  for (const [g, items] of CTL) {
    if (ONLY[g] && !ONLY[g].includes(2)) continue;
    for (const [id, lo, hi, , , unit] of items) for (const v of [lo, hi]) ok(run({ [id]: unit === '%' ? v / 100 : v }), id + '=' + v);
  }
  ok(run({ F2: 1, half: 0, over: 0, kc0: 0, kr0: 0, hacc: 1 }), 'everything can be automated, for free');
  ok(run({ q: 0, qmin: 0, defmax: 0, tax: 0 }), 'no wage replacement');
});

// ---- Second evaluation of the mechanisms (docs/REVIEW.md): the four corrections
test('second evaluation, prices: they react to the gap at home against the gap abroad', () => {
  assert.ok(amax(run(CALM).gw) < 0.01, 'without AI abroad hardly anything stays unsold there');
  assert.ok(max(D.gw) > 0.05 && max(D.gw) < 0.2, 'the world has a gap of its own during the changeover');
  // if other countries buy all they could make, our prices fall against theirs and close the gap at home
  const full = run(SWITCH.xdem);
  assert.ok(max(full.gw) < max(D.gw) / 2 && last(full.pr) < last(D.pr) - 0.05 && last(full.G) < last(D.G) / 2);
  // if the gap abroad is larger than at home, our prices rise instead of falling
  const fast = run({ fspeed: 0.5 }), k = fast.t.findIndex((t, n) => n > 60 && fast.gw[n] > fast.G[n] + 0.01);
  assert.ok(k > 0 && fast.pr[k + 5] > fast.pr[k], 'no devaluation against a world with more slack');
});

// ---- The position against the rest of the world
test('world: it is calculated with the same model, and a country like the world keeps its price and its current account', () => {
  const like = run({ fspeed: 1, kleak: 0, fown: 0, krimp: 0, pshift: 0, demog: 0, age: 0 });
  assert.ok(min(like.pr) > 0.85 && max(like.pr) < 1.02, 'price ' + min(like.pr) + ' to ' + max(like.pr));
  assert.ok(like.CA.every((v) => Math.abs(v - like.CA[0]) < 0.025), 'no surplus builds up');
  near(last(like.Y) / last(like.Yt) / last(like.yw), 1, 0.03, 'it grows like the world');
  assert.ok(max(like.G.map((g, i) => Math.abs(g - like.gw[i]))) < 0.03, 'and has the gap of the world');
});

test('world: the pace abroad decides price, exports and the current account', () => {
  const fast = run({ fspeed: 0.5 }), same = run({ fspeed: 1 }), slow = run({ fspeed: 2 });
  assert.ok(last(fast.pr) > last(same.pr) && last(same.pr) > last(slow.pr), 'a slower world leaves us the cost advantage');
  assert.ok(last(fast.yw) > last(same.yw) && last(same.yw) > last(slow.yw), 'a faster world is a larger market');
  assert.ok(last(slow.X) < last(same.X) && last(same.X) < last(fast.X), 'a lead gains exports, a lag loses market share');
  assert.ok(last(slow.CA) > last(fast.CA) + 0.02 && last(fast.CA) < 0, 'and the current account follows');
  // exports grow with the world economy, not far beyond it
  const ex = 1 - last(D.X);
  assert.ok(ex > 0.8 * last(D.yw) && ex < 1.3 * last(D.yw), 'exports ' + ex + ' against the world ' + last(D.yw));
  assert.ok(Math.abs(last(D.CA)) < 0.05, 'current account ' + last(D.CA));
  assert.ok(last(run({ xabs: 0 }).yw) === 1 && last(run({ xabs: 0.5 }).yw) < last(D.yw));
});

test('world: demand policy is common and follows the gap of the world', () => {
  assert.ok(max(D.st) > 0.2 && D.st.every((v) => v >= -0.3 && v <= 1.5));
  assert.ok(amax(run({ kpol: 0 }).st) === 0 && max(run({ kpol: 0 }).A) > max(D.A) + 0.1, 'without it demand stays missing');
  assert.ok(max(run({ kpol: 1 }).G) < max(D.G), 'a faster policy keeps the gap smaller');
  // a slump at home alone does not move the common policy
  const calm = run(CALM), slump = run({ ...CALM, gx: -0.04, gxt: 3 });
  assert.deepEqual(slump.st, calm.st);
});

test('second evaluation, interest: it follows the return on capital, and the changeover does not start with a recession', () => {
  const calm = run(CALM);
  near(calm.rr[0], defaultParams(2).zins, 1e-9, 'start');
  assert.ok(Math.abs(calm.rr[60] - calm.rr[0]) < 0.003, 'without AI interest hardly moves');
  assert.ok(last(D.rr) > D.rr[0] + 0.005 && last(D.Dt) < D.Dt[0], 'in the boom interest rises although the debt ratio falls');
  assert.ok(min(D.Y.slice(0, 60).map((y, i) => y / D.Yt[i])) > 0.995, 'no recession at the start');
  const slump = run({ ...CALM, gx: -0.04, gxt: 3 });
  assert.ok(slump.rr[50] < calm.rr[50], 'interest falls in a slump');
});

test('end state: after the changeover growth settles at the trend plus the permanent progress through AI', () => {
  const rate = (o, a, b) => { const i = o.t.findIndex((t) => t >= a - 1e-9), j = o.t.findIndex((t) => t >= b - 1e-9); return Math.pow(o.Y[j] / o.Y[i], 1 / (b - a)) - 1; };
  const E = run({ t1: 2120 }), from = E.t.findIndex((t) => t >= 2070 - 1e-9);
  assert.equal(E.t.length, 931);
  assert.ok(flat(E).every(Number.isFinite), 'finite until 2120');
  // default: trend 1% + 1% through AI, less 0.2% for the shrinking labour force
  near(rate(E, 2100, 2120), 0.02, 0.004, 'growth 2100 to 2120');
  assert.ok(rate(E, 2040, 2050) > rate(E, 2060, 2080) && rate(E, 2060, 2080) > rate(E, 2100, 2120), 'the push of the changeover fades');
  near(rate(run({ t1: 2120, demog: 0 }), 2100, 2120), 0.021, 0.003, 'with a constant labour force');
  // the control decides the long-run rate; without it growth returns to the trend
  near(rate(run({ t1: 2120, gai: 0 }), 2100, 2120), 0.011, 0.004, 'without permanent progress');
  near(rate(run({ t1: 2120, gai: 0.02 }), 2100, 2120), 0.029, 0.004, 'with 2% permanent progress');
  near(rate(run({ t1: 2120, trend: 0.02 }), 2100, 2120), 0.03, 0.004, 'with a trend of 2%');
  assert.ok(last(run({ t1: 2120, gai: 0 }).Qg) === 1 && last(E.Qg) > 1.7 && last(E.Qg) < 2.2, 'level from permanent progress: ' + last(E.Qg));
  // while the push from research is stronger than the permanent progress, the latter adds nothing: 2050 is hardly changed
  assert.ok(D.Qg[100] < 1.02 && Math.abs(last(D.Y) / last(run({ gai: 0 }).Y) - 1) < 0.03, 'little effect until 2050');
  // nothing drifts away: debt, claims on other countries, the gap, unemployment, the wage share, spending on AI, hours
  const tail = (k) => E[k].slice(from);
  assert.ok(max(E.Dt) < 1 && min(E.NFA) > -1.2, 'debt ' + max(E.Dt) + ', claims ' + min(E.NFA));
  assert.ok(max(tail('G')) < 0.05 && max(tail('A')) < 0.06, 'gap and unemployment stay small');
  assert.ok(max(tail('ls')) < 0.6 && min(tail('ls')) > 0.45 && max(E.Mc) < 0.1, 'wage share and spending on machines stay in proportion');
  assert.ok(Math.abs(last(E.h) - E.h[from + 100]) < 0.03 && max(E.CA.slice(from).map(Math.abs)) < 0.05, 'hours and current account settle');
  // people keep a share of the work with people as well (supervision), however used customers get to machines
  assert.ok(max(E.Uh) <= 1 - 0.1 + 1e-9 && max(run({ t1: 2120, over: 0.2 }).Uh) <= 0.8 + 1e-9, 'machines in work with people: ' + max(E.Uh));
  assert.ok(max(E.Fh) <= 0.9 + 1e-9);
});

test('public sector: with the starting values it changes over about as fast as the regulated industries; its pay does not follow the market down', () => {
  for (const i of [30, 80, 130, 230]) near(D.Us[2][i], D.Us[1][i], 0.03, 'public against regulated at step ' + i);
  assert.ok(last(run({ attr: 0.035, tauO: 9 }).Us[2]) < last(D.Us[2]) - 0.2, 'slow attrition and long delays hold it back');
  // with wages below the agreed level in the market, the saving of the state from AI is still counted at full pay
  const low = run({ wsp: 0.05, wu: 2 }), k = low.wc.findIndex((v) => v < 0.99);
  assert.ok(k > 0 && low.Gs[k] > 0, 'saving while market wages are lower');
});

test('thinking power of research never falls: research keeps the capacity it has', () => {
  for (const o of [D, run({ fspeed: 2 }), run({ g: 0.1 }), run({ t1: 2090 })]) assert.ok(o.M.every((v, i) => i === 0 || v >= o.M[i - 1] - 1e-12));
  assert.ok(D.M[30] > D.M[0] && last(D.M) > 50);
});

test('regression: key figures of the default scenario', () => {
  const snap = { Y: last(D.Y), NI: last(D.NI), A: max(D.A), G: max(D.G), Dt: last(D.Dt), U: last(D.U), Ur: last(D.Ur), ls: last(D.ls), wc: last(D.wc), pr: last(D.pr), CA: last(D.CA), fte: max(D.fte) };
  const want = { Y: 3.5278, NI: 3.3774, A: 0.1529, G: 0.1667, Dt: 0.2021, U: 0.8386, Ur: 0.7148, ls: 0.3659, wc: 3.3183, pr: 0.9553, CA: -0.0354, fte: 0.4985 };
  for (const k of Object.keys(want)) near(snap[k], want[k], 5e-4, k);
});

// ---- Calibration (docs/CALIBRATION.md): the model reproduces published figures when it is given the same situation.
test('calibration: public purchases have a multiplier as estimated for Austria', () => {
  // Fiskalrat working paper 2019: peak 0.85, present value 0.68 (median 0.60)
  const b = run(CALM), g = run({ ...CALM, gx: 0.01, gxt: 3 });
  const d = g.Y.map((y, i) => (y - b.Y[i]) / b.Yt[i] / 0.01);
  const peak = max(d), avg = d.slice(30, 80).reduce((a, v) => a + v, 0) / 50;
  assert.ok(peak > 0.7 && peak < 1.0, 'peak ' + peak);
  assert.ok(avg > 0.4 && avg < 0.8, 'average over five years ' + avg);
  assert.ok(d[29] === 0 && last(d) < 0.3, 'nothing before the purchase; in the long run debt, interest and the deficit limit take the gain back');
});

test('calibration: a price deviation against the world is halved in three to five years', () => {
  const b = run(CALM), z = run({ ...CALM, zp0: 1.1 });
  const half = z.pr.findIndex((v, i) => v - b.pr[i] < 0.05) / 10;
  assert.ok(z.pr[0] > 1.09 && half >= 3 && half <= 5, 'half-life ' + half);
  assert.ok(last(z.Xq) > 0 && z.Xq[10] < b.Xq[10], 'dear goods sell less abroad');
});

test('calibration: a slump costs jobs and wages in the measured order of magnitude', () => {
  // firms keep their people through a small dip (about 2% of sales); the ratio is measured in a slump beyond that
  const b = run(CALM), g = run({ ...CALM, gx: -0.04, gxt: 3 }), small = run({ ...CALM, gx: -0.01, gxt: 3 });
  assert.ok(max(small.A) < 0.002, 'a small dip costs hardly any jobs');
  const i = 60, dy = (g.Y[i] - b.Y[i]) / b.Y[i], du = g.A[i] - b.A[i];
  assert.ok(dy < -0.005 && du > 0 && du / -dy > 0.2 && du / -dy < 0.7, 'Okun ratio ' + du / -dy);
  // wage curve with elasticity -0.1: when unemployment rises from 3% to 11%, the wage that is aimed at falls by 12%
  near(1 - defaultParams(2).wu * 0.08, Math.pow(11 / 3, -0.1), 0.01, 'wage curve');
  assert.ok(g.wc[80] < b.wc[80] && g.wc[80] > 0.98, 'only overpayments melt');
});

test('calibration: with the assumptions of published studies the model gives their order of magnitude', () => {
  const flatF = (f) => ({ F0: f, F1: f, Fm: f, F2: f, half: 0, demog: 0 });
  const b = run(CALM), gain = (o) => run(o).Y[100] / b.Y[100] - 1;
  // a quarter of all tasks can be automated (Goldman Sachs: 7% more world GDP in ten years, 15% for the USA)
  const g25 = gain(flatF(0.25));
  assert.ok(g25 > 0.04 && g25 < 0.15, 'quarter of tasks: ' + g25);
  // a small share of tasks, no robots, no acceleration of research (Acemoglu: about 1% in ten years)
  const g10 = gain({ ...flatF(0.1), R0: 0, Cr0: 0, ix: 0, iacc: 0 });
  assert.ok(g10 > 0.003 && g10 < 0.03, 'small share: ' + g10);
  assert.ok(gain({}) > 2 * g25, 'the default scenario assumes far more than these studies');
});
