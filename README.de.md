# AI Transformation Simulation

*English: [README.md](README.md)*

**Ausprobieren: https://ernstleitner.github.io/ai-transformation-simulation/#de**

Ein interaktives Rechenmodell für die Frage: Wie schnell ersetzt KI die Arbeit, und was folgt daraus für Arbeitsmarkt, Staatshaushalt und Export? Die Ausgangswerte sind auf Österreich eingestellt. Die Seite gibt es auf Deutsch und Englisch.

**Das Modell ist keine Prognose.** Es ist ein Gedankenwerkzeug, das zeigt, wie die Mechanismen ineinandergreifen. Die meisten Ausgangswerte sind Setzungen ohne belastbare empirische Grundlage. Welche das sind, steht in der [Liste der Annahmen](docs/ANNAHMEN.md).

## Benutzen

Die Seite braucht keinen Server und keine Installation: `index.html` im Browser öffnen. Jeder Mechanismus hat einen Schalter und lässt sich zum Einstellen aufklappen; so sieht man, was er einzeln bewirkt. Das ⓘ neben jedem Mechanismus erklärt, was er tut und warum er im Modell ist; das ⓘ in jeder Kennzahl und jedem Diagramm erklärt, was dort angezeigt wird und wie es zu lesen ist. Jede Reglerbewegung rechnet das ganze Modell im Browser neu, es werden keine Daten gespeichert oder verschickt. Die Sprache richtet sich nach dem Browser und lässt sich rechts oben umstellen (`index.html#de`, `index.html#en`).

Zwei Schaltflächen unter „Optimierte Politik“ stellen die Hebel, über die die Politik entscheidet (Regulierung, Arbeitszeit, Steuern, Abgabe, Lohnersatz, Rechenzentren, Staatsfonds), auf die Werte mit dem höchsten Nationaleinkommen 2050 oder mit dem niedrigsten Höchststand der zusätzlichen Arbeitslosigkeit. Alle Ausgangswerte bleiben, und der Lohnersatz wird nie unter dem heutigen Wert gesucht. `node tools/optimize.js` rechnet beide Sätze nach. Es sind Optima dieses Modells, keine Empfehlungen: Das Modell kennt weder Risiko noch die Grenzen dessen, was sich am Markt finanzieren lässt.

Über GitHub Pages lässt sich die Seite öffentlich bereitstellen: in den Einstellungen des Repositorys unter „Pages“ den Hauptzweig als Quelle wählen.

### Drei Rechenwege

Die Schaltflächen oben bei den Reglern wählen zwischen drei Varianten; beim Öffnen ist Variante C gewählt. A und B teilen den Verlauf der Umsetzung, den Staatshaushalt, die Nachfrage, den Export und den Gewinnabfluss.

- **A: Ersatz von Arbeit.** KI ersetzt Arbeit Schritt für Schritt. Arbeitslosigkeit, neue Arbeit, Arbeitszeit, Löhne und der Zuwachs der Wirtschaftsleistung folgen aus eigenen Annahmen je Baustein.
- **B: Angebot und Nachfrage.** KI und Roboter kommen zur menschlichen Arbeit dazu. Die Wirtschaftsleistung entsteht aus Aufgaben, die Menschen oder Maschinen erledigen (eine Produktionsfunktion mit konstanter Substitutionselastizität, wie in den meisten Modellen der Forschung). Maschinen können fast beliebig viel leisten, deshalb begrenzen die Aufgaben, die noch Menschen brauchen, die Wirtschaftsleistung. Löhne und Stellen ergeben sich aus der Knappheit, mit einer Lohnuntergrenze; die Nachfrage begrenzt den Absatz. Neue Arbeit, Arbeitszeit, Überzahlung und Innovation brauchen hier keine eigenen Annahmen.

- **C: Geschlossener Kreislauf.** Die Antwort auf eine [Prüfung des Modells](docs/PRUEFUNG.md), die 109 Schwächen in A und B gefunden hat. Das BIP ist, was gekauft wird: Konsum, Investitionen, Staatskäufe und Exporte minus Importe. Preise, Zins, Investitionen und Vermögen reagieren, sodass Angebot und Nachfrage zueinanderfinden. Die Haushalte sind vier Gruppen, Löhne sind vereinbart und träge, das Arbeitskräfteangebot reagiert, der Staat handelt, und die Rechnung mit dem Ausland wird geführt. Variante C hat 37 eigene Regler in sechs zusätzlichen Mechanismen.

