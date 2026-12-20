# Review of the model and how variant C answers it

*Deutsch: [PRUEFUNG.md](PRUEFUNG.md)*

This document records the review of December 2026 and what became of it. The question of the review was: do variants A and B represent the mechanisms of the real economy well? Parameters and starting values were not the subject; they can be fitted later.

## How the review was done

Ten reviewers each took one view of the model: dynamics, accounting, public finances, demand, society, labour, literature, open economy, production and technology. Each read the code, ran the model with changed inputs and compared it with what is known about real economies. Together they reported 109 findings. The key numbers were then recomputed independently before they were used here. The literature was checked from abstracts and summaries, not from the full papers, so the comparisons with published models are indicative.

Variants A and B are unchanged, so that earlier results stay reproducible. Their weaknesses are documented here. Variant C (`js/modelc.js`) is a new calculation that answers the findings: 92 are answered, 15 partly and 2 remain open. The list at the end says which.

## What is sound in A and B

- The numerics: halving the time step changes GDP in 2050 by less than 0.1%, nothing oscillates, and a temporary shock dies out.
- The chain from capability through sector delays to adoption, and robots as a second, slower wave.
- Public debt and the fund add up their flows without error; lost levies and wage replacement hang on the same lost wage sum.
- Variant B's production from tasks, where the tasks that still need people limit output, is the form most research models use.
- Separating GDP from national income, and making the imported share of AI services explicit, is the right idea for a country without AI providers of its own.

## The main findings

### 1. The circular flow is not closed

Income that is not spent goes nowhere, and nothing reacts when output finds no buyer: not prices, not interest, not investment, not wealth. A closed economy can therefore not sell a productivity gain at all. Without exports, GDP in 2050 is 0.98 (A) and 0.96 (B) times the trend without AI, although potential output is almost twice the trend. The demand gap never stabilises: 23% of GDP in 2050 and 92% in 2090 in A, 35% and 146% in B. The slider `mult` is a loop gain on top of a gap that already contains the multiplier; moving it from 0 to 2 changes GDP in A from 2.52 to 0.85.

**Variant C:** GDP is the sum of consumption, investment, public purchases and exports minus imports. Demand comes from the incomes of the step before, so the multiplier arises by itself and `mult` is gone. Unspent income becomes household wealth, and part of wealth is spent. Prices give way while capacity is idle, interest falls in a slump, investment follows expected sales. Demand above capacity is imported. The sector balances close to rounding error in every step. A closed economy now reaches about twice the trend.

### 2. The rest of the world closes the model silently

In A and B, 38% of extra output is exported without imports in return. This implies an additional external surplus of 13 to 15% of GDP that is booked nowhere. The result depends on it: with the export share between 0 and 0.7, GDP in 2050 is between 1.20 and 2.55 in A and between 1.21 and 3.86 in B. There is no price against the world, so wages and slack never reach exports, and lost exports lower GDP but nobody's income.

**Variant C:** exports and imports react to the price of Austrian goods against the world. That price follows the cost advantage at home and abroad, wages against the wage that clears the market, and idle capacity. World demand grows with the changeover abroad and saturates as well. The current account and the net claims on other countries are tracked; foreign owners receive their share of profits; AI services are imported at a price per use.

### 3. Labour

Variant A has no equation for the demand for labour: output does not depend on how many people work. In variant B a lack of demand never makes anyone redundant, so a gap of 26 to 35% coexists with full employment, and wages are market-clearing prices without any stickiness. Moving between kinds of work is instant and free. The labour force reacts to nothing.

**Variant C:** one equation for all kinds of work: firms employ as many people as pay at the agreed wage and as can be sold. Agreed wages follow the market-clearing wage slowly upwards; downwards only overpayments melt, never below the collectively agreed minimum. Changing the kind of work takes retraining time, is open to the mobile part only and costs productivity at first. Each year a cohort enters and chooses work with prospects. Early retirement, immigration, short-time work, public jobs and the rule that the public sector sheds posts only as people leave are available as mechanisms.

### 4. Saturation and free time

Saturation turned unspent purchasing power into lost output, with the multiplier on top. Voluntary free time was the sum of a yearly flow: hours fell every year until a cap of 50%, and the same free time was counted as unsold output. This produced most of variant B's wage gains and its working-time result. The two policy presets hide a lack of full-time jobs of 30% and 25% behind shorter hours.

