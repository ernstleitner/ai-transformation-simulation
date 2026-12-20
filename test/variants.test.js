// SPDX-License-Identifier: AGPL-3.0-or-later
// Every control shown in a way of calculating must do something there, and every hidden control must do nothing.
// The model review found sliders without effect in variant B; this test keeps the list in js/config.js (UNUSED) honest.
const test = require('node:test');
const assert = require('node:assert/strict');
const { simulate } = require('../js/model.js');
const { simulateC } = require('../js/modelc.js');
const { CTL, SWITCH, ONLY, UNUSED, defaultParams } = require('../js/config.js');

const run = (v, p) => (v === 2 ? simulateC(p) : simulate({ ...p, vb: v }));
const sig = (o) => JSON.stringify([o.Y, o.NI, o.A, o.Dt, o.U, o.Ur, o.Uh, o.Uf, o.wc, o.S, o.X, o.B, o.qe, o.pen, o.Div, o.G, o.Po, o.h, o.Mi, o.V]);
// several situations, because a control may only matter in some of them (a tight budget, a slump, capacity at fixed rates, ...)
const SITUATIONS = [
  {},
  { defmax: 0, lrate: 0.3, fin: 0.03, fyears: 3, q: 0.8, qmin: 0.3, tax: 0, age: 0.005 },
  { F2: 1, half: 0, pol: 2, theta: 0.03, hmax: 0.3, hthr: 0.02 },
  { eshare: 0.6, fspeed: 2, fbrake: 0.5, cmax: 1.5, pmin: 0.4, tax: 0.6, pjob: 0.05, C0: 0.02, g: 0.2 },
  { ivon: 0 },
  { ...SWITCH.sat, ...SWITCH.xdem, lrate: 0, gsave: 0, kfall: 0, khalf: 1e9, defmax: 0.005, tax: 0, q: 0.8, qmin: 0.2 },
];
const value = (unit, v) => (unit === '%' ? v / 100 : v);

for (const v of [0, 1, 2]) {
  test(`variant ${'ABC'[v]}: every control shown changes the result, every hidden one does not`, () => {
    for (const [g, items] of CTL) {
      if (ONLY[g] && !ONLY[g].includes(v)) continue;
      for (const [id, lo, hi, , , unit] of items) {
        let moved = false;
        for (const bg of SITUATIONS) {
          const base = { ...defaultParams(v), ...bg }, ref = sig(run(v, base));
          if ([lo, hi].some((x) => sig(run(v, { ...base, [id]: value(unit, x) })) !== ref)) { moved = true; break; }
        }
        assert.equal(moved, !UNUSED[v].includes(id), `${id} in variant ${'ABC'[v]}`);
      }
    }
  });

  test(`variant ${'ABC'[v]}: every switch shown changes the result`, () => {
    for (const [g, off] of Object.entries(SWITCH)) {
      if (ONLY[g] && !ONLY[g].includes(v)) continue;
      const moved = SITUATIONS.some((bg) => { const base = { ...defaultParams(v), ...bg }; return sig(run(v, base)) !== sig(run(v, { ...base, ...off })); });
      assert.ok(moved, g);
    }
  });
}