Mit den Ausgangswerten liegt das Wachstum der Varianten B und C am oder über dem oberen Rand dessen, was die Forschung für möglich hält; vierzehn Werte der Variante C sind recherchiert oder kalibriert ([Kalibrierung](docs/KALIBRIERUNG.md)), der Rest sind Setzungen. Mit den Annahmen veröffentlichter Studien liefert Variante C deren Größenordnung. Die optimierte Politik gibt es nur in Variante A. Die Varianten A und B bleiben unverändert, damit frühere Ergebnisse nachvollziehbar sind; ihre bekannten Schwächen stehen in der Prüfung.

## Was das Modell abbildet

Das Modell rechnet in Schritten von einem Zehnteljahr von Anfang 2027 bis 2050.

| Baustein | Inhalt |
|---|---|
| Fähigkeit der KI | Anteil der Denkarbeit, den KI technisch leisten kann. Eingabe, nicht Ergebnis. |
| Umsetzung | Folgt der Fähigkeit mit Verzögerung in drei Sektoren: wenig regulierte Privatwirtschaft, regulierte Branchen, öffentlicher Sektor. |
| Rechenleistung | Begrenzt die gesamte Umsetzung und wächst mit festem Satz. |
| Kosten der Maschinen | Jährliche Kosten von KI und Robotern je ersetzter Stelle, jedes Jahr sinkend: Ersatz lohnt sich nur unter dem Lohn, die Ausgaben gehen von den Gewinnen ab, der importierte Teil senkt das Nationaleinkommen |
| Investitionen in Rechenzentren und Roboter | Kapazität folgt aus Investitionen und sinkenden Kosten statt aus festen Wachstumsraten; Österreichs eigene Investitionen in Rechenzentren bestimmen den Inlandsanteil der KI-Leistung |
| Sättigung | Der Güterkonsum ist auf ein Vielfaches von heute begrenzt; Einkommen darüber kauft Arbeit von Menschen, wird zu Freizeit oder gespart |
| Nachfrage im Ausland | Das Ausland kauft zusätzliche Exporte nur, soweit seine eigene Wirtschaft wächst; der Rest braucht Käufer im Inland |
| Arbeit mit Menschen | Eine dritte Art der Arbeit (Beratung, Führung, Verkauf, Unterricht, Pflege): Kunden überlassen nur einen Teil davon Maschinen, egal was die KI könnte |
| Roboter | Eigene Fähigkeit, die an die KI gekoppelt ist, eigene Produktionskapazität, drei Bereiche körperlicher Arbeit. |
| Arbeitsmarkt | Freigesetzte aus Denkarbeit, körperlicher Arbeit und Export. Mehrnachfrage und Wechsel in andere Arbeit dämpfen. |
| Neue Arbeit aus Wachstum | Wachstum über dem Trend schafft Stellen, soweit Menschen die Arbeit noch leisten. |
| Arbeitszeitverkürzung | Über einer Schwelle der Arbeitslosigkeit wird die verbleibende Arbeit verteilt, mit oder ohne Lohnausgleich. |
| Demografie | Offene Stellen und Pensionierungen nehmen Freigesetzte auf. |
| Löhne | Die Überzahlung über Kollektivvertrag sinkt mit der Arbeitslosigkeit, die Kollektivvertragslöhne bleiben real gleich. |
| Konsum und Nachfrage | Zusätzliche Produktion braucht Käufer: Haushalte (verzögert), niedrigere Preise und die im Inland ausgegebenen Gewinne. Was keinen Käufer findet, wird nicht produziert; die Nachfragelücke senkt BIP, Gewinne und Steuern und bremst die Umstellung. |
| Staatshaushalt | Die heutige Staatsschuld und die bestehende Haushaltslücke als Ausgangspunkt. Entgangene Abgaben, Lohnersatz, Zinsen, neue Einnahmen aus Automatisierungsgewinnen, Obergrenze für die Haushaltslücke. |
| Automatisierungsabgabe | Zusätzliche Abgabe auf Automatisierungsgewinne, gleich wo sie anfallen; sie bremst die Umstellung und kostet Exporte. |
| Denkleistung und Innovation | Rechenkapazität über der heutigen menschlichen Denkarbeit: Jede Verdopplung hebt die Wirtschaftsleistung durch neue Produkte und Märkte und beschleunigt die Umstellung; Engpässe der physischen Welt, Exporte und Stellen in jungen Märkten. |
| Gewinnabfluss und Nationaleinkommen | Der Anteil der Automatisierungsgewinne, der an KI-Anbieter im Ausland geht, sinkt mit billigerer KI und eigenen Rechenzentren; das Nationaleinkommen ist das BIP minus diesen Abfluss plus Fondserträge. |
| Überschüsse an die Haushalte | Nimmt der Staat durch die Umstellung mehr ein, als er braucht, deckt er seine bestehende Lücke und zahlt den Rest an die Haushalte aus. |
| Pensionen | Werden nach dem Lohnersatz und vor anderen Ausgaben gekürzt, höchstens bis zum Existenzminimum, wenn die Haushaltsgrenze greift. |
| Staatsfonds | Schuldenfinanzierte Einzahlungen, Rendite abhängig von der weltweiten Umsetzung, Ausschüttung an den Haushalt. |
| Exportwettbewerb | Rückstand gegenüber einem schneller umstellenden Ausland kostet Exporte, BIP und Stellen. |
| Politische Reaktion | Über einer Schwelle der Arbeitslosigkeit bremst die Politik, unter Exportdruck gibt sie nach. |

