// SPDX-License-Identifier: AGPL-3.0-or-later
// AI Transformation Simulation. See LICENSE and README.md.
// All texts of the page in German and English. Both languages must have the same keys (checked by the tests).
// groups: key -> [name, what the mechanism does, why it is in the model]
// ctl:    id  -> [label, hint]
const I18N={
de:{
 locale:'de-DE',pctSign:' %',
 tagline:'Wie schnell ersetzt KI die Arbeit, und was folgt daraus?',
 intro:'Ein Rechenmodell mit groben Annahmen, keine Prognose. Die Ausgangswerte sind auf Österreich eingestellt. Jeder Mechanismus lässt sich mit seinem Schalter ein- und ausschalten und zum Einstellen aufklappen. Das ⓘ erklärt, was er tut und warum er im Modell ist. Die Diagramme zeigen die Folgen bis 2050.',
 langLabel:'Sprache',controls:'Annahmen',reset:'Alles zurücksetzen',off:'aus',
 switchOn:n=>n+' einschalten',infoBtn:n=>'Erklärung: '+n,what:'Was der Mechanismus tut:',why:'Warum er im Modell ist:',
 years:(n,s)=>n===1?'1 Jahr':s+' Jahre',every:(n,s)=>n===1?'jedes Jahr':'alle '+s+' Jahre',constant:'konstant',startOf:y=>'Anfang '+y,after2050:'nach 2050',
 tableSummary:'Werte als Tabelle',modelSummary:'So rechnet das Modell',arrowKeys:'Pfeiltasten wählen das Jahr.',
 groups:{
  cap:['Fähigkeit der KI','Gibt vor, welchen Anteil der Denkarbeit KI technisch leisten kann. Vier Werte legen den Verlauf bis Ende 2029 fest, dazwischen verläuft er linear. Danach bleibt die Fähigkeit konstant, oder die Lücke zu 100 % halbiert sich im eingestellten Abstand.','Die Fähigkeit ist die Eingabe des Szenarios und kein Ergebnis. Alles andere im Modell beantwortet die Frage: Wenn die KI so viel kann, wie schnell folgt die Wirtschaft, und was passiert dabei?'],
  delay:['Verzögerung je Sektor','Jeder der drei Sektoren schließt die Lücke zwischen dem, was die KI kann, und dem, was eingesetzt ist, mit seiner eigenen Verzögerung. Das Arbeitsrecht verlängert sie. Solange die KI noch wenig kann, läuft der Umbau zusätzlich langsamer, weil sie ihn noch nicht selbst leisten kann.','Können ist noch nicht Einsatz. Betriebe müssen Abläufe umbauen, Haftung klären und Personal abbauen, und das dauert in einer Bank oder Behörde länger als in einem Softwarehaus. Ohne diesen Baustein würde die Umsetzung der Fähigkeit sofort folgen.'],
  comp:['Rechenleistung','Deckelt die gesamte Umsetzung: Es kann nur so viel Denkarbeit ersetzt werden, wie die vorhandenen Rechenzentren bedienen können. Die Kapazität wächst jedes Jahr um den eingestellten Satz. Ausgeschaltet gibt es keine Grenze.','Denkarbeit zu ersetzen braucht Chips, Strom und Rechenzentren, und deren Ausbau dauert Jahre. Der Mechanismus prüft, ob die Hardware und nicht die Organisation der Engpass ist. In den ersten Jahren ist sie es oft.'],
  labour:['Arbeitsmarkt','Rechnet die Umsetzung in Arbeitslose um. Ein Teil der ersetzten Arbeit bleibt erhalten, weil billigere Leistungen mehr nachgefragt werden. Jedes Jahr findet ein Teil der Arbeitslosen andere Arbeit, aber umso weniger, je mehr körperliche Arbeit schon Roboter leisten.','Ersetzte Arbeit ist nicht gleich Arbeitslosigkeit: Frühere Wellen der Automatisierung haben auch neue Nachfrage und neue Berufe gebracht. Die Arbeitslosigkeit ist die Größe, an der Staatshaushalt, Konsum, Löhne und Politik hängen.'],
  cons:['Konsum und Nachfrage','Haushalte, die Einkommen verlieren, geben weniger aus, allerdings mit Verzögerung, weil Ersparnisse eine Zeit lang überbrücken. Sinkende Preise geben einen Teil der Kaufkraft zurück. Was fehlt, ist die Konsumlücke: Sie senkt das BIP, kostet weitere Stellen und bremst die Umstellung. Ausgeschaltet bleiben Einkommensverluste ohne Folgen für BIP und Tempo.','Wer Arbeit ersetzt, ersetzt auch Kunden. Ohne diese Rückkopplung würde das BIP im Modell ungestört wachsen, auch wenn ein Drittel der Menschen kein Einkommen mehr hat. Die Verzögerung kam dazu, weil Menschen ihren Konsum zunächst aus dem Ersparten halten.'],
  wage:['Löhne','Der Lohn besteht aus dem Kollektivvertragslohn und der Überzahlung darüber. Mit steigender Arbeitslosigkeit schmilzt die Überzahlung, mit etwa vier Jahren Verzögerung. Der Kollektivvertragslohn bleibt real gleich. Niedrigere Löhne senken Abgaben und Einkommen und machen die Umstellung etwas weniger lohnend.','Arbeitslosigkeit trifft auch die, die ihre Stelle behalten: Ihre Verhandlungsmacht sinkt. In Österreich sind Rückgänge der kollektivvertraglichen Mindestlöhne aber nicht zu erwarten, deshalb gibt es eine Untergrenze. Ausgeschaltet bleiben die Löhne der Beschäftigten unverändert.'],
  pol:['Politische Reaktion','Steigt die zusätzliche Arbeitslosigkeit über die Schwelle, bremst die Politik die Umstellung in allen Sektoren und bei den Robotern, etwa durch Auflagen, Kündigungsschutz oder Abgaben. Je weiter die Schwelle überschritten ist, desto stärker. Gehen Exporte verloren, gibt die Politik die Bremse schrittweise auf.','Keine Gesellschaft sieht hoher Arbeitslosigkeit tatenlos zu. Diese Rückkopplung stabilisiert das Modell und ist mit den Ausgangswerten oft die stärkste Bremse. Ausgeschaltet läuft die Umstellung ohne Rücksicht auf den Arbeitsmarkt.'],
  budget:['Staatshaushalt','Mit jedem verlorenen Lohn entfallen Steuern und Sozialbeiträge, und der Staat ersetzt einen Teil des Nettolohns. Die Ersparnis der Unternehmen wird teils zu niedrigeren Preisen, teils zu Gewinn. Nur der im Inland besteuerbare Gewinn bringt neue Einnahmen. Was fehlt, ist die Haushaltslücke, sie summiert sich zur Staatsschuld.','Lohnersatz muss jemand bezahlen. Der Baustein beantwortet die Frage, woher der Staat das Geld nimmt, wenn mit der Arbeit seine wichtigste Steuerquelle schrumpft und ein Teil der Gewinne bei KI-Anbietern im Ausland anfällt.'],
  limit:['Haushaltsgrenze','Setzt eine Obergrenze für die zusätzliche Haushaltslücke pro Jahr. Wird sie erreicht, kürzt der Staat zuerst den Lohnersatz und danach andere Ausgaben. Beides vergrößert die Konsumlücke. Ausgeschaltet zahlt der Staat den gewollten Lohnersatz voll, und die Schuld steigt entsprechend.','Staaten können sich nicht unbegrenzt verschulden, in der EU schon wegen der Fiskalregeln. Die Grenze macht den Zielkonflikt sichtbar: Entweder die Schuld steigt, oder die Absicherung der Arbeitslosen sinkt.'],
  growth:['Wirtschaftswachstum und Zinsen','Das BIP wächst mit dem Trend und zusätzlich mit jedem Prozentpunkt Umsetzung. Dieser Zuwachs wird wie die Lohnersparnis auf Preise und Gewinne verteilt und besteuert. Auf die zusätzliche Staatsschuld fallen Zinsen an.','Ob die Umstellung finanzierbar ist, hängt davon ab, ob die Wirtschaft schneller wächst als die Schuld. Ohne Wachstum und Zinsen ließe sich eine Schuld in Prozent des BIP über 23 Jahre nicht sinnvoll angeben. Der BIP-Zuwachs je Punkt Umsetzung ist die einflussreichste Annahme im Finanzteil.'],
  rob:['Roboter','Eine zweite Welle für die körperliche Arbeit, die 45 % der Erwerbstätigen leisten. Die Fähigkeit der Roboter wächst umso schneller, je mehr die KI kann. Die Produktionskapazität deckelt den Einsatz. Fabrik und Logistik stellen zuerst um, Bau und Handwerk brauchen doppelt, Pflege und persönliche Dienste dreimal so lang. Ausgeschaltet bleibt körperliche Arbeit unberührt.','Ohne Roboter ist körperliche Arbeit ein sicherer Hafen, in den Freigesetzte wechseln können. Mit Robotern schließt sich dieser Ausweg nach und nach. Der Mechanismus bestimmt deshalb vor allem die Arbeitslosigkeit nach 2035.'],
  demo:['Demografie','Die heute offenen Stellen nehmen die ersten Freigesetzten auf. Danach gehen jedes Jahr mehr Menschen in Pension, als nachkommen. Die frei werdenden Stellen nehmen Arbeitslose auf, soweit die Arbeit nicht schon automatisiert ist. Ausgeschaltet gibt es weder offene Stellen noch Schrumpfung.','Österreich altert, die Erwerbsbevölkerung schrumpft, und viele Stellen sind unbesetzt. Das fängt einen Teil der Freisetzung auf. Ohne diesen Puffer würde das Modell die Arbeitslosigkeit überschätzen, vor allem in den ersten Jahren.'],
  fund:['Staatsfonds','Der Staat nimmt einige Jahre lang Schulden auf und kauft damit weltweit Beteiligungen. Die Rendite besteht aus einer Grundrendite und einem Zuschlag, der mit dem Tempo der Umstellung im Ausland steigt. Nach dem Ende der Einzahlungen fließt jedes Jahr ein Teil des Vermögens in den Haushalt. Ausgeschaltet gibt es keinen Fonds.','Ein Land ohne eigene KI-Konzerne kann die Gewinne der Gewinner kaum besteuern. Als Miteigentümer verdient es trotzdem mit. Das Risiko: Enthalten die Kurse den Erfolg schon beim Kauf, bleibt nur die Grundrendite, und die Schuld steigt zunächst in jedem Fall.'],
  exp:['Exportwettbewerb','Das Ausland stellt schneller um und kennt im Modell weder politische Bremse noch Nachfragebremse. Aus dem Rückstand wird ein Kostennachteil, aus diesem mit rund drei Jahren Verzögerung ein Verlust an Exporten. Er senkt das BIP, kostet Stellen und schwächt die politische Bremse. Ausgeschaltet hat der Rückstand keine Folgen.','Für ein exportorientiertes Land ist Bremsen nicht gratis: Wer langsamer umstellt, schützt Stellen im Inland und verliert sie im Export. Der Mechanismus zeigt, wie viel Spielraum eine nationale Politik gegenüber dem Weltmarkt hat.']
 },
 ctl:{
  F0:['Heute (Ende 2026)','Anteil der Denkarbeit, den KI technisch leisten kann.'],F1:['Ende 2027',''],Fm:['Ende 2028',''],F2:['Ende 2029',''],
  half:['Danach halbiert sich die Lücke zu 100 %','Bei 0 bleibt die Fähigkeit ab Ende 2029 konstant.'],
  tauP:['Wenig regulierte Privatwirtschaft','Jahre vom Können bis zum Einsatz, bei voller Fähigkeit.'],tauR:['Regulierte Branchen',''],tauO:['Öffentlicher Sektor',''],
  law:['Aufschlag durch Arbeitsrecht','0 entspricht etwa den USA, 1,5 etwa Deutschland. Österreich liegt dazwischen.'],
  sigma:['Abhängigkeit des Tempos von der Fähigkeit','Bei 0 % ist das Tempo unabhängig davon, wie viel die KI selbst umbauen kann.'],
  C0:['Kapazität heute','Anteil aller Denkarbeit, den die vorhandenen Rechenzentren bedienen könnten.'],g:['Ausbau pro Jahr',''],
  r:['Mehrnachfrage fängt auf','Anteil der ersetzten Arbeit, der durch billigere Leistung und neue Nachfrage erhalten bleibt.'],
  rho:['Arbeitslose finden pro Jahr andere Arbeit',''],
  sav:['Ersparnisse überbrücken','So lange dauert es im Mittel, bis ein Einkommensverlust voll im Konsum ankommt.'],
  resp:['Preissenkungen kommen im Konsum an','Anteil der Preissenkungen, der inländischen Haushalten zugutekommt und von ihnen wieder ausgegeben wird. Wer kein Einkommen mehr hat, hat davon nichts.'],
  mult:['Wirkung der Konsumlücke auf das BIP','1 heißt: Je Euro Lücke sinkt das BIP um einen Euro. Je Prozent BIP-Verlust geht ein halbes Prozent der Stellen verloren.'],
  phi:['Stärke der Nachfragebremse','So stark verlangsamt die Konsumlücke die Umstellung.'],
  prem:['Überzahlung über Kollektivvertrag heute','Nur dieser Teil kann sinken. Die Mindestlöhne der Kollektivverträge bleiben real gleich.'],
  afull:['Arbeitslosigkeit, bei der die Überzahlung verschwindet','Die Anpassung dauert im Mittel vier Jahre, weil bestehende Verträge weiterlaufen.'],
  theta:['Schwelle der zusätzlichen Arbeitslosigkeit','Darüber bremst die Politik die Umstellung.'],pol:['Stärke der Bremse',''],
  abg:['Abgaben auf Löhne','Steuern und Sozialbeiträge, die mit jedem verlorenen Lohn entfallen.'],
  q:['Staat will vom verlorenen Nettolohn ersetzen','55 % entspricht dem Arbeitslosengeld. Gilt, solange die Haushaltslücke es zulässt.'],
  pass:['Ersparnis geht über Preise an Kunden','Der Rest wird Gewinn der Unternehmen. Sinkende Preise stützen die Kaufkraft.'],
  dom:['Gewinne im Inland besteuerbar','Niedrig für Länder ohne eigene KI-Konzerne.'],tax:['Steuersatz auf diese Gewinne',''],
  defmax:['Höchste zusätzliche Haushaltslücke','In Prozent des BIP pro Jahr, einschließlich Zinsen. Darüber kürzt der Staat erst den Lohnersatz, dann andere Ausgaben.'],
  trend:['Wachstum ohne KI pro Jahr','Reales Wachstum des BIP nach bisherigem Trend.'],
  beta:['BIP-Zuwachs je Prozentpunkt Umsetzung','0,5 heißt: 10 Prozentpunkte mehr Umsetzung heben das BIP um 5 %.'],
  zins:['Realzins auf die Staatsschuld',''],
  R0:['Fähigkeit der Roboter heute','Anteil der körperlichen Arbeit, den Roboter technisch leisten können.'],
  hr:['Halbierung der Lücke zu 100 %','Gilt bei voller KI-Fähigkeit. Solange die KI weniger kann, geht es entsprechend langsamer.'],
  Cr0:['Produktionskapazität heute','Anteil der körperlichen Arbeit, den die vorhandenen Roboter leisten könnten.'],
  gr:['Ausbau der Produktion pro Jahr',''],
  tr:['Verzögerung in Fabrik und Logistik','Bau und Handwerk brauchen doppelt, Pflege und persönliche Dienste dreimal so lang.'],
  eadvR:['Kostenvorteil der Roboter im Export','Bei voller Umstellung von Fabrik und Logistik.'],
  demog:['Erwerbsbevölkerung schrumpft pro Jahr','Frei werdende Stellen nehmen Arbeitslose auf, soweit die Arbeit nicht automatisiert ist.'],
  vac:['Offene Stellen heute','In Prozent der Erwerbstätigen. Sie nehmen die ersten Freigesetzten auf.'],
  fin:['Einzahlung pro Jahr','In Prozent des BIP, über Schulden finanziert. Zählt als Vermögenskauf nicht zur Haushaltslücke, erhöht aber die Staatsschuld.'],
  fyears:['Jahre der Einzahlung',''],fbase:['Grundrendite pro Jahr','Real, wie ein breiter Aktienfonds.'],
  fextra:['Zusatzrendite je Prozentpunkt weltweiter Umsetzung','1 heißt: Steigt die Umsetzung im Ausland in einem Jahr um 5 Punkte, kommen 5 Prozentpunkte Rendite dazu. 0, wenn die Kurse den Erfolg schon enthalten.'],
  fpay:['Ausschüttung an den Haushalt','Pro Jahr vom Fondsvermögen, beginnt nach dem Ende der Einzahlungen.'],
  fspeed:['Verzögerung im Ausland im Vergleich zu Österreich','Bei 100 % stellt das Ausland gleich schnell um, aber ohne politische Bremse und Nachfragebremse.'],
  eadv:['Kostenvorteil bei voller Umstellung','Anteil der Denkarbeit an den Kosten mal Ersparnis durch KI, etwa 30 % × 70 %.'],
  elast:['Preisempfindlichkeit der Exporte','1,5 heißt: 1 % Kostennachteil kostet 1,5 % der Exporte.'],
  eshare:['Anteil des BIP, der an Exporten hängt',''],
  egive:['BIP-Verlust, bei dem die Politik die Bremse aufgibt','Je mehr Exporte verloren gehen, desto schwächer wird die politische Bremse.']
 },
 presets:{asym:'Asymptotisch gegen 100 %',p95:'95 % ab Ende 2029',p100:'100 % ab Ende 2029',p80:'80 % ab Ende 2029'},
 brakes:{compute:'Rechenleistung',politics:'Politik',demand:'Nachfrage',immature:'Unreife KI',sectors:'Verzögerung der Sektoren',none:'keine'},
 tiles:{
  half:'Zur Hälfte umgesetzt',halfSub:f=>'50 % der Fähigkeit von 2050 ('+f+') ersetzt',
  cog:'Denkarbeit ersetzt 2050',cogSub:y=>'90 % der Fähigkeit erreicht: '+y,
  phys:'Körperliche Arbeit ersetzt 2050',physSub:f=>'Fähigkeit der Roboter dann: '+f,physOff:'Roboter sind ausgeschaltet',
  brake:'Stärkste Bremse',brakeSub:(a,b)=>'bindend in '+a+' von '+b+' Jahren',
  unemp:'Höchste zusätzliche Arbeitslosigkeit',unempSub:(y,v)=>'erreicht '+y+', Anfang 2050: '+v,
  fund:'Staatsfonds 2050',ofGdp:v=>v+' des BIP',fundSub:v=>'Ausschüttung dann '+v+' des BIP pro Jahr',fundOff:'Der Staatsfonds ist ausgeschaltet',
  debt:'Zusätzliche Staatsschuld 2050',debtSubFund:'mit Zinsen und Einzahlungen in den Fonds',debtSub:'mit Zinsen',
  repl:'Niedrigster Lohnersatz',replCut:q=>'statt der gewollten '+q+', wegen der Haushaltsgrenze',replOk:'wie gewollt, die Haushaltsgrenze greift nicht',replOff:'wie gewollt, die Haushaltsgrenze ist ausgeschaltet',
  exp:'Höchster Exportverlust',expSub:(y,v)=>'der Exporte, erreicht '+y+', das sind '+v+' des BIP',expOff:'Der Exportwettbewerb ist ausgeschaltet',
  gap:'Größte Konsumlücke',gapSub:(y,v)=>'erreicht '+y+', BIP-Verlust bis '+v,gapOff:'Konsum und Nachfrage sind ausgeschaltet',
  wage:'Löhne der Beschäftigten 2050',wageSub:v=>'real gegenüber dem Trend, Untergrenze −'+v,wageOff:'Der Lohnrückgang ist ausgeschaltet',
  gdp:'BIP 2050',gdpVal:v=>'+'+v+' real',gdpSub:v=>'gegenüber heute, davon Trend ohne KI +'+v
 },
 series:{F:'Fähigkeit der KI',C:'Rechenkapazität',U:'Umsetzung',priv:'Wenig regulierte Privatwirtschaft',reg:'Regulierte Branchen',pub:'Öffentlicher Sektor',abroad:'Privatwirtschaft im Ausland',
  Fr:'Fähigkeit der Roboter',Cr:'Produktionskapazität',X:'Verlorene Exporte',A:'Zusätzliche Arbeitslosigkeit',polRef:'Schwelle der Politik',B:'Haushaltslücke',limRef:'Höchste Lücke',
  Yt:'Trend ohne KI',Y:'Mit Automatisierung',D:'Zusätzliche Staatsschuld',S:'Vermögen des Staatsfonds',G:'Konsumlücke'},
 notes:{brake:b=>'Bremse: '+b,interest:v=>'Zinsen pro Jahr: '+v+' des BIP',ret:v=>'Rendite des Fonds: '+v,payout:v=>'Ausschüttung: '+v+' des BIP',
  gap:v=>'Konsumlücke: '+v+' des BIP',vac:v=>'Unbesetzte Stellen: '+v,fab:v=>'Fabrik und Logistik: '+v,build:v=>'Bau und Handwerk: '+v,care:v=>'Pflege und persönliche Dienste: '+v,
  lag:v=>'Rückstand der Privatwirtschaft: '+v+' Punkte',loss:v=>'Verlust: '+v+' des BIP',inc:v=>'Einkommensverlust der Haushalte: '+v+' des BIP',gdpLoss:v=>'BIP-Verlust dadurch: '+v,wages:v=>'Löhne der Beschäftigten: −'+v,
  repl:v=>'Lohnersatz: '+v,levies:v=>'Entgangene Abgaben: '+v,rev:v=>'Neue Einnahmen: '+v,revFund:v=>'davon Ausschüttung des Fonds: '+v,int:v=>'Zinsen: '+v,cuts:v=>'Gekürzte Ausgaben: '+v},
 sections:{
  c1:['Umsetzung im Vergleich zu Fähigkeit und Rechenleistung','Anteil der gesamten Denkarbeit. Die Umsetzung kann weder die Fähigkeit noch die Rechenkapazität übersteigen.','Liniendiagramm: Fähigkeit, Rechenkapazität und Umsetzung 2027 bis 2050.'],
  c2:['Umsetzung nach Sektor','Ersetzter Anteil der Denkarbeit im jeweiligen Sektor, dazu die Privatwirtschaft im Ausland als Vergleich.','Liniendiagramm: Umsetzung in drei Sektoren 2027 bis 2050.'],
  cR:['Roboter in der körperlichen Arbeit','Anteil der gesamten körperlichen Arbeit. Die Umsetzung kann weder die Fähigkeit noch die Produktionskapazität übersteigen.','Liniendiagramm: Fähigkeit, Produktionskapazität und Umsetzung der Roboter 2027 bis 2050.'],
  c7:['Verlorene Exporte','Anteil der Exporte, der wegen des Rückstands bei der Umstellung an das Ausland verloren geht.','Liniendiagramm: verlorene Exporte in Prozent 2027 bis 2050.'],
  c3:['Zusätzliche Arbeitslosigkeit','Freigesetzte aus Denkarbeit, körperlicher Arbeit und Export ohne neue Stelle, in Prozent aller Erwerbstätigen, zusätzlich zum heutigen Stand.','Liniendiagramm: zusätzliche Arbeitslosigkeit 2027 bis 2050 mit politischer Schwelle.'],
  c9:['Konsumlücke','Verzögert ausfallender Konsum der Haushalte und gekürzte Staatsausgaben, abzüglich der Kaufkraft aus sinkenden Preisen, in Prozent des jeweiligen BIP.','Liniendiagramm: Konsumlücke in Prozent des BIP 2027 bis 2050.'],
  c4:['Zusätzliche Haushaltslücke des Staates','Lohnersatz, entgangene Abgaben und Zinsen minus neue Einnahmen aus Automatisierungsgewinnen, in Prozent des jeweiligen BIP pro Jahr.','Liniendiagramm: zusätzliche Haushaltslücke 2027 bis 2050 mit Obergrenze.'],
  c6:['Zusätzliche Staatsschuld und Staatsfonds','Aufgelaufene Haushaltslücken mit Zinsen und Einzahlungen in den Fonds, daneben das Vermögen des Fonds, in Prozent des jeweiligen BIP.','Liniendiagramm: zusätzliche Staatsschuld und Vermögen des Staatsfonds in Prozent des BIP 2027 bis 2050.'],
  c5:['Wirtschaftsleistung','Reales BIP als Index, Anfang 2027 = 100.','Liniendiagramm: reales BIP mit Automatisierung und nach Trend 2027 bis 2050.']
 },
 cols:['Anfang','Fähigkeit','Rechenkapazität','Umsetzung','Privat','Reguliert','Öffentlich','Privat Ausland','Roboter Fähigkeit','Roboter Umsetzung','Exportverlust','Arbeitslosigkeit','Konsumlücke','Lohnrückgang','Lohnersatz','Haushaltslücke','Zinsen','Staatsschuld','Staatsfonds','Ausschüttung','BIP (heute = 100)','Bremse'],
 model:`<p>Das Modell rechnet in Schritten von einem Zehnteljahr ab Anfang 2027. Die Fähigkeit <code>F</code> verläuft linear zwischen den vier eingestellten Werten. Ab Anfang 2030 bleibt sie konstant oder nähert sich 100 % an: <code>F = 1 − (1 − F<sub>2029</sub>) × 0,5<sup>Jahre / Halbierungszeit</sup></code>.</p>
<ul>
<li><strong>Umsetzung je Sektor:</strong> <code>dU/dt = (F − U) / (Verzögerung + Arbeitsrecht) × Bremsen</code></li>
<li><strong>Unreife KI:</strong> <code>1 − Abhängigkeit × (1 − F)</code>. Solange die KI den Umbau nicht selbst leisten kann, läuft er langsamer.</li>
<li><strong>Rechenleistung:</strong> Die Kapazität wächst jährlich um den eingestellten Satz. Die gesamte Umsetzung kann sie nicht übersteigen.</li>
<li><strong>Roboter:</strong> Die Fähigkeit nähert sich 100 % an, mit dem Tempo <code>ln 2 / Halbierungszeit × F</code>, also umso schneller, je mehr die KI kann. Die Umsetzung läuft in drei Bereichen: Fabrik und Logistik (35 % der körperlichen Arbeit), Bau und Handwerk (35 %, doppelte Verzögerung), Pflege und persönliche Dienste (30 %, dreifache Verzögerung). Nachfragebremse und politische Bremse wirken wie bei der Denkarbeit, die Produktionskapazität begrenzt die Summe.</li>
<li><strong>Arbeitsmarkt:</strong> Neu Freigesetzte = (55 % × neue Umsetzung der Denkarbeit + 45 % × neue Umsetzung der Roboter) × (1 − Mehrnachfrage). Jedes Jahr findet der eingestellte Anteil der Arbeitslosen andere Arbeit, vermindert um den Anteil der körperlichen Arbeit, den Roboter schon leisten.</li>
<li><strong>Demografie:</strong> Die offenen Stellen von heute nehmen die ersten Freigesetzten auf. Danach werden jedes Jahr Stellen durch Pensionierungen frei: Schrumpfung × Anteil der Arbeit, der noch nicht automatisiert ist.</li>
<li><strong>Staatshaushalt:</strong> Verlorene Löhne = 58 % × Arbeitslosigkeit. Sie werden zur Ersparnis der Unternehmen: ein Teil senkt die Preise, der Rest ist Gewinn. Neue Einnahmen = Gewinn × im Inland besteuerbarer Anteil × Steuersatz. Haushaltslücke = Lohnersatz + entgangene Abgaben + Zinsen − neue Einnahmen.</li>
<li><strong>Wirtschaftsleistung:</strong> <code>BIP = Trend × (1 + Zuwachs × Umsetzung seit 2027)</code>, wobei die Umsetzung der Roboter mit 45/55 gewichtet dazuzählt. Der Zuwachs über dem Trend wird wie die Lohnersparnis auf Preise und Gewinne verteilt und entsprechend besteuert.</li>
<li><strong>Exportwettbewerb:</strong> Das Ausland stellt mit denselben Sektor-Verzögerungen um, verkürzt um den eingestellten Faktor und ohne politische Bremse und Nachfragebremse. Kostennachteil = Kostenvorteil bei voller Umstellung × Rückstand der Privatwirtschaft, dazu der Kostenvorteil der Roboter × Rückstand in Fabrik und Logistik. Exportverlust = Preisempfindlichkeit × Kostennachteil, er stellt sich mit rund drei Jahren Verzögerung ein. Er senkt das BIP und kostet Stellen im Verhältnis zum Exportanteil.</li>
<li><strong>Politik unter Wettbewerbsdruck:</strong> Die Stärke der politischen Bremse sinkt linear mit dem BIP-Verlust aus Exporten und ist beim eingestellten Verlust null.</li>
<li><strong>Staatsfonds:</strong> Der Staat zahlt einige Jahre lang ein und nimmt dafür Schulden auf. Rendite = Grundrendite + Zusatzrendite × jährlicher Anstieg der Umsetzung im Ausland, über Denkarbeit und körperliche Arbeit gerechnet. Nach dem Ende der Einzahlungen fließt jedes Jahr der eingestellte Anteil des Vermögens als Einnahme in den Haushalt.</li>
<li><strong>Zinsen:</strong> Realzins × bisherige zusätzliche Staatsschuld. Sie zählen zur Haushaltslücke.</li>
<li><strong>Haushaltsgrenze:</strong> Übersteigt die Lücke die Obergrenze, kürzt der Staat zuerst den Lohnersatz. Reicht das nicht, kürzt er andere Ausgaben. Die Staatsschuld ist die Summe der Lücken. Haushaltslücke, Obergrenze und Schuld sind am BIP des jeweiligen Jahres gemessen.</li>
<li><strong>Löhne:</strong> Der Lohn besteht aus dem Kollektivvertragslohn, der real gleich bleibt, und der Überzahlung. Die Überzahlung sinkt linear mit der Arbeitslosigkeit und folgt ihr mit vier Jahren Verzögerung. Der Lohnrückgang der Beschäftigten senkt Abgaben und Einkommen und wird wie die Lohnersparnis zu Preissenkung und Gewinn. Die Umstellung läuft im selben Verhältnis langsamer, weil Arbeit billiger wird. Auf den Export wirkt er nicht, weil die Löhne im Ausland ebenso unter Druck stehen.</li>
<li><strong>Konsum:</strong> Einkommensverlust der Haushalte = verlorene Nettolöhne der Arbeitslosen und Beschäftigten − Lohnersatz. Der Konsum folgt ihm verzögert, weil Ersparnisse überbrücken. Konsumlücke = verzögerter Einkommensverlust + gekürzte Staatsausgaben − wieder ausgegebene Preissenkungen. Sie senkt das BIP, kostet je Prozent BIP-Verlust ein halbes Prozent der Stellen und bremst die Umstellung mit <code>1 − Stärke × Lücke</code>, mindestens 0,2.</li>
<li><strong>Politik:</strong> Über der Schwelle gilt <code>1 / (1 + Stärke × Überschreitung / Schwelle)</code>.</li>
</ul>
<p>Feste Annahmen: Die Denkarbeit verteilt sich zu 40 % auf die wenig regulierte Privatwirtschaft, zu 35 % auf regulierte Branchen und zu 25 % auf den öffentlichen Sektor. 55 % der Erwerbstätigen leisten überwiegend Denkarbeit; das entspricht in Österreich den Führungskräften, akademischen Berufen, Technikern und Bürokräften. Die Lohnquote beträgt 58 % des BIP, gerechnet aus den Arbeitnehmerentgelten und hochgerechnet auf alle Erwerbstätigen. Anfang 2027 sind 3 % der Denkarbeit ersetzt.</p>
<p>Alle Größen sind real, also ohne Inflation. Nicht enthalten sind Rezessionen, die Kosten der Roboter im Vergleich zum Lohn, die Wirkung der Alterung auf Pensionen und Trendwachstum sowie Zuwanderung als eigene Größe.</p>`,
 footer:'© 2026 <a href="https://www.ernstleitner.com" rel="author">Ernst Leitner</a>. Freie Software unter der <a href="LICENSE">GNU Affero General Public License</a>, Version 3 oder später. Der <a href="https://github.com/ernstleitner/ai-transformation-simulation">Quellcode</a> liegt auf GitHub. Alle Ausgangswerte und ihre Herkunft stehen in der <a href="docs/ANNAHMEN.md">Liste der Annahmen</a>.'
},
en:{
 locale:'en-GB',pctSign:'%',
 tagline:'How fast does AI replace work, and what follows?',
 intro:'A model built on rough assumptions, not a forecast. The starting values are set for Austria. Each mechanism can be switched on and off and opened to adjust it. The ⓘ explains what it does and why it is in the model. The charts show the consequences up to 2050.',
 langLabel:'Language',controls:'Assumptions',reset:'Reset everything',off:'off',
 switchOn:n=>'Switch on: '+n,infoBtn:n=>'Explanation: '+n,what:'What the mechanism does:',why:'Why it is in the model:',
 years:(n,s)=>n===1?'1 year':s+' years',every:(n,s)=>n===1?'every year':'every '+s+' years',constant:'constant',startOf:y=>'Start of '+y,after2050:'after 2050',
 tableSummary:'Values as a table',modelSummary:'How the model works',arrowKeys:'Arrow keys select the year.',
 groups:{
  cap:['AI capability','Sets the share of cognitive work that AI is technically able to do. Four values fix the path up to the end of 2029, with straight lines in between. After that the capability stays constant, or the gap to 100% halves at the chosen interval.','Capability is the input of the scenario, not a result. Everything else in the model answers one question: if AI can do this much, how fast does the economy follow, and what happens along the way?'],
  delay:['Delay by sector','Each of the three sectors closes the gap between what AI can do and what is in use with its own delay. Labour law adds to it. While AI is still weak the changeover runs even more slowly, because AI cannot yet do the conversion work itself.','Being able to do a job is not the same as being used for it. Organisations have to redesign processes, settle liability and reduce staff, and that takes longer in a bank or a public office than in a software company. Without this block, adoption would follow capability at once.'],
  comp:['Computing power','Caps total adoption: only as much cognitive work can be replaced as the existing data centres can serve. Capacity grows by the chosen rate each year. Switched off, there is no limit.','Replacing cognitive work takes chips, electricity and data centres, and building them takes years. The mechanism tests whether hardware, rather than organisation, is the bottleneck. In the first years it often is.'],
  labour:['Labour market','Turns adoption into unemployment. Part of the replaced work survives because cheaper services are in greater demand. Each year a share of the unemployed find other work, but fewer of them the more physical work robots already do.','Replaced work is not the same as unemployment: earlier waves of automation also created new demand and new occupations. Unemployment is the quantity that drives the public budget, consumption, wages and politics.'],
  cons:['Consumption and demand','Households that lose income spend less, though with a delay, because savings bridge the gap for a while. Falling prices give back part of the purchasing power. What is missing is the consumption gap: it lowers GDP, costs further jobs and slows the changeover. Switched off, income losses have no effect on GDP or on the pace.','Replacing workers also replaces customers. Without this feedback, GDP in the model would grow undisturbed even if a third of the population had lost their income. The delay was added because people first keep up their spending out of savings.'],
  wage:['Wages','A wage consists of the collectively agreed wage and the premium paid on top of it. As unemployment rises the premium melts away, with a delay of about four years. The collectively agreed wage stays constant in real terms. Lower wages reduce levies and incomes and make the changeover slightly less worthwhile.','Unemployment also hits those who keep their jobs: their bargaining power falls. In Austria, however, collectively agreed minimum wages are not expected to fall, so there is a floor. Switched off, the wages of the employed stay unchanged.'],
  pol:['Political response','Once additional unemployment rises above the threshold, politics slows the changeover in all sectors and for robots, for example through regulation, dismissal protection or levies. The further above the threshold, the stronger the brake. When exports are lost, politics gradually gives the brake up.','No society watches high unemployment without reacting. This feedback stabilises the model, and with the starting values it is often the strongest brake. Switched off, the changeover runs regardless of the labour market.'],
  budget:['Public budget','With every lost wage, taxes and social contributions disappear, and the state replaces part of the net wage. Firms’ savings turn partly into lower prices and partly into profit. Only the profit that can be taxed at home brings new revenue. What is missing is the budget gap, which adds up to public debt.','Somebody has to pay for wage replacement. This block answers where the state gets the money when labour, its most important tax base, shrinks and part of the profit accrues to AI providers abroad.'],
  limit:['Budget limit','Sets a ceiling on the additional budget gap per year. When it is reached, the state first cuts wage replacement and then other spending. Both widen the consumption gap. Switched off, the state pays the intended wage replacement in full and debt rises accordingly.','States cannot borrow without limit, in the EU not least because of the fiscal rules. The limit makes the trade-off visible: either debt rises, or protection for the unemployed falls.'],
  growth:['Economic growth and interest','GDP grows with the trend and additionally with every percentage point of adoption. This gain is split into prices and profits like the wage savings, and taxed. Interest is due on the additional public debt.','Whether the changeover can be financed depends on whether the economy grows faster than the debt. Without growth and interest, a debt figure as a percentage of GDP over 23 years would mean little. The GDP gain per point of adoption is the most influential assumption in the fiscal part.'],
  rob:['Robots','A second wave, for physical work, which 45% of the workforce do. Robot capability grows faster the more AI can do. Production capacity caps deployment. Factories and logistics convert first, construction and trades take twice as long, care and personal services three times as long. Switched off, physical work is untouched.','Without robots, physical work is a safe harbour that displaced workers can move into. With robots, that way out gradually closes. The mechanism therefore mainly determines unemployment after 2035.'],
  demo:['Demography','Today’s vacancies absorb the first displaced workers. After that, more people retire each year than enter the workforce. The jobs that open up absorb the unemployed, as far as the work has not already been automated. Switched off, there are neither vacancies nor a shrinking workforce.','Austria is ageing, the workforce is shrinking, and many jobs are unfilled. This absorbs part of the displacement. Without this buffer the model would overstate unemployment, especially in the first years.'],
  fund:['Sovereign wealth fund','For some years the state borrows and buys shareholdings worldwide. The return consists of a base return plus an extra that rises with the pace of the changeover abroad. Once contributions end, a share of the assets flows into the budget each year. Switched off, there is no fund.','A country without AI corporations of its own can hardly tax the profits of the winners. As a co-owner it earns with them anyway. The risk: if share prices already contain the success at the time of purchase, only the base return remains, and debt rises at first in any case.'],
  exp:['Export competition','Other countries convert faster and, in the model, have neither a political brake nor a demand brake. The lag becomes a cost disadvantage, and that becomes a loss of exports after about three years. It lowers GDP, costs jobs and weakens the political brake. Switched off, the lag has no consequences.','For an export-oriented country, braking is not free: converting more slowly protects jobs at home and loses them in exports. The mechanism shows how much room a national policy has against the world market.']
 },
 ctl:{
  F0:['Today (end of 2026)','Share of cognitive work that AI is technically able to do.'],F1:['End of 2027',''],Fm:['End of 2028',''],F2:['End of 2029',''],
  half:['After that the gap to 100% halves','At 0 the capability stays constant from the end of 2029.'],
  tauP:['Lightly regulated private sector','Years from capability to use, at full capability.'],tauR:['Regulated industries',''],tauO:['Public sector',''],
  law:['Extra delay from labour law','0 is roughly the USA, 1.5 roughly Germany. Austria lies in between.'],
  sigma:['How much the pace depends on capability','At 0% the pace does not depend on how much of the conversion AI can do itself.'],
  C0:['Capacity today','Share of all cognitive work that the existing data centres could serve.'],g:['Expansion per year',''],
  r:['Absorbed by extra demand','Share of the replaced work that survives through cheaper services and new demand.'],
  rho:['Unemployed who find other work each year',''],
  sav:['Savings bridge the gap','Average time until an income loss fully reaches consumption.'],
  resp:['Price cuts that reach consumption','Share of the price cuts that benefits domestic households and is spent again by them. Those who no longer have an income gain nothing from it.'],
  mult:['Effect of the consumption gap on GDP','1 means: GDP falls by one euro for each euro of gap. Each percent of GDP lost costs half a percent of jobs.'],
  phi:['Strength of the demand brake','How strongly the consumption gap slows the changeover.'],
  prem:['Premium above collective agreements today','Only this part can fall. The minimum wages of the collective agreements stay constant in real terms.'],
  afull:['Unemployment at which the premium disappears','The adjustment takes four years on average, because existing contracts continue.'],
  theta:['Threshold of additional unemployment','Above it, politics slows the changeover.'],pol:['Strength of the brake',''],
  abg:['Levies on wages','Taxes and social contributions that disappear with every lost wage.'],
  q:['Share of the lost net wage the state wants to replace','55% corresponds to unemployment benefit. Applies as long as the budget gap allows it.'],
  pass:['Savings passed on to customers through prices','The rest becomes company profit. Falling prices support purchasing power.'],
  dom:['Profits taxable at home','Low for countries without AI corporations of their own.'],tax:['Tax rate on these profits',''],
  defmax:['Largest additional budget gap','In percent of GDP per year, including interest. Above it the state first cuts wage replacement, then other spending.'],
  trend:['Growth without AI per year','Real GDP growth along the previous trend.'],
  beta:['GDP gain per percentage point of adoption','0.5 means: 10 percentage points more adoption raise GDP by 5%.'],
  zins:['Real interest rate on public debt',''],
  R0:['Robot capability today','Share of physical work that robots are technically able to do.'],
  hr:['Halving time of the gap to 100%','Applies at full AI capability. While AI can do less, progress is correspondingly slower.'],
  Cr0:['Production capacity today','Share of physical work that the existing robots could do.'],
  gr:['Expansion of production per year',''],
  tr:['Delay in factories and logistics','Construction and trades take twice as long, care and personal services three times as long.'],
  eadvR:['Cost advantage of robots in exports','With factories and logistics fully converted.'],
  demog:['Workforce shrinks per year','Jobs that open up absorb the unemployed, as far as the work is not automated.'],
  vac:['Vacancies today','In percent of the workforce. They absorb the first displaced workers.'],
  fin:['Contribution per year','In percent of GDP, financed by debt. As a purchase of assets it does not count towards the budget gap, but it raises public debt.'],
  fyears:['Years of contributions',''],fbase:['Base return per year','Real, like a broad equity fund.'],
  fextra:['Extra return per percentage point of worldwide adoption','1 means: if adoption abroad rises by 5 points in a year, 5 percentage points of return are added. 0 if share prices already contain the success.'],
  fpay:['Payout to the budget','Per year from the fund’s assets, starting once contributions end.'],
  fspeed:['Delay abroad compared with Austria','At 100% other countries convert equally fast, but without a political brake or a demand brake.'],
  eadv:['Cost advantage at full conversion','Share of cognitive work in costs times the saving from AI, roughly 30% × 70%.'],
  elast:['Price sensitivity of exports','1.5 means: a 1% cost disadvantage costs 1.5% of exports.'],
  eshare:['Share of GDP that depends on exports',''],
  egive:['GDP loss at which politics gives up the brake','The more exports are lost, the weaker the political brake becomes.']
 },
 presets:{asym:'Asymptotic towards 100%',p95:'95% from end of 2029',p100:'100% from end of 2029',p80:'80% from end of 2029'},
 brakes:{compute:'Computing power',politics:'Politics',demand:'Demand',immature:'Immature AI',sectors:'Sector delays',none:'none'},
 tiles:{
  half:'Half adopted',halfSub:f=>'50% of the 2050 capability ('+f+') replaced',
  cog:'Cognitive work replaced in 2050',cogSub:y=>'90% of capability reached: '+y,
  phys:'Physical work replaced in 2050',physSub:f=>'Robot capability by then: '+f,physOff:'Robots are switched off',
  brake:'Strongest brake',brakeSub:(a,b)=>'binding in '+a+' of '+b+' years',
  unemp:'Peak additional unemployment',unempSub:(y,v)=>'reached in '+y+', start of 2050: '+v,
  fund:'Sovereign wealth fund in 2050',ofGdp:v=>v+' of GDP',fundSub:v=>'Payout by then '+v+' of GDP per year',fundOff:'The sovereign wealth fund is switched off',
  debt:'Additional public debt in 2050',debtSubFund:'including interest and contributions to the fund',debtSub:'including interest',
  repl:'Lowest wage replacement',replCut:q=>'instead of the intended '+q+', because of the budget limit',replOk:'as intended, the budget limit does not bind',replOff:'as intended, the budget limit is switched off',
  exp:'Peak export loss',expSub:(y,v)=>'of exports, reached in '+y+', that is '+v+' of GDP',expOff:'Export competition is switched off',
  gap:'Largest consumption gap',gapSub:(y,v)=>'reached in '+y+', GDP loss up to '+v,gapOff:'Consumption and demand are switched off',
  wage:'Wages of the employed in 2050',wageSub:v=>'real, against the trend; floor −'+v,wageOff:'The wage decline is switched off',
  gdp:'GDP in 2050',gdpVal:v=>'+'+v+' real',gdpSub:v=>'compared with today, of which trend without AI +'+v
 },
 series:{F:'AI capability',C:'Computing capacity',U:'Adoption',priv:'Lightly regulated private sector',reg:'Regulated industries',pub:'Public sector',abroad:'Private sector abroad',
  Fr:'Robot capability',Cr:'Production capacity',X:'Lost exports',A:'Additional unemployment',polRef:'Political threshold',B:'Budget gap',limRef:'Largest gap',
  Yt:'Trend without AI',Y:'With automation',D:'Additional public debt',S:'Assets of the fund',G:'Consumption gap'},
 notes:{brake:b=>'Brake: '+b,interest:v=>'Interest per year: '+v+' of GDP',ret:v=>'Return of the fund: '+v,payout:v=>'Payout: '+v+' of GDP',
  gap:v=>'Consumption gap: '+v+' of GDP',vac:v=>'Unfilled jobs: '+v,fab:v=>'Factories and logistics: '+v,build:v=>'Construction and trades: '+v,care:v=>'Care and personal services: '+v,
  lag:v=>'Lag of the private sector: '+v+' points',loss:v=>'Loss: '+v+' of GDP',inc:v=>'Income loss of households: '+v+' of GDP',gdpLoss:v=>'Resulting GDP loss: '+v,wages:v=>'Wages of the employed: −'+v,
  repl:v=>'Wage replacement: '+v,levies:v=>'Lost levies: '+v,rev:v=>'New revenue: '+v,revFund:v=>'of which payout of the fund: '+v,int:v=>'Interest: '+v,cuts:v=>'Spending cuts: '+v},
 sections:{
  c1:['Adoption compared with capability and computing power','Share of all cognitive work. Adoption can exceed neither capability nor computing capacity.','Line chart: capability, computing capacity and adoption, 2027 to 2050.'],
  c2:['Adoption by sector','Share of cognitive work replaced in each sector, with the private sector abroad for comparison.','Line chart: adoption in three sectors, 2027 to 2050.'],
  cR:['Robots in physical work','Share of all physical work. Adoption can exceed neither capability nor production capacity.','Line chart: capability, production capacity and adoption of robots, 2027 to 2050.'],
  c7:['Lost exports','Share of exports lost to other countries because of the lag in the changeover.','Line chart: lost exports in percent, 2027 to 2050.'],
  c3:['Additional unemployment','Workers displaced from cognitive work, physical work and exports who have no new job, in percent of the whole workforce, on top of today’s level.','Line chart: additional unemployment, 2027 to 2050, with the political threshold.'],
  c9:['Consumption gap','Household consumption that drops out with a delay, plus cuts in public spending, minus the purchasing power from falling prices, in percent of each year’s GDP.','Line chart: consumption gap in percent of GDP, 2027 to 2050.'],
  c4:['Additional budget gap of the state','Wage replacement, lost levies and interest minus new revenue from automation profits, in percent of each year’s GDP per year.','Line chart: additional budget gap, 2027 to 2050, with its ceiling.'],
  c6:['Additional public debt and sovereign wealth fund','Accumulated budget gaps with interest and contributions to the fund, next to the assets of the fund, in percent of each year’s GDP.','Line chart: additional public debt and fund assets in percent of GDP, 2027 to 2050.'],
  c5:['Economic output','Real GDP as an index, start of 2027 = 100.','Line chart: real GDP with automation and along the trend, 2027 to 2050.']
 },
 cols:['Start of','Capability','Computing capacity','Adoption','Private','Regulated','Public','Private abroad','Robot capability','Robot adoption','Export loss','Unemployment','Consumption gap','Wage decline','Wage replacement','Budget gap','Interest','Public debt','Fund','Payout','GDP (today = 100)','Brake'],
 model:`<p>The model advances in steps of a tenth of a year from the start of 2027. Capability <code>F</code> runs in straight lines between the four chosen values. From the start of 2030 it stays constant or approaches 100%: <code>F = 1 − (1 − F<sub>2029</sub>) × 0.5<sup>years / halving time</sup></code>.</p>
<ul>
<li><strong>Adoption by sector:</strong> <code>dU/dt = (F − U) / (delay + labour law) × brakes</code></li>
<li><strong>Immature AI:</strong> <code>1 − dependence × (1 − F)</code>. As long as AI cannot do the conversion work itself, the changeover runs more slowly.</li>
<li><strong>Computing power:</strong> Capacity grows by the chosen rate each year. Total adoption cannot exceed it.</li>
<li><strong>Robots:</strong> Capability approaches 100% at the rate <code>ln 2 / halving time × F</code>, so faster the more AI can do. Adoption runs in three areas: factories and logistics (35% of physical work), construction and trades (35%, twice the delay), care and personal services (30%, three times the delay). The demand brake and the political brake act as for cognitive work, and production capacity caps the total.</li>
<li><strong>Labour market:</strong> Newly displaced = (55% × new adoption in cognitive work + 45% × new adoption of robots) × (1 − extra demand). Each year the chosen share of the unemployed find other work, reduced by the share of physical work that robots already do.</li>
<li><strong>Demography:</strong> Today’s vacancies absorb the first displaced workers. After that, jobs open up every year through retirement: shrinkage × share of work that is not yet automated.</li>
<li><strong>Public budget:</strong> Lost wages = 58% × unemployment. They become savings of firms: part lowers prices, the rest is profit. New revenue = profit × share taxable at home × tax rate. Budget gap = wage replacement + lost levies + interest − new revenue.</li>
<li><strong>Economic output:</strong> <code>GDP = trend × (1 + gain × adoption since 2027)</code>, where robot adoption counts with a weight of 45/55. The gain above trend is split into prices and profits like the wage savings and taxed accordingly.</li>
<li><strong>Export competition:</strong> Other countries convert with the same sector delays, shortened by the chosen factor and without the political and demand brakes. Cost disadvantage = cost advantage at full conversion × lag of the private sector, plus the cost advantage of robots × lag in factories and logistics. Export loss = price sensitivity × cost disadvantage, arriving with a delay of about three years. It lowers GDP and costs jobs in proportion to the export share.</li>
<li><strong>Politics under competitive pressure:</strong> The strength of the political brake falls linearly with the GDP loss from exports and is zero at the chosen loss.</li>
<li><strong>Sovereign wealth fund:</strong> The state pays in for some years and borrows to do so. Return = base return + extra return × yearly rise of adoption abroad, taken over cognitive and physical work. Once contributions end, the chosen share of the assets flows into the budget as revenue each year.</li>
<li><strong>Interest:</strong> Real interest rate × additional public debt so far. It counts towards the budget gap.</li>
<li><strong>Budget limit:</strong> If the gap exceeds the ceiling, the state first cuts wage replacement. If that is not enough, it cuts other spending. Public debt is the sum of the gaps. Budget gap, ceiling and debt are measured against each year’s GDP.</li>
<li><strong>Wages:</strong> A wage consists of the collectively agreed wage, which stays constant in real terms, and the premium. The premium falls linearly with unemployment and follows it with a delay of four years. The wage decline of the employed lowers levies and incomes and, like the wage savings, turns into price cuts and profit. The changeover slows in the same proportion, because labour becomes cheaper. It has no effect on exports, because wages abroad are under the same pressure.</li>
<li><strong>Consumption:</strong> Income loss of households = lost net wages of the unemployed and the employed − wage replacement. Consumption follows it with a delay, because savings bridge the gap. Consumption gap = delayed income loss + cuts in public spending − price cuts that are spent again. It lowers GDP, costs half a percent of jobs per percent of GDP lost, and slows the changeover by <code>1 − strength × gap</code>, at least 0.2.</li>
<li><strong>Politics:</strong> Above the threshold, <code>1 / (1 + strength × excess / threshold)</code> applies.</li>
</ul>
<p>Fixed assumptions: 40% of cognitive work is in the lightly regulated private sector, 35% in regulated industries and 25% in the public sector. 55% of the workforce do mainly cognitive work; in Austria this corresponds to managers, professionals, technicians and clerical workers. The wage share is 58% of GDP, calculated from compensation of employees and scaled up to the whole workforce. At the start of 2027, 3% of cognitive work has been replaced.</p>
<p>All quantities are real, that is, without inflation. Not included are recessions, the cost of robots compared with wages, the effect of ageing on pensions and trend growth, and immigration as a separate quantity.</p>`,
 footer:'© 2026 <a href="https://www.ernstleitner.com" rel="author">Ernst Leitner</a>. Free software under the <a href="LICENSE">GNU Affero General Public License</a>, version 3 or later. The <a href="https://github.com/ernstleitner/ai-transformation-simulation">source code</a> is on GitHub. All starting values and where they come from are in the <a href="docs/ASSUMPTIONS.md">list of assumptions</a>.'
}};
if(typeof module!=='undefined')module.exports={I18N};
