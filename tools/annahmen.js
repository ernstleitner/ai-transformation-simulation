// SPDX-License-Identifier: AGPL-3.0-or-later
// Erzeugt docs/ANNAHMEN.md aus js/config.js, damit Liste und Rechner nie auseinanderlaufen.
const { CTL } = require('../js/config.js');

const S = 'Setzung';
const SZ = 'Szenario';
const G = 'Aus dem Gedächtnis, nicht geprüft';
// Herkunft je Regler: [Status, Begründung]
const SRC = {
  F0: [SZ, 'Vorgabe des Szenarios: Anteil der Denkarbeit, den KI Ende 2026 technisch leisten kann.'],
  F1: [SZ, 'Vorgabe des Szenarios.'],
  Fm: [SZ, 'Vorgabe des Szenarios.'],
  F2: [SZ, 'Folgt aus der Halbierung der Lücke ab Ende 2028.'],
  half: [SZ, 'Vorgabe des Szenarios: asymptotische Annäherung an 100 %.'],
  tauP: [S, 'Angelehnt an frühere Technologien (Cloud rund 6 Jahre), verkürzt, weil KI den Umbau teils selbst leistet. Für Österreich wegen vieler kleiner Betriebe etwas länger.'],
  tauR: [S, 'Haftung und Zulassung in Medizin, Recht und Finanzen.'],
  tauO: [S, 'Dienstrecht und politische Abläufe.'],
  law: [S, 'Kündigungsschutz in Österreich schwächer als in Deutschland, stärker als in den USA.'],
  sigma: [S, 'Keine empirische Grundlage.'],
  C0: ['Überschlag', 'Weltweit verarbeitete Tokens im Verhältnis zum Bedarf für alle Denkarbeit. Um etwa den Faktor zehn unsicher.'],
  g: [S, 'Fasst Zubau an Rechenzentren und Effizienzgewinne zusammen.'],
  r: [S, 'Keine empirische Grundlage.'],
  rho: [S, 'Keine empirische Grundlage.'],
  q: [G, 'Nettoersatzrate des Arbeitslosengeldes in Österreich.'],
  phi: [S, 'Keine empirische Grundlage.'],
  sav: [S, 'Keine empirische Grundlage.'],
  resp: [S, 'Preissenkungen nützen nur Haushalten mit Einkommen, und diese geben den Gewinn nur teilweise aus. Entscheidet, ob eine Konsumlücke entsteht.'],
  mult: [S, 'Üblicher Bereich für Multiplikatoren liegt etwa zwischen 0,5 und 1,5.'],
  prem: [S, 'Durchschnittliche Überzahlung über Kollektivvertrag, nicht recherchiert.'],
  afull: [S, 'Keine empirische Grundlage.'],
  theta: [S, 'Sozialpartnerschaft und starke Arbeitnehmervertretung reagieren früh.'],
  pol: [S, 'Keine empirische Grundlage.'],
  abg: [G, 'Steuer- und Abgabenkeil auf Arbeit laut OECD.'],
  pass: [S, 'Hängt vom Wettbewerb ab.'],
  dom: [S, 'Offen, ob die Gewinne bei ausländischen KI-Anbietern oder bei inländischen Anwendern anfallen.'],
  tax: [S, 'Zwischen Körperschaftsteuer (23 %) und Gesamtbelastung ausgeschütteter Gewinne (rund 44 %).'],
  defmax: [S, 'Das Defizit lag zuletzt über der 3-%-Grenze, ein EU-Defizitverfahren läuft.'],
  trend: [G, 'Etwa das geschätzte Potenzialwachstum.'],
  beta: [S, 'Die einflussreichste Annahme im Finanzteil. Deutlich vorsichtiger als Modelle wie GATE von Epoch AI.'],
  zins: [G, 'Rendite der Bundesanleihen abzüglich Inflation.'],
  R0: [S, 'Keine empirische Grundlage.'],
  hr: [S, 'Bestimmt zusammen mit dem Ausbau der Produktion die Arbeitslosigkeit nach 2035.'],
  Cr0: [S, 'Keine empirische Grundlage.'],
  gr: [S, 'Langsamer als Rechenleistung, weil Fabriken und Lieferketten nötig sind.'],
  tr: [S, 'Keine empirische Grundlage.'],
  eadvR: [S, 'Keine empirische Grundlage.'],
  demog: [G, 'Bevölkerungsprognose für das Erwerbsalter.'],
  vac: [G, 'Offene-Stellen-Erhebung.'],
  fin: [S, 'Frei wählbare politische Entscheidung.'],
  fyears: [S, 'Frei wählbare politische Entscheidung.'],
  fbase: [S, 'Langfristige reale Rendite eines breiten Aktienfonds.'],
  fextra: [S, 'Null, wenn die Kurse den Erfolg der KI-Firmen beim Kauf schon enthalten.'],
  fpay: [S, 'Frei wählbare politische Entscheidung.'],
  fspeed: [S, 'Keine empirische Grundlage.'],
  eadv: [S, 'Überschlag: 30 % Anteil der Denkarbeit an den Kosten mal 70 % Ersparnis.'],
  elast: [S, 'Übliche Schätzungen liegen etwa zwischen 1 und 2.'],
  eshare: [G, 'Inländische Wertschöpfung in den Exporten.'],
  egive: [S, 'Keine empirische Grundlage.'],
};

