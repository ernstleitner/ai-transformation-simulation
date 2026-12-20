# Prüfung des Modells und die Antwort der Variante C

*English: [REVIEW.md](REVIEW.md)*

Dieses Dokument hält die Prüfung vom Dezember 2026 fest und was daraus geworden ist. Die Frage der Prüfung war: Bilden die Varianten A und B die Mechanismen der wirklichen Wirtschaft gut ab? Parameter und Startwerte waren nicht Gegenstand; sie können später angepasst werden.

## Wie geprüft wurde

Zehn Prüfer haben das Modell je aus einem Blickwinkel untersucht: Dynamik, Buchhaltung, Staat, Nachfrage, Gesellschaft, Arbeit, Literatur, offene Wirtschaft, Produktion und Technik. Jeder hat den Code gelesen, das Modell mit geänderten Eingaben gerechnet und es mit dem verglichen, was über wirkliche Volkswirtschaften bekannt ist. Zusammen haben sie 109 Ergebnisse gemeldet. Die wichtigsten Zahlen wurden danach unabhängig nachgerechnet, bevor sie hier verwendet wurden. Die Literatur wurde anhand von Zusammenfassungen geprüft, nicht anhand der vollständigen Arbeiten; die Vergleiche mit veröffentlichten Modellen sind daher Anhaltspunkte.

Die Varianten A und B sind unverändert, damit frühere Ergebnisse nachvollziehbar bleiben. Ihre Schwächen sind hier dokumentiert. Variante C (`js/modelc.js`) ist eine neue Rechnung, die auf die Ergebnisse antwortet: 92 sind beantwortet, 15 teilweise, 2 bleiben offen. Die Liste am Ende sagt, welche.

## Was an A und B trägt

- Die Numerik: Ein halber Zeitschritt ändert das BIP 2050 um weniger als 0,1 %, nichts schwingt, ein vorübergehender Schock klingt ab.
- Die Kette von der Fähigkeit über die Verzögerungen der Sektoren zur Umstellung, und Roboter als zweite, langsamere Welle.
- Staatsschuld und Fonds summieren ihre Ströme fehlerfrei; entgangene Abgaben und Lohnersatz hängen an derselben verlorenen Lohnsumme.
- Die Produktion aus Aufgaben in Variante B, bei der die Aufgaben, die noch Menschen brauchen, die Produktion begrenzen, ist die Form der meisten Forschungsmodelle.
- BIP und Nationaleinkommen zu trennen und den importierten Anteil der KI-Leistungen auszuweisen ist für ein Land ohne eigene KI-Anbieter richtig.

## Die wichtigsten Ergebnisse

### 1. Der Kreislauf ist nicht geschlossen

Einkommen, das nicht ausgegeben wird, geht nirgends hin, und nichts reagiert, wenn Produktion keinen Käufer findet: nicht die Preise, nicht der Zins, nicht die Investitionen, nicht das Vermögen. Eine geschlossene Wirtschaft kann einen Produktivitätsgewinn daher gar nicht verkaufen. Ohne Export liegt das BIP 2050 beim 0,98-Fachen (A) und 0,96-Fachen (B) des Trends ohne KI, obwohl die mögliche Produktion fast das Doppelte beträgt. Die Nachfragelücke stabilisiert sich nie: 23 % des BIP 2050 und 92 % 2090 in A, 35 % und 146 % in B. Der Regler `mult` verstärkt eine Lücke, die den Multiplikator schon enthält; von 0 auf 2 gestellt ändert er das BIP in A von 2,52 auf 0,85.

**Variante C:** Das BIP ist die Summe aus Konsum, Investitionen, Staatskäufen und Exporten minus Importe. Die Nachfrage entsteht aus den Einkommen des Schritts davor, der Multiplikator ergibt sich also von selbst, `mult` entfällt. Nicht ausgegebenes Einkommen wird Vermögen der Haushalte, und aus Vermögen wird ein Teil ausgegeben. Die Preise geben nach, solange Kapazität frei ist, der Zins sinkt in der Flaute, die Investitionen folgen dem erwarteten Absatz. Nachfrage über der Kapazität wird importiert. Die Salden der Sektoren gehen in jedem Schritt bis auf Rundungsfehler auf. Eine geschlossene Wirtschaft erreicht jetzt etwa das Doppelte des Trends.

### 2. Das Ausland schließt das Modell stillschweigend

In A und B werden 38 % der Mehrproduktion exportiert, ohne dass Importe dagegenstehen. Das bedeutet einen zusätzlichen Überschuss gegenüber dem Ausland von 13 bis 15 % des BIP, der nirgends gebucht ist. Das Ergebnis hängt daran: Mit einem Exportanteil zwischen 0 und 0,7 liegt das BIP 2050 zwischen 1,20 und 2,55 in A und zwischen 1,21 und 3,86 in B. Es gibt keinen Preis gegenüber der Welt; Löhne und freie Kapazität erreichen den Export nie, und verlorene Exporte senken das BIP, aber niemandes Einkommen.

**Variante C:** Exporte und Importe reagieren auf den Preis österreichischer Güter gegenüber der Welt. Dieser Preis folgt dem Kostenvorteil im In- und Ausland, den Löhnen im Verhältnis zum markträumenden Lohn und der freien Kapazität. Die Weltnachfrage wächst mit der Umstellung im Ausland und sättigt sich ebenfalls. Leistungsbilanz und Nettoforderungen gegenüber dem Ausland werden geführt; ausländische Eigentümer erhalten ihren Anteil am Gewinn; KI-Leistungen werden zu einem Preis je Nutzung importiert.

