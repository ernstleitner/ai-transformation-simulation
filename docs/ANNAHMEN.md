# Annahmen

English: [ASSUMPTIONS.md](ASSUMPTIONS.md)

Diese Liste wird mit `npm run assumptions` aus `js/config.js` und `js/i18n.js` erzeugt. Die Spalte „Status“ sagt, worauf ein Ausgangswert beruht:

- **Szenario:** Vorgabe des untersuchten Szenarios, keine Schätzung.
- **Setzung:** Vom Modell gewählt, ohne belastbare empirische Grundlage.
- **Überschlag:** Grob hergeleitet, mit großer Unsicherheit.
- **Aus dem Gedächtnis, nicht geprüft:** Bekannte Größenordnung, die noch gegen die Originalquelle zu prüfen ist.
- **Aus Suchergebnissen berechnet:** Aus Zahlen in Suchergebnissen gerechnet, nicht gegen die Originaltabelle geprüft.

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
| Aufschlag durch Arbeitsrecht | `law` | 1 Jahr | Setzung | Kündigungsschutz in Österreich schwächer als in Deutschland, stärker als in den USA. |
| Abhängigkeit des Tempos von der Fähigkeit | `sigma` | 60 % | Setzung | Keine empirische Grundlage. |

## Rechenleistung

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Kapazität heute | `C0` | 5 % | Überschlag | Weltweit verarbeitete Tokens im Verhältnis zum Bedarf für alle Denkarbeit. Um etwa den Faktor zehn unsicher. |
| Ausbau pro Jahr | `g` | 40 % | Setzung | Fasst Zubau an Rechenzentren und Effizienzgewinne zusammen. |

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
| Preissenkungen kommen im Konsum an | `resp` | 30 % | Setzung | Preissenkungen nützen nur Haushalten mit Einkommen, und diese geben den Gewinn nur teilweise aus. Entscheidet, ob eine Konsumlücke entsteht. |
| Wirkung der Konsumlücke auf das BIP | `mult` | 1 | Setzung | Üblicher Bereich für Multiplikatoren liegt etwa zwischen 0,5 und 1,5. |
| Stärke der Nachfragebremse | `phi` | 2 | Setzung | Keine empirische Grundlage. |

## Löhne

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Überzahlung über Kollektivvertrag heute | `prem` | 15 % | Setzung | Durchschnittliche Überzahlung über Kollektivvertrag, nicht recherchiert. |
| Arbeitslosigkeit, bei der die Überzahlung verschwindet | `afull` | 15 % | Setzung | Keine empirische Grundlage. |

## Politische Reaktion

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Schwelle der zusätzlichen Arbeitslosigkeit | `theta` | 6 % | Setzung | Sozialpartnerschaft und starke Arbeitnehmervertretung reagieren früh. |
| Stärke der Bremse | `pol` | 0,5 | Setzung | Keine empirische Grundlage. |

## Staatshaushalt

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Abgaben auf Löhne | `abg` | 47 % | Aus dem Gedächtnis, nicht geprüft | Steuer- und Abgabenkeil auf Arbeit laut OECD. |
| Staat will vom verlorenen Nettolohn ersetzen | `q` | 55 % | Aus dem Gedächtnis, nicht geprüft | Nettoersatzrate des Arbeitslosengeldes in Österreich. |
| Ersparnis geht über Preise an Kunden | `pass` | 30 % | Setzung | Hängt vom Wettbewerb ab. |
| Gewinne im Inland besteuerbar | `dom` | 50 % | Setzung | Offen, ob die Gewinne bei ausländischen KI-Anbietern oder bei inländischen Anwendern anfallen. |
| Steuersatz auf diese Gewinne | `tax` | 30 % | Setzung | Zwischen Körperschaftsteuer (23 %) und Gesamtbelastung ausgeschütteter Gewinne (rund 44 %). |
| Staat behält von eingesparten eigenen Löhnen | `gsave` | 70 % | Setzung | Entspricht der Annahme im Export, dass KI rund 70 % der Lohnkosten spart. |

