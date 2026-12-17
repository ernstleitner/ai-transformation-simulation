// SPDX-License-Identifier: AGPL-3.0-or-later
// KI-Automatisierung Rechner. Siehe LICENSE und README.md.
// Regler in Gruppen: [id, Beschriftung, Minimum, Maximum, Schritt, Ausgangswert, Einheit, Hinweis].
// Einheit '%' wird für das Modell durch 100 geteilt, 'J' und 'H' sind Jahre, '' ist ein Faktor.
const CTL=[
 ['Fähigkeit der KI',[
  ['F0','Heute (Ende 2026)',10,100,2.5,40,'%','Anteil der Denkarbeit, den KI technisch leisten kann.'],
  ['F1','Ende 2027',10,100,2.5,60,'%'],
  ['Fm','Ende 2028',10,100,2.5,80,'%'],
  ['F2','Ende 2029',10,100,2.5,90,'%'],
  ['half','Danach halbiert sich die Lücke zu 100 %',0,5,.5,1,'H','Bei 0 bleibt die Fähigkeit ab Ende 2029 konstant.']]],
 ['Verzögerung je Sektor',[
  ['tauP','Wenig regulierte Privatwirtschaft',1,10,.5,3,'J','Jahre vom Können bis zum Einsatz, bei voller Fähigkeit.'],
  ['tauR','Regulierte Branchen',2,15,.5,6,'J'],
  ['tauO','Öffentlicher Sektor',3,20,.5,9,'J'],
  ['law','Aufschlag durch Arbeitsrecht',0,5,.5,1,'J','0 entspricht etwa den USA, 1,5 etwa Deutschland. Österreich liegt dazwischen.'],
  ['sigma','Abhängigkeit des Tempos von der Fähigkeit',0,100,10,60,'%','Bei 0 % ist das Tempo unabhängig davon, wie viel die KI selbst umbauen kann.']]],
 ['Rechenleistung',[
  ['C0','Kapazität heute',1,50,1,5,'%','Anteil aller Denkarbeit, den die vorhandenen Rechenzentren bedienen könnten.'],
  ['g','Ausbau pro Jahr',10,150,5,40,'%']]],
 ['Arbeitsmarkt',[
  ['r','Mehrnachfrage fängt auf',0,80,5,20,'%','Anteil der ersetzten Arbeit, der durch billigere Leistung und neue Nachfrage erhalten bleibt.'],
  ['rho','Arbeitslose finden pro Jahr andere Arbeit',0,25,1,6,'%']]],
 ['Konsum und Nachfrage',[
  ['sav','Ersparnisse überbrücken',.5,8,.5,2,'J','So lange dauert es im Mittel, bis ein Einkommensverlust voll im Konsum ankommt.'],
  ['resp','Preissenkungen kommen im Konsum an',0,100,5,30,'%','Anteil der Preissenkungen, der inländischen Haushalten zugutekommt und von ihnen wieder ausgegeben wird. Wer kein Einkommen mehr hat, hat davon nichts.'],
  ['mult','Wirkung der Konsumlücke auf das BIP',0,2,.1,1,'','1 heißt: Je Euro Lücke sinkt das BIP um einen Euro. Je Prozent BIP-Verlust geht ein halbes Prozent der Stellen verloren.'],
  ['phi','Stärke der Nachfragebremse',0,5,.5,2,'','So stark verlangsamt die Konsumlücke die Umstellung.']]],
 ['Löhne',[
  ['prem','Überzahlung über Kollektivvertrag heute',0,40,1,15,'%','Nur dieser Teil kann sinken. Die Mindestlöhne der Kollektivverträge bleiben real gleich.'],
  ['afull','Arbeitslosigkeit, bei der die Überzahlung verschwindet',5,40,1,15,'%','Die Anpassung dauert im Mittel vier Jahre, weil bestehende Verträge weiterlaufen.']]],
 ['Politische Reaktion',[
  ['theta','Schwelle der zusätzlichen Arbeitslosigkeit',3,25,1,6,'%','Darüber bremst die Politik die Umstellung.'],
  ['pol','Stärke der Bremse',0,3,.25,.5,'']]],
 ['Staatshaushalt',[
  ['abg','Abgaben auf Löhne',20,60,1,47,'%','Steuern und Sozialbeiträge, die mit jedem verlorenen Lohn entfallen.'],
  ['q','Staat will vom verlorenen Nettolohn ersetzen',0,100,5,55,'%','55 % entspricht dem Arbeitslosengeld. Gilt, solange die Haushaltslücke es zulässt.'],
  ['pass','Ersparnis geht über Preise an Kunden',0,100,5,30,'%','Der Rest wird Gewinn der Unternehmen. Sinkende Preise stützen die Kaufkraft.'],
  ['dom','Gewinne im Inland besteuerbar',0,100,5,50,'%','Niedrig für Länder ohne eigene KI-Konzerne.'],
  ['tax','Steuersatz auf diese Gewinne',0,90,5,30,'%']]],
 ['Haushaltsgrenze',[
  ['defmax','Höchste zusätzliche Haushaltslücke',0,15,.5,1,'%','In Prozent des BIP pro Jahr, einschließlich Zinsen. Darüber kürzt der Staat erst den Lohnersatz, dann andere Ausgaben.']]],
 ['Wirtschaftswachstum und Zinsen',[
  ['trend','Wachstum ohne KI pro Jahr',0,3,.25,1,'%','Reales Wachstum des BIP nach bisherigem Trend.'],
  ['beta','BIP-Zuwachs je Prozentpunkt Umsetzung',0,3,.1,.5,'','0,5 heißt: 10 Prozentpunkte mehr Umsetzung heben das BIP um 5 %.'],
  ['zins','Realzins auf die Staatsschuld',0,6,.5,1,'%']]],
 ['Roboter',[
  ['R0','Fähigkeit der Roboter heute',0,50,1,5,'%','Anteil der körperlichen Arbeit, den Roboter technisch leisten können.'],
  ['hr','Halbierung der Lücke zu 100 %',2,25,.5,6,'H','Gilt bei voller KI-Fähigkeit. Solange die KI weniger kann, geht es entsprechend langsamer.'],
  ['Cr0','Produktionskapazität heute',0,30,.5,2,'%','Anteil der körperlichen Arbeit, den die vorhandenen Roboter leisten könnten.'],
  ['gr','Ausbau der Produktion pro Jahr',5,100,5,30,'%'],
  ['tr','Verzögerung in Fabrik und Logistik',1,15,.5,4,'J','Bau und Handwerk brauchen doppelt, Pflege und persönliche Dienste dreimal so lang.'],
  ['eadvR','Kostenvorteil der Roboter im Export',0,50,1,25,'%','Bei voller Umstellung von Fabrik und Logistik.']]],
 ['Demografie',[
  ['demog','Erwerbsbevölkerung schrumpft pro Jahr',0,1.5,.1,.4,'%','Frei werdende Stellen nehmen Arbeitslose auf, soweit die Arbeit nicht automatisiert ist.'],
  ['vac','Offene Stellen heute',0,8,.5,3,'%','In Prozent der Erwerbstätigen. Sie nehmen die ersten Freigesetzten auf.']]],
 ['Staatsfonds',[
  ['fin','Einzahlung pro Jahr',0,5,.25,1,'%','In Prozent des BIP, über Schulden finanziert. Zählt als Vermögenskauf nicht zur Haushaltslücke, erhöht aber die Staatsschuld.'],
  ['fyears','Jahre der Einzahlung',1,23,1,10,'J'],
  ['fbase','Grundrendite pro Jahr',0,8,.5,4,'%','Real, wie ein breiter Aktienfonds.'],
  ['fextra','Zusatzrendite je Prozentpunkt weltweiter Umsetzung',0,3,.1,1,'','1 heißt: Steigt die Umsetzung im Ausland in einem Jahr um 5 Punkte, kommen 5 Prozentpunkte Rendite dazu. 0, wenn die Kurse den Erfolg schon enthalten.'],
  ['fpay','Ausschüttung an den Haushalt',0,10,.5,4,'%','Pro Jahr vom Fondsvermögen, beginnt nach dem Ende der Einzahlungen.']]],
 ['Exportwettbewerb',[
  ['fspeed','Verzögerung im Ausland im Vergleich zu Österreich',30,150,5,70,'%','Bei 100 % stellt das Ausland gleich schnell um, aber ohne politische Bremse und Nachfragebremse.'],
  ['eadv','Kostenvorteil bei voller Umstellung',0,50,1,20,'%','Anteil der Denkarbeit an den Kosten mal Ersparnis durch KI, etwa 30 % × 70 %.'],
  ['elast','Preisempfindlichkeit der Exporte',0,4,.25,1.5,'','1,5 heißt: 1 % Kostennachteil kostet 1,5 % der Exporte.'],
  ['eshare','Anteil des BIP, der an Exporten hängt',0,70,1,37,'%'],
  ['egive','BIP-Verlust, bei dem die Politik die Bremse aufgibt',.5,10,.5,3,'%','Je mehr Exporte verloren gehen, desto schwächer wird die politische Bremse.']]]
];
const PRESETS=[['Asymptotisch gegen 100 %',{F0:40,F1:60,Fm:80,F2:90,half:1}],['95 % ab Ende 2029',{F0:40,F1:60,Fm:77.5,F2:95,half:0}],['100 % ab Ende 2029',{F0:40,F1:60,Fm:80,F2:100,half:0}],['80 % ab Ende 2029',{F0:40,F1:60,Fm:70,F2:80,half:0}]];
// Abschaltbare Mechanismen: Gruppe -> Kennung und die Werte, die das Modell im ausgeschalteten Zustand erhält.
const SWITCH={
 'Rechenleistung':{key:'comp',off:{C0:1}},
 'Konsum und Nachfrage':{key:'cons',off:{mult:0,phi:0}},
 'Löhne':{key:'wage',off:{prem:0}},
 'Politische Reaktion':{key:'pol',off:{pol:0}},
 'Haushaltsgrenze':{key:'limit',off:{defmax:1e9}},
 'Roboter':{key:'rob',off:{Cr0:0}},
 'Demografie':{key:'demo',off:{demog:0,vac:0}},
 'Staatsfonds':{key:'fund',off:{fin:0}},
 'Exportwettbewerb':{key:'exp',off:{elast:0}},
};
function defaultParams(){const p={U0:.03};for(const [,items] of CTL)for(const [id,,,,,def,unit] of items)p[id]=unit==='%'?def/100:def;return p;}
if(typeof module!=='undefined')module.exports={CTL,PRESETS,SWITCH,defaultParams};
