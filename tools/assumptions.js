// SPDX-License-Identifier: AGPL-3.0-or-later
// Generates docs/ASSUMPTIONS.md (English) and docs/ANNAHMEN.md (German) from js/config.js and js/i18n.js,
// so that the lists and the simulation can never drift apart.
// Usage: node tools/assumptions.js en|de   (prints to stdout)   or   node tools/assumptions.js --write
const fs = require('node:fs');
const path = require('node:path');
const { CTL, DEFC } = require('../js/config.js');
const { I18N } = require('../js/i18n.js');

// Status of a starting value.
const STATUS = {
  scenario: { de: 'Szenario', en: 'Scenario' },
  choice: { de: 'Setzung', en: 'Judgement call' },
  rough: { de: 'Überschlag', en: 'Rough estimate' },
  memory: { de: 'Aus dem Gedächtnis, nicht geprüft', en: 'From memory, not verified' },
  search: { de: 'Aus Suchergebnissen berechnet', en: 'Calculated from search results' },
  source: { de: 'Recherchiert, Quelle in docs/KALIBRIERUNG.md', en: 'Researched, source in docs/CALIBRATION.md' },
  fit: { de: 'Am Modell kalibriert, siehe docs/KALIBRIERUNG.md', en: 'Calibrated on the model, see docs/CALIBRATION.md' },
};
const NONE = { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' };
const FREE = { de: 'Frei wählbare politische Entscheidung.', en: 'A political decision that can be chosen freely.' };
const GIVEN = { de: 'Vorgabe des Szenarios.', en: 'Given by the scenario.' };
// Origin of each control: [status, rationale in both languages]
const SRC = {
  F0: ['scenario', { de: 'Vorgabe des Szenarios: Anteil der Denkarbeit, den KI Ende 2026 technisch leisten kann.', en: 'Given by the scenario: share of cognitive work that AI is technically able to do at the end of 2026.' }],
  F1: ['scenario', GIVEN],
  Fm: ['scenario', GIVEN],
  F2: ['scenario', { de: 'Folgt aus der Halbierung der Lücke ab Ende 2028.', en: 'Follows from halving the gap from the end of 2028.' }],
  half: ['scenario', { de: 'Vorgabe des Szenarios: asymptotische Annäherung an 100 %.', en: 'Given by the scenario: asymptotic approach to 100%.' }],
  tauP: ['choice', { de: 'Angelehnt an frühere Technologien (Cloud rund 6 Jahre), verkürzt, weil KI den Umbau teils selbst leistet. Für Österreich wegen vieler kleiner Betriebe etwas länger.', en: 'Based on earlier technologies (cloud about 6 years), shortened because AI does part of the conversion itself. Somewhat longer for Austria because of its many small firms.' }],
  tauR: ['choice', { de: 'Haftung und Zulassung in Medizin, Recht und Finanzen.', en: 'Liability and licensing in medicine, law and finance.' }],
  tauO: ['choice', { de: 'Dienstrecht und politische Abläufe.', en: 'Civil service law and political processes.' }],
  law: ['choice', { de: 'Kündigungsschutz in Österreich schwächer als in Deutschland, stärker als in den USA.', en: 'Dismissal protection in Austria is weaker than in Germany and stronger than in the USA.' }],
  sigma: ['choice', NONE],
  C0: ['rough', { de: 'Weltweit verarbeitete Tokens im Verhältnis zum Bedarf für alle Denkarbeit. Um etwa den Faktor zehn unsicher.', en: 'Tokens processed worldwide relative to what all cognitive work would need. Uncertain by about a factor of ten.' }],
  g: ['choice', { de: 'Fasst Zubau an Rechenzentren und Effizienzgewinne zusammen.', en: 'Combines new data centres and efficiency gains.' }],
  r: ['choice', NONE],
  rho: ['choice', NONE],
  q: ['memory', { de: 'Grundbetrag des Arbeitslosengeldes: 55 % des Nettoeinkommens.', en: 'Basic amount of unemployment benefit: 55% of net income.' }],
  phi: ['choice', NONE],
  cmax: ['scenario', { de: 'Reine Szenario-Annahme. Zur Einordnung aus dem Gedächtnis: Der reale Konsum pro Kopf hat sich in Österreich seit 1950 etwa vervierfacht bis versechsfacht, während die Arbeitszeit deutlich gesunken ist. Eine feste Grenze ist nicht belegt.', en: 'Purely a scenario assumption. For orientation, from memory: real consumption per head in Austria has risen roughly four- to sixfold since 1950, while working hours fell clearly. A fixed limit is not documented.' }],
  sppl: ['choice', NONE],
  sfree: ['choice', NONE],
  xabs: ['choice', { de: 'Bei 100 % wächst die Nachfrage im Ausland so stark, wie dessen Wirtschaft zusätzlich erzeugen könnte. Keine empirische Grundlage.', en: 'At 100% demand abroad grows as much as those economies could produce in addition. No empirical basis.' }],
  eta: ['choice', { de: 'Keine empirische Grundlage. Bestimmt zusammen mit der Arbeitszeit, wie hoch die Arbeitslosigkeit bleibt.', en: 'No empirical basis. Together with working hours it determines how high unemployment stays.' }],
  hmax: ['choice', { de: 'Politische Entscheidung, etwa die Viertagewoche.', en: 'A political decision, roughly the four-day week.' }],
  hthr: ['choice', NONE],
  hcomp: ['choice', { de: 'Ergebnis von Verhandlungen der Sozialpartner.', en: 'The outcome of negotiations between the social partners.' }],
  heff: ['choice', { de: 'Erfahrungen mit Arbeitszeitverkürzungen zeigen, dass nur ein Teil zu Neueinstellungen führt. Nicht recherchiert.', en: 'Experience with shorter working hours shows that only part leads to new hires. Not researched.' }],
  sav: ['choice', NONE],
  resp: ['rough', { de: 'Grobe Schätzung: Haushalte geben den größten Teil eines Kaufkraftgewinns wieder aus. Entscheidet mit darüber, ob die zusätzliche Produktion Käufer findet.', en: 'A rough estimate: households spend most of a gain in purchasing power again. One of the values that decide whether the additional output finds buyers.' }],
  cprof: ['rough', { de: 'Grobe Schätzung ohne Quelle. Entscheidet mit darüber, ob die zusätzliche Produktion Käufer findet: Bei 30 % bleibt dauerhaft ein Fünftel des BIP ungenutzt.', en: 'A rough estimate without a source. One of the values that decide whether the additional output finds buyers: at 30%, a fifth of GDP remains permanently unused.' }],
  mult: ['choice', { de: 'Üblicher Bereich für Multiplikatoren liegt etwa zwischen 0,5 und 1,5.', en: 'The usual range for multipliers is roughly 0.5 to 1.5.' }],
  prem: ['rough', { de: 'In der Industrie lagen die Überzahlungen der Angestellten zuletzt bei rund 20 bis 26 % (WIFO, Daten bis 2018). Gesamtwirtschaftlich dürfte der Wert niedriger sein; eine aktuelle Zahl für alle Branchen fehlt.', en: 'In industry the premiums of salaried employees were most recently about 20 to 26% (WIFO, data up to 2018). Across the whole economy the value is probably lower; a current figure for all industries is missing.' }],
  afull: ['choice', NONE],
  theta: ['choice', { de: 'Sozialpartnerschaft und starke Arbeitnehmervertretung reagieren früh.', en: 'Social partnership and strong employee representation react early.' }],
  pol: ['choice', NONE],
  abg: ['search', { de: 'Steuerkeil für Durchschnittsverdiener 47,1 % (OECD, Taxing Wages 2026, zitiert nach WKO).', en: 'Tax wedge for an average earner of 47.1% (OECD, Taxing Wages 2026, as cited by the Austrian Economic Chamber).' }],
  pass: ['choice', { de: 'Hängt vom Wettbewerb ab.', en: 'Depends on competition.' }],
  dom: ['choice', { de: 'Offen, ob die Gewinne bei ausländischen KI-Anbietern oder bei inländischen Anwendern anfallen.', en: 'Open whether the profits accrue to foreign AI providers or to domestic users.' }],
  tax: ['choice', { de: 'Zwischen Körperschaftsteuer (23 %) und Gesamtbelastung ausgeschütteter Gewinne (rund 44 %).', en: 'Between corporate income tax (23%) and the total burden on distributed profits (about 44%).' }],
  debt0: ['search', { de: 'Schuldenquote rund 82 % des BIP (Fiskalrat und BMF, Herbst 2026, aus Suchergebnissen).', en: 'Debt ratio of about 82% of GDP (Fiscal Advisory Council and Ministry of Finance, autumn 2026, from search results).' }],
  def0: ['rough', { de: 'Überschlag: Defizit rund 4 % des BIP, davon gleicht die Inflation real etwa 2 Punkte aus; abzüglich der realen Zinsen bleiben rund 1,5 %. Bleibt im Modell bis 2050 gleich.', en: 'A rough calculation: a deficit of about 4% of GDP, of which inflation offsets about 2 points in real terms; less real interest, about 1.5% remains. Stays the same in the model until 2050.' }],
  gsp: ['choice', { de: 'Politische Entscheidung.', en: 'A political decision.' }],
  gsave: ['choice', { de: 'Entspricht der Annahme im Export, dass KI rund 70 % der Lohnkosten spart.', en: 'Matches the assumption in exports that AI saves about 70% of wage costs.' }],
  lrate: ['choice', { de: 'Politische Entscheidung. Bleibt der Auslandsanteil der Gewinne beim heutigen Wert, reichen etwa 5 %, um Kürzungen bei Lohnersatz und Pensionen zu vermeiden. Sinkt er wie im Baustein Gewinnabfluss angenommen, kommt der Haushalt auch ohne Abgabe aus.', en: 'A political decision. If the foreign share of the profits stays at today’s value, about 5% is enough to avoid cuts in wage replacement and pensions. If it falls as assumed in the profit outflow block, the budget manages without the levy.' }],
  lbrake: ['choice', NONE],
  lexp: ['choice', { de: 'Hängt davon ab, ob die Abgabe wie eine Umsatzsteuer an der Grenze ausgeglichen wird.', en: 'Depends on whether the levy is adjusted at the border like VAT.' }],
  defmax: ['choice', { de: 'Das Defizit liegt 2026 bei rund 4 % des BIP und soll bis 2028 auf 3 % sinken; ein EU-Defizitverfahren läuft, die Schuldenquote beträgt rund 82 %. Der Spielraum für zusätzliche Lücken ist daher klein.', en: 'The deficit is about 4% of GDP in 2026 and is to fall to 3% by 2028; an EU excessive deficit procedure is under way, and the debt ratio is about 82%. There is therefore little room for additional gaps.' }],
  qmin: ['choice', { de: 'Politische Untergrenze, etwa in der Größenordnung einer Mindestsicherung. Nicht recherchiert.', en: 'A political floor, roughly of the order of a minimum income scheme. Not researched.' }],
  ix: ['scenario', { de: 'Reine Szenario-Annahme, Messwerte gibt es nicht. Mit 3 % je Verdopplung und den übrigen Ausgangswerten macht der Baustein 2050 rund 14 % des BIP aus.', en: 'Purely a scenario assumption; there are no measurements. With 3% per doubling and the other starting values the block accounts for about 14% of GDP in 2050.' }],
  iphys: ['rough', { de: 'Grobe Schätzung, in der Nähe des Anteils körperlicher Arbeit (45 %).', en: 'A rough estimate, close to the share of physical work (45%).' }],
  iacc: ['scenario', { de: 'Szenario-Annahme: KI übernimmt einen Teil der Arbeit, die die Umstellung selbst macht.', en: 'A scenario assumption: AI takes over part of the work that the changeover itself requires.' }],
  iexp: ['rough', { de: 'Grobe Schätzung, in der Nähe des Anteils des BIP, der an Exporten hängt.', en: 'A rough estimate, close to the share of GDP that depends on exports.' }],
  ic0: ['search', { de: 'Goldman Sachs schätzt die weltweiten KI-Investitionen 2026 auf 0,9 % des Welt-BIP und 2027 auf 1,3 %. Für Österreich in gleicher Höhe angesetzt, weil die Wirtschaft die Leistung mietet oder baut.', en: 'Goldman Sachs estimates global AI investment at 0.9% of world GDP in 2026 and 1.3% in 2027. Set at the same level for Austria, because the economy rents or builds the capacity.' }],
  icm: ['choice', { de: 'Goldman Sachs erwartet 1,4 % des Welt-BIP für 2028; für die USA allein werden rund 3 % genannt. Wie lange die Investitionen so hoch bleiben, ist offen.', en: 'Goldman Sachs expects 1.4% of world GDP for 2028; for the USA alone about 3% is quoted. How long investment stays that high is open.' }],
  ir0: ['search', { de: 'Der Robotikmarkt wird für 2025 und 2026 auf 50 bis 90 Mrd. US-Dollar geschätzt (ABI Research, Mordor Intelligence), das sind 0,04 bis 0,08 % des Welt-BIP.', en: 'The robotics market is estimated at 50 to 90 billion US dollars for 2025 and 2026 (ABI Research, Mordor Intelligence), that is 0.04 to 0.08% of world GDP.' }],
  irm: ['choice', NONE],
  idc: ['search', { de: 'Rund 170 MW sind in Österreich konkret in Entwicklung (Colliers 2026), bei Baukosten von 11 bis 12 Mio. US-Dollar je MW; dazu Großprojekte wie Microsoft (rund 1 Mrd. Euro, 2025 eröffnet) und Google in Kronstorf. Über einige Jahre verteilt sind das grob 0,5 bis 1 Mrd. Euro pro Jahr, also 0,1 bis 0,2 % des BIP. Engpass ist der Stromanschluss: Der Netzbetreiber APG meldet Anfragen über rund 6.000 MW.', en: 'About 170 MW are under concrete development in Austria (Colliers 2026), at construction costs of 11 to 12 million US dollars per MW; in addition there are large projects such as Microsoft (about 1 billion euros, opened in 2025) and Google in Kronstorf. Spread over a few years this is roughly 0.5 to 1 billion euros per year, or 0.1 to 0.2% of GDP. The bottleneck is the grid connection: the grid operator APG reports requests for about 6,000 MW.' }],
  kc0: ['rough', { de: 'Grobe Schätzung ohne Quelle, passend zum Anteil von 20 % im Baustein Arbeitsmarkt. Die Kosten hängen stark davon ab, wie viel Rechenleistung eine Aufgabe braucht.', en: 'A rough estimate without a source, in line with the share of 20% in the labour market mechanism. The cost depends strongly on how much computing a task needs.' }],
  kcf: ['memory', { de: 'Der Preis je Rechenleistung ist in den letzten Jahren deutlich schneller gefallen; dafür brauchen anspruchsvollere Aufgaben mehr davon. 30 % ist eine vorsichtige Setzung.', en: 'The price per unit of computing has fallen much faster in recent years; in return, more demanding tasks need more of it. 30% is a cautious judgement call.' }],
  kr0: ['rough', { de: 'Grobe Schätzung ohne Quelle für einen vielseitigen Roboter samt Wartung und Energie, verteilt über die Lebensdauer. Um den Faktor zwei unsicher.', en: 'A rough estimate without a source for a versatile robot including maintenance and energy, spread over its lifetime. Uncertain by a factor of two.' }],
  krf: ['choice', { de: 'Angelehnt an Lernkurven der Industrie: Die Kosten sinken mit jeder Verdopplung der Stückzahl um einen festen Anteil. Kein Messwert für vielseitige Roboter.', en: 'Based on industrial learning curves: costs fall by a fixed share with every doubling of units produced. Not a measurement for versatile robots.' }],
  krimp: ['rough', { de: 'Grobe Schätzung: Österreich baut Maschinen und Teile, aber kaum vielseitige Roboter.', en: 'A rough estimate: Austria builds machinery and components, but hardly any versatile robots.' }],
  hsh: ['rough', { de: 'Grobe Schätzung ohne Quelle: Führung, Beratung, Verkauf, Unterricht, Pflege und Betreuung zusammen. Die Abgrenzung zur übrigen Denkarbeit ist unscharf.', en: 'A rough estimate without a source: leadership, advice, sales, teaching, care and support together. The line to other cognitive work is blurred.' }],
  hacc: ['choice', { de: 'Keine empirische Grundlage. Hängt davon ab, wie sehr Kunden Maschinen vertrauen, und kann sich über die Jahre ändern.', en: 'No empirical basis. Depends on how much customers trust machines and may change over the years.' }],
  tauH: ['choice', NONE],
  sig: ['choice', { de: 'Modelle der Forschung setzen Werte unter 1 an, oft um 0,5: Aufgaben sind aufeinander angewiesen. Messwerte für eine Wirtschaft mit KI gibt es nicht. Der Wert entscheidet stark über das Ergebnis.', en: 'Research models use values below 1, often around 0.5: tasks depend on each other. There are no measurements for an economy with AI. The value has a strong effect on the result.' }],
  wfl: ['rough', { de: 'Entspricht dem Lohn ohne die Überzahlung von rund 15 % über dem Kollektivvertrag, wie in Variante A.', en: 'Equals the wage without the overpayment of about 15% above the collective agreement, as in variant A.' }],
  mob: ['choice', NONE],
  xmob: ['choice', { de: 'Keine empirische Grundlage. Umschulung zwischen Büro und Handwerk oder Pflege dauert Jahre.', en: 'No empirical basis. Retraining between office work and trades or care takes years.' }],
  ihum: ['rough', { de: 'Grobe Schätzung. Die Dauer von rund fünf Jahren, bis junge Märkte automatisiert sind, ist fest eingestellt.', en: 'A rough estimate. The period of about five years until young markets are automated is fixed.' }],
  kfall: ['scenario', { de: 'Szenario-Annahme. Die Preise für gleiche KI-Leistung sind zuletzt um ein Vielfaches pro Jahr gefallen (aus dem Gedächtnis, nicht nachgeschlagen). Der Anteil der Anbieter am Gewinn sinkt langsamer, weil der Verbrauch je Aufgabe steigt und wenige Anbieter den Markt halten.', en: 'A scenario assumption. Prices for the same AI service have recently fallen several-fold per year (from memory, not looked up). The providers’ share of the profit falls more slowly, because use per task rises and a few providers hold the market.' }],
  kdom: ['search', { de: 'Österreich betreibt je nach Quelle 100 bis 220 MW Rechenzentren (Colliers, Mordor Intelligence, 2026), bei rund 100 GW weltweit (aus dem Ausblick von JLL abgeleitet). Das ist ein Viertel bis die Hälfte dessen, was Österreichs Anteil an der Weltwirtschaft von rund 0,45 % (aus dem Gedächtnis) entspräche. Für KI-Rechenleistung ist der Anteil kleiner, weil die Anlagen vor allem Cloud und Colocation bedienen; 10 % ist eine Setzung.', en: 'Depending on the source, Austria operates 100 to 220 MW of data centres (Colliers, Mordor Intelligence, 2026), against roughly 100 GW worldwide (derived from the JLL outlook). That is a quarter to a half of what would match Austria’s share of the world economy of about 0.45% (from memory). For AI computing the share is smaller, because the facilities mainly serve cloud and colocation; 10% is a judgement call.' }],
  kdomT: ['choice', { de: 'Politische und unternehmerische Entscheidung. Begrenzt durch Strom, Flächen und Kapital.', en: 'A political and business decision. Limited by electricity, sites and capital.' }],
  khalf: ['rough', { de: 'Grobe Schätzung für Bau, Stromanschluss und Genehmigung großer Rechenzentren. Die Kosten des Aufbaus sind nicht eingerechnet.', en: 'A rough estimate for building, grid connection and permits of large data centres. The cost of building them is not included.' }],
  kleak: ['rough', { de: 'Grobe Schätzung: Chips und die führenden Modelle kommen aus dem Ausland.', en: 'A rough estimate: chips and the leading models come from abroad.' }],
  psh: ['search', { de: 'Pensionsausgaben von 15,2 % des BIP laut Medienbericht (ORF). Unklar, ob Beamtenpensionen enthalten sind.', en: 'Pension spending of 15.2% of GDP according to a media report (ORF). Unclear whether civil servants’ pensions are included.' }],
  pmin: ['search', { de: 'Ausgleichszulagenrichtsatz 2026 (1.308 Euro) im Verhältnis zur durchschnittlichen Alterspension (rund 2.000 Euro, Dezember 2024, Statistik Austria). Grobe Näherung: Die Verteilung der Pensionen ist nicht berücksichtigt.', en: 'Minimum pension top-up level 2026 (1,308 euros) relative to the average old-age pension (about 2,000 euros, December 2024, Statistics Austria). A rough approximation: the distribution of pensions is not taken into account.' }],
  trend: ['search', { de: 'WIFO erwartet mittelfristig 1,0 bis 1,1 % Wachstum pro Jahr und ein Trendwachstum von 0,9 %; das IHS schätzt das Potenzialwachstum auf 0,8 %.', en: 'WIFO expects medium-term growth of 1.0 to 1.1% a year and trend growth of 0.9%; IHS estimates potential growth at 0.8%.' }],
  beta: ['choice', { de: 'Die einflussreichste Annahme im Finanzteil. Deutlich vorsichtiger als Modelle wie GATE von Epoch AI.', en: 'The most influential assumption in the fiscal part. Much more cautious than models such as GATE by Epoch AI.' }],
  zins: ['search', { de: 'Rendite zehnjähriger Bundesanleihen 2,7 % (Jänner 2026) abzüglich der für 2026 erwarteten Inflation von 2,2 bis 2,4 %.', en: 'Yield of ten-year federal bonds of 2.7% (January 2026) minus the inflation of 2.2 to 2.4% expected for 2026.' }],
  R0: ['choice', NONE],
  hr: ['choice', { de: 'Bestimmt zusammen mit dem Ausbau der Produktion die Arbeitslosigkeit nach 2035.', en: 'Together with the expansion of production it determines unemployment after 2035.' }],
  Cr0: ['choice', NONE],
  gr: ['choice', { de: 'Langsamer als Rechenleistung, weil Fabriken und Lieferketten nötig sind.', en: 'Slower than computing power, because factories and supply chains are needed.' }],
  tr: ['choice', NONE],
  eadvR: ['choice', NONE],
  demog: ['search', { de: 'Die Bevölkerung von 15 bis 64 Jahren sinkt laut Bevölkerungsprognose 2025 (Hauptvariante) bis 2050 um 6,1 % gegenüber 2024, das sind rund 0,24 % pro Jahr.', en: 'According to the 2025 population projection (main variant) the population aged 15 to 64 falls by 6.1% between 2024 and 2050, about 0.24% a year.' }],
  vac: ['search', { de: 'Offene-Stellen-Quote 2,8 % im 3. Quartal 2026, 3,2 % im Jahresdurchschnitt 2025 (Statistik Austria).', en: 'Job vacancy rate of 2.8% in the third quarter of 2026, 3.2% on average in 2025 (Statistics Austria).' }],
  fin: ['choice', FREE],
  fyears: ['choice', FREE],
  fbase: ['choice', { de: 'Langfristige reale Rendite eines breiten Aktienfonds.', en: 'Long-term real return of a broad equity fund.' }],
  fextra: ['choice', { de: 'Null, wenn die Kurse den Erfolg der KI-Firmen beim Kauf schon enthalten.', en: 'Zero if share prices already contain the success of the AI companies at the time of purchase.' }],
  fpay: ['choice', FREE],
  fspeed: ['choice', NONE],
  fbrake: ['choice', { de: 'Ausgangswert 0: das Ausland bremst nicht. Die Bremsen des Auslands werden aus den österreichischen abgeleitet, nicht aus einem eigenen Arbeitsmarkt.', en: 'Starting value 0: other countries do not brake. Their brakes are derived from the Austrian ones, not from a labour market of their own.' }],
  eadv: ['choice', { de: 'Überschlag: 30 % Anteil der Denkarbeit an den Kosten mal 70 % Ersparnis.', en: 'Rough calculation: cognitive work is 30% of costs, times a 70% saving.' }],
  elast: ['choice', { de: 'Übliche Schätzungen liegen etwa zwischen 1 und 2.', en: 'Usual estimates lie roughly between 1 and 2.' }],
  eshare: ['search', { de: 'Exporte von Waren und Dienstleistungen 2025 rund 55 % des BIP, davon rund 70 % heimische Wertschöpfung. Der Wertschöpfungsanteil stammt aus einem älteren Bericht.', en: 'Exports of goods and services in 2025 about 55% of GDP, of which about 70% is domestic value added. The value-added share comes from an older report.' }],
  egive: ['choice', NONE],
  // Variant C. None of these values has been researched for this model; the ranges named are from memory.
  pflex: ['fit', { de: 'Eingestellt, bis eine Preisabweichung gegenüber der Welt im Modell in rund vier Jahren zur Hälfte abgebaut ist; die Forschung nennt drei bis fünf Jahre.', en: 'Set so that a price deviation against the world is halved in about four years in the model; research names three to five years.' }],
  wsp: ['choice', { de: 'Angelehnt an die Lohnformel der Sozialpartner (Inflation plus Teil der Produktivität). Nicht recherchiert.', en: 'Based on the wage formula of the social partners (inflation plus part of productivity). Not researched.' }],
  wu: ['source', { de: 'Lohnkurve: 10 % mehr Arbeitslosigkeit senken den Lohn um rund 1 % (Elastizität −0,1, Blanchflower und Oswald, auch für Österreich). Die Kurve ist gekrümmt, das Modell rechnet gerade: 1,5 trifft sie bei 9 bis 12 % Arbeitslosigkeit und unterschätzt die Wirkung kleiner Anstiege.', en: 'Wage curve: 10% more unemployment lowers wages by about 1% (elasticity −0.1, Blanchflower and Oswald, also for Austria). The curve is bent and the model uses a straight line: 1.5 matches it at 9 to 12% unemployment and understates the effect of small rises.' }],
  omega: ['source', { de: 'EZB-Arbeiten schätzen für den Euroraum rund 3 Cent Konsum je Euro Vermögen (Median der Haushalte 3,1 Cent, reichste Gruppe 0,4 Cent).', en: 'ECB papers estimate about 3 cents of consumption per euro of wealth for the euro area (median households 3.1 cents, the richest group 0.4 cents).' }],
  prec: ['choice', { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' }],
  pay: ['choice', { de: 'Keine empirische Grundlage. Betriebe schütten mehr aus, wenn sie weniger investieren.', en: 'No empirical basis. Firms pay out more when they invest less.' }],
  retr: ['choice', { de: 'Eine Lehre oder Fachausbildung dauert zwei bis drei Jahre.', en: 'An apprenticeship or vocational course takes two to three years.' }],
  immob: ['choice', { de: 'Keine empirische Grundlage. Alter, Gesundheit und Wohnort begrenzen den Wechsel.', en: 'No empirical basis. Age, health and place of residence limit moves.' }],
  mprod: ['source', { de: 'Österreichische Verwaltungsdaten: zehn Jahre nach einem Jobverlust liegen die Löhne noch rund 8 % tiefer, im am stärksten betroffenen Viertel fast 30 %. Das Modell startet bei −20 % und holt mit einer Zeitkonstante von zehn Jahren auf; das ergibt nach zehn Jahren −7 %.', en: 'Austrian administrative data: ten years after a job loss wages are still about 8% lower, in the most affected quarter almost 30%. The model starts at −20% and catches up with a time constant of ten years; this gives −7% after ten years.' }],
  early: ['choice', { de: 'Keine empirische Grundlage. Österreich hat eine lange Tradition vorzeitiger Pensionen.', en: 'No empirical basis. Austria has a long tradition of early retirement.' }],
  mig: ['choice', { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' }],
  hsat: ['choice', { de: 'Keine empirische Grundlage. Die Richtung folgt aus der Sättigung selbst: Was niemand kaufen will, wird auf Dauer nicht erzeugt.', en: 'No empirical basis. The direction follows from saturation itself: what nobody wants to buy is not produced for long.' }],
  kpol: ['choice', { de: 'Keine empirische Grundlage für das Tempo. Ohne diese Reaktion bleibt im Modell dauerhaft Nachfrage aus; Notenbanken und Staaten lassen das erfahrungsgemäß nicht über Jahrzehnte zu.', en: 'No empirical basis for the speed. Without this reaction demand stays missing for good in the model; experience says that central banks and governments do not allow that for decades.' }],
  hinc: ['source', { de: 'Boppart, Krusell und Wallenius: Der Einkommenseffekt überwiegt nur wenig, die Elastizität des Arbeitsangebots zum Lohn liegt bei −0,10.', en: 'Boppart, Krusell and Wallenius: the income effect outweighs only slightly; the elasticity of labour supply to the wage is −0.10.' }],
  over: ['scenario', { de: 'Reine Szenario-Annahme: Aufsicht, Haftung und Verantwortung bleiben bei Menschen.', en: 'Purely a scenario assumption: supervision, liability and responsibility stay with people.' }],
  imi: ['source', { de: 'Verbreitungsmodelle nach Bass: Nachahmung (im Mittel 0,38) wiegt weit mehr als eigener Antrieb (0,03). Die Mittelwerte stammen aus einer Übersicht ohne geprüfte Originalquelle.', en: 'Bass diffusion models: imitation (0.38 on average) weighs far more than own initiative (0.03). The averages come from an overview whose original source was not checked.' }],
  conv: ['choice', { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' }],
  aug: ['source', { de: 'Feldversuche: 14 % mehr gelöste Fälle im Kundendienst (Brynjolfsson, Li, Raymond), 26 % mehr erledigte Aufgaben mit Programmierhilfe. 20 % liegt dazwischen; gilt für Aufgaben, in denen KI genutzt wird.', en: 'Field experiments: 14% more cases resolved in customer support (Brynjolfsson, Li, Raymond), 26% more tasks completed with a coding assistant. 20% lies in between; it holds for tasks in which AI is used.' }],
  newt: ['memory', { de: 'Historisch haben neue Aufgaben einen großen Teil der Verdrängung ausgeglichen (Acemoglu und Restrepo). Der Wert ist gesetzt.', en: 'Historically new tasks have offset a large part of displacement (Acemoglu and Restrepo). The value is a judgement call.' }],
  sigi: ['source', { de: 'Die Ersetzbarkeit von Arbeit und Kapital liegt nach Bereinigung um Verzerrungen bei 0,3 (Metaanalyse von Gechert und anderen über 121 Studien; unbereinigt 0,9). Für Aufgaben von Mensch und KI gibt es noch keine Messung; der Wert ist eine Übertragung.', en: 'The substitutability of labour and capital is 0.3 after correcting for biases (meta-analysis by Gechert and others of 121 studies; uncorrected 0.9). For tasks of people and AI there is no measurement yet; the value is carried over.' }],
  cfl: ['choice', { de: 'Energie und Chips haben einen Preis. Keine empirische Grundlage für die Höhe.', en: 'Energy and chips have a price. No empirical basis for the level.' }],
  rfl: ['choice', { de: 'Material und Wartung haben einen Preis. Keine empirische Grundlage für die Höhe.', en: 'Materials and maintenance have a price. No empirical basis for the level.' }],
  hpr: ['choice', { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' }],
  phic: ['choice', { de: 'Die Richtung ist in der Forschung umstritten: Krisen bremsen Investitionen, erhöhen aber den Kostendruck. Daher 0.', en: 'The direction is disputed in research: crises slow investment but raise cost pressure. Hence 0.' }],
  gai: ['choice', { de: 'Keine empirische Grundlage; die Spanne in der Literatur reicht von keinem dauerhaften Effekt bis zu stark beschleunigtem Wachstum. Gesetzt ist 1 Prozentpunkt, das ergibt mit dem Trend rund 2 % pro Jahr.', en: 'No empirical basis; the range in the literature runs from no permanent effect to strongly accelerated growth. The value is set to 1 percentage point, which gives about 2% per year together with the trend.' }],
  iabs: ['choice', { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' }],
  fown: ['source', { de: 'Statistik Austria: auslandskontrollierte Unternehmen erwirtschaften 25 % der Bruttowertschöpfung.', en: 'Statistics Austria: foreign-controlled enterprises generate 25% of gross value added.' }],
  pshift: ['source', { de: 'Metaanalysen: Halbelastizität der ausgewiesenen Gewinne zum Steuerunterschied 0,8 (Heckemeyer und Overesch) bis 1,0 (Beer, de Mooij und Liu; für jüngste Jahre 1,5).', en: 'Meta-analyses: semi-elasticity of reported profits to the tax difference 0.8 (Heckemeyer and Overesch) to 1.0 (Beer, de Mooij and Liu; 1.5 for the most recent years).' }],
  tc: ['rough', { de: 'Umsatzsteuer und Verbrauchsteuern rund 11 % des BIP bei einem Konsum von gut der Hälfte des BIP. Aus dem Gedächtnis.', en: 'VAT and excise duties are about 11% of GDP with consumption of a good half of GDP. From memory.' }],
  gy: ['choice', { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' }],
  age: ['source', { de: 'EU-Kommission, Ageing Report 2024: die alterungsbedingten Ausgaben Österreichs steigen von 27,7 % des BIP (2022) auf 29,5 % (2050), also um rund 0,06 Prozentpunkte pro Jahr.', en: 'European Commission, 2024 Ageing Report: Austria’s age-related spending rises from 27.7% of GDP (2022) to 29.5% (2050), about 0.06 percentage points a year.' }],
  ctax: ['choice', { de: 'Politische Entscheidung.', en: 'A political decision.' }],
  gpub: ['choice', { de: 'Politische Entscheidung.', en: 'A political decision.' }],
  pjob: ['choice', { de: 'Politische Entscheidung. Ausgangswert 0: Das Instrument ist ausgeschaltet.', en: 'A political decision. Starting value 0: the instrument is off.' }],
  kua: ['choice', { de: 'Angelehnt an die Kurzarbeit der Jahre 2009 und 2020. Nicht recherchiert.', en: 'Based on short-time work in 2009 and 2020. Not researched.' }],
  attr: ['choice', { de: 'Gesetzt, damit der öffentliche Sektor etwa so schnell umstellt wie die regulierten Branchen. Pensionierungen allein wären rund 3,4 % pro Jahr (Bundeskanzleramt 2025: 44 % der Bundesbediensteten gehen in den nächsten 13 Jahren in Pension); dazu kommen Wechsel und nicht nachbesetzte Stellen.', en: 'Set so that the public sector changes over about as fast as the regulated industries. Retirements alone would be about 3.4% a year (Federal Chancellery 2025: 44% of federal employees retire within the next 13 years); job changes and posts that are not filled again come on top.' }],
  rprem: ['source', { de: 'EU-Kommission (Pamies, Carnot, Patarau 2021): ein Prozentpunkt mehr Schulden erhöht den Zinsaufschlag um rund 3 Basispunkte, also 0,3 Punkte je 10 Punkte Schuldenquote; bei hohen Schulden bis zum Doppelten.', en: 'European Commission (Pamies, Carnot, Patarau 2021): one percentage point more debt raises the spread by about 3 basis points, that is 0.3 points per 10 points of the debt ratio; up to twice that at high debt.' }],
};
// Assumptions fixed in js/model.js: [assumption, value, status, rationale], each text in both languages.
// Rationale of the starting values that differ in variant C (DEFC in js/config.js)
const SRCC = {
  tauO: { st: 'choice', de: 'Gesetzt wie die regulierten Branchen: Der öffentliche Sektor stellt etwa so schnell um wie diese; der Unterschied liegt in den Gehältern, die dem Markt nicht folgen.', en: 'Set like the regulated industries: the public sector changes over about as fast as they do; the difference lies in pay, which does not follow the market.' },
  elast: { de: 'Für Österreich: kurzfristig 0,3 bis 0,6 (OeNB 2017), langfristig rund 1,0 (WIFO); allgemein nach sieben bis zehn Jahren 1,75 bis 2,25 (Boehm, Levchenko, Pandalai-Nayar 2023). 1,5 liegt in der Mitte dieser Spanne. Quellen in docs/KALIBRIERUNG.md.', en: 'For Austria: 0.3 to 0.6 in the short run (OeNB 2017), about 1.0 in the long run (WIFO); in general 1.75 to 2.25 after seven to ten years (Boehm, Levchenko, Pandalai-Nayar 2023). 1.5 lies in the middle of this range. Sources in docs/CALIBRATION.md.' },
  kcf: { de: 'Der Preis für eine gegebene KI-Leistung fällt um das 9- bis 900-Fache pro Jahr, zwei Jahre nach Erscheinen noch um das 4,7-Fache (Epoch AI); die besten Modelle werden dagegen teurer. Eine Halbierung pro Jahr ist dagegen vorsichtig. Quellen in docs/KALIBRIERUNG.md.', en: 'The price of a given AI performance falls 9 to 900 times a year, two years after release still 4.7 times (Epoch AI); the best models, however, get dearer. Halving every year is cautious by comparison. Sources in docs/CALIBRATION.md.' },
};
const FIXED = [
  [{ de: 'Anteil der Erwerbstätigen mit überwiegend Denkarbeit', en: 'Share of the workforce doing mainly cognitive work' }, { de: '55 %', en: '55%' }, 'search', { de: 'Akademische Berufe, Techniker und Bürokräfte laut Mikrozensus 2025 (Statistik Austria), dazu rund 5 % Führungskräfte als Schätzung. Nicht gegen die Originaltabelle geprüft.', en: 'Professionals, technicians and clerical workers according to the 2025 microcensus (Statistics Austria), plus about 5% managers as an estimate. Not checked against the original table.' }],
  [{ de: 'Lohnquote', en: 'Wage share' }, { de: '58 % des BIP', en: '58% of GDP' }, 'search', { de: 'Arbeitnehmerentgelte laut WIFO, BIP aus dem Gedächtnis, hochgerechnet auf alle Erwerbstätigen einschließlich Selbständiger.', en: 'Compensation of employees according to WIFO, GDP from memory, scaled up to the whole workforce including the self-employed.' }],
  [{ de: 'Anfang 2027 bereits ersetzte Denkarbeit', en: 'Cognitive work already replaced at the start of 2027' }, { de: '3 %', en: '3%' }, 'choice', NONE],
  [{ de: 'Anteile der Sektoren an der Denkarbeit', en: 'Sector shares of cognitive work' }, { de: '40 % Privatwirtschaft, 35 % regulierte Branchen, 25 % öffentlicher Sektor', en: '40% private sector, 35% regulated industries, 25% public sector' }, 'choice', { de: 'Nicht an Österreich angepasst.', en: 'Not adapted to Austria.' }],
  [{ de: 'Anteile der Bereiche an der körperlichen Arbeit', en: 'Area shares of physical work' }, { de: '35 % Fabrik und Logistik, 35 % Bau und Handwerk, 30 % Pflege und persönliche Dienste', en: '35% factories and logistics, 35% construction and trades, 30% care and personal services' }, 'choice', { de: 'Nicht an Österreich angepasst.', en: 'Not adapted to Austria.' }],
  [{ de: 'Verzögerung der Roboter nach Bereich', en: 'Robot delay by area' }, { de: 'einfach, doppelt, dreifach', en: 'single, double, triple' }, 'choice', NONE],
  [{ de: 'Verzögerung des Exportverlusts', en: 'Delay of the export loss' }, { de: '3 Jahre', en: '3 years' }, 'choice', NONE],
  [{ de: 'Verzögerung der Lohnanpassung', en: 'Delay of the wage adjustment' }, { de: '4 Jahre', en: '4 years' }, 'choice', { de: 'Bestehende Verträge laufen weiter.', en: 'Existing contracts continue.' }],
  [{ de: 'Stellenverlust je Prozent BIP-Verlust', en: 'Jobs lost per percent of GDP lost' }, { de: '0,5 %', en: '0.5%' }, 'choice', { de: 'Angelehnt an das Okunsche Gesetz.', en: 'Based on Okun’s law.' }],
  [{ de: 'Untergrenze der Nachfragebremse', en: 'Floor of the demand brake' }, { de: '0,2', en: '0.2' }, 'choice', { de: 'Verhindert, dass die Umstellung ganz stehen bleibt.', en: 'Prevents the changeover from stopping completely.' }],
  [{ de: 'Wachstum der Pensionen', en: 'Growth of pensions' }, { de: 'real mit dem Trend des BIP', en: 'in real terms with trend GDP' }, 'choice', { de: 'Die Alterung würde den Aufwand erhöhen und ist nicht eingerechnet.', en: 'Ageing would raise spending and is not included.' }],
  [{ de: 'Tempo der Arbeitszeitverkürzung', en: 'Pace of the reduction in working hours' }, { de: '2 Prozentpunkte pro Jahr', en: '2 percentage points per year' }, 'choice', NONE],
  [{ de: 'Verzögerung der neuen Arbeit aus Wachstum', en: 'Delay of new work from growth' }, { de: '2 Jahre', en: '2 years' }, 'choice', NONE],
  [{ de: 'Unbesetzte Stellen höchstens', en: 'Unfilled jobs at most' }, { de: '10 % der Erwerbstätigen', en: '10% of the workforce' }, 'choice', { de: 'Technische Untergrenze.', en: 'Technical floor.' }],
  [{ de: 'Variante C: Anteil des Kapitals an der Produktion', en: 'Variant C: share of capital in production' }, { de: '0,3', en: '0.3' }, 'memory', { de: 'Üblicher Wert in Wachstumsmodellen.', en: 'Usual value in growth models.' }],
  [{ de: 'Variante C: Abschreibung des Kapitals', en: 'Variant C: depreciation of capital' }, { de: '7 % pro Jahr', en: '7% per year' }, 'choice', { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' }],
  [{ de: 'Variante C: Investitionen und Käufe des Staates im Ausgangsjahr', en: 'Variant C: investment and public purchases in the starting year' }, { de: '22 % und 20 % des BIP', en: '22% and 20% of GDP' }, 'memory', { de: 'Größenordnung der Volkswirtschaftlichen Gesamtrechnung. Konsum und Importe ergeben sich als Rest.', en: 'Order of magnitude of the national accounts. Consumption and imports result as the remainder.' }],
  [{ de: 'Variante C: Vermögen der Haushalte und Auslandsvermögen', en: 'Variant C: household wealth and net foreign assets' }, { de: '4 und 0,2 Jahres-BIP', en: '4 and 0.2 years of GDP' }, 'memory', { de: 'Nicht geprüft.', en: 'Not verified.' }],
  [{ de: 'Variante C: übliche Gewinnsteuer im Ausland', en: 'Variant C: usual profit tax abroad' }, { de: '25 %', en: '25%' }, 'choice', { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' }],
  [{ de: 'Variante C: Anteil der Forschung an der Denkarbeit', en: 'Variant C: share of research in cognitive work' }, { de: '5 %', en: '5%' }, 'choice', { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' }],
  [{ de: 'Variante C: Konsumanteil bei Transfers', en: 'Variant C: share of transfers that is spent' }, { de: '95 %', en: '95%' }, 'choice', { de: 'Keine empirische Grundlage.', en: 'No empirical basis.' }],
  [{ de: 'Variante C: neue Arbeitskräfte pro Jahr', en: 'Variant C: new entrants to the labour force per year' }, { de: '2,5 %', en: '2.5%' }, 'rough', { de: 'Bei rund 40 Berufsjahren.', en: 'With about 40 years of working life.' }],
  [{ de: 'Variante C: Armutsgefährdung im Ausgangsjahr', en: 'Variant C: at-risk-of-poverty rate in the starting year' }, { de: '14 %', en: '14%' }, 'memory', { de: 'Nicht geprüft. Der weitere Verlauf ist eine Näherung aus den Einkommen der Gruppen.', en: 'Not verified. The further path is an approximation from the incomes of the groups.' }],
];
const TXT = {
  de: {
    file: 'ANNAHMEN.md', other: 'English: [ASSUMPTIONS.md](ASSUMPTIONS.md)', title: 'Annahmen',
    intro: 'Diese Liste wird mit `npm run assumptions` aus `js/config.js` und `js/i18n.js` erzeugt. Die Spalte „Status“ sagt, worauf ein Ausgangswert beruht:',
    inC: ', in Variante C',
    legend: { source: 'Aus einer veröffentlichten Schätzung oder Statistik übernommen; die Quelle wurde über eine Websuche gefunden, nicht im Volltext geprüft.', fit: 'So eingestellt, dass das Modell eine veröffentlichte Kennzahl trifft.', scenario: 'Vorgabe des untersuchten Szenarios, keine Schätzung.', choice: 'Vom Modell gewählt, ohne belastbare empirische Grundlage.', rough: 'Grob hergeleitet, mit großer Unsicherheit.', memory: 'Bekannte Größenordnung, die noch gegen die Originalquelle zu prüfen ist.', search: 'Aus Zahlen in Suchergebnissen gerechnet, nicht gegen die Originaltabelle geprüft.' },
    note: 'Kein Ausgangswert ist eine geprüfte amtliche Zahl. Wer einen Wert belegen oder verbessern kann, ist eingeladen, das beizutragen.',
    head: '| Regler | Kennung | Ausgangswert | Status | Begründung |', fixedTitle: 'Feste Annahmen im Modell', fixedHead: '| Annahme | Wert | Status | Begründung |',
    num: (v) => String(v).replace('.', ','), unit: (v, u) => (u === '%' ? ' %' : u === 'J' || u === 'H' ? (v === 1 ? ' Jahr' : ' Jahre') : ''),
  },
  en: {
    file: 'ASSUMPTIONS.md', other: 'Deutsch: [ANNAHMEN.md](ANNAHMEN.md)', title: 'Assumptions',
    intro: 'This list is generated from `js/config.js` and `js/i18n.js` with `npm run assumptions`. The “Status” column says what a starting value rests on:',
    inC: ', in variant C',
    legend: { source: 'Taken from a published estimate or statistic; the source was found through a web search and not checked in full text.', fit: 'Set so that the model reproduces a published figure.', scenario: 'Given by the scenario under study, not an estimate.', choice: 'Chosen for the model, without a solid empirical basis.', rough: 'Roughly derived, with large uncertainty.', memory: 'A known order of magnitude that still has to be checked against the original source.', search: 'Calculated from figures in search results, not checked against the original table.' },
    note: 'No starting value is a verified official figure. Anyone who can substantiate or improve a value is invited to contribute.',
    head: '| Control | Id | Starting value | Status | Rationale |', fixedTitle: 'Assumptions fixed in the model', fixedHead: '| Assumption | Value | Status | Rationale |',
    num: (v) => String(v), unit: (v, u) => (u === '%' ? '%' : u === 'J' || u === 'H' ? (v === 1 ? ' year' : ' years') : ''),
  },
};

function render(lang) {
  const t = TXT[lang], T = I18N[lang], out = [];
  out.push(`# ${t.title}`, '', t.other, '', t.intro, '');
  for (const k in STATUS) out.push(`- **${STATUS[k][lang]}:** ${t.legend[k]}`);
  out.push('', t.note, '');
  for (const [key, items] of CTL) {
    out.push(`## ${T.groups[key][0]}`, '', t.head, '|---|---|---|---|---|');
    for (const [id, , , , def, u] of items) {
      const src = SRC[id];
      if (!src) throw new Error('No origin for ' + id);
      out.push(`| ${T.ctl[id][0]} | \`${id}\` | ${t.num(def)}${t.unit(def, u)} | ${STATUS[src[0]][lang]} | ${src[1][lang]} |`);
      if (id in DEFC) out.push(`| ${T.ctl[id][0]}${t.inC} | \`${id}\` | ${t.num(DEFC[id])}${t.unit(DEFC[id], u)} | ${STATUS[SRCC[id].st || 'source'][lang]} | ${SRCC[id][lang]} |`);
    }
    out.push('');
  }
  out.push(`## ${t.fixedTitle}`, '', t.fixedHead, '|---|---|---|---|');
  for (const [a, v, s, why] of FIXED) out.push(`| ${a[lang]} | ${v[lang]} | ${STATUS[s][lang]} | ${why[lang]} |`);
  out.push('');
  return out.join('\n');
}

if (require.main === module) {
  const arg = process.argv[2];
  if (arg === '--write') for (const l of ['en', 'de']) fs.writeFileSync(path.join(__dirname, '..', 'docs', TXT[l].file), render(l));
  else if (TXT[arg]) process.stdout.write(render(arg));
  else { console.error('Usage: node tools/assumptions.js en|de|--write'); process.exit(1); }
}
module.exports = { render, SRC, SRCC, FIXED, STATUS, FILES: { de: TXT.de.file, en: TXT.en.file } };