Die Formeln stehen auf der Seite unter „So rechnet das Modell“ und in `js/model.js` (A und B) und `js/modelc.js` (C).

## Was das Modell nicht kann

Die ersten beiden Punkte und der vierte gelten für die Varianten A und B. Für Variante C siehe „Grenzen der Variante C“ in der [Prüfung](docs/PRUEFUNG.md).

- **Preise und Löhne entstehen nicht aus Angebot und Nachfrage.** Sie folgen festen Regeln mit einstellbaren Reglern.
- **Das Wachstum ist eine Setzung.** Der Regler „BIP-Zuwachs je Prozentpunkt Umsetzung“ entscheidet über die Finanzierbarkeit und ist deutlich vorsichtiger gesetzt als in Modellen wie [GATE](https://epoch.ai/gate) von Epoch AI.
- **Es gibt kein Risiko und keine Zufälle.** Rezessionen, Kurseinbrüche oder politische Brüche kommen nicht vor.
- **Nicht enthalten** sind die Kosten der Roboter im Vergleich zum Lohn, die Kosten für den Aufbau der Rechenzentren, die Wirkung der Alterung auf Pensionen und Trendwachstum sowie Zuwanderung als eigene Größe.
- **Mehrere österreichische Ausgangswerte sind nicht gegen die Originalquellen geprüft.**

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Die Seite |
| `js/model.js` | Die Varianten A und B als reine Funktion `simulate(p)` |
| `js/modelc.js` | Variante C als reine Funktion `simulateC(p)` |
| `js/config.js` | Alle Regler mit Bereich und Ausgangswert, die Szenarien und die Schalter der Mechanismen |
| `js/i18n.js`, `js/i18nc.js` | Alle Texte auf Deutsch und Englisch, auch die Erklärung jedes Mechanismus; die zweite Datei enthält die Texte der Variante C |
| `js/app.js` | Sprache, Regler, Kennzahlen, Diagramme, Tabelle |
| `css/style.css` | Gestaltung für helles und dunkles Farbschema |
| `docs/ANNAHMEN.md`, `docs/ASSUMPTIONS.md` | Jeder Ausgangswert mit Status und Begründung, erzeugt |
| `docs/PRUEFUNG.md`, `docs/REVIEW.md` | Die Prüfung des Modells: alle Ergebnisse und wie Variante C auf jedes antwortet |
| `docs/KALIBRIERUNG.md`, `docs/CALIBRATION.md` | Welche Werte der Variante C recherchiert sind, was das Modell trifft, was offen bleibt |
| `tools/assumptions.js` | Erzeugt die Listen der Annahmen |
| `tools/optimize.js` | Findet die zwei Politik-Szenarien: höchstes Nationaleinkommen und geringste Arbeitslosigkeit |
| `test/` | Unit-Tests; `test/e2e/` Browser-Tests |

## Entwickeln

Die Seite selbst hat keine Abhängigkeiten. Die Tests brauchen Node.js ab Version 22, die Browser-Tests zusätzlich Playwright.

```sh
npm test                 # Unit-Tests: Modell, Konfiguration, Texte, Dokumentation
npm run test:coverage    # dasselbe mit Schwellen für die Testabdeckung
npm install && npx playwright install chromium
npm run test:e2e         # Browser-Tests der Seite in beiden Sprachen
npm run assumptions      # Listen der Annahmen neu erzeugen, nach Änderungen an js/config.js oder js/i18n.js
```

Was die Tests abdecken:

- **Modell** (`test/model.test.js`): Invarianten (die Umsetzung übersteigt nie Fähigkeit oder Kapazität, Anteile bleiben zwischen 0 und 100 %), Rechenidentitäten (Haushaltslücke, Schuld, Zinsen, Fondsvermögen), die Wirkungsrichtung jedes Mechanismus, jeder Schalter und ein Vergleich mit den festgehaltenen Ergebnissen des Standardszenarios. Die Abdeckung von `js/model.js`, `js/config.js` und `js/i18n.js` beträgt bei Zeilen, Verzweigungen und Funktionen 100 %.
- **Variante C** (`test/modelc.test.js`): Die Rechnung geht in jedem Schritt auf (BIP nach Verwendung, Salden der Sektoren, Bestände), der Lauf ohne KI folgt dem Trend, je ein Test pro Gruppe von Prüfergebnissen, Robustheit an den Enden aller Regler und ein Regressionstest.
- **Varianten** (`test/variants.test.js`): In jeder Variante ändert jeder gezeigte Regler und Schalter ein Ergebnis, und jeder verborgene nicht.
- **Konfiguration und Texte** (`test/config.test.js`, `test/i18n.test.js`): gültige Bereiche, erreichbare Ausgangswerte und gleiche Schlüssel in beiden Sprachen, damit kein Text in einer Sprache fehlen kann.
- **Dokumentation** (`test/docs.test.js`): Die erzeugten Listen sind aktuell, und die Seite verweist nur auf Texte und Elemente, die es gibt.
- **Seite** (`test/e2e/ui.test.js`): Darstellung in beiden Sprachen, Sprachwechsel, Regler, Szenarien, Schalter, Erklärungen, Tastaturbedienung der Diagramme, Handybreite und dunkles Farbschema.

`js/app.js` läuft nur im Browser und ist deshalb durch die Browser-Tests abgedeckt, nicht durch die Abdeckungszahlen.

Das Modell lässt sich auch ohne Seite verwenden:

```js
const { simulate } = require('./js/model.js');
const { defaultParams } = require('./js/config.js');
const o = simulate({ ...defaultParams(), beta: 1 });
console.log(o.A.at(-1)); // zusätzliche Arbeitslosigkeit Anfang 2050
```

## Mitmachen

Am wertvollsten sind belegte Ausgangswerte: Wer für einen Regler eine Quelle hat, kann den Wert in `js/config.js` und die Begründung in `tools/assumptions.js` ändern und die Quelle dazuschreiben. Auch Einwände gegen einzelne Mechanismen sind willkommen. Jede Textänderung braucht beide Sprachen; die Tests prüfen das.

## Entstehung

Das Modell ist im Gespräch mit einem KI-Assistenten (Claude von Anthropic) entstanden, der auch den Code geschrieben hat. Die Mechanismen wurden Schritt für Schritt ergänzt; die Annahmen stammen großteils vom Assistenten und sind entsprechend gekennzeichnet.

## Lizenz

Copyright © 2026 [Ernst Leitner](https://www.ernstleitner.com) und die Mitwirkenden von AI Transformation Simulation.

Freie Software unter der [GNU Affero General Public License](LICENSE), Version 3 oder (nach Ihrer Wahl) jede spätere Version. Wer eine veränderte Fassung öffentlich betreibt, muss deren Quellcode unter derselben Lizenz zugänglich machen.

Das Programm wird ohne jede Gewährleistung bereitgestellt.
