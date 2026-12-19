// SPDX-License-Identifier: AGPL-3.0-or-later
// Tests of the control definitions, scenarios and switches.
const test = require('node:test');
const assert = require('node:assert/strict');
const { CTL, PRESETS, POLICY, SWITCH, ONLY, defaultParams } = require('../js/config.js');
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
    // the investment mechanism has no control that could switch it off, so it uses a flag of its own
    for (const id of Object.keys(off)) assert.ok(groups.get(group).includes(id) || (group === 'capx' && id === 'ivon'), `${group}: ${id}`);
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
    assert.ok(v === 0 || v === 1, key);
  }
  const onlyB = CTL.filter(([k]) => ONLY[k] === 1).flatMap(([, list]) => list.map((c) => c[0]));
  assert.deepEqual(onlyB, ['sig', 'wfl', 'mob', 'xmob']);
  for (const id of onlyB) assert.ok(!LEVERS.includes(id), id);
  assert.equal(defaultParams().vb, undefined, 'variant A is the default');
});
