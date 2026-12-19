// Daten des Prototyps (19.12.2026). Spaeter aus semester.json und Lores .tex gebaut.
var GEBIETE = {
  1: { name: "Variable", frage: "Wie spricht man über alle Zahlen auf einmal?", f: "gV" },
  2: { name: "Zahl", frage: "Was ist eine Zahl, und wie schreibt man sie?", f: "gD" },
  3: { name: "Teilbarkeit", frage: "Was passiert, wenn man teilt?", f: "gT" },
  4: { name: "Lösbarkeit", frage: "Wann hat eine Gleichung eine Lösung?", f: "gL" },
  5: { name: "Abgeschlossenheit", frage: "Wie baut man neue Zahlen?", f: "gE" },
  6: { name: "Unendlichkeit", frage: "Was hört nie auf?", f: "gU" },
};
// Kuerzel: [Name, Leitfrage, [Etappen: Farbe, Titel]]
var W = {
  "1.1": ["Buchstabenweg", "Wozu Buchstaben, und warum ist das so schwer?", [["aktion","Was leistet die Algebra?"],["zugang","Woher die Buchstaben kommen"],["didaktik","Stolpersteine beim Übergang"],["fach","Was ist eine Variable?"]]],
  "1.2": ["Hölzchenweg", "Wie viele Hölzchen hat die 100. Figur?", [["zugang","Das Bild strukturieren"],["fach","Rückblick und Systematik"],["aktion","Ohne Bild zum Term"],["beweis","Wie sicher ist der Term?"]]],
  "1.3": ["Formelpfad", "Wie funktioniert die Sprache der Algebra?", [["fach","Was ist ein Term?"],["zugang","Ein Term, viele Bedeutungen"],["aktion","Umformen begründen"],["didaktik","Wie lernt man die Formelsprache?"]]],
  "1.G": ["Zahlendreiecke", "Gibt es zu jeder Folge einen Term?", [["zugang","Wie viele Stücke?"],["fach","Das Dreieck, schräg gelesen"],["beweis","Vom Rand zum Term"],["aktion","Pyramiden und Kreise"]]],
  "2.1": ["Zählpfad", "Was ist eigentlich eine Zahl?", [["zugang","Was ist eine natürliche Zahl?"],["fach","Das Fundament"],["aktion","Was leisten die vier Regeln?"],["didaktik","Wofür Zahlen gebraucht werden"]]],
  "2.2": ["Stellenwertweg", "Warum schreiben wir Zahlen so?", [["fach","Wie schreibt man grosse Zahlen?"],["zugang","Warum gerade zehn?"],["aktion","Umrechnen"],["beweis","Mit Stellenwerten begründen"]]],
  "2.3": ["Potenzweg", "Was soll 2⁻³ bedeuten?", [["zugang","Potenzen und Stellenwerte"],["beweis","Warum gelten die Potenzgesetze?"],["fach","Hoch null, hoch minus"],["beweis","Brüche im Exponenten"]]],
  "2.G": ["Dominograt", "Gilt es für alle n?", [["fach","Warum fallen alle?"],["zugang","Was kommt dazu?"],["beweis","Teilbar für jedes n?"],["aktion","Ab wann?"]]],
  "3.1": ["Quersummensteig", "Warum funktioniert die Quersummenregel?", [["fach","Die Regeln aus der Schule"],["zugang","Zeigen, dass die Regeln stimmen"],["beweis","Neue Regeln finden"],["aktion","Mit den Regeln begründen"]]],
  "3.2": ["Euklidpfad", "Was haben zwei Zahlen gemeinsam?", [["fach","ggT, kgV und Primzahlen"],["aktion","Ein Weg ohne Zerlegen"],["beweis","Warum der Algorithmus aufgeht"],["zugang","Wenn es nie aufhört"]]],
  "3.3": ["Kalenderrunde", "Was bleibt übrig?", [["zugang","Welcher Wochentag?"],["fach","Kongruenz: gleicher Rest"],["beweis","Darf man das?"],["aktion","Rechnen in der Modulo-Welt"]]],
  "3.G": ["Geheimweg", "Wie verschlüsselt man sicher?", [["aktion","Caesar knacken"],["beweis","Vom Addieren zum Multiplizieren"],["zugang","Der öffentliche Schlüssel"],["aktion","RSA an kleinen Zahlen"]]],
  "4.1": ["Schachtelpfad", "Wie findet man das Unbekannte?", [["zugang","Was heisst die Gleichung?"],["aktion","Was darf ich tun?"],["beweis","Warum darf ich das, und wo nicht?"],["fach","Wie komme ich hin?"]]],
  "4.2": ["Doppelweg", "Zwei Bedingungen, zwei Unbekannte: Wie findet man beide?", [["fach","Ein Rätsel, viele Wege"],["zugang","Das Bild: zwei Geraden"],["aktion","Drei Verfahren, eine Idee"],["beweis","Warum darf man addieren?"]]],
  "4.3": ["Quadratrunde", "Was tun, wenn x im Quadrat steht?", [["aktion","Welche sind leicht?"],["zugang","Der Haken ohne Ecke"],["beweis","Ergänzen als Algorithmus"],["aktion","Welcher Weg passt?"]]],
  "4.G": ["Cardanos Pass", "Gibt es eine Formel für jede Gleichung?", [["aktion","Ein Wettstreit um x³"],["zugang","Der Würfel ohne Ecke"],["beweis","Von drei auf zwei"],["didaktik","Wenn die Formel durch Unmögliches geht"]]],
  "5.1": ["Baustellenweg", "Wie baut man neue Zahlen?", [["beweis","Ich erfinde eine Zahl"],["fach","Paare als Pfeile"],["beweis","Egal welcher Pfeil?"],["didaktik","Zwei Wege, ein Bau"]]],
  "5.2": ["Minusschlaufe", "Warum ist Minus mal Minus Plus?", [["zugang","Schulden abgeben: Konto, Pfeil, Muster"],["fach","Was ist minus drei, und was heisst «kleiner»?"],["beweis","Minus mal Minus: Warum Plus?"],["aktion","Mit Vorzeichen rechnen"]]],
  "5.3": ["Bruchsteig", "Warum rechnet man mit Brüchen so?", [["fach","Was ist ein Bruch?"],["zugang","Plus: Päckchen und Rechtecke"],["zugang","Mal: Anteil vom Anteil"],["beweis","Geteilt: Messen und Kehrwert"]]],
  "5.G": ["Zirkelgrat", "Was kann man mit Zirkel und Lineal bauen?", [["fach","Was heisst konstruieren?"],["zugang","Konstruieren heisst rechnen"],["beweis","Warum nur Quadratwurzeln?"],["zugang","Türme aus Wurzeln"]]],
  "6.1": ["Periodenrunde", "Was ist ein unendlicher Dezimalbruch?", [["aktion","Dividieren und sortieren"],["zugang","Der Rest entscheidet"],["beweis","Am Nenner erkennen"],["didaktik","Fehlt da nicht etwas? 0,9̄ = 1"]]],
  "6.2": ["Wurzelpfad", "Ist √2 ein Bruch?", [["zugang","Wie lang ist die Diagonale?"],["beweis","√2 ist kein Bruch"],["aktion","√2 annähern"],["fach","Die Lücke füllen"]]],
  "6.3": ["Höhenweg", "Wie viele Zahlen gibt es?", [["zugang","Ein Hotel mit unendlich vielen Zimmern"],["fach","Was heisst gleich viel?"],["beweis","Ganze Zahlen und Brüche abzählen"],["beweis","Das Diagonalverfahren"]]],
  "6.G": ["Primzahlgrat", "Wie viele Primzahlen gibt es, und wo stehen sie?", [["aktion","Gibt es eine Primzahlformel?"],["beweis","Mehr als jede Anzahl, länger als jede Lücke"],["zugang","Wie Gauss: zählen und vermuten"],["didaktik","Bewiesen, widerlegt, vermutet"]]],
};
// Fahrplan FS27 (ZAHL-UND-VARIABLE-AUFBAU.md §8)
var WOCHEN = [
  { nr: 1, von: "2027-03-01", bis: "2027-03-05", w: ["1.1", "1.2"] },
  { nr: 2, von: "2027-03-08", bis: "2027-03-12", w: ["1.3", "2.1"] },
  { nr: 3, von: "2027-03-15", bis: "2027-03-19", w: ["2.2", "2.3"] },
  { nr: 4, von: "2027-03-22", bis: "2027-03-26", w: ["3.1", "3.2"], hinweis: "Fr 26.3. Karfreitag: Die Freitagsgruppe kann am Mo 22.3. kommen." },
  { nr: "Ostern", von: "2027-03-27", bis: "2027-04-11", w: [], hinweis: "Osterpause bis So 11. April. Gute Zeit, um aufzuholen." },
  { nr: 5, von: "2027-04-12", bis: "2027-04-16", w: ["3.3", "gipfel:A"] },
  { nr: 6, von: "2027-04-19", bis: "2027-04-23", w: ["wdh:A"], hinweis: "Prüfung A in der Übung: Freitagsgruppe Fr 23.4." },
  { nr: 7, von: "2027-04-26", bis: "2027-04-30", w: ["4.1", "4.2"], hinweis: "Prüfung A in der Übung: Montagsgruppen Mo 26.4." },
  { nr: 8, von: "2027-05-03", bis: "2027-05-07", w: ["4.3", "5.1"] },
  { nr: 9, von: "2027-05-10", bis: "2027-05-14", w: ["5.2", "5.3"] },
  { nr: 10, von: "2027-05-17", bis: "2027-05-21", w: ["6.1", "6.2"], hinweis: "Mo 17.5. Pfingstmontag: Die Montagsgruppen können am Fr 21.5. kommen." },
  { nr: 11, von: "2027-05-24", bis: "2027-05-28", w: ["6.3", "gipfel:B"] },
  { nr: 12, von: "2027-05-31", bis: "2027-06-04", w: ["wdh:B"], hinweis: "Danach Prüfung B als Kollektivprüfung." },
];

