# Annahmen

English: [ASSUMPTIONS.md](ASSUMPTIONS.md)

Diese Liste wird mit `npm run assumptions` aus `js/config.js` und `js/i18n.js` erzeugt. Die Spalte „Status“ sagt, worauf ein Ausgangswert beruht:

- **Szenario:** Vorgabe des untersuchten Szenarios, keine Schätzung.
- **Setzung:** Vom Modell gewählt, ohne belastbare empirische Grundlage.
- **Überschlag:** Grob hergeleitet, mit großer Unsicherheit.
- **Aus dem Gedächtnis, nicht geprüft:** Bekannte Größenordnung, die noch gegen die Originalquelle zu prüfen ist.
- **Aus Suchergebnissen berechnet:** Aus Zahlen in Suchergebnissen gerechnet, nicht gegen die Originaltabelle geprüft.
- **Recherchiert, Quelle in docs/KALIBRIERUNG.md:** Aus einer veröffentlichten Schätzung oder Statistik übernommen; die Quelle wurde über eine Websuche gefunden, nicht im Volltext geprüft.
- **Am Modell kalibriert, siehe docs/KALIBRIERUNG.md:** So eingestellt, dass das Modell eine veröffentlichte Kennzahl trifft.

Kein Ausgangswert ist eine geprüfte amtliche Zahl. Wer einen Wert belegen oder verbessern kann, ist eingeladen, das beizutragen.

## Fähigkeit der KI

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Heute (Ende 2026) | `F0` | 40 % | Szenario | Vorgabe des Szenarios: Anteil der Denkarbeit, den KI Ende 2026 technisch leisten kann. |
| Ende 2027 | `F1` | 60 % | Szenario | Vorgabe des Szenarios. |
| Ende 2028 | `Fm` | 80 % | Szenario | Vorgabe des Szenarios. |
| Ende 2029 | `F2` | 90 % | Szenario | Folgt aus der Halbierung der Lücke ab Ende 2028. |
| Danach halbiert sich die Lücke zu 100 % | `half` | 1 Jahr | Szenario | Vorgabe des Szenarios: asymptotische Annäherung an 100 %. |

## Verzögerung je Sektor

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Wenig regulierte Privatwirtschaft | `tauP` | 3 Jahre | Setzung | Angelehnt an frühere Technologien (Cloud rund 6 Jahre), verkürzt, weil KI den Umbau teils selbst leistet. Für Österreich wegen vieler kleiner Betriebe etwas länger. |
| Regulierte Branchen | `tauR` | 6 Jahre | Setzung | Haftung und Zulassung in Medizin, Recht und Finanzen. |
| Öffentlicher Sektor | `tauO` | 9 Jahre | Setzung | Dienstrecht und politische Abläufe. |
| Öffentlicher Sektor, in Variante C | `tauO` | 6 Jahre | Setzung | Gesetzt wie die regulierten Branchen: Der öffentliche Sektor stellt etwa so schnell um wie diese; der Unterschied liegt in den Gehältern, die dem Markt nicht folgen. |
| Aufschlag durch Arbeitsrecht | `law` | 1 Jahr | Setzung | Kündigungsschutz in Österreich schwächer als in Deutschland, stärker als in den USA. |
| Abhängigkeit des Tempos von der Fähigkeit | `sigma` | 60 % | Setzung | Keine empirische Grundlage. |

## Rechenleistung

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Kapazität heute | `C0` | 5 % | Überschlag | Weltweit verarbeitete Tokens im Verhältnis zum Bedarf für alle Denkarbeit. Um etwa den Faktor zehn unsicher. |
| Ausbau pro Jahr | `g` | 40 % | Setzung | Fasst Zubau an Rechenzentren und Effizienzgewinne zusammen. |

## Produktion und Arbeitsmarkt

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Ersetzbarkeit der Aufgaben untereinander | `sig` | 0,5 | Setzung | Modelle der Forschung setzen Werte unter 1 an, oft um 0,5: Aufgaben sind aufeinander angewiesen. Messwerte für eine Wirtschaft mit KI gibt es nicht. Der Wert entscheidet stark über das Ergebnis. |
| Lohnuntergrenze gegenüber heute | `wfl` | 85 % | Überschlag | Entspricht dem Lohn ohne die Überzahlung von rund 15 % über dem Kollektivvertrag, wie in Variante A. |
| Tempo der Neueinstellungen | `mob` | 50 % | Setzung | Keine empirische Grundlage. |
| Wechsel zwischen Denkarbeit und körperlicher Arbeit | `xmob` | 10 % | Setzung | Keine empirische Grundlage. Umschulung zwischen Büro und Handwerk oder Pflege dauert Jahre. |

## Arbeitsmarkt

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Mehrnachfrage fängt auf | `r` | 20 % | Setzung | Keine empirische Grundlage. |
| Arbeitslose finden pro Jahr andere Arbeit | `rho` | 6 % | Setzung | Keine empirische Grundlage. |

