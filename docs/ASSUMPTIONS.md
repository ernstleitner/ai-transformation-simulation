# Assumptions

Deutsch: [ANNAHMEN.md](ANNAHMEN.md)

This list is generated from `js/config.js` and `js/i18n.js` with `npm run assumptions`. The “Status” column says what a starting value rests on:

- **Scenario:** Given by the scenario under study, not an estimate.
- **Judgement call:** Chosen for the model, without a solid empirical basis.
- **Rough estimate:** Roughly derived, with large uncertainty.
- **From memory, not verified:** A known order of magnitude that still has to be checked against the original source.
- **Calculated from search results:** Calculated from figures in search results, not checked against the original table.
- **Researched, source in docs/CALIBRATION.md:** Taken from a published estimate or statistic; the source was found through a web search and not checked in full text.
- **Calibrated on the model, see docs/CALIBRATION.md:** Set so that the model reproduces a published figure.

No starting value is a verified official figure. Anyone who can substantiate or improve a value is invited to contribute.

## AI capability

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Today (end of 2026) | `F0` | 40% | Scenario | Given by the scenario: share of cognitive work that AI is technically able to do at the end of 2026. |
| End of 2027 | `F1` | 60% | Scenario | Given by the scenario. |
| End of 2028 | `Fm` | 80% | Scenario | Given by the scenario. |
| End of 2029 | `F2` | 90% | Scenario | Follows from halving the gap from the end of 2028. |
| After that the gap to 100% halves | `half` | 1 year | Scenario | Given by the scenario: asymptotic approach to 100%. |

## Delay by sector

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Lightly regulated private sector | `tauP` | 3 years | Judgement call | Based on earlier technologies (cloud about 6 years), shortened because AI does part of the conversion itself. Somewhat longer for Austria because of its many small firms. |
| Regulated industries | `tauR` | 6 years | Judgement call | Liability and licensing in medicine, law and finance. |
| Public sector | `tauO` | 9 years | Judgement call | Civil service law and political processes. |
| Public sector, in variant C | `tauO` | 6 years | Judgement call | Set like the regulated industries: the public sector changes over about as fast as they do; the difference lies in pay, which does not follow the market. |
| Extra delay from labour law | `law` | 1 year | Judgement call | Dismissal protection in Austria is weaker than in Germany and stronger than in the USA. |
| How much the pace depends on capability | `sigma` | 60% | Judgement call | No empirical basis. |

## Computing power

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Capacity today | `C0` | 5% | Rough estimate | Tokens processed worldwide relative to what all cognitive work would need. Uncertain by about a factor of ten. |
| Expansion per year | `g` | 40% | Judgement call | Combines new data centres and efficiency gains. |

## Production and labour market

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| How well tasks can stand in for each other | `sig` | 0.5 | Judgement call | Research models use values below 1, often around 0.5: tasks depend on each other. There are no measurements for an economy with AI. The value has a strong effect on the result. |
| Wage floor compared with today | `wfl` | 85% | Rough estimate | Equals the wage without the overpayment of about 15% above the collective agreement, as in variant A. |
| Pace of hiring | `mob` | 50% | Judgement call | No empirical basis. |
| Moves between cognitive and physical work | `xmob` | 10% | Judgement call | No empirical basis. Retraining between office work and trades or care takes years. |

## Labour market

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Absorbed by extra demand | `r` | 20% | Judgement call | No empirical basis. |
| Unemployed who find other work each year | `rho` | 6% | Judgement call | No empirical basis. |

## New work from growth

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| New work per percent of growth above trend | `eta` | 0.5 | Judgement call | No empirical basis. Together with working hours it determines how high unemployment stays. |

## Shorter working hours

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Largest reduction in working hours | `hmax` | 20% | Judgement call | A political decision, roughly the four-day week. |
| Threshold of additional unemployment | `hthr` | 8% | Judgement call | No empirical basis. |
| Wage compensation | `hcomp` | 50% | Judgement call | The outcome of negotiations between the social partners. |
| Reduction that leads to new hires | `heff` | 50% | Judgement call | Experience with shorter working hours shows that only part leads to new hires. Not researched. |

