// SPDX-License-Identifier: AGPL-3.0-or-later
// AI Transformation Simulation. See LICENSE and README.md.
// Finds the two policy scenarios in js/config.js (POLICY). Usage: node tools/optimize.js
// Only the levers a government or the social partners can decide are varied, each over the range of its slider.
// All other controls keep their starting values. The search is a coordinate search on the slider grid from several starting points.
const { simulate } = require('../js/model.js');
const { CTL, defaultParams } = require('../js/config.js');

const LEVERS = ['law', 'hmax', 'hthr', 'hcomp', 'theta', 'pol', 'q', 'tax', 'lrate', 'lexp', 'defmax', 'qmin', 'pmin', 'kdomT', 'idc', 'fin', 'fyears', 'fpay', 'gsp'];
const META = {};
for (const [, items] of CTL) for (const [id, min, max, step, def, unit] of items) META[id] = { min, max, step, def, unit };
const grid = (id) => {
  const m = META[id];
  // wage replacement is never searched below today's level: cutting it is not a political option
  return Array.from({ length: Math.round((m.max - m.min) / m.step) + 1 }, (_, k) => +(m.min + k * m.step).toFixed(4)).filter((v) => id !== 'q' || v >= m.def);
};
// slider units -> model parameters
const toParams = (vals) => {
  const p = defaultParams();
  for (const id in vals) p[id] = META[id].unit === '%' ? vals[id] / 100 : vals[id];
  return p;
};
const stats = (vals) => {
  const o = simulate(toParams(vals));
  return { income: o.NI[o.NI.length - 1] - 1, unemployment: Math.max(...o.A) };
};
// Main goal first, the other figure as a tie-break, and a tiny cost for every lever moved away from its starting value,
// so that levers without influence on the goal stay where they are.
const moved = (vals) => LEVERS.filter((id) => vals[id] !== META[id].def).length;
const GOALS = {
  maxni: (vals) => { const s = stats(vals); return s.income - 0.01 * s.unemployment - 1e-5 * moved(vals); },
  minun: (vals) => { const s = stats(vals); return -s.unemployment + 0.001 * s.income - 1e-5 * moved(vals); },
};
function search(goal, seed) {
  let r = seed;
  const rnd = () => (r = (r * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const vals = {};
  for (const id of LEVERS) { const g = grid(id); vals[id] = seed ? g[Math.floor(rnd() * g.length)] : META[id].def; }
  let best = goal(vals);
  for (let changed = true; changed;) {
    changed = false;
    for (const id of LEVERS) for (const c of grid(id)) {
      const old = vals[id];
      vals[id] = c;
      const s = goal(vals);
      if (s > best + 1e-9) { best = s; changed = true; } else vals[id] = old;
    }
  }
  return { vals, score: best };
}
function optimise(goal, starts) {
  let best = null;
  for (let seed = 0; seed < starts; seed++) { const r = search(goal, seed); if (!best || r.score > best.score) best = r; }
  return best;
}
/* node:coverage disable */
if (require.main === module) {
  for (const key of Object.keys(GOALS)) {
    const { vals } = optimise(GOALS[key], 14);
    const s = stats(vals);
    console.log(`['${key}',${JSON.stringify(vals).replace(/"/g, '')}], // national income 2050 ${(s.income * 100).toFixed(0)}%, peak unemployment ${(s.unemployment * 100).toFixed(1)}%`);
  }
}
/* node:coverage enable */
module.exports = { LEVERS, GOALS, grid, stats, search, optimise };