### 3. Arbeit

Variante A hat keine Gleichung für die Nachfrage nach Arbeit: die Produktion hängt nicht davon ab, wie viele Menschen arbeiten. In Variante B macht fehlende Nachfrage nie jemanden überflüssig; eine Lücke von 26 bis 35 % besteht neben Vollbeschäftigung, und die Löhne sind markträumende Preise ohne jede Trägheit. Der Wechsel zwischen Arbeitsarten geschieht sofort und gratis. Das Arbeitskräfteangebot reagiert auf nichts.

**Variante C:** Eine Gleichung für alle Arbeitsarten: Firmen beschäftigen so viele Menschen, wie sich zum vereinbarten Lohn rechnen und wie sich verkaufen lässt. Vereinbarte Löhne folgen dem markträumenden Lohn langsam nach oben; nach unten schmelzen nur Überzahlungen, nie unter den Kollektivvertrag. Ein Wechsel der Arbeitsart braucht Umschulungszeit, steht nur dem beweglichen Teil offen und kostet anfangs Produktivität. Jedes Jahr tritt ein Jahrgang ein und wählt Arbeit mit Aussicht. Frühpension, Zuwanderung, Kurzarbeit, öffentliche Stellen und die Regel, dass der öffentliche Sektor Stellen nur über Abgänge abbaut, stehen als Mechanismen zur Verfügung.

### 4. Sättigung und Freizeit

Die Sättigung machte aus nicht ausgegebener Kaufkraft verlorene Produktion, mit dem Multiplikator obendrauf. Freiwillige Freizeit war die Summe eines jährlichen Stroms: die Arbeitszeit sank jedes Jahr bis zur Grenze von 50 %, und dieselbe Freizeit zählte als unverkaufte Produktion. Daraus stammten der größte Teil der Lohngewinne in B und das Ergebnis zur Arbeitszeit. Die beiden Politik-Sets verdecken einen Mangel an Vollzeitstellen von 30 % und 25 % hinter kürzerer Arbeitszeit.

**Variante C:** Was nicht für Güter ausgegeben wird, kauft Dienstleistungen von Menschen (Anteil `sppl`) oder wird gespart und bleibt im Vermögen; die Obergrenze für Güter steigt mit neuen Produkten. Die freiwillige Arbeitszeit nähert sich einem Niveau, das vom Einkommen abhängt (`hinc`). Gesetzliche Verkürzung kostet Produktion (`heff`) und wird zurückgenommen, wenn die Arbeitslosigkeit sinkt. Die Kachel „Fehlende Vollzeitstellen“ zeigt, was kürzere Arbeitszeit verdeckt.

### 5. Der Staat

Die Staatsausgaben waren am Trend-BIP eingefroren, während die Einnahmen dem Boom folgten; der automatische Überschuss ging an die Haushalte. Das allein ergab die Ausschüttung von 15 % des BIP in B. Die Pensionen fielen ohne jede Entscheidung von 15 % des BIP auf 9,7 % (A) und 7,3 % (B). Der Realzins war fest, Schulden kosteten nichts. Gewinnsteuer und Automatisierungsabgabe lagen auf derselben Basis: die Politik-Sets nehmen das 1,24- und 1,48-Fache des Gewinns, verdeckt durch eine Begrenzung. Keine Steuerbasis reagierte auf ihren Satz, und Verbrauchssteuern fehlten.

**Variante C:** Die Staatskäufe folgen zum Teil dem BIP (`gy`), die Alterung kommt dazu (`age`), die Pensionen folgen den Löhnen. Der Zins folgt dem Wachstum und steigt mit der Schuldenquote (`rprem`). Die Abgabe wird vor der Gewinnsteuer abgezogen, und Gewinne wandern ins Ausland, soweit die Steuer über dem dort üblichen Satz liegt (`pshift`). Es gibt eine Verbrauchssteuer (`tc`). Die Defizitgrenze wirkt über ein Paket, das schrittweise wächst, zum Teil über Steuern (`ctax`), und die Staatskäufe um höchstens 10 % kürzt. Einzahlungen in den Fonds zählen unter die Grenze. Ein Überschuss kann ausgeschüttet oder für öffentliche Leistungen ausgegeben werden (`gpub`).

### 6. Technik und Produktion

Mehrproduktion brauchte kein Kapital. Rechenkapazität wurde mit einem festen Anteil des BIP gekauft, gleich was genutzt wurde: 99,9 % standen still, und eine höhere Obergrenze senkte das Einkommen. Jede Bremse änderte nur das Tempo der Umstellung; die Maschinenkosten fielen auf null. Die Wirkung schwacher Nachfrage auf die Umstellung hatte ein festes Vorzeichen, obwohl die Evidenz gemischt ist. Ungenutzte Kapazität zählte als Denkleistung: der Innovationsblock ergab 24 %, wo die Dokumentation 14 % nannte. Es gab keine neuen Aufgaben für Menschen, keinen Werkzeugeffekt und keine Kosten der Umstellung.