## Consumption and demand

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Savings bridge the gap | `sav` | 2 years | Judgement call | No empirical basis. |
| Price cuts that reach consumption | `resp` | 80% | Rough estimate | A rough estimate: households spend most of a gain in purchasing power again. One of the values that decide whether the additional output finds buyers. |
| Profits at home that are spent again | `cprof` | 60% | Rough estimate | A rough estimate without a source. One of the values that decide whether the additional output finds buyers: at 30%, a fifth of GDP remains permanently unused. |
| Effect of the demand gap on GDP | `mult` | 1 | Judgement call | The usual range for multipliers is roughly 0.5 to 1.5. |
| Strength of the demand brake | `phi` | 2 | Judgement call | No empirical basis. |

## Saturation

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Highest goods consumption as a multiple of today | `cmax` | 4 | Scenario | Purely a scenario assumption. For orientation, from memory: real consumption per head in Austria has risen roughly four- to sixfold since 1950, while working hours fell clearly. A fixed limit is not documented. |
| Unspent income that buys work done by people | `sppl` | 40% | Judgement call | No empirical basis. |
| Unspent income that becomes free time | `sfree` | 30% | Judgement call | No empirical basis. |

## Wages

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Premium above collective agreements today | `prem` | 15% | Rough estimate | In industry the premiums of salaried employees were most recently about 20 to 26% (WIFO, data up to 2018). Across the whole economy the value is probably lower; a current figure for all industries is missing. |
| Unemployment at which the premium disappears | `afull` | 15% | Judgement call | No empirical basis. |

## Political response

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Threshold of additional unemployment | `theta` | 6% | Judgement call | Social partnership and strong employee representation react early. |
| Strength of the brake | `pol` | 0.5 | Judgement call | No empirical basis. |

## Public budget

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Levies on wages | `abg` | 47% | Calculated from search results | Tax wedge for an average earner of 47.1% (OECD, Taxing Wages 2026, as cited by the Austrian Economic Chamber). |
| Share of the lost net wage the state wants to replace | `q` | 55% | From memory, not verified | Basic amount of unemployment benefit: 55% of net income. |
| Savings passed on to customers through prices | `pass` | 30% | Judgement call | Depends on competition. |
| Profits taxable at home, today | `dom` | 50% | Judgement call | Open whether the profits accrue to foreign AI providers or to domestic users. |
| Tax rate on these profits | `tax` | 30% | Judgement call | Between corporate income tax (23%) and the total burden on distributed profits (about 44%). |
| Share of its own saved wages the state keeps | `gsave` | 70% | Judgement call | Matches the assumption in exports that AI saves about 70% of wage costs. |
| Public debt today | `debt0` | 82% | Calculated from search results | Debt ratio of about 82% of GDP (Fiscal Advisory Council and Ministry of Finance, autumn 2026, from search results). |
| Budget gap without AI, without interest | `def0` | 1.5% | Rough estimate | A rough calculation: a deficit of about 4% of GDP, of which inflation offsets about 2 points in real terms; less real interest, about 1.5% remains. Stays the same in the model until 2050. |

## Surpluses to households

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Share of surpluses that is paid out | `gsp` | 100% | Judgement call | A political decision. |

## Automation levy

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Rate of the levy | `lrate` | 5% | Judgement call | A political decision. If the foreign share of the profits stays at today’s value, about 5% is enough to avoid cuts in wage replacement and pensions. If it falls as assumed in the profit outflow block, the budget manages without the levy. |
| Levy slows the changeover | `lbrake` | 50% | Judgement call | No empirical basis. |
| Levy reduces the cost advantage in exports | `lexp` | 50% | Judgement call | Depends on whether the levy is adjusted at the border like VAT. |

## Budget limit

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Largest additional budget gap | `defmax` | 1% | Judgement call | The deficit is about 4% of GDP in 2026 and is to fall to 3% by 2028; an EU excessive deficit procedure is under way, and the debt ratio is about 82%. There is therefore little room for additional gaps. |
| Wage replacement does not fall below | `qmin` | 40% | Judgement call | A political floor, roughly of the order of a minimum income scheme. Not researched. |

## Pensions

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Pension spending today | `psh` | 15% | Calculated from search results | Pension spending of 15.2% of GDP according to a media report (ORF). Unclear whether civil servants’ pensions are included. |
| Pensions do not fall below | `pmin` | 65% | Calculated from search results | Minimum pension top-up level 2026 (1,308 euros) relative to the average old-age pension (about 2,000 euros, December 2024, Statistics Austria). A rough approximation: the distribution of pensions is not taken into account. |