## Automatisierungsabgabe

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Satz der Abgabe | `lrate` | 5 % | Setzung | Politische Entscheidung. Mit den übrigen Ausgangswerten reichen etwa 5 %, um Kürzungen bei Lohnersatz und Pensionen zu vermeiden. |
| Abgabe bremst die Umstellung | `lbrake` | 50 % | Setzung | Keine empirische Grundlage. |
| Abgabe schmälert den Kostenvorteil im Export | `lexp` | 50 % | Setzung | Hängt davon ab, ob die Abgabe wie eine Umsatzsteuer an der Grenze ausgeglichen wird. |

## Haushaltsgrenze

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Höchste zusätzliche Haushaltslücke | `defmax` | 1 % | Setzung | Das Defizit lag zuletzt über der 3-%-Grenze, ein EU-Defizitverfahren läuft. |
| Lohnersatz sinkt nicht unter | `qmin` | 40 % | Setzung | Politische Untergrenze, etwa in der Größenordnung einer Mindestsicherung. Nicht recherchiert. |

## Pensionen

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Pensionsaufwand heute | `psh` | 15 % | Aus Suchergebnissen berechnet | Pensionsausgaben von 15,2 % des BIP laut Medienbericht (ORF). Unklar, ob Beamtenpensionen enthalten sind. |
| Pensionen sinken nicht unter | `pmin` | 65 % | Aus Suchergebnissen berechnet | Ausgleichszulagenrichtsatz 2026 (1.308 Euro) im Verhältnis zur durchschnittlichen Alterspension (rund 2.000 Euro, Dezember 2024, Statistik Austria). Grobe Näherung: Die Verteilung der Pensionen ist nicht berücksichtigt. |

## Wirtschaftswachstum und Zinsen

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Wachstum ohne KI pro Jahr | `trend` | 1 % | Aus dem Gedächtnis, nicht geprüft | Etwa das geschätzte Potenzialwachstum. |
| BIP-Zuwachs je Prozentpunkt Umsetzung | `beta` | 0,5 | Setzung | Die einflussreichste Annahme im Finanzteil. Deutlich vorsichtiger als Modelle wie GATE von Epoch AI. |
| Realzins auf die Staatsschuld | `zins` | 1 % | Aus dem Gedächtnis, nicht geprüft | Rendite der Bundesanleihen abzüglich Inflation. |

## Roboter

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Fähigkeit der Roboter heute | `R0` | 5 % | Setzung | Keine empirische Grundlage. |
| Halbierung der Lücke zu 100 % | `hr` | 6 Jahre | Setzung | Bestimmt zusammen mit dem Ausbau der Produktion die Arbeitslosigkeit nach 2035. |
| Produktionskapazität heute | `Cr0` | 2 % | Setzung | Keine empirische Grundlage. |
| Ausbau der Produktion pro Jahr | `gr` | 30 % | Setzung | Langsamer als Rechenleistung, weil Fabriken und Lieferketten nötig sind. |
| Verzögerung in Fabrik und Logistik | `tr` | 4 Jahre | Setzung | Keine empirische Grundlage. |
| Kostenvorteil der Roboter im Export | `eadvR` | 25 % | Setzung | Keine empirische Grundlage. |

## Demografie

| Regler | Kennung | Ausgangswert | Status | Begründung |
|---|---|---|---|---|
| Erwerbsbevölkerung schrumpft pro Jahr | `demog` | 0,4 % | Aus dem Gedächtnis, nicht geprüft | Bevölkerungsprognose für das Erwerbsalter. |
| Offene Stellen heute | `vac` | 3 % | Aus dem Gedächtnis, nicht geprüft | Offene-Stellen-Erhebung. |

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
| Anteil des BIP, der an Exporten hängt | `eshare` | 37 % | Aus dem Gedächtnis, nicht geprüft | Inländische Wertschöpfung in den Exporten. |
| BIP-Verlust, bei dem die Politik die Bremse aufgibt | `egive` | 3 % | Setzung | Keine empirische Grundlage. |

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