**Variante C:** Die Produktion braucht Kapital, das aus Investitionen folgt. In jeder Arbeitsart teilen sich Maschinen und Menschen die Aufgaben nach dem Preis (`sigi`); zwischen den Arbeitsarten begrenzt die knappe die Produktion (`sig`). Menschen behalten einen Teil der Aufgaben zur Aufsicht (`over`). Die Kosten haben eine Untergrenze (`cfl`, `rfl`). KI wird nach Nutzung bezahlt; Roboter und Rechenzentren werden nach Bedarf gebaut. Nur bezahlte Denkleistung zählt als Forschung. Nachahmung (`imi`), Umstellungskosten vor dem Gewinn (`conv`), Werkzeugeffekt (`aug`), neue Aufgaben (`newt`) und eine Nachfragewirkung mit beiden Vorzeichen (`phic`) sind Mechanismen mit eigenen Reglern.

### 7. Verteilung, Schalter und Artefakte

Alle Gewinne und Verluste landeten in einem Haushalt; den Lohnersatz abzuschaffen ließ daher jede Hauptzahl von A unverändert. Manche Schalter taten nichts (Roboter blieben an), manche Regler wirkten nicht. Fest eingebaute Grenzen bestimmten Ergebnisse außerhalb der Startwerte (Produktion mindestens 30 % der möglichen in B).

**Variante C:** Vier Gruppen von Haushalten (Beschäftigte, Menschen ohne Arbeit, Pensionisten und Leistungsbezieher, Eigentümer) mit unterschiedlichem Ausgabeverhalten, ihre Einkommen in einem Diagramm, dazu ein grober Armutsindikator. Ein Test (`test/variants.test.js`) prüft für jede Variante, dass jeder gezeigte Regler und Schalter ein Ergebnis ändert und jeder verborgene nicht.

## Rechenfehler in A und B

Das sind Fehler, keine Modellentscheidungen. Sie bleiben in A und B, damit frühere Ergebnisse nachvollziehbar sind; in C gibt es sie nicht.

- Gewinnsteuer und Abgabe auf derselben Basis können mehr als 100 % des Gewinns nehmen.
- Freizeit wird ohne Ziel aufsummiert und doppelt gezählt.
- Der Roboter-Schalter schaltet Roboter nicht vollständig aus.
- Mehrere Regler wirken in einer der Varianten nicht.
- Der Innovationseffekt beträgt 24 %, wo die Dokumentation 14 % nennt.
- Nationaleinkommen und Gewinnbasis bewegen sich bei Exportänderungen in die falsche Richtung.

## Zweite Prüfung der Mechanismen von C

Nach der Kalibrierung prüfte ein unabhängiger Durchgang, ob die Mechanismen der Variante C realistisch sind. Er fand zwölf Punkte. Sieben sind korrigiert, zuletzt zusammen mit der Einordnung gegenüber dem Rest der Welt ([KALIBRIERUNG.md](KALIBRIERUNG.md)); die übrigen sind offen.

| Punkt | Befund | Stand |
|---|---|---|
| E1 | Das Inland wertete gegen eine Welt ab, in der selbst mehr unverkauft blieb | korrigiert: die Preise reagieren auf die Lücke im Inland gegenüber der Lücke im Ausland; die Welt wird mit demselben Modell gerechnet |
| E2 | Die Lücke ist der Rückstand einer Preisregel; Nachfragepolitik kann sie nicht schließen | korrigiert: eine gemeinsame Geld- und Konjunkturpolitik schließt fehlende Nachfrage über die Zeit (`kpol`) |
| E3 | Sättigung ist die einzige Quelle der Lücke | korrigiert: Sättigung wird Freizeit (`hsat`) |
| E4 | Keine Arbeitslosigkeit aus der Technik selbst: die Lohngleichung bindet kaum, und bei hoher Ersetzbarkeit (`sigi` 2) kippt das Ergebnis | offen |
| E5 | Der Pfad der Roboter war die feste Obergrenze der Investitionen | korrigiert: gekauft wird, was sich lohnt und was die Welt liefern kann |
| E6 | Die Zinsregel löste zu Beginn eine Rezession aus (BIP 2029 um 4,1 % unter dem Trend) | korrigiert: der Zins folgt dem Ertrag des Kapitals; der Schuldenaufschlag trifft nur den Staat |
| E7 | Neue Aufgaben senkten Löhne und BIP | korrigiert: sie kommen zur Arbeit der Menschen dazu |
| E8 | Der Höchststand der Arbeitslosigkeit um 2050 ist Reibung und Konjunktur, nicht Struktur | offen |
| E9 | Arbeit mit Menschen hat keine Obergrenze der Akzeptanz (Gewöhnung wächst unbegrenzt) | offen |
| E10 | Niedrigere Preise erhöhen das Vermögen der Haushalte | offen |
| E11 | Welt und Inland erzeugten mit verschiedener Technik | korrigiert: dieselbe Produktionsfunktion |
| E12 | Die Forschung ist durch den Kostensockel der KI gedeckelt | offen |

## Grenzen der Variante C

