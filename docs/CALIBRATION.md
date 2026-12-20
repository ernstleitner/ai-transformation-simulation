# Calibration of variant C

*Deutsch: [KALIBRIERUNG.md](KALIBRIERUNG.md)*

As of December 2026. This document says which values of variant C come from published estimates, which were set on the model and which remain judgement calls. The sources were found through web searches and read from their summaries, not checked in full text. The complete list of all values is in [ASSUMPTIONS.md](ASSUMPTIONS.md).

Variants A and B calculate as before. Two controls that all variants share have a starting value of their own in variant C (`elast`, `kcf`); when the variant is changed on the page they follow it, unless they have been moved by hand.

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
| `attr` | 4% | 10% (set) | Retirements alone are about 3.4% a year: 44% of federal employees retire within 13 years. The value is set higher, so that the public sector changes over about as fast as the regulated industries (job changes and posts not filled again come on top). | [Bundeskanzleramt, December 2025](https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2025/12/effizienzsteigerung-durch-digitalisierung-bundesregierung-setzt-auf-modernisierung-im-bundesdienst.html) |
| `rprem` | 0.2 | 0.3 | About 3 basis points per percentage point of debt (euro area spreads; United States 2 to 3, one estimate 5.8). | [Pamies, Carnot and Patarau, European Commission DP 141](https://economy-finance.ec.europa.eu/system/files/2021-06/dp141_en.pdf), [IMF WP 2025/142](https://www.imf.org/-/media/files/publications/wp/2025/english/wpiea2025142-source-pdf.pdf.md) |
| `pflex` | 0.5 | 1 | Calibrated: a price deviation against the world is halved in 4.3 years in the model. Research: three to five years. | [Rogoff, The Purchasing Power Parity Puzzle](https://web.williams.edu/Economics/macro/rogoff.pdf), [Cashin and McDermott, IMF Staff Papers](https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf) |
| `elast` | 1.5 | 1.5 | Austria: 0.3 to 0.6 in the short run (OeNB), about 1.0 in the long run (WIFO, as reported in the search); below 1 in an older Commission paper; among the highest in the euro area in a newer study. In general 0.76 in the first year and 1.75 to 2.25 after seven to ten years. 1.5 is the middle of the range from 1.0 to 2.0 for a horizon of 23 years. Confirmed, with a wide range. | [OeNB, Monetary Policy & the Economy Q2/17](https://www.oenb.at/dam/jcr:d60886aa-b5bb-4122-8acf-2ad6d3b75470/mop_2017_q2_analyses_koehler_url_glauninger.pdf), [Boehm, Levchenko and Pandalai-Nayar, AER 2023](https://www.aeaweb.org/doi/10.1257/aer.20210225), [Keil 2023](https://onlinelibrary.wiley.com/doi/10.1111/twec.13333), [European Commission, Trade Elasticities (2010)](https://ec.europa.eu/economy_finance/publications/economic_paper/2010/pdf/ecp432_en.pdf) |
| `kcf` | 30% | 50% | The price of a given AI performance falls 9 to 900 times a year, two years after release still 4.7 times; the cost of the best models rises. Halving every year is cautious by comparison. Only in variant C. | [Epoch AI, LLM inference price trends](https://epoch.ai/blog/llm-inference-price-trends), [Epoch AI, The plunging price of thought](https://epoch.ai/publications/the-plunging-price-of-thought), [The Price of Progress (arXiv 2511.23455)](https://arxiv.org/abs/2511.23455) |

## What the model now reproduces

These figures are not inputs but results of the model. Tests in `test/modelc.test.js` hold them.

| Figure | Model | Published | Source |
|---|---|---|---|
| Effect of 1% of GDP of extra public purchases on GDP, peak | 0.74 | 0.85 | [Čapek, Crespo Cuaresma, Holler and Schuster, Fiskalrat 2019](https://www.fiskalrat.at/publikationen/studien-des-bueros/working-papers-uebersicht/201910_2.html) |
| the same effect, average over five years | 0.55 | 0.68 (median 0.60) | [Čapek, Crespo Cuaresma, Holler and Schuster, Fiskalrat 2019](https://www.fiskalrat.at/publikationen/studien-des-bueros/working-papers-uebersicht/201910_2.html) |
| Half-life of a price deviation against the world | 4.3 years | 3 to 5 years | [Rogoff, The Purchasing Power Parity Puzzle](https://web.williams.edu/Economics/macro/rogoff.pdf), [Cashin and McDermott, IMF Staff Papers](https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf) |
| Additional unemployment per percent of GDP lost, after three years, in a slump of about 2% of GDP (smaller dips cost hardly any jobs) | about 0.5 points | not researched | |
| GDP gain in ten years when a quarter of all tasks can be automated | 9.4% | 7% (world) to 15% (USA) | [Acemoglu, The Simple Macroeconomics of AI](https://nber.org/papers/w32487), [Goldman Sachs (report)](https://investing.com/news/stock-market-news/goldman-sees-significant-economic-upside-from-ai-adoption-432SI-3471422) |
| GDP gain in ten years with a small share (6% adopted), without robots and the research effect | 1.4% | 0.9 to 1.2% | [Acemoglu, The Simple Macroeconomics of AI](https://nber.org/papers/w32487), [Goldman Sachs (report)](https://investing.com/news/stock-market-news/goldman-sees-significant-economic-upside-from-ai-adoption-432SI-3471422) |

The last two rows are the most important check: given the assumptions of the published studies, the model returns their order of magnitude; for the small share it is somewhat above the published range, because new tasks make the work of people worth more. The high result of the default values (GDP in 2050 at 3.4 times today’s level, 29% above the path without AI after only ten years) therefore follows from the scenario that AI can technically do 90% of cognitive work at the end of 2029, and not from a peculiarity of the calculation. Those studies assume 5 to 25%.

## What the calibration changed

| Result 2050 | Before | Now |
|---|---|---|
| GDP (2027 = 1) | 3.37 | 3.89 |
| Peak additional unemployment | 8.9% | 8.3% |
| Public debt | 23% of GDP | 16% of GDP |
| Wage share | 37% | 34% |
| Wage for cognitive work against the trend | +170% | +145% |
| Price against the world | 0.70 | 0.60 |
| Working time given up by choice | 19% | 9% |

GDP rose because people give up less working time at higher wages than assumed before (`hinc`), because machines and people stand in for each other a little better (`sigi`) and because prices give way faster (`pflex`).

## What the four corrections after the second evaluation changed

After the calibration the mechanisms were evaluated a second time ([REVIEW.md](REVIEW.md)). Four corrections followed: prices react to the gap at home against the gap abroad; new tasks come on top of the work of people; interest follows the return on capital; robots are bought as far as they pay and the world can deliver them. `pflex` was then set anew (0.7 to 1) so that the half-life is again about four years.

| Result 2050 | Before | Now |
|---|---|---|
| GDP (2027 = 1) | 3.89 | 4.60 |
| Peak additional unemployment | 8.3% | 9.5% |
| Unsold possible output, peak | 7.4% | 9.9% |
| Public debt | 16% of GDP | 11% of GDP |
| Wage share | 34% | 38% |
| Wage for cognitive work against the trend | +145% | +252% |
| Price against the world | 0.60 | 0.70 |
| Investment in robots, peak | about 2% of GDP (fixed ceiling) | 5.6% of GDP |
| GDP in 2029 against the trend | −4.1% | +0.5% |

Wages rise more because new tasks are now additional demand for labour. The price falls less because part of the output stays unsold abroad as well. After 2050 the gap keeps growing in the model (about 18% in 2060) because consumption saturates at home and abroad; this is a limit of the model and described in [REVIEW.md](REVIEW.md).

## What the calculation of the world and saturation as free time changed

The position against the rest of the world was the weakest point: the world bought at once everything it could make, up to saturation, while demand at home was sluggish. A country exactly like the world thus got a current-account surplus of 16% of GDP, and the pace abroad had almost no effect. Three changes followed:

- The world is calculated with the same model as the home country, as a closed economy with its own pace.
- A common monetary and demand policy closes missing demand over time (`kpol`). Without it, demand stays missing for good in a closed economy in the model.
- Saturation becomes free time (`hsat`): what nobody wants to buy, nobody needs to make; working hours fall.

| Result 2050 | Before | Now |
|---|---|---|
| GDP (2027 = 1) | 4.60 | 3.35 |
| Peak additional unemployment | 9.5% (2050) | 14.2% (2042) |
| Additional unemployment in 2050 | 8.9% | 6.4% |
| Exports against the trend | 6.1 times | 2.9 times (world economy: 3.0 times) |
| Current account | +15.7% of GDP | −2.7% of GDP |
| Price against the world | 0.70 | 0.94 |
| Working hours per person in work | −17% | −43% (20 points by law, the rest by choice) |
| Wage for cognitive work against the trend | +252% | +239% |
| Public debt | 11% of GDP | 23% of GDP |

A country that is like the world now keeps its price (0.87 to 1.00) and its current account (deviation below 2 points). The pace abroad matters: if it is twice as fast as Austria, the price of Austrian goods rises to 1.03 and the current account falls to −2.8%; if it takes twice as long, the price falls to 0.63 and the current account rises to +1.2%. GDP changes little, because a faster world is also a larger market.

There is no empirical basis for `kpol` and `hsat`, and both act strongly: without `kpol` unemployment reaches about 39% in 2050; without `hsat` it is 10.3% in 2050 instead of 6.4%, and working hours fall by 27% only.

## What the end state changed

Run beyond 2050, the model had no end state: growth stayed at 3 to 4% a year until 2080, and after 2090 the home country broke down in a spiral of debt. The cause was one formula: in work with people, customers got used to machines until machines did all of it, and the use of machines per remaining task then grew without bound (spending on AI above 60% of GDP). Two changes followed:

- People keep a share of the work with people as well (`over`, as in the other kinds of work). Until 2050 this changes nothing.
- Permanently faster progress through AI (`gai`, 1% a year): once the tasks are with machines, the push of the changeover ends; what stays is that AI keeps researching and improving. It raises what can be made and what people want to buy, to the extent that the world has changed over, and only as far as the push from research adds less.

| Growth of GDP per year | 2030s | 2040s | 2050s | 2060s | 2070s | 2080s | 2090s | 2100s | 2110s |
|---|---|---|---|---|---|---|---|---|---|
| Default (`gai` 1%) | 5.5% | 7.0% | 4.5% | 2.5% | 3.5% | 2.4% | 2.0% | 2.0% | 1.9% |
| Without permanent progress (`gai` 0) | 5.5% | 6.9% | 3.8% | 1.6% | 2.7% | 1.4% | 1.1% | 1.1% | 1.0% |

In the long run growth is the trend plus `gai`, less 0.2 points for the shrinking labour force (world economy: 2.1%). With `gai` 2% it is 2.9%, with a trend of 2% it is 3.0%. Until 2120 the debt ratio stays below 90% of GDP, net foreign debt below 90% of GDP, the wage share at 55%, unemployment near its starting level. Permanent progress adds a little before 2050 already: GDP in 2050 rises from 3.35 to 3.40.

In the same step the thinking power of research was made to rise steadily: before, it fell in the first years, because production took the capacity that research had. Research now keeps the capacity it has. Peak additional unemployment is 14.0% instead of 14.2%.

Finally the public sector was set to change over about as fast as the regulated industries (`tauO` 6 years in variant C, `attr` 10% a year instead of 3.5%); pay in the public service does not follow the market down. In 2050 machines do 80% of the cognitive work in the public sector instead of 53%. GDP in 2050 is 3.53 instead of 3.40, peak additional unemployment 15.3% instead of 14.0%, and 8.9% remain in 2050 instead of 6.7%. The figures in the sections above were calculated before these changes.

There is no empirical basis for `gai`. The end state also has a price in the model: people in work have about 80% shorter hours, because goods are saturated and demand grows only as fast as new things arrive. Without a ceiling (`over` 0), without work with people (`hsh` 0) or without demand policy (`kpol` 0) there is no stable end state; these runs drift apart after 2060.

## What remains open

- **The price elasticity of foreign trade (`elast`) decides the result, and its range is wide.** The value of 1.5 is the middle of what was found; at 1.0, the long-run estimate for Austria alone, GDP in 2050 is 3.28 and unemployment peaks at 15.7%; at 2.0 it is 3.32 and 13.5%. Since prices only react to the gap against other countries, the result depends far less on this value than before. Below 1 a lower price no longer earns more abroad, and the model has no other way to close the gap. The original papers were not read in full.
- **The cost of AI** (`kcf`) hardly matters in variant C: costs soon reach their floor (`cfl`), which has no basis.
- **Ceiling and cost floors** (`over`, `cfl`, `rfl`) are scenario assumptions without measurement but act strongly: `over` at 0% gives 3.80, at 30% it gives 2.62.
- **New tasks** (`newt`): the majority of today’s employment is in occupations that emerged only after 1940 ([Autor, Chin, Salomons and Seegmiller, New Frontiers](https://nber.org/papers/w30389)); a rate for the model cannot be derived from this directly.
- **Consumption in unemployment**: spending falls by 6% at job loss and by 12% when benefits run out; of one dollar of unemployment benefit 38 cents are spent on nondurables at once ([Ganong and Noel, Consumer Spending during Unemployment](https://www.nber.org/papers/w25417.pdf)). The model uses a fixed 95% over the year; the direction fits, but it is not fitted to this.
- **Without a basis** remain: precautionary saving (`prec`), payout (`pay`), retraining time and mobility (`retr`, `immob`), early retirement (`early`), immigration (`mig`), conversion costs (`conv`), acceptance by price (`hpr`), demand effect (`phic`), absorption of world knowledge (`iabs`), public purchases following GDP (`gy`) and short-time work (`kua`).
- **Without AI, GDP in 2050 is 1.8% below the trend**: the shrinking labour force (`demog`) costs about four points; robots, which exist without AI too, make up for part of it. The interest premium of the state no longer hits the investment of firms.
- Austria’s wage drift, the implicit tax rate on consumption and the link between GDP and unemployment were searched for but not found.
