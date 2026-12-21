// SPDX-License-Identifier: AGPL-3.0-or-later
// Tests of the texts: German and English must be complete and have the same shape.
const test = require('node:test');
const assert = require('node:assert/strict');
const { I18N } = require('../js/i18n.js');
const { CTL, PRESETS, POLICY, ONLY, UNUSED } = require('../js/config.js');

const shape = (v) => {
  if (typeof v === 'function') return 'fn' + v.length;
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]));
  return typeof v;
};
const walk = (v, path, f) => {
  if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], path + '.' + k, f);
  else f(v, path);
};

test('both languages have exactly the same keys, array lengths and function arities', () => {
  assert.deepEqual(Object.keys(I18N).sort(), ['de', 'en']);
  assert.deepEqual(shape(I18N.de), shape(I18N.en));
});

for (const lang of ['de', 'en']) {
  const T = I18N[lang];

  test(`${lang}: every group has a name and both explanations`, () => {
    for (const [key] of CTL) {
      const g = T.groups[key];
      assert.ok(g, key);
      assert.equal(g.length, 3, key);
      assert.ok(g[0].length > 2, key);
      assert.ok(g[1].length > 80, `${key}: what it does`);
      assert.ok(g[2].length > 80, `${key}: why it is in the model`);
    }
    assert.equal(Object.keys(T.groups).length, CTL.length);
  });

  test(`${lang}: every control has a label, every scenario a name`, () => {
    const ids = CTL.flatMap(([, list]) => list.map((c) => c[0]));
    for (const id of ids) {
      assert.ok(T.ctl[id] && T.ctl[id][0], id);
      assert.equal(typeof T.ctl[id][1], 'string', id);
    }
    assert.equal(Object.keys(T.ctl).length, ids.length);
    for (const [key] of PRESETS) assert.ok(T.presets[key], key);
    for (const key of ['a', 'b', 'c']) assert.ok(T.variants[key][0] && T.variants[key][1].length > 80, key);
    assert.equal(Object.keys(T.variants).length, 3);
    for (const [key] of POLICY) assert.ok(T.policy[key][0] && T.policy[key][1], key);
    assert.equal(Object.keys(T.policy).length, POLICY.length);
    assert.equal(new Set(Object.values(T.ctl).map((c) => c[0])).size >= ids.length - 2, true, 'labels are distinct');
  });

  test(`${lang}: every result box has an explanation: all key figures and all charts`, () => {
    const app = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'js', 'app.js'), 'utf8');
    const keys = [...new Set([...app.matchAll(/tile\('(\w+)',L\.(\w+),/g)].map((m) => { assert.equal(m[1], m[2]); return m[1]; }))];
    assert.ok(keys.length >= 34, 'key figures found in js/app.js: ' + keys.length);
    assert.ok(!/tile\(L\./.test(app), 'every key figure is created with its key');
    for (const k of [...keys, ...Object.keys(T.sections)]) {
      assert.ok(typeof T.info[k] === 'string' && T.info[k].length > 60 && /[.“”]$/.test(T.info[k]), k);
      assert.ok(T.tiles[k] || T.sections[k], k);
    }
    assert.equal(Object.keys(T.info).length, keys.length + 12, 'no explanation without a box');
    for (const k of Object.keys(T.infoC)) assert.ok(T.info[k] && T.infoC[k] !== T.info[k] && T.infoC[k].length > 60, k);
    assert.ok(!/undefined|NaN/.test(Object.values(T.info).join(' ')));
  });

  test(`${lang}: brakes, table columns and chart sections are complete`, () => {
    for (const b of ['cost', 'levy', 'compute', 'politics', 'demand', 'immature', 'sectors', 'none']) assert.ok(T.brakes[b], b);
    assert.equal(T.cols.length, 39);
    for (const id of ['c1', 'c2', 'cR', 'c7', 'c3', 'c10', 'c11', 'c12', 'c9', 'c4', 'c6', 'c5']) assert.equal(T.sections[id].length, 3, id);
    assert.equal(Object.keys(T.sections).length, 12);
  });

  test(`${lang}: no text is empty and every text function returns a string`, () => {
    walk(T, lang, (v, path) => {
      if (typeof v === 'function') {
        const s = v(...Array.from({ length: v.length }, () => 2));
        assert.equal(typeof s, 'string', path);
        assert.ok(s.length > 0 && !s.includes('undefined'), path);
      } else if (!/\.ctl\.\w+\.1$/.test(path)) {
        assert.ok(typeof v === 'string' && v.trim().length > 0, path);
      }
    });
  });

  test(`${lang}: singular and plural of years`, () => {
    assert.notEqual(T.years(1, '1'), T.years(2, '2'));
    assert.ok(!/1 (Jahre|years)/.test(T.years(1, '1')));
    assert.ok(!/1 (Jahre|years)/.test(T.every(1, '1')));
  });

  test(`${lang}: the HTML texts are balanced`, () => {
    for (const html of [T.model, T.footer]) {
      for (const tag of ['p', 'ul', 'li', 'code', 'strong', 'sub', 'sup', 'a']) {
        const open = (html.match(new RegExp(`<${tag}[ >]`, 'g')) || []).length;
        const close = (html.match(new RegExp(`</${tag}>`, 'g')) || []).length;
        assert.equal(open, close, tag);
      }
      assert.ok(!/<script|on\w+=/i.test(html));
    }
    assert.equal((T.model.match(/<li>/g) || []).length, 38);
  });

  test(`${lang}: variant C explains in its own words every shared mechanism and control it calculates differently`, () => {
    const ids = CTL.flatMap(([, list]) => list.map((c) => c[0]));
    for (const [key, g] of Object.entries(T.groupsC)) {
      assert.ok(CTL.some(([k]) => k === key) && (!ONLY[key] || ONLY[key].includes(2)) && ONLY[key]?.join() !== '2', key);
      assert.equal(g.length, 3, key);
      assert.ok(g[0].length > 2 && g[1].length > 80 && g[2].length > 80, key);
      assert.notEqual(g[1], T.groups[key][1], key);
    }
    for (const [id, c] of Object.entries(T.ctlC)) {
      assert.ok(ids.includes(id) && !UNUSED[2].includes(id), id);
      assert.ok(c.length === 2 && c[0] && c[1], id);
    }
    // the mechanisms the review found wanting are all re-explained
    for (const key of ['prod', 'hours', 'cons', 'sat', 'pol', 'levy', 'limit', 'div', 'innov', 'nat', 'capx', 'exp', 'xdem']) assert.ok(T.groupsC[key], key);
  });
}

test('number style matches the language', () => {
  assert.ok(/0,5/.test(I18N.de.ctl.beta[1]) && /0\.5/.test(I18N.en.ctl.beta[1]));
  assert.ok(!/\d %/.test(JSON.stringify([I18N.en.ctl, I18N.en.ctlC, I18N.en.groupsC, I18N.en.groups])), 'English writes 40%, not 40 %');
});