- **Nur ein Teil der Werte ist recherchiert.** Vierzehn Werte der Variante C wurden nach der Prüfung recherchiert oder kalibriert ([KALIBRIERUNG.md](KALIBRIERUNG.md)). Die Startwerte ergeben ein BIP 2050 vom 3,5-Fachen des heutigen. Mit den Annahmen veröffentlichter Studien liefert das Modell deren Größenordnung, das Niveau folgt also aus dem Szenario; es hängt aber weiter stark an Werten ohne Grundlage (Preiselastizität des Handels, `over`, die Kostenuntergrenzen).
- **Ein relativer Preis, kein Preisniveau.** Es gibt einen Preis österreichischer Güter gegenüber der Welt, aber keine Inflation. Staatsrechnung und Löhne sind in Einheiten inländischer Produktion gerechnet (Ergebnisse zu Preisen im Budget und zu preisbereinigten Löhnen: offen oder teilweise).
- **Die Welt ist dasselbe Modell mit denselben Werten.** Sie wird als geschlossene Wirtschaft mit eigenem Tempo gerechnet. Sie übernimmt alle Werte des Inlands, auch die der Politik: Wer im Inland eine Abgabe einführt, führt sie im Modell auch im Ausland ein. Nur ihre Erwerbsbevölkerung schrumpft nicht. Regionen der Welt mit verschiedenem Tempo gibt es nicht.
- **Die Geld- und Konjunkturpolitik ist eine Annahme, die das Ergebnis entscheidet.** Ohne sie (`kpol` 0) bleibt in der geschlossenen Weltwirtschaft dauerhaft Nachfrage aus, und die Arbeitslosigkeit erreicht 2050 rund 39 %. Mit ihr bleibt die Lücke bis 2090 unter 16 %. Sie ist eine verkürzte Form: Haushalte geben mehr von ihrem Einkommen aus; Zins, Geldmenge und Staatshaushalt der Welt sind nicht einzeln abgebildet. Für ihr Tempo gibt es keine Grundlage.
- **Die Arbeitszeit sinkt stark.** Mit den Startwerten arbeiten Beschäftigte 2050 um 43 % kürzer (20 Punkte gesetzlich, der Rest freiwillig), 2060 um rund 70 %. Das folgt aus der Sättigungsgrenze (`cmax`) und dem Tempo `hsat`, für das es keine Grundlage gibt. Die Regel sieht alle Haushalte zusammen, nicht, wer gesättigt ist. Nach 2050 steigen die Löhne im Modell auf ein Vielfaches, weil die wenigen Stunden der Menschen der Engpass bleiben; diese Zahlen sind nicht belastbar.
- **Der Endzustand ist eine Annahme.** Nach der Umstellung pendelt sich das Wachstum beim Trend plus dauerhaft schnellerem Fortschritt durch KI ein (`gai`, 1 % pro Jahr, ohne Grundlage); mit den Startwerten läuft die Rechnung bis 2120 stabil (Test). Beschäftigte arbeiten darin rund 80 % kürzer. Ohne Obergrenze (`over` 0), ohne Arbeit mit Menschen oder ohne Konjunkturpolitik gibt es keinen stabilen Endzustand. Der Preis gegenüber der Welt steigt nach 2060 langsam (1,19 im Jahr 2120).
- **Begrenzungen bleiben.** Der relative Preis wird zwischen 0,3 und 3 gehalten; mit den Startwerten wird die Grenze bis 2120 nicht erreicht. Die Reihe `lim` zählt die Schritte, in denen das geschieht.
- **Ohne Fiskalpolitik behält eine geschlossene Wirtschaft eine Lücke** von etwa 10 % im Jahr 2050.
- **Das Armutsrisiko ist ein grober Indikator**, abgeleitet aus den Einkommen der Gruppen, nicht aus einer Verteilung.
- **Die politische Bremse** sieht jede Arbeitsart, nicht exponierte und geschützte Branchen; eine Reaktion über Umverteilung gibt es nur als Steueranteil des Pakets.
- **Energie und Boden** sind kein Einsatz in der Produktion; der Ertrag des Fonds trägt kein Risiko; die Marge der Anbieter fällt weiter mit dem Kalender.
- Die optimierten Politik-Sets gibt es nur in Variante A.

## Alle Ergebnisse

Gewicht nach Einschätzung der Prüfer. „Beantwortet“ heißt, dass Variante C dafür einen Mechanismus enthält und ein Test in `test/modelc.test.js` oder `test/variants.test.js` ihn abdeckt; es heißt nicht, dass der Mechanismus kalibriert ist.

### Dynamik

