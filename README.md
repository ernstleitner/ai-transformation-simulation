# KI-Automatisierung Rechner

Ein interaktives Rechenmodell für die Frage: Wie schnell ersetzt KI die Denkarbeit, und was folgt daraus für Arbeitsmarkt, Staatshaushalt und Export? Die Ausgangswerte sind auf Österreich eingestellt.

**Das Modell ist keine Prognose.** Es ist ein Gedankenwerkzeug, das zeigt, wie die Mechanismen ineinandergreifen. Die meisten Ausgangswerte sind Setzungen ohne belastbare empirische Grundlage. Welche das sind, steht in der [Liste der Annahmen](docs/ANNAHMEN.md).

## Benutzen

Die Seite braucht keinen Server und keine Installation: `index.html` im Browser öffnen. Jeder Mechanismus hat einen Schalter und lässt sich zum Einstellen aufklappen; so sieht man, was er einzeln bewirkt. Jede Reglerbewegung rechnet das ganze Modell im Browser neu, es werden keine Daten gespeichert oder verschickt.

Über GitHub Pages lässt sich der Rechner öffentlich bereitstellen: in den Einstellungen des Repositorys unter „Pages“ den Hauptzweig als Quelle wählen.

## Was das Modell abbildet

Das Modell rechnet in Schritten von einem Zehnteljahr von Anfang 2027 bis 2050.

| Baustein | Inhalt |
|---|---|
| Fähigkeit der KI | Anteil der Denkarbeit, den KI technisch leisten kann. Eingabe, nicht Ergebnis. |
| Umsetzung | Folgt der Fähigkeit mit Verzögerung in drei Sektoren: wenig regulierte Privatwirtschaft, regulierte Branchen, öffentlicher Sektor. |
| Rechenleistung | Begrenzt die gesamte Umsetzung und wächst mit festem Satz. |
| Roboter | Eigene Fähigkeit, die an die KI gekoppelt ist, eigene Produktionskapazität, drei Bereiche körperlicher Arbeit. |
| Arbeitsmarkt | Freigesetzte aus Denkarbeit, körperlicher Arbeit und Export. Mehrnachfrage und Wechsel in andere Arbeit dämpfen. |
| Demografie | Offene Stellen und Pensionierungen nehmen Freigesetzte auf. |
| Löhne | Die Überzahlung über Kollektivvertrag sinkt mit der Arbeitslosigkeit, die Kollektivvertragslöhne bleiben real gleich. |
| Konsum | Folgt dem Einkommensverlust verzögert, weil Ersparnisse überbrücken. Die Konsumlücke senkt das BIP und bremst die Umstellung. |
| Staatshaushalt | Entgangene Abgaben, Lohnersatz, Zinsen, neue Einnahmen aus Automatisierungsgewinnen, Obergrenze für die Haushaltslücke. |
| Staatsfonds | Schuldenfinanzierte Einzahlungen, Rendite abhängig von der weltweiten Umsetzung, Ausschüttung an den Haushalt. |
| Exportwettbewerb | Rückstand gegenüber einem schneller umstellenden Ausland kostet Exporte, BIP und Stellen. |
| Politische Reaktion | Über einer Schwelle der Arbeitslosigkeit bremst die Politik, unter Exportdruck gibt sie nach. |

Die Formeln stehen auf der Seite unter „So rechnet das Modell“ und in `js/model.js`.

## Was das Modell nicht kann

- **Preise und Löhne entstehen nicht aus Angebot und Nachfrage.** Sie folgen festen Regeln mit einstellbaren Reglern.
- **Das Wachstum ist eine Setzung.** Der Regler „BIP-Zuwachs je Prozentpunkt Umsetzung“ entscheidet über die Finanzierbarkeit und ist deutlich vorsichtiger gesetzt als in Modellen wie [GATE](https://epoch.ai/gate) von Epoch AI.
- **Es gibt kein Risiko und keine Zufälle.** Rezessionen, Kurseinbrüche oder politische Brüche kommen nicht vor.
- **Nicht enthalten** sind die Kosten der Roboter im Vergleich zum Lohn, die Wirkung der Alterung auf Pensionen und Trendwachstum sowie Zuwanderung als eigene Größe.
- **Mehrere österreichische Ausgangswerte sind nicht gegen die Originalquellen geprüft.**

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Seite und Erklärung des Modells |
| `js/model.js` | Das Rechenmodell als reine Funktion `simulate(p)` |
| `js/config.js` | Alle Regler mit Bereich und Ausgangswert, die Szenarien und die Schalter der Mechanismen |
| `js/app.js` | Regler, Kennzahlen, Diagramme, Tabelle |
| `css/style.css` | Gestaltung für helles und dunkles Farbschema |
| `docs/ANNAHMEN.md` | Jeder Ausgangswert mit Status und Begründung, aus `js/config.js` erzeugt |
| `tools/annahmen.js` | Erzeugt die Liste der Annahmen |
| `test/model.test.js` | Tests für das Rechenmodell |

## Entwickeln

Es gibt keine Abhängigkeiten. Für die Tests genügt Node.js ab Version 20.

```sh
npm test            # Tests für das Rechenmodell
npm run annahmen    # Liste der Annahmen neu erzeugen, nach jeder Änderung an js/config.js
```

Das Modell lässt sich auch ohne Seite verwenden:

```js
const { simulate } = require('./js/model.js');
const { defaultParams } = require('./js/config.js');
const o = simulate({ ...defaultParams(), beta: 1 });
console.log(o.A.at(-1)); // zusätzliche Arbeitslosigkeit Anfang 2050
```

## Mitmachen

Am wertvollsten sind belegte Ausgangswerte: Wer für einen Regler eine Quelle hat, kann den Wert in `js/config.js` und die Begründung in `tools/annahmen.js` ändern und die Quelle dazuschreiben. Auch Einwände gegen einzelne Mechanismen sind willkommen.

## Entstehung

Das Modell ist im Gespräch mit einem KI-Assistenten (Claude von Anthropic) entstanden, der auch den Code geschrieben hat. Die Mechanismen wurden Schritt für Schritt ergänzt; die Annahmen stammen großteils vom Assistenten und sind entsprechend gekennzeichnet.

## Lizenz

Copyright © 2026 die Autorinnen und Autoren des KI-Automatisierung Rechners.

Freie Software unter der [GNU Affero General Public License](LICENSE), Version 3 oder (nach Ihrer Wahl) jede spätere Version. Wer eine veränderte Fassung öffentlich betreibt, muss deren Quellcode unter derselben Lizenz zugänglich machen.

Das Programm wird ohne jede Gewährleistung bereitgestellt.

## English summary

An interactive model, in German, of how fast AI replaces cognitive work and what follows for the labour market, public finances and exports, with starting values for Austria. It runs entirely in the browser: open `index.html`. It is a thinking tool, not a forecast: most starting values are judgement calls, each labelled as such in [docs/ANNAHMEN.md](docs/ANNAHMEN.md). Licensed under AGPL-3.0-or-later.