**Variant C:** what is not spent on goods buys services from people (share `sppl`) or is saved and stays in wealth; the ceiling for goods moves up with new products. Hours by choice approach a level that depends on income (`hinc`). Statutory cuts cost output (`heff`) and are taken back when unemployment falls. The tile “missing full-time jobs” shows what shorter hours cover.

### 5. The state

Public spending was frozen at trend GDP while revenue followed the boom; the automatic surplus went to households. That alone produced the payout of 15% of GDP in B. Pensions fell from 15% of GDP to 9.7% (A) and 7.3% (B) without any decision. The real interest rate was fixed, so debt was free. Profit tax and automation levy were charged on the same base: the presets take 1.24 and 1.48 times the profit, hidden by a limit. No tax base reacted to its rate, and consumption taxes were missing.

**Variant C:** public purchases follow GDP in part (`gy`), ageing adds to them (`age`), pensions follow wages. Interest follows growth and rises with the debt ratio (`rprem`). The levy is deducted before the profit tax, and profits move abroad as far as the tax is above the usual rate elsewhere (`pshift`). There is a consumption tax (`tc`). The deficit limit works through a package that grows gradually, partly through taxes (`ctax`), and cuts purchases by 10% at most. Contributions to the fund count under the limit. A surplus can be paid out or spent on public services (`gpub`).

### 6. Technology and production

Extra output needed no capital. Computing capacity was bought with a fixed share of GDP whatever was used: 99.9% of it stood idle, and a higher ceiling lowered income. Every brake changed only the speed of the changeover; machine costs fell to zero. The effect of weak demand on the changeover had a fixed sign although the evidence is mixed. Idle capacity counted as thinking power: the innovation block gave 24% where the documentation said 14%. There were no new tasks for people, no tool effect and no cost of converting.

**Variant C:** production uses capital, which follows from investment. In each kind of work, machines and people share the tasks according to price (`sigi`); between the kinds of work the scarce one limits output (`sig`). People keep a share of the tasks for supervision (`over`). Costs have a floor (`cfl`, `rfl`). AI is paid by use; robots and data centres are built as needed. Only thinking power that is paid for counts as research. Imitation (`imi`), conversion costs before the gain (`conv`), the tool effect (`aug`), new tasks (`newt`) and a demand effect of either sign (`phic`) are mechanisms with their own controls.

### 7. Distribution, switches and artefacts

All gains and losses landed in one household, so abolishing wage replacement left every headline number of A unchanged. Some switches did nothing (robots stayed on) and some sliders had no effect. Hard-coded limits set results outside the defaults (output at least 30% of potential in B).

**Variant C:** four groups of households (people in work, people without work, pensioners and recipients, owners) with different spending behaviour, their incomes shown in a chart, and a rough poverty indicator. A test (`test/variants.test.js`) checks for each variant that every control and switch shown changes a result and that every hidden one does not.

## Calculation errors in A and B

These are errors, not modelling choices. They are left in A and B so that earlier results can be reproduced, and they do not exist in C.

- Profit tax and levy on the same base can take more than 100% of the profit.
- Free time is summed up without a target and counted twice.
- The robot switch does not switch robots off completely.
- Several sliders have no effect in one of the variants.
- The innovation effect is 24% where the documentation says 14%.
- National income and the profit base move the wrong way when exports change.

## Second evaluation of the mechanisms of C

After the calibration an independent pass checked whether the mechanisms of variant C are realistic. It found twelve points. Seven are corrected, the last ones together with the position against the rest of the world ([CALIBRATION.md](CALIBRATION.md)); the others are open.

| Point | Finding | Status |
|---|---|---|
| E1 | The home country devalued against a world in which even more stayed unsold | corrected: prices react to the gap at home against the gap abroad; the world is calculated with the same model |
| E2 | The gap is the lag of a price rule; demand policy cannot close it | corrected: a common monetary and demand policy closes missing demand over time (`kpol`) |
| E3 | Saturation is the only source of the gap | corrected: saturation becomes free time (`hsat`) |
| E4 | No unemployment from technology itself: the wage equation hardly binds, and with high substitutability (`sigi` 2) the result tips over | open |
| E5 | The path of robots was the fixed ceiling on investment | corrected: what pays and what the world can deliver is bought |
| E6 | The interest rule caused a recession at the start (GDP in 2029 4.1% below trend) | corrected: interest follows the return on capital; the debt premium only hits the state |
| E7 | New tasks lowered wages and GDP | corrected: they come on top of the work of people |
| E8 | The peak of unemployment around 2050 is friction and cycle, not structure | open |
| E9 | Work with people has no ceiling of acceptance (habit grows without bound) | open |
| E10 | Lower prices raise the wealth of households | open |
| E11 | World and home produced with different technology | corrected: the same production function |
| E12 | Research is capped by the cost floor of AI | open |

