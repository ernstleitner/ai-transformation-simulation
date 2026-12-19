// SPDX-License-Identifier: AGPL-3.0-or-later
// Tests of the model itself: invariants, accounting identities, the direction of every mechanism,
// and a regression snapshot of the default scenario.
const test = require('node:test');
const assert = require('node:assert/strict');
const { simulate } = require('../js/model.js');
const { defaultParams, PRESETS, POLICY, SWITCH } = require('../js/config.js');
const { LEVERS, GOALS, grid, stats, search, optimise } = require('../tools/optimize.js');

const EPS = 1e-9;
const DT = 0.1;
// tests of mechanisms that were written before saturation and demand abroad run with these two switched off; runD uses the starting values as they are
const OPEN = { ...SWITCH.sat, ...SWITCH.xdem };
const runD = (over = {}) => simulate({ ...defaultParams(), ...over });
const run = (over = {}) => runD({ ...OPEN, ...over });
const all = (arr, f) => arr.every(f);
const last = (a) => a[a.length - 1];
const max = (a) => Math.max(...a);
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} expected ${b}, got ${a}`);
const at = (o, year) => Math.round((year - 2027) * 10);
const presetParams = (vals) => Object.fromEntries(Object.entries(vals).map(([k, v]) => [k, k === 'half' ? v : v / 100]));
const ALL_OFF = Object.assign({}, ...Object.values(SWITCH));
// the budget tests look at what happens when the money is missing, so they run without the automation levy, without the state's own savings
// and without the two mechanisms that lower unemployment
const NAT_OFF = { kfall: 0, khalf: 1e9, ix: 0, iacc: 0 };
// tests of mechanisms that were written for capacity growing at fixed rates run with the investment mechanism switched off
const FIXED = { ...SWITCH.capx, kdom: 0.05 };
const runF = (over = {}) => run({ ...FIXED, ...over });
const tight = (over = {}) => run({ ...NAT_OFF, lrate: 0, gsave: 0, eta: 0, hmax: 0, ...over });
const noLevy = (over = {}) => run({ ...NAT_OFF, lrate: 0, ...over });
const noLevyF = (over = {}) => noLevy({ ...FIXED, ...over });

test('structure: all series are finite and have 231 points', () => {
  const o = run();
  const n = o.t.length;
  assert.equal(n, 231);
  near(o.t[0], 2027, EPS);
  near(last(o.t), 2050, 1e-6);
  for (const [k, v] of Object.entries(o)) {
    const series = Array.isArray(v[0]) ? v : [v];
    for (const s of series) {
      assert.equal(s.length, n, k);
      if (k !== 'brake') assert.ok(all(s, Number.isFinite), k);
    }
  }
});

test('structure: the model is deterministic and does not change its input', () => {
  const p = defaultParams();
  const frozen = JSON.stringify(p);
  const a = simulate(p), b = simulate(p);
  assert.equal(JSON.stringify(p), frozen);
  assert.deepEqual(a, b);
});

test('structure: brake codes are from the known set', () => {
  const known = new Set(['cost', 'levy', 'compute', 'politics', 'demand', 'immature', 'sectors', 'none']);
  for (const over of [{}, ALL_OFF, { F0: 1, F1: 1, Fm: 1, F2: 1, half: 0, C0: 1 }]) {
    assert.ok(all(run(over).brake, (b) => known.has(b)));
  }
});

test('capability: passes through the four chosen values', () => {
  const o = run();
  const p = defaultParams();
  near(o.F[at(o, 2027)], p.F0, EPS);
  near(o.F[at(o, 2028)], p.F1, 1e-6);
  near(o.F[at(o, 2029)], p.Fm, 1e-6);
  near(o.F[at(o, 2030)], p.F2, 1e-6);
  near(o.F[at(o, 2027.5)], (p.F0 + p.F1) / 2, 1e-6, 'linear in between');
});

test('capability: the gap to 100% halves at the chosen interval', () => {
  const o = run({ F2: 0.8, half: 2 });
  near(o.F[at(o, 2032)], 0.9, 1e-6);
  near(o.F[at(o, 2034)], 0.95, 1e-6);
  assert.ok(all(o.F, (v, i) => i === 0 || v >= o.F[i - 1] - EPS), 'monotone');
});

test('capability: a halving time of 0 keeps it constant from 2030', () => {
  const o = run({ F2: 0.95, half: 0 });
  assert.ok(all(o.F.slice(at(o, 2030)), (v) => v === 0.95));
});

test('adoption: never exceeds capability or computing capacity, in every scenario', () => {
  for (const [key, vals] of PRESETS) {
    const o = run(presetParams(vals));
    o.U.forEach((u, i) => {
      if (i === 0) return; // the starting value of 3% is given
      assert.ok(u <= o.F[i] + EPS, `${key}: U>F at ${o.t[i]}`);
      assert.ok(u <= Math.max(o.C[i], o.U[0]) + 1e-3, `${key}: U>C at ${o.t[i]}`);
    });
  }
});

test('adoption: never decreases, and the total is the weighted sum of the sectors', () => {
  const o = run();
  o.U.forEach((u, i) => {
    if (i) assert.ok(u >= o.U[i - 1] - EPS);
    near(u, 0.4 * o.Us[0][i] + 0.35 * o.Us[1][i] + 0.25 * o.Us[2][i], 1e-12);
  });
});

test('adoption: sectors with a longer delay are never ahead', () => {
  const o = run();
  o.t.forEach((_, i) => {
    assert.ok(o.Us[0][i] >= o.Us[1][i] - EPS);
    assert.ok(o.Us[1][i] >= o.Us[2][i] - EPS);
  });
});

test('adoption: without growth in capability it stays at the starting value', () => {
  const o = run({ F0: 0.03, F1: 0.03, Fm: 0.03, F2: 0.03, half: 0 });
  assert.ok(all(o.U, (v) => Math.abs(v - 0.03) < 1e-6));
});

test('adoption: longer delays, stricter labour law and stronger dependence on capability all slow it', () => {
  const base = last(run(ALL_OFF).U);
  assert.ok(last(run({ ...ALL_OFF, tauP: 6 }).U) < base);
  assert.ok(last(run({ ...ALL_OFF, law: 4 }).U) < base);
  assert.ok(run({ ...ALL_OFF, sigma: 1 }).U[at(null, 2030)] < run({ ...ALL_OFF, sigma: 0 }).U[at(null, 2030)]);
});

test('computing power: a small capacity binds, and the brake is reported as compute', () => {
  const o = run({ ...ALL_OFF, C0: 0.03, g: 0.1 });
  assert.ok(o.brake.includes('compute'));
  o.U.forEach((u, i) => assert.ok(u <= Math.max(o.C[i], o.U[0]) + 1e-3));
  assert.ok(last(o.U) < last(run(ALL_OFF).U));
});

test('computing power: capacity grows at the chosen rate and is capped at 100%', () => {
  const o = runF({ C0: 0.05, g: 0.4 });
  near(o.C[at(o, 2028)], 0.05 * 1.4, 1e-9);
  assert.equal(max(o.C), 1);
});

test('robots: never exceed their capability or the production capacity', () => {
  const o = run();
  o.Ur.forEach((u, i) => {
    assert.ok(u <= o.Fr[i] + EPS);
    assert.ok(u <= o.Cr[i] + 1e-3);
    near(u, 0.35 * o.Urs[0][i] + 0.35 * o.Urs[1][i] + 0.3 * o.Urs[2][i], 1e-12);
    assert.ok(o.Urs[0][i] >= o.Urs[1][i] - EPS && o.Urs[1][i] >= o.Urs[2][i] - EPS);
  });
});

test('robots: capability grows faster when AI is more capable', () => {
  const weak = run({ F0: 0.2, F1: 0.2, Fm: 0.2, F2: 0.2, half: 0 });
  const strong = run({ F0: 1, F1: 1, Fm: 1, F2: 1, half: 0 });
  assert.ok(last(strong.Fr) > last(weak.Fr));
  // at full AI capability the gap halves in `hr` years
  near(1 - strong.Fr[at(null, 2033)], (1 - 0.05) / 2, 0.01);
});

test('robots: they raise unemployment in the long run', () => {
  assert.ok(last(run().A) > last(run({ Cr0: 0 }).A));
});

test('shares stay between 0 and 1', () => {
  for (const over of [{}, ALL_OFF, { beta: 3, phi: 5, mult: 2 }, { defmax: 0, q: 1 }]) {
    const o = run(over);
    for (const k of ['F', 'C', 'U', 'Fr', 'Cr', 'Ur', 'A', 'qe', 'om', 'V', 'Uf', 'pen']) {
      assert.ok(all(o[k], (v) => v >= -EPS && v <= 1 + EPS), k);
    }
    assert.ok(all(o.G, (v) => v >= -EPS), 'G');
    assert.ok(all(o.Y, (v) => v > 0), 'Y');
  }
});

test('switches: a mechanism that is off has no effect on its own quantities', () => {
  assert.ok(all(runF({ Cr0: 0 }).Ur, (v) => v === 0), 'robots');
  assert.ok(all(runF({ elast: 0 }).X, (v) => Math.abs(v) < EPS), 'exports');
  assert.ok(all(runF({ fin: 0 }).S, (v) => v === 0), 'fund');
  assert.ok(all(runF({ fin: 0 }).P, (v) => v === 0), 'fund payout');
  assert.ok(all(runF({ prem: 0 }).om, (v) => Math.abs(v - 1) < EPS), 'wages');
  assert.ok(all(runF({ mult: 0 }).Yl, (v) => Math.abs(v) < EPS), 'consumption');
  assert.ok(all(runF({ defmax: 1e9 }).E, (v) => v === 0), 'budget limit');
  assert.ok(all(runF({ demog: 0, vac: 0 }).V, (v) => v === 0), 'demography');
  assert.ok(!runF({ pol: 0 }).brake.includes('politics'), 'politics');
  assert.ok(!runF({ C0: 1 }).brake.includes('compute'), 'compute');
});

test('switches: with everything off the model stays valid and pays the intended replacement', () => {
  const o = run(ALL_OFF);
  for (const k of ['U', 'A', 'Y', 'D']) assert.ok(all(o[k], Number.isFinite), k);
  assert.ok(all(o.qe, (v) => Math.abs(v - defaultParams().q) < EPS));
  near(last(o.Y), last(o.Yt) * (1 + 0.5 * (last(o.U) - 0.03)), 1e-9, 'GDP = trend × (1 + gain × adoption)');
});

test('labour market: extra demand and job finding reduce unemployment', () => {
  const base = max(run(ALL_OFF).A);
  assert.ok(max(run({ ...ALL_OFF, r: 0.6 }).A) < base);
  assert.ok(max(run({ ...ALL_OFF, rho: 0.2 }).A) < base);
  assert.ok(all(run({ ...ALL_OFF, r: 1 }).A, (v) => v < 1e-9), 'everything absorbed');
});

test('demography: vacancies delay unemployment and a shrinking workforce lowers it', () => {
  const none = run({ ...ALL_OFF });
  const withDemo = run({ ...ALL_OFF, demog: 0.004, vac: 0.03 });
  near(withDemo.V[0], 0.03, EPS);
  assert.ok(withDemo.A.findIndex((v) => v > 0) > none.A.findIndex((v) => v > 0));
  assert.ok(max(withDemo.A) < max(none.A));
  assert.ok(all(withDemo.V, (v) => v <= 0.1 + EPS), 'unfilled jobs are capped');
});

test('new work: growth above trend creates jobs, as far as people still do the work', () => {
  const p = { ...defaultParams(), ...FIXED };
  const off = runF({ eta: 0 }), on = runF(), strong = runF({ eta: 1 });
  assert.ok(all(off.NJ, (v) => v === 0));
  assert.ok(max(on.NJ) > 0.05 && max(strong.NJ) > max(on.NJ));
  assert.ok(max(on.A) < max(off.A) && max(strong.A) < max(on.A), 'more new work, less unemployment');
  on.t.forEach((_, i) => {
    const target = p.eta * Math.max(0, on.Y[i] / on.Yt[i] - 1) * (1 - (1 - p.hsh) * (0.55 * on.U[i] + 0.45 * on.Ur[i]) - p.hsh * on.Uh[i]);
    assert.ok(on.NJ[i] >= -EPS && on.NJ[i] <= Math.max(target, max(on.NJ)) + EPS);
    if (i > 100) near(on.NJ[i], target, 0.02, 'follows its target with a short delay');
  });
  const noPpl = runF(SWITCH.ppl);
  assert.ok(last(noPpl.NJ) < max(noPpl.NJ), 'shrinks again once AI and robots do most of the work');
  assert.ok(last(on.NJ) > last(noPpl.NJ), 'work with people keeps more of the new work for people');
  assert.ok(all(runF({ beta: 0, eshare: 0, mult: 0, ix: 0 }).NJ, (v) => Math.abs(v) < EPS), 'no growth above trend, no new work');
});

test('working hours: fall above the threshold, by two points a year, down to the maximum', () => {
  const p = defaultParams();
  const o = run();
  const start = o.h.findIndex((v) => v > 0);
  assert.ok(o.A[start - 1] > p.hthr, 'starts once unemployment is above the threshold');
  assert.ok(all(o.h, (v, i) => v >= 0 && v <= p.hmax + EPS && (i === 0 || v >= o.h[i - 1] - EPS && v - o.h[i - 1] <= 0.002 + EPS)), 'monotone, capped, at most 0.2 points per step');
  near(last(o.h), p.hmax, EPS);
  assert.ok(all(run({ hmax: 0 }).h, (v) => v === 0) && all(run({ hmax: 0 }).Hj, (v) => v === 0));
  assert.ok(all(run({ hthr: 0.3, r: 1 }).h, (v) => v === 0), 'never triggered without unemployment');
});

test('working hours: shorter hours secure jobs, and the two controls set how many and at what price', () => {
  const p = defaultParams();
  const off = run({ hmax: 0 }), on = run();
  assert.ok(max(on.A) < max(off.A));
  on.t.forEach((_, i) => {
    const before = on.A[i] + on.Hj[i];
    near(on.Hj[i], Math.min(before, p.heff * (1 - before) * on.h[i] / (1 - on.h[i])), 1e-9, 'jobs = effective share × employed × reduction / (1 − reduction)');
  });
  assert.ok(max(run({ heff: 1 }).Hj) > max(on.Hj) && all(run({ heff: 0 }).Hj, (v) => v === 0));
  // without wage compensation household income falls with the hours; with full compensation an hour costs more and adoption speeds up
  const none = run({ hcomp: 0 }), full = run({ hcomp: 1 });
  assert.ok(last(none.Hs) > last(full.Hs), 'income loss is larger without compensation');
  assert.ok(last(full.U) > last(none.U), 'dearer labour speeds up the changeover');
});

test('wages: the decline ends at the collectively agreed wage', () => {
  const p = defaultParams();
  const o = run();
  assert.ok(all(o.om, (v) => v >= 1 / (1 + p.prem) - EPS));
  assert.equal(o.om[0], 1);
  assert.ok(last(o.om) < 1);
});

test('wages: a lower premium threshold makes wages fall sooner', () => {
  assert.ok(run({ afull: 0.05 }).om[at(null, 2040)] <= run({ afull: 0.4 }).om[at(null, 2040)]);
});

test('politics: the brake slows adoption and gives way under export pressure', () => {
  const free = last(run({ ...ALL_OFF }).U);
  const braked = run({ ...ALL_OFF, pol: 2, theta: 0.03 });
  assert.ok(last(braked.U) < free);
  assert.ok(braked.brake.includes('politics'));
  const strong = last(run({ pol: 3 }).U), weak = last(run({ pol: 0.25 }).U);
  assert.ok(strong < weak);
  // with a tiny give-up threshold, export losses switch the brake off again
  assert.ok(last(run({ pol: 3, egive: 0.005 }).U) > last(run({ pol: 3, egive: 0.1 }).U));
});

test('budget: the gap is replacement + lost levies + interest − revenue − cuts', () => {
  for (const over of [{}, { defmax: 0.05 }, { pmin: 1 }, ALL_OFF]) {
    const o = run(over);
    o.t.forEach((_, i) => near(o.B[i], o.T[i] + o.L[i] + o.Z[i] - o.R[i] - o.Pc[i] - o.E[i] + o.Div[i], 1e-12));
  }
});

test('budget: the limit is respected, replacement is cut first, other spending second', () => {
  const p = defaultParams();
  const o = tight({ pmin: 0.9 });
  assert.ok(max(o.Pc) > 0 && max(o.E) > 0, 'the scenario reaches every stage of cuts');
  o.t.forEach((_, i) => {
    assert.ok(o.B[i] <= p.defmax / (1 - o.Yl[i]) + 1e-9, `gap above the limit at ${o.t[i]}`); // B is measured against GDP, the limit against GDP before the consumption gap
    assert.ok(o.qe[i] <= p.q + EPS);
    if (o.Pc[i] > 1e-12) near(o.qe[i], p.qmin, 1e-9, 'pensions are only cut once replacement is at its minimum');
    if (o.E[i] > 1e-12) near(o.pen[i], 0.9, 1e-9, 'other spending is only cut once pensions are at their minimum');
    assert.ok(o.pen[i] >= 0.9 - EPS && o.pen[i] <= 1 + EPS, 'pensions stay between their minimum and today');
    assert.ok(o.qe[i] >= p.qmin - EPS, 'replacement never falls below its minimum');
  });
});

test('budget: the minimum wage replacement shifts the cuts to other spending', () => {
  const none = tight({ qmin: 0, pmin: 1 }), floor = tight({ qmin: 0.4, pmin: 1 });
  near(Math.min(...none.qe), 0, 1e-9);
  near(Math.min(...floor.qe), 0.4, 1e-9);
  assert.ok(max(floor.E) > max(none.E));
  floor.B.forEach((b, i) => assert.ok(b <= 0.01 / (1 - floor.Yl[i]) + 1e-9, 'the limit still holds'));
  near(Math.min(...tight({ qmin: 1 }).qe), 0.55, 1e-9, 'a minimum above the intended value pays the intended value');
  assert.ok(run({ q: 0 }).Y.every(Number.isFinite), 'no replacement at all stays valid');
});

test('pensions: are cut after wage replacement and before other spending', () => {
  const p = defaultParams();
  const off = tight({ pmin: 1 }), on = tight();
  assert.ok(all(off.Pc, (v) => v === 0) && all(off.pen, (v) => v === 1), 'switched off: untouched');
  assert.ok(max(on.Pc) > 0.02, 'pensions are cut');
  assert.ok(max(on.E) < max(off.E), 'other spending is cut less');
  on.t.forEach((_, i) => near(on.Pc[i] * on.Y[i], (1 - on.pen[i]) * p.psh * on.Yt[i], 1e-9, 'cut = share of trend pensions'));
  near(Math.min(...tight({ pmin: 0.9 }).pen), 0.9, 1e-9);
  assert.ok(max(tight({ psh: 0.05 }).Pc) < max(on.Pc), 'a smaller pension block offers less to cut');
});

test('pensions: cuts are an income loss of households and reach consumption with a delay', () => {
  const off = tight({ pmin: 1 }), on = tight();
  const i = on.Pc.findIndex((v) => v > 0.005);
  assert.ok(on.Hs[i] > off.Hs[i], 'household income falls');
  assert.ok(on.G[i] <= off.G[i] + 1e-6, 'the consumption gap follows later than with direct spending cuts');
  assert.ok(max(on.G) > 0.03);
});

test('pensions: no cuts without a budget limit', () => {
  const o = run({ defmax: 1e9 });
  assert.ok(all(o.pen, (v) => v === 1));
  assert.ok(all(run({ psh: 0 }).pen, (v) => v === 1), 'no pension block: nothing to cut');
});

test('public sector: the state keeps the wages of the posts it replaces itself', () => {
  const p = defaultParams();
  const o = noLevy();
  o.t.forEach((_, i) => {
    near(o.Gs[i] * o.Y[i], p.gsave * 0.58 * 0.55 * (1 - p.hsh) * 0.25 * Math.max(0, o.Us[2][i] - 0.03) * (1 - p.r) * o.Yt[i], 1e-9, 'saving = share × wage of the public posts replaced');
    assert.ok(o.R[i] >= o.Gs[i] - EPS, 'the saving is part of the new revenue');
  });
  assert.equal(o.Gs[0], 0);
  assert.ok(last(o.Gs) > 0.015);
  const none = noLevy({ gsave: 0, qmin: 0 }), full = noLevy({ gsave: 1, qmin: 0 }), mid = noLevy({ qmin: 0 });
  assert.ok(all(none.Gs, (v) => v === 0));
  assert.ok(Math.min(...full.pen) > Math.min(...mid.pen) && Math.min(...mid.pen) > Math.min(...none.pen), 'more saving, smaller cuts');
  assert.ok(last(full.D) < last(none.D));
  // wage replacement for the people affected is still due
  assert.ok(max(o.T) > 0 && max(o.L) > 0);
  assert.ok(all(run({ F0: 0.03, F1: 0.03, Fm: 0.03, F2: 0.03, half: 0 }).Gs, (v) => v === 0), 'nothing replaced, nothing saved');
});

test('levy: revenue is the rate times the automation profit and grows with the changeover', () => {
  const p = defaultParams();
  const o = run();
  assert.equal(o.Lv[0], 0);
  assert.ok(all(o.Lv, (v, i) => i === 0 || v >= o.Lv[i - 1] - 1e-4), 'grows with adoption');
  assert.ok(last(o.Lv) > 0.015);
  o.t.forEach((_, i) => assert.ok(o.R[i] >= o.Lv[i] - EPS, 'the levy is part of the new revenue'));
  near(last(run({ lrate: 0.3, lbrake: 0, lexp: 0 }).Lv) / last(run({ lrate: 0.15, lbrake: 0, lexp: 0 }).Lv), 2, 0.15, 'twice the rate, about twice the revenue');
  assert.ok(all(run({ lrate: 0 }).Lv, (v) => v === 0));
  assert.equal(p.lrate, 0.05);
});

test('levy: it avoids the cuts in wage replacement and pensions and lowers debt', () => {
  const p = defaultParams();
  const without = tight(), withLevy = run();
  assert.ok(Math.min(...without.qe) < p.q && Math.min(...without.pen) < 1, 'without the levy there are cuts');
  assert.ok(Math.min(...withLevy.qe) > 0.54, 'practically full wage replacement');
  near(Math.min(...withLevy.pen), 1, 1e-9, 'pensions untouched');
  assert.ok(last(withLevy.D) < last(without.D));
  assert.ok(max(withLevy.G) < max(without.G), 'smaller consumption gap');
});

test('levy: it slows the changeover and costs exports, as far as the two controls say', () => {
  const free = run({ lrate: 0.4, lbrake: 0, lexp: 0 });
  const braked = run({ lrate: 0.4, lbrake: 1, lexp: 0 });
  const taxedExports = run({ lrate: 0.4, lbrake: 0, lexp: 1 });
  assert.ok(last(braked.U) < last(free.U));
  assert.ok(last(braked.Ur) < last(free.Ur));
  assert.ok(max(taxedExports.X) > max(free.X));
  assert.ok(run({ ...ALL_OFF, lrate: 0.6, lbrake: 1 }).brake.includes('levy'), 'a heavy levy is reported as the brake');
});

test('budget: more room allows more wage replacement and more debt', () => {
  const narrow = tight({ defmax: 0.01, qmin: 0 }), loose = tight({ defmax: 0.05, qmin: 0 });
  assert.ok(Math.min(...loose.qe) > Math.min(...narrow.qe));
  assert.ok(last(loose.D) > last(narrow.D));
});

test('budget: higher taxable profits lower the debt', () => {
  assert.ok(last(run({ ...ALL_OFF, dom: 1 }).D) < last(run({ ...ALL_OFF, dom: 0 }).D));
  assert.ok(last(run({ ...ALL_OFF, tax: 0.6 }).D) < last(run({ ...ALL_OFF, tax: 0.1 }).D));
});

test('debt: is the sum of the gaps and fund contributions; interest is rate × debt', () => {
  const p = { ...defaultParams(), ...ALL_OFF };
  const o = simulate(p);
  let D = 0;
  o.t.forEach((_, i) => {
    near(o.D[i] * o.Y[i], D, 1e-9, 'debt');
    near(o.Z[i] * o.Y[i], p.zins * Math.max(0, D), 1e-9, 'interest');
    D += o.B[i] * o.Y[i] * DT;
  });
  assert.ok(last(run({ ...ALL_OFF, zins: 0.05 }).D) > last(o.D));
});

test('growth: GDP follows the trend without adoption gains, and gains scale with beta', () => {
  const p = defaultParams();
  const flat = run({ ...ALL_OFF, beta: 0 });
  flat.t.forEach((t, i) => {
    near(flat.Yt[i], Math.pow(1 + p.trend, t - 2027), 1e-9);
    near(flat.Y[i], flat.Yt[i], 1e-9);
  });
  assert.ok(last(run({ ...ALL_OFF, beta: 1 }).Y) > last(run({ ...ALL_OFF, beta: 0.5 }).Y));
});

test('fund: assets follow contributions, returns and payouts', () => {
  const p = { ...defaultParams(), ...ALL_OFF, fin: 0.01, fyears: 10, fbase: 0.04, fextra: 0, fpay: 0.04 };
  const o = simulate(p);
  let S = 0;
  o.t.forEach((t, i) => {
    near(o.S[i] * o.Y[i], S, 1e-9, 'assets');
    const paying = t - 2027 >= p.fyears - 1e-9;
    near(o.P[i] * o.Y[i], paying ? p.fpay * S : 0, 1e-9, 'payout');
    near(o.ret[i], 0.04, 1e-12, 'base return');
    S += (0.04 * S - (paying ? p.fpay * S : 0) + (paying ? 0 : p.fin * o.Y[i])) * DT;
  });
  assert.ok(max(o.S) > 0.08);
});

test('fund: contributions raise debt at first, and the extra return follows adoption abroad', () => {
  const without = run({ fin: 0 }), withFund = run();
  assert.ok(withFund.D[at(null, 2036)] > without.D[at(null, 2036)]);
  const plain = run({ fextra: 0 }), linked = run({ fextra: 2 });
  assert.ok(max(linked.ret) > max(plain.ret));
  assert.ok(last(linked.S) > last(plain.S));
});

test('exports: no loss when other countries are not ahead, larger loss when they are faster', () => {
  const same = run({ ...ALL_OFF, elast: 1.5, fspeed: 1 });
  assert.ok(max(same.X) < 1e-9, 'same speed and no brakes: no lag');
  const fast = run({ fspeed: 0.4 }), slow = run({ fspeed: 1 });
  assert.ok(max(fast.X) > max(slow.X));
  assert.ok(all(fast.X, (v) => v >= -0.5 - EPS && v <= 0.9 + EPS), 'loss is bounded');
});

test('exports: Austria gains exports, GDP and jobs when it converts faster than its markets', () => {
  const lead = run({ fspeed: 2, fbrake: 1 }), even = run({ elast: 0, fspeed: 2, fbrake: 1 });
  assert.ok(Math.min(...lead.X) < -0.05, 'exports grow');
  assert.ok(max(lead.X) < 1e-9, 'no loss at any time');
  assert.ok(all(lead.X, (v) => v >= -0.5 - EPS), 'the gain is capped at 50%');
  assert.ok(last(lead.Y) > last(even.Y), 'higher GDP than without export competition');
  assert.ok(max(lead.A) < max(even.A), 'lower unemployment than without export competition');
  assert.ok(lead.Uf[at(null, 2040)] < lead.Us[0][at(null, 2040)], 'the private sector abroad is behind');
  assert.ok(Math.min(...run({ fspeed: 3, fbrake: 1 }).X) < Math.min(...lead.X), 'a larger lead gains more');
});

test('exports: brakes abroad slow other countries, and 0 leaves them unbraked', () => {
  const none = run({ fbrake: 0 }), full = run({ fbrake: 1 });
  assert.ok(full.Uf[at(null, 2040)] < none.Uf[at(null, 2040)]);
  assert.ok(max(full.X) < max(none.X));
  const noBrakes = { pol: 0, phi: 0 };
  assert.deepEqual(run({ ...noBrakes, fbrake: 1 }).Uf, run({ ...noBrakes, fbrake: 0 }).Uf, 'nothing to pass on when Austria does not brake');
});

test('exports: losses lower GDP and raise unemployment', () => {
  const off = run({ elast: 0 }), on = run({ elast: 3 });
  assert.ok(max(on.X) > 0.05);
  assert.ok(max(on.A) > max(off.A) || last(on.Y) < last(off.Y));
});

test('consumption: savings delay the gap, and the gap lowers GDP', () => {
  const quick = run({ sav: 0.5, resp: 0 }), slow = run({ sav: 8, resp: 0 });
  assert.ok(quick.G[at(null, 2032)] > slow.G[at(null, 2032)]);
  const o = run({ resp: 0 });
  o.t.forEach((_, i) => assert.ok(o.Yl[i] >= -EPS && o.Yl[i] <= 0.7 + EPS));
  assert.ok(max(o.Yl) > 0);
  assert.ok(max(run({ resp: 1, pass: 1 }).G) <= max(o.G), 'price cuts that are spent again close the gap');
});

test('consumption: the demand brake slows adoption and never drops below 0.2', () => {
  assert.ok(last(run({ resp: 0, phi: 5 }).U) < last(run({ resp: 0, phi: 0 }).U));
  assert.ok(run({ resp: 0, phi: 5, mult: 2 }).U.every(Number.isFinite));
});

test('regression: key results of the default scenario', () => {
  const o = run();
  const half = o.U.findIndex((u) => u >= 0.5 * last(o.F));
  assert.equal(Math.floor(o.t[half] + 1e-9), 2033);
  near(last(o.U), 0.956, 0.005, 'cognitive work replaced');
  near(last(o.Uh), 0.182, 0.003, 'work with people replaced');
  near(last(o.Ur), 0.722, 0.005, 'physical work replaced');
  near(last(o.M), 950, 15, 'thinking power');
  near(max(o.A), 0.159, 0.001, 'peak unemployment');
  near(last(o.h), 0.2, 1e-9, 'working hours');
  near(last(o.Hj), 0.094, 0.001, 'jobs from shorter hours');
  near(last(o.NJ), 0.115, 0.001, 'new work');
  near(Math.min(...o.qe), 0.55, 1e-9, 'lowest wage replacement');
  near(Math.min(...o.pen), 1, 1e-9, 'lowest pensions');
  near(last(o.Gs), 0.015, 0.001, 'saved wages of the state');
  near(last(o.Lv), 0.019, 0.001, 'automation levy');
  near(last(o.S), 0.101, 0.005, 'fund');
  near(max(o.D), 0.121, 0.005, 'peak additional debt');
  near(last(o.D), -0.055, 0.01, 'additional debt');
  near(last(o.Dt), 0.509, 0.01, 'public debt');
  near(last(o.Dn), 1.058, 0.01, 'public debt without AI');
  near(last(o.Div), 0.077, 0.003, 'payout to households');
  near(last(o.In), 0.207, 0.003, 'new products and markets');
  near(last(o.IJ), 0.045, 0.001, 'jobs in young markets');
  near(last(o.fo), 0.045, 0.002, 'foreign share of profits');
  near(max(o.Po), 0.034, 0.002, 'peak outflow');
  near(last(o.NI) - 1, 1.289, 0.01, 'national income');
  near(max(o.X), 0.070, 0.001, 'export loss');
  near(max(o.G), 0.102, 0.003, 'demand gap');
  near(1 - last(o.om), 0.127, 0.001, 'wage decline');
  near(last(o.Y) - 1, 1.356, 0.01, 'GDP');
  near(max(o.Mc), 0.032, 0.002, 'peak spending on machines');
  near(last(o.Ks), 0.075, 0.002, 'AI services from domestic data centres');
  near(last(o.Kb), 0.90, 0.01, 'robot capacity');
});

test('thinking power: switched off, computing capacity beyond human level achieves nothing', () => {
  const o = runF(SWITCH.innov);
  assert.ok(all(o.In, (v) => v === 0) && all(o.IJ, (v) => v === 0) && all(o.Nx, (v) => v === 0));
  near(last(o.Y) - 1, 0.93, 0.01, 'GDP without the mechanism');
  near(max(o.A), 0.184, 0.001, 'unemployment');
  assert.ok(last(o.M) > 100, 'the thinking power is still reported');
});

test('thinking power: it is people plus the computing capacity left over, never below today', () => {
  const p = { ...defaultParams(), ...FIXED };
  const o = runF();
  o.M.forEach((m, i) => near(m, 1 + Math.max(0, p.C0 * Math.pow(1 + p.g, o.t[i] - 2027) * o.F[i] - o.U[i]), 1e-9));
  near(o.M[0], 1, EPS, 'today AI adds nothing on top');
  assert.ok(all(o.M, (m) => m >= 1));
  near(last(o.M), 115, 2, 'about 115 times today by 2050');
  assert.ok(last(runF({ g: 0.8 }).M) > 100 * last(o.M), 'the growth of computing capacity decides');
  assert.ok(all(runF({ g: 0.1, C0: 0.01 }).M, (m) => m < 1.1), 'with scarce computing capacity there is hardly any surplus');
});

test('thinking power: every doubling lifts output by the chosen percentage', () => {
  const p = { ...defaultParams(), ...FIXED };
  // no acceleration, no exports, no consumption gap, nothing physical: GDP = (trend + adoption gain) x level
  const plain = { ...SWITCH.exp, ...SWITCH.cons, iacc: 0, iphys: 0 };
  const off = runF({ ...plain, ix: 0 });
  const on = runF(plain);
  const strong = runF({ ...plain, ix: 0.06 });
  assert.ok(all(on.In, (v) => v >= 0) && on.In[at(on, 2030)] < 0.01, 'no effect before the thinking power exceeds today');
  assert.ok(last(strong.Y) > last(on.Y) && last(on.Y) > last(off.Y));
  const level = (o) => 1 / (1 - last(o.In));
  const dbl = Math.log2(on.M[at(on, 2048)]);
  assert.ok(level(on) > Math.pow(1 + p.ix, dbl) && level(on) < Math.pow(1 + p.ix, Math.log2(last(on.M))), 'the level follows the doublings with about two years of delay');
  near(Math.log(level(strong)) / Math.log(level(on)), Math.log(1.06) / Math.log(1.03), 0.02, 'twice the percentage, the same doublings');
  near(last(on.Y) / last(off.Y), level(on), 0.02, 'apart from the jobs in young markets, GDP is the old GDP times the level');
});

test('thinking power: the physical part only arrives as far as robots are in use', () => {
  const none = runF({ iphys: 0, iacc: 0 });
  const half = runF({ iacc: 0 });
  const full = runF({ iphys: 1, iacc: 0 });
  assert.ok(last(none.In) > last(half.In) && last(half.In) > last(full.In));
  const noRobots = runF({ ...SWITCH.rob, iphys: 1, iacc: 0 });
  assert.ok(all(noRobots.In, (v) => Math.abs(v) < 1e-9), 'everything physical and no robots: no gain');
});

test('thinking power: it speeds up the changeover at home and abroad', () => {
  const slow = run({ iacc: 0 });
  const fast = run({ iacc: 0.3 });
  assert.ok(last(fast.U) > last(slow.U) && last(fast.Ur) > last(slow.Ur));
  assert.ok(last(fast.Uf) >= last(slow.Uf) - EPS && fast.Uf[at(fast, 2040)] > slow.Uf[at(slow, 2040)]);
  assert.ok(max(fast.A) > max(slow.A), 'a faster changeover displaces more people at once');
  const i = at(slow, 2030);
  near(fast.U[i], slow.U[i], 0.01, 'no difference before the thinking power exceeds today');
});

test('thinking power: young markets employ people, and only for a while', () => {
  const none = run({ ihum: 0 });
  const half = run();
  const all_ = run({ ihum: 1 });
  assert.ok(all(none.IJ, (v) => v === 0));
  near(last(all_.IJ) / last(half.IJ), 2, 0.1, 'twice the share, about twice the jobs');
  assert.ok(max(all_.A) < max(half.A) && max(half.A) < max(none.A), 'more work for people, less unemployment');
  assert.ok(last(half.IJ) < 0.3 * last(half.In), 'far fewer jobs than output: old markets are automated');
  // when computing capacity stops growing, the level settles, young markets age and their jobs disappear
  const stall = run({ g: 0.1, C0: 0.5, F0: 1, F1: 1, Fm: 1, F2: 1, half: 0, iphys: 0, ihum: 1 });
  assert.ok(all(stall.IJ, (v) => v >= -EPS && Number.isFinite(v)));
  const shrink = run({ ...SWITCH.pol, ...SWITCH.cons, tauP: 1, tauR: 2, tauO: 3, law: 0, sigma: 0, g: 0.1, C0: 0.3, F0: 1, F1: 1, Fm: 1, F2: 1, half: 0, iphys: 0, ihum: 1 });
  assert.ok(all(shrink.IJ, (v) => v >= -EPS) && all(shrink.In, (v) => v >= -1e-9), 'never negative, even when the surplus shrinks');
});

test('thinking power: the exported part follows export competition', () => {
  const home = run({ iexp: 0 });
  const abroad = run({ iexp: 1 });
  assert.ok(all(home.Nx, (v) => v === 0));
  near(last(abroad.Nx), last(abroad.In), EPS, 'everything is exported');
  // with demand switched off only competition counts; with demand on, exported products find their buyers abroad
  assert.ok(last(run({ iexp: 1, ...SWITCH.cons }).Y) < last(run({ iexp: 0, ...SWITCH.cons }).Y), 'lagging behind costs the exported part');
  const lead = { fspeed: 3, ...SWITCH.cons };
  assert.ok(last(run({ ...lead, iexp: 1 }).Y) > last(run({ ...lead, iexp: 0 }).Y), 'a lead abroad pays more when the new products are exported');
  assert.ok(max(abroad.G) < max(home.G) && last(abroad.Y) > last(home.Y), 'what is exported needs no buyers at home');
});

test('thinking power: the gain is taxed like the gain from adoption', () => {
  const off = run({ ...SWITCH.innov, ...SWITCH.div, lbrake: 0, lexp: 0 });
  const on = run({ iacc: 0, ...SWITCH.div, lbrake: 0, lexp: 0 });
  assert.ok(last(on.Lv) * last(on.Y) > last(off.Lv) * last(off.Y), 'more levy revenue');
  assert.ok(last(on.D) < last(off.D), 'less debt');
});

test('outflow: switched off, the foreign share of the profits stays at the value of today', () => {
  const p = { ...defaultParams(), ...FIXED };
  const o = runF({ ...SWITCH.nat, ...SWITCH.innov });
  assert.ok(all(o.fo, (v) => Math.abs(v - (1 - p.dom)) < 1e-6));
  assert.ok(all(o.Ks, (v) => Math.abs(v - p.kdom) < 1e-6));
  near(last(o.D), 0.258, 0.01, 'when half the profits keep flowing abroad, demand is missing and debt rises');
});

test('outflow: the foreign share starts at the value of today and falls with cheaper AI and domestic data centres', () => {
  const p = { ...defaultParams(), ...FIXED };
  const o = runF();
  near(o.fo[0], 1 - p.dom, EPS);
  assert.ok(o.fo.every((v, i) => i === 0 || v < o.fo[i - 1]), 'falls every step');
  const onlyPrice = runF({ khalf: 1e9 });
  near(onlyPrice.fo[10] / onlyPrice.fo[0], 1 - p.kfall, 1e-6, 'one year of price decline');
  const onlyCentres = runF({ kfall: 0 });
  near(last(onlyCentres.fo), (1 - p.dom) * (1 - last(o.Ks) * (1 - p.kleak)) / (1 - p.kdom * (1 - p.kleak)), EPS);
  assert.ok(last(onlyCentres.fo) < 1 - p.dom && last(onlyCentres.fo) > last(o.fo));
});

test('outflow: domestic data centres approach their target, halfway after the chosen time', () => {
  const p = { ...defaultParams(), ...FIXED };
  const o = runF();
  near(o.Ks[0], p.kdom, EPS);
  near(o.Ks[at(o, 2027 + p.khalf)], (p.kdom + p.kdomT) / 2, 1e-6);
  assert.ok(last(o.Ks) < p.kdomT && last(o.Ks) > 0.9 * p.kdomT);
  assert.ok(o.Ks.every((v, i) => i === 0 || v > o.Ks[i - 1]));
});

test('outflow: more domestic data centres keep more profit, revenue and income at home', () => {
  const few = runF({ kfall: 0, kdomT: 0.05 });
  const many = runF({ kfall: 0, kdomT: 0.9 });
  assert.ok(last(many.Po) < last(few.Po));
  assert.ok(last(many.R) > last(few.R));
  assert.ok(last(many.D) < last(few.D));
  assert.ok(last(many.NI) > last(few.NI));
  const leaky = runF({ kfall: 0, kdomT: 0.9, kleak: 1 });
  assert.ok(all(leaky.fo, (v) => Math.abs(v - 0.5) < EPS), 'data centres that pass everything on abroad change nothing');
});

test('outflow: national income is GDP minus the outflow plus the returns of the fund', () => {
  for (const o of [run(), run(SWITCH.nat), run(ALL_OFF)]) {
    near(o.NI[0], 1, EPS);
    o.NI.forEach((v, i) => near(v, o.Y[i] * (1 - o.Po[i] - o.Mi[i] + o.Fi[i]), 1e-9));
    assert.ok(all(o.Po, (v) => v >= 0) && all(o.Fi, (v) => v >= 0));
  }
  const noFund = run({ ...SWITCH.fund, ...SWITCH.nat, ...SWITCH.inv });
  assert.ok(noFund.NI.every((v, i) => v <= noFund.Y[i] + EPS), 'without a fund national income cannot exceed GDP');
  assert.ok(last(noFund.NI) < 0.9 * last(noFund.Y));
});

test('outflow: the outflow is taken after the automation levy', () => {
  const o = run({ ...SWITCH.nat, lbrake: 0, lexp: 0, lrate: 0.2 });
  const i = at(o, 2040);
  near(o.Po[i], (o.Lv[i] / 0.2 - o.Lv[i]) * 0.5, 1e-9);
});

test('outflow: extreme settings stay within bounds', () => {
  for (const over of [{ kdom: 1, kleak: 0 }, { kdom: 1, kdomT: 0, kleak: 0 }, { kdom: 0.9, kdomT: 0, kleak: 0, dom: 0 }, { kfall: 0.5 }, { dom: 1 }]) {
    const o = run(over);
    assert.ok(all(o.fo, (v) => v >= 0 && v <= 1), JSON.stringify(over));
    assert.ok(all(o.NI, Number.isFinite));
  }
  assert.equal(max(run({ kdom: 0.9, kdomT: 0, kleak: 0, dom: 0 }).fo), 1);
});

test('regression: key results without the automation levy', () => {
  const o = noLevy();
  near(last(o.U), 0.869, 0.005, 'cognitive work replaced');
  near(max(o.A), 0.209, 0.002, 'peak unemployment');
  near(Math.min(...o.qe), 0.4, 0.002, 'lowest wage replacement');
  near(Math.min(...o.pen), 0.695, 0.005, 'lowest pensions');
  near(last(o.D), 0.288, 0.01, 'additional debt');
  near(max(o.G), 0.246, 0.005, 'demand gap');
  near(last(o.Y) - 1, 0.476, 0.01, 'GDP');
});

test('regression: key results with all mechanisms switched off', () => {
  const o = run(ALL_OFF);
  near(last(o.U), 0.95, 0.005);
  near(max(o.A), 0.231, 0.001);
  near(last(o.A), 0.162, 0.001);
  near(last(o.D), 0.170, 0.005);
  near(last(o.Y) - 1, 0.84, 0.01);
});

test('policy scenarios: each one beats the starting values and the other scenario on its own goal', () => {
  const base = stats({});
  const [ni, un] = POLICY.map(([, vals]) => stats(vals));
  near(ni.income, 1.776, 0.01, 'highest national income');
  near(un.unemployment, 0.033, 0.002, 'lowest peak unemployment');
  assert.ok(ni.income > base.income + 0.3 && ni.income > un.income);
  assert.ok(un.unemployment < base.unemployment - 0.1 && un.unemployment < ni.unemployment);
  assert.ok(un.income < ni.income - 0.3, 'low unemployment is bought with less income than would be possible');
});

test('policy scenarios: no single lever can be moved to a better value', () => {
  for (const [key, vals] of POLICY) {
    const best = GOALS[key](vals);
    for (const id of LEVERS) for (const v of grid(id)) assert.ok(GOALS[key]({ ...vals, [id]: v }) <= best + 1e-9, `${key}: ${id}=${v}`);
  }
});

test('policy scenarios: the search reproduces them and several starts never do worse than one', () => {
  for (const [key, vals] of POLICY) {
    const one = search(GOALS[key], 0);
    const two = optimise(GOALS[key], 2);
    assert.ok(two.score >= one.score);
    assert.ok(two.score <= GOALS[key](vals) + 1e-9, 'the stored scenario is at least as good');
    assert.deepEqual(Object.keys(two.vals), LEVERS);
  }
});

test('demand: additional output needs buyers, and what is not bought is not produced', () => {
  const o = runF();
  assert.ok(all(o.sold, (v) => v >= -EPS && v <= 1 + EPS));
  assert.ok(max(o.G) > 0.02, 'a demand gap opens during the changeover');
  near(last(o.sold), 1, 1e-6, 'with the payout of surpluses everything is sold in the end');
  const off = runF(SWITCH.cons);
  assert.ok(all(off.sold, (v) => Math.abs(v - 1) < EPS) && all(off.Yl, (v) => Math.abs(v) < EPS), 'switched off, everything finds buyers');
  assert.ok(o.Y.every((y, i) => y <= off.Y[i] * 1.05), 'demand never adds output beyond what can be produced');
});

test('demand: spending out of price cuts and profits decides whether the gap closes', () => {
  const lowPrice = run({ resp: 0.3 }), highPrice = run({ resp: 1 });
  const lowProfit = run({ cprof: 0.3 }), highProfit = run({ cprof: 1 });
  assert.ok(max(lowPrice.G) > max(run().G) && max(run().G) > max(highPrice.G));
  assert.ok(max(lowProfit.G) > max(run().G) && max(run().G) > max(highProfit.G));
  assert.ok(last(lowProfit.Y) < 0.85 * last(highProfit.Y), 'unspent profits leave output unused');
  assert.ok(last(lowProfit.sold) < 0.8 && last(lowProfit.G) > 0.15, 'and the gap stays');
  assert.ok(last(lowProfit.Lv) * last(lowProfit.Y) < last(highProfit.Lv) * last(highProfit.Y), 'unsold output brings neither profit nor tax');
  assert.ok(max(lowProfit.A) !== max(highProfit.A));
});

test('demand: profits that flow abroad are missing as demand at home', () => {
  const leak = run({ ...SWITCH.nat, ...SWITCH.div });
  const home = run({ ...SWITCH.div });
  assert.ok(max(leak.G) > max(home.G) + 0.05);
  assert.ok(last(leak.Y) < last(home.Y));
  assert.ok(all(run({ pass: 1, resp: 1, ...SWITCH.exp, lrate: 0, lbrake: 0 }).Pd, (v) => v === 0), 'everything passed on in prices: no profit left');
  assert.ok(all(run({ tax: 0.9, lrate: 0.6 }).Pd, (v) => v >= 0), 'never negative, even when taxes exceed the profit');
});

test('payout: the state covers its existing gap first and pays out the rest', () => {
  const p = defaultParams();
  const o = run();
  assert.ok(all(o.Div, (v) => v >= 0));
  const first = o.Div.findIndex((v) => v > 1e-6);
  assert.ok(first > 50, 'no payout in the first years');
  o.t.forEach((_, i) => {
    if (o.Div[i] > 1e-6) near(o.B[i] + o.Bn[i], 0, 1e-9, 'with a full payout the whole budget is balanced');
    else assert.ok(o.B[i] + o.Bn[i] > -1e-9, 'without a payout there is no surplus');
  });
  const half = run({ gsp: 0.5 });
  const j = half.Div.findIndex((v) => v > 1e-6);
  near(half.Div[j + 20], -(half.B[j + 20] + half.Bn[j + 20]), 1e-9, 'half is paid out, half reduces debt');
  assert.equal(p.gsp, 1);
});

test('payout: it raises household income and demand; without it the state reduces debt', () => {
  const on = run();
  const off = run(SWITCH.div);
  assert.ok(all(off.Div, (v) => v === 0));
  assert.ok(last(on.Hs) < last(off.Hs) && last(on.Hs) < 0, 'households end up with more income than on the trend');
  assert.ok(last(on.G) < last(off.G) - 0.05 && last(on.Y) > 1.1 * last(off.Y));
  assert.ok(last(off.Dt) < last(on.Dt), 'kept surpluses lower the debt');
});

test('public debt: the debt of today grows with the existing gap and shrinks relative to a growing economy', () => {
  const p = defaultParams();
  const o = run();
  near(o.Dt[0], p.debt0, EPS);
  near(o.Dn[0], p.debt0, EPS);
  let d0 = p.debt0;
  o.t.forEach((_, i) => {
    near(o.Dn[i] * o.Yt[i], d0, 1e-9, 'path without AI');
    near(o.Dt[i] * o.Y[i], d0 + o.D[i] * o.Y[i], 1e-9, 'total = old debt + additional debt');
    near(o.Bn[i] * o.Y[i], p.def0 * o.Yt[i] + p.zins * d0, 1e-9);
    near(o.Z[i] * o.Y[i], p.zins * Math.max(o.D[i] * o.Y[i], -d0), 1e-9, 'a surplus saves interest on the old debt, but not more');
    d0 += o.Bn[i] * o.Y[i] * DT;
  });
  assert.ok(last(o.Dn) > p.debt0, 'without AI the ratio rises');
  assert.ok(last(o.Dt) < p.debt0, 'with AI growth outpaces the debt');
  const none = run({ debt0: 0, def0: 0 });
  none.t.forEach((_, i) => near(none.Dt[i], none.D[i], 1e-12));
  assert.ok(all(none.Dn, (v) => v === 0) && all(none.Bn, (v) => v === 0));
  const surplus = run({ def0: -0.02, ...SWITCH.div });
  assert.ok(last(surplus.Dn) < p.debt0 && last(surplus.Dt) < last(run(SWITCH.div).Dt));
  assert.ok(Math.min(...run({ ...SWITCH.div, debt0: 0.05, lrate: 0.3 }).Z) < 0, 'interest saved');
});

// ---------- Variant B: supply and demand ----------
const runB = (over = {}) => run({ vb: 1, ...over });
const runBF = (over = {}) => runB({ ...FIXED, ...over });

test('variant B: all series are finite in every scenario and at the ends of its controls', () => {
  const cases = [{}, { sig: 0.1 }, { sig: 1 }, { sig: 2 }, { wfl: 0 }, { wfl: 1 }, { mob: 0.05 }, { mob: 1 }, { xmob: 0 }, { xmob: 0.5 }, ALL_OFF,
    ...PRESETS.map(([, v]) => presetParams(v))];
  for (const c of cases) {
    const o = runB(c);
    assert.equal(o.t.length, 231);
    for (const [k, v] of Object.entries(o)) {
      for (const s of Array.isArray(v[0]) ? v : [v]) if (k !== 'brake') assert.ok(all(s, Number.isFinite), `${k} with ${JSON.stringify(c)}`);
    }
    assert.ok(all(o.uc, (u) => u >= -EPS && u <= 1) && all(o.up, (u) => u >= -EPS && u <= 1), 'unemployment by kind of work is a share');
    assert.ok(all(o.A, (a) => a >= -1e-6 && a <= 1), 'total unemployment is a share');
    assert.ok(all(o.Lv, (v) => v >= -EPS) && all(o.Po, (v) => v >= -EPS), 'profits do not turn negative');
    assert.ok(all(o.ls, (v) => v > 0 && v < 1), 'the wage share stays between 0 and 1');
  }
});

test('variant B: starts from today', () => {
  const o = runB();
  near(o.Y[0], 1, 1e-9);
  near(o.wc[0], 1, EPS);
  near(o.wp[0], 1, EPS);
  near(o.uc[0], 0, EPS);
  near(o.up[0], 0, EPS);
  near(o.ls[0], 0.58, 1e-9);
  near(o.A[0], 0, EPS);
});

test('variant B: its controls have no effect in variant A, and the controls of variant A none in B', () => {
  assert.deepEqual(run({ sig: 2, wfl: 0, mob: 1, xmob: 0.5 }), run());
  assert.deepEqual(runB({ eta: 0, hmax: 0, prem: 0, ix: 0, iacc: 0, rho: 0, beta: 3, vac: 0 }), runB());
  const o = runB();
  assert.ok(all(o.h, (v) => v === 0) && all(o.NJ, (v) => v === 0) && all(o.In, (v) => v === 0));
});

test('variant B: the budget identity holds, and debt is the sum of the gaps', () => {
  const o = runB();
  for (let i = 0; i < o.t.length; i++) near(o.B[i], o.T[i] + o.L[i] + o.Z[i] - o.R[i] - o.Pc[i] - o.E[i] + o.Div[i], 1e-9, 'budget at ' + i);
  let d = 0;
  const p = defaultParams();
  for (let i = 0; i < o.t.length - 1; i++) d += (o.B[i] + (o.t[i] - 2027 >= p.fyears - 1e-9 ? 0 : p.fin * o.Y[i] / (1 - o.Yl[i])) / o.Y[i]) * o.Y[i] * DT;
  near(last(o.D) * last(o.Y), d, 1e-6, 'additional debt');
});

test('variant B: machines add to output, and the tasks that still need people limit it', () => {
  const o = runBF();
  assert.ok(last(o.Y) > 3 * last(runF().Y), 'far more output than in variant A');
  for (let i = 1; i < o.t.length; i++) assert.ok(o.Y[i] >= o.Yt[i] * 0.97, 'output does not fall far below the trend');
  assert.ok(last(runBF({ Cr0: 0 }).Y) < last(o.Y) / 2, 'without robots physical work is the bottleneck');
  const p80 = runBF(presetParams(PRESETS[3][1]));
  assert.ok(last(p80.Y) < last(o.Y) * 0.7, 'if AI stays at 80%, the remaining cognitive tasks limit output');
  assert.ok(last(p80.wc) > last(p80.wp), 'and cognitive work is then scarcer and better paid than physical work');
});

test('variant B: the easier tasks stand in for each other, the higher output and the lower the wage share', () => {
  const y = [0.2, 0.5, 1, 1.5].map((sig) => runBF({ sig }));
  for (let i = 1; i < y.length; i++) {
    assert.ok(last(y[i].Y) > last(y[i - 1].Y), 'output');
    assert.ok(last(y[i].ls) < last(y[i - 1].ls), 'wage share');
    assert.ok(max(y[i].A) < max(y[i - 1].A), 'peak unemployment');
  }
  near(last(runBF({ sig: 1 }).Y), last(runBF({ sig: 0.9995 }).Y), 1e-9, 'an elasticity of exactly 1 is calculated just below 1');
});

test('variant B: wages follow from scarcity and never fall below the floor', () => {
  const o = runB();
  const p = defaultParams();
  assert.ok(all(o.wc, (w) => w >= p.wfl - EPS) && all(o.wp, (w) => w >= p.wfl - EPS));
  assert.ok(Math.min(...o.wc) < 0.9, 'cognitive wages fall first');
  assert.ok(last(o.wc) > 1.5 && last(o.wp) > last(o.wc) && last(o.wh) > last(o.wp), 'later scarce human work is paid more, work with people most');
  assert.ok(last(o.ls) < o.ls[0] - 0.1, 'the wage share falls although wages rise');
  // while people are out of work although firms would hire, the wage is at the floor
  const i = o.uc.indexOf(max(o.uc));
  near(o.wc[i], p.wfl, 1e-9);
});

test('variant B: the wage floor turns falling wages into unemployment', () => {
  const none = runB({ wfl: 0 }), def = runB(), high = runB({ wfl: 1 });
  assert.ok(max(none.uc) < 0.01, 'without a floor nobody in cognitive work is unemployed');
  assert.ok(Math.min(...none.wc) < Math.min(...def.wc), 'the wage falls instead');
  assert.ok(max(high.A) > max(def.A) && max(def.A) > max(none.A));
});

test('variant B: hiring pace and moves between kinds of work', () => {
  assert.ok(max(runB({ mob: 1 }).A) < max(runB({ mob: 0.1 }).A), 'faster hiring lowers the peak of unemployment');
  const stay = runB({ xmob: 0 }), move = runB({ xmob: 0.5 });
  assert.ok(last(stay.wp) / last(stay.wc) > last(move.wp) / last(move.wc), 'moves narrow the wage difference');
  assert.ok(last(move.Y) > last(stay.Y), 'and raise output');
  near(max(stay.up), 0, 1e-6, 'without moves nobody arrives in physical work looking for a job');
});

test('variant B: demand limits what supply can sell', () => {
  const o = runB(), keep = runB({ gsp: 0 }), off = runB(SWITCH.cons);
  assert.ok(max(o.G) > 0.02, 'a demand gap opens during the changeover');
  assert.ok(last(keep.Y) < last(o.Y) * 0.6, 'a state that keeps its surpluses leaves output unsold');
  assert.ok(max(keep.A) > max(o.A), 'and missing demand costs jobs');
  assert.ok(all(off.G.slice(1), (g, i) => g <= o.G[i + 1] + EPS));
});

test('variant B: a shrinking workforce lowers output, export losses cost jobs', () => {
  assert.ok(last(runB({ demog: 0.01 }).Y) < last(runB({ demog: 0 }).Y));
  const o = runB(), behind = runB({ fspeed: 0.3 });
  assert.ok(max(behind.X) > max(o.X), 'if other countries change over faster, more exports are lost');
  assert.ok(behind.Y[at(o, 2035)] < o.Y[at(o, 2035)] && max(behind.A) > max(o.A), 'which costs output and jobs');
});

test('variant B: regression snapshot of the default scenario', () => {
  const o = runB();
  near(last(o.Y), 8.77, 0.03, 'GDP 2050');
  near(max(o.A), 0.065, 0.002, 'peak unemployment');
  near(last(o.wc), 1.67, 0.02, 'cognitive wage');
  near(last(o.wp), 3.15, 0.03, 'physical wage');
  near(last(o.wh), 8.09, 0.05, 'wage for work with people');
  near(last(o.ls), 0.427, 0.01, 'wage share');
  near(last(runB({ ...SWITCH.ppl, ...SWITCH.inv }).Y), 20.68, 0.05, 'GDP 2050 without work with people and without machine costs');
  near(last(runB(SWITCH.inv).Y), 8.87, 0.03, 'GDP 2050 without machine costs');
});

test('variant A: the wage share and the wages by kind of work are reported too', () => {
  const o = run();
  near(o.ls[0], 0.58 * (1 - o.A[0]), 1e-9);
  assert.ok(last(o.ls) < o.ls[0]);
  assert.deepEqual(o.wc, o.om);
  assert.deepEqual(o.wp, o.om);
  assert.deepEqual(o.uc, o.A);
});

// ---------- Work with people ----------
test('work with people: customers leave only the accepted share to machines', () => {
  const p = defaultParams();
  for (const o of [run(), runB()]) {
    o.t.forEach((_, i) => {
      near(o.Fh[i], p.hacc * o.F[i], EPS);
      assert.ok(o.Uh[i] <= o.Fh[i] + EPS, 'adoption stays below acceptance × capability');
      if (i) assert.ok(o.Uh[i] >= o.Uh[i - 1] - EPS);
    });
    assert.equal(o.Uh[0], 0);
    assert.ok(last(o.Uh) > 0.15);
  }
  assert.ok(last(run({ tauH: 20 }).Uh) < last(run().Uh), 'a longer delay slows it');
  assert.ok(all(run({ hacc: 0 }).Uh, (v) => v === 0));
  assert.ok(last(run({ hacc: 1 }).Uh) > 0.8);
});

test('work with people: the more work stays human, the lower unemployment and the smaller the gain in output', () => {
  const none = run(SWITCH.ppl), def = run(), many = run({ hsh: 0.5 }), given = run({ hacc: 1 });
  assert.ok(max(many.A) < max(def.A) && max(def.A) < max(none.A), 'unemployment');
  assert.ok(last(many.Y) < last(def.Y) && last(def.Y) < last(none.Y), 'output in variant A');
  assert.ok(max(given.A) > max(def.A) + 0.1, 'if customers accept machines, it is replaced like other work');
  near(run().ls[0], 0.58, 1e-9, 'the wage share today does not depend on the split');
});

test('work with people: in variant B it becomes the bottleneck and the best-paid work', () => {
  const none = runB(SWITCH.ppl), def = runB(), given = runB({ hacc: 1 });
  assert.ok(last(def.Y) < last(none.Y) / 2 && last(given.Y) > 2 * last(def.Y), 'what stays human limits output');
  assert.ok(last(def.ls) > last(none.ls) + 0.2, 'and keeps the wage share up');
  assert.ok(last(def.wh) > 2 * last(def.wp), 'its wage rises most');
  assert.ok(max(def.uh) > 0.02, 'people who move there take time to find a job');
  assert.ok(all(def.wh, (w) => w >= defaultParams().wfl - EPS));
});

// ---------- Cost of machines ----------
test('cost of machines: unit costs fall every year at the chosen rate', () => {
  const p = defaultParams();
  for (const o of [run(), runB()]) {
    near(o.cc[0], p.kc0, EPS);
    near(o.cr[0], p.kr0, EPS);
    near(o.cc[at(o, 2037)], p.kc0 * Math.pow(1 - p.kcf, 10), 1e-9);
    near(o.cr[at(o, 2037)], p.kr0 * Math.pow(1 - p.krf, 10), 1e-9);
    assert.equal(o.Mc[0], 0, 'only spending above today is counted');
    assert.ok(all(o.Mc, (v) => v >= 0) && o.Mi.every((v, i) => v >= -EPS && v <= o.Mc[i] + EPS), 'the imported part is part of the spending');
    assert.ok(max(o.Mc) > 0.003);
  }
});

test('cost of machines: switched off, machines are free and nothing else changes its meaning', () => {
  for (const f of [run, runB]) {
    const off = f(SWITCH.inv);
    assert.ok(all(off.Mc, (v) => v === 0) && all(off.Mi, (v) => v === 0));
    assert.deepEqual(f({ ...SWITCH.inv, kcf: 0, krf: 0, krimp: 0 }).Y, off.Y, 'without costs their decline and import share do not matter');
  }
});

test('cost of machines: replacement only pays below the wage', () => {
  const off = runF(SWITCH.inv), def = runF(), dear = runF({ kr0: 1.5 });
  assert.ok(def.Ur[at(def, 2035)] < off.Ur[at(off, 2035)] && dear.Ur[at(dear, 2035)] < def.Ur[at(def, 2035)] / 2, 'expensive robots come later');
  assert.ok(all(runF({ kr0: 2, krf: 0 }).Ur, (v) => v === 0), 'a robot that stays dearer than a person replaces nobody');
  const noAi = runF({ kc0: 1, kcf: 0 });
  near(last(noAi.U), 0.03, 1e-9, 'AI at the price of the wage replaces nobody');
  assert.ok(noAi.brake.includes('cost'), 'and the brake is reported');
  assert.ok(max(runF({ kc0: 1, kcf: 0, fspeed: 1, lrate: 0, ...SWITCH.rob }).X) < 1e-9, 'the same costs apply abroad, so no exports are lost');
});

test('cost of machines: slower cost declines mean more spending, less income and more imports', () => {
  for (const f of [runF, runBF]) {
    const def = f(), slow = f({ kcf: 0.1, krf: 0.04 });
    assert.ok(last(slow.Mc) > 2 * last(def.Mc), 'spending');
    assert.ok(last(slow.NI) < last(def.NI) && last(slow.Y) < last(def.Y), 'income and output');
    assert.ok(last(slow.Mi) > last(def.Mi), 'imports');
  }
  assert.ok(last(runBF({ kcf: 0.1, krf: 0.04 }).Mc) > 0.05, 'in variant B this ties up several per cent of GDP');
});

test('cost of machines: the imported part lowers national income, the rest is demand at home', () => {
  const home = runF({ krimp: 0, kdomT: 1, kdom: 1, kleak: 0 }), abroad = runF({ krimp: 1, kdomT: 0, kdom: 0 });
  assert.ok(all(home.Mi, (v) => Math.abs(v) < EPS));
  abroad.Mi.forEach((v, i) => near(v, abroad.Mc[i], 1e-9));
  const a = runF({ krimp: 0 }), b = runF({ krimp: 1 });
  assert.ok(max(a.G) < max(b.G), 'robots built at home fill part of the demand gap');
  assert.ok(last(a.NI) > last(b.NI));
});

test('cost of machines: in variant B firms buy machines only while one more pays for itself', () => {
  const cheap = runBF(), dear = runBF({ kcf: 0, krf: 0 });
  assert.ok(last(dear.Y) < last(cheap.Y) * 0.8, 'machines that stay expensive stay scarce');
  assert.ok(last(dear.Mc) > last(cheap.Mc));
  // profits never turn negative, even when today's machines cost more than they bring
  for (const o of [runF({ kc0: 1, kcf: -0.2 }), runBF({ kc0: 1, kcf: -0.2 })]) assert.ok(all(o.Lv, (v) => v >= 0) && all(o.Y, Number.isFinite));
});

// ---------- Investment in data centres and robots ----------
test('investment: capacity follows from investment, cost and lifetime', () => {
  const p = defaultParams();
  for (const o of [run(), runB()]) {
    near(o.Kw[0], p.C0, EPS);
    near(o.Kb[0], p.Cr0, EPS);
    near(o.Ic[0], p.ic0, 1e-9, 'investment starts at the share of today');
    near(o.Ir[0], p.ir0, 1e-9);
    // one step by hand: capacity bought at the price of the day, less what wears out
    const price = p.kc0 * 0.58 * 0.55 * (1 - p.hsh) * 5;
    near(o.Kw[1], p.C0 + (p.ic0 / price - p.C0 / 5) * DT, 1e-9, 'first step of computing capacity');
    assert.ok(all(o.Ic, (v) => v <= p.icm * 1.25 && v >= 0) && all(o.Ir, (v) => v <= p.irm * 1.25 && v >= 0), 'investment stays near its ceiling at most');
    o.C.forEach((c, i) => near(c, Math.min(1, o.Kw[i]), EPS));
    o.Cr.forEach((c, i) => near(c, Math.min(1, o.Kb[i]), EPS));
    assert.ok(last(o.Kw) > 100, 'falling costs turn a constant share of GDP into fast growing capacity');
  }
});

test('investment: it can at most double within a year and stops at its ceiling', () => {
  const o = run();
  for (let i = 10; i < o.t.length; i++) assert.ok(o.Ic[i] * o.Y[i] <= 2 * o.Ic[i - 10] * o.Y[i - 10] * 1.02 + 1e-9, 'computing at ' + i);
  near(o.Ic[at(o, 2029)] * o.Y[at(o, 2029)] / o.Y[at(o, 2029) - 1], defaultParams().icm, 1e-9, 'the ceiling is reached within about a year');
  assert.ok(o.Ir[at(o, 2028)] > 1.8 * o.Ir[0] && o.Ir[at(o, 2028)] < 2.1 * o.Ir[0], 'robots double in the first year');
  const low = run({ ic0: 0.03, icm: 0.005 });
  assert.ok(low.Ic[0] <= 0.005 + EPS, 'a ceiling below the share of today applies at once');
});

test('investment: higher ceilings bring capacity earlier, and robots are not built beyond what they can do', () => {
  const first = (o, k) => o.t[o[k].findIndex((v) => v >= 1)];
  assert.ok(first(run({ icm: 0.04 }), 'Kw') < first(run(), 'Kw') && first(run(), 'Kw') < first(run({ icm: 0.005 }), 'Kw'));
  const few = run({ irm: 0.005 }), def = run(), many = run({ irm: 0.05 });
  assert.ok(few.Ur[at(def, 2040)] < def.Ur[at(def, 2040)] / 2, 'little investment, few robots');
  assert.ok(many.Ur[at(def, 2040)] >= def.Ur[at(def, 2040)]);
  assert.ok(all(def.Kb, (v, i) => v <= Math.max(def.Fr[i], 0.02) + 0.02), 'in variant A capacity follows capability');
  assert.ok(last(def.Ir) < defaultParams().irm / 2, 'once the robots are there, only replacement is bought');
  assert.ok(last(runB().Kb) > 2, 'in variant B more robots are built as long as they pay');
  assert.ok(last(runB({ irm: 0.005 }).Y) < last(runB().Y) / 2, 'and investment in robots limits output');
});

test('investment: slow cost declines leave capacity small', () => {
  for (const f of [run, runB]) {
    const def = f(), slow = f({ kcf: 0.1, krf: 0.04 });
    assert.ok(last(slow.Kw) < last(def.Kw) / 20 && last(slow.Kb) < last(def.Kb));
    assert.ok(last(slow.Y) < last(def.Y) && last(slow.Ur) < last(def.Ur));
  }
  assert.ok(last(runB({ kcf: 0.1, krf: 0.04 }).Y) < last(runB().Y) / 2);
});

test('investment: domestic data centres follow from the investment at home', () => {
  const p = defaultParams();
  const o = run();
  near(o.Ks[0], p.kdom, 1e-9, 'starts at the share of today');
  near(last(o.Ks), p.idc / p.icm, 0.005, 'and settles at the ratio of domestic to total investment');
  assert.ok(all(o.Ks, (v) => v >= 0 && v <= 1));
  near(last(run({ idc: 0.01 }).Ks), 0.5, 0.01);
  near(last(run({ idc: 0.03 }).Ks), 1, 1e-6, 'never more than everything');
  assert.ok(all(run({ idc: 0 }).Ks, (v, i, a) => i === 0 || v < a[i - 1]), 'without investment the domestic share wears out');
  const home = run({ idc: 0.02 });
  assert.ok(last(home.NI) > last(o.NI) && last(home.Mi) < last(o.Mi) && last(home.fo) < last(o.fo), 'more at home, less abroad');
  near(run(SWITCH.nat).fo[100], run(SWITCH.nat).fo[0], 1e-9, 'with the outflow mechanism off the share stays at the value of today');
});

test('investment: switched off, or without machine costs, capacity grows at the fixed rates', () => {
  const p = defaultParams();
  for (const off of [SWITCH.capx, SWITCH.inv]) {
    const o = run(off);
    near(o.Kw[at(o, 2030)], p.C0 * Math.pow(1 + p.g, 3), 1e-9);
    near(o.Kb[at(o, 2030)], p.Cr0 * Math.pow(1 + p.gr, 3), 1e-9);
    assert.ok(all(o.Ic, (v) => v === 0) && all(o.Ir, (v) => v === 0));
    near(o.Ks[60], p.kdomT - (p.kdomT - p.kdom) * 0.5, 1e-9, 'and the domestic share approaches its target');
  }
  assert.deepEqual(run({ ...SWITCH.capx, ic0: 0.03, icm: 0.1, ir0: 0.01, irm: 0.1, idc: 0.03 }), run(SWITCH.capx), 'its controls then have no effect');
  assert.ok(last(run({ kc0: 0 }).Ir) > 0 && all(run({ kc0: 0 }).Ic, (v) => v === 0), 'each kind of machine on its own');
});

test('investment: spending on machines is the investment above the level of today', () => {
  const p = defaultParams();
  const o = run();
  o.t.forEach((_, i) => near(o.Mc[i] * o.Y[i], Math.max(0, o.Ic[i] * o.Y[i] - p.ic0 * o.Yt[i]) + Math.max(0, o.Ir[i] * o.Y[i] - p.ir0 * o.Yt[i]), 1e-9));
  assert.ok(max(o.Mc) > 0.02);
});

// ---------- Saturation and demand abroad ----------
const runDB = (over = {}) => runD({ vb: 1, ...over });

test('saturation: goods consumption stays below the limit, and what could be afforded beyond it is not bought', () => {
  for (const f of [runD, runDB]) {
    const o = f();
    assert.ok(all(o.cg, (v, i) => v <= o.cw[i] + EPS && v < 4), 'bought is at most what could be afforded and below the limit');
    assert.ok(last(o.cw) > last(o.cg) + 0.05 && last(o.un) > 0.03);
    assert.ok(last(f({ cmax: 2 }).cg) < 2 && last(f({ cmax: 2 }).Y) < last(o.Y) && last(o.Y) < last(f({ cmax: 8 }).Y), 'a higher limit means more output');
    assert.ok(max(o.G) > max(f(SWITCH.sat).G) && last(o.Y) < last(f(SWITCH.sat).Y), 'what nobody wants is not produced');
    const off = f(SWITCH.sat);
    assert.deepEqual(off.cg, off.cw);
    assert.ok(all(off.un, (v) => v === 0) && all(off.lz, (v) => v === 0));
  }
  near(last(runD().cg), 1.53, 0.01, 'variant A');
  near(last(runDB().cg), 2.06, 0.02, 'variant B');
});

test('saturation: unspent income buys work done by people, becomes free time or is saved', () => {
  for (const f of [runD, runDB]) {
    assert.ok(last(f({ sppl: 1 }).Y) > last(f().Y) && last(f().Y) > last(f({ sppl: 0 }).Y), 'what buys work done by people is demand');
    assert.ok(all(f({ sfree: 0 }).lz, (v) => v === 0));
    assert.ok(all(f({ sppl: 1, sfree: 1 }).lz, (v) => v === 0), 'free time can only take what is not spent on work done by people');
    const o = f({ sppl: 0, sfree: 1 });
    assert.ok(all(o.lz, (v, i) => v <= 0.5 + EPS && (i === 0 || v >= o.lz[i - 1])), 'working time falls step by step, by half at most');
    assert.ok(last(f({ sfree: 0.6 }).lz) > last(f().lz));
  }
  near(last(runD().lz), 0.108, 0.005, 'variant A');
  near(last(runDB({ sfree: 0.6 }).lz), 0.5, EPS, 'variant B reaches the ceiling');
  assert.ok(last(runD({ sfree: 0.6 }).A) < last(runD({ sfree: 0 }).A) - 0.05, 'variant A: shorter hours spread the work over more people');
  assert.ok(last(runDB({ sfree: 0.6 }).wh) > last(runDB({ sfree: 0 }).wh) && max(runDB({ sfree: 0.6 }).G) < max(runDB({ sfree: 0 }).G), 'variant B: scarcer work is paid better, and less output is left unsold');
  assert.ok(all(runDB().A, (v) => v >= 0) && all(runDB().uc, (v) => v >= 0), 'free time is not unemployment');
});

test('demand abroad: other countries buy extra exports only as far as they grow themselves', () => {
  for (const f of [runD, runDB]) {
    assert.ok(all(f(SWITCH.xdem).xu, (v) => v === 0), 'switched off, every export finds a buyer');
    const y = [0, 0.5, 1, 1.5].map((xabs) => last(f({ xabs }).Y));
    assert.ok(y[0] < y[1] && y[1] < y[2] && y[2] <= y[3], 'the more other countries buy, the higher output');
    assert.ok(last(f({ xabs: 0 }).xu) > last(f({ xabs: 0.5 }).xu) && last(f({ xabs: 0.5 }).xu) > last(f().xu) && last(f().xu) > 0);
    assert.ok(max(f({ xabs: 0.5 }).G) > max(f().G), 'unsold exports widen the demand gap');
    assert.ok(all(f(SWITCH.sat).xu, (v) => v < 1e-3), 'without saturation abroad a world that grows as fast buys everything');
    assert.ok(last(f({ ...SWITCH.sat, xabs: 0.5 }).xu) > 0.1);
    assert.ok(last(f({ fspeed: 3 }).xu) > last(f().xu), 'markets that convert more slowly buy less');
  }
  near(last(runD().xu), 0.044, 0.003, 'variant A');
  near(last(runDB().xu), 0.104, 0.005, 'variant B');
});

test('regression: key results with saturation and demand abroad at their starting values', () => {
  const a = runD(), b = runDB();
  near(last(a.Y), 1.943, 0.01, 'A: GDP');
  near(last(a.NI), 1.894, 0.01, 'A: national income');
  near(max(a.A), 0.17, 0.002, 'A: peak unemployment');
  near(max(a.G), 0.233, 0.003, 'A: largest demand gap');
  near(last(a.Dt), 0.627, 0.01, 'A: public debt');
  near(last(b.Y), 2.58, 0.02, 'B: GDP');
  near(last(b.NI), 2.486, 0.02, 'B: national income');
  near(max(b.A), 0.065, 0.002, 'B: peak unemployment');
  near(max(b.G), 0.35, 0.005, 'B: largest demand gap');
  near(last(b.lz), 0.368, 0.005, 'B: working time given up');
  near(last(b.wc), 1.59, 0.02, 'B: cognitive wage');
  near(last(b.wh), 2.56, 0.03, 'B: wage for work with people');
  near(last(b.ls), 0.362, 0.005, 'B: wage share');
});