| Nr. | Gewicht | Varianten | Ergebnis | In Variante C |
|---|---|---|---|---|
| 1 | kritisch | A+B | Die mögliche Produktion zieht keine Ausgaben nach sich: ohne Export bringt KI dem BIP nichts, und nichts schließt die Lücke | beantwortet |
| 2 | kritisch | A+B | Der BIP-Gewinn ist eine Exportspritze aus einem Ausland ohne Nachfrageproblem; eine Welt gleicher Länder fällt auf das Ergebnis der geschlossenen Wirtschaft zurück | beantwortet |
| 3 | hoch | A+B | Zwei Multiplikatoren liegen übereinander: die Reaktion auf fehlende Nachfrage ist 2 bis 2,7 bei mult = 1, mit einer Klippe im Reglerbereich | beantwortet |
| 4 | hoch | A+B | Freizeit wird aufsummiert: die Arbeitszeit sinkt Jahr für Jahr ohne Ziel, zählt zugleich als unverkaufte Produktion und kostet die Haushalte nichts | beantwortet |
| 5 | hoch | A+B | Feste Sättigungsgrenze gegen unbegrenzte mögliche Produktion: die Lücke stabilisiert sich nie, 2050 ist ein Punkt auf einem steilen Pfad | beantwortet |
| 6 | mittel | A | Variante A: Arbeit geht nicht in die Produktion ein, und Arbeitslosigkeit ist ein Bestand, den nichts räumt | beantwortet |
| 7 | mittel | A+B | Steuerhebel haben keine Ausweichreaktion, Übernachfrage wird abgeschnitten; die Politik-Sets liegen deshalb an den Reglergrenzen | beantwortet |
| 8 | mittel | A+B | Investitionen in Rechenleistung laufen unabhängig von der Nutzung an der Obergrenze: tausendfache Kapazität, und eine höhere Grenze senkt das Einkommen | beantwortet |
| 9 | mittel | B | Variante B außerhalb von sig 0,3 bis 0,8: ab 0,9 ist das BIP genau die fest eingebaute 30-%-Untergrenze mal einer explodierenden möglichen Produktion | teilweise |
| 10 | mittel | A+B | Prüfung der Begrenzungen: welche Grenzen wann greifen und welche festen Zahlen versteckte Verhaltensannahmen sind | teilweise |
| 11 | mittel | A+B | Schalter, die nicht tun, was sie sagen: Roboter bleiben an, Rechenknappheit und politische Bremse wirken nicht | beantwortet |
| 12 | mittel | B | In B können die Beschäftigten 40 % mehr herstellen, als verkauft wird: 35 % Lücke bei Vollbeschäftigung und steigenden Löhnen | beantwortet |
| 13 | gering | B | Variante B ohne KI ergibt nicht den Trend: die Produktion hat den Trend als Untergrenze, während die Demografie Löhne und Budget verbessert | beantwortet |

### Buchhaltung

| Nr. | Gewicht | Varianten | Ergebnis | In Variante C |
|---|---|---|---|---|
| 1 | kritisch | A+B | Nicht ausgegebenes Einkommen hat kein Ziel: eine geschlossene Wirtschaft kann einen Produktivitätsgewinn nicht verkaufen | beantwortet |
| 2 | kritisch | A+B | Inländische Ausgaben enthalten keine Importe, die Außenbilanz wird nicht geführt: stillschweigender Überschuss von 14 bis 16 % des BIP | beantwortet |
| 3 | kritisch | A+B | Freiwillige Arbeitszeitverkürzung summiert einen Strom auf: sfree ist eine Geschwindigkeit, die Grenze von 50 % der Endpunkt, der Freizeitanteil ist doppelt gebucht | beantwortet |
| 4 | hoch | A | Variante A: die Produktion hängt nicht davon ab, wie viele Menschen wie lange arbeiten | beantwortet |
| 5 | hoch | A+B | Exportänderungen bewegen Produktion und Arbeitsplätze, aber nicht die Einkommen; die Gewinnbasis bewegt sich in die falsche Richtung | beantwortet |
| 6 | mittel | A+B | Die Nachfragelücke ist rechnerisch exakt, mischt aber drei Ursachen, behandelt alle als Flaute, und nichts schließt sie | beantwortet |
| 7 | mittel | A+B | Öffentlicher Sektor: Lohnersparnis und Produktionsgewinn sind je doppelt gezählt | beantwortet |
| 8 | mittel | A+B | Das Budget steht auf zwei Grundlagen: Ausgaben und die meisten Steuern bleiben am Trend; in B besteuert der Staat Lohngewinne, die er selbst nicht zahlt | beantwortet |
| 9 | gering | A+B | Der Regler mult skaliert eine Lücke, die den Multiplikator schon enthält; Untergrenzen brechen Produktion = Nachfrage | beantwortet |
| 10 | gering | A+B | Nationaleinkommen und einige kleine Ströme haben keine Gegenbuchung | beantwortet |
| 11 | gering | A | Der Arbeitslosenbestand in A mischt Bestands- und Niveaugrößen: eine vorübergehende Flaute hinterlässt weniger Arbeitslosigkeit | beantwortet |
| 12 | gering | A+B | Investitionen in Rechenleistung und Roboter beachten Auslastung und Absatz nicht | beantwortet |

### Staat

