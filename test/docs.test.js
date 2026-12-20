// SPDX-License-Identifier: AGPL-3.0-or-later
// Tests of the generated documentation and of the static page.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { render, SRC, FIXED, STATUS, FILES } = require('../tools/assumptions.js');
const { CTL } = require('../js/config.js');
const { I18N } = require('../js/i18n.js');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const ids = CTL.flatMap(([, list]) => list.map((c) => c[0]));

test('every control has an origin with a known status and a rationale in both languages', () => {
  for (const id of ids) {
    assert.ok(SRC[id], id);
    assert.ok(STATUS[SRC[id][0]], id);
    assert.ok(SRC[id][1].de && SRC[id][1].en, id);
  }
  assert.deepEqual(Object.keys(SRC).sort(), [...ids].sort(), 'no origin for a control that no longer exists');
  for (const row of FIXED) for (const cell of [row[0], row[1], row[3]]) assert.ok(cell.de && cell.en);
});

for (const lang of ['de', 'en']) {
  test(`${lang}: the committed list of assumptions is up to date`, () => {
    assert.equal(read('docs/' + FILES[lang]), render(lang), 'run: npm run assumptions');
  });

  test(`${lang}: the list contains every control and every group`, () => {
    const md = render(lang);
    for (const id of ids) assert.ok(md.includes('`' + id + '`'), id);
    for (const [key] of CTL) assert.ok(md.includes('## ' + I18N[lang].groups[key][0]), key);
    assert.ok(!md.includes('undefined'));
  });
}

test('index.html loads files that exist, in the right order', () => {
  const html = read('index.html');
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(scripts, ['js/model.js', 'js/modelc.js', 'js/config.js', 'js/i18n.js', 'js/i18nc.js', 'js/app.js']);
  for (const f of [...scripts, 'css/style.css', 'LICENSE']) assert.ok(fs.existsSync(path.join(root, f)), f);
  assert.match(html, /<title>AI Transformation Simulation<\/title>/);
});

test('index.html: every text key and every element the app uses exists', () => {
  const html = read('index.html');
  const app = read('js/app.js');
  for (const m of html.matchAll(/data-i18n(?:-html)?="([^"]+)"/g)) {
    assert.ok(I18N.de[m[1]] && I18N.en[m[1]], m[1]);
  }
  const htmlIds = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  for (const m of app.matchAll(/(?:\$|legend)\('([A-Za-z0-9_]+)'(?=[),])/g)) assert.ok(htmlIds.has(m[1]), `#${m[1]} is used by app.js`);
  for (const id of Object.keys(I18N.en.sections)) assert.ok(htmlIds.has(id), id);
  for (const lang of ['de', 'en']) assert.ok(html.includes(`data-lang="${lang}"`));
});

test('every source file carries the licence identifier', () => {
  for (const f of ['js/model.js', 'js/modelc.js', 'js/config.js', 'js/i18n.js', 'js/i18nc.js', 'js/app.js', 'css/style.css', 'tools/assumptions.js', 'tools/optimize.js']) {
    assert.ok(read(f).slice(0, 200).includes('SPDX-License-Identifier: AGPL-3.0-or-later'), f);
  }
  assert.match(read('LICENSE'), /GNU AFFERO GENERAL PUBLIC LICENSE/);
});

test('the review is documented in both languages with the same findings', () => {
  const en = read('docs/REVIEW.md'), de = read('docs/PRUEFUNG.md');
  const rows = (s) => s.split('\n').filter((l) => /^\| \d+ \|/.test(l));
  assert.equal(rows(en).length, 109);
  assert.equal(rows(de).length, 109);
  const status = (s, words) => rows(s).map((l) => words.indexOf(l.split('|').slice(-2)[0].trim()));
  const se = status(en, ['answered', 'partly', 'open']), sd = status(de, ['beantwortet', 'teilweise', 'offen']);
  assert.ok(se.every((v) => v >= 0));
  assert.deepEqual(se, sd);
  const heads = (s) => s.split('\n').filter((l) => /^#{2,3} /.test(l)).length;
  assert.equal(heads(en), heads(de));
  const count = (k) => se.filter((v) => v === k).length;
  assert.ok(en.includes(`${count(0)} are answered, ${count(1)} partly and ${count(2)} remain open`));
  assert.ok(de.includes(`${count(0)} sind beantwortet, ${count(1)} teilweise, ${count(2)} bleiben offen`));
  // every control named in the review exists
  const { CTL } = require('../js/config.js');
  const ids = new Set(CTL.flatMap(([, list]) => list.map((c) => c[0])));
  for (const doc of [en, de]) for (const m of doc.matchAll(/\(`([a-z]+)`(?:, `([a-z]+)`)?\)/g)) for (const id of m.slice(1).filter(Boolean)) assert.ok(ids.has(id), id);
  for (const f of ['README.md', 'README.de.md']) assert.ok(/docs\/(REVIEW|PRUEFUNG)\.md/.test(read(f)), f);
});

test('the calibration is documented in both languages and matches the defaults', () => {
  const en = read('docs/CALIBRATION.md'), de = read('docs/KALIBRIERUNG.md');
  const { CTL, DEFC } = require('../js/config.js');
  const def = { ...Object.fromEntries(CTL.flatMap(([, list]) => list.map((c) => [c[0], c[4]]))), ...DEFC };
  const rows = (s) => s.split('\n').filter((l) => /^\| `[a-z]+` \|/.test(l)).map((l) => l.split('|').map((c) => c.trim()));
  assert.equal(rows(en).length, 15);
  assert.deepEqual(rows(en).map((r) => r[1]), rows(de).map((r) => r[1]));
  for (const r of rows(en)) assert.equal(parseFloat(r[3]), def[r[1].replace(/`/g, '')], r[1]);
  for (const [, id] of en.matchAll(/`([a-z]+)`/g)) assert.ok(id in def, id);
  const heads = (s) => s.split('\n').filter((l) => /^## /.test(l)).length;
  assert.equal(heads(en), heads(de));
  assert.equal((en.match(/https:/g) || []).length, (de.match(/https:/g) || []).length);
});