## Limits of variant C

- **Only part of the values is researched.** Fourteen values of variant C were researched or calibrated after the review ([CALIBRATION.md](CALIBRATION.md)). The default gives GDP in 2050 at 3.5 times today's level. Given the assumptions of published studies the model returns their order of magnitude, so the level follows from the scenario; it still depends strongly on values without a basis (the price elasticity of trade, `over`, the cost floors).
- **One relative price, no price level.** There is a price of Austrian goods against the world, but no inflation. Public accounts and wages are in units of domestic output (findings on prices in the budget and on deflated wages: open or partly).
- **The world is the same model with the same values.** It is calculated as a closed economy with its own pace. It takes all values of the home country, including those of policy: who introduces a levy at home introduces it abroad as well in the model. Only its labour force does not shrink. There are no regions of the world with different paces.
- **Monetary and demand policy is an assumption that decides the result.** Without it (`kpol` 0) demand stays missing for good in the closed world economy, and unemployment reaches about 39% in 2050. With it the gap stays below 16% until 2090. It is a reduced form: households spend more of their income; interest, money and public budgets of the world are not shown one by one. There is no basis for its speed.
- **Working hours fall a lot.** With the default values people in work have 43% shorter hours in 2050 (20 points by law, the rest by choice) and about 70% in 2060. This follows from the saturation limit (`cmax`) and the speed `hsat`, for which there is no basis. The rule looks at all households together, not at who is saturated. After 2050 wages rise to a multiple in the model, because the few hours of people remain the bottleneck; these figures are not reliable.
- **The end state is an assumption.** After the changeover growth settles at the trend plus permanently faster progress through AI (`gai`, 1% a year, without basis); the run is stable until 2120 with the default values (test). In it people work about 80% shorter hours. Without a ceiling (`over` 0), without work with people or without demand policy there is no stable end state. The price against the world drifts slowly upwards after 2060 (1.19 in 2120).
- **Limits remain.** The relative price is held between 0.3 and 3; with the default values the limit is not reached until 2120. The series `lim` counts the steps in which this happens.
- **Without fiscal policy a closed economy keeps a gap** of about 10% in 2050.
- **Poverty risk is a rough indicator**, derived from the incomes of the groups, not from a distribution.
- **The political brake** looks at each kind of work, not at exposed and sheltered industries; a reaction through redistribution exists only as the tax share of the package.
- **Energy and land** are not inputs; the fund's return carries no risk; the provider margin still falls with the calendar.
- The optimised policy sets exist only in variant A.

## All findings

Weight as given by the reviewers. “Answered” means that variant C contains a mechanism for it and a test in `test/modelc.test.js` or `test/variants.test.js` covers it; it does not mean that the mechanism is calibrated.

### Dynamics

| No. | Weight | Variants | Finding | In variant C |
|---|---|---|---|---|
| 1 | critical | A+B | Potential output has no pull on spending: without exports AI adds nothing to GDP, and nothing closes the gap over time | answered |
| 2 | critical | A+B | The GDP gain is an export injection from a rest of the world without a demand problem; a world of identical economies collapses to the closed-economy result | answered |
| 3 | high | A+B | Two multipliers are stacked: the response to a demand shortfall is 2 to 2.7 at mult = 1, with a cliff inside the slider range | answered |
| 4 | high | A+B | Free time is the integral of a flow: hours fall year after year without a target, are also counted as unsold output, and cost households nothing | answered |
| 5 | high | A+B | A fixed saturation ceiling against unbounded potential: the gap never stabilises and 2050 is a point on a steep path, not a state | answered |
| 6 | medium | A | Variant A: labour is not an input to output, and unemployment is a stock that nothing clears | answered |
| 7 | medium | A+B | Fiscal levers have no behavioural cost and excess demand is clamped away, so the policy presets sit on slider bounds | answered |
| 8 | medium | A+B | Computing investment runs at its ceiling regardless of use: capacity reaches a thousand times all cognitive work and a higher ceiling lowers income | answered |
| 9 | medium | B | Variant B outside sig 0.3 to 0.8: from sig 0.9 upwards GDP is exactly the hard-coded 30% floor times an exploding potential | partly |
| 10 | medium | A+B | Clamp audit: which limits bind when, and which hard-coded numbers are hidden behavioural parameters | partly |
| 11 | medium | A+B | Switches that do not do what they say: robots stay on, compute scarcity and the political brake are inert | answered |
| 12 | medium | B | In B the inputs hired for last period’s sales can produce 40% more than is sold, so a 35% gap coexists with full employment and rising wages | answered |
| 13 | low | B | The no-AI limit of variant B is not the trend: output is floored at trend while demography raises wages and improves the budget | answered |