| Nr. | Gewicht | Varianten | Ergebnis | In Variante C |
|---|---|---|---|---|
| 1 | kritisch | A+B | Der Staat ist am Trend-BIP eingefroren, seine Einnahmen folgen dem Boom; der automatische Überschuss geht an die Haushalte | beantwortet |
| 2 | hoch | A+B | Fester Realzins, unabhängig von Wachstum und Schulden: Schulden kosten nichts, schuldenfinanzierte Ausgaben sind gratis | beantwortet |
| 3 | hoch | A+B | Gewinnsteuer und Abgabe liegen auf derselben Basis und übersteigen zusammen 100 % des Gewinns; beide Politik-Sets beruhen darauf | beantwortet |
| 4 | hoch | A+B | Gewinnbesteuerung ohne Ausweichreaktion: BIP und Nationaleinkommen steigen mit dem Steuersatz bis 90 %; Rechenzentren im Inland kosten nichts | beantwortet |
| 5 | hoch | A | Der Staat zahlt, kürzt oder bremst nur: öffentliche Beschäftigung, Kurzarbeit, Frühpension und Umschulung fehlen | beantwortet |
| 6 | mittel | A+B | Verbrauchssteuern fehlen | beantwortet |
| 7 | mittel | A+B | Die politische Reaktion ist eine einheitliche Bremse, die wegen Exportverlusten zurückgenommen wird; eine gezielte Bremse und die Umverteilung als Reaktion fehlen | teilweise |
| 8 | mittel | A+B | Die Automatisierungsabgabe tragen angeblich ausländische KI-Anbieter, auf einer Basis, die kein Finanzamt beobachten kann | beantwortet |
| 9 | mittel | A+B | Die Abgaben auf Arbeit beeinflussen die Wahl zwischen Mensch und Maschine nicht; eine Verlagerung auf die Wertschöpfung ist kein Hebel | teilweise |
| 10 | mittel | A+B | Der Staatsfonds ist ein risikoloses Geschäft auf Kredit außerhalb der Defizitgrenze; Einzahlungen laufen weiter, während Leistungen gekürzt werden | teilweise |
| 11 | mittel | A+B | Die Defizitgrenze wirkt sofort und nur über Ausgaben, zuerst beim Lohnersatz; Einnahmen, Verzögerung und Schuldenanker fehlen | beantwortet |
| 12 | mittel | A+B | Budgetströme in Preisen ohne KI werden durch das Mengen-BIP geteilt; der Preisrückgang erreicht die Staatsrechnung nicht | offen |
| 13 | mittel | A+B | Gewinnsteuerbasis: Exportverluste erhöhen sie, Exportgewinne senken sie; die Lohnersparnis des Staates zählt ein zweites Mal als Unternehmensgewinn | beantwortet |
| 14 | hoch | A+B | Ein einziger gesättigter Durchschnittshaushalt entscheidet, ob Transfers überhaupt wirken | beantwortet |

### Nachfrage

| Nr. | Gewicht | Varianten | Ergebnis | In Variante C |
|---|---|---|---|---|
| 1 | kritisch | A+B | Das Ausland schließt das Modell stillschweigend: Mehrproduktion wird exportiert, nichts importiert, der Überschuss nirgends gebucht | beantwortet |
| 2 | kritisch | A+B | Freiwillig kürzere Arbeitszeit wird unbegrenzt aufsummiert und doppelt gezählt; das treibt Löhne und Arbeitszeit in B | beantwortet |
| 3 | hoch | A+B | Sättigung macht aus nicht ausgegebener Kaufkraft verlorene Produktion mit Multiplikator; dann bestimmt die Sättigungsregel das BIP, nicht die Technik | beantwortet |
| 4 | hoch | A+B | `mult` ist eine Kreisverstärkung, kein Multiplikator: wirksam sind 2 bis 5 | beantwortet |
| 5 | hoch | A+B | Investitionen haben kein eigenes Verhalten: fester Anteil der Gewinne; Maschinenkapazität wird unabhängig vom Absatz gebaut | beantwortet |
| 6 | hoch | A+B | Keine Größe führt Angebot und Nachfrage zusammen: die Preisweitergabe reagiert nie auf freie Kapazität | beantwortet |
| 7 | mittel | A+B | An Konkurrenten verlorene Produktion senkt das BIP, aber niemandes Einkommen | beantwortet |
| 8 | mittel | A+B | Nicht ausgegebenes Einkommen verschwindet: kein Vermögen, kein Ertrag, keine Forderung | beantwortet |
| 9 | mittel | A+B | Ein Durchschnittshaushalt: kein Vorsichtssparen, Verluste mit Gewinnen verrechnet, Ausschüttungen wie jedes andere Einkommen | beantwortet |
| 10 | mittel | A+B | Die Nachfragebremse verlangsamt die Umstellung in der Flaute; für kostensenkende Automatisierung spricht die Evidenz für das Gegenteil | beantwortet |
| 11 | mittel | A+B | Der Realzins ist eine Konstante ohne Bezug zu Wachstum, Sparen oder Lücke | beantwortet |
| 12 | mittel | A+B | Der Abschluss ist einseitig: Nachfrage über der möglichen Produktion verschwindet spurlos | beantwortet |
| 13 | mittel | B | Außerhalb der Startwerte bestimmt die feste Untergrenze von 30 % der möglichen Produktion das BIP | beantwortet |
| 14 | gering | A+B | Lohnersparnis des Staates auf alle ersetzten Stellen gebucht, entgangene Löhne nur auf die Netto-Arbeitslosen | beantwortet |

### Gesellschaft