## Economic growth and interest

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Growth without AI per year | `trend` | 1% | Calculated from search results | WIFO expects medium-term growth of 1.0 to 1.1% a year and trend growth of 0.9%; IHS estimates potential growth at 0.8%. |
| GDP gain per percentage point of adoption | `beta` | 0.5 | Judgement call | The most influential assumption in the fiscal part. Much more cautious than models such as GATE by Epoch AI. |
| Real interest rate on public debt | `zins` | 0.5% | Calculated from search results | Yield of ten-year federal bonds of 2.7% (January 2026) minus the inflation of 2.2 to 2.4% expected for 2026. |

## Thinking power and innovation

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| GDP gain per doubling of thinking power | `ix` | 3% | Scenario | Purely a scenario assumption; there are no measurements. With 3% per doubling and the other starting values the block accounts for about 14% of GDP in 2050. |
| Share of the gain that depends on the physical world | `iphys` | 50% | Rough estimate | A rough estimate, close to the share of physical work (45%). |
| Changeover gets faster per doubling | `iacc` | 10% | Scenario | A scenario assumption: AI takes over part of the work that the changeover itself requires. |
| Share of the new products that is exported | `iexp` | 40% | Rough estimate | A rough estimate, close to the share of GDP that depends on exports. |
| Share of work in young markets still done by people | `ihum` | 50% | Rough estimate | A rough estimate. The period of about five years until young markets are automated is fixed. |

## Profit outflow and domestic data centres

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Foreign share of the profits falls per year | `kfall` | 10% | Scenario | A scenario assumption. Prices for the same AI service have recently fallen several-fold per year (from memory, not looked up). The providers’ share of the profit falls more slowly, because use per task rises and a few providers hold the market. |
| AI services from domestic data centres today | `kdom` | 10% | Calculated from search results | Depending on the source, Austria operates 100 to 220 MW of data centres (Colliers, Mordor Intelligence, 2026), against roughly 100 GW worldwide (derived from the JLL outlook). That is a quarter to a half of what would match Austria’s share of the world economy of about 0.45% (from memory). For AI computing the share is smaller, because the facilities mainly serve cloud and colocation; 10% is a judgement call. |
| AI services from domestic data centres, target | `kdomT` | 60% | Judgement call | A political and business decision. Limited by electricity, sites and capital. |
| Halfway to the target after | `khalf` | 6 years | Rough estimate | A rough estimate for building, grid connection and permits of large data centres. The cost of building them is not included. |
| Share of domestic data centres’ revenue that still flows abroad | `kleak` | 50% | Rough estimate | A rough estimate: chips and the leading models come from abroad. |

## Robots

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Robot capability today | `R0` | 5% | Judgement call | No empirical basis. |
| Halving time of the gap to 100% | `hr` | 6 years | Judgement call | Together with the expansion of production it determines unemployment after 2035. |
| Production capacity today | `Cr0` | 2% | Judgement call | No empirical basis. |
| Expansion of production per year | `gr` | 30% | Judgement call | Slower than computing power, because factories and supply chains are needed. |
| Delay in factories and logistics | `tr` | 4 years | Judgement call | No empirical basis. |
| Cost advantage of robots in exports | `eadvR` | 25% | Judgement call | No empirical basis. |

## Cost of machines

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Cost of AI per job replaced today | `kc0` | 20% | Rough estimate | A rough estimate without a source, in line with the share of 20% in the labour market mechanism. The cost depends strongly on how much computing a task needs. |
| Cost decline of AI per year | `kcf` | 30% | From memory, not verified | The price per unit of computing has fallen much faster in recent years; in return, more demanding tasks need more of it. 30% is a cautious judgement call. |
| Cost decline of AI per year, in variant C | `kcf` | 50% | Researched, source in docs/CALIBRATION.md | The price of a given AI performance falls 9 to 900 times a year, two years after release still 4.7 times (Epoch AI); the best models, however, get dearer. Halving every year is cautious by comparison. Sources in docs/CALIBRATION.md. |
| Cost of a robot per job replaced today | `kr0` | 70% | Rough estimate | A rough estimate without a source for a versatile robot including maintenance and energy, spread over its lifetime. Uncertain by a factor of two. |
| Cost decline of robots per year | `krf` | 12% | Judgement call | Based on industrial learning curves: costs fall by a fixed share with every doubling of units produced. Not a measurement for versatile robots. |
| Import share of robots | `krimp` | 70% | Rough estimate | A rough estimate: Austria builds machinery and components, but hardly any versatile robots. |

