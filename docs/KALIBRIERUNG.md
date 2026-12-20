# Kalibrierung der Variante C

*English: [CALIBRATION.md](CALIBRATION.md)*

Stand Dezember 2026. Dieses Dokument sagt, welche Werte der Variante C aus veröffentlichten Schätzungen stammen, welche am Modell eingestellt wurden und welche weiterhin Setzungen sind. Die Quellen wurden über Websuchen gefunden und anhand der Zusammenfassungen ausgewertet, nicht im Volltext geprüft. Die vollständige Liste aller Werte steht in [ANNAHMEN.md](ANNAHMEN.md).

Die Varianten A und B rechnen unverändert. Zwei Regler, die alle Varianten teilen, haben in Variante C einen eigenen Ausgangswert (`elast`, `kcf`); beim Wechsel der Variante auf der Seite folgen sie ihr, außer sie wurden von Hand verstellt.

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
| `attr` | 4 % | 10 % (gesetzt) | Pensionierungen allein sind rund 3,4 % pro Jahr: 44 % der Bundesbediensteten gehen in 13 Jahren in Pension. Der Wert ist höher gesetzt, damit der öffentliche Sektor etwa so schnell umstellt wie die regulierten Branchen (dazu kommen Wechsel und nicht nachbesetzte Stellen). | [Bundeskanzleramt, December 2025](https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2025/12/effizienzsteigerung-durch-digitalisierung-bundesregierung-setzt-auf-modernisierung-im-bundesdienst.html) |
| `rprem` | 0,2 | 0,3 | Rund 3 Basispunkte je Prozentpunkt Schulden (Zinsaufschläge im Euroraum; USA 2 bis 3, eine Schätzung 5,8). | [Pamies, Carnot and Patarau, European Commission DP 141](https://economy-finance.ec.europa.eu/system/files/2021-06/dp141_en.pdf), [IMF WP 2025/142](https://www.imf.org/-/media/files/publications/wp/2025/english/wpiea2025142-source-pdf.pdf.md) |
| `pflex` | 0,5 | 1 | Kalibriert: eine Preisabweichung gegenüber der Welt ist im Modell nach 4,3 Jahren halbiert. Forschung: drei bis fünf Jahre. | [Rogoff, The Purchasing Power Parity Puzzle](https://web.williams.edu/Economics/macro/rogoff.pdf), [Cashin and McDermott, IMF Staff Papers](https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf) |
| `elast` | 1,5 | 1,5 | Österreich: kurzfristig 0,3 bis 0,6 (OeNB), langfristig rund 1,0 (WIFO, laut Suchergebnis); unter 1 in einer älteren Arbeit der Kommission; in einer neueren Studie unter den höchsten im Euroraum. Allgemein 0,76 im ersten Jahr und 1,75 bis 2,25 nach sieben bis zehn Jahren. 1,5 ist die Mitte der Spanne von 1,0 bis 2,0 für einen Zeitraum von 23 Jahren. Bestätigt, mit breiter Spanne. | [OeNB, Monetary Policy & the Economy Q2/17](https://www.oenb.at/dam/jcr:d60886aa-b5bb-4122-8acf-2ad6d3b75470/mop_2017_q2_analyses_koehler_url_glauninger.pdf), [Boehm, Levchenko and Pandalai-Nayar, AER 2023](https://www.aeaweb.org/doi/10.1257/aer.20210225), [Keil 2023](https://onlinelibrary.wiley.com/doi/10.1111/twec.13333), [European Commission, Trade Elasticities (2010)](https://ec.europa.eu/economy_finance/publications/economic_paper/2010/pdf/ecp432_en.pdf) |
| `kcf` | 30 % | 50 % | Der Preis für eine gegebene KI-Leistung fällt um das 9- bis 900-Fache pro Jahr, zwei Jahre nach Erscheinen noch um das 4,7-Fache; die Kosten der besten Modelle steigen. Eine Halbierung pro Jahr ist dagegen vorsichtig. Nur in Variante C. | [Epoch AI, LLM inference price trends](https://epoch.ai/blog/llm-inference-price-trends), [Epoch AI, The plunging price of thought](https://epoch.ai/publications/the-plunging-price-of-thought), [The Price of Progress (arXiv 2511.23455)](https://arxiv.org/abs/2511.23455) |

## Was das Modell jetzt trifft

Diese Kennzahlen sind nicht eingegeben, sondern Ergebnisse des Modells. Tests in `test/modelc.test.js` halten sie fest.

| Kennzahl | Modell | Veröffentlicht | Quelle |
|---|---|---|---|
| Wirkung von 1 % des BIP zusätzlicher Staatskäufe auf das BIP, Spitze | 0,74 | 0,85 | [Čapek, Crespo Cuaresma, Holler and Schuster, Fiskalrat 2019](https://www.fiskalrat.at/publikationen/studien-des-bueros/working-papers-uebersicht/201910_2.html) |
| dieselbe Wirkung, Mittel über fünf Jahre | 0,55 | 0,68 (Median 0,60) | [Čapek, Crespo Cuaresma, Holler and Schuster, Fiskalrat 2019](https://www.fiskalrat.at/publikationen/studien-des-bueros/working-papers-uebersicht/201910_2.html) |
| Halbwertszeit einer Preisabweichung gegenüber der Welt | 4,3 Jahre | 3 bis 5 Jahre | [Rogoff, The Purchasing Power Parity Puzzle](https://web.williams.edu/Economics/macro/rogoff.pdf), [Cashin and McDermott, IMF Staff Papers](https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf) |
| Zusätzliche Arbeitslosigkeit je Prozent BIP-Verlust nach drei Jahren, in einem Einbruch von rund 2 % des BIP (kleinere Dellen kosten kaum Stellen) | rund 0,5 Punkte | nicht recherchiert | |
| BIP-Gewinn in zehn Jahren, wenn ein Viertel der Aufgaben automatisierbar ist | 9,4 % | 7 % (Welt) bis 15 % (USA) | [Acemoglu, The Simple Macroeconomics of AI](https://nber.org/papers/w32487), [Goldman Sachs (report)](https://investing.com/news/stock-market-news/goldman-sees-significant-economic-upside-from-ai-adoption-432SI-3471422) |
| BIP-Gewinn in zehn Jahren bei kleinem Anteil (6 % umgesetzt), ohne Roboter und Forschungseffekt | 1,4 % | 0,9 bis 1,2 % | [Acemoglu, The Simple Macroeconomics of AI](https://nber.org/papers/w32487), [Goldman Sachs (report)](https://investing.com/news/stock-market-news/goldman-sees-significant-economic-upside-from-ai-adoption-432SI-3471422) |

Die beiden letzten Zeilen sind die wichtigste Prüfung: Mit den Annahmen der veröffentlichten Studien liefert das Modell deren Größenordnung; beim kleinen Anteil liegt es etwas über der veröffentlichten Spanne, weil neue Aufgaben die Arbeit der Menschen mehr wert machen. Das hohe Ergebnis der Ausgangswerte (BIP 2050 das 3,4-Fache von heute, 29 % über dem Pfad ohne KI schon nach zehn Jahren) folgt also aus dem Szenario, dass KI Ende 2029 technisch 90 % der Denkarbeit leisten kann, und nicht aus einer Eigenheit der Rechnung. Diese Studien nehmen 5 bis 25 % an.

## Was sich durch die Kalibrierung geändert hat

| Ergebnis 2050 | Vorher | Jetzt |
|---|---|---|
| BIP (2027 = 1) | 3,37 | 3,89 |
| Höchste zusätzliche Arbeitslosigkeit | 8,9 % | 8,3 % |
| Staatsschuld | 23 % des BIP | 16 % des BIP |
| Lohnquote | 37 % | 34 % |
| Lohn für Denkarbeit gegenüber dem Trend | +170 % | +145 % |
| Preis gegenüber der Welt | 0,70 | 0,60 |
| Freiwillig aufgegebene Arbeitszeit | 19 % | 9 % |

Das BIP ist gestiegen, weil die Menschen bei höherem Lohn weniger Arbeitszeit aufgeben als zuvor angenommen (`hinc`), weil Maschinen und Menschen etwas besser füreinander einspringen (`sigi`) und weil die Preise schneller nachgeben (`pflex`).

## Was die vier Korrekturen nach der zweiten Prüfung geändert haben

Nach der Kalibrierung wurden die Mechanismen ein zweites Mal geprüft ([PRUEFUNG.md](PRUEFUNG.md)). Vier Korrekturen folgten: Die Preise reagieren auf die Lücke im Inland gegenüber der Lücke im Ausland; neue Aufgaben kommen zur Arbeit der Menschen dazu; der Zins folgt dem Ertrag des Kapitals; Roboter werden gekauft, so weit sie sich lohnen und die Welt sie liefern kann. `pflex` wurde danach neu eingestellt (0,7 auf 1), damit die Halbwertszeit wieder bei rund vier Jahren liegt.

| Ergebnis 2050 | Vorher | Jetzt |
|---|---|---|
| BIP (2027 = 1) | 3,89 | 4,60 |
| Höchste zusätzliche Arbeitslosigkeit | 8,3 % | 9,5 % |
| Unverkaufte mögliche Produktion, Höchststand | 7,4 % | 9,9 % |
| Staatsschuld | 16 % des BIP | 11 % des BIP |
| Lohnquote | 34 % | 38 % |
| Lohn für Denkarbeit gegenüber dem Trend | +145 % | +252 % |
| Preis gegenüber der Welt | 0,60 | 0,70 |
| Investitionen in Roboter, Höchststand | rund 2 % des BIP (feste Obergrenze) | 5,6 % des BIP |
| BIP 2029 gegenüber dem Trend | −4,1 % | +0,5 % |

Die Löhne steigen stärker, weil neue Aufgaben jetzt zusätzliche Nachfrage nach Arbeit sind. Der Preis fällt weniger, weil auch im Ausland ein Teil unverkauft bleibt. Nach 2050 wächst die Lücke im Modell weiter (rund 18 % im Jahr 2060), weil der Konsum im In- und Ausland sättigt; das ist eine Grenze des Modells und in [PRUEFUNG.md](PRUEFUNG.md) beschrieben.

## Was die Rechnung der Welt und die Sättigung als Freizeit geändert haben

Die Einordnung gegenüber dem Rest der Welt war die schwächste Stelle: Die Welt kaufte bis zur Sättigung sofort alles, was sie erzeugen konnte, während im Inland die Nachfrage träge war. Ein Land, das der Welt genau glich, bekam so einen Leistungsbilanzüberschuss von 16 % des BIP, und das Tempo des Auslands war fast ohne Wirkung. Drei Änderungen folgten:

- Die Welt wird mit demselben Modell gerechnet wie das Inland, als geschlossene Wirtschaft mit eigenem Tempo.
- Eine gemeinsame Geld- und Konjunkturpolitik schließt fehlende Nachfrage über die Zeit (`kpol`). Ohne sie bleibt in einer geschlossenen Wirtschaft im Modell dauerhaft Nachfrage aus.
- Sättigung wird Freizeit (`hsat`): Was niemand kaufen will, muss niemand erzeugen; die Arbeitszeit sinkt.

| Ergebnis 2050 | Vorher | Jetzt |
|---|---|---|
| BIP (2027 = 1) | 4,60 | 3,35 |
| Höchste zusätzliche Arbeitslosigkeit | 9,5 % (2050) | 14,2 % (2042) |
| Zusätzliche Arbeitslosigkeit 2050 | 8,9 % | 6,4 % |
| Exporte gegenüber dem Trend | 6,1-fach | 2,9-fach (Weltwirtschaft: 3,0-fach) |
| Leistungsbilanz | +15,7 % des BIP | −2,7 % des BIP |
| Preis gegenüber der Welt | 0,70 | 0,94 |
| Arbeitszeit je Beschäftigtem | −17 % | −43 % (20 Punkte gesetzlich, der Rest freiwillig) |
| Lohn für Denkarbeit gegenüber dem Trend | +252 % | +239 % |
| Staatsschuld | 11 % des BIP | 23 % des BIP |

Ein Land, das der Welt gleicht, behält jetzt seinen Preis (0,87 bis 1,00) und seine Leistungsbilanz (Abweichung unter 2 Punkten). Das Tempo des Auslands wirkt: Ist es doppelt so schnell wie Österreich, steigt der Preis österreichischer Waren auf 1,03 und die Leistungsbilanz fällt auf −2,8 %; braucht es doppelt so lang, sinkt der Preis auf 0,63 und die Leistungsbilanz steigt auf +1,2 %. Das BIP ändert sich dabei wenig, weil eine schnellere Welt auch ein größerer Markt ist.

Für `kpol` und `hsat` gibt es keine empirische Grundlage, und beide wirken stark: ohne `kpol` erreicht die Arbeitslosigkeit 2050 rund 39 %; ohne `hsat` liegt sie 2050 bei 10,3 % statt 6,4 %, und die Arbeitszeit sinkt nur um 27 %.

## Was der Endzustand geändert hat

Über 2050 hinaus gerechnet hatte das Modell keinen Endzustand: Das Wachstum blieb bis 2080 bei 3 bis 4 % pro Jahr, und nach 2090 brach das Inland in einer Schuldenspirale zusammen. Die Ursache war eine Formel: Bei der Arbeit mit Menschen gewöhnten sich Kunden an Maschinen, bis Maschinen alles erledigten, und der Maschineneinsatz je verbleibender Aufgabe wuchs dann ohne Grenze (KI-Ausgaben über 60 % des BIP). Zwei Änderungen folgten:

- Auch bei der Arbeit mit Menschen bleibt ein Teil bei Menschen (`over`, wie bei den anderen Arbeitsarten). Bis 2050 ändert das nichts.
- Dauerhaft schnellerer Fortschritt durch KI (`gai`, 1 % pro Jahr): Sind die Aufgaben bei Maschinen, endet der Schub der Umstellung; was bleibt, ist, dass KI weiter forscht und verbessert. Das hebt, was erzeugt werden kann und was Menschen kaufen wollen, in dem Maß, in dem die Welt umgestellt hat, und nur so weit der Schub aus der Forschung weniger bringt.

| BIP-Wachstum pro Jahr | 2030er | 2040er | 2050er | 2060er | 2070er | 2080er | 2090er | 2100er | 2110er |
|---|---|---|---|---|---|---|---|---|---|
| Startwerte (`gai` 1 %) | 5,5 % | 7,0 % | 4,5 % | 2,5 % | 3,5 % | 2,4 % | 2,0 % | 2,0 % | 1,9 % |
| Ohne dauerhaften Fortschritt (`gai` 0) | 5,5 % | 6,9 % | 3,8 % | 1,6 % | 2,7 % | 1,4 % | 1,1 % | 1,1 % | 1,0 % |

Auf Dauer ist das Wachstum der Trend plus `gai`, abzüglich 0,2 Punkte für die schrumpfende Erwerbsbevölkerung (Weltwirtschaft: 2,1 %). Mit `gai` 2 % sind es 2,9 %, mit einem Trend von 2 % sind es 3,0 %. Bis 2120 bleibt die Schuldenquote unter 90 % des BIP, die Nettoauslandsschuld unter 90 % des BIP, die Lohnquote bei 55 %, die Arbeitslosigkeit nahe dem Ausgangswert. Der dauerhafte Fortschritt trägt schon vor 2050 ein wenig bei: Das BIP 2050 steigt von 3,35 auf 3,40.

Im selben Schritt wurde die Denkleistung der Forschung stetig steigend gemacht: Zuvor sank sie in den ersten Jahren, weil die Produktion der Forschung Kapazität wegnahm. Die Forschung behält jetzt die Kapazität, die sie hat. Die höchste zusätzliche Arbeitslosigkeit liegt bei 14,0 % statt 14,2 %.

Schließlich stellt der öffentliche Sektor jetzt etwa so schnell um wie die regulierten Branchen (`tauO` 6 Jahre in Variante C, `attr` 10 % pro Jahr statt 3,5 %); die Gehälter im öffentlichen Dienst folgen dem Markt nicht nach unten. 2050 erledigen Maschinen 80 % der Denkarbeit im öffentlichen Sektor statt 53 %. Das BIP 2050 liegt bei 3,53 statt 3,40, die höchste zusätzliche Arbeitslosigkeit bei 15,3 % statt 14,0 %, und 2050 bleiben 8,9 % statt 6,7 %. Die Zahlen in den Abschnitten oben wurden vor diesen Änderungen gerechnet.

Für `gai` gibt es keine empirische Grundlage. Der Endzustand hat im Modell auch einen Preis: Beschäftigte arbeiten rund 80 % kürzer, weil Güter gesättigt sind und die Nachfrage nur so schnell wächst, wie Neues dazukommt. Ohne Obergrenze (`over` 0), ohne Arbeit mit Menschen (`hsh` 0) oder ohne Konjunkturpolitik (`kpol` 0) gibt es keinen stabilen Endzustand; diese Läufe laufen nach 2060 auseinander.

## Was offen bleibt

- **Die Preiselastizität des Außenhandels (`elast`) entscheidet das Ergebnis, und ihre Spanne ist breit.** Der Wert 1,5 ist die Mitte des Gefundenen; mit 1,0, der langfristigen Schätzung für Österreich allein, liegt das BIP 2050 bei 3,28 und die Arbeitslosigkeit erreicht 15,7 %; mit 2,0 sind es 3,32 und 13,5 %. Seit die Preise nur noch auf die Lücke gegenüber dem Ausland reagieren, hängt das Ergebnis weit weniger an diesem Wert als zuvor. Unter 1 bringt ein niedrigerer Preis im Ausland nicht mehr ein, und das Modell hat keinen anderen Weg, die Lücke zu schließen. Die Originalarbeiten wurden nicht im Volltext gelesen.
- **Die Kosten der KI** (`kcf`) spielen in Variante C kaum eine Rolle: die Kosten liegen bald an ihrer Untergrenze (`cfl`), für die es keine Grundlage gibt.
- **Obergrenze und Kostenuntergrenze** (`over`, `cfl`, `rfl`) sind Szenario-Annahmen ohne Messung, wirken aber stark: `over` 0 % ergibt 3,80, 30 % ergibt 2,62.
- **Neue Aufgaben** (`newt`): Die Mehrheit der heutigen Beschäftigung liegt in Berufen, die erst nach 1940 entstanden sind ([Autor, Chin, Salomons and Seegmiller, New Frontiers](https://nber.org/papers/w30389)); eine Rate für das Modell lässt sich daraus nicht direkt ableiten.
- **Konsum bei Arbeitslosigkeit**: Die Ausgaben fallen beim Jobverlust um 6 % und beim Auslaufen der Leistung um 12 %; von einem Dollar Arbeitslosengeld werden 38 Cent sofort für Verbrauchsgüter ausgegeben ([Ganong and Noel, Consumer Spending during Unemployment](https://www.nber.org/papers/w25417.pdf)). Das Modell rechnet mit festen 95 % über das Jahr; das passt in der Richtung, ist aber nicht daran angepasst.
- **Ohne Grundlage** bleiben: Vorsichtssparen (`prec`), Ausschüttung (`pay`), Umschulungsdauer und Beweglichkeit (`retr`, `immob`), Frühpension (`early`), Zuwanderung (`mig`), Umstellungskosten (`conv`), Akzeptanz nach Preis (`hpr`), Nachfragewirkung (`phic`), Aufnahme des Weltwissens (`iabs`), Staatskäufe nach BIP (`gy`) und Kurzarbeit (`kua`).
- **Ohne KI liegt das BIP 2050 um 1,8 % unter dem Trend**: rund vier Punkte kostet die schrumpfende Erwerbsbevölkerung (`demog`); Roboter, die es auch ohne KI gibt, gleichen einen Teil aus. Der Zinsaufschlag des Staates trifft die Investitionen der Betriebe nicht mehr.
- Österreichs Lohndrift, die Verbrauchssteuerquote und der Zusammenhang zwischen BIP und Arbeitslosigkeit wurden gesucht, aber nicht gefunden.
