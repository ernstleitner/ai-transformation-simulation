// SPDX-License-Identifier: AGPL-3.0-or-later
// Browser tests of the page. They need Playwright with Chromium: npm install && npx playwright install chromium.
// Run with: npm run test:e2e
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { CTL, SWITCH, PRESETS, POLICY, ONLY, UNUSED, DEFC } = require('../../js/config.js');
const { I18N } = require('../../js/i18n.js');

let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { /* reported as skipped below */ }
const URL = 'file://' + path.join(__dirname, '..', '..', 'index.html');
const opts = { skip: chromium ? false : 'Playwright is not installed' };

let browser;
test.before(async () => { if (chromium) browser = await chromium.launch(); });
test.after(async () => { if (browser) await browser.close(); });

// The page starts in variant C. Most tests below were written for variant A and choose it first (variant = 0).
async function open(hash = 'en', context = {}, variant = 0) {
  const ctx = await browser.newContext({ viewport: { width: 1300, height: 900 }, ...context });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL + (hash ? '#' + hash : ''));
  if (variant !== 2) await page.click('#variant' + variant);
  return { page, errors, close: () => ctx.close() };
}
const tiles = (page) => page.$$eval('.tile', (els) => els.map((e) => e.innerText.replace(/\n+/g, ' | ')));
const setRange = (page, id, v) => page.$eval('#' + id, (e, val) => { e.value = val; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);

for (const lang of ['de', 'en']) {
  test(`${lang}: the page renders without errors`, opts, async () => {
    const { page, errors, close } = await open(lang);
    const T = I18N[lang];
    assert.equal(await page.getAttribute('html', 'lang'), lang);
    assert.equal(await page.title(), 'AI Transformation Simulation');
    assert.equal(await page.innerText('h1'), 'AI Transformation Simulation');
    assert.equal(await page.innerText('header .tag'), T.tagline);
    assert.equal((await tiles(page)).length, 25);
    assert.equal(await page.locator('.plot svg:visible').count(), 9);
    assert.equal(await page.locator('#tbl tr').count(), 25);
    assert.equal(await page.locator('#tbl th').count(), T.cols.length);
    assert.equal(await page.locator('.model li').count(), 38);
    assert.equal(await page.locator('.grp').count(), CTL.length);
    assert.equal(await page.locator('.sw').count(), Object.keys(SWITCH).length);
    assert.equal(await page.locator('input[type=range]').count(), CTL.reduce((s, [, l]) => s + l.length, 0));
    const text = await page.innerText('body');
    assert.ok(!/undefined|NaN/.test(text), 'no undefined or NaN on the page');
    assert.deepEqual(errors, []);
    await close();
  });

  test(`${lang}: every mechanism has an explanation behind its info button`, opts, async () => {
    const { page, errors, close } = await open(lang);
    for (const [key] of CTL) {
      const [name, what, why] = I18N[lang].groups[key];
      await page.click('#variant' + (ONLY[key] ? ONLY[key][0] : 0)); // a group that is not part of every variant is only shown where it belongs
      const btn = page.locator('#info_' + key), panel = page.locator('#infob_' + key);
      assert.equal(await panel.isVisible(), false, key);
      assert.equal(await btn.getAttribute('aria-label'), I18N[lang].infoBtn(name));
      await btn.click();
      assert.equal(await btn.getAttribute('aria-expanded'), 'true');
      const txt = await panel.innerText();
      assert.ok(txt.includes(what) && txt.includes(why), key);
      await btn.click();
      assert.equal(await panel.isVisible(), false, key);
    }
    assert.deepEqual(errors, []);
    await close();
  });
}

test('language: switching keeps slider values and switches, and is remembered', opts, async () => {
  const { page, errors, close } = await open('de');
  await setRange(page, 'tauP', 5);
  await page.click('#sw_rob');
  const before = await tiles(page);
  await page.click('.lang button[data-lang=en]');
  assert.equal(await page.getAttribute('html', 'lang'), 'en');
  assert.equal(await page.inputValue('#tauP'), '5');
  assert.equal(await page.isChecked('#sw_rob'), false);
  assert.equal(await page.innerText('label[for=tauP]'), I18N.en.ctl.tauP[0]);
  assert.equal(await page.getAttribute('.lang button[data-lang=en]', 'aria-pressed'), 'true');
  assert.ok(page.url().endsWith('#en'));
  const after = await tiles(page);
  assert.notDeepEqual(after, before);
  assert.ok(after[2].includes(I18N.en.tiles.physOff));
  // the same numbers in both languages, apart from the number style
  const digits = (s) => s.replace(/[^\d]/g, '');
  assert.equal(digits(after[5]), digits(before[5]));
  await page.goto(URL); // no hash: the stored choice applies
  await page.reload();
  assert.equal(await page.getAttribute('html', 'lang'), 'en');
  assert.deepEqual(errors, []);
  await close();
});

test('language: follows the browser language when nothing else is set', opts, async () => {
  for (const [locale, lang] of [['de-AT', 'de'], ['fr-FR', 'en']]) {
    const { page, close } = await open('', { locale });
    assert.equal(await page.getAttribute('html', 'lang'), lang);
    await close();
  }
});

test('number style: German uses a comma and a space before the percent sign', opts, async () => {
  const de = await open('de'), en = await open('en');
  assert.equal(await de.page.innerText('#F0_o'), '40 %');
  assert.equal(await en.page.innerText('#F0_o'), '40%');
  assert.match((await tiles(de.page))[5], /\d,\d %/);
  assert.match((await tiles(en.page))[5], /\d\.\d%/);
  assert.equal(await en.page.innerText('#half_o'), 'every year');
  assert.equal(await de.page.innerText('#tauP_o'), '3 Jahre');
  await de.close(); await en.close();
});

test('controls: moving a slider recalculates, reset restores everything', opts, async () => {
  const { page, errors, close } = await open('en');
  const start = await tiles(page);
  await setRange(page, 'beta', 2);
  assert.equal(await page.innerText('#beta_o'), '2');
  assert.notDeepEqual(await tiles(page), start);
  await page.click('#sw_pol');
  await page.click('#reset');
  assert.deepEqual(await tiles(page), start);
  assert.equal(await page.isChecked('#sw_pol'), true);
  assert.deepEqual(errors, []);
  await close();
});

test('controls: scenarios set the capability sliders and mark the active one', opts, async () => {
  const { page, close } = await open('en');
  assert.equal(await page.getAttribute('#preset0', 'aria-pressed'), 'true');
  for (let i = 0; i < PRESETS.length; i++) {
    await page.click('#preset' + i);
    for (const [id, v] of Object.entries(PRESETS[i][1])) assert.equal(+(await page.inputValue('#' + id)), v);
    for (let k = 0; k < PRESETS.length; k++) assert.equal(await page.getAttribute('#preset' + k, 'aria-pressed'), String(k === i));
  }
  await close();
});

test('switches: turning a mechanism off collapses it, hides its chart and changes the result', opts, async () => {
  const { page, errors, close } = await open('en');
  assert.equal(await page.locator('.card:visible').count(), 9);
  for (const [key, chartId] of [['rob', 'cR'], ['exp', 'c7'], ['cons', 'c9']]) {
    await page.click('#sw_' + key);
    assert.equal(await page.locator('#' + chartId).isVisible(), false, key);
    assert.equal(await page.locator(`#info_${key}`).isEnabled(), true, 'the explanation stays available');
    await page.click('#sw_' + key);
    assert.equal(await page.locator('#' + chartId).isVisible(), true, key);
    assert.equal(await page.locator(`#sw_${key}`).evaluate((e) => !e.closest('.grp').querySelector('.grp-b').hidden), true, 'opens when switched on');
  }
  const start = await tiles(page);
  for (const key of Object.keys(SWITCH)) if (!ONLY[key] || ONLY[key].includes(0)) await page.click('#sw_' + key);
  const off = await tiles(page);
  assert.notDeepEqual(off, start);
  assert.ok(off.filter((t) => t.includes('| off |')).length >= 4);
  assert.equal(await page.locator('.card:visible').count(), 6);
  assert.ok(!/undefined|NaN/.test(await page.innerText('body')));
  assert.deepEqual(errors, []);
  await close();
});

test('policy scenarios: the buttons set the levers, switch everything on and mark the active one', opts, async () => {
  const { page, errors, close } = await open('en');
  assert.equal(await page.innerText('#policies .plabel'), I18N.en.policyLabel);
  const start = await tiles(page);
  await page.click('#sw_levy');
  for (let i = 0; i < POLICY.length; i++) {
    await page.click('#policy' + i);
    assert.equal(await page.innerText('#policy' + i), I18N.en.policy[POLICY[i][0]][0]);
    for (const [id, v] of Object.entries(POLICY[i][1])) assert.equal(+(await page.inputValue('#' + id)), v);
    for (let k = 0; k < POLICY.length; k++) assert.equal(await page.getAttribute('#policy' + k, 'aria-pressed'), String(k === i));
    assert.equal(await page.isChecked('#sw_levy'), true);
    assert.equal(await page.getAttribute('#preset0', 'aria-pressed'), 'true', 'capability stays');
  }
  const t = await tiles(page);
  assert.match(t[5], /3\.3%/);
  await page.click('#sw_hours');
  assert.equal(await page.getAttribute('#policy1', 'aria-pressed'), 'false', 'a switched-off mechanism is no longer the scenario');
  await page.click('#reset');
  assert.deepEqual(await tiles(page), start);
  assert.equal(await page.getAttribute('#policy0', 'aria-pressed'), 'false');
  assert.deepEqual(errors, []);
  await close();
});

test('profit outflow: national income is shown next to GDP, and the switch freezes the foreign share', opts, async () => {
  const { page, errors, close } = await open('en');
  const L = I18N.en.tiles;
  let t = await tiles(page);
  assert.ok(t[19].startsWith(L.out + ' | '), t[19]);
  assert.ok(t[24].startsWith(L.ni + ' | +'), t[24]);
  const ni = t[24];
  assert.equal(await page.locator('#c5 svg path[fill=none]').count(), 3, 'trend, GDP and national income');
  await page.click('#sw_nat');
  t = await tiles(page);
  assert.ok(t[19].includes('| off |') && t[19].includes('50%'), t[19]);
  assert.notEqual(t[24], ni, 'national income changes');
  assert.equal(await page.locator('#tbl th').nth(27).textContent(), I18N.en.cols[27]);
  assert.deepEqual(errors, []);
  await close();
});

test('saturation and demand abroad: the tile shows consumption, free time and unsold exports, and both can be switched off', opts, async () => {
  const { page, errors, close } = await open('en');
  const L = I18N.en.tiles;
  let t = (await tiles(page))[22];
  assert.ok(t.startsWith(L.sat + ' | 1.53×'), t);
  assert.match(t, /exports without buyers 4\.4% of GDP/);
  const gdp = (await tiles(page))[23];
  await page.click('#sw_xdem');
  assert.match((await tiles(page))[22], /exports without buyers 0\.0% of GDP/);
  await page.click('#sw_sat');
  t = (await tiles(page))[22];
  assert.ok(t.includes('| off |') && t.includes(L.satOff('0.0%')), t);
  assert.notEqual((await tiles(page))[23], gdp);
  assert.match((await tiles(page))[23], /\+136%/, 'without both mechanisms the earlier result returns');
  assert.equal(await page.locator('#tbl th').nth(16).textContent(), I18N.en.cols[16]);
  assert.deepEqual(errors, []);
  await close();
});

test('exports: a lead over the export markets is shown as a gain', opts, async () => {
  const { page, errors, close } = await open('en');
  assert.ok((await tiles(page))[14].startsWith(I18N.en.tiles.exp + ' |'));
  assert.match(await page.locator('#c7 svg').textContent(), /−\d/, 'a loss is drawn below zero');
  await setRange(page, 'fspeed', 200);
  await setRange(page, 'fbrake', 100);
  const t = (await tiles(page))[14];
  assert.ok(t.startsWith(I18N.en.tiles.expGain + ' | +'), t);
  const axis = await page.locator('#c7 svg').textContent();
  assert.match(axis, /\+\d/);
  assert.match(await page.locator('#tbl tr:last-child td:nth-child(12)').textContent(), /^\+/);
  await page.hover('#c7');
  assert.ok((await page.locator('#c7 .tip').innerText()).includes('Lead of the private sector'));
  assert.deepEqual(errors, []);
  await close();
});

test('groups: open and close with the header button', opts, async () => {
  const { page, close } = await open('en');
  assert.equal(await page.getAttribute('#grp0', 'aria-expanded'), 'true');
  assert.equal(await page.getAttribute('#grp1', 'aria-expanded'), 'false');
  await page.click('#grp1');
  assert.equal(await page.getAttribute('#grp1', 'aria-expanded'), 'true');
  assert.equal(await page.locator('#tauP').isVisible(), true);
  await page.click('#grp1');
  assert.equal(await page.locator('#tauP').isVisible(), false);
  await close();
});

test('variants: B swaps the groups, tiles and the wage chart, and A comes back unchanged', opts, async () => {
  const { page, errors, close } = await open('en');
  const L = I18N.en.tiles;
  const start = await tiles(page);
  assert.equal(await page.getAttribute('#variant0', 'aria-pressed'), 'true');
  assert.equal(await page.locator('#c10').isVisible(), false);
  assert.equal(await page.locator('#sig').count(), 1);
  assert.equal(await page.locator('#info_prod').isVisible(), false);
  await page.click('#variant1');
  assert.equal(await page.getAttribute('#variant1', 'aria-pressed'), 'true');
  assert.equal(await page.getAttribute('#variant0', 'aria-pressed'), 'false');
  assert.equal(await page.innerText('#vhint'), I18N.en.variants.b[1]);
  assert.equal(await page.locator('#c10').isVisible(), true);
  assert.equal(await page.locator('#info_prod').isVisible(), true);
  for (const key of ['labour', 'newwork', 'hours', 'wage', 'innov']) assert.equal(await page.locator('#info_' + key).isVisible(), false, key);
  assert.equal(await page.locator('#policies').isVisible(), false);
  const b = await tiles(page);
  assert.equal(b.length, 25);
  for (const key of ['wcog', 'wphys', 'lshare', 'grow']) assert.ok(b.some((t) => t.startsWith(L[key] + ' |')), key);
  assert.ok(!b.some((t) => t.startsWith(L.nw + ' |')));
  const box = await page.locator('#c10 svg').boundingBox();
  assert.ok(box.width > 400, 'the wage chart is drawn at full width');
  await page.click('#grp' + CTL.findIndex(([k]) => k === 'prod'));
  await setRange(page, 'sig', 1.5);
  assert.notDeepEqual(await tiles(page), b);
  await page.click('#variant0');
  assert.deepEqual(await tiles(page), start, 'the controls of variant B do not change variant A');
  assert.equal(await page.locator('#policies').isVisible(), true);
  assert.deepEqual(errors, []);
  await close();
});

for (const lang of ['de', 'en']) {
  test(`${lang}: variant C shows its own groups, explanations, tiles and charts`, opts, async () => {
    const { page, errors, close } = await open(lang);
    const T = I18N[lang], L = T.tiles;
    const start = await tiles(page);
    for (const id of ['c11', 'c12']) assert.equal(await page.locator('#' + id).isVisible(), false, id);
    await page.click('#variant2');
    assert.equal(await page.getAttribute('#variant2', 'aria-pressed'), 'true');
    assert.equal(await page.innerText('#vhint'), T.variants.c[1]);
    assert.equal(await page.locator('#policies').isVisible(), false);
    for (const [key] of CTL) assert.equal(await page.locator('#info_' + key).isVisible(), !ONLY[key] || ONLY[key].includes(2), key);
    // controls that variant C does not use are hidden, all others can be reached
    for (const id of UNUSED[2]) assert.equal(await page.locator('#' + id).evaluate((e) => e.closest('.ctl').hidden), true, id);
    assert.equal(await page.locator('#pflex').evaluate((e) => e.closest('.ctl').hidden), false);
    const c = await tiles(page);
    assert.equal(c.length, 29);
    for (const key of ['wcog', 'wphys', 'lshare', 'grow', 'ca', 'price', 'pov', 'fte']) assert.ok(c.some((t) => t.startsWith(L[key] + ' |')), key);
    for (const id of ['c10', 'c11', 'c12']) {
      assert.equal(await page.locator('#' + id).isVisible(), true, id);
      assert.ok((await page.locator('#' + id + ' svg').boundingBox()).width > 400, id);
    }
    assert.equal(await page.locator('#c11').locator('xpath=ancestor::section').locator('h2').innerText(), T.sections.c11[0]);
    // a shared mechanism is explained in the words of variant C
    for (const key of Object.keys(T.groupsC)) {
      await page.click('#info_' + key);
      const txt = await page.locator('#infob_' + key).innerText();
      assert.ok(txt.includes(T.groupsC[key][1]) && txt.includes(T.groupsC[key][2]), key);
    }
    assert.equal(await page.locator('label[for=kfall]').innerText(), T.ctlC.kfall[0]);
    // tooltips of the two charts
    await page.focus('#c11'); await page.keyboard.press('ArrowRight');
    const t11 = await page.locator('#c11 .tip').innerText();
    for (const s of ['Cq', 'Iq', 'Gq', 'NX']) assert.ok(t11.includes(T.series[s]), s);
    await page.focus('#c12'); await page.keyboard.press('ArrowRight');
    assert.ok((await page.locator('#c12 .tip').innerText()).includes(T.series.id));
    // a control and a switch of variant C change the result
    await page.click('#grp' + CTL.findIndex(([k]) => k === 'mkt'));
    await setRange(page, 'pflex', 0);
    const rigid = await tiles(page);
    assert.notDeepEqual(rigid, c);
    await page.click('#sw_cons');
    assert.notDeepEqual(await tiles(page), rigid);
    assert.ok(!/undefined|NaN/.test(await page.innerText('body')), 'no undefined or NaN on the page');
    // back in variant A the texts and results are those of variant A
    await page.click('#reset');
    await page.click('#variant0');
    assert.deepEqual(await tiles(page), start);
    assert.equal(await page.locator('label[for=kfall]').innerText(), T.ctl.kfall[0]);
    assert.equal(await page.locator('#mult').evaluate((e) => e.closest('.ctl').hidden), false);
    assert.equal(await page.locator('#c11').isVisible(), false);
    assert.deepEqual(errors, []);
    await close();
  });
}

for (const v of [0, 1, 2]) {
  test(`explanations: every result box of variant ${'ABC'[v]} has an (i) that opens and closes`, opts, async () => {
    const { page, errors, close } = await open('de', {}, v);
    const T = I18N.de, n = await page.locator('.tile').count();
    assert.equal(await page.locator('.tile .info').count(), n);
    assert.equal(await page.locator('section.card .info').count(), 12);
    const before = await tiles(page);
    const ids = await page.$$eval('.tile .info, section.card:not([hidden]) .info', (els) => els.map((e) => e.id));
    assert.equal(new Set(ids).size, ids.length);
    for (const id of ids) {
      const key = id.slice(3), panel = page.locator('#rib_' + key), btn = page.locator('#' + id);
      assert.equal(await panel.isHidden(), true, key);
      assert.ok((await btn.getAttribute('aria-label')).startsWith('Erklärung: '), key);
      await btn.click();
      assert.equal(await btn.getAttribute('aria-expanded'), 'true');
      assert.equal(await panel.innerText(), (v === 2 && T.infoC[key]) || T.info[key], key);
      await btn.click();
      assert.equal(await panel.isHidden(), true, key);
    }
    assert.deepEqual(await tiles(page), before, 'closed explanations leave the key figures as they were');
    // an open explanation stays open when a control moves, and follows the language
    await page.click('#ri_gdp'); await page.click('#ri_c5');
    await setRange(page, 'trend', 2);
    assert.equal(await page.locator('#rib_gdp').isVisible(), true);
    assert.equal(await page.getAttribute('#ri_gdp', 'aria-expanded'), 'true');
    await page.click('button[data-lang=en]');
    assert.equal(await page.locator('#rib_gdp').innerText(), I18N.en.info.gdp);
    assert.equal(await page.locator('#rib_c5').innerText(), I18N.en.info.c5);
    assert.equal(await page.locator('#rib_c5').isVisible(), true);
    assert.equal(await page.locator('section.card .info').count(), 12, 'no second button after a change of language');
    assert.deepEqual(errors, []);
    await close();
  });
}

test('variants: the page starts in variant C, with its starting values and results', opts, async () => {
  const { page, errors, close } = await open('en', {}, 2);
  assert.equal(await page.getAttribute('#variant2', 'aria-pressed'), 'true');
  assert.equal(await page.getAttribute('#variant0', 'aria-pressed'), 'false');
  assert.equal(await page.innerText('#vhint'), I18N.en.variants.c[1]);
  for (const id in DEFC) assert.equal(+(await page.inputValue('#' + id)), DEFC[id], id);
  for (const id of UNUSED[2]) assert.equal(await page.locator('#' + id).evaluate((e) => e.closest('.ctl').hidden), true, id);
  const start = await tiles(page);
  await page.click('#variant0'); await page.click('#variant2');
  assert.deepEqual(await tiles(page), start, 'coming back from variant A gives the same result');
  assert.ok(!/undefined|NaN/.test(await page.innerText('body')));
  assert.deepEqual(errors, []);
  await close();
});

test('variants: controls with their own starting value in variant C follow the variant unless moved by hand', opts, async () => {
  const { page, errors, close } = await open('en');
  const def = Object.fromEntries(CTL.flatMap(([, list]) => list.map((c) => [c[0], c[4]])));
  const val = (id) => page.locator('#' + id).evaluate((e) => +e.value);
  for (const id of Object.keys(DEFC)) assert.equal(await val(id), def[id], id);
  await page.click('#variant2');
  for (const id of Object.keys(DEFC)) assert.equal(await val(id), DEFC[id], id);
  assert.ok((await page.locator('#kcf_o').innerText()).includes(String(DEFC.kcf)));
  await page.click('#variant1');
  for (const id of Object.keys(DEFC)) assert.equal(await val(id), def[id], id);
  await setRange(page, 'kcf', 40);
  await page.click('#variant2');
  assert.equal(await val('kcf'), 40, 'a value set by hand stays');
  await page.click('#reset');
  assert.equal(await val('kcf'), DEFC.kcf, 'reset gives the starting value of the variant shown');
  await page.click('#variant0');
  assert.equal(await val('kcf'), def.kcf);
  assert.deepEqual(errors, []);
  await close();
});

test('variants: every switch can be turned off in variant C without errors', opts, async () => {
  const { page, errors, close } = await open('en');
  await page.click('#variant2');
  for (const key of Object.keys(SWITCH)) {
    if (ONLY[key] && !ONLY[key].includes(2)) continue;
    await page.click('#sw_' + key);
    assert.ok(!/undefined|NaN|Infinity/.test(await page.innerText('.results')), key);
    await page.click('#sw_' + key);
  }
  assert.deepEqual(errors, []);
  await close();
});

test('charts: the keyboard moves the crosshair and shows a tooltip', opts, async () => {
  const { page, errors, close } = await open('en');
  await page.focus('#c1');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  const tip = page.locator('#c1 .tip');
  assert.equal(await tip.isVisible(), true);
  const txt = await tip.innerText();
  assert.ok(txt.includes(I18N.en.startOf(2028)), txt);
  assert.ok(txt.includes(I18N.en.series.U) && /Brake: /.test(txt));
  await page.keyboard.press('Escape');
  assert.equal(await tip.isVisible(), false);
  await page.hover('#c3');
  assert.equal(await page.locator('#c3 .tip').isVisible(), true);
  assert.deepEqual(errors, []);
  await close();
});

test('layout: works on a phone and in dark mode without horizontal scrolling', opts, async () => {
  for (const context of [{ viewport: { width: 390, height: 800 } }, { colorScheme: 'dark' }]) {
    const { page, errors, close } = await open('de', context);
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(wide <= 1, 'page is wider than the screen by ' + wide);
    assert.equal(await page.locator('.plot svg:visible').count(), 9);
    assert.deepEqual(errors, []);
    await close();
  }
});