### Accounting

| No. | Weight | Variants | Finding | In variant C |
|---|---|---|---|---|
| 1 | critical | A+B | Income that is not spent has no destination: a closed economy cannot sell a productivity gain, and growth rests on one outside injection | answered |
| 2 | critical | A+B | Domestic spending has no import content and the external account is not tracked: implied surplus of 14% to 16% of GDP | answered |
| 3 | critical | A+B | Voluntary working-time reduction integrates a flow: sfree is a speed, the cap of one half is the end point, and the free-time share is booked twice | answered |
| 4 | high | A | Variant A: output does not depend on how many people work or how long | answered |
| 5 | high | A+B | Export share changes move output and jobs but not incomes; the profit base moves the wrong way | answered |
| 6 | medium | A+B | The demand gap is an exact expenditure identity but mixes three causes, treats all of them as a slump, and nothing closes it | answered |
| 7 | medium | A+B | Public sector: the wage saving and the output gain are each counted twice | answered |
| 8 | medium | A+B | The budget stands on two bases: baseline spending and most taxes stay on trend, and in variant B the state taxes wage gains that it does not pay | answered |
| 9 | low | A+B | The slider mult rescales a gap that already contains the full multiplier, and floors break output = demand outside the default | answered |
| 10 | low | A+B | National income and several small flows have no counterpart | answered |
| 11 | low | A | The unemployment stock of variant A mixes stock and level terms: a temporary slump leaves unemployment lower | answered |
| 12 | low | A+B | Investment in computing and robots ignores utilisation and sales | answered |

### Public finances

| No. | Weight | Variants | Finding | In variant C |
|---|---|---|---|---|
| 1 | critical | A+B | The state is frozen at trend GDP while its revenue follows the boom; the automatic surplus is handed to households | answered |
| 2 | high | A+B | Fixed real interest rate, independent of growth and debt: debt has no cost and debt-financed spending is a free lunch | answered |
| 3 | high | A+B | Profit tax and automation levy are charged on the same gross base and together exceed 100% of the profit; both policy presets depend on it | answered |
| 4 | high | A+B | Profit taxation has no behavioural margin: GDP and national income rise with the tax rate up to 90%, and moving data centres home is free | answered |
| 5 | high | A | The state only pays, cuts or brakes: public employment, short-time work, early retirement and retraining are missing | answered |
| 6 | medium | A+B | Consumption taxes do not exist | answered |
| 7 | medium | A+B | The political reaction is a uniform national brake that is withdrawn because of export losses it did not cause; a sector-specific brake and the redistributive reaction are missing | partly |
| 8 | medium | A+B | The automation levy is assumed to be borne by foreign AI providers and is raised on a base that no tax office can observe | answered |
| 9 | medium | A+B | The tax wedge on labour has no influence on the choice between people and machines; moving levies from wages to value added is not a lever | partly |
| 10 | medium | A+B | The sovereign fund is a riskless leveraged carry outside the deficit ceiling; contributions continue while benefits are cut | partly |
| 11 | medium | A+B | The deficit ceiling is an instant, spending-only reaction that cuts wage replacement first; revenue measures, lags and a debt anchor are missing | answered |
| 12 | medium | A+B | Budget flows in no-AI prices are divided by volume GDP; the fall in prices never reaches the public accounts | open |
| 13 | medium | A+B | Profit-tax base: export losses raise it and export gains lower it, and the state’s own wage savings are counted in firms’ profit a second time | answered |
| 14 | high | A+B | One saturating representative household decides whether fiscal transfers work at all | answered |

### Demand