## Neue Arbeit aus Wachstum

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Neue Arbeit je Prozent Wachstum über dem Trend | `eta` | 0,5 | Setzung | Keine empirische Grundlage. Bestimmt zusammen mit der Arbeitszeit, wie hoch die Arbeitslosigkeit bleibt. |

## Arbeitszeitverkürzung

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Höchste Verkürzung der Arbeitszeit | `hmax` | 20 % | Setzung | Politische Entscheidung, etwa die Viertagewoche. |
| Schwelle der zusätzlichen Arbeitslosigkeit | `hthr` | 8 % | Setzung | Keine empirische Grundlage. |
| Lohnausgleich | `hcomp` | 50 % | Setzung | Ergebnis von Verhandlungen der Sozialpartner. |
| Verkürzung führt zu Neueinstellungen | `heff` | 50 % | Setzung | Erfahrungen mit Arbeitszeitverkürzungen zeigen, dass nur ein Teil zu Neueinstellungen führt. Nicht recherchiert. |

## Konsum und Nachfrage

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Ersparnisse überbrücken | `sav` | 2 Jahre | Setzung | Keine empirische Grundlage. |
| Preissenkungen kommen im Konsum an | `resp` | 80 % | Überschlag | Grobe Schätzung: Haushalte geben den größten Teil eines Kaufkraftgewinns wieder aus. Entscheidet mit darüber, ob die zusätzliche Produktion Käufer findet. |
| Gewinne im Inland werden wieder ausgegeben | `cprof` | 60 % | Überschlag | Grobe Schätzung ohne Quelle. Entscheidet mit darüber, ob die zusätzliche Produktion Käufer findet: Bei 30 % bleibt dauerhaft ein Fünftel des BIP ungenutzt. |
| Wirkung der Nachfragelücke auf das BIP | `mult` | 1 | Setzung | Üblicher Bereich für Multiplikatoren liegt etwa zwischen 0,5 und 1,5. |
| Stärke der Nachfragebremse | `phi` | 2 | Setzung | Keine empirische Grundlage. |

## Sättigung

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Höchster Güterkonsum als Vielfaches von heute | `cmax` | 4 | Szenario | Reine Szenario-Annahme. Zur Einordnung aus dem Gedächtnis: Der reale Konsum pro Kopf hat sich in Österreich seit 1950 etwa vervierfacht bis versechsfacht, während die Arbeitszeit deutlich gesunken ist. Eine feste Grenze ist nicht belegt. |
| Nicht ausgegebenes Einkommen, das Arbeit von Menschen kauft | `sppl` | 40 % | Setzung | Keine empirische Grundlage. |
| Nicht ausgegebenes Einkommen, das zu Freizeit wird | `sfree` | 30 % | Setzung | Keine empirische Grundlage. |

## Löhne

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Überzahlung über Kollektivvertrag heute | `prem` | 15 % | Überschlag | In der Industrie lagen die Überzahlungen der Angestellten zuletzt bei rund 20 bis 26 % (WIFO, Daten bis 2018). Gesamtwirtschaftlich dürfte der Wert niedriger sein; eine aktuelle Zahl für alle Branchen fehlt. |
| Arbeitslosigkeit, bei der die Überzahlung verschwindet | `afull` | 15 % | Setzung | Keine empirische Grundlage. |

## Politische Reaktion

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Schwelle der zusätzlichen Arbeitslosigkeit | `theta` | 6 % | Setzung | Sozialpartnerschaft und starke Arbeitnehmervertretung reagieren früh. |
| Stärke der Bremse | `pol` | 0,5 | Setzung | Keine empirische Grundlage. |

## Staatshaushalt

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Abgaben auf Löhne | `abg` | 47 % | Aus Suchergebnissen berechnet | Steuerkeil für Durchschnittsverdiener 47,1 % (OECD, Taxing Wages 2026, zitiert nach WKO). |
| Staat will vom verlorenen Nettolohn ersetzen | `q` | 55 % | Aus dem Gedächtnis, nicht geprüft | Grundbetrag des Arbeitslosengeldes: 55 % des Nettoeinkommens. |
| Ersparnis geht über Preise an Kunden | `pass` | 30 % | Setzung | Hängt vom Wettbewerb ab. |
| Gewinne im Inland besteuerbar, heute | `dom` | 50 % | Setzung | Offen, ob die Gewinne bei ausländischen KI-Anbietern oder bei inländischen Anwendern anfallen. |
| Steuersatz auf diese Gewinne | `tax` | 30 % | Setzung | Zwischen Körperschaftsteuer (23 %) und Gesamtbelastung ausgeschütteter Gewinne (rund 44 %). |
| Staat behält von eingesparten eigenen Löhnen | `gsave` | 70 % | Setzung | Entspricht der Annahme im Export, dass KI rund 70 % der Lohnkosten spart. |
| Staatsschuld heute | `debt0` | 82 % | Aus Suchergebnissen berechnet | Schuldenquote rund 82 % des BIP (Fiskalrat und BMF, Herbst 2026, aus Suchergebnissen). |
| Haushaltslücke ohne KI, ohne Zinsen | `def0` | 1,5 % | Überschlag | Überschlag: Defizit rund 4 % des BIP, davon gleicht die Inflation real etwa 2 Punkte aus; abzüglich der realen Zinsen bleiben rund 1,5 %. Bleibt im Modell bis 2050 gleich. |