## Investment in data centres and robots

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Investment in computing capacity today | `ic0` | 1% | Calculated from search results | Goldman Sachs estimates global AI investment at 0.9% of world GDP in 2026 and 1.3% in 2027. Set at the same level for Austria, because the economy rents or builds the capacity. |
| Investment in computing capacity, ceiling | `icm` | 2% | Judgement call | Goldman Sachs expects 1.4% of world GDP for 2028; for the USA alone about 3% is quoted. How long investment stays that high is open. |
| Investment in robots today | `ir0` | 0.05% | Calculated from search results | The robotics market is estimated at 50 to 90 billion US dollars for 2025 and 2026 (ABI Research, Mordor Intelligence), that is 0.04 to 0.08% of world GDP. |
| Investment in robots, ceiling | `irm` | 2% | Judgement call | No empirical basis. |
| Investment in domestic data centres | `idc` | 0.15% | Calculated from search results | About 170 MW are under concrete development in Austria (Colliers 2026), at construction costs of 11 to 12 million US dollars per MW; in addition there are large projects such as Microsoft (about 1 billion euros, opened in 2025) and Google in Kronstorf. Spread over a few years this is roughly 0.5 to 1 billion euros per year, or 0.1 to 0.2% of GDP. The bottleneck is the grid connection: the grid operator APG reports requests for about 6,000 MW. |

## Work with people

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Share of the workforce in work with people | `hsh` | 25% | Rough estimate | A rough estimate without a source: leadership, advice, sales, teaching, care and support together. The line to other cognitive work is blurred. |
| Share that customers leave to a machine | `hacc` | 20% | Judgement call | No empirical basis. Depends on how much customers trust machines and may change over the years. |
| Delay in work with people | `tauH` | 8 years | Judgement call | No empirical basis. |

## Demography

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Workforce shrinks per year | `demog` | 0.2% | Calculated from search results | According to the 2025 population projection (main variant) the population aged 15 to 64 falls by 6.1% between 2024 and 2050, about 0.24% a year. |
| Vacancies today | `vac` | 3% | Calculated from search results | Job vacancy rate of 2.8% in the third quarter of 2026, 3.2% on average in 2025 (Statistics Austria). |

## Sovereign wealth fund

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Contribution per year | `fin` | 1% | Judgement call | A political decision that can be chosen freely. |
| Years of contributions | `fyears` | 10 years | Judgement call | A political decision that can be chosen freely. |
| Base return per year | `fbase` | 4% | Judgement call | Long-term real return of a broad equity fund. |
| Extra return per percentage point of worldwide adoption | `fextra` | 1 | Judgement call | Zero if share prices already contain the success of the AI companies at the time of purchase. |
| Payout to the budget | `fpay` | 4% | Judgement call | A political decision that can be chosen freely. |

## Export competition

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Delay abroad compared with Austria | `fspeed` | 70% | Judgement call | No empirical basis. |
| Brakes also apply abroad | `fbrake` | 0% | Judgement call | Starting value 0: other countries do not brake. Their brakes are derived from the Austrian ones, not from a labour market of their own. |
| Cost advantage at full conversion | `eadv` | 20% | Judgement call | Rough calculation: cognitive work is 30% of costs, times a 70% saving. |
| Price sensitivity of exports | `elast` | 1.5 | Judgement call | Usual estimates lie roughly between 1 and 2. |
| Price sensitivity of exports, in variant C | `elast` | 1.5 | Researched, source in docs/CALIBRATION.md | For Austria: 0.3 to 0.6 in the short run (OeNB 2017), about 1.0 in the long run (WIFO); in general 1.75 to 2.25 after seven to ten years (Boehm, Levchenko, Pandalai-Nayar 2023). 1.5 lies in the middle of this range. Sources in docs/CALIBRATION.md. |
| Share of GDP that depends on exports | `eshare` | 38% | Calculated from search results | Exports of goods and services in 2025 about 55% of GDP, of which about 70% is domestic value added. The value-added share comes from an older report. |
| GDP loss at which politics gives up the brake | `egive` | 3% | Judgement call | No empirical basis. |

## Demand abroad

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Share of possible growth abroad that turns into demand | `xabs` | 100% | Judgement call | At 100% demand abroad grows as much as those economies could produce in addition. No empirical basis. |

