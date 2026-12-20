# Calibration of variant C

*Deutsch: [KALIBRIERUNG.md](KALIBRIERUNG.md)*

As of December 2026. This document says which values of variant C come from published estimates, which were set on the model and which remain judgement calls. The sources were found through web searches and read from their summaries, not checked in full text. The complete list of all values is in [ASSUMPTIONS.md](ASSUMPTIONS.md).

Only values used by variant C alone were changed. Variants A and B calculate as before.

## Researched values

| Control | Before | Now | Basis | Source |
|---|---|---|---|---|
| `wu` | 0.5 | 1.5 | Wage curve: elasticity of pay to unemployment −0.1. The model uses a straight line; 1.5 matches the curve at 9 to 12% unemployment. | [Blanchflower and Oswald, International Wage Curves (NBER 4200)](https://nber.org/papers/w4200) |
| `omega` | 3% | 3% | About 3 cents of consumption per euro of wealth in the euro area. Confirmed. | [ECB Working Paper 2357](https://www.ecb.europa.eu/pub/pdf/scpwps/ecb.wp2357~efbce000c2.en.pdf), [Banque de France: wealth heterogeneity and the MPC out of wealth](https://www.banque-france.fr/index.php/en/publications-and-statistics/publications/wealth-heterogeneity-and-marginal-propensity-consume-out-wealth) |
| `hinc` | 0.25 | 0.1 | Elasticity of hours to the wage −0.10. | [Boppart and Krusell, NBER 22215](https://www.nber.org/papers/w22215), [Boppart, Krusell and Wallenius, NBER 32977](https://www.nber.org/papers/w32977) |
| `sigi` | 0.2 | 0.3 | Substitution between labour and capital 0.3 after correcting for publication bias (121 studies). Carried over to tasks of people and AI, for which nothing has been measured. | [Gechert, Havránek, Iršová and Kolcunová, CEPR DP15687](https://cepr.org/publications/dp15687) |
| `imi` | 50% | 80% | In diffusion models imitation (0.38) outweighs own initiative (0.03) by far. Averages from an overview, original not checked. | [Bass diffusion model (overview)](https://en.wikipedia.org/wiki/Bass_diffusion_model) |
| `aug` | 20% | 20% | Field experiments: 14% (customer support) and 26% (coding) more output where AI is used. Confirmed. | [St. Louis Fed: Generative AI, Productivity and the Future of Work](https://www.stlouisfed.org/open-vault/2025/oct/generative-ai-productivity-future-work), [Cui et al., Copilot field experiments](https://economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf) |
| `mprod` | 80%, 5 years | 80%, 10 years | Austria: wages 8% lower ten years after a job loss. The time to catch up (a fixed value in the code) was doubled; the model now gives −7% after ten years. | [Bertheau et al., The Unequal Consequences of Job Loss across Countries (NBER 29727)](https://www.nber.org/system/files/working_papers/w29727/w29727.pdf), [IZA DP 15033](https://docs.iza.org/dp15033.pdf) |
| `fown` | 30% | 25% | Foreign-controlled enterprises: 25% of gross value added in Austria. | [Statistik Austria, STATjournal 1/2024](https://www.statistik.at/fileadmin/pages/182/STATjournal-1-24_barrierefrei_FATS.pdf) |
| `pshift` | 1 | 1 | Semi-elasticity of reported profits 0.8 to 1.0, recent years 1.5. Confirmed. | [Heckemeyer and Overesch](https://www.zew.de/fileadmin/FTP/dp/dp13045.pdf), [Beer, de Mooij and Liu, IMF WP 18/168](https://imf.org/-/media/Files/Publications/WP/2018/wp18168.ashx) |
| `age` | 0.1 | 0.06 | Age-related spending in Austria: 27.7% of GDP (2022) to 29.5% (2050). | [European Commission, 2024 Ageing Report](https://economy-finance.ec.europa.eu/publications/2024-ageing-report-economic-and-budgetary-projections-eu-member-states-2022-2070_en), [BMF](https://www.bmf.gv.at/en/topics/budget-economic-policy/economic-policy-austria/ageing-report-2024.html) |
| `attr` | 4% | 3.5% | 44% of federal employees retire within 13 years. | [Bundeskanzleramt, December 2025](https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2025/12/effizienzsteigerung-durch-digitalisierung-bundesregierung-setzt-auf-modernisierung-im-bundesdienst.html) |
| `rprem` | 0.2 | 0.3 | About 3 basis points per percentage point of debt (euro area spreads; United States 2 to 3, one estimate 5.8). | [Pamies, Carnot and Patarau, European Commission DP 141](https://economy-finance.ec.europa.eu/system/files/2021-06/dp141_en.pdf), [IMF WP 2025/142](https://www.imf.org/-/media/files/publications/wp/2025/english/wpiea2025142-source-pdf.pdf.md) |
| `pflex` | 0.5 | 0.7 | Calibrated: a price deviation against the world is halved in 4.1 years in the model. Research: three to five years. | [Rogoff, The Purchasing Power Parity Puzzle](https://web.williams.edu/Economics/macro/rogoff.pdf), [Cashin and McDermott, IMF Staff Papers](https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf) |

## What the model now reproduces

These figures are not inputs but results of the model. Tests in `test/modelc.test.js` hold them.

| Figure | Model | Published | Source |
|---|---|---|---|
| Effect of 1% of GDP of extra public purchases on GDP, peak | 0.82 | 0.85 | [Čapek, Crespo Cuaresma, Holler and Schuster, Fiskalrat 2019](https://www.fiskalrat.at/publikationen/studien-des-bueros/working-papers-uebersicht/201910_2.html) |
| the same effect, average over five years | 0.49 | 0.68 (median 0.60) | [Čapek, Crespo Cuaresma, Holler and Schuster, Fiskalrat 2019](https://www.fiskalrat.at/publikationen/studien-des-bueros/working-papers-uebersicht/201910_2.html) |
| Half-life of a price deviation against the world | 4.1 years | 3 to 5 years | [Rogoff, The Purchasing Power Parity Puzzle](https://web.williams.edu/Economics/macro/rogoff.pdf), [Cashin and McDermott, IMF Staff Papers](https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf) |
| Additional unemployment per percent of GDP lost, after three years | about 0.5 points | not researched | |
| GDP gain in ten years when a quarter of all tasks can be automated | 6.5% | 7% (world) to 15% (USA) | [Acemoglu, The Simple Macroeconomics of AI](https://nber.org/papers/w32487), [Goldman Sachs (report)](https://investing.com/news/stock-market-news/goldman-sees-significant-economic-upside-from-ai-adoption-432SI-3471422) |
| GDP gain in ten years with a small share (6% adopted), without robots and the research effect | 1.0% | 0.9 to 1.2% | [Acemoglu, The Simple Macroeconomics of AI](https://nber.org/papers/w32487), [Goldman Sachs (report)](https://investing.com/news/stock-market-news/goldman-sees-significant-economic-upside-from-ai-adoption-432SI-3471422) |

The last two rows are the most important check: given the assumptions of the published studies, the model returns their order of magnitude. The high result of the default values (GDP in 2050 at 3.9 times today’s level, 28% above the path without AI after only ten years) therefore follows from the scenario that AI can technically do 90% of cognitive work at the end of 2029, and not from a peculiarity of the calculation. Those studies assume 5 to 25%.

## What the calibration changed

| Result 2050 | Before | Now |
|---|---|---|
| GDP (2027 = 1) | 3.37 | 3.88 |
| Peak additional unemployment | 8.9% | 8.3% |
| Public debt | 23% of GDP | 17% of GDP |
| Wage share | 37% | 34% |
| Wage for cognitive work against the trend | +170% | +143% |
| Price against the world | 0.70 | 0.60 |
| Working time given up by choice | 19% | 9% |

GDP rose because people give up less working time at higher wages than assumed before (`hinc`), because machines and people stand in for each other a little better (`sigi`) and because prices give way faster (`pflex`).

## What remains open

- **The price elasticity of foreign trade (`elast`, 1.5) decides the result and is not sourced.** At 0.5, GDP in 2050 is 0.84 and unemployment 43%; at 3 it is 4.21 and 6%. The search returned no number for Austria, only pointers: the elasticity is about twice as high in trade within the euro area as outside it ([IMF: Euro Area Export Performance and Competitiveness](https://www.imf.org/en/publications/wp/issues/2016/12/31/euro-area-export-performance-and-competitiveness-24977), [ECB Working Paper 1941](https://ecb.europa.eu/pub/pdf/scpwps/ecbwp1941.et.pdf)). The control also belongs to A and B and was therefore left unchanged.
- **The cost of AI falls much faster in the data than in the model.** The price of a given performance falls 9 to 900 times a year, about 13 times on average ([Epoch AI, LLM inference price trends](https://epoch.ai/blog/llm-inference-price-trends), [Epoch AI, The plunging price of thought](https://epoch.ai/publications/the-plunging-price-of-thought)); the model uses 30% a year (`kcf`). The cost of the best models at any time is rising, however. In variant C a value of 60% hardly changes GDP in 2050 (3.90), because costs soon reach their floor anyway. The control also belongs to A and B and was left unchanged.
- **Ceiling and cost floors** (`over`, `cfl`, `rfl`) are scenario assumptions without measurement but act strongly: `over` at 0% gives 4.54, at 30% it gives 2.88.
- **New tasks** (`newt`): the majority of today’s employment is in occupations that emerged only after 1940 ([Autor, Chin, Salomons and Seegmiller, New Frontiers](https://nber.org/papers/w30389)); a rate for the model cannot be derived from this directly.
- **Consumption in unemployment**: spending falls by 6% at job loss and by 12% when benefits run out; of one dollar of unemployment benefit 38 cents are spent on nondurables at once ([Ganong and Noel, Consumer Spending during Unemployment](https://www.nber.org/papers/w25417.pdf)). The model uses a fixed 95% over the year; the direction fits, but it is not fitted to this.
- **Without a basis** remain: precautionary saving (`prec`), payout (`pay`), retraining time and mobility (`retr`, `immob`), early retirement (`early`), immigration (`mig`), conversion costs (`conv`), acceptance by price (`hpr`), demand effect (`phic`), absorption of world knowledge (`iabs`), public purchases following GDP (`gy`) and short-time work (`kua`).
- **Without AI, GDP in 2050 is 2.7% below the trend**, because the public debt of the baseline rises and the interest premium costs investment.
- Austria’s wage drift, the implicit tax rate on consumption and the link between GDP and unemployment were searched for but not found.