| No. | Weight | Variants | Finding | In variant C |
|---|---|---|---|---|
| 1 | critical | A+B | The rest of the world silently closes the model: extra output is exported, domestic spending is never imported, and the surplus is booked nowhere | answered |
| 2 | critical | A+B | Voluntary shorter hours are integrated without limit and counted twice; this drives the wage and hours results of variant B | answered |
| 3 | high | A+B | Saturation turns unspent purchasing power into lost output with a multiplier; once it is on, GDP is set by the saturation rule and not by the technology | answered |
| 4 | high | A+B | `mult` is a loop gain, not a multiplier: the effective multiplier is 2 to 5 | answered |
| 5 | high | A+B | Investment has no behaviour of its own: a fixed share of profits, and machine capacity is built whatever is sold | answered |
| 6 | high | A+B | No variable brings supply and demand back together: the pass-through share never reacts to idle capacity | answered |
| 7 | medium | A+B | Output lost to foreign competitors or below trend reduces GDP but nobody’s income | answered |
| 8 | medium | A+B | Unspent income disappears: no wealth stock, no return, no claim on anyone | answered |
| 9 | medium | A+B | One representative household: no precautionary saving, losses netted against gains before saturation, payouts treated like any other income | answered |
| 10 | medium | A+B | The demand brake slows labour-replacing adoption in a slump; for cost-cutting automation the evidence points the other way | answered |
| 11 | medium | A+B | The real interest rate is a constant, unrelated to growth, saving or the gap | answered |
| 12 | medium | A+B | The closure is one-sided: demand above potential vanishes without a trace | answered |
| 13 | medium | B | Outside the default the hard-coded floor Y >= 0.3 x potential sets GDP | answered |
| 14 | low | A+B | Public wage savings are booked on all replaced public posts, lost public wages only on the net unemployed | answered |

### Society

| No. | Weight | Variants | Finding | In variant C |
|---|---|---|---|---|
| 1 | critical | A+B | Voluntary free time is an integrator stopped only by a 50% cap: it produces variant B’s wage boom and, after 2050, dissolves variant A’s unemployment | answered |
| 2 | high | A+B | One representative household: benefits for the displaced and payouts to everyone are perfect substitutes, and no result shows who loses | partly |
| 3 | high | A | Variant A: the wage of those still employed cannot share in productivity, so the wage share is an arithmetic residual (22%) with the opposite sign to variant B | answered |
| 4 | high | A+B | Taxes on profits do not move the tax base, and levy plus profit tax can collect up to 148% of the profit | answered |
| 5 | high | A | Variant A: statutory cuts in working hours are free: no loss of output, no export cost, and the cut never reverses | answered |
| 6 | high | A+B | The political brake changes no headline result: it reads only total unemployment and slows sheltered and exposed sectors alike | partly |
| 7 | high | A+B | The labour force reacts to nothing: no early retirement, no migration, no turnover of cohorts; the displaced stay unemployed for decades | answered |
| 8 | medium | A+B | Income that is saved disappears: no private wealth, no return on it, no spending out of it | answered |
| 9 | medium | A+B | National braking leaks through the home market: only the export share is exposed to faster competitors | answered |
| 10 | medium | B | Variant B: low unemployment after 2040 rests on moving 22% of all workers out of office work without cost, training time or age limit | answered |
| 11 | medium | A+B | Customer acceptance is a constant: it does not grow with experience and does not react to the price of human work | answered |
| 12 | medium | A+B | Lost exports raise the profit base, and substitution above 1 explodes in variant B | answered |

### Labour

| No. | Weight | Variants | Finding | In variant C |
|---|---|---|---|---|
| 1 | critical | B | Variant B: a demand shortfall never makes labour redundant; a 26% output gap coexists with 0% unemployment | answered |
| 2 | high | B | Variant B: wages are instantaneous market-clearing prices; no rigidity, no bargaining | answered |
| 3 | high | A | Variant A has no labour-demand equation: people stay employed when no task is left for them | answered |
| 4 | high | A+B | The labour force is exogenous: no participation, retirement or migration response | answered |
| 5 | high | A+B | Moving between kinds of work is instant, costless and age-blind in B; A has no kinds of workers at all | answered |
| 6 | high | A | Work-sharing in A is a pure lump-of-labour rule and removes up to the whole jobs deficit | answered |
| 7 | medium | A | Level terms and a proportional drain share one stock: a recession leaves unemployment permanently lower, and the demand gap costs jobs twice | answered |
| 8 | medium | A+B | The public sector as employer is missing: protected staff are dismissed like everyone else, and public jobs are not an instrument | answered |
| 9 | low | B | Variant B cannot produce less than trend: a shrinking labour force or shorter hours cost no output but double wages | answered |

### Literature