## Überschüsse an die Haushalte

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Anteil der Überschüsse, der ausgezahlt wird | `gsp` | 100 % | Setzung | Politische Entscheidung. |

## Automatisierungsabgabe

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Satz der Abgabe | `lrate` | 5 % | Setzung | Politische Entscheidung. Bleibt der Auslandsanteil der Gewinne beim heutigen Wert, reichen etwa 5 %, um Kürzungen bei Lohnersatz und Pensionen zu vermeiden. Sinkt er wie im Baustein Gewinnabfluss angenommen, kommt der Haushalt auch ohne Abgabe aus. |
| Abgabe bremst die Umstellung | `lbrake` | 50 % | Setzung | Keine empirische Grundlage. |
| Abgabe schmälert den Kostenvorteil im Export | `lexp` | 50 % | Setzung | Hängt davon ab, ob die Abgabe wie eine Umsatzsteuer an der Grenze ausgeglichen wird. |

## Haushaltsgrenze

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Höchste zusätzliche Haushaltslücke | `defmax` | 1 % | Setzung | Das Defizit liegt 2026 bei rund 4 % des BIP und soll bis 2028 auf 3 % sinken; ein EU-Defizitverfahren läuft, die Schuldenquote beträgt rund 82 %. Der Spielraum für zusätzliche Lücken ist daher klein. |
| Lohnersatz sinkt nicht unter | `qmin` | 40 % | Setzung | Politische Untergrenze, etwa in der Größenordnung einer Mindestsicherung. Nicht recherchiert. |

## Pensionen

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Pensionsaufwand heute | `psh` | 15 % | Aus Suchergebnissen berechnet | Pensionsausgaben von 15,2 % des BIP laut Medienbericht (ORF). Unklar, ob Beamtenpensionen enthalten sind. |
| Pensionen sinken nicht unter | `pmin` | 65 % | Aus Suchergebnissen berechnet | Ausgleichszulagenrichtsatz 2026 (1.308 Euro) im Verhältnis zur durchschnittlichen Alterspension (rund 2.000 Euro, Dezember 2024, Statistik Austria). Grobe Näherung: Die Verteilung der Pensionen ist nicht berücksichtigt. |

## Wirtschaftswachstum und Zinsen

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Wachstum ohne KI pro Jahr | `trend` | 1 % | Aus Suchergebnissen berechnet | WIFO erwartet mittelfristig 1,0 bis 1,1 % Wachstum pro Jahr und ein Trendwachstum von 0,9 %; das IHS schätzt das Potenzialwachstum auf 0,8 %. |
| BIP-Zuwachs je Prozentpunkt Umsetzung | `beta` | 0,5 | Setzung | Die einflussreichste Annahme im Finanzteil. Deutlich vorsichtiger als Modelle wie GATE von Epoch AI. |
| Realzins auf die Staatsschuld | `zins` | 0,5 % | Aus Suchergebnissen berechnet | Rendite zehnjähriger Bundesanleihen 2,7 % (Jänner 2026) abzüglich der für 2026 erwarteten Inflation von 2,2 bis 2,4 %. |

## Denkleistung und Innovation

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| BIP-Zuwachs je Verdopplung der Denkleistung | `ix` | 3 % | Szenario | Reine Szenario-Annahme, Messwerte gibt es nicht. Mit 3 % je Verdopplung und den übrigen Ausgangswerten macht der Baustein 2050 rund 14 % des BIP aus. |
| Anteil des Zuwachses, der an der physischen Welt hängt | `iphys` | 50 % | Überschlag | Grobe Schätzung, in der Nähe des Anteils körperlicher Arbeit (45 %). |
| Umstellung wird je Verdopplung schneller | `iacc` | 10 % | Szenario | Szenario-Annahme: KI übernimmt einen Teil der Arbeit, die die Umstellung selbst macht. |
| Anteil der neuen Produkte, der in den Export geht | `iexp` | 40 % | Überschlag | Grobe Schätzung, in der Nähe des Anteils des BIP, der an Exporten hängt. |
| Arbeit in jungen Märkten leisten noch Menschen | `ihum` | 50 % | Überschlag | Grobe Schätzung. Die Dauer von rund fünf Jahren, bis junge Märkte automatisiert sind, ist fest eingestellt. |