var KOPF = {
"1.1": {
"faden": "Wozu braucht man Buchstaben in der Mathematik? In Etappe [[aktion:1]] erleben Sie an einem Zahlentrick, einer Formel und einem Rätsel, was Terme leisten. Selbstverständlich war das nicht immer: In Etappe [[zugang:2]] sehen Sie, wie die Zeichensprache über Jahrhunderte gewachsen ist. Was die Menschheit lange gebraucht hat, fällt auch Lernenden schwer. Wo und warum sie stolpern, untersuchen Sie in Etappe [[didaktik:3]]. Ein Grund ist das Wort «Variable» selbst. Was es bedeutet, klären Sie in Etappe [[fach:4]].",
"ziele": [
[
"aktion",
"an Beispielen zeigen, was Terme leisten."
],
[
"zugang",
"Gleichungen in alten Schreibweisen lesen und erzählen, wie die Zeichensprache entstanden ist."
],
[
"didaktik",
"erklären, wo und warum Lernende beim Übergang zur Algebra stolpern."
],
[
"fach",
"sagen, was eine Variable ist, und die drei Variablenaspekte unterscheiden."
],
[
"weg",
"eine Lernumgebung auf Stolpersteine und Variablenaspekte hin untersuchen."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Gleichheit",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": ""
},
{
"farbe": "didaktik",
"name": "Aspekte",
"art": "Didaktik",
"wo": "Etappe 4",
"bekannt": ""
}
],
"orte": "Variable, Term",
"abst": [
"Warum eigentlich x?"
],
"abstAn": 2
},
"1.2": {
"faden": "In Etappe [[zugang:1]] gliedern Sie die Figur und lesen daraus Terme. In Etappe [[fach:2]] bauen Sie Vieleckszahlen aus Dreieckszahlen und gewinnen Summenformeln. Ohne Gliederung finden Sie in Etappe [[aktion:3]] einen Term über die Differenzen. Ist er sicher? In Etappe [[beweis:4]] beweisen Sie den kleinen Gauss auf drei Arten.",
"ziele": [
[
"zugang",
"fremde Terme an einer Figur deuten und Gliederungen als gleichwertige Terme lesen."
],
[
"fach",
"Vieleckszahlen rekursiv und direkt beschreiben, Summenformeln aus Dreiecken gewinnen."
],
[
"aktion",
"über die Differenzen einen Term zu einer Folge finden, wenn die 1. oder die 2. Differenz konstant ist, und die Differenzen am Punktmuster deuten."
],
[
"beweis",
"erklären, warum endlich viele Werte keinen Term festlegen, eine Summenformel auf verschiedene Arten beweisen und die Beweistypen unterscheiden."
],
[
"weg",
"an einer Schulbuchseite untersuchen, wie Lernende gliedern und mit Skizzen begründen, und die Begründungen nach ihrer Art einordnen."
]
],
"ausr": [
{
"farbe": "zugang",
"name": "Punktmuster",
"art": "Darstellung",
"wo": "Etappe 2",
"bekannt": "Grundjahr"
},
{
"farbe": "didaktik",
"name": "Multiple Lösungswege",
"art": "didaktisches Prinzip",
"wo": "Etappe 1",
"bekannt": ""
},
{
"farbe": "beweis",
"name": "Generisches Beispiel",
"art": "Beweistyp",
"wo": "Etappe 4",
"bekannt": ""
},
{
"farbe": "beweis",
"name": "Ikonischer Beweis",
"art": "Beweistyp",
"wo": "Etappe 4",
"bekannt": ""
}
],
"orte": "Folge, Variable, Term",
"abst": [
"Pascal"
],
"abstAn": 2
},
"1.3": {
"faden": "In Etappe [[fach:1]] bauen Sie Terme nach einer Regel auf und lesen ihren Bauplan. In Etappe [[zugang:2]] prüfen Sie, was zu einem Term passt, in Etappe [[aktion:3]] begründen Sie Umformungen und erklären typische Fehler. Wie Lernende diese Sprache lernen, sehen Sie in Etappe [[didaktik:4]].",
"ziele": [
[
"fach",
"einen Term nach seinem Bauplan lesen und Gleichwertigkeit prüfen."
],
[
"zugang",
"prüfen, was zu einem Term passt, und Darstellungswechsel anregen."
],
[
"aktion",
"Umformungen mit Rechengesetzen und am Bild begründen und typische Fehler erklären."
],
[
"didaktik",
"an Aufgaben die Phasen beim Lernen der Formelsprache erkennen und Übungen beurteilen."
],
[
"weg",
"zwei Schulbuchmodelle für Termumformungen beurteilen."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Gleichheit",
"art": "Idee",
"wo": "Etappe 1",
"bekannt": "1.1, Etappe 3"
},
{
"farbe": "fach",
"name": "Strukturblick",
"art": "Idee",
"wo": "Etappe 1",
"bekannt": ""
},
{
"farbe": "zugang",
"name": "Rechteckmodell, Malkreuz",
"art": "Darstellung",
"wo": "Etappe 3",
"bekannt": ""
},
{
"farbe": "beweis",
"name": "Gegenbeispiel",
"art": "Beweistyp",
"wo": "Etappe 1",
"bekannt": ""
},
{
"farbe": "beweis",
"name": "Ikonischer Beweis",
"art": "Beweistyp",
"wo": "Etappe 3",
"bekannt": "1.2, Etappe 4"
},
{
"farbe": "didaktik",
"name": "Darstellungswechsel",
"art": "didaktisches Prinzip",
"wo": "Etappe 2",
"bekannt": "MA01.03 (EIS)"
},
{
"farbe": "didaktik",
"name": "Intelligentes Üben",
"art": "didaktisches Prinzip",
"wo": "Etappe 4",
"bekannt": "MA01.03"
}
],
"orte": "Term",
"abst": [
"Und im Raum?"
],
"abstAn": 3
},
"1.G": {
"faden": "Gibt es zu jeder Folge einen Term? In Etappe [[zugang:1]] zerschneiden Sie einen Kreis mit Sehnen, zählen die Stücke und prüfen Ihre Vermutung mit dem Differenzenschema. Dabei stossen Sie auf das Pascalsche Dreieck. In Etappe [[fach:2]] finden Sie dort die einfachsten Folgen mit konstanter Differenz. Aus ihnen bauen Sie in Etappe [[beweis:3]] jede solche Folge samt Term und beweisen, dass das immer geht. In Etappe [[aktion:4]] wenden Sie das an Pyramiden und an der Kreisfolge an und beantworten die Leitfrage.",
"ziele": [
[
"zugang",
"eine Vermutung zu einer Folge mit dem Differenzenschema prüfen."
],
[
"fach",
"im Pascalschen Dreieck Folgen mit konstanter Differenz finden und benennen."
],
[
"beweis",
"den Term einer Folge aus dem Rand ihres Schemas bauen und das begründen."
],
[
"aktion",
"mit dem Rand Terme herleiten und sagen, wann es einen Polynomterm gibt."
],
[
"weg",
"in einer Zahlenmauer das Pascalsche Dreieck und das Verfahren wiederfinden."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Permanenz",
"art": "Idee",
"wo": "Etappe 2",
"bekannt": "2.3, Etappe 3"
},
{
"farbe": "beweis",
"name": "Gegenbeispiel",
"art": "Beweistyp",
"wo": "Etappe 1",
"bekannt": "1.3, Etappe 1"
},
{
"farbe": "beweis",
"name": "Vollständige Induktion",
"art": "Beweistyp",
"wo": "Etappe 3",
"bekannt": "2.1, Etappe 3"
}
],
"orte": "Folge, Term",
"abst": [],
"abstAn": null
},
"2.1": {
"faden": "Was ist eigentlich eine Zahl? In Etappe [[zugang:1]] vergleichen Sie Bilder für die natürlichen Zahlen und merken, wie schwer die Frage ist. Statt zu sagen, was eine Zahl ist, legt man fest, wie die Zahlen gebaut sind: In Etappe [[fach:2]] lernen Sie dieses Fundament kennen, die Peano-Axiome. Braucht es alle vier Regeln, und genügen sie? Das klären Sie in Etappe [[aktion:3]] und rechnen mit ihnen. In Etappe [[didaktik:4]] fragen Sie, wofür Zahlen gebraucht werden, auch im Unterricht.",
"ziele": [
[
"zugang",
"Bilder für die natürlichen Zahlen vergleichen und prüfen, welche passen."
],
[
"fach",
"jedes Peano-Axiom erklären und ein Modell nennen, das es verletzt."
],
[
"aktion",
"zeigen, dass keines der Axiome überflüssig ist, und mit ihnen begründet rechnen."
],
[
"didaktik",
"Zahlaspekte unterscheiden und ihren Platz im Unterricht beurteilen."
],
[
"weg",
"in einer Schulbuchseite unterscheiden, was begründet und was abgemacht wird."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Axiome",
"art": "Idee",
"wo": "Etappe 2",
"bekannt": ""
},
{
"farbe": "zugang",
"name": "Zahlenstrahl",
"art": "Darstellung",
"wo": "Etappe 1",
"bekannt": ""
},
{
"farbe": "beweis",
"name": "Gegenbeispiel",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "1.3, Etappe 1"
},
{
"farbe": "beweis",
"name": "Vollständige Induktion",
"art": "Beweistyp",
"wo": "Etappe 3",
"bekannt": ""
},
{
"farbe": "didaktik",
"name": "Aspekte",
"art": "Didaktik",
"wo": "Etappe 4",
"bekannt": "1.1, Etappe 4"
}
],
"orte": "Natürliche Zahl",
"abst": [],
"abstAn": null
},
"2.2": {
"faden": "Warum schreiben wir Zahlen so? In Etappe [[fach:1]] klären Sie, was ein Stellenwertsystem ist. Muss es die Zehn sein? In Etappe [[zugang:2]] bündeln Sie auch mit fünf als Basis. Wer mehrere Basen kennt, will umrechnen: In Etappe [[aktion:3]] verstehen Sie, warum das Restverfahren funktioniert. In Etappe [[beweis:4]] beweisen Sie, dass jede Zahl in jeder Basis genau eine Darstellung hat.",
"ziele": [
[
"fach",
"sagen, was ein Stellenwertsystem ausmacht, es von additiven Zahlschriften unterscheiden und erklären, wozu es die Null braucht."
],
[
"zugang",
"an der Stellenwerttafel in jeder Basis bündeln und entbündeln."
],
[
"aktion",
"das Restverfahren als Algorithmus begründen und umrechnen."
],
[
"beweis",
"die eindeutige Darstellung beweisen und Ziffernmuster begründen."
],
[
"weg",
"an einer Lernumgebung zeigen, welche Eigenschaften des Stellenwerts sie nutzt und wo der Zehnerübergang Mühe macht."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Algorithmus",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": ""
},
{
"farbe": "zugang",
"name": "Stellenwerttafel",
"art": "Darstellung",
"wo": "Etappe 2",
"bekannt": ""
},
{
"farbe": "aktion",
"name": "Teilen mit Rest",
"art": "Verfahren",
"wo": "Etappe 3",
"bekannt": "Grundjahr"
},
{
"farbe": "didaktik",
"name": "Operatives Prinzip",
"art": "didaktisches Prinzip",
"wo": "Etappe 4",
"bekannt": "MA01.01 \\& MA01.03"
}
],
"orte": "Natürliche Zahl",
"abst": [
"Geschichte der Null"
],
"abstAn": 1
},
"2.3": {
"faden": "Was soll 2⁻³ bedeuten? In Etappe [[zugang:1]] schreiben Sie Stellenwerte und grosse Zahlen als Potenzen. Mit dieser Kurzschrift rechnet man nach festen Gesetzen: In Etappe [[beweis:2]] beweisen Sie die Potenzgesetze für natürliche Exponenten. Für 2⁻³ reichen sie nicht, solche Potenzen muss man erst festlegen. In Etappe [[fach:3]] legen Sie Exponent 0 und negative Exponenten fest und beweisen, dass die Gesetze weiter gelten. In Etappe [[beweis:4]] kommen Brüche dazu, und ein Ausblick führt bis 2^2.",
"ziele": [
[
"zugang",
"Stellenwerte und grosse Zahlen mit Potenzen darstellen und vergleichen."
],
[
"beweis",
"begründen, warum die Potenzgesetze gelten, und typische Fehler damit erklären."
],
[
"fach",
"festlegen, was a^0 und a^-n bedeuten, erklären, warum gerade so, und beweisen, dass die Potenzgesetze weiter gelten."
],
[
"beweis",
"festlegen, was Brüche im Exponenten bedeuten, und begründen, warum das nur für positive Basen wohldefiniert ist."
],
[
"weg",
"eine Lernumgebung daraufhin untersuchen, ob sie Festlegungen als Festlegungen zeigt."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Permanenz",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": ""
},
{
"farbe": "zugang",
"name": "Stellenwerttafel",
"art": "Darstellung",
"wo": "Etappe 1",
"bekannt": "2.2, Etappe 2"
},
{
"farbe": "fach",
"name": "Wohldefiniertheit",
"art": "Idee",
"wo": "Etappe 4",
"bekannt": ""
},
{
"farbe": "zugang",
"name": "Permanenzreihe",
"art": "Darstellung",
"wo": "Etappe 3",
"bekannt": ""
},
{
"farbe": "fach",
"name": "Gleichheit",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": "1.1, Etappe 3"
}
],
"orte": "Potenz",
"abst": [
"Welcher Exponent?"
],
"abstAn": 4
},
"2.G": {
"faden": "Drei Behauptungen über n^3 stimmen in allen Beispielen, oder fast. In Etappe [[fach:1]] wird aus fallenden Dominosteinen ein Beweisverfahren. Damit beweisen Sie in Etappe [[zugang:2]] eine Summe, in Etappe [[beweis:3]] eine Teilbarkeit und in Etappe [[aktion:4]] eine Ungleichung, die erst ab einem bestimmten n gilt.",
"ziele": [
[
"fach",
"an Dominoreihen und mit P4 erklären, warum Anfang und Schritt für alle n n_0 genügen."
],
[
"zugang",
"Summenformeln mit Induktion beweisen und zeigen, dass ohne Anfang kein Beweis steht."
],
[
"beweis",
"eine Teilbarkeit mit Induktion beweisen und sie mit Resten und mit einem Term vergleichen."
],
[
"aktion",
"Ungleichungen abschätzen, den Anfang begründet wählen und einen falschen Schritt finden."
],
[
"weg",
"eine «immer»-Aussage wie Lernende begründen und einordnen, ob das ein Beweis ist."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Axiome",
"art": "Idee",
"wo": "Etappe 1",
"bekannt": "2.1, Etappe 2"
},
{
"farbe": "fach",
"name": "Rest",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": "3.3, Etappe 1"
},
{
"farbe": "fach",
"name": "Strukturblick",
"art": "Idee",
"wo": "Etappe 2 \\& 3",
"bekannt": "1.3, Etappe 1"
},
{
"farbe": "zugang",
"name": "Punktmuster",
"art": "Darstellung",
"wo": "Etappe 2",
"bekannt": "1.2, Etappe 2"
},
{
"farbe": "beweis",
"name": "Ikonischer Beweis",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "1.2, Etappe 4"
},
{
"farbe": "beweis",
"name": "Vollständige Induktion",
"art": "Beweistyp",
"wo": "Etappe 1",
"bekannt": "2.1, Etappe 3"
},
{
"farbe": "beweis",
"name": "Generisches Beispiel",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "1.2, Etappe 4"
}
],
"orte": "Natürliche Zahl, Term, Kongruenz",
"abst": [
"Stärker leichter"
],
"abstAn": 4
},
"3.1": {
"faden": "Warum funktioniert die Quersummenregel? In Etappe [[fach:1]] frischen Sie die Teilbarkeitsregeln auf und fragen, ob sie immer stimmen. In Etappe [[zugang:2]] zeigen Sie es: Sie bündeln Zahlen in Säckchen und sehen daran, warum die Regeln gelten. Die Idee lässt sich übertragen: In Etappe [[beweis:3]] finden Sie Regeln für 11 und weitere Teiler. In Etappe [[aktion:4]] prüfen Sie damit zusammengesetzte Teiler und Aussagen über Zahlen aus Ziffern.",
"ziele": [
[
"fach",
"Teilbarkeitsregeln anwenden und prüfen, ob eine Regel immer stimmt."
],
[
"zugang",
"zeigen, dass eine Teilbarkeitsregel stimmt, und dabei Darstellungen vergleichen."
],
[
"beweis",
"für weitere Teiler Regeln finden und begründen."
],
[
"aktion",
"zusammengesetzte Teiler prüfen und Aussagen über Zahlen aus Ziffern beweisen oder widerlegen."
],
[
"weg",
"in einer Lernumgebung prüfen, ob Lernende eine Regel nur beschreiben oder auch begründen."
]
],
"ausr": [
{
"farbe": "beweis",
"name": "Gegenbeispiel",
"art": "Beweistyp",
"wo": "Etappe 1",
"bekannt": "1.3, Etappe 1"
},
{
"farbe": "beweis",
"name": "Satz und Umkehrung",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "Grundjahr"
},
{
"farbe": "beweis",
"name": "Generisches Beispiel",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "1.2, Etappe 4"
},
{
"farbe": "beweis",
"name": "Ikonischer Beweis",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "1.2, Etappe 4"
},
{
"farbe": "didaktik",
"name": "Darstellungswechsel",
"art": "didaktisches Prinzip",
"wo": "Etappe 2",
"bekannt": "1.3, Etappe 2"
},
{
"farbe": "didaktik",
"name": "Multiple Lösungswege",
"art": "didaktisches Prinzip",
"wo": "Etappe 4",
"bekannt": "1.2, Etappe 1"
}
],
"orte": "Teilbarkeit, Natürliche Zahl",
"abst": [],
"abstAn": 2
},
"3.2": {
"faden": "Was haben zwei Zahlen gemeinsam? In Etappe [[fach:1]] lesen Sie gemeinsame Teiler und Vielfache aus den Primzahlen ab. Bei grossen Zahlen findet man sie kaum. In Etappe [[aktion:2]] zeigt ein Rechteck einen Weg ohne Zerlegen, den euklidischen Algorithmus. Warum er immer anhält, beweisen Sie in Etappe [[beweis:3]]. In Etappe [[zugang:4]] erleben die Pythagoreer, dass er bei Strecken nie aufhört.",
"ziele": [
[
"fach",
"ggT und kgV aus Teilermengen und Primfaktoren begründet bestimmen."
],
[
"aktion",
"den euklidischen Algorithmus deuten und mit dem Zerlegen vergleichen."
],
[
"beweis",
"den euklidischen Algorithmus begründen und rückwärts lesen."
],
[
"zugang",
"begründen, dass die Wechselwegnahme bei Seite und Diagonale nie aufhört."
],
[
"weg",
"an einer Lernumgebung Darstellungen von ggT und kgV vergleichen."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Algorithmus",
"art": "Idee",
"wo": "Etappe 2",
"bekannt": "2.2, Etappe 3"
},
{
"farbe": "zugang",
"name": "Rechteckmodell, Malkreuz",
"art": "Darstellung",
"wo": "Etappe 2",
"bekannt": "1.3, Etappe 3"
},
{
"farbe": "beweis",
"name": "Widerspruchsbeweis",
"art": "Beweistyp",
"wo": "Etappe 4",
"bekannt": "Grundjahr"
},
{
"farbe": "didaktik",
"name": "Darstellungswechsel",
"art": "didaktisches Prinzip",
"wo": "Etappe 2",
"bekannt": "1.3, Etappe 2"
},
{
"farbe": "aktion",
"name": "Euklidischer Algorithmus",
"art": "Verfahren",
"wo": "Etappe 2",
"bekannt": "Grundjahr"
},
{
"farbe": "aktion",
"name": "Teilen mit Rest",
"art": "Verfahren",
"wo": "Etappe 3",
"bekannt": "2.2, Etappe 3"
}
],
"orte": "Primzahl, Teilbarkeit",
"abst": [],
"abstAn": null
},
"3.3": {
"faden": "Welcher Wochentag ist in einer Million Tagen? Sie starten in Etappe [[zugang:1]] am Kalender und merken: Es zählt nur der Rest. Um damit weiterzurechnen, bekommt er in Etappe [[fach:2]] ein eigenes Gleichheitszeichen, die Kongruenz. Darf man damit rechnen wie mit dem gewohnten? Das klären und beweisen Sie in Etappe [[beweis:3]]. Mit diesen Regeln kehren Sie in Etappe [[aktion:4]] zur Million zurück: Sie schrumpft auf drei Zeilen, und auch Gleichungen modulo m lösen Sie nun fast wie gewohnt.",
"ziele": [
[
"zugang",
"Wochentage mit Resten bestimmen und an Reststreifen und Uhr zeigen, warum nur der Rest zählt."
],
[
"fach",
"Kongruenz definieren und auf zwei Arten prüfen, auch bei negativen Zahlen."
],
[
"beweis",
"die Rechenregeln für Kongruenzen und die Kürzungsregel beweisen und damit die Quersummenregel begründen."
],
[
"aktion",
"modulo m geschickt rechnen, die Regel dahinter nennen und Gleichungen lösen."
],
[
"weg",
"in einer Lernumgebung zum Kalender Reste und Rechenregeln wiederfinden und beurteilen, was Lernende dort tun."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Rest",
"art": "Idee",
"wo": "Etappe 1",
"bekannt": ""
},
{
"farbe": "fach",
"name": "Gleichheit",
"art": "Idee",
"wo": "Etappe 2",
"bekannt": "1.1, Etappe 3"
},
{
"farbe": "fach",
"name": "Wohldefiniertheit",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": "2.3, Etappe 4"
},
{
"farbe": "fach",
"name": "Permanenz",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": "2.3, Etappe 3"
},
{
"farbe": "beweis",
"name": "Satz und Umkehrung",
"art": "Beweistyp",
"wo": "Etappe 3",
"bekannt": "Grundjahr"
},
{
"farbe": "didaktik",
"name": "Darstellungswechsel",
"art": "didaktisches Prinzip",
"wo": "Etappe 1",
"bekannt": "1.3, Etappe 2"
}
],
"orte": "Kongruenz",
"abst": [],
"abstAn": 1
},
"3.G": {
"faden": "Wie verschlüsselt man sicher? In Etappe [[aktion:1]] verschlüsseln Sie mit der Caesar-Scheibe, erkennen darin das Rechnen modulo 26 und knacken Caesar. Vom Addieren geht es zum Multiplizieren: In Etappe [[beweis:2]] finden Sie heraus, welche Schlüssel dabei taugen und wie man zurückkommt. Doch wer hier verschlüsseln kann, kann auch entschlüsseln. Wie man trotzdem über einen offenen Kanal ein gemeinsames Geheimnis vereinbart, sehen Sie in Etappe [[zugang:3]]. Der dritte Schritt ist das Potenzieren: In Etappe [[aktion:4]] vereinbaren Sie mit Diffie-Hellman einen Schlüssel von Hand.",
"ziele": [
[
"aktion",
"Caesar als Rechnen modulo 26 erklären, knacken und sagen, warum er unsicher ist."
],
[
"beweis",
"begründen, welche Schlüssel beim Multiplizieren taugen, und den Rückweg mit dem euklidischen Algorithmus finden."
],
[
"zugang",
"erklären, wie man über einen offenen Kanal ein gemeinsames Geheimnis vereinbart und welche Rechnung es dafür braucht."
],
[
"aktion",
"mit Diffie-Hellman von Hand einen gemeinsamen Schlüssel berechnen und begründen, warum beide ihn erhalten, Eve aber nicht."
],
[
"weg",
"an einer Caesar-Scheibe zeigen, welche Mathematik Lernende beim Verschlüsseln benutzen."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Rest",
"art": "Idee",
"wo": "Etappe 1",
"bekannt": "3.3, Etappe 1"
},
{
"farbe": "beweis",
"name": "Satz und Umkehrung",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "Grundjahr"
},
{
"farbe": "aktion",
"name": "Euklidischer Algorithmus",
"art": "Verfahren",
"wo": "Etappe 2",
"bekannt": "3.2, Etappe 2"
}
],
"orte": "Kongruenz",
"abst": [],
"abstAn": 1
},
"4.1": {
"faden": "Wie findet man das Unbekannte? In Etappe [[zugang:1]] legen Sie Boxengleichungen, lösen sie durch Probieren, klären, was eine Lösung ist, und übersetzen in Text, Tabelle und Zeichen. In Etappe [[aktion:2]] formen Sie an Boxen und Waage parallel zur Gleichung um: Die Darstellungen tragen durch beide Etappen. Etappe [[beweis:3]] fragt, warum die Schritte erlaubt sind und wo Lösungen hinzukommen oder verloren gehen. Etappe [[fach:4]] zeigt, wohin man umformt: Wer einen Teil der Gleichung als eine Box sieht, packt von aussen nach innen aus.",
"ziele": [
[
"zugang",
"sagen, was eine Lösung einer Gleichung ist, und eine Gleichung mit Boxen, Text, Tabelle und Zeichen darstellen."
],
[
"aktion",
"an Boxen und Waage parallel zur Gleichung umformen und zeigen, warum ein Schritt erlaubt ist."
],
[
"beweis",
"begründen, warum Äquivalenzumformungen die Lösungsmenge erhalten, und Folgerung und Äquivalenz unterscheiden."
],
[
"fach",
"einen Teil einer Gleichung als Box sehen und von aussen nach innen auspacken."
],
[
"weg",
"eine Lernumgebung mit Duvals Brille auf ihre Darstellungswechsel hin untersuchen."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Gleichheit",
"art": "Idee",
"wo": "Etappe 1",
"bekannt": "1.1, Etappe 3"
},
{
"farbe": "aktion",
"name": "Äquivalenzumformung",
"art": "Verfahren",
"wo": "Etappe 3",
"bekannt": ""
},
{
"farbe": "fach",
"name": "Rest",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": "3.3, Etappe 1"
},
{
"farbe": "beweis",
"name": "Satz und Umkehrung",
"art": "Beweistyp",
"wo": "Etappe 3",
"bekannt": "Grundjahr"
},
{
"farbe": "fach",
"name": "Strukturblick",
"art": "Idee",
"wo": "Etappe 4",
"bekannt": "1.3, Etappe 1"
},
{
"farbe": "didaktik",
"name": "Darstellungswechsel",
"art": "didaktisches Prinzip",
"wo": "Etappe 1",
"bekannt": "1.3, Etappe 2"
}
],
"orte": "Gleichung",
"abst": [],
"abstAn": 3
},
"4.2": {
"faden": "Zwei Bedingungen, zwei Unbekannte: Wie findet man beide? In Etappe [[fach:1]] knacken Sie zwei Boxengleichungen und lösen ein Rätsel mit Kröten und Enten durch Probieren und mit einer Tabelle: Die Lösung ist ein Zahlenpaar. In Etappe [[zugang:2]] wird jede Bedingung eine Gerade; der Schnittpunkt zeigt, ob es keine, eine oder unendlich viele Lösungen gibt. Gleichsetzen, Einsetzen und Addieren führen in Etappe [[aktion:3]] auf eine Gleichung aus dem Schachtelpfad. Warum man Gleichungen addieren darf, begründen Sie in Etappe [[beweis:4]].",
"ziele": [
[
"fach",
"an einem Rätsel erklären, was eine Lösung eines Gleichungssystems ist."
],
[
"zugang",
"Bedingungen als Geraden zeichnen und ablesen, wie viele Lösungen es gibt."
],
[
"aktion",
"Gleichsetzen, Einsetzen und Addieren anwenden und geschickt wählen."
],
[
"beweis",
"begründen, warum man Gleichungen addieren darf und was nicht erlaubt ist."
],
[
"weg",
"eine Lernumgebung auf Lösungswege und Vergleichsanlässe untersuchen."
]
],
"ausr": [
{
"farbe": "beweis",
"name": "Gegenbeispiel",
"art": "Beweistyp",
"wo": "Etappe 4",
"bekannt": "1.3, Etappe 1"
},
{
"farbe": "beweis",
"name": "Satz und Umkehrung",
"art": "Beweistyp",
"wo": "Etappe 4",
"bekannt": "Grundjahr"
},
{
"farbe": "aktion",
"name": "Äquivalenzumformung",
"art": "Verfahren",
"wo": "Etappe 4",
"bekannt": "4.1, Etappe 3"
},
{
"farbe": "didaktik",
"name": "Intelligentes Üben",
"art": "didaktisches Prinzip",
"wo": "Etappe 3",
"bekannt": "MA01.03"
},
{
"farbe": "didaktik",
"name": "Multiple Lösungswege",
"art": "didaktisches Prinzip",
"wo": "Etappe 1",
"bekannt": "1.2, Etappe 1"
},
{
"farbe": "didaktik",
"name": "Darstellungswechsel",
"art": "didaktisches Prinzip",
"wo": "Etappe 2",
"bekannt": "1.3, Etappe 2"
}
],
"orte": "Gleichung",
"abst": [],
"abstAn": null
},
"4.3": {
"faden": "Was tun, wenn x im Quadrat steht? In Etappe [[aktion:1]] lösen Sie eine Startliste: Leicht ist eine Gleichung, wenn x nur einmal vorkommt oder ein Produkt null ist. In Etappe [[zugang:2]] zeigt al-Chwarizmis Bild, wie eine schwere leicht wird: x^2 + 10x ist ein Quadrat mit einem Haken, dem die Ecke fehlt. In Etappe [[beweis:3]] wird das Ergänzen zum Algorithmus und zur Lösungsformel. In Etappe [[aktion:4]] wählen Sie passende Wege und fragen, in welchem Zahlbereich eine Gleichung lösbar ist.",
"ziele": [
[
"aktion",
"erkennen, welche quadratischen Gleichungen leicht sind, und sie lösen."
],
[
"zugang",
"eine Gleichung mit dem Haken lösen und sagen, wo das Bild aufhört."
],
[
"beweis",
"quadratisch ergänzen, die Lösungsformel herleiten, die Zahl der Lösungen begründen und den Satz von Vieta beweisen."
],
[
"aktion",
"einen passenden Lösungsweg wählen, typische Fehler erkennen und sagen, in welchem Zahlbereich eine Gleichung lösbar ist."
],
[
"weg",
"untersuchen, welche Lösungswege eine Lernumgebung anlegt und wo Lösungen verloren gehen."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Algorithmus",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": "2.2, Etappe 3"
},
{
"farbe": "zugang",
"name": "Rechteckmodell, Malkreuz",
"art": "Darstellung",
"wo": "Etappe 2",
"bekannt": "1.3, Etappe 3"
},
{
"farbe": "beweis",
"name": "Ikonischer Beweis",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "1.2, Etappe 4"
},
{
"farbe": "beweis",
"name": "Satz und Umkehrung",
"art": "Beweistyp",
"wo": "Etappe 3",
"bekannt": "Grundjahr"
},
{
"farbe": "aktion",
"name": "Äquivalenzumformung",
"art": "Verfahren",
"wo": "Etappe 1 \\& 3",
"bekannt": "4.1, Etappe 3"
},
{
"farbe": "didaktik",
"name": "Intelligentes Üben",
"art": "didaktisches Prinzip",
"wo": "Etappe 4",
"bekannt": "MA01.03"
}
],
"orte": "Gleichung, Term",
"abst": [],
"abstAn": null
},
"4.G": {
"faden": "Gibt es eine Formel für jede Gleichung? In Etappe [[aktion:1]] stellen Sie sich einem Wettstreit von 1535: Gleichungen wie x^3 + 6x = 20. Probieren und Einschachteln finden Lösungen, aber Auspacken hilft nicht, denn x kommt zweimal vor. In Etappe [[zugang:2]] zerlegen Sie einen Würfel und sehen: x^3 + 6x ist ein Würfel mit drei Platten, dem eine Ecke fehlt. In Etappe [[beweis:3]] begründen Sie, warum die fehlende Ecke auf eine quadratische Gleichung führt, und erhalten Cardanos Formel. In Etappe [[didaktik:4]] findet die Formel eine Lösung, die Sie durch Probieren sehen, nur über die Wurzel aus einer negativen Zahl, und Sie erfahren, ab welchem Grad es keine Formel mehr gibt.",
"ziele": [
[
"aktion",
"Gleichungen dritten Grades durch Einschachteln lösen und sagen, warum Auspacken nicht hilft."
],
[
"zugang",
"einen zerlegten Würfel als Term lesen und als Ergänzen einer Ecke deuten."
],
[
"beweis",
"begründen, warum Cardanos Ansatz auf Grad 2 führt, und die Formel anwenden."
],
[
"didaktik",
"unterscheiden: lösbar, mit einer Formel lösbar, in welchem Zahlbereich lösbar."
],
[
"weg",
"einen zerlegten Würfel für die Sekundarstufe I aufbereiten und seine Grenzen nennen."
]
],
"ausr": [
{
"farbe": "zugang",
"name": "Rechteckmodell, Malkreuz",
"art": "Darstellung",
"wo": "Etappe 2",
"bekannt": "1.3, Etappe 3"
},
{
"farbe": "aktion",
"name": "Einschachteln",
"art": "Verfahren",
"wo": "Etappe 1",
"bekannt": "6.2, Etappe 3"
},
{
"farbe": "didaktik",
"name": "Darstellungswechsel",
"art": "didaktisches Prinzip",
"wo": "Etappe 2",
"bekannt": "1.3, Etappe 2"
}
],
"orte": "Gleichung, Zahlbereich",
"abst": [],
"abstAn": 1
},
"5.1": {
"faden": "Mit negativen Zahlen und Brüchen können Sie rechnen. Hier bauen Sie sie, und zwar auf zwei Wegen. In Etappe [[beweis:1]] erfinden Sie eine Lösung von x + 3 = 1 und verlangen, dass die Rechengesetze weiter gelten; das sagt, wie man rechnen muss, aber nicht, ob es die neue Zahl ohne Widerspruch gibt. In Etappe [[fach:2]] bauen Sie die ganzen Zahlen aus Paaren natürlicher Zahlen, gezeigt als Pfeile. Weil derselbe Pfeil an vielen Stellen liegen kann, beweisen Sie in Etappe [[beweis:3]], dass das Rechnen nicht davon abhängt. In Etappe [[didaktik:4]] vergleichen Sie beide Wege und übertragen den Bauplan selbst auf die Brüche.",
"ziele": [
[
"beweis",
"aus den Rechengesetzen folgern, wie man mit einer erfundenen Zahl rechnen muss."
],
[
"fach",
"die ganzen Zahlen aus Paaren natürlicher Zahlen bauen und als Pfeile deuten."
],
[
"beweis",
"beweisen, dass das Rechnen nicht vom Vertreter abhängt."
],
[
"didaktik",
"Erfinden und Bauen vergleichen und den Bauplan auf Q übertragen."
],
[
"weg",
"den Weg einer Lernumgebung zu neuen Zahlen beurteilen."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Permanenz",
"art": "Idee",
"wo": "Etappe 1, 3 \\& 4",
"bekannt": "2.3, Etappe 3"
},
{
"farbe": "fach",
"name": "Gleichheit",
"art": "Idee",
"wo": "Etappe 2",
"bekannt": "1.1, Etappe 3"
},
{
"farbe": "fach",
"name": "Wohldefiniertheit",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": "2.3, Etappe 4"
},
{
"farbe": "beweis",
"name": "Gegenbeispiel",
"art": "Beweistyp",
"wo": "Etappe 3 \\& 4",
"bekannt": "1.3, Etappe 1"
},
{
"farbe": "didaktik",
"name": "Genetisches Prinzip",
"art": "Didaktik",
"wo": "Etappe 4",
"bekannt": ""
}
],
"orte": "Zahlbereichserweiterung, Ganze Zahl, Rationale Zahl",
"abst": [
"Gemacht oder gefunden?"
],
"abstAn": 3
},
"5.2": {
"faden": "Mit negativen Zahlen rechnen Sie sicher. Hier fragen Sie, warum man so rechnet und warum es so schwerfällt. In Etappe [[zugang:1]] geben Konto, Pfeil und Muster der Rechnung a - (-b) einen Sinn. In Etappe [[fach:2]] legen Sie fest, was «kleiner» heisst und wofür das Minuszeichen steht; dabei zeigt sich ein Hindernis, an dem auch die Mathematik lange hing. In Etappe [[beweis:3]] hören die Modelle auf: Minus mal Minus begründen Sie mit Muster, Malkreuz und Rechengesetzen. In Etappe [[aktion:4]] rechnen Sie mit den Vorzeichenregeln und deuten Fehler von Lernenden.",
"ziele": [
[
"zugang",
"a - (-b) = a + b mit Konto, Pfeil und Muster deuten und die Zugänge vergleichen."
],
[
"fach",
"ganze Zahlen ordnen und die drei Rollen des Minuszeichens unterscheiden."
],
[
"beweis",
"Minus mal Minus begründen und erklären, in welchem Sinn die Regel festgelegt ist."
],
[
"aktion",
"mit den Vorzeichenregeln rechnen und Fehler von Lernenden deuten."
],
[
"weg",
"beurteilen, wie eine Lernumgebung Minus mal Minus begründet."
]
],
"ausr": [
{
"farbe": "zugang",
"name": "Permanenzreihe",
"art": "Darstellung",
"wo": "Etappe 1 \\& 3",
"bekannt": "2.3, Etappe 3"
},
{
"farbe": "zugang",
"name": "Zahlenstrahl",
"art": "Darstellung",
"wo": "Etappe 1 \\& 2",
"bekannt": "2.1, Etappe 1"
},
{
"farbe": "zugang",
"name": "Rechteckmodell, Malkreuz",
"art": "Darstellung",
"wo": "Etappe 3",
"bekannt": "1.3, Etappe 3"
},
{
"farbe": "didaktik",
"name": "Genetisches Prinzip",
"art": "Didaktik",
"wo": "Etappe 3",
"bekannt": "5.1, Etappe 4"
},
{
"farbe": "didaktik",
"name": "Epistemologisches Hindernis",
"art": "Didaktik",
"wo": "Etappe 2",
"bekannt": ""
},
{
"farbe": "didaktik",
"name": "Aspekte",
"art": "Didaktik",
"wo": "Etappe 2",
"bekannt": "1.1, Etappe 4"
}
],
"orte": "Ganze Zahl",
"abst": [
"Weniger als nichts"
],
"abstAn": 2
},
"5.3": {
"faden": "Warum rechnet man mit Brüchen so? In Etappe [[fach:1]] klären Sie, wofür ein Bruch stehen kann und dass eine Bruchzahl viele Namen hat. Diese Namen braucht man beim Rechnen: In Etappe [[zugang:2]] gibt das Rechteck zwei Brüchen einen gemeinsamen Nenner, und Sie prüfen, dass die Summe nicht vom gewählten Namen abhängt, anders als bei «Zähler plus Zähler». Beim Multiplizieren trägt in Etappe [[zugang:3]] der Anteil vom Anteil am Einheitsquadrat die Regel. Die schwierigste Regel, die Kehrwertregel, begründen Sie in Etappe [[beweis:4]] mit dem Messen.",
"ziele": [
[
"fach",
"sagen, wofür ein Bruch stehen kann, und gleichwertige Brüche als dieselbe Zahl erkennen."
],
[
"zugang",
"die Addition an Uhr und Rechteck erklären, ein Päckchen operativ erkunden und begründen, dass die Summe nicht vom Namen der Brüche abhängt."
],
[
"zugang",
"die Multiplikation als Vervielfachen und als Anteil vom Anteil deuten und am Flächenmodell zeigen."
],
[
"beweis",
"Divisionen durch Messen lösen, die Kehrwertregel begründen und typische Fehler einer Fehlvorstellung zuordnen."
],
[
"weg",
"an einer Lernumgebung beurteilen, welches Modell welche Rechnung trägt."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Gleichheit",
"art": "Idee",
"wo": "Etappe 1",
"bekannt": "1.1, Etappe 3"
},
{
"farbe": "fach",
"name": "Wohldefiniertheit",
"art": "Idee",
"wo": "Etappe 2",
"bekannt": "2.3, Etappe 4"
},
{
"farbe": "fach",
"name": "Permanenz",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": "2.3, Etappe 3"
},
{
"farbe": "beweis",
"name": "Ikonischer Beweis",
"art": "Beweistyp",
"wo": "Etappe 3",
"bekannt": "1.2, Etappe 4"
},
{
"farbe": "didaktik",
"name": "Aspekte",
"art": "Didaktik",
"wo": "Etappe 1 \\& 4",
"bekannt": "1.1, Etappe 4"
},
{
"farbe": "didaktik",
"name": "Operatives Prinzip",
"art": "Didaktik",
"wo": "Etappe 2",
"bekannt": "MA01.01 \\& MA01.03"
}
],
"orte": "Rationale Zahl",
"abst": [
"Der Floh im Zirkus"
],
"abstAn": 4
},
"5.G": {
"faden": "Was kann man mit Zirkel und Lineal bauen? In Etappe [[fach:1]] legen Sie fest, was beim Konstruieren erlaubt ist, und machen aus dem alten Problem, 60^ zu dritteln, eine Zahlfrage: Ist 20^ konstruierbar? Um das zu entscheiden, sammeln Sie in Etappe [[zugang:2]], was sich bauen lässt: Konstruieren heisst rechnen, Brüche und Quadratwurzeln gehen, auch verschachtelt. Dass nicht mehr dazukommt, begründen Sie in Etappe [[beweis:3]]: Jeder Schritt bringt höchstens eine Quadratwurzel. In Etappe [[zugang:4]] ordnen Sie diese Zahlen in Türme und sehen, warum 20^ in keinen passt.",
"ziele": [
[
"fach",
"erklären, was Konstruieren heisst und was eine konstruierbare Zahl ist."
],
[
"zugang",
"rationale Zahlen und Quadratwurzeln konstruieren."
],
[
"beweis",
"begründen, welche Zahlen ein Konstruktionsschritt hervorbringen kann."
],
[
"zugang",
"Türme aus Wurzeln beschreiben und die Beweisidee wiedergeben, warum man 60^ nicht dritteln kann."
],
[
"weg",
"an einer Schulkonstruktion zeigen, welche Zahlen Lernende dabei bauen."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Axiome",
"art": "Idee",
"wo": "Etappe 1",
"bekannt": "2.1, Etappe 2"
},
{
"farbe": "beweis",
"name": "Satz und Umkehrung",
"art": "Beweistyp",
"wo": "Etappe 3",
"bekannt": "Grundjahr"
},
{
"farbe": "didaktik",
"name": "Darstellungswechsel",
"art": "Didaktik",
"wo": "Etappe 2",
"bekannt": "1.3, Etappe 2"
}
],
"orte": "Zahlbereich, Wurzel",
"abst": [
"Falten"
],
"abstAn": 1
},
"6.1": {
"faden": "Was ist ein unendlicher Dezimalbruch? In Etappe [[aktion:1]] dividieren Sie selbst: Manche Divisionen brechen ab, andere hören nie auf und werden periodisch. Warum ein Bruch nur diese drei Arten kennt, zeigen in Etappe [[zugang:2]] die Reste im Divisionsschema, und der Rückweg macht aus jedem periodischen Dezimalbruch wieder einen Bruch. Welche Art herauskommt, verrät der Nenner; das beweisen Sie in Etappe [[beweis:3]] in beiden Richtungen. Was ein Dezimalbruch, der nie aufhört, eigentlich bezeichnet, klärt Etappe [[didaktik:4]] an 0,9 = 1, und Sie fragen, warum fast alle daran zweifeln.",
"ziele": [
[
"aktion",
"Brüche schriftlich in Dezimalbrüche umwandeln und nach ihrer Art sortieren."
],
[
"zugang",
"an den Resten zeigen, warum es nur drei Arten gibt, und zum Bruch zurückrechnen."
],
[
"beweis",
"am Nenner die Art erkennen und beide Richtungen dieser Aussage beweisen."
],
[
"didaktik",
"erklären, was ein unendlicher Dezimalbruch ist, und 0,9 = 1 begründen."
],
[
"weg",
"an einer Lernumgebung zeigen, wo Perioden entstehen und wie sie damit umgeht."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Rest",
"art": "Idee",
"wo": "Etappe 2 \\& 3",
"bekannt": "3.3, Etappe 1"
},
{
"farbe": "fach",
"name": "Gleichheit",
"art": "Idee",
"wo": "Etappe 4",
"bekannt": "1.1, Etappe 3"
},
{
"farbe": "beweis",
"name": "Satz und Umkehrung",
"art": "Beweistyp",
"wo": "Etappe 3",
"bekannt": "Grundjahr"
},
{
"farbe": "beweis",
"name": "Widerspruchsbeweis",
"art": "Beweistyp",
"wo": "Etappe 4",
"bekannt": "Grundjahr"
},
{
"farbe": "aktion",
"name": "Teilen mit Rest",
"art": "Verfahren",
"wo": "Etappe 1 \\& 2",
"bekannt": "Grundjahr"
},
{
"farbe": "didaktik",
"name": "Epistemologisches Hindernis",
"art": "Didaktik",
"wo": "Etappe 4",
"bekannt": "5.2, Etappe 2"
}
],
"orte": "Rationale Zahl",
"abst": [
"Die Zahl 142857"
],
"abstAn": 2
},
"6.2": {
"faden": "Ist die Länge der Diagonale im Einheitsquadrat ein Bruch? In Etappe [[zugang:1]] zeichnen Sie √2, ordnen es ein und suchen einen Bruch: Die Suche kommt knapp heran und trifft nie. Dass es keinen gibt, beweisen Sie in Etappe [[beweis:2]] mit einem Widerspruchsbeweis. Trotzdem lässt sich √2 beliebig genau annähern, in Etappe [[aktion:3]] durch Einschachteln und mit Heron am Rechteck. Was für eine Zahl ist √2 dann? In Etappe [[fach:4]] zeigt sich: eine exakte Länge, für die Q eine Lücke hat; das Vollständigkeitsaxiom füllt sie.",
"ziele": [
[
"zugang",
"Wurzeln als Seiten deuten, einordnen und erklären, warum Suchen nicht reicht."
],
[
"beweis",
"beweisen, dass √2 kein Bruch ist, und rational von irrational unterscheiden."
],
[
"aktion",
"√2 einschachteln und mit Heron annähern und Heron am Rechteck begründen."
],
[
"fach",
"zeigen, dass Q Lücken hat, und erklären, wie die Vollständigkeit sie füllt."
],
[
"weg",
"an einer Lernumgebung zeigen, wie sie zur Wurzel führt und wie genau √2 wird."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Algorithmus",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": "2.2, Etappe 3"
},
{
"farbe": "fach",
"name": "Axiome",
"art": "Idee",
"wo": "Etappe 4",
"bekannt": "2.1, Etappe 2"
},
{
"farbe": "beweis",
"name": "Widerspruchsbeweis",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "Grundjahr"
},
{
"farbe": "aktion",
"name": "Einschachteln",
"art": "Verfahren",
"wo": "Etappe 3",
"bekannt": ""
},
{
"farbe": "didaktik",
"name": "Epistemologisches Hindernis",
"art": "Didaktik",
"wo": "Etappe 4",
"bekannt": "5.2, Etappe 2"
}
],
"orte": "Reelle Zahl",
"abst": [
"Wurzeln im Unterricht"
],
"abstAn": 2
},
"6.3": {
"faden": "Wie viele Zahlen gibt es? Unendlich viele, aber ist unendlich gleich unendlich? In Etappe [[zugang:1]] bringen Sie in einem vollen Hotel neue Gäste unter und vergleichen Mengen, ohne zu zählen. In Etappe [[fach:2]] wird daraus ein Massstab: Gleich viele heisst, man kann Paare bilden, ohne Rest. Damit zeigen Sie in Etappe [[beweis:3]], dass es nicht mehr ganze Zahlen und nicht mehr Brüche gibt als natürliche Zahlen. Für die reellen Zahlen aus dem Wurzelpfad gelingt das nicht mehr; das beweisen Sie in Etappe [[beweis:4]] mit dem Diagonalverfahren.",
"ziele": [
[
"zugang",
"am Hotel erklären, wie man Mengen vergleicht, ohne zu zählen."
],
[
"fach",
"erklären, was gleichmächtig heisst, und bijektive Zuordnungen angeben."
],
[
"beweis",
"begründen, warum Z und Q abzählbar sind."
],
[
"beweis",
"mit dem Diagonalverfahren begründen, dass R nicht abzählbar ist."
],
[
"weg",
"in einer Lernumgebung Vorstellungen von Unendlichkeit erkennen."
]
],
"ausr": [
{
"farbe": "fach",
"name": "Wohldefiniertheit",
"art": "Idee",
"wo": "Etappe 3",
"bekannt": "2.3, Etappe 4"
},
{
"farbe": "beweis",
"name": "Widerspruchsbeweis",
"art": "Beweistyp",
"wo": "Etappe 4",
"bekannt": "Grundjahr"
}
],
"orte": "Unendlichkeit",
"abst": [
"Gibt es noch mehr?"
],
"abstAn": 4
},
"6.G": {
"faden": "Wie viele Primzahlen gibt es, und wo stehen sie? In Etappe [[aktion:1]] prüfen Sie eine Formel, die vierzig Primzahlen hintereinander liefert, und begründen, warum sie trotzdem scheitern muss. Wenn keine Formel die Primzahlen trifft, hören sie dann irgendwann auf? In Etappe [[beweis:2]] beweisen Sie mit Euklid, dass es mehr Primzahlen gibt als jede Anzahl, und mit derselben Idee andersherum, dass es beliebig lange Lücken gibt. Wie dicht die Primzahlen stehen, finden Sie in Etappe [[zugang:3]] wie Gauss heraus: zählen, Differenzen bilden, vermuten; dabei lernen Sie den Logarithmus kennen. In Etappe [[didaktik:4]] ordnen Sie, was über Primzahlen bewiesen, widerlegt oder nur vermutet ist.",
"ziele": [
[
"aktion",
"eine Primzahlformel prüfen und begründen, warum sie scheitern muss."
],
[
"beweis",
"begründen, dass es unendlich viele Primzahlen und beliebig lange Lücken gibt."
],
[
"zugang",
"aus Zählungen eine Vermutung zur Dichte der Primzahlen gewinnen und deuten."
],
[
"didaktik",
"Aussagen über Primzahlen als bewiesen, widerlegt oder vermutet einordnen."
],
[
"weg",
"Euklids Beweis für Lernende der Sekundarstufe I aufbereiten."
]
],
"ausr": [
{
"farbe": "beweis",
"name": "Gegenbeispiel",
"art": "Beweistyp",
"wo": "Etappe 1 \\& 4",
"bekannt": "1.3, Etappe 1"
},
{
"farbe": "beweis",
"name": "Generisches Beispiel",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "1.2, Etappe 4"
},
{
"farbe": "beweis",
"name": "Widerspruchsbeweis",
"art": "Beweistyp",
"wo": "Etappe 2",
"bekannt": "Grundjahr"
}
],
"orte": "Primzahl, Unendlichkeit",
"abst": [],
"abstAn": 1
}
};
