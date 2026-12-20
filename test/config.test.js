// SPDX-License-Identifier: AGPL-3.0-or-later
// Tests of the control definitions, scenarios and switches.
const test = require('node:test');
const assert = require('node:assert/strict');
const { CTL, PRESETS, POLICY, SWITCH, FLAGS, ONLY, UNUSED, DEFC, defaultParams } = require('../js/config.js');
const { LEVERS } = require('../tools/optimize.js');

const items = CTL.flatMap(([, list]) => list);
const byId = new Map(items.map((c) => [c[0], c]));
const onGrid = (v, min, step) => Math.abs((v - min) / step - Math.round((v - min) / step)) < 1e-9;

test('group keys and control ids are unique', () => {
  assert.equal(new Set(CTL.map(([k]) => k)).size, CTL.length);
  assert.equal(byId.size, items.length);
});

test('every control has a valid range, step, default and unit', () => {
  for (const [id, min, max, step, def, unit] of items) {
    assert.ok(min < max, id);
    assert.ok(step > 0, id);
    assert.ok(def >= min && def <= max, `${id}: default outside its range`);
    assert.ok(onGrid(def, min, step), `${id}: default is not reachable with the slider`);
    assert.ok(onGrid(max, min, step), `${id}: maximum is not reachable with the slider`);
    assert.ok(['%', 'J', 'H', ''].includes(unit), id);
  }
});

test('scenarios only set known controls to reachable values', () => {
  assert.equal(new Set(PRESETS.map(([k]) => k)).size, PRESETS.length);
  for (const [key, vals] of PRESETS) {
    for (const [id, v] of Object.entries(vals)) {
      const c = byId.get(id);
      assert.ok(c, `${key}: unknown control ${id}`);
      assert.ok(v >= c[1] && v <= c[2] && onGrid(v, c[1], c[3]), `${key}: ${id}`);
    }
  }
  const first = PRESETS[0][1];
  for (const id in first) assert.equal(first[id], byId.get(id)[4], 'the first scenario is the default');
});

test('policy scenarios set every policy lever, and only those, to reachable values', () => {
  assert.equal(new Set(POLICY.map(([k]) => k)).size, POLICY.length);
  for (const [key, vals] of POLICY) {
    assert.deepEqual(Object.keys(vals).sort(), [...LEVERS].sort(), key);
    for (const [id, v] of Object.entries(vals)) {
      const c = byId.get(id);
      assert.ok(v >= c[1] && v <= c[2] && onGrid(v, c[1], c[3]), `${key}: ${id}`);
    }
  }
  for (const id of PRESETS.flatMap(([, v]) => Object.keys(v))) assert.ok(!LEVERS.includes(id), 'capability is not a policy lever');
});

test('every switch belongs to a group and only sets controls of that group', () => {
  const groups = new Map(CTL.map(([g, list]) => [g, list.map((i) => i[0])]));
  for (const [group, off] of Object.entries(SWITCH)) {
    assert.ok(groups.has(group), group);
    // investment and demand have no control that could switch them off, so they use flags of their own
    for (const id of Object.keys(off)) assert.ok(groups.get(group).includes(id) || FLAGS.includes(id), `${group}: ${id}`);
  }
  assert.deepEqual(FLAGS, ['ivon', 'dmon']);
  for (const f of FLAGS) {
    assert.equal(Object.values(SWITCH).filter((off) => f in off).length, 1, f);
    assert.equal(defaultParams()[f], undefined, f);
  }
});

test('defaultParams converts percentages and includes every control', () => {
  const p = defaultParams();
  assert.equal(p.U0, 0.03);
  for (const [id, , , , def, unit] of items) assert.equal(p[id], unit === '%' ? def / 100 : def, id);
  assert.equal(Object.keys(p).length, items.length + 1);
});

test('variants: groups of one variant exist, and variant B has no policy lever of its own', () => {
  const keys = CTL.map(([k]) => k);
  for (const [key, v] of Object.entries(ONLY)) {
    assert.ok(keys.includes(key), key);
    assert.ok(Array.isArray(v) && v.length > 0 && v.length < 3 && v.every((x) => [0, 1, 2].includes(x)), key);
  }
  const notA = CTL.filter(([k]) => ONLY[k] && !ONLY[k].includes(0)).flatMap(([, list]) => list.map((c) => c[0]));
  assert.deepEqual(notA.slice(0, 4), ['sig', 'wfl', 'mob', 'xmob']);
  for (const id of notA) assert.ok(!LEVERS.includes(id), id);
  const onlyC = CTL.filter(([k]) => ONLY[k] && ONLY[k].join() === '2').map(([k]) => k);
  assert.deepEqual(onlyC, ['mkt', 'wealth', 'lab', 'tec', 'ext', 'gov']);
  for (const k of onlyC) assert.ok(SWITCH[k], 'every mechanism of variant C has a switch: ' + k);
  // controls that a variant does not use exist, belong to a group shown in that variant, and are never policy levers of variant A
  assert.deepEqual(Object.keys(UNUSED), ['0', '1', '2']);
  assert.deepEqual(UNUSED[0], []);
  for (const v of [1, 2]) for (const id of UNUSED[v]) {
    const g = CTL.find(([, list]) => list.some((c) => c[0] === id));
    assert.ok(g && (!ONLY[g[0]] || ONLY[g[0]].includes(v)), `${v}: ${id}`);
  }
  assert.equal(defaultParams().vb, undefined, 'variant A is the default');
});

test('starting values of variant C: valid, reachable, and only variant C gets them', () => {
  const ctl = Object.fromEntries(CTL.flatMap(([, list]) => list.map((c) => [c[0], c])));
  const a = defaultParams(), b = defaultParams(1), c = defaultParams(2);
  assert.deepEqual(a, b);
  for (const [id, v] of Object.entries(DEFC)) {
    const [, lo, hi, step, , unit] = ctl[id];
    assert.ok(v >= lo && v <= hi && Math.abs((v - lo) / step - Math.round((v - lo) / step)) < 1e-9, id);
    assert.ok(!UNUSED[2].includes(id), id + ' is used by variant C');
    assert.equal(c[id], unit === '%' ? v / 100 : v, id);
  }
  for (const id of Object.keys(a)) if (!(id in DEFC)) assert.equal(c[id], a[id], id);
  assert.ok(Object.keys(DEFC).some((id) => c[id] !== a[id]));
});