## Gewinnabfluss und eigene Rechenzentren

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Auslandsanteil der Gewinne sinkt pro Jahr | `kfall` | 10 % | Szenario | Szenario-Annahme. Die Preise für gleiche KI-Leistung sind zuletzt um ein Vielfaches pro Jahr gefallen (aus dem Gedächtnis, nicht nachgeschlagen). Der Anteil der Anbieter am Gewinn sinkt langsamer, weil der Verbrauch je Aufgabe steigt und wenige Anbieter den Markt halten. |
| KI-Leistung aus Rechenzentren im Inland heute | `kdom` | 10 % | Aus Suchergebnissen berechnet | Österreich betreibt je nach Quelle 100 bis 220 MW Rechenzentren (Colliers, Mordor Intelligence, 2026), bei rund 100 GW weltweit (aus dem Ausblick von JLL abgeleitet). Das ist ein Viertel bis die Hälfte dessen, was Österreichs Anteil an der Weltwirtschaft von rund 0,45 % (aus dem Gedächtnis) entspräche. Für KI-Rechenleistung ist der Anteil kleiner, weil die Anlagen vor allem Cloud und Colocation bedienen; 10 % ist eine Setzung. |
| KI-Leistung aus Rechenzentren im Inland, Ziel | `kdomT` | 60 % | Setzung | Politische und unternehmerische Entscheidung. Begrenzt durch Strom, Flächen und Kapital. |
| Halber Weg zum Ziel nach | `khalf` | 6 Jahre | Überschlag | Grobe Schätzung für Bau, Stromanschluss und Genehmigung großer Rechenzentren. Die Kosten des Aufbaus sind nicht eingerechnet. |
| Von inländischen Rechenzentren fließt trotzdem ab | `kleak` | 50 % | Überschlag | Grobe Schätzung: Chips und die führenden Modelle kommen aus dem Ausland. |

## Roboter

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Fähigkeit der Roboter heute | `R0` | 5 % | Setzung | Keine empirische Grundlage. |
| Halbierung der Lücke zu 100 % | `hr` | 6 Jahre | Setzung | Bestimmt zusammen mit dem Ausbau der Produktion die Arbeitslosigkeit nach 2035. |
| Produktionskapazität heute | `Cr0` | 2 % | Setzung | Keine empirische Grundlage. |
| Ausbau der Produktion pro Jahr | `gr` | 30 % | Setzung | Langsamer als Rechenleistung, weil Fabriken und Lieferketten nötig sind. |
| Verzögerung in Fabrik und Logistik | `tr` | 4 Jahre | Setzung | Keine empirische Grundlage. |
| Kostenvorteil der Roboter im Export | `eadvR` | 25 % | Setzung | Keine empirische Grundlage. |

## Kosten der Maschinen

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Kosten der KI je ersetzter Stelle heute | `kc0` | 20 % | Überschlag | Grobe Schätzung ohne Quelle, passend zum Anteil von 20 % im Baustein Arbeitsmarkt. Die Kosten hängen stark davon ab, wie viel Rechenleistung eine Aufgabe braucht. |
| Kostensenkung der KI pro Jahr | `kcf` | 30 % | Aus dem Gedächtnis, nicht geprüft | Der Preis je Rechenleistung ist in den letzten Jahren deutlich schneller gefallen; dafür brauchen anspruchsvollere Aufgaben mehr davon. 30 % ist eine vorsichtige Setzung. |
| Kostensenkung der KI pro Jahr, in Variante C | `kcf` | 50 % | Recherchiert, Quelle in docs/KALIBRIERUNG.md | Der Preis für eine gegebene KI-Leistung fällt um das 9- bis 900-Fache pro Jahr, zwei Jahre nach Erscheinen noch um das 4,7-Fache (Epoch AI); die besten Modelle werden dagegen teurer. Eine Halbierung pro Jahr ist dagegen vorsichtig. Quellen in docs/KALIBRIERUNG.md. |
| Kosten eines Roboters je ersetzter Stelle heute | `kr0` | 70 % | Überschlag | Grobe Schätzung ohne Quelle für einen vielseitigen Roboter samt Wartung und Energie, verteilt über die Lebensdauer. Um den Faktor zwei unsicher. |
| Kostensenkung der Roboter pro Jahr | `krf` | 12 % | Setzung | Angelehnt an Lernkurven der Industrie: Die Kosten sinken mit jeder Verdopplung der Stückzahl um einen festen Anteil. Kein Messwert für vielseitige Roboter. |
| Importanteil bei Robotern | `krimp` | 70 % | Überschlag | Grobe Schätzung: Österreich baut Maschinen und Teile, aber kaum vielseitige Roboter. |

