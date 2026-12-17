// SPDX-License-Identifier: AGPL-3.0-or-later
const test = require('node:test');
const assert = require('node:assert/strict');
const { simulate } = require('../js/model.js');
const { defaultParams, PRESETS } = require('../js/config.js');

const EPS = 1e-9;
const run = (over = {}) => simulate({ ...defaultParams(), ...over });
const all = (arr, f) => arr.every(f);

test('alle Zeitreihen sind endlich und gleich lang', () => {
  const o = run();
  const n = o.t.length;
  assert.equal(n, 231);
  for (const [k, v] of Object.entries(o)) {
    const series = Array.isArray(v[0]) ? v : [v];
    for (const s of series) {
      assert.equal(s.length, n, k);
      if (k !== 'brake') assert.ok(all(s, Number.isFinite), k);
    }
  }
});

test('Umsetzung übersteigt weder Fähigkeit noch Rechenkapazität', () => {
  for (const [, vals] of PRESETS) {
    const over = {};
    for (const k in vals) over[k] = k === 'half' ? vals[k] : vals[k] / 100;
    const o = run(over);
    o.U.forEach((u, i) => {
      if (i === 0) return; // der Startwert von 3 % ist vorgegeben
      assert.ok(u <= o.F[i] + EPS, `U>F bei ${o.t[i]}`);
      assert.ok(u <= Math.max(o.C[i], o.U[0]) + 1e-3, `U>C bei ${o.t[i]}`);
    });
  }
});

test('Roboter übersteigen weder ihre Fähigkeit noch die Produktionskapazität', () => {
  const o = run();
  o.Ur.forEach((u, i) => {
    assert.ok(u <= o.Fr[i] + EPS);
    assert.ok(u <= o.Cr[i] + 1e-3);
  });
});

test('Anteile bleiben zwischen 0 und 1', () => {
  const o = run();
  for (const k of ['F', 'C', 'U', 'Fr', 'Cr', 'Ur', 'A', 'qe', 'om']) {
    assert.ok(all(o[k], (v) => v >= -EPS && v <= 1 + EPS), k);
  }
});

test('abgeschaltete Mechanismen bewirken nichts', () => {
  assert.ok(all(run({ Cr0: 0 }).Ur, (v) => v === 0), 'Roboter');
  assert.ok(all(run({ elast: 0 }).X, (v) => Math.abs(v) < EPS), 'Export');
  assert.ok(all(run({ fin: 0 }).S, (v) => v === 0), 'Staatsfonds');
  assert.ok(all(run({ prem: 0 }).om, (v) => Math.abs(v - 1) < EPS), 'Löhne');
  assert.ok(all(run({ mult: 0 }).Yl, (v) => Math.abs(v) < EPS), 'Konsum');
});

test('der Lohnrückgang endet beim Kollektivvertragslohn', () => {
  const p = defaultParams();
  const floor = 1 / (1 + p.prem);
  assert.ok(all(run().om, (v) => v >= floor - EPS));
});

test('der Lohnersatz übersteigt nie den gewollten Wert', () => {
  const p = defaultParams();
  assert.ok(all(run().qe, (v) => v <= p.q + EPS));
});

test('mehr Haushaltsspielraum erlaubt mehr Lohnersatz', () => {
  const tight = Math.min(...run({ defmax: 0.01 }).qe);
  const loose = Math.min(...run({ defmax: 0.05 }).qe);
  assert.ok(loose >= tight);
});

test('ohne Fähigkeitszuwachs bleibt die Umsetzung beim Startwert', () => {
  const o = run({ F0: 0.03, F1: 0.03, Fm: 0.03, F2: 0.03, half: 0 });
  assert.ok(all(o.U, (v) => Math.abs(v - 0.03) < 1e-6));
});

test('jeder Schalter gehört zu einer Gruppe und setzt nur bekannte Regler', () => {
  const { CTL, SWITCH } = require('../js/config.js');
  const groups = new Map(CTL.map(([g, items]) => [g, items.map((i) => i[0])]));
  for (const [group, sw] of Object.entries(SWITCH)) {
    assert.ok(groups.has(group), group);
    for (const id of Object.keys(sw.off)) assert.ok(groups.get(group).includes(id), `${group}: ${id}`);
  }
});

test('alle Mechanismen ausgeschaltet ergibt weiterhin gültige Werte', () => {
  const { SWITCH } = require('../js/config.js');
  const off = Object.assign({}, ...Object.values(SWITCH).map((s) => s.off));
  const o = run(off);
  for (const k of ['U', 'A', 'Y', 'D']) assert.ok(all(o[k], Number.isFinite), k);
  assert.ok(all(o.qe, (v) => Math.abs(v - defaultParams().q) < EPS));
});