## Prices and wages

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Flexibility of prices | `pflex` | 1 | Calibrated on the model, see docs/CALIBRATION.md | Set so that a price deviation against the world is halved in about four years in the model; research names three to five years. |
| Pace of wage adjustment upwards | `wsp` | 35% | Judgement call | Based on the wage formula of the social partners (inflation plus part of productivity). Not researched. |
| Wage pressure from unemployment | `wu` | 1.5 | Researched, source in docs/CALIBRATION.md | Wage curve: 10% more unemployment lowers wages by about 1% (elasticity −0.1, Blanchflower and Oswald, also for Austria). The curve is bent and the model uses a straight line: 1.5 matches it at 9 to 12% unemployment and understates the effect of small rises. |
| Monetary and demand policy | `kpol` | 30% | Judgement call | No empirical basis for the speed. Without this reaction demand stays missing for good in the model; experience says that central banks and governments do not allow that for decades. |

## Wealth and caution

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Spending out of wealth per year | `omega` | 3% | Researched, source in docs/CALIBRATION.md | ECB papers estimate about 3 cents of consumption per euro of wealth for the euro area (median households 3.1 cents, the richest group 0.4 cents). |
| Precautionary saving | `prec` | 1 | Judgement call | No empirical basis. |
| Minimum payout of profits | `pay` | 60% | Judgement call | No empirical basis. Firms pay out more when they invest less. |

## Retraining and the labour force

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Duration of retraining | `retr` | 2 years | Judgement call | An apprenticeship or vocational course takes two to three years. |
| Share that cannot move | `immob` | 50% | Judgement call | No empirical basis. Age, health and place of residence limit moves. |
| Performance after the move | `mprod` | 80% | Researched, source in docs/CALIBRATION.md | Austrian administrative data: ten years after a job loss wages are still about 8% lower, in the most affected quarter almost 30%. The model starts at −20% and catches up with a time constant of ten years; this gives −7% after ten years. |
| Early withdrawal per year | `early` | 5% | Judgement call | No empirical basis. Austria has a long tradition of early retirement. |
| Immigration when work is scarce | `mig` | 0.3% | Judgement call | No empirical basis. |
| Shorter hours with higher income | `hinc` | 0.1 | Researched, source in docs/CALIBRATION.md | Boppart, Krusell and Wallenius: the income effect outweighs only slightly; the elasticity of labour supply to the wage is −0.10. |
| Saturation becomes free time | `hsat` | 30% | Judgement call | No empirical basis. The direction follows from saturation itself: what nobody wants to buy is not produced for long. |

## Limits and costs of the changeover

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Tasks that stay with people | `over` | 10% | Scenario | Purely a scenario assumption: supervision, liability and responsibility stay with people. |
| Share of imitators | `imi` | 80% | Researched, source in docs/CALIBRATION.md | Bass diffusion models: imitation (0.38 on average) weighs far more than own initiative (0.03). The averages come from an overview whose original source was not checked. |
| Cost of the changeover | `conv` | 50% | Judgement call | No empirical basis. |
| Tool effect | `aug` | 20% | Researched, source in docs/CALIBRATION.md | Field experiments: 14% more cases resolved in customer support (Brynjolfsson, Li, Raymond), 26% more tasks completed with a coding assistant. 20% lies in between; it holds for tasks in which AI is used. |
| New tasks for people | `newt` | 30% | From memory, not verified | Historically new tasks have offset a large part of displacement (Acemoglu and Restrepo). The value is a judgement call. |
| Substitutability of people and machines | `sigi` | 0.3 | Researched, source in docs/CALIBRATION.md | The substitutability of labour and capital is 0.3 after correcting for biases (meta-analysis by Gechert and others of 121 studies; uncorrected 0.9). For tasks of people and AI there is no measurement yet; the value is carried over. |
| Cost floor of AI | `cfl` | 1% | Judgement call | Energy and chips have a price. No empirical basis for the level. |
| Cost floor of robots | `rfl` | 10% | Judgement call | Materials and maintenance have a price. No empirical basis for the level. |
| Acceptance rises with the price | `hpr` | 0.5 | Judgement call | No empirical basis. |
| Effect of a slump on replacement | `phic` | 0 | Judgement call | The direction is disputed in research: crises slow investment but raise cost pressure. Hence 0. |
| Innovation without own changeover | `iabs` | 30% | Judgement call | No empirical basis. |
| Permanently faster progress through AI | `gai` | 1% | Judgement call | No empirical basis; the range in the literature runs from no permanent effect to strongly accelerated growth. The value is set to 1 percentage point, which gives about 2% per year together with the trend. |

## Ownership and profit shifting

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Foreign ownership of domestic firms | `fown` | 25% | Researched, source in docs/CALIBRATION.md | Statistics Austria: foreign-controlled enterprises generate 25% of gross value added. |
| Profit shifting | `pshift` | 1 | Researched, source in docs/CALIBRATION.md | Meta-analyses: semi-elasticity of reported profits to the tax difference 0.8 (Heckemeyer and Overesch) to 1.0 (Beer, de Mooij and Liu; 1.5 for the most recent years). |