## Investitionen in Rechenzentren und Roboter

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Investitionen in Rechenkapazität heute | `ic0` | 1 % | Aus Suchergebnissen berechnet | Goldman Sachs schätzt die weltweiten KI-Investitionen 2026 auf 0,9 % des Welt-BIP und 2027 auf 1,3 %. Für Österreich in gleicher Höhe angesetzt, weil die Wirtschaft die Leistung mietet oder baut. |
| Investitionen in Rechenkapazität, Obergrenze | `icm` | 2 % | Setzung | Goldman Sachs erwartet 1,4 % des Welt-BIP für 2028; für die USA allein werden rund 3 % genannt. Wie lange die Investitionen so hoch bleiben, ist offen. |
| Investitionen in Roboter heute | `ir0` | 0,05 % | Aus Suchergebnissen berechnet | Der Robotikmarkt wird für 2025 und 2026 auf 50 bis 90 Mrd. US-Dollar geschätzt (ABI Research, Mordor Intelligence), das sind 0,04 bis 0,08 % des Welt-BIP. |
| Investitionen in Roboter, Obergrenze | `irm` | 2 % | Setzung | Keine empirische Grundlage. |
| Investitionen in Rechenzentren im Inland | `idc` | 0,15 % | Aus Suchergebnissen berechnet | Rund 170 MW sind in Österreich konkret in Entwicklung (Colliers 2026), bei Baukosten von 11 bis 12 Mio. US-Dollar je MW; dazu Großprojekte wie Microsoft (rund 1 Mrd. Euro, 2025 eröffnet) und Google in Kronstorf. Über einige Jahre verteilt sind das grob 0,5 bis 1 Mrd. Euro pro Jahr, also 0,1 bis 0,2 % des BIP. Engpass ist der Stromanschluss: Der Netzbetreiber APG meldet Anfragen über rund 6.000 MW. |

## Arbeit mit Menschen

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Anteil der Erwerbstätigen in Arbeit mit Menschen | `hsh` | 25 % | Überschlag | Grobe Schätzung ohne Quelle: Führung, Beratung, Verkauf, Unterricht, Pflege und Betreuung zusammen. Die Abgrenzung zur übrigen Denkarbeit ist unscharf. |
| Anteil, den Kunden einer Maschine überlassen | `hacc` | 20 % | Setzung | Keine empirische Grundlage. Hängt davon ab, wie sehr Kunden Maschinen vertrauen, und kann sich über die Jahre ändern. |
| Verzögerung in der Arbeit mit Menschen | `tauH` | 8 Jahre | Setzung | Keine empirische Grundlage. |

## Demografie

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Erwerbsbevölkerung schrumpft pro Jahr | `demog` | 0,2 % | Aus Suchergebnissen berechnet | Die Bevölkerung von 15 bis 64 Jahren sinkt laut Bevölkerungsprognose 2025 (Hauptvariante) bis 2050 um 6,1 % gegenüber 2024, das sind rund 0,24 % pro Jahr. |
| Offene Stellen heute | `vac` | 3 % | Aus Suchergebnissen berechnet | Offene-Stellen-Quote 2,8 % im 3. Quartal 2026, 3,2 % im Jahresdurchschnitt 2025 (Statistik Austria). |

## Staatsfonds

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Einzahlung pro Jahr | `fin` | 1 % | Setzung | Frei wählbare politische Entscheidung. |
| Jahre der Einzahlung | `fyears` | 10 Jahre | Setzung | Frei wählbare politische Entscheidung. |
| Grundrendite pro Jahr | `fbase` | 4 % | Setzung | Langfristige reale Rendite eines breiten Aktienfonds. |
| Zusatzrendite je Prozentpunkt weltweiter Umsetzung | `fextra` | 1 | Setzung | Null, wenn die Kurse den Erfolg der KI-Firmen beim Kauf schon enthalten. |
| Ausschüttung an den Haushalt | `fpay` | 4 % | Setzung | Frei wählbare politische Entscheidung. |

## Exportwettbewerb

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Verzögerung im Ausland im Vergleich zu Österreich | `fspeed` | 70 % | Setzung | Keine empirische Grundlage. |
| Bremsen wirken auch im Ausland | `fbrake` | 0 % | Setzung | Ausgangswert 0: das Ausland bremst nicht. Die Bremsen des Auslands werden aus den österreichischen abgeleitet, nicht aus einem eigenen Arbeitsmarkt. |
| Kostenvorteil bei voller Umstellung | `eadv` | 20 % | Setzung | Überschlag: 30 % Anteil der Denkarbeit an den Kosten mal 70 % Ersparnis. |
| Preisempfindlichkeit der Exporte | `elast` | 1,5 | Setzung | Übliche Schätzungen liegen etwa zwischen 1 und 2. |
| Preisempfindlichkeit der Exporte, in Variante C | `elast` | 1,5 | Recherchiert, Quelle in docs/KALIBRIERUNG.md | Für Österreich: kurzfristig 0,3 bis 0,6 (OeNB 2017), langfristig rund 1,0 (WIFO); allgemein nach sieben bis zehn Jahren 1,75 bis 2,25 (Boehm, Levchenko, Pandalai-Nayar 2023). 1,5 liegt in der Mitte dieser Spanne. Quellen in docs/KALIBRIERUNG.md. |
| Anteil des BIP, der an Exporten hängt | `eshare` | 38 % | Aus Suchergebnissen berechnet | Exporte von Waren und Dienstleistungen 2025 rund 55 % des BIP, davon rund 70 % heimische Wertschöpfung. Der Wertschöpfungsanteil stammt aus einem älteren Bericht. |
| BIP-Verlust, bei dem die Politik die Bremse aufgibt | `egive` | 3 % | Setzung | Keine empirische Grundlage. |