| Nr. | Gewicht | Varianten | Ergebnis | In Variante C |
|---|---|---|---|---|
| 1 | kritisch | A+B | Freiwillige Freizeit summiert sich bis zur 50-%-Grenze: sie erzeugt den Lohnboom in B und löst nach 2050 die Arbeitslosigkeit in A auf | beantwortet |
| 2 | hoch | A+B | Ein Durchschnittshaushalt: Leistungen für Betroffene und Ausschüttungen an alle sind austauschbar; kein Ergebnis zeigt, wer verliert | teilweise |
| 3 | hoch | A | Variante A: der Lohn der Beschäftigten kann an der Produktivität nicht teilhaben; die Lohnquote ist ein Rest (22 %) mit umgekehrtem Vorzeichen zu B | beantwortet |
| 4 | hoch | A+B | Gewinnsteuern bewegen die Basis nicht; Abgabe plus Steuer können bis 148 % des Gewinns einheben | beantwortet |
| 5 | hoch | A | Variante A: gesetzliche Arbeitszeitverkürzung ist gratis: kein Produktionsverlust, keine Exportkosten, nie zurückgenommen | beantwortet |
| 6 | hoch | A+B | Die politische Bremse ändert kein Hauptergebnis: sie sieht nur die gesamte Arbeitslosigkeit und bremst geschützte wie exponierte Bereiche gleich | teilweise |
| 7 | hoch | A+B | Das Arbeitskräfteangebot reagiert auf nichts: keine Frühpension, Migration oder Generationenwechsel; Betroffene bleiben Jahrzehnte arbeitslos | beantwortet |
| 8 | mittel | A+B | Gespartes Einkommen verschwindet: kein privates Vermögen, kein Ertrag, keine Ausgaben daraus | beantwortet |
| 9 | mittel | A+B | Nationales Bremsen wirkt nur über den Export: der Heimmarkt ist vor schnelleren Konkurrenten geschützt | beantwortet |
| 10 | mittel | B | Variante B: die niedrige Arbeitslosigkeit nach 2040 beruht darauf, dass 22 % aller Beschäftigten ohne Kosten, Lernzeit und Altersgrenze wechseln | beantwortet |
| 11 | mittel | A+B | Die Akzeptanz der Kunden ist eine Konstante: sie wächst nicht mit Erfahrung und reagiert nicht auf den Preis menschlicher Arbeit | beantwortet |
| 12 | mittel | A+B | Verlorene Exporte erhöhen die Gewinnbasis; Ersetzbarkeit über 1 explodiert in B | beantwortet |

### Arbeit

| Nr. | Gewicht | Varianten | Ergebnis | In Variante C |
|---|---|---|---|---|
| 1 | kritisch | B | Variante B: fehlende Nachfrage macht nie Arbeit überflüssig; 26 % Lücke bei 0 % Arbeitslosigkeit | beantwortet |
| 2 | hoch | B | Variante B: Löhne sind sofort markträumende Preise; keine Trägheit, keine Verhandlung | beantwortet |
| 3 | hoch | A | Variante A hat keine Gleichung für die Arbeitsnachfrage: Menschen bleiben beschäftigt, auch wenn keine Aufgabe mehr da ist | beantwortet |
| 4 | hoch | A+B | Das Arbeitskräfteangebot ist vorgegeben: keine Reaktion bei Erwerbsbeteiligung, Pension oder Migration | beantwortet |
| 5 | hoch | A+B | Der Wechsel zwischen Arbeitsarten ist in B sofort, gratis und altersblind; A kennt keine Arten von Beschäftigten | beantwortet |
| 6 | hoch | A | Arbeitsteilung in A verteilt eine feste Arbeitsmenge und beseitigt bis zum ganzen Stellenmangel | beantwortet |
| 7 | mittel | A | Niveaugrößen und ein anteiliger Abfluss teilen einen Bestand: eine Rezession senkt die Arbeitslosigkeit dauerhaft; die Lücke kostet Stellen doppelt | beantwortet |
| 8 | mittel | A+B | Der Staat als Arbeitgeber fehlt: geschütztes Personal wird wie alle anderen abgebaut, öffentliche Stellen sind kein Instrument | beantwortet |
| 9 | gering | B | Variante B kann nicht unter dem Trend produzieren: weniger Arbeitskräfte oder Stunden kosten keine Produktion, verdoppeln aber Löhne | beantwortet |

### Literatur

| Nr. | Gewicht | Varianten | Ergebnis | In Variante C |
|---|---|---|---|---|
| 1 | hoch | A+B | Die Produktion vervielfacht sich ohne gewöhnliches Kapital: die Kette Sparen, Investieren, Kapital fehlt | beantwortet |
| 2 | kritisch | A+B | Der Abschluss liegt außerhalb beider Lager der Literatur: kein veröffentlichtes Modell lässt Unverkauftes bestehen, ohne dass sich etwas anpasst | beantwortet |
| 3 | kritisch | A+B | Sättigung ist als unverkaufte Produktion modelliert; die Literatur kennt sie als Verschiebung zu Dienstleistungen und langsam sinkende Arbeitszeit | beantwortet |
| 4 | hoch | A | Variante A rechnet den Gewinn je ersetzter Stelle ohne Bezug zu Kostenersparnis, Maschinenkosten und Wiederbeschäftigung | beantwortet |
| 5 | mittel | B | Variante B hat keinen Forschungskanal: die Trendproduktivität bleibt vorgegeben | beantwortet |
| 6 | mittel | A+B | Keine neuen Aufgaben: die Menge der Aufgaben für Menschen wächst nie | beantwortet |
| 7 | mittel | A+B | Die Umstellung kostet nichts und wirkt sofort: keine begleitenden Investitionen, keine J-Kurve | beantwortet |
| 8 | mittel | A+B | Wettbewerbsfähigkeit hängt nur am Vorsprung bei der Umstellung; Löhne erreichen den Export nie | beantwortet |
| 9 | gering | A+B | Maschineneinkommen hat keinen Eigentümer und keinen Ertrag: der Auslandsanteil der Gewinne fällt nach festem Zeitplan | teilweise |

