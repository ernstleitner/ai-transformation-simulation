# Kalibrierung der Variante C

*English: [CALIBRATION.md](CALIBRATION.md)*

Stand Dezember 2026. Dieses Dokument sagt, welche Werte der Variante C aus veröffentlichten Schätzungen stammen, welche am Modell eingestellt wurden und welche weiterhin Setzungen sind. Die Quellen wurden über Websuchen gefunden und anhand der Zusammenfassungen ausgewertet, nicht im Volltext geprüft. Die vollständige Liste aller Werte steht in [ANNAHMEN.md](ANNAHMEN.md).

Geändert wurden nur Werte, die allein Variante C verwendet. Die Varianten A und B rechnen unverändert.

## Recherchierte Werte

| Regler | Vorher | Jetzt | Grundlage | Quelle |
|---|---|---|---|---|
| `wu` | 0,5 | 1,5 | Lohnkurve: Elastizität des Lohns zur Arbeitslosigkeit −0,1. Das Modell rechnet gerade; 1,5 trifft die Kurve bei 9 bis 12 % Arbeitslosigkeit. | [Blanchflower and Oswald, International Wage Curves (NBER 4200)](https://nber.org/papers/w4200) |
| `omega` | 3 % | 3 % | Rund 3 Cent Konsum je Euro Vermögen im Euroraum. Bestätigt. | [ECB Working Paper 2357](https://www.ecb.europa.eu/pub/pdf/scpwps/ecb.wp2357~efbce000c2.en.pdf), [Banque de France: wealth heterogeneity and the MPC out of wealth](https://www.banque-france.fr/index.php/en/publications-and-statistics/publications/wealth-heterogeneity-and-marginal-propensity-consume-out-wealth) |
| `hinc` | 0,25 | 0,1 | Elastizität der Arbeitszeit zum Lohn −0,10. | [Boppart and Krusell, NBER 22215](https://www.nber.org/papers/w22215), [Boppart, Krusell and Wallenius, NBER 32977](https://www.nber.org/papers/w32977) |
| `sigi` | 0,2 | 0,3 | Ersetzbarkeit von Arbeit und Kapital 0,3 nach Bereinigung um Publikationsverzerrung (121 Studien). Auf Aufgaben von Mensch und KI übertragen, für die es keine Messung gibt. | [Gechert, Havránek, Iršová and Kolcunová, CEPR DP15687](https://cepr.org/publications/dp15687) |
| `imi` | 50 % | 80 % | In Verbreitungsmodellen überwiegt Nachahmung (0,38) den eigenen Antrieb (0,03) bei weitem. Mittelwerte aus einer Übersicht, Original nicht geprüft. | [Bass diffusion model (overview)](https://en.wikipedia.org/wiki/Bass_diffusion_model) |
| `aug` | 20 % | 20 % | Feldversuche: 14 % (Kundendienst) und 26 % (Programmieren) mehr Leistung, wo KI genutzt wird. Bestätigt. | [St. Louis Fed: Generative AI, Productivity and the Future of Work](https://www.stlouisfed.org/open-vault/2025/oct/generative-ai-productivity-future-work), [Cui et al., Copilot field experiments](https://economics.mit.edu/sites/default/files/inline-files/draft_copilot_experiments.pdf) |
| `mprod` | 80 %, 5 Jahre | 80 %, 10 Jahre | Österreich: zehn Jahre nach Jobverlust 8 % weniger Lohn. Die Aufholzeit (fester Wert im Code) wurde verdoppelt; das Modell ergibt jetzt −7 % nach zehn Jahren. | [Bertheau et al., The Unequal Consequences of Job Loss across Countries (NBER 29727)](https://www.nber.org/system/files/working_papers/w29727/w29727.pdf), [IZA DP 15033](https://docs.iza.org/dp15033.pdf) |
| `fown` | 30 % | 25 % | Auslandskontrollierte Unternehmen: 25 % der Bruttowertschöpfung in Österreich. | [Statistik Austria, STATjournal 1/2024](https://www.statistik.at/fileadmin/pages/182/STATjournal-1-24_barrierefrei_FATS.pdf) |
| `pshift` | 1 | 1 | Halbelastizität der ausgewiesenen Gewinne 0,8 bis 1,0, jüngste Jahre 1,5. Bestätigt. | [Heckemeyer and Overesch](https://www.zew.de/fileadmin/FTP/dp/dp13045.pdf), [Beer, de Mooij and Liu, IMF WP 18/168](https://imf.org/-/media/Files/Publications/WP/2018/wp18168.ashx) |
| `age` | 0,1 | 0,06 | Alterungsbedingte Ausgaben in Österreich: 27,7 % des BIP (2022) auf 29,5 % (2050). | [European Commission, 2024 Ageing Report](https://economy-finance.ec.europa.eu/publications/2024-ageing-report-economic-and-budgetary-projections-eu-member-states-2022-2070_en), [BMF](https://www.bmf.gv.at/en/topics/budget-economic-policy/economic-policy-austria/ageing-report-2024.html) |
| `attr` | 4 % | 3,5 % | 44 % der Bundesbediensteten gehen in 13 Jahren in Pension. | [Bundeskanzleramt, December 2025](https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2025/12/effizienzsteigerung-durch-digitalisierung-bundesregierung-setzt-auf-modernisierung-im-bundesdienst.html) |
| `rprem` | 0,2 | 0,3 | Rund 3 Basispunkte je Prozentpunkt Schulden (Zinsaufschläge im Euroraum; USA 2 bis 3, eine Schätzung 5,8). | [Pamies, Carnot and Patarau, European Commission DP 141](https://economy-finance.ec.europa.eu/system/files/2021-06/dp141_en.pdf), [IMF WP 2025/142](https://www.imf.org/-/media/files/publications/wp/2025/english/wpiea2025142-source-pdf.pdf.md) |
| `pflex` | 0,5 | 0,7 | Kalibriert: eine Preisabweichung gegenüber der Welt ist im Modell nach 4,1 Jahren halbiert. Forschung: drei bis fünf Jahre. | [Rogoff, The Purchasing Power Parity Puzzle](https://web.williams.edu/Economics/macro/rogoff.pdf), [Cashin and McDermott, IMF Staff Papers](https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf) |

## Was das Modell jetzt trifft

Diese Kennzahlen sind nicht eingegeben, sondern Ergebnisse des Modells. Tests in `test/modelc.test.js` halten sie fest.

| Kennzahl | Modell | Veröffentlicht | Quelle |
|---|---|---|---|
| Wirkung von 1 % des BIP zusätzlicher Staatskäufe auf das BIP, Spitze | 0,82 | 0,85 | [Čapek, Crespo Cuaresma, Holler and Schuster, Fiskalrat 2019](https://www.fiskalrat.at/publikationen/studien-des-bueros/working-papers-uebersicht/201910_2.html) |
| dieselbe Wirkung, Mittel über fünf Jahre | 0,49 | 0,68 (Median 0,60) | [Čapek, Crespo Cuaresma, Holler and Schuster, Fiskalrat 2019](https://www.fiskalrat.at/publikationen/studien-des-bueros/working-papers-uebersicht/201910_2.html) |
| Halbwertszeit einer Preisabweichung gegenüber der Welt | 4,1 Jahre | 3 bis 5 Jahre | [Rogoff, The Purchasing Power Parity Puzzle](https://web.williams.edu/Economics/macro/rogoff.pdf), [Cashin and McDermott, IMF Staff Papers](https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf) |
| Zusätzliche Arbeitslosigkeit je Prozent BIP-Verlust nach drei Jahren | rund 0,5 Punkte | nicht recherchiert | |
| BIP-Gewinn in zehn Jahren, wenn ein Viertel der Aufgaben automatisierbar ist | 6,5 % | 7 % (Welt) bis 15 % (USA) | [Acemoglu, The Simple Macroeconomics of AI](https://nber.org/papers/w32487), [Goldman Sachs (report)](https://investing.com/news/stock-market-news/goldman-sees-significant-economic-upside-from-ai-adoption-432SI-3471422) |
| BIP-Gewinn in zehn Jahren bei kleinem Anteil (6 % umgesetzt), ohne Roboter und Forschungseffekt | 1,0 % | 0,9 bis 1,2 % | [Acemoglu, The Simple Macroeconomics of AI](https://nber.org/papers/w32487), [Goldman Sachs (report)](https://investing.com/news/stock-market-news/goldman-sees-significant-economic-upside-from-ai-adoption-432SI-3471422) |

Die beiden letzten Zeilen sind die wichtigste Prüfung: Mit den Annahmen der veröffentlichten Studien liefert das Modell deren Größenordnung. Das hohe Ergebnis der Ausgangswerte (BIP 2050 das 3,9-Fache von heute, 28 % über dem Pfad ohne KI schon nach zehn Jahren) folgt also aus dem Szenario, dass KI Ende 2029 technisch 90 % der Denkarbeit leisten kann, und nicht aus einer Eigenheit der Rechnung. Diese Studien nehmen 5 bis 25 % an.

## Was sich durch die Kalibrierung geändert hat

| Ergebnis 2050 | Vorher | Jetzt |
|---|---|---|
| BIP (2027 = 1) | 3,37 | 3,88 |
| Höchste zusätzliche Arbeitslosigkeit | 8,9 % | 8,3 % |
| Staatsschuld | 23 % des BIP | 17 % des BIP |
| Lohnquote | 37 % | 34 % |
| Lohn für Denkarbeit gegenüber dem Trend | +170 % | +143 % |
| Preis gegenüber der Welt | 0,70 | 0,60 |
| Freiwillig aufgegebene Arbeitszeit | 19 % | 9 % |

Das BIP ist gestiegen, weil die Menschen bei höherem Lohn weniger Arbeitszeit aufgeben als zuvor angenommen (`hinc`), weil Maschinen und Menschen etwas besser füreinander einspringen (`sigi`) und weil die Preise schneller nachgeben (`pflex`).

## Was offen bleibt

- **Die Preiselastizität des Außenhandels (`elast`, 1,5) entscheidet das Ergebnis und ist nicht belegt.** Mit 0,5 liegt das BIP 2050 bei 0,84 und die Arbeitslosigkeit bei 43 %, mit 3 bei 4,21 und 6 %. Die Suche hat für Österreich keine Zahl geliefert, nur Hinweise: Die Elastizität ist im Handel innerhalb des Euroraums etwa doppelt so hoch wie außerhalb ([IMF: Euro Area Export Performance and Competitiveness](https://www.imf.org/en/publications/wp/issues/2016/12/31/euro-area-export-performance-and-competitiveness-24977), [ECB Working Paper 1941](https://ecb.europa.eu/pub/pdf/scpwps/ecbwp1941.et.pdf)). Der Regler gehört auch zu A und B und blieb deshalb unverändert.
- **Die Kosten der KI fallen in den Daten viel schneller als im Modell.** Der Preis für eine gegebene Leistung fällt um das 9- bis 900-Fache pro Jahr, im Mittel etwa das 13-Fache ([Epoch AI, LLM inference price trends](https://epoch.ai/blog/llm-inference-price-trends), [Epoch AI, The plunging price of thought](https://epoch.ai/publications/the-plunging-price-of-thought)); das Modell rechnet mit 30 % pro Jahr (`kcf`). Die Kosten der jeweils besten Modelle steigen allerdings. In Variante C ändert ein Wert von 60 % das BIP 2050 kaum (3,90), weil die Kosten ohnehin bald an ihrer Untergrenze liegen. Der Regler gehört auch zu A und B und blieb unverändert.
- **Obergrenze und Kostenuntergrenze** (`over`, `cfl`, `rfl`) sind Szenario-Annahmen ohne Messung, wirken aber stark: `over` 0 % ergibt 4,54, 30 % ergibt 2,88.
- **Neue Aufgaben** (`newt`): Die Mehrheit der heutigen Beschäftigung liegt in Berufen, die erst nach 1940 entstanden sind ([Autor, Chin, Salomons and Seegmiller, New Frontiers](https://nber.org/papers/w30389)); eine Rate für das Modell lässt sich daraus nicht direkt ableiten.
- **Konsum bei Arbeitslosigkeit**: Die Ausgaben fallen beim Jobverlust um 6 % und beim Auslaufen der Leistung um 12 %; von einem Dollar Arbeitslosengeld werden 38 Cent sofort für Verbrauchsgüter ausgegeben ([Ganong and Noel, Consumer Spending during Unemployment](https://www.nber.org/papers/w25417.pdf)). Das Modell rechnet mit festen 95 % über das Jahr; das passt in der Richtung, ist aber nicht daran angepasst.
- **Ohne Grundlage** bleiben: Vorsichtssparen (`prec`), Ausschüttung (`pay`), Umschulungsdauer und Beweglichkeit (`retr`, `immob`), Frühpension (`early`), Zuwanderung (`mig`), Umstellungskosten (`conv`), Akzeptanz nach Preis (`hpr`), Nachfragewirkung (`phic`), Aufnahme des Weltwissens (`iabs`), Staatskäufe nach BIP (`gy`) und Kurzarbeit (`kua`).
- **Ohne KI liegt das BIP 2050 um 2,7 % unter dem Trend**, weil die Staatsschuld des Ausgangspfads steigt und der Zinsaufschlag Investitionen kostet.
- Österreichs Lohndrift, die Verbrauchssteuerquote und der Zusammenhang zwischen BIP und Arbeitslosigkeit wurden gesucht, aber nicht gefunden.