## Nachfrage im Ausland

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Anteil des möglichen Wachstums im Ausland, der zu Nachfrage wird | `xabs` | 100 % | Setzung | Bei 100 % wächst die Nachfrage im Ausland so stark, wie dessen Wirtschaft zusätzlich erzeugen könnte. Keine empirische Grundlage. |

## Preise und Löhne

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Beweglichkeit der Preise | `pflex` | 1 | Am Modell kalibriert, siehe docs/KALIBRIERUNG.md | Eingestellt, bis eine Preisabweichung gegenüber der Welt im Modell in rund vier Jahren zur Hälfte abgebaut ist; die Forschung nennt drei bis fünf Jahre. |
| Tempo der Lohnanpassung nach oben | `wsp` | 35 % | Setzung | Angelehnt an die Lohnformel der Sozialpartner (Inflation plus Teil der Produktivität). Nicht recherchiert. |
| Lohndruck durch Arbeitslosigkeit | `wu` | 1,5 | Recherchiert, Quelle in docs/KALIBRIERUNG.md | Lohnkurve: 10 % mehr Arbeitslosigkeit senken den Lohn um rund 1 % (Elastizität −0,1, Blanchflower und Oswald, auch für Österreich). Die Kurve ist gekrümmt, das Modell rechnet gerade: 1,5 trifft sie bei 9 bis 12 % Arbeitslosigkeit und unterschätzt die Wirkung kleiner Anstiege. |
| Geld- und Konjunkturpolitik | `kpol` | 30 % | Setzung | Keine empirische Grundlage für das Tempo. Ohne diese Reaktion bleibt im Modell dauerhaft Nachfrage aus; Notenbanken und Staaten lassen das erfahrungsgemäß nicht über Jahrzehnte zu. |

## Vermögen und Vorsicht

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Ausgaben aus Vermögen pro Jahr | `omega` | 3 % | Recherchiert, Quelle in docs/KALIBRIERUNG.md | EZB-Arbeiten schätzen für den Euroraum rund 3 Cent Konsum je Euro Vermögen (Median der Haushalte 3,1 Cent, reichste Gruppe 0,4 Cent). |
| Vorsichtssparen | `prec` | 1 | Setzung | Keine empirische Grundlage. |
| Mindestausschüttung der Gewinne | `pay` | 60 % | Setzung | Keine empirische Grundlage. Betriebe schütten mehr aus, wenn sie weniger investieren. |

## Umschulung und Arbeitskräfte

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Dauer der Umschulung | `retr` | 2 Jahre | Setzung | Eine Lehre oder Fachausbildung dauert zwei bis drei Jahre. |
| Anteil, der nicht wechseln kann | `immob` | 50 % | Setzung | Keine empirische Grundlage. Alter, Gesundheit und Wohnort begrenzen den Wechsel. |
| Leistung nach dem Wechsel | `mprod` | 80 % | Recherchiert, Quelle in docs/KALIBRIERUNG.md | Österreichische Verwaltungsdaten: zehn Jahre nach einem Jobverlust liegen die Löhne noch rund 8 % tiefer, im am stärksten betroffenen Viertel fast 30 %. Das Modell startet bei −20 % und holt mit einer Zeitkonstante von zehn Jahren auf; das ergibt nach zehn Jahren −7 %. |
| Vorzeitiger Rückzug pro Jahr | `early` | 5 % | Setzung | Keine empirische Grundlage. Österreich hat eine lange Tradition vorzeitiger Pensionen. |
| Zuwanderung bei knapper Arbeit | `mig` | 0,3 % | Setzung | Keine empirische Grundlage. |
| Kürzer arbeiten bei höherem Einkommen | `hinc` | 0,1 | Recherchiert, Quelle in docs/KALIBRIERUNG.md | Boppart, Krusell und Wallenius: Der Einkommenseffekt überwiegt nur wenig, die Elastizität des Arbeitsangebots zum Lohn liegt bei −0,10. |
| Sättigung wird Freizeit | `hsat` | 30 % | Setzung | Keine empirische Grundlage. Die Richtung folgt aus der Sättigung selbst: Was niemand kaufen will, wird auf Dauer nicht erzeugt. |

