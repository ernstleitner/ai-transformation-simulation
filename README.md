# AI Transformation Simulation

*Deutsch: [README.de.md](README.de.md)*

**Try it: https://ernstleitner.github.io/ai-transformation-simulation/**

An interactive model for the question: how fast does AI replace work, and what follows for the labour market, public finances and exports? The starting values are set for Austria. The page is available in English and German.

**The model is not a forecast.** It is a thinking tool that shows how the mechanisms interact. Most starting values are judgement calls without a solid empirical basis. Which ones is stated in the [list of assumptions](docs/ASSUMPTIONS.md).

## Using it

The page needs no server and no installation: open `index.html` in a browser. Every mechanism has a switch and can be opened to adjust it, so you can see what it does on its own. The ⓘ next to each mechanism explains what it does and why it is in the model; the ⓘ in each key figure and chart explains what is shown there and how to read it. Every slider movement recalculates the whole model in the browser; no data is stored or sent anywhere. The language follows the browser and can be changed at the top right (`index.html#en`, `index.html#de`).

Two buttons under “Optimised policy” set the levers that politics can decide (regulation, working hours, taxes, levy, wage replacement, data centres, sovereign wealth fund) to the values that give the highest national income in 2050, or the lowest peak of additional unemployment. All starting values stay as they are, and wage replacement is never searched below today’s level. `node tools/optimize.js` reproduces both sets. They are optima of this model, not recommendations: the model contains neither risk nor the limits of what can be financed on the market.

To host it publicly with GitHub Pages, choose the main branch as the source under “Pages” in the repository settings.

### Three ways of calculating

The buttons at the top of the controls choose between three variants; variant C is selected when the page opens. A and B share the path of adoption, the public budget, demand, exports and the profit outflow.

- **A: Replacement of work.** AI replaces work step by step. Unemployment, new work, working hours, wages and the gain in output each follow from the assumptions of their own mechanism.
- **B: Supply and demand.** AI and robots come on top of human work. Output is produced from tasks done by people or by machines (a production function with constant elasticity of substitution, as in most research models). Machines can become plentiful, so the tasks that still need people limit output. Wages and jobs follow from scarcity, with a wage floor; demand limits what can be sold. New work, working hours, overpayment and innovation need no assumptions of their own here.

- **C: Closed circular flow.** The answer to a [review of the model](docs/REVIEW.md) that found 109 weaknesses in A and B. GDP is what is bought: consumption, investment, public purchases and exports minus imports. Prices, interest, investment and wealth react, so that supply and demand find each other. Households are four groups, wages are agreed and sticky, the labour force reacts, the state is an actor, and the accounts with other countries are kept. Variant C has 37 controls of its own in six additional mechanisms.

With the default values the growth of variants B and C is at or above the upper end of what research considers possible; fourteen values of variant C are researched or calibrated ([calibration](docs/CALIBRATION.md)), the rest are judgement calls. Given the assumptions of published studies, variant C returns their order of magnitude. The optimised policy exists only in variant A. Variants A and B are kept unchanged so that earlier results stay reproducible; their known weaknesses are listed in the review.

## What the model covers

The model advances in steps of a tenth of a year from the start of 2027 to 2050.

| Block | Content |
|---|---|
| AI capability | Share of cognitive work that AI is technically able to do. An input, not a result. |
| Adoption | Follows capability with a delay in three sectors: lightly regulated private sector, regulated industries, public sector. |
| Computing power | Caps total adoption and grows at a fixed rate. |
| Cost of machines | Yearly cost of AI and robots per job replaced, falling every year: replacement only pays below the wage, spending comes out of profits, the imported part lowers national income |
| Investment in data centres and robots | Capacity follows from investment and falling costs instead of fixed growth rates; Austria’s own investment in data centres sets the domestic share of AI services |
| Saturation | Goods consumption is limited to a multiple of today's level; income beyond that buys work done by people, becomes free time or is saved |
| Demand abroad | Other countries buy extra exports only as far as their own economies grow; the rest needs buyers at home |
| Work with people | A third kind of work (advice, leadership, sales, teaching, care): customers leave only part of it to machines, whatever AI could do |
| Robots | Their own capability, coupled to AI, their own production capacity, three areas of physical work. |
| Labour market | Workers displaced from cognitive work, physical work and exports. Extra demand and moves into other work dampen the effect. |
| New work from growth | Growth above trend creates jobs, as far as people still do the work. |
| Shorter working hours | Above an unemployment threshold the remaining work is shared out, with or without wage compensation. |
| Demography | Vacancies and retirements absorb displaced workers. |
| Wages | The premium above collective agreements falls with unemployment; collectively agreed wages stay constant in real terms. |
| Consumption and demand | Additional output needs buyers: households (with a delay), lower prices and the profits spent at home. What finds no buyer is not produced; the demand gap lowers GDP, profits and taxes and slows the changeover. |
| Public budget | Today’s public debt and existing budget gap as the starting point. Lost levies, wage replacement, interest, new revenue from automation profits, a ceiling on the budget gap. |
| Automation levy | An extra levy on automation profits wherever they accrue; it slows the changeover and costs exports. |
| Thinking power and innovation | Computing capacity beyond today’s human cognitive work: every doubling lifts output through new products and markets and speeds up the changeover; bottlenecks in the physical world, exports and jobs in young markets. |
| Profit outflow and national income | The share of automation profits that goes to AI providers abroad falls as AI gets cheaper and domestic data centres are built; national income is GDP minus this outflow plus fund returns. |
| Surpluses to households | Once the state earns more from the changeover than it needs, it covers its existing gap and pays the rest to households. |
| Pensions | Cut after wage replacement and before other spending, down to a subsistence level, when the budget limit binds. |
| Sovereign wealth fund | Debt-financed contributions, a return that depends on worldwide adoption, payouts to the budget. |
| Export competition | Lagging behind faster countries costs exports, GDP and jobs. |
| Political response | Above an unemployment threshold politics brakes; under export pressure it gives way. |