## The state as an actor

| Control | Id | Starting value | Status | Rationale |
|---|---|---|---|---|
| Taxes on consumption | `tc` | 20% | Rough estimate | VAT and excise duties are about 11% of GDP with consumption of a good half of GDP. From memory. |
| Spending follows the economy | `gy` | 50% | Judgement call | No empirical basis. |
| Ageing per year | `age` | 0.06% | Researched, source in docs/CALIBRATION.md | European Commission, 2024 Ageing Report: Austria’s age-related spending rises from 27.7% of GDP (2022) to 29.5% (2050), about 0.06 percentage points a year. |
| Package: share of taxes | `ctax` | 50% | Judgement call | A political decision. |
| Surplus for public services | `gpub` | 30% | Judgement call | A political decision. |
| Public jobs for the unemployed | `pjob` | 0% | Judgement call | A political decision. Starting value 0: the instrument is off. |
| Short-time work | `kua` | 30% | Judgement call | Based on short-time work in 2009 and 2020. Not researched. |
| Attrition in the public service per year | `attr` | 10% | Judgement call | Set so that the public sector changes over about as fast as the regulated industries. Retirements alone would be about 3.4% a year (Federal Chancellery 2025: 44% of federal employees retire within the next 13 years); job changes and posts that are not filled again come on top. |
| Interest premium with higher debt | `rprem` | 0.3% | Researched, source in docs/CALIBRATION.md | European Commission (Pamies, Carnot, Patarau 2021): one percentage point more debt raises the spread by about 3 basis points, that is 0.3 points per 10 points of the debt ratio; up to twice that at high debt. |

## Assumptions fixed in the model

| Assumption | Value | Status | Rationale |
|---|---|---|---|
| Share of the workforce doing mainly cognitive work | 55% | Calculated from search results | Professionals, technicians and clerical workers according to the 2025 microcensus (Statistics Austria), plus about 5% managers as an estimate. Not checked against the original table. |
| Wage share | 58% of GDP | Calculated from search results | Compensation of employees according to WIFO, GDP from memory, scaled up to the whole workforce including the self-employed. |
| Cognitive work already replaced at the start of 2027 | 3% | Judgement call | No empirical basis. |
| Sector shares of cognitive work | 40% private sector, 35% regulated industries, 25% public sector | Judgement call | Not adapted to Austria. |
| Area shares of physical work | 35% factories and logistics, 35% construction and trades, 30% care and personal services | Judgement call | Not adapted to Austria. |
| Robot delay by area | single, double, triple | Judgement call | No empirical basis. |
| Delay of the export loss | 3 years | Judgement call | No empirical basis. |
| Delay of the wage adjustment | 4 years | Judgement call | Existing contracts continue. |
| Jobs lost per percent of GDP lost | 0.5% | Judgement call | Based on Okun’s law. |
| Floor of the demand brake | 0.2 | Judgement call | Prevents the changeover from stopping completely. |
| Growth of pensions | in real terms with trend GDP | Judgement call | Ageing would raise spending and is not included. |
| Pace of the reduction in working hours | 2 percentage points per year | Judgement call | No empirical basis. |
| Delay of new work from growth | 2 years | Judgement call | No empirical basis. |
| Unfilled jobs at most | 10% of the workforce | Judgement call | Technical floor. |
| Variant C: share of capital in production | 0.3 | From memory, not verified | Usual value in growth models. |
| Variant C: depreciation of capital | 7% per year | Judgement call | No empirical basis. |
| Variant C: investment and public purchases in the starting year | 22% and 20% of GDP | From memory, not verified | Order of magnitude of the national accounts. Consumption and imports result as the remainder. |
| Variant C: household wealth and net foreign assets | 4 and 0.2 years of GDP | From memory, not verified | Not verified. |
| Variant C: usual profit tax abroad | 25% | Judgement call | No empirical basis. |
| Variant C: share of research in cognitive work | 5% | Judgement call | No empirical basis. |
| Variant C: share of transfers that is spent | 95% | Judgement call | No empirical basis. |
| Variant C: new entrants to the labour force per year | 2.5% | Rough estimate | With about 40 years of working life. |
| Variant C: at-risk-of-poverty rate in the starting year | 14% | From memory, not verified | Not verified. The further path is an approximation from the incomes of the groups. |