| No. | Weight | Variants | Finding | In variant C |
|---|---|---|---|---|
| 1 | high | A+B | Output multiplies without ordinary capital: the saving-investment-capital link of every published AI growth model is absent | answered |
| 2 | critical | A+B | The closure lies outside both camps of the literature: no published model lets unsold output persist with nothing adjusting | answered |
| 3 | critical | A+B | Satiation is modelled as unsold output; the literature models it as a shift of spending toward services and a slow decline in hours | answered |
| 4 | high | A | Variant A uses the Hulten-type gain but cuts its link to cost savings, machine costs and the re-employment of displaced labour | answered |
| 5 | medium | B | Variant B has no research channel: trend productivity stays exogenous | answered |
| 6 | medium | A+B | No reinstatement: the task set never gains new human tasks | answered |
| 7 | medium | A+B | The changeover costs nothing and pays off instantly: no complementary investment and no J-curve | answered |
| 8 | medium | A+B | Competitiveness depends only on the adoption lead; wage gains or declines never reach exports | answered |
| 9 | low | A+B | Machine income has no owner and no return: the foreign share of profits falls on a fixed schedule | partly |

### Open economy

| No. | Weight | Variants | Finding | In variant C |
|---|---|---|---|---|
| 1 | critical | A+B | No real exchange rate: wages, prices and slack do not move competitiveness | answered |
| 2 | high | A+B | The rent of AI providers is a calendar-decaying share of all automation profit, not a price, and it is booked inconsistently | partly |
| 3 | high | A+B | The rest of the world has no economy of its own: a foreign boom gives Austria nothing | partly |
| 4 | high | A+B | Export gains from a lead are booked as output without production capacity or buyers | answered |
| 5 | medium | A+B | No ownership and no foreign assets: foreign owners of Austrian firms do not exist | answered |
| 6 | high | A+B | Profits and production do not move: the levy and the profit tax act on a base that cannot leave | partly |
| 7 | low | A+B | Saturated foreigners buy nothing more: tourism and other exports of work with people are missing abroad | open |
| 8 | low | B | The labour force is closed: no migration or commuting in response to wages or unemployment | answered |

### Production

| No. | Weight | Variants | Finding | In variant C |
|---|---|---|---|---|
| 1 | critical | A+B | Extra output needs no buildings, equipment, energy or land: production has no input besides labour and AI/robot capacity | partly |
| 2 | high | B | Variant B: the wage share is set by the unresolved demand gap and the robot investment ceiling, not by technology | answered |
| 3 | high | A+B | Variant A’s innovation block is in effect a time trend, counts idle capacity as thinking power, and gives unbounded growth; variant B has no idea-based growth | answered |
| 4 | high | A | Variant A: the output gain per adopted job is a constant, unrelated to machine cost, machine quantity or re-employed labour | answered |
| 5 | high | B | Variant B: displaced people are fully productive in whatever tasks remain, and movers are fully productive in work with people | answered |
| 6 | medium | A+B | No tool effect: AI raises output only by replacing tasks, never by making the remaining workers more productive | answered |
| 7 | medium | B | Variant B: one elasticity (sig) governs four different things | partly |
| 8 | medium | A+B | Wages and the wage share are not deflated by the price cuts the model itself passes on | partly |
| 9 | low | B | Variant B: potential output cannot fall below trend | answered |

### Technology

| No. | Weight | Variants | Finding | In variant C |
|---|---|---|---|---|
| 1 | critical | A+B | The demand brake on adoption has a contested sign, acts on a gap that never closes, and decides variant B’s wage result | answered |
| 2 | high | A+B | Every brake changes only the speed of adoption; nothing limits its level except capability, which goes to 100% | answered |
| 3 | high | B | The ceiling for work with people is a fixed share that ignores price, yet it sets variant B’s potential output and wages | answered |
| 4 | high | A+B | Computing capacity is a stock bought with a fixed share of GDP: it is 99.9% unused, is charged regardless of use, and more of it lowers GDP | answered |
| 5 | medium | A+B | Machine costs fall geometrically to zero, are the same for every task, and affect only the speed of adoption | answered |
| 6 | medium | A+B | The adoption rule cannot produce an S-curve by itself: no imitation or competitive pressure, and no conversion cost before the gain | answered |
| 7 | medium | A | Variant A equates automated tasks with lost jobs; the same adoption path gives 17% peak unemployment in A and 6.5% in B | answered |
| 8 | medium | A+B | The foreign adoption path is capped by Austria’s own computing and robot capacity, so a compute-poor Austria cannot fall behind | answered |
| 9 | medium | A+B | The “thinking power” acceleration of adoption rests on idle capacity, duplicates the immaturity brake, speeds up legal and trust delays, and is switched off in variant B | partly |