const nf = (v) => String(v).replace('.', ',');
const unit = { '%': ' %', J: ' Jahre', H: ' Jahre', '': '' };
const out = [];
out.push('# Annahmen', '');
out.push('Diese Liste wird mit `npm run annahmen` aus `js/config.js` erzeugt. Die Spalte „Status“ sagt, worauf ein Ausgangswert beruht:', '');
out.push('- **Szenario:** Vorgabe des untersuchten Szenarios, keine Schätzung.');
out.push('- **Setzung:** Vom Modell gewählt, ohne belastbare empirische Grundlage.');
out.push('- **Überschlag:** Grob hergeleitet, mit großer Unsicherheit.');
out.push('- **Aus dem Gedächtnis, nicht geprüft:** Bekannte Größenordnung, die noch gegen die Originalquelle zu prüfen ist.', '');
out.push('Kein Ausgangswert ist eine geprüfte amtliche Zahl. Wer einen Wert belegen oder verbessern kann, ist eingeladen, das beizutragen.', '');
for (const [group, items] of CTL) {
  out.push(`## ${group}`, '', '| Regler | Kennung | Ausgangswert | Status | Begründung |', '|---|---|---|---|---|');
  for (const [id, label, , , , def, u] of items) {
    const src = SRC[id];
    if (!src) throw new Error('Keine Herkunft für ' + id);
    out.push(`| ${label} | \`${id}\` | ${nf(def)}${def === 1 && unit[u] === ' Jahre' ? ' Jahr' : unit[u]} | ${src[0]} | ${src[1]} |`);
  }
  out.push('');
}
out.push('## Feste Annahmen im Modell', '', '| Annahme | Wert | Status | Begründung |', '|---|---|---|---|');
const fixed = [
  ['Anteil der Erwerbstätigen mit überwiegend Denkarbeit', '55 %', 'Aus Suchergebnissen berechnet', 'Akademische Berufe, Techniker und Bürokräfte laut Mikrozensus 2025 (Statistik Austria), dazu rund 5 % Führungskräfte als Schätzung. Nicht gegen die Originaltabelle geprüft.'],
  ['Lohnquote', '58 % des BIP', 'Aus Suchergebnissen berechnet', 'Arbeitnehmerentgelte laut WIFO, BIP aus dem Gedächtnis, hochgerechnet auf alle Erwerbstätigen einschließlich Selbständiger.'],
  ['Anfang 2027 bereits ersetzte Denkarbeit', '3 %', S, 'Keine empirische Grundlage.'],
  ['Anteile der Sektoren an der Denkarbeit', '40 % Privatwirtschaft, 35 % regulierte Branchen, 25 % öffentlicher Sektor', S, 'Nicht an Österreich angepasst.'],
  ['Anteile der Bereiche an der körperlichen Arbeit', '35 % Fabrik und Logistik, 35 % Bau und Handwerk, 30 % Pflege und persönliche Dienste', S, 'Nicht an Österreich angepasst.'],
  ['Verzögerung der Roboter nach Bereich', 'einfach, doppelt, dreifach', S, 'Keine empirische Grundlage.'],
  ['Verzögerung des Exportverlusts', '3 Jahre', S, 'Keine empirische Grundlage.'],
  ['Verzögerung der Lohnanpassung', '4 Jahre', S, 'Bestehende Verträge laufen weiter.'],
  ['Stellenverlust je Prozent BIP-Verlust', '0,5 %', S, 'Angelehnt an das Okunsche Gesetz.'],
  ['Untergrenze der Nachfragebremse', '0,2', S, 'Verhindert, dass die Umstellung ganz stehen bleibt.'],
  ['Unbesetzte Stellen höchstens', '10 % der Erwerbstätigen', S, 'Technische Untergrenze.'],
];
for (const f of fixed) out.push(`| ${f.join(' | ')} |`);
out.push('');
process.stdout.write(out.join('\n'));