The formulas are on the page under “How the model works” and in `js/model.js` (A and B) and `js/modelc.js` (C).

## What the model cannot do

The first two points and the fourth apply to variants A and B. For variant C see “Limits of variant C” in the [review](docs/REVIEW.md).

- **Prices and wages do not arise from supply and demand.** They follow fixed rules with adjustable controls.
- **Growth is an assumption.** The control “GDP gain per percentage point of adoption” decides whether the changeover can be financed, and it is set much more cautiously than in models such as [GATE](https://epoch.ai/gate) by Epoch AI.
- **There is no risk and no chance.** Recessions, market crashes or political ruptures do not occur.
- **Not included** are the cost of robots compared with wages, the cost of building data centres, the effect of ageing on pensions and trend growth, and immigration as a separate quantity.
- **Several Austrian starting values have not been checked against the original sources.**

## Structure

| File | Content |
|---|---|
| `index.html` | The page |
| `js/model.js` | Variants A and B as a pure function `simulate(p)` |
| `js/modelc.js` | Variant C as a pure function `simulateC(p)` |
| `js/config.js` | All controls with range and starting value, the scenarios and the switches of the mechanisms |
| `js/i18n.js`, `js/i18nc.js` | All texts in German and English, including the explanation of every mechanism; the second file holds the texts of variant C |
| `js/app.js` | Language, controls, key figures, charts, table |
| `css/style.css` | Styling for light and dark colour schemes |
| `docs/ASSUMPTIONS.md`, `docs/ANNAHMEN.md` | Every starting value with status and rationale, generated |
| `docs/REVIEW.md`, `docs/PRUEFUNG.md` | The review of the model: all findings and how variant C answers each |
| `docs/CALIBRATION.md`, `docs/KALIBRIERUNG.md` | Which values of variant C are researched, what the model reproduces, what remains open |
| `tools/assumptions.js` | Generates the lists of assumptions |
| `tools/optimize.js` | Finds the two policy scenarios: highest national income and lowest peak unemployment |
| `test/` | Unit tests; `test/e2e/` browser tests |

## Developing

The page itself has no dependencies. The tests need Node.js 22 or later; the browser tests additionally need Playwright.

```sh
npm test                 # unit tests: model, configuration, texts, documentation
npm run test:coverage    # the same with coverage thresholds
npm install && npx playwright install chromium
npm run test:e2e         # browser tests of the page in both languages
npm run assumptions      # regenerate the lists of assumptions after changing js/config.js or js/i18n.js
```

What the tests cover:

- **Model** (`test/model.test.js`): invariants (adoption never exceeds capability or capacity, shares stay within 0–100%), accounting identities (budget gap, debt, interest, fund assets), the direction of every mechanism, each switch, and a regression snapshot of the default scenario. Line, branch and function coverage of `js/model.js`, `js/config.js` and `js/i18n.js` is 100%.
- **Variant C** (`test/modelc.test.js`): the accounts close in every step (GDP by use, sector balances, stocks), the run without AI follows the trend, one test per group of review findings, robustness at the ends of all controls, and a regression test.
- **Variants** (`test/variants.test.js`): in every variant each control and switch shown changes a result, and each hidden one does not.
- **Configuration and texts** (`test/config.test.js`, `test/i18n.test.js`): valid ranges, reachable defaults, and identical keys in both languages, so no text can be missing in one of them.
- **Documentation** (`test/docs.test.js`): the generated lists are up to date, and the page references only texts and elements that exist.
- **Page** (`test/e2e/ui.test.js`): rendering in both languages, language switch, sliders, scenarios, switches, explanations, keyboard operation of the charts, phone width and dark mode.

`js/app.js` runs only in the browser and is therefore covered by the browser tests, not by the coverage figures.

The model can also be used without the page:

```js
const { simulate } = require('./js/model.js');
const { defaultParams } = require('./js/config.js');
const o = simulate({ ...defaultParams(), beta: 1 });
console.log(o.A.at(-1)); // additional unemployment at the start of 2050
```

## Contributing

Sourced starting values are the most valuable contribution: if you have a source for a control, change the value in `js/config.js` and the rationale in `tools/assumptions.js`, and cite the source. Objections to individual mechanisms are welcome too. Every text change needs both languages; the tests check this.

## Origin

The model was developed in conversation with an AI assistant (Claude by Anthropic), which also wrote the code. The mechanisms were added step by step; most assumptions come from the assistant and are labelled accordingly.

## Licence

Copyright © 2026 [Ernst Leitner](https://www.ernstleitner.com) and the contributors to AI Transformation Simulation.

Free software under the [GNU Affero General Public License](LICENSE), version 3 or (at your option) any later version. Anyone who runs a modified version publicly must make its source code available under the same licence.

The program is provided without any warranty.