### Offene Wirtschaft

| Nr. | Gewicht | Varianten | Ergebnis | In Variante C |
|---|---|---|---|---|
| 1 | kritisch | A+B | Kein realer Wechselkurs: Löhne, Preise und freie Kapazität bewegen die Wettbewerbsfähigkeit nicht | beantwortet |
| 2 | hoch | A+B | Die Rente der KI-Anbieter ist ein mit dem Kalender sinkender Anteil am Gewinn, kein Preis, und uneinheitlich gebucht | teilweise |
| 3 | hoch | A+B | Das Ausland hat keine eigene Wirtschaft: ein Boom dort bringt Österreich nichts | teilweise |
| 4 | hoch | A+B | Exportgewinne aus einem Vorsprung werden als Produktion gebucht, ohne Kapazität und ohne Käufer | beantwortet |
| 5 | mittel | A+B | Kein Eigentum, keine Auslandsvermögen: ausländische Eigentümer österreichischer Firmen gibt es nicht | beantwortet |
| 6 | hoch | A+B | Gewinne und Produktion wandern nicht: Abgabe und Gewinnsteuer wirken auf eine Basis, die nicht weg kann | teilweise |
| 7 | gering | A+B | Gesättigte Ausländer kaufen nichts mehr: Tourismus und andere Exporte von Arbeit mit Menschen fehlen | offen |
| 8 | gering | B | Das Arbeitskräfteangebot ist geschlossen: keine Migration als Reaktion auf Löhne oder Arbeitslosigkeit | beantwortet |

### Produktion

| Nr. | Gewicht | Varianten | Ergebnis | In Variante C |
|---|---|---|---|---|
| 1 | kritisch | A+B | Mehrproduktion braucht keine Gebäude, Anlagen, Energie oder Boden: außer Arbeit und Maschinenkapazität gibt es keinen Einsatz | teilweise |
| 2 | hoch | B | Variante B: die Lohnquote folgt aus der ungelösten Nachfragelücke und der Obergrenze für Roboterinvestitionen, nicht aus der Technik | beantwortet |
| 3 | hoch | A+B | Der Innovationsblock in A ist faktisch ein Zeittrend, zählt ungenutzte Kapazität als Denkleistung und wächst unbegrenzt; B hat kein Wachstum aus Ideen | beantwortet |
| 4 | hoch | A | Variante A: der Gewinn je ersetzter Stelle ist eine Konstante ohne Bezug zu Maschinenkosten, Maschinenmenge oder Wiederbeschäftigung | beantwortet |
| 5 | hoch | B | Variante B: Verdrängte sind in den verbleibenden Aufgaben voll produktiv, Wechsler in der Arbeit mit Menschen ebenso | beantwortet |
| 6 | mittel | A+B | Kein Werkzeugeffekt: KI erhöht die Produktion nur durch Ersetzen, nie durch produktivere Beschäftigte | beantwortet |
| 7 | mittel | B | Variante B: eine Elastizität (sig) regelt vier verschiedene Dinge | teilweise |
| 8 | mittel | A+B | Löhne und Lohnquote sind nicht um die Preissenkungen bereinigt, die das Modell selbst weitergibt | teilweise |
| 9 | gering | B | Variante B: die mögliche Produktion kann nicht unter den Trend fallen | beantwortet |

### Technik

| Nr. | Gewicht | Varianten | Ergebnis | In Variante C |
|---|---|---|---|---|
| 1 | kritisch | A+B | Die Nachfragebremse hat ein umstrittenes Vorzeichen, wirkt auf eine Lücke, die sich nie schließt, und entscheidet das Lohnergebnis in B | beantwortet |
| 2 | hoch | A+B | Jede Bremse ändert nur das Tempo; nichts begrenzt das Niveau außer der Fähigkeit, die gegen 100 % geht | beantwortet |
| 3 | hoch | B | Die Obergrenze bei Arbeit mit Menschen ist ein fester Anteil ohne Preisbezug, bestimmt aber mögliche Produktion und Löhne in B | beantwortet |
| 4 | hoch | A+B | Rechenkapazität ist ein Bestand aus einem festen BIP-Anteil: zu 99,9 % ungenutzt, unabhängig von der Nutzung bezahlt, und mehr davon senkt das BIP | beantwortet |
| 5 | mittel | A+B | Maschinenkosten fallen geometrisch auf null, sind für jede Aufgabe gleich und wirken nur auf das Tempo | beantwortet |
| 6 | mittel | A+B | Die Umstellungsregel ergibt keine S-Kurve: keine Nachahmung, kein Wettbewerbsdruck, keine Umstellungskosten vor dem Gewinn | beantwortet |
| 7 | mittel | A | Variante A setzt automatisierte Aufgaben mit verlorenen Stellen gleich; derselbe Pfad ergibt 17 % Spitze in A und 6,5 % in B | beantwortet |
| 8 | mittel | A+B | Die Umstellung im Ausland ist durch Österreichs eigene Kapazität begrenzt; ein Österreich mit wenig Rechenleistung kann nicht zurückfallen | beantwortet |
| 9 | mittel | A+B | Die Beschleunigung durch „Denkleistung“ beruht auf ungenutzter Kapazität, doppelt die Reifebremse, beschleunigt auch rechtliche Verzögerungen und ist in B aus | teilweise |