## Grenzen und Kosten der Umstellung

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Aufgaben, die bei Menschen bleiben | `over` | 10 % | Szenario | Reine Szenario-Annahme: Aufsicht, Haftung und Verantwortung bleiben bei Menschen. |
| Anteil der Nachahmer | `imi` | 80 % | Recherchiert, Quelle in docs/KALIBRIERUNG.md | Verbreitungsmodelle nach Bass: Nachahmung (im Mittel 0,38) wiegt weit mehr als eigener Antrieb (0,03). Die Mittelwerte stammen aus einer Übersicht ohne geprüfte Originalquelle. |
| Kosten der Umstellung | `conv` | 50 % | Setzung | Keine empirische Grundlage. |
| Werkzeugeffekt | `aug` | 20 % | Recherchiert, Quelle in docs/KALIBRIERUNG.md | Feldversuche: 14 % mehr gelöste Fälle im Kundendienst (Brynjolfsson, Li, Raymond), 26 % mehr erledigte Aufgaben mit Programmierhilfe. 20 % liegt dazwischen; gilt für Aufgaben, in denen KI genutzt wird. |
| Neue Aufgaben für Menschen | `newt` | 30 % | Aus dem Gedächtnis, nicht geprüft | Historisch haben neue Aufgaben einen großen Teil der Verdrängung ausgeglichen (Acemoglu und Restrepo). Der Wert ist gesetzt. |
| Ersetzbarkeit von Mensch und Maschine | `sigi` | 0,3 | Recherchiert, Quelle in docs/KALIBRIERUNG.md | Die Ersetzbarkeit von Arbeit und Kapital liegt nach Bereinigung um Verzerrungen bei 0,3 (Metaanalyse von Gechert und anderen über 121 Studien; unbereinigt 0,9). Für Aufgaben von Mensch und KI gibt es noch keine Messung; der Wert ist eine Übertragung. |
| Kostensockel der KI | `cfl` | 1 % | Setzung | Energie und Chips haben einen Preis. Keine empirische Grundlage für die Höhe. |
| Kostensockel der Roboter | `rfl` | 10 % | Setzung | Material und Wartung haben einen Preis. Keine empirische Grundlage für die Höhe. |
| Akzeptanz steigt mit dem Preis | `hpr` | 0,5 | Setzung | Keine empirische Grundlage. |
| Wirkung der Flaute auf das Ersetzen | `phic` | 0 | Setzung | Die Richtung ist in der Forschung umstritten: Krisen bremsen Investitionen, erhöhen aber den Kostendruck. Daher 0. |
| Neuerungen ohne eigene Umstellung | `iabs` | 30 % | Setzung | Keine empirische Grundlage. |
| Dauerhaft schnellerer Fortschritt durch KI | `gai` | 1 % | Setzung | Keine empirische Grundlage; die Spanne in der Literatur reicht von keinem dauerhaften Effekt bis zu stark beschleunigtem Wachstum. Gesetzt ist 1 Prozentpunkt, das ergibt mit dem Trend rund 2 % pro Jahr. |

## Eigentum und Gewinnverlagerung

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Auslandsbesitz an heimischen Betrieben | `fown` | 25 % | Recherchiert, Quelle in docs/KALIBRIERUNG.md | Statistik Austria: auslandskontrollierte Unternehmen erwirtschaften 25 % der Bruttowertschöpfung. |
| Gewinnverlagerung | `pshift` | 1 | Recherchiert, Quelle in docs/KALIBRIERUNG.md | Metaanalysen: Halbelastizität der ausgewiesenen Gewinne zum Steuerunterschied 0,8 (Heckemeyer und Overesch) bis 1,0 (Beer, de Mooij und Liu; für jüngste Jahre 1,5). |

## Staat als Akteur

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Steuern auf den Konsum | `tc` | 20 % | Überschlag | Umsatzsteuer und Verbrauchsteuern rund 11 % des BIP bei einem Konsum von gut der Hälfte des BIP. Aus dem Gedächtnis. |
| Ausgaben folgen der Wirtschaft | `gy` | 50 % | Setzung | Keine empirische Grundlage. |
| Alterung pro Jahr | `age` | 0,06 % | Recherchiert, Quelle in docs/KALIBRIERUNG.md | EU-Kommission, Ageing Report 2024: die alterungsbedingten Ausgaben Österreichs steigen von 27,7 % des BIP (2022) auf 29,5 % (2050), also um rund 0,06 Prozentpunkte pro Jahr. |
| Sparpaket: Anteil Steuern | `ctax` | 50 % | Setzung | Politische Entscheidung. |
| Überschuss für öffentliche Leistungen | `gpub` | 30 % | Setzung | Politische Entscheidung. |
| Öffentliche Stellen für Arbeitslose | `pjob` | 0 % | Setzung | Politische Entscheidung. Ausgangswert 0: Das Instrument ist ausgeschaltet. |
| Kurzarbeit | `kua` | 30 % | Setzung | Angelehnt an die Kurzarbeit der Jahre 2009 und 2020. Nicht recherchiert. |
| Abgang im öffentlichen Dienst pro Jahr | `attr` | 10 % | Setzung | Gesetzt, damit der öffentliche Sektor etwa so schnell umstellt wie die regulierten Branchen. Pensionierungen allein wären rund 3,4 % pro Jahr (Bundeskanzleramt 2025: 44 % der Bundesbediensteten gehen in den nächsten 13 Jahren in Pension); dazu kommen Wechsel und nicht nachbesetzte Stellen. |
| Zinsaufschlag bei höherer Schuld | `rprem` | 0,3 % | Recherchiert, Quelle in docs/KALIBRIERUNG.md | EU-Kommission (Pamies, Carnot, Patarau 2021): ein Prozentpunkt mehr Schulden erhöht den Zinsaufschlag um rund 3 Basispunkte, also 0,3 Punkte je 10 Punkte Schuldenquote; bei hohen Schulden bis zum Doppelten. |

