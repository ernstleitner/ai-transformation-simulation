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
  assert.deepEqual(scripts, ['js/model.js', 'js/config.js', 'js/i18n.js', 'js/app.js']);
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
  for (const f of ['js/model.js', 'js/config.js', 'js/i18n.js', 'js/app.js', 'css/style.css', 'tools/assumptions.js']) {
    assert.ok(read(f).slice(0, 200).includes('SPDX-License-Identifier: AGPL-3.0-or-later'), f);
  }
  assert.match(read('LICENSE'), /GNU AFFERO GENERAL PUBLIC LICENSE/);
});