## Feste Annahmen im Modell

| Annahme | Wert | Status | Begründung |
|---|---|---|---|
| Anteil der Erwerbstätigen mit überwiegend Denkarbeit | 55 % | Aus Suchergebnissen berechnet | Akademische Berufe, Techniker und Bürokräfte laut Mikrozensus 2025 (Statistik Austria), dazu rund 5 % Führungskräfte als Schätzung. Nicht gegen die Originaltabelle geprüft. |
| Lohnquote | 58 % des BIP | Aus Suchergebnissen berechnet | Arbeitnehmerentgelte laut WIFO, BIP aus dem Gedächtnis, hochgerechnet auf alle Erwerbstätigen einschließlich Selbständiger. |
| Anfang 2027 bereits ersetzte Denkarbeit | 3 % | Setzung | Keine empirische Grundlage. |
| Anteile der Sektoren an der Denkarbeit | 40 % Privatwirtschaft, 35 % regulierte Branchen, 25 % öffentlicher Sektor | Setzung | Nicht an Österreich angepasst. |
| Anteile der Bereiche an der körperlichen Arbeit | 35 % Fabrik und Logistik, 35 % Bau und Handwerk, 30 % Pflege und persönliche Dienste | Setzung | Nicht an Österreich angepasst. |
| Verzögerung der Roboter nach Bereich | einfach, doppelt, dreifach | Setzung | Keine empirische Grundlage. |
| Verzögerung des Exportverlusts | 3 Jahre | Setzung | Keine empirische Grundlage. |
| Verzögerung der Lohnanpassung | 4 Jahre | Setzung | Bestehende Verträge laufen weiter. |
| Stellenverlust je Prozent BIP-Verlust | 0,5 % | Setzung | Angelehnt an das Okunsche Gesetz. |
| Untergrenze der Nachfragebremse | 0,2 | Setzung | Verhindert, dass die Umstellung ganz stehen bleibt. |
| Wachstum der Pensionen | real mit dem Trend des BIP | Setzung | Die Alterung würde den Aufwand erhöhen und ist nicht eingerechnet. |
| Tempo der Arbeitszeitverkürzung | 2 Prozentpunkte pro Jahr | Setzung | Keine empirische Grundlage. |
| Verzögerung der neuen Arbeit aus Wachstum | 2 Jahre | Setzung | Keine empirische Grundlage. |
| Unbesetzte Stellen höchstens | 10 % der Erwerbstätigen | Setzung | Technische Untergrenze. |
| Variante C: Anteil des Kapitals an der Produktion | 0,3 | Aus dem Gedächtnis, nicht geprüft | Üblicher Wert in Wachstumsmodellen. |
| Variante C: Abschreibung des Kapitals | 7 % pro Jahr | Setzung | Keine empirische Grundlage. |
| Variante C: Investitionen und Käufe des Staates im Ausgangsjahr | 22 % und 20 % des BIP | Aus dem Gedächtnis, nicht geprüft | Größenordnung der Volkswirtschaftlichen Gesamtrechnung. Konsum und Importe ergeben sich als Rest. |
| Variante C: Vermögen der Haushalte und Auslandsvermögen | 4 und 0,2 Jahres-BIP | Aus dem Gedächtnis, nicht geprüft | Nicht geprüft. |
| Variante C: übliche Gewinnsteuer im Ausland | 25 % | Setzung | Keine empirische Grundlage. |
| Variante C: Anteil der Forschung an der Denkarbeit | 5 % | Setzung | Keine empirische Grundlage. |
| Variante C: Konsumanteil bei Transfers | 95 % | Setzung | Keine empirische Grundlage. |
| Variante C: neue Arbeitskräfte pro Jahr | 2,5 % | Überschlag | Bei rund 40 Berufsjahren. |
| Variante C: Armutsgefährdung im Ausgangsjahr | 14 % | Aus dem Gedächtnis, nicht geprüft | Nicht geprüft. Der weitere Verlauf ist eine Näherung aus den Einkommen der Gruppen. |
