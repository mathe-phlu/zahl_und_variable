
var ARTEN = [
{
"farbe": "fach",
"titel": "Ideen",
"satz": "Grosse Gedanken, die durch mehrere Gebiete tragen."
},
{
"farbe": "zugang",
"titel": "Darstellungen",
"satz": "Bilder und Modelle, mit denen Sie Zahlen und Rechnungen zeigen und begründen."
},
{
"farbe": "beweis",
"titel": "Beweistypen",
"satz": "Formen, in denen man zeigt, dass etwas immer gilt, oder dass es nicht gilt."
},
{
"farbe": "aktion",
"titel": "Verfahren",
"satz": "Werkzeuge zum Rechnen und Lösen, die Sie immer wieder brauchen."
},
{
"farbe": "didaktik",
"titel": "Didaktik",
"satz": "Blicke auf das Lernen und den Unterricht, die Sie in jedem Thema wieder brauchen."
}
];
var STUECKE = [
{
"farbe": "fach",
"key": "gleich",
"name": "Gleichheit",
"art": "Ideen",
"text": "Das Gleichheitszeichen hat verschiedene Bedeutungen: als «ergibt» in <img class=\"fm\" src=\"FM:f-001.svg\" alt=\"4 + 5 = 9\" style=\"height:0.790em;vertical-align:-0.071em\">, als Beziehung zwischen gleichwertigen Termen, in einer Gleichung als Frage, für welche Werte beide Seiten übereinstimmen. Dazu kommen weitere Gleichheiten: gleicher Rest (<img class=\"fm\" src=\"FM:f-002.svg\" alt=\"\\equiv\" style=\"height:0.535em;vertical-align:-0.045em\">), dieselbe Lösungsmenge (äquivalente Gleichungen), dieselbe Zahl unter verschiedenen Namen (<img class=\"fm\" src=\"FM:f-003.svg\" alt=\"\\frac24 = \\frac12\" style=\"height:1.704em;vertical-align:-0.480em\">, <img class=\"fm\" src=\"FM:f-004.svg\" alt=\"0{,}\\overline{9} = 1\" style=\"height:1.172em;vertical-align:-0.163em\">). Wer «gleich» liest, fragt: gleich in welchem Sinn?",
"eingefuehrt": "1.1 Buchstabenweg, Etappe 3",
"wieder": "1.3, 2.3, 3.3, 4.1, 5.1, 5.3, 6.1"
},
{
"farbe": "fach",
"key": "struktur",
"name": "Strukturblick",
"art": "Ideen",
"text": "Einen Term als gegliedertes Ganzes sehen: Welcher Bauschritt kommt zuletzt, ist der Term also eine Summe oder ein Produkt? Welche Teile kommen mehrfach vor? Der Blick entscheidet, was man darf (kürzen nur Faktoren) und was sich lohnt: ausmultiplizieren oder ausklammern, je nachdem, worauf man hinauswill. Der Termbaum schult ihn.",
"eingefuehrt": "1.3 Formelpfad, Etappe 2",
"wieder": "▲ 1, ▲ 2, 4.1, 4.2, 4.3"
},
{
"farbe": "fach",
"key": "axiome",
"name": "Axiome",
"art": "Ideen",
"text": "Grundannahmen, die nicht bewiesen, sondern festgelegt werden; alles Weitere wird aus ihnen hergeleitet. Das erste Beispiel sind die Peano-Axiome der natürlichen Zahlen. Später werden die Rechengesetze zu Axiomen der Zahlbereiche, und das Vollständigkeitsaxiom macht aus <img class=\"fm\" src=\"FM:f-005.svg\" alt=\"\\mathbb{Q}\" style=\"height:0.762em;vertical-align:-0.070em\"> die reellen Zahlen.",
"eingefuehrt": "2.1 Zählpfad, Etappe 2",
"wieder": "▲ 2, 5.1, 5.2, ▲ 5, 6.2 (Vollständigkeitsaxiom)"
},
{
"farbe": "fach",
"key": "permanenz",
"name": "Permanenz",
"art": "Ideen",
"text": "Wer einen Bereich erweitert, etwa auf neue Exponenten oder neue Zahlen, legt das Neue so fest, dass die bekannten Gesetze weiter gelten (<b>Permanenzprinzip</b>, nach Hankel). Das Prinzip ist eine Suchhilfe für Definitionen, kein Beweis. Danach prüft man, ob die Festlegung <b>verträglich</b> ist: ob sie im alten Bereich dasselbe liefert und die Gesetze auch für die neuen Fälle gelten.",
"eingefuehrt": "2.3 Potenzweg, Etappe 3",
"wieder": "▲ 1, 3.3, ▲ 4, 5.1, 5.2, 5.3"
},
{
"farbe": "fach",
"key": "algorithmus",
"name": "Algorithmus",
"art": "Ideen",
"text": "Ein Verfahren aus endlich vielen, eindeutig festgelegten Schritten, das nach endlich vielen Schritten anhält und ein Ergebnis liefert. Dass es anhält, muss man begründen. Nicht jedes Verfahren ist ein Algorithmus: Probieren ist keiner, und das Heron-Verfahren hält von selbst nie an.",
"eingefuehrt": "2.2 Stellenwertweg, Etappe 3",
"wieder": "3.2, 4.3, ▲ 4, 6.1, 6.2"
},
{
"farbe": "fach",
"key": "rest",
"name": "Rest",
"art": "Ideen",
"text": "Beim Teilen durch <img class=\"fm\" src=\"FM:f-006.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\"> zählt oft nur der Rest. Zahlen mit gleichem Rest verhalten sich in vielem gleich: beim Wochentag, auf der Uhr, beim Rechnen mit Kongruenzen. Reste entscheiden über Teilbarkeit, und aus Resten entstehen die Perioden von Dezimalbrüchen.",
"eingefuehrt": "3.3 Kalenderrunde, Etappe 1 (vorbereitet in 2.2, 3.1, 3.2)",
"wieder": "▲ 2, ▲ 3, 4.1, 5.1, 6.1"
},
{
"farbe": "fach",
"key": "wohldefiniert",
"name": "Wohldefiniertheit",
"art": "Ideen",
"text": "Wer mit Vertretern rechnet, etwa mit einem Bruch für eine Zahl oder mit einer Zahl für einen Rest, muss prüfen: Hängt das Ergebnis davon ab, welchen Vertreter man wählt? Nur wenn nicht, ist die Rechnung wohldefiniert.",
"eingefuehrt": "2.3 Potenzweg, Etappe 4",
"wieder": "3.3, ▲ 3, 5.1, 5.3, 6.3"
},
{
"farbe": "zugang",
"key": "punktmuster",
"name": "Punktmuster",
"art": "Darstellungen",
"text": "Zahlen als Anordnungen von Punkten. Die Gliederung eines Musters, als Rechteck, Dreieck oder Haken, macht Beziehungen sichtbar und kann einen Beweis tragen.",
"eingefuehrt": "bekannt aus dem Grundjahr; 1.2 Hölzchenweg, Etappe 2",
"wieder": "▲ 2, 3.1"
},
{
"farbe": "zugang",
"key": "strecke",
"name": "Streckenmodell",
"art": "Darstellungen",
"text": "Jede Variable ist die Länge einer Strecke. Addieren heisst Strecken aneinanderhängen, Multiplizieren heisst eine Fläche bilden, noch einmal Multiplizieren führt ins Volumen. Das Bild trägt nur für positive Zahlen und höchstens drei Faktoren.",
"eingefuehrt": "1.3 Formelpfad, Etappe 3",
"wieder": "3.2, 4.3, ▲ 4, 5.2"
},
{
"farbe": "zugang",
"key": "zahlenstrahl",
"name": "Zahlenstrahl",
"art": "Darstellungen",
"text": "Zahlen als Punkte auf einer Geraden, mit einem Anfang und zu jeder Zahl einer nächsten. Später zeigt er Abstände, Vielfache, negative Zahlen und Intervalle.",
"eingefuehrt": "2.1 Zählpfad, Etappe 1",
"wieder": "3.2, 5.2"
},
{
"farbe": "zugang",
"key": "stellenwerttafel",
"name": "Stellenwerttafel",
"art": "Darstellungen",
"text": "Spalten für die Bündelungsstufen; jede Ziffer sagt, wie viele Bündel es auf ihrer Stufe gibt. Mit Plättchen zeigt sie Bündeln und Entbündeln, also das Rechnen im Stellenwertsystem.",
"eingefuehrt": "2.2 Stellenwertweg, Etappe 2",
"wieder": "2.3, 3.1"
},
{
"farbe": "zugang",
"key": "permanenzreihe",
"name": "Permanenzreihe",
"art": "Darstellungen",
"text": "Eine Folge von Rechnungen, deren Muster man über das Bekannte hinaus fortsetzt, etwa <img class=\"fm\" src=\"FM:f-007.svg\" alt=\"2^3, 2^2, 2^1, 2^0, 2^{-1}\" style=\"height:1.142em;vertical-align:-0.163em\">: Jedes Mal wird halbiert. So zeigt sie, wie man neue Fälle sinnvoll festlegt.",
"eingefuehrt": "2.3 Potenzweg, Etappe 3",
"wieder": "5.2"
},
{
"farbe": "beweis",
"key": "generisch",
"name": "Generisches Beispiel",
"art": "Beweistypen",
"text": "Ein Argument an einem Beispiel, so geführt, dass man sieht: Bei jedem anderen Beispiel geht es genauso. Zusammen mit dem ikonischen Beweis heisst es präformal (Kirsch): ein ganzes Argument, nur nicht formal.",
"eingefuehrt": "1.2 Hölzchenweg, Etappe 4",
"wieder": "▲ 2, 3.1, ▲ 6"
},
{
"farbe": "beweis",
"key": "ikonisch",
"name": "Ikonischer Beweis",
"art": "Beweistypen",
"text": "Ein Bild mit generischem Charakter: Das Argument steckt im Bild und hängt nicht von dessen Grösse ab. Anders als eine Darstellung, die etwas nur zeigt, begründet das Bild hier, warum es immer gilt.",
"eingefuehrt": "1.2 Hölzchenweg, Etappe 4",
"wieder": "1.3, ▲ 2, 3.1, 4.3, ▲ 4, 5.2, 5.3, 6.2"
},
{
"farbe": "beweis",
"key": "formal",
"name": "Formaler Beweis",
"art": "Beweistypen",
"text": "Das Argument wird mit Variablen und Rechengesetzen geführt. Es benutzt keine bestimmte Zahl und gilt darum für jede. Generisches Beispiel und ikonischer Beweis heissen dagegen präformal (Kirsch).",
"eingefuehrt": "1.2 Hölzchenweg, Etappe 4",
"wieder": "▲ 2, 3.1"
},
{
"farbe": "beweis",
"key": "gegenbeispiel",
"name": "Gegenbeispiel",
"art": "Beweistypen",
"text": "Ein einziger Fall, in dem eine Aussage über alle falsch ist, widerlegt sie. Beispiele, in denen sie stimmt, beweisen dagegen nichts.",
"eingefuehrt": "1.3 Formelpfad, Etappe 2",
"wieder": "▲ 1, 2.1, 2.3, 3.1, 3.3, ▲ 3, 5.1, 6.1, ▲ 6"
},
{
"farbe": "beweis",
"key": "induktion",
"name": "Vollständige Induktion",
"art": "Beweistypen",
"text": "Gilt eine Aussage für einen Anfang, und folgt sie für <img class=\"fm\" src=\"FM:f-008.svg\" alt=\"n + 1\" style=\"height:0.769em;vertical-align:-0.071em\">, sobald sie für <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> gilt, dann gilt sie für alle natürlichen Zahlen ab diesem Anfang. Sie beruht auf dem Induktionsaxiom der Peano-Axiome.",
"eingefuehrt": "2.1 Zählpfad, Etappe 3",
"wieder": "▲ 2 (ausführlich), 3.3"
},
{
"farbe": "beweis",
"key": "widerspruch",
"name": "Widerspruchsbeweis",
"art": "Beweistypen",
"text": "Man nimmt das Gegenteil der Behauptung an und leitet daraus etwas Unmögliches her. Also ist das Gegenteil falsch und die Behauptung wahr. Ein Beispiel: <img class=\"fm\" src=\"FM:f-010.svg\" alt=\"\\sqrt 2\" style=\"height:1.098em;vertical-align:-0.134em\"> ist irrational.",
"eingefuehrt": "bekannt aus dem Grundjahr; 3.2 Euklidpfad, Etappe 4",
"wieder": "5.1, 6.1, 6.2, 6.3, ▲ 6"
},
{
"farbe": "beweis",
"key": "umkehrung",
"name": "Satz und Umkehrung",
"art": "Beweistypen",
"text": "Ein Satz «Wenn <img class=\"fm\" src=\"FM:f-011.svg\" alt=\"A\" style=\"height:0.777em;vertical-align:-0.059em\">, dann <img class=\"fm\" src=\"FM:f-012.svg\" alt=\"B\" style=\"height:0.767em;vertical-align:-0.059em\">» sagt nichts über seine Umkehrung «Wenn <img class=\"fm\" src=\"FM:f-012.svg\" alt=\"B\" style=\"height:0.767em;vertical-align:-0.059em\">, dann <img class=\"fm\" src=\"FM:f-011.svg\" alt=\"A\" style=\"height:0.777em;vertical-align:-0.059em\">». Eine Aussage «genau dann, wenn» braucht darum zwei Beweise, einen für jede Richtung.",
"eingefuehrt": "bekannt aus dem Grundjahr; 3.1 Quersummensteig, Etappe 2",
"wieder": "3.3, ▲ 3, 4.1, 4.2, 4.3, ▲ 5, 6.1"
},
{
"farbe": "aktion",
"key": "teilenrest",
"name": "Teilen mit Rest",
"art": "Verfahren",
"text": "Zu jeder ganzen Zahl <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> und jeder natürlichen Zahl <img class=\"fm\" src=\"FM:f-014.svg\" alt=\"b &gt; 0\" style=\"height:0.818em;vertical-align:-0.065em\"> gibt es genau eine ganze Zahl <img class=\"fm\" src=\"FM:f-015.svg\" alt=\"q\" style=\"height:0.894em;vertical-align:-0.357em\"> und genau ein <img class=\"fm\" src=\"FM:f-016.svg\" alt=\"r\" style=\"height:0.586em;vertical-align:-0.059em\"> mit <img class=\"fm\" src=\"FM:f-017.svg\" alt=\"a = q \\cdot b + r\" style=\"height:1.109em;vertical-align:-0.357em\"> und <img class=\"fm\" src=\"FM:f-018.svg\" alt=\"0 \\le r &lt; b\" style=\"height:0.875em;vertical-align:-0.123em\">.",
"eingefuehrt": "bekannt aus dem Grundjahr; 2.2 Stellenwertweg, Etappe 3",
"wieder": "3.2 (als Satz), 3.3, ▲ 3, 6.1"
},
{
"farbe": "aktion",
"key": "euklid",
"name": "Euklidischer Algorithmus",
"art": "Verfahren",
"text": "Teilen mit Rest, wiederholt: Man ersetzt das Paar <img class=\"fm\" src=\"FM:f-019.svg\" alt=\"(a, b)\" style=\"height:1.176em;vertical-align:-0.163em\"> durch <img class=\"fm\" src=\"FM:f-020.svg\" alt=\"(b, r)\" style=\"height:1.176em;vertical-align:-0.163em\">, bis der Rest <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> ist. Der letzte Rest, der nicht <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> ist, ist <img class=\"fm\" src=\"FM:f-022.svg\" alt=\"\\operatorname{ggT}(a, b)\" style=\"height:1.418em;vertical-align:-0.405em\">. Rückwärts gelesen schreibt er den ggT als Summe von Vielfachen von <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\">.",
"eingefuehrt": "bekannt aus dem Grundjahr; 3.2 Euklidpfad, Etappe 2",
"wieder": "3.3, ▲ 3, ▲ 6"
},
{
"farbe": "aktion",
"key": "aequivalenz",
"name": "Äquivalenzumformung",
"art": "Verfahren",
"text": "Eine Umformung, die die Lösungsmenge einer Gleichung nicht ändert, etwa auf beiden Seiten dasselbe addieren oder beide Seiten mit derselben Zahl ungleich <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> multiplizieren. Sie lässt sich rückgängig machen.",
"eingefuehrt": "4.1 Schachtelpfad, Etappe 3",
"wieder": "4.2, 4.3, 5.2"
},
{
"farbe": "aktion",
"key": "einschachteln",
"name": "Einschachteln",
"art": "Verfahren",
"text": "Eine gesuchte Zahl zwischen immer engere Grenzen bringen, etwa indem man das Intervall jedes Mal halbiert. Die Grenzen kommen der Zahl so nahe, wie man will.",
"eingefuehrt": "4.2 Doppelweg, Etappe 1",
"wieder": "▲ 4, 6.2, 6.3"
},
{
"farbe": "didaktik",
"key": "aspekte",
"name": "Aspekte",
"art": "Didaktik",
"text": "Ein Begriff hat mehrere Aspekte, und Lernende brauchen tragfähige Grundvorstellungen davon. Bei jedem neuen Begriff fragen Sie: Welche Aspekte hat er, und welche werden im Unterricht angesprochen?",
"eingefuehrt": "1.1 Buchstabenweg, Etappe 4 (Variablenaspekte)",
"wieder": "1.2 (Variablenaspekte), 2.1 (Zahlaspekte), 5.2 (Minuszeichen), 5.3 (Bruchaspekte)"
},
{
"farbe": "didaktik",
"key": "loesungswege",
"name": "Multiple Lösungswege",
"art": "Didaktik",
"text": "Aufgaben wählen, die mehrere Wege zulassen, die Wege sichtbar machen und vergleichen.",
"eingefuehrt": "1.2 Hölzchenweg, Etappe 1",
"wieder": "1.3, ▲ 2, 3.1, 4.2"
},
{
"farbe": "didaktik",
"key": "darstellungswechsel",
"name": "Darstellungswechsel",
"art": "Didaktik",
"text": "Zwischen Darstellungen wechseln: handelnd, bildlich, symbolisch (EIS) und zwischen den Registern nach Duval. Ein Begriff wird erst im Wechsel zwischen seinen Darstellungen greifbar.",
"eingefuehrt": "EIS bekannt aus MA01.03; 1.3 Formelpfad, Etappe 1 (Duval)",
"wieder": "3.1, 3.2, 3.3, ▲ 3, 4.1, 4.2, ▲ 4, ▲ 5, ▲ 6"
},
{
"farbe": "didaktik",
"key": "ueben",
"name": "Intelligentes Üben",
"art": "Didaktik",
"text": "Üben, das entdeckungsoffen, selbstdifferenzierend und reflexiv ist: «Übend entdecken, entdeckend üben» (Winter). Vergleichsaufgaben gehören dazu: Sie lassen Wege vergleichen und fördern die Flexibilität.",
"eingefuehrt": "bekannt aus MA01.03; 3.3 Kalenderrunde, Etappe 4",
"wieder": "4.2, 4.3"
},
{
"farbe": "didaktik",
"key": "operativ",
"name": "Operatives Prinzip",
"art": "Didaktik",
"text": "Ein Objekt untersuchen, indem man es systematisch verändert und beobachtet, was dabei mit seinen Eigenschaften geschieht.",
"eingefuehrt": "bekannt aus MA01.01 und MA01.03; 2.2 Stellenwertweg, Etappe 4",
"wieder": "▲ 1, 4.3, 5.2, 5.3"
},
{
"farbe": "didaktik",
"key": "genetisch",
"name": "Genetisches Prinzip",
"art": "Didaktik",
"text": "Mathematik so entwickeln, wie sie entstehen konnte: von einem Problem aus, Schritt für Schritt, sodass Begriffe und Begründungen als Antwort auf eine Frage entstehen.",
"eingefuehrt": "5.1 Baustellenweg, Etappe 4",
"wieder": "5.2"
},
{
"farbe": "didaktik",
"key": "hindernis",
"name": "Epistemologisches Hindernis",
"art": "Didaktik",
"text": "Eine Vorstellung, die in einem Bereich gut trägt, wird in einem neuen Bereich zum Hindernis, etwa «Multiplizieren vergrössert» beim Rechnen mit Brüchen. Solche Hindernisse lassen sich nicht umgehen, nur bewusst überwinden.",
"eingefuehrt": "5.2 Minusschlaufe, Etappe 2",
"wieder": "5.1, 6.1, 6.2"
}
];
var ORTE = [
{
"key": "begruenden",
"name": "Begründen",
"touren": "1.2 Hölzchenweg, 1.3 Formelpfad, 3.1 Quersummensteig, 3.2 Euklidpfad, 4.1 Schachtelpfad, 6.1 Kommapfad, 6.2 Wurzelpfad",
"text": "Ein Beweis zeigt, warum eine Aussage in jedem Fall gilt, etwa für jede Nummer einer Folge. Beispiele bestätigen nur, auch sehr viele; als Vorstufe zur Vermutung sind sie trotzdem wertvoll.",
"fund": "1.2, Etappe 4",
"begriffe": [
{
"key": "abstandsargument",
"name": "Abstandsargument",
"text": "Widerspruchsbeweis für <img class=\"fm\" src=\"FM:f-024.svg\" alt=\"0{,}\\overline9 = 1\" style=\"height:1.172em;vertical-align:-0.163em\">: Hätten <img class=\"fm\" src=\"FM:f-025.svg\" alt=\"0{,}\\overline9\" style=\"height:1.172em;vertical-align:-0.163em\"> und <img class=\"fm\" src=\"FM:f-026.svg\" alt=\"1\" style=\"height:0.757em;vertical-align:-0.059em\"> einen Abstand <img class=\"fm\" src=\"FM:f-027.svg\" alt=\"d &gt; 0\" style=\"height:0.818em;vertical-align:-0.065em\">, so läge ein Stück <img class=\"fm\" src=\"FM:f-028.svg\" alt=\"0{,}99\\ldots9\" style=\"height:0.881em;vertical-align:-0.163em\"> mit Abstand <img class=\"fm\" src=\"FM:f-029.svg\" alt=\"\\tfrac1{10^n} &lt; d\" style=\"height:1.704em;vertical-align:-0.480em\"> näher bei 1 und wäre grösser als <img class=\"fm\" src=\"FM:f-025.svg\" alt=\"0{,}\\overline9\" style=\"height:1.172em;vertical-align:-0.163em\"> selbst. Also gibt es keinen Abstand.",
"fund": "6.1, Etappe 4"
},
{
"key": "allaussage",
"name": "Allaussage",
"text": "Eine Aussage der Form «Für <i>alle</i> Zahlen gilt …», etwa eine Teilbarkeitsregel. Ein einziges Gegenbeispiel widerlegt sie; Beispiele beweisen sie nie.",
"fund": "3.1, Etappe 1"
},
{
"name": "Axiom",
"siehe": "Natürliche Zahl",
"skey": "axiom",
"wk": "axiome"
},
{
"key": "formalerbeweis",
"name": "formaler Beweis",
"wk": "formal",
"fund": "1.2, Etappe 4"
},
{
"key": "gegenbeispiel",
"name": "Gegenbeispiel",
"wk": "gegenbeispiel",
"fund": "1.3, Etappe 2"
},
{
"key": "genaudannwenn",
"name": "Genau-dann-wenn",
"text": "Gelten ein Satz und seine Umkehrung, sagt man «<img class=\"fm\" src=\"FM:f-011.svg\" alt=\"A\" style=\"height:0.777em;vertical-align:-0.059em\"> genau dann, wenn <img class=\"fm\" src=\"FM:f-012.svg\" alt=\"B\" style=\"height:0.767em;vertical-align:-0.059em\">» und schreibt <img class=\"fm\" src=\"FM:f-030.svg\" alt=\"A \\Leftrightarrow B\" style=\"height:0.777em;vertical-align:-0.059em\">. Ein Beweis dafür hat immer zwei Teile; wer nur eine Richtung beweist, hat die Aussage nicht bewiesen.",
"fund": "6.1, Etappe 3"
},
{
"key": "generischesbeispiel",
"name": "generisches Beispiel",
"wk": "generisch",
"fund": "1.2, Etappe 4"
},
{
"key": "ikonischerbeweis",
"name": "ikonischer Beweis",
"wk": "ikonisch",
"fund": "1.2, Etappe 4"
},
{
"key": "satzundumkehrung",
"name": "Satz und Umkehrung",
"wk": "umkehrung",
"fund": "4.1, Etappe 3, ausgebaut in 6.1, Etappe 3"
},
{
"key": "vermutung",
"name": "Vermutung",
"text": "Endlich viele Zahlen legen einen Term nicht fest; ein Term aus Bild oder Tabelle ist darum zunächst eine Vermutung. Richtig ist er erst im Bezug auf die Regel der Folge, und beweisen heisst: zeigen, dass er für jede Nummer zu ihr passt.",
"fund": "1.2, Etappe 4"
},
{
"name": "vollständige Induktion",
"siehe": "Natürliche Zahl",
"skey": "vollstaendigeinduktion",
"wk": "induktion"
},
{
"key": "widerspruchsbeweis",
"name": "Widerspruchsbeweis",
"wk": "widerspruch",
"fund": "3.2, Etappe 4"
}
]
},
{
"key": "didaktik",
"name": "Didaktik",
"touren": "1.1 Buchstabenweg, 1.3 Formelpfad, 2.2 Stellenwertweg, 5.1 Baustellenweg, 5.2 Minusschlaufe, 5.3 Bruchsteig, 6.2 Wurzelpfad",
"text": "Hier geht es um das Lernen und den Unterricht: wie Lernende einen Begriff auffassen, wo sie stolpern und wie Unterricht ihnen weiterhilft. Lernende stolpern oft, wo auch die Mathematik lange gebraucht hat.",
"fund": "1.1, Etappe 3",
"begriffe": [
{
"key": "darstellungswechsel",
"name": "Darstellungswechsel (EIS, Duval)",
"wk": "darstellungswechsel",
"fund": "1.3, Etappe 1"
},
{
"key": "epistemologischeshindernis",
"name": "epistemologisches Hindernis",
"wk": "hindernis",
"fund": "5.2, Etappe 2"
},
{
"key": "fehlvorstellungenwurzeln",
"name": "Fehlvorstellungen zu Wurzeln",
"text": "Typisch sind vier: Näherung gleich Wert (<img class=\"fm\" src=\"FM:f-031.svg\" alt=\"\\sqrt 2 = 1{,}41\" style=\"height:1.128em;vertical-align:-0.163em\">), der Rechner ist exakt, irrational heisst ungenau, und die Wurzel ist proportional (halbe Zahl, halbe Wurzel). Dahinter steht ein epistemologisches Hindernis: Auch die Mathematik klärte erst im 19. Jahrhundert, was eine irrationale Zahl ist.",
"fund": "6.2, Etappe 4"
},
{
"key": "genetischesprinzip",
"name": "genetisches Prinzip",
"wk": "genetisch",
"fund": "5.1, Etappe 4"
},
{
"key": "grundvorstellung",
"name": "Grundvorstellung, Aspekt",
"wk": "aspekte",
"fund": "1.1, Etappe 4"
},
{
"key": "intelligentesueben",
"name": "intelligentes Üben",
"wk": "ueben",
"fund": "3.3, Etappe 4"
},
{
"key": "operativesprinzip",
"name": "operatives Prinzip",
"wk": "operativ",
"fund": "2.2, Etappe 4; erklärt in 5.3, Etappe 2"
},
{
"key": "vergleichsaufgaben",
"name": "Vergleichsaufgaben",
"text": "Lösungen oder Aufgaben, die sich in einem Punkt unterscheiden, stehen nebeneinander und werden beurteilt, statt neu gerechnet, etwa drei Ansätze für dasselbe Gleichungssystem: Welcher stimmt, welcher ist kürzer? Eine Form des intelligenten Übens.",
"fund": "4.2, Etappe 3"
}
]
},
{
"key": "folge",
"name": "Folge",
"touren": "1.2 Hölzchenweg, ▲ 1 Zahlendreiecke",
"text": "Eine Folge gibt zu jeder Nummer <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> eine Zahl oder eine Figur an, etwa Häuser aus Hölzchen. Gesucht ist ein Term für die <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\">-te Zahl; endlich viele Zahlen legen ihn nicht fest, erst eine Regel, wie die Folge weitergeht.",
"fund": "1.2, Etappe 1 und 4",
"begriffe": [
{
"key": "differenzenschema",
"name": "Differenzenschema",
"text": "Unter eine Folge schreibt man, um wie viel sie von Zahl zu Zahl wächst, jede Differenz schräg unter ihre beiden Zahlen; von diesen 1. Differenzen bildet man nach Bedarf die 2. Differenz usw. Am Punktmuster ist die 1. Differenz das Angelegte, die 2. Differenz sein Zuwachs.",
"fund": "1.2, Etappe 3"
},
{
"key": "fibonacci",
"name": "Fibonacci-Folge",
"text": "Bei ihr ist die Differenz zweier Nachbarn die Zahl davor. Sie kehrt in ihren Differenzen wieder, keine Differenz wird konstant, und die Methode über die Differenzen versagt.",
"fund": "1.2, Etappe 3"
},
{
"key": "figurenfolge",
"name": "Figurenfolge",
"text": "Eine Folge von Figuren, die nach einem Muster wachsen, etwa Häuser aus Hölzchen. Gesucht ist ein Term für die Anzahl in der <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\">-ten Figur; man findet ihn über eine geschickte Gliederung der Figur.",
"fund": "1.2, Etappe 1"
},
{
"key": "figuriertezahlen",
"name": "Figurierte Zahlen, Vieleckszahlen",
"text": "Zahlen, die man als Steine zu Figuren legen kann. Eine Zahl heisst Dreieckszahl <img class=\"fm\" src=\"FM:f-032.svg\" alt=\"D_n\" style=\"height:0.941em;vertical-align:-0.210em\">, Quadratzahl <img class=\"fm\" src=\"FM:f-033.svg\" alt=\"Q_n\" style=\"height:0.938em;vertical-align:-0.210em\"> oder Fünfeckzahl <img class=\"fm\" src=\"FM:f-034.svg\" alt=\"F_n\" style=\"height:0.920em;vertical-align:-0.210em\">, wenn man so viele Steine zu einem regelmässigen Dreieck, Quadrat oder Fünfeck legen kann; alle Vieleckszahlen setzen sich aus Dreieckszahlen zusammen.",
"fund": "1.2, Etappe 2"
},
{
"key": "linearequadratischefolge",
"name": "Lineare, quadratische Folge",
"text": "Ist die Differenz immer gleich <img class=\"fm\" src=\"FM:f-035.svg\" alt=\"d\" style=\"height:0.812em;vertical-align:-0.059em\">, heisst die Folge linear: <img class=\"fm\" src=\"FM:f-036.svg\" alt=\"a_n = a_1 + (n - 1) \\cdot d = d \\cdot n + (a_1 - d)\" style=\"height:1.322em;vertical-align:-0.309em\">. Ist die 2. Differenz konstant, vergleicht man mit <img class=\"fm\" src=\"FM:f-037.svg\" alt=\"c \\cdot n^2\" style=\"height:1.021em;vertical-align:-0.059em\"> (halbe 2. Differenz) und erhält einen linearen Rest.",
"fund": "1.2, Etappe 3"
},
{
"key": "pascalzahl",
"name": "Pascalsches Dreieck, Pascal-Zahl <img class=\"fm\" src=\"FM:f-038.svg\" alt=\"\\binom{n}{k}\" style=\"height:2.214em;vertical-align:-0.927em\">, Binomialkoeffizient",
"text": "Im Pascalschen Dreieck steht am Rand immer 1, jede andere Zahl ist die Summe der beiden Zahlen schräg darüber. Die Zahl an der Stelle <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> in Zeile <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\">, beide ab 0 gezählt, heisst Pascal-Zahl <img class=\"fm\" src=\"FM:f-038.svg\" alt=\"\\binom{n}{k}\" style=\"height:2.214em;vertical-align:-0.927em\">, gelesen «<img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> über <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\">»; für <img class=\"fm\" src=\"FM:f-040.svg\" alt=\"k &gt; n\" style=\"height:0.818em;vertical-align:-0.065em\"> ist <img class=\"fm\" src=\"FM:f-041.svg\" alt=\"\\binom{n}{k} = 0\" style=\"height:2.214em;vertical-align:-0.927em\">. Zeile <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> enthält die Zahlen vor den Summanden von <img class=\"fm\" src=\"FM:f-042.svg\" alt=\"(a + b)^n\" style=\"height:1.144em;vertical-align:-0.131em\">. In der Kombinatorik heissen die Pascal-Zahlen Binomialkoeffizienten.",
"fund": "▲ 1, Etappe 1 und 2"
},
{
"key": "rekursivdirekt",
"name": "Rekursiv, direkt (explizit)",
"text": "Eine <i>rekursive</i> Beschreibung sagt, wie man von einer Figur zur nächsten kommt («immer 3 dazu»); ein <i>direkter</i> (expliziter) Term liefert jede Figur auf einmal, etwa <img class=\"fm\" src=\"FM:f-043.svg\" alt=\"6 + 3 \\cdot (n - 1)\" style=\"height:1.144em;vertical-align:-0.131em\">. Bei den Dreieckszahlen: <img class=\"fm\" src=\"FM:f-044.svg\" alt=\"D_n = D_{n - 1} + n\" style=\"height:1.041em;vertical-align:-0.309em\"> und <img class=\"fm\" src=\"FM:f-045.svg\" alt=\"D_n = \\frac{n(n + 1)}{2}\" style=\"height:1.956em;vertical-align:-0.480em\">.",
"fund": "1.2, Etappe 2"
}
]
},
{
"key": "ganzezahl",
"name": "Ganze Zahl",
"touren": "2.1 Zählpfad, 5.1 Baustellenweg, 5.2 Minusschlaufe",
"text": "Eine ganze Zahl ist eine Klasse äquivalenter Paare natürlicher Zahlen; die Menge dieser Klassen heisst <img class=\"fm\" src=\"FM:f-046.svg\" alt=\"\\mathbb{Z}\" style=\"height:0.762em;vertical-align:-0.048em\">. Anschaulich setzt man den Zahlenstrahl über die Null hinaus nach links fort: <img class=\"fm\" src=\"FM:f-047.svg\" alt=\"\\mathbb{Z} = \\{\\ldots, -2, -1, 0, 1, 2, \\ldots\\}\" style=\"height:1.056em;vertical-align:-0.229em\">.",
"fund": "5.1, Etappe 2; 5.2, Etappe 2",
"begriffe": [
{
"key": "betrag",
"name": "Betrag",
"text": "Der Betrag <img class=\"fm\" src=\"FM:f-048.svg\" alt=\"|a|\" style=\"height:1.056em;vertical-align:-0.229em\"> ist der Abstand von <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> zur Null: <img class=\"fm\" src=\"FM:f-049.svg\" alt=\"|a| = a\" style=\"height:1.056em;vertical-align:-0.229em\"> für <img class=\"fm\" src=\"FM:f-050.svg\" alt=\"a \\ge 0\" style=\"height:0.839em;vertical-align:-0.125em\"> und <img class=\"fm\" src=\"FM:f-051.svg\" alt=\"|a| = -a\" style=\"height:1.056em;vertical-align:-0.229em\"> für <img class=\"fm\" src=\"FM:f-052.svg\" alt=\"a &lt; 0\" style=\"height:0.774em;vertical-align:-0.059em\">. So ist <img class=\"fm\" src=\"FM:f-053.svg\" alt=\"|-3| = |3| = 3\" style=\"height:1.056em;vertical-align:-0.229em\">.",
"fund": "5.2, Etappe 2"
},
{
"name": "epistemologisches Hindernis",
"siehe": "Didaktik",
"skey": "epistemologischeshindernis",
"wk": "hindernis"
},
{
"key": "gegenzahl",
"name": "Gegenzahl",
"text": "Der Pfeil <img class=\"fm\" src=\"FM:f-054.svg\" alt=\"(b, a)\" style=\"height:1.176em;vertical-align:-0.163em\"> ist so lang wie <img class=\"fm\" src=\"FM:f-019.svg\" alt=\"(a, b)\" style=\"height:1.176em;vertical-align:-0.163em\">, zeigt aber in die andere Richtung; er ist die Gegenzahl von <img class=\"fm\" src=\"FM:f-019.svg\" alt=\"(a, b)\" style=\"height:1.176em;vertical-align:-0.163em\">. Die Gegenzahl <img class=\"fm\" src=\"FM:f-055.svg\" alt=\"-a\" style=\"height:0.570em;vertical-align:-0.059em\"> von <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> ist die Zahl mit <img class=\"fm\" src=\"FM:f-056.svg\" alt=\"a + (-a) = 0\" style=\"height:1.144em;vertical-align:-0.131em\">, am Zahlenstrahl das Spiegelbild von <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> an der Null.",
"fund": "5.1, Etappe 2"
},
{
"key": "gruppe",
"name": "Gruppe",
"text": "Eine Menge mit einer Verknüpfung <img class=\"fm\" src=\"FM:f-057.svg\" alt=\"\\circ\" style=\"height:0.426em;vertical-align:-0.045em\"> heisst Gruppe, wenn sie abgeschlossen und assoziativ ist, ein neutrales Element hat und zu jedem Element ein inverses, das es rückgängig macht. Gilt ausserdem <img class=\"fm\" src=\"FM:f-058.svg\" alt=\"x \\circ y = y \\circ x\" style=\"height:0.947em;vertical-align:-0.410em\">, heisst sie kommutativ. <img class=\"fm\" src=\"FM:f-059.svg\" alt=\"(\\mathbb{Z}, +)\" style=\"height:1.176em;vertical-align:-0.163em\"> ist eine kommutative Gruppe: Neutral ist <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\">, invers zu <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> ist <img class=\"fm\" src=\"FM:f-055.svg\" alt=\"-a\" style=\"height:0.570em;vertical-align:-0.059em\">. <img class=\"fm\" src=\"FM:f-060.svg\" alt=\"(\\mathbb{N}, +)\" style=\"height:1.176em;vertical-align:-0.163em\"> ist keine, denn ausser <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> hat keine Zahl ein Inverses.",
"fund": "5.1, Etappe 1"
},
{
"key": "kleiner",
"name": "kleiner (bei ganzen Zahlen)",
"text": "<img class=\"fm\" src=\"FM:f-061.svg\" alt=\"a &lt; b\" style=\"height:0.812em;vertical-align:-0.059em\"> heisst: <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> liegt auf dem Zahlenstrahl links von <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\">, etwa <img class=\"fm\" src=\"FM:f-062.svg\" alt=\"-5 &lt; -3\" style=\"height:0.774em;vertical-align:-0.059em\">. Die aus <img class=\"fm\" src=\"FM:f-063.svg\" alt=\"\\mathbb{N}\" style=\"height:0.723em;vertical-align:-0.045em\"> mitgebrachten Vorstellungen «weniger der Anzahl nach» und «kommt beim Zählen früher» tragen in <img class=\"fm\" src=\"FM:f-046.svg\" alt=\"\\mathbb{Z}\" style=\"height:0.762em;vertical-align:-0.048em\"> nicht mehr; tragfähig ist «weiter links», kälter auf dem Thermometer, ärmer auf dem Konto.",
"fund": "5.2, Etappe 2"
},
{
"key": "kontomodell",
"name": "Kontomodell",
"text": "Der Kontostand ist eine Zahl über oder unter null; Geldscheine sind positiv, Schuldscheine negativ, bekommen heisst addieren, abgeben heisst subtrahieren. Einen Schuldschein abgeben wirkt wie einen Geldschein bekommen: <img class=\"fm\" src=\"FM:f-064.svg\" alt=\"a - (-b) = a + b\" style=\"height:1.144em;vertical-align:-0.131em\">. Beim Multiplizieren trägt das Modell nicht mehr.",
"fund": "5.2, Etappe 1"
},
{
"key": "paarnatuerlicherzahlen",
"name": "Paar natürlicher Zahlen",
"text": "Ein Paar <img class=\"fm\" src=\"FM:f-019.svg\" alt=\"(a, b)\" style=\"height:1.176em;vertical-align:-0.163em\"> natürlicher Zahlen steht für die Differenz <img class=\"fm\" src=\"FM:f-065.svg\" alt=\"b - a\" style=\"height:0.812em;vertical-align:-0.059em\">, ohne sie auszurechnen. Zwei Paare stehen für dieselbe ganze Zahl, wenn sie äquivalent sind: <img class=\"fm\" src=\"FM:f-066.svg\" alt=\"(a, b) \\sim (c, d) :\\Longleftrightarrow a + d = b + c\" style=\"height:1.176em;vertical-align:-0.163em\">; eine ganze Zahl ist eine Klasse äquivalenter Paare.",
"fund": "5.1, Etappe 2"
},
{
"key": "pfeilmodell",
"name": "Pfeilmodell",
"text": "Eine ganze Zahl wird als Pfeil gezeichnet: Seine Länge ist der Betrag, seine Richtung das Vorzeichen (nach rechts positiv, nach links negativ); wo er liegt, spielt keine Rolle. Der Pfeil von <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> nach <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\"> steht für <img class=\"fm\" src=\"FM:f-065.svg\" alt=\"b - a\" style=\"height:0.812em;vertical-align:-0.059em\">.",
"fund": "5.2, Etappe 1"
},
{
"key": "rollendesminuszeichens",
"name": "Rollen des Minuszeichens",
"text": "Das Minuszeichen hat drei Rollen: Vorzeichen, Teil des Namens einer negativen Zahl wie in <img class=\"fm\" src=\"FM:f-067.svg\" alt=\"-4\" style=\"height:0.737em;vertical-align:-0.059em\">; zweistelliges Rechenzeichen, die Subtraktion <img class=\"fm\" src=\"FM:f-068.svg\" alt=\"a - b\" style=\"height:0.812em;vertical-align:-0.059em\">; einstelliges Rechenzeichen, die Gegenzahl <img class=\"fm\" src=\"FM:f-055.svg\" alt=\"-a\" style=\"height:0.570em;vertical-align:-0.059em\">, also die Lösung von <img class=\"fm\" src=\"FM:f-069.svg\" alt=\"a + x = 0\" style=\"height:0.786em;vertical-align:-0.071em\">. Darum ist <img class=\"fm\" src=\"FM:f-055.svg\" alt=\"-a\" style=\"height:0.570em;vertical-align:-0.059em\"> nicht immer negativ: Für <img class=\"fm\" src=\"FM:f-070.svg\" alt=\"a = -4\" style=\"height:0.737em;vertical-align:-0.059em\"> ist <img class=\"fm\" src=\"FM:f-071.svg\" alt=\"-a = 4\" style=\"height:0.737em;vertical-align:-0.059em\">.",
"fund": "5.2, Etappe 2"
},
{
"key": "vorzeichenregeln",
"name": "Vorzeichenregeln",
"text": "Sollen in <img class=\"fm\" src=\"FM:f-046.svg\" alt=\"\\mathbb{Z}\" style=\"height:0.762em;vertical-align:-0.048em\"> Kommutativ-, Assoziativ- und Distributivgesetz und <img class=\"fm\" src=\"FM:f-056.svg\" alt=\"a + (-a) = 0\" style=\"height:1.144em;vertical-align:-0.131em\"> gelten, dann folgt <img class=\"fm\" src=\"FM:f-072.svg\" alt=\"-(-a) = a\" style=\"height:1.144em;vertical-align:-0.131em\">, <img class=\"fm\" src=\"FM:f-073.svg\" alt=\"(-a) + (-b) = -(a + b)\" style=\"height:1.144em;vertical-align:-0.131em\">, <img class=\"fm\" src=\"FM:f-074.svg\" alt=\"a \\cdot (-b) = -(a \\cdot b)\" style=\"height:1.144em;vertical-align:-0.131em\"> und <img class=\"fm\" src=\"FM:f-075.svg\" alt=\"(-a) \\cdot (-b) = a \\cdot b\" style=\"height:1.144em;vertical-align:-0.131em\">. Beim Multiplizieren und Dividieren ergeben gleiche Vorzeichen <img class=\"fm\" src=\"FM:f-076.svg\" alt=\"+\" style=\"height:0.620em;vertical-align:-0.071em\">, verschiedene <img class=\"fm\" src=\"FM:f-077.svg\" alt=\"-\" style=\"height:0.416em;vertical-align:-0.045em\">; subtrahieren heisst die Gegenzahl addieren.",
"fund": "5.2, Etappe 3"
},
{
"key": "zahlenpfeil",
"name": "Zahlenpfeil",
"text": "Ein Paar <img class=\"fm\" src=\"FM:f-019.svg\" alt=\"(a, b)\" style=\"height:1.176em;vertical-align:-0.163em\"> natürlicher Zahlen deutet man als Pfeil vom Punkt <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> zum Punkt <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\"> auf dem Zahlenstrahl. Pfeile gleicher Länge und Richtung stehen für dieselbe Zahl; addieren heisst Pfeile aneinanderhängen.",
"fund": "5.1, Etappe 2"
},
{
"key": "zahlenstrahl",
"name": "Zahlenstrahl",
"wk": "zahlenstrahl",
"fund": "2.1, Etappe 1"
}
]
},
{
"key": "gleichung",
"name": "Gleichung",
"touren": "1.3 Formelpfad, 4.1 Schachtelpfad, 4.2 Doppelweg, 4.3 Quadratrunde, ▲ 4 Cardanos Pass, 6.2 Wurzelpfad",
"text": "Eine Gleichung besteht aus zwei Termen, die durch ein Gleichheitszeichen verbunden sind. Setzt man für die Variablen Zahlen aus einer Grundmenge ein, entsteht eine wahre oder eine falsche Aussage.",
"fund": "4.1, Etappe 1",
"begriffe": [
{
"name": "Algorithmus",
"siehe": "Natürliche Zahl",
"skey": "algorithmus",
"wk": "algorithmus"
},
{
"key": "allgemeingueltig",
"name": "allgemeingültig",
"text": "Eine Gleichung, die jede Zahl wahr macht, <img class=\"fm\" src=\"FM:f-078.svg\" alt=\"L = G\" style=\"height:0.757em;vertical-align:-0.059em\">; ihre beiden Seiten sind gleichwertige Terme. Beim Umformen bleibt eine wahre Aussage: <img class=\"fm\" src=\"FM:f-079.svg\" alt=\"2(x + 2) = 2x + 4 \\;\\Leftrightarrow\\; 4 = 4\" style=\"height:1.144em;vertical-align:-0.131em\">.",
"fund": "4.1, Etappe 3"
},
{
"key": "anzahlloesungen",
"name": "Anzahl der Lösungen",
"text": "Eine quadratische Gleichung hat keine, eine oder zwei Lösungen: so viele, wie die Parabel die Gerade schneidet. Bei <img class=\"fm\" src=\"FM:f-080.svg\" alt=\"x^2 = c\" style=\"height:1.021em;vertical-align:-0.059em\"> sind es zwei für <img class=\"fm\" src=\"FM:f-081.svg\" alt=\"c &gt; 0\" style=\"height:0.780em;vertical-align:-0.065em\">, eine für <img class=\"fm\" src=\"FM:f-082.svg\" alt=\"c = 0\" style=\"height:0.774em;vertical-align:-0.059em\"> und keine für <img class=\"fm\" src=\"FM:f-083.svg\" alt=\"c &lt; 0\" style=\"height:0.774em;vertical-align:-0.059em\">. Rechnerisch entscheidet die Diskriminante.",
"fund": "4.3, Etappe 1"
},
{
"key": "aequivalentegleichungen",
"name": "äquivalente Gleichungen",
"text": "Zwei Gleichungen heissen äquivalent bezüglich einer Grundmenge <img class=\"fm\" src=\"FM:f-084.svg\" alt=\"G\" style=\"height:0.746em;vertical-align:-0.059em\">, wenn sie dieselbe Lösungsmenge haben. Man schreibt <img class=\"fm\" src=\"FM:f-085.svg\" alt=\"\\Leftrightarrow\" style=\"height:0.595em;vertical-align:-0.045em\"> zwischen sie. Ebenso heissen zwei Gleichungssysteme äquivalent, wenn sie dieselbe Lösungsmenge haben.",
"fund": "4.1, Etappe 3"
},
{
"key": "aequivalenzumformung",
"name": "Äquivalenzumformung",
"wk": "aequivalenz",
"fund": "4.1, Etappe 3"
},
{
"key": "cardanosformel",
"name": "Cardanos Formel",
"text": "Die Gleichung <img class=\"fm\" src=\"FM:f-086.svg\" alt=\"x^3 + px = q\" style=\"height:1.365em;vertical-align:-0.386em\"> mit positiven <img class=\"fm\" src=\"FM:f-087.svg\" alt=\"p\" style=\"height:0.923em;vertical-align:-0.386em\"> und <img class=\"fm\" src=\"FM:f-015.svg\" alt=\"q\" style=\"height:0.894em;vertical-align:-0.357em\"> hat die Lösung <img class=\"fm\" src=\"FM:f-088.svg\" alt=\"x = \\dritt{U} - \\dritt{V}\" style=\"height:1.116em;vertical-align:-0.138em\"> mit <img class=\"fm\" src=\"FM:f-089.svg\" alt=\"U = \\frac{q}{2} + \\sqrt{(\\frac{q}{2})^2 + (\\frac{p}{3})^3}\" style=\"height:1.783em;vertical-align:-0.485em\"> und <img class=\"fm\" src=\"FM:f-090.svg\" alt=\"V = U - q\" style=\"height:1.074em;vertical-align:-0.357em\">. Die Idee: <img class=\"fm\" src=\"FM:f-091.svg\" alt=\"x = u - v\" style=\"height:0.579em;vertical-align:-0.059em\"> setzen, den Würfel um die Ecke <img class=\"fm\" src=\"FM:f-092.svg\" alt=\"v^3\" style=\"height:1.035em;vertical-align:-0.056em\"> ergänzen und mit Vieta auf eine quadratische Gleichung zurückführen.",
"fund": "▲ 4, Etappe 3"
},
{
"key": "casusirreducibilis",
"name": "Casus irreducibilis",
"text": "Der Fall, in dem eine Gleichung <img class=\"fm\" src=\"FM:f-086.svg\" alt=\"x^3 + px = q\" style=\"height:1.365em;vertical-align:-0.386em\"> drei verschiedene reelle Lösungen hat: Dann steht in Cardanos Formel immer eine negative Zahl unter der Quadratwurzel. Beispiel ist <img class=\"fm\" src=\"FM:f-093.svg\" alt=\"x^3 = 15x + 4\" style=\"height:1.050em;vertical-align:-0.071em\"> mit der Lösung <img class=\"fm\" src=\"FM:f-094.svg\" alt=\"4\" style=\"height:0.737em;vertical-align:-0.059em\">.",
"fund": "▲ 4, Etappe 4"
},
{
"key": "diskriminante",
"name": "Diskriminante",
"text": "Für <img class=\"fm\" src=\"FM:f-095.svg\" alt=\"ax^2 + bx + c = 0\" style=\"height:1.033em;vertical-align:-0.071em\"> heisst <img class=\"fm\" src=\"FM:f-096.svg\" alt=\"D = b^2 - 4ac\" style=\"height:1.021em;vertical-align:-0.059em\"> die Diskriminante. Ist <img class=\"fm\" src=\"FM:f-097.svg\" alt=\"D &gt; 0\" style=\"height:0.797em;vertical-align:-0.065em\">, gibt es zwei Lösungen, bei <img class=\"fm\" src=\"FM:f-098.svg\" alt=\"D = 0\" style=\"height:0.791em;vertical-align:-0.059em\"> genau eine, bei <img class=\"fm\" src=\"FM:f-099.svg\" alt=\"D &lt; 0\" style=\"height:0.791em;vertical-align:-0.059em\"> keine.",
"fund": "4.3, Etappe 2"
},
{
"key": "einschachteln",
"name": "Einschachteln",
"wk": "einschachteln",
"fund": "4.2, Etappe 1"
},
{
"key": "folgerung",
"name": "Folgerung",
"text": "Ein Schritt, der nur in eine Richtung gilt (<img class=\"fm\" src=\"FM:f-100.svg\" alt=\"\\Rightarrow\" style=\"height:0.632em;vertical-align:-0.045em\">): Aus <img class=\"fm\" src=\"FM:f-101.svg\" alt=\"x = -3\" style=\"height:0.774em;vertical-align:-0.059em\"> folgt <img class=\"fm\" src=\"FM:f-102.svg\" alt=\"x^2 = 9\" style=\"height:1.021em;vertical-align:-0.059em\">, aber nicht umgekehrt. Dabei können Lösungen hinzukommen; dass am Ende etwas Wahres steht, beweist dann nichts.",
"fund": "4.1, Etappe 3"
},
{
"key": "gegenoperation",
"name": "Gegenoperation",
"text": "Die Operation, die einen Rechenschritt rückgängig macht: zu <img class=\"fm\" src=\"FM:f-103.svg\" alt=\"+4\" style=\"height:0.749em;vertical-align:-0.071em\"> gehört <img class=\"fm\" src=\"FM:f-067.svg\" alt=\"-4\" style=\"height:0.737em;vertical-align:-0.059em\">, zu <img class=\"fm\" src=\"FM:f-104.svg\" alt=\"\\cdot\\,5\" style=\"height:0.747em;vertical-align:-0.059em\"> das <img class=\"fm\" src=\"FM:f-105.svg\" alt=\":5\" style=\"height:0.747em;vertical-align:-0.059em\">. Beim Auspacken macht man die Schritte in umgekehrter Reihenfolge mit ihrer Gegenoperation rückgängig.",
"fund": "4.1, Etappe 4"
},
{
"key": "gleichsetzeneinsetzenaddieren",
"name": "Gleichsetzen, Einsetzen, Addieren",
"text": "Drei Verfahren für Gleichungssysteme: beide Gleichungen nach derselben Variable auflösen und gleichsetzen; eine auflösen und in die andere einsetzen; ein Vielfaches der einen zur anderen addieren. Alle drei eliminieren eine Unbekannte, lassen sie also verschwinden; es bleibt eine Gleichung mit einer Unbekannten. Aufgelöste Gleichungen laden zum Gleichsetzen oder Einsetzen ein, passende Faktoren zum Addieren.",
"fund": "4.2, Etappe 3"
},
{
"key": "gleichungzweivariablen",
"name": "Gleichung mit zwei Variablen",
"text": "Eine Gleichung in <img class=\"fm\" src=\"FM:f-106.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-107.svg\" alt=\"y\" style=\"height:0.947em;vertical-align:-0.410em\"> wie <img class=\"fm\" src=\"FM:f-108.svg\" alt=\"2x + 5 = 3y + 3\" style=\"height:1.124em;vertical-align:-0.410em\">. Allein hat sie meist viele Lösungen; erst eine zweite Gleichung, die zugleich gelten soll, legt sie fest.",
"fund": "4.2, Etappe 1"
},
{
"key": "gleichungssystem",
"name": "Gleichungssystem (linear)",
"text": "Zwei oder mehr Gleichungen, die zugleich gelten sollen; eine Lösung ist ein Zahlenpaar, das jede Gleichung erfüllt, und die Lösungsmenge ist die Schnittmenge der einzelnen Lösungsmengen. Linear heisst das System, wenn die Variablen nur in der ersten Potenz vorkommen, ohne Produkte wie <img class=\"fm\" src=\"FM:f-109.svg\" alt=\"xy\" style=\"height:0.947em;vertical-align:-0.410em\">.",
"fund": "4.2, Etappe 1"
},
{
"key": "grundmenge",
"name": "Grundmenge",
"text": "Die Menge <img class=\"fm\" src=\"FM:f-084.svg\" alt=\"G\" style=\"height:0.746em;vertical-align:-0.059em\"> der Zahlen, die man für die Variablen einsetzen darf. Sie gehört zur Gleichung dazu: Bei den Boxen ist <img class=\"fm\" src=\"FM:f-110.svg\" alt=\"G = \\{0, 1, 2, \\ldots\\}\" style=\"height:1.056em;vertical-align:-0.229em\">, in <img class=\"fm\" src=\"FM:f-005.svg\" alt=\"\\mathbb{Q}\" style=\"height:0.762em;vertical-align:-0.070em\"> hätte dieselbe Gleichung viel mehr Lösungen.",
"fund": "1.3, Etappe 1"
},
{
"key": "loesbarkeitzahlbereich",
"name": "Lösbarkeit im Zahlbereich",
"text": "Ob eine Gleichung lösbar ist, hängt auch davon ab, welche Zahlen man zulässt: <img class=\"fm\" src=\"FM:f-111.svg\" alt=\"x + 5 = 3\" style=\"height:0.786em;vertical-align:-0.071em\"> ist erst in <img class=\"fm\" src=\"FM:f-046.svg\" alt=\"\\mathbb{Z}\" style=\"height:0.762em;vertical-align:-0.048em\"> lösbar, <img class=\"fm\" src=\"FM:f-112.svg\" alt=\"3x = 2\" style=\"height:0.774em;vertical-align:-0.059em\"> erst in <img class=\"fm\" src=\"FM:f-005.svg\" alt=\"\\mathbb{Q}\" style=\"height:0.762em;vertical-align:-0.070em\">, <img class=\"fm\" src=\"FM:f-113.svg\" alt=\"x^2 = 2\" style=\"height:1.021em;vertical-align:-0.059em\"> erst in <img class=\"fm\" src=\"FM:f-114.svg\" alt=\"\\mathbb{R}\" style=\"height:0.763em;vertical-align:-0.058em\">, <img class=\"fm\" src=\"FM:f-115.svg\" alt=\"x^2 + 1 = 0\" style=\"height:1.033em;vertical-align:-0.071em\"> in <img class=\"fm\" src=\"FM:f-114.svg\" alt=\"\\mathbb{R}\" style=\"height:0.763em;vertical-align:-0.058em\"> nicht. Jeder neue Zahlbereich schliesst eine Lücke.",
"fund": "4.3, Etappe 4"
},
{
"key": "loesung",
"name": "Lösung",
"text": "Eine Einsetzung aus der Grundmenge, die aus der Gleichung eine wahre Aussage macht. Zum Beispiel ist <img class=\"fm\" src=\"FM:f-094.svg\" alt=\"4\" style=\"height:0.737em;vertical-align:-0.059em\"> eine Lösung von <img class=\"fm\" src=\"FM:f-116.svg\" alt=\"2x + 1 = 9\" style=\"height:0.790em;vertical-align:-0.071em\">.",
"fund": "4.1, Etappe 1"
},
{
"key": "loesungzahlenpaar",
"name": "Lösung als Zahlenpaar",
"text": "Eine Lösung einer Gleichung mit zwei Variablen ist ein Zahlenpaar <img class=\"fm\" src=\"FM:f-117.svg\" alt=\"(x \\,|\\, y)\" style=\"height:1.423em;vertical-align:-0.410em\">, das beim Einsetzen eine wahre Aussage ergibt. Beim Krötenrätsel ist es <img class=\"fm\" src=\"FM:f-118.svg\" alt=\"(7 \\,|\\, 8)\" style=\"height:1.242em;vertical-align:-0.229em\">: 7 Kröten <i>und</i> 8 Enten.",
"fund": "4.2, Etappe 1"
},
{
"key": "loesungsformel",
"name": "Lösungsformel",
"text": "Die Gleichung <img class=\"fm\" src=\"FM:f-095.svg\" alt=\"ax^2 + bx + c = 0\" style=\"height:1.033em;vertical-align:-0.071em\"> mit <img class=\"fm\" src=\"FM:f-119.svg\" alt=\"a \\neq 0\" style=\"height:0.818em;vertical-align:-0.103em\"> hat die Lösungen <img class=\"fm\" src=\"FM:f-120.svg\" alt=\"x_{1,2} = (-b \\pm \\sqrt{b^2 - 4ac}\\,)/(2a)\" style=\"height:1.419em;vertical-align:-0.392em\">, falls <img class=\"fm\" src=\"FM:f-121.svg\" alt=\"b^2 - 4ac \\geq 0\" style=\"height:1.087em;vertical-align:-0.125em\"> ist, und sonst keine. Sie entsteht, wenn man die quadratische Ergänzung allgemein ausführt.",
"fund": "4.3, Etappe 2"
},
{
"key": "loesungsmenge",
"name": "Lösungsmenge",
"text": "Alle Lösungen einer Gleichung zusammen, geschrieben <img class=\"fm\" src=\"FM:f-122.svg\" alt=\"L\" style=\"height:0.757em;vertical-align:-0.059em\">. Zum Beispiel hat <img class=\"fm\" src=\"FM:f-116.svg\" alt=\"2x + 1 = 9\" style=\"height:0.790em;vertical-align:-0.071em\"> in <img class=\"fm\" src=\"FM:f-123.svg\" alt=\"G = \\mathbb{Q}\" style=\"height:0.762em;vertical-align:-0.070em\"> die Lösungsmenge <img class=\"fm\" src=\"FM:f-124.svg\" alt=\"L = \\{4\\}\" style=\"height:1.056em;vertical-align:-0.229em\">.",
"fund": "4.1, Etappe 1"
},
{
"key": "modellegleichung",
"name": "Modelle: Boxen, Verpacken, Waage, Rechenstreifen",
"text": "Veranschaulichungen von Gleichungen: Schachteln (Boxen) und Waage zeigen die Gleichung als Gleichgewicht, Verpacken, Rechenstreifen und Rechteck zeigen Operation und Gegenoperation. Jedes Modell kippt irgendwo, etwa bei negativen Zahlen oder <img class=\"fm\" src=\"FM:f-125.svg\" alt=\"x^2\" style=\"height:1.021em;vertical-align:-0.059em\">; darum braucht es mehrere Modelle und am Ende eine Begründung ohne Modell.",
"fund": "4.1, Etappe 2"
},
{
"key": "nullprodukt",
"name": "Nullprodukt",
"text": "Ein Produkt ist genau dann null, wenn mindestens ein Faktor null ist: <img class=\"fm\" src=\"FM:f-126.svg\" alt=\"u \\cdot v = 0 \\iff u = 0 \\ \\text{oder}\\ v = 0\" style=\"height:0.840em;vertical-align:-0.059em\">. So hat <img class=\"fm\" src=\"FM:f-127.svg\" alt=\"x(x - 3) = 0\" style=\"height:1.144em;vertical-align:-0.131em\"> die Lösungen <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-128.svg\" alt=\"3\" style=\"height:0.774em;vertical-align:-0.059em\">.",
"fund": "4.3, Etappe 3"
},
{
"key": "probe",
"name": "Probe",
"text": "Einsetzen der gefundenen Zahlen in die ursprüngliche Gleichung. Nach einer Folgerung wie Quadrieren oder Multiplizieren mit <img class=\"fm\" src=\"FM:f-106.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\"> ist sie Pflicht, weil sie aussortiert, was durch die Umformung hineingekommen ist; verlorene Lösungen findet sie nicht.",
"fund": "4.1, Etappe 3"
},
{
"key": "quadratischeergaenzung",
"name": "quadratische Ergänzung",
"text": "Man ergänzt die fehlende Ecke, sodass links ein Quadrat steht und <img class=\"fm\" src=\"FM:f-106.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\"> nur noch einmal vorkommt: <img class=\"fm\" src=\"FM:f-129.svg\" alt=\"x^2 + 10x = 39 \\;\\Leftrightarrow\\; (x + 5)^2 = 64\" style=\"height:1.144em;vertical-align:-0.131em\">. Als Algorithmus: normieren, die Zahl nach rechts, die Ecke ergänzen, als Quadrat schreiben, mit zwei Wegen zurück.",
"fund": "4.3, Etappe 2"
},
{
"key": "abelruffini",
"name": "Satz von Abel und Ruffini",
"text": "Für Gleichungen fünften und höheren Grades gibt es keine allgemeine Formel, die die Lösungen aus den Zahlen der Gleichung mit <img class=\"fm\" src=\"FM:f-076.svg\" alt=\"+\" style=\"height:0.620em;vertical-align:-0.071em\">, <img class=\"fm\" src=\"FM:f-077.svg\" alt=\"-\" style=\"height:0.416em;vertical-align:-0.045em\">, <img class=\"fm\" src=\"FM:f-130.svg\" alt=\"\\cdot\" style=\"height:0.365em;vertical-align:-0.045em\">, <img class=\"fm\" src=\"FM:f-131.svg\" alt=\":\" style=\"height:0.567em;vertical-align:-0.045em\"> und Wurzeln berechnet (Ruffini 1799 mit Lücke, Abel 1824). Keine Formel heisst nicht keine Lösung.",
"fund": "▲ 4, Etappe 4"
},
{
"key": "satzvonvieta",
"name": "Satz von Vieta",
"text": "Hat <img class=\"fm\" src=\"FM:f-132.svg\" alt=\"x^2 + px + q = 0\" style=\"height:1.348em;vertical-align:-0.386em\"> die Lösungen <img class=\"fm\" src=\"FM:f-133.svg\" alt=\"x_1\" style=\"height:0.828em;vertical-align:-0.309em\"> und <img class=\"fm\" src=\"FM:f-134.svg\" alt=\"x_2\" style=\"height:0.825em;vertical-align:-0.306em\">, dann gilt <img class=\"fm\" src=\"FM:f-135.svg\" alt=\"x_1 + x_2 = -p\" style=\"height:0.935em;vertical-align:-0.386em\"> und <img class=\"fm\" src=\"FM:f-136.svg\" alt=\"x_1 \\cdot x_2 = q\" style=\"height:0.894em;vertical-align:-0.357em\">, und umgekehrt. Dann ist <img class=\"fm\" src=\"FM:f-137.svg\" alt=\"x^2 + px + q = (x - x_1)(x - x_2)\" style=\"height:1.399em;vertical-align:-0.386em\">; man sucht also zwei Zahlen zu Summe und Produkt.",
"fund": "4.3, Etappe 3"
},
{
"key": "unloesbar",
"name": "unlösbar",
"text": "Eine Gleichung, die keine Zahl wahr macht, <img class=\"fm\" src=\"FM:f-138.svg\" alt=\"L = \\{\\ \\}\" style=\"height:1.056em;vertical-align:-0.229em\">. Das zeigt sich, wenn die Variable beim Umformen herausfällt und eine falsche Aussage bleibt: <img class=\"fm\" src=\"FM:f-139.svg\" alt=\"2(x + 2) = 2x \\;\\Leftrightarrow\\; 4 = 0\" style=\"height:1.144em;vertical-align:-0.131em\">.",
"fund": "4.1, Etappe 3"
}
]
},
{
"key": "kongruenz",
"name": "Kongruenz",
"touren": "3.3 Kalenderrunde, ▲ 3 Geheimweg",
"text": "Zwei ganze Zahlen <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\"> sind kongruent modulo <img class=\"fm\" src=\"FM:f-006.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\">, <img class=\"fm\" src=\"FM:f-140.svg\" alt=\"a \\equiv b \\md m\" style=\"height:1.144em;vertical-align:-0.131em\">, wenn sie beim Teilen durch <img class=\"fm\" src=\"FM:f-006.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\"> denselben Rest lassen; gleichwertig: <img class=\"fm\" src=\"FM:f-068.svg\" alt=\"a - b\" style=\"height:0.812em;vertical-align:-0.059em\"> ist ein Vielfaches von <img class=\"fm\" src=\"FM:f-006.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\">. Etwa ist <img class=\"fm\" src=\"FM:f-141.svg\" alt=\"365 \\equiv 1 \\md 7\" style=\"height:1.144em;vertical-align:-0.131em\">.",
"fund": "3.3, Etappe 2 und 3",
"begriffe": [
{
"key": "diffiehellman",
"name": "Diffie-Hellman (gemeinsamer Schlüssel)",
"text": "Zwei Personen vereinbaren über einen offenen Kanal einen gemeinsamen Schlüssel. Öffentlich sind ein Modul <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> und eine Basis <img class=\"fm\" src=\"FM:f-142.svg\" alt=\"g\" style=\"height:0.942em;vertical-align:-0.405em\">. Ana wählt geheim <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> und schickt <img class=\"fm\" src=\"FM:f-143.svg\" alt=\"g^a\" style=\"height:1.220em;vertical-align:-0.405em\">, Ben wählt geheim <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\"> und schickt <img class=\"fm\" src=\"FM:f-144.svg\" alt=\"g^b\" style=\"height:1.414em;vertical-align:-0.405em\">. Beide erhalten <img class=\"fm\" src=\"FM:f-145.svg\" alt=\"g^{ab} \\md n\" style=\"height:1.418em;vertical-align:-0.405em\">, denn <img class=\"fm\" src=\"FM:f-146.svg\" alt=\"(g^b)^a = (g^a)^b\" style=\"height:1.418em;vertical-align:-0.405em\">. Wer mithört, müsste einen Exponenten zurückfinden, und das ist schwer.",
"fund": "▲ 3, Etappe 3 und 4"
},
{
"key": "kuerzungsregel",
"name": "Kürzungsregel",
"text": "Sind <img class=\"fm\" src=\"FM:f-147.svg\" alt=\"c\" style=\"height:0.575em;vertical-align:-0.059em\"> und der Modul <img class=\"fm\" src=\"FM:f-006.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\"> teilerfremd, dann folgt aus <img class=\"fm\" src=\"FM:f-148.svg\" alt=\"c \\cdot x \\equiv c \\cdot y \\md m\" style=\"height:1.423em;vertical-align:-0.410em\">, dass <img class=\"fm\" src=\"FM:f-149.svg\" alt=\"x \\equiv y \\md m\" style=\"height:1.423em;vertical-align:-0.410em\">. Sonst darf man nicht kürzen: <img class=\"fm\" src=\"FM:f-150.svg\" alt=\"2 \\cdot 5 \\equiv 2 \\cdot 2 \\md 6\" style=\"height:1.144em;vertical-align:-0.131em\">, aber <img class=\"fm\" src=\"FM:f-151.svg\" alt=\"5 \\not\\equiv 2 \\md 6\" style=\"height:1.155em;vertical-align:-0.142em\">.",
"fund": "3.3, Etappe 3"
},
{
"key": "modul",
"name": "Modul",
"text": "Die Zahl <img class=\"fm\" src=\"FM:f-006.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\">, durch die in <img class=\"fm\" src=\"FM:f-140.svg\" alt=\"a \\equiv b \\md m\" style=\"height:1.144em;vertical-align:-0.131em\"> geteilt wird. Er gehört dazu: <img class=\"fm\" src=\"FM:f-152.svg\" alt=\"365 \\equiv 288 \\md 7\" style=\"height:1.144em;vertical-align:-0.131em\">, aber <img class=\"fm\" src=\"FM:f-153.svg\" alt=\"365 \\not\\equiv 288 \\md 6\" style=\"height:1.155em;vertical-align:-0.142em\">.",
"fund": "3.3, Etappe 2"
},
{
"key": "inversesmodn",
"name": "multiplikatives Inverses modulo <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\">",
"text": "Eine ganze Zahl <img class=\"fm\" src=\"FM:f-154.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> mit <img class=\"fm\" src=\"FM:f-155.svg\" alt=\"\\ell \\cdot k \\equiv 1 \\md n\" style=\"height:1.144em;vertical-align:-0.131em\">; sie macht das Multiplizieren mit <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> rückgängig. Es gibt sie genau dann, wenn <img class=\"fm\" src=\"FM:f-156.svg\" alt=\"\\ggT(k, n) = 1\" style=\"height:1.418em;vertical-align:-0.405em\"> ist, und man findet sie mit dem euklidischen Algorithmus rückwärts, etwa <img class=\"fm\" src=\"FM:f-157.svg\" alt=\"15 \\cdot 7 \\equiv 1 \\md{26}\" style=\"height:1.144em;vertical-align:-0.131em\">.",
"fund": "▲ 3, Etappe 2"
},
{
"key": "rechnenkongruenzen",
"name": "Rechnen mit Kongruenzen",
"text": "Aus <img class=\"fm\" src=\"FM:f-158.svg\" alt=\"a \\equiv b\" style=\"height:0.812em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-159.svg\" alt=\"c \\equiv d \\md m\" style=\"height:1.144em;vertical-align:-0.131em\"> folgt <img class=\"fm\" src=\"FM:f-160.svg\" alt=\"a \\pm c \\equiv b \\pm d\" style=\"height:0.831em;vertical-align:-0.079em\">, <img class=\"fm\" src=\"FM:f-161.svg\" alt=\"a \\cdot c \\equiv b \\cdot d\" style=\"height:0.812em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-162.svg\" alt=\"a^n \\equiv b^n \\md m\" style=\"height:1.144em;vertical-align:-0.131em\">. In Summen, Differenzen, Produkten und Potenzen darf man also zuerst reduzieren, im Exponenten aber nicht.",
"fund": "3.3, Etappe 3"
},
{
"key": "reduzierenmod",
"name": "Reduzieren",
"text": "Eine Zahl modulo <img class=\"fm\" src=\"FM:f-006.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\"> reduzieren heisst, Vielfache von <img class=\"fm\" src=\"FM:f-006.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\"> abzuziehen oder dazuzuzählen; das Ergebnis ist zur Zahl kongruent. Liegt es zwischen <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-163.svg\" alt=\"m - 1\" style=\"height:0.757em;vertical-align:-0.059em\">, ist die Zahl vollständig reduziert, und das Ergebnis ist der Rest.",
"fund": "3.3, Etappe 2"
}
]
},
{
"key": "natuerlichezahl",
"name": "Natürliche Zahl",
"touren": "2.1 Zählpfad, 2.2 Stellenwertweg, ▲ 2 Dominograt, 3.1 Quersummensteig",
"text": "Was eine Zahl ist, sagt man nicht direkt; man beschreibt, wie sich Zahlen verhalten. Eine natürliche Zahl ist alles, was sich nach den vier Peano-Axiomen verhält; Strichliste, Perlenkette und Mengen sind dieselben Zahlen in anderem Gewand.",
"fund": "2.1, Etappe 1 und 3",
"begriffe": [
{
"key": "algorithmus",
"name": "Algorithmus",
"wk": "algorithmus",
"fund": "2.2, Etappe 3"
},
{
"key": "axiom",
"name": "Axiom",
"wk": "axiome",
"fund": "2.1, Etappe 2"
},
{
"key": "basisstellenwert",
"name": "Basis (Stellenwertsystem)",
"text": "Die Bündelungszahl eines Stellenwertsystems, also wie viele Einheiten einer Stufe eine Einheit der nächsten ergeben. Jede Basis <img class=\"fm\" src=\"FM:f-164.svg\" alt=\"b \\geq 2\" style=\"height:0.877em;vertical-align:-0.125em\"> taugt; man schreibt sie klein darunter, etwa <img class=\"fm\" src=\"FM:f-165.svg\" alt=\"582 = 4312_{(5)}\" style=\"height:1.334em;vertical-align:-0.619em\">.",
"fund": "2.2, Etappe 1"
},
{
"key": "buendelung",
"name": "Bündelung",
"text": "Je <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\"> Einheiten einer Stufe werden zu einer Einheit der nächsten Stufe zusammengefasst, etwa zehn Einer zu einem Zehner: <img class=\"fm\" src=\"FM:f-166.svg\" alt=\"345 = 3 \\cdot 100 + 4 \\cdot 10 + 5\" style=\"height:0.786em;vertical-align:-0.071em\">. An der Stellenwerttafel ist das ein Tausch von <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\"> Plättchen gegen eines in der Spalte links; der Wert ändert sich nicht, nur die Darstellung.",
"fund": "2.2, Etappe 1"
},
{
"key": "dualhexadezimal",
"name": "Dual- und Hexadezimal\\-system",
"text": "Das Dualsystem (Binärsystem) ist das Stellenwertsystem zur Basis <img class=\"fm\" src=\"FM:f-167.svg\" alt=\"2\" style=\"height:0.753em;vertical-align:-0.059em\">, das Hexadezimalsystem das zur Basis <img class=\"fm\" src=\"FM:f-168.svg\" alt=\"16\" style=\"height:0.778em;vertical-align:-0.059em\">; seine sechs zusätzlichen Ziffern sind <img class=\"fm\" src=\"FM:f-169.svg\" alt=\"\\text{A} = 10\" style=\"height:0.784em;vertical-align:-0.059em\">, …, <img class=\"fm\" src=\"FM:f-170.svg\" alt=\"\\text{F} = 15\" style=\"height:0.784em;vertical-align:-0.059em\">. Vom Dual- ins Hexadezimalsystem rechnet man auf dem Kurzweg um: Je vier Dualziffern von rechts bilden eine Hexadezimalziffer, weil <img class=\"fm\" src=\"FM:f-171.svg\" alt=\"16 = 2^4\" style=\"height:1.009em;vertical-align:-0.059em\">.",
"fund": "2.2, Etappe 3"
},
{
"key": "induktionsanfang",
"name": "Induktionsanfang",
"text": "Der Nachweis, dass <img class=\"fm\" src=\"FM:f-172.svg\" alt=\"A(n_0)\" style=\"height:1.336em;vertical-align:-0.323em\"> gilt, also dass der erste Stein fällt. Der Anfang muss nicht bei <img class=\"fm\" src=\"FM:f-026.svg\" alt=\"1\" style=\"height:0.757em;vertical-align:-0.059em\"> liegen, sondern dort, wo die Aussage zum ersten Mal stimmt und der Schritt von da an trägt.",
"fund": "▲ 2, Etappe 1"
},
{
"key": "induktionsaxiom",
"name": "Induktionsaxiom",
"text": "Das Axiom P4: Ist <img class=\"fm\" src=\"FM:f-173.svg\" alt=\"E \\subseteq \\mathbb{N}\" style=\"height:0.840em;vertical-align:-0.133em\"> mit <img class=\"fm\" src=\"FM:f-174.svg\" alt=\"0 \\in E\" style=\"height:0.774em;vertical-align:-0.059em\">, und ist mit jedem <img class=\"fm\" src=\"FM:f-175.svg\" alt=\"n \\in E\" style=\"height:0.767em;vertical-align:-0.059em\"> auch <img class=\"fm\" src=\"FM:f-176.svg\" alt=\"S(n) \\in E\" style=\"height:1.144em;vertical-align:-0.131em\">, dann ist <img class=\"fm\" src=\"FM:f-177.svg\" alt=\"E = \\mathbb{N}\" style=\"height:0.767em;vertical-align:-0.059em\">. Auf ihm beruht die vollständige Induktion.",
"fund": "2.1, Etappe 2"
},
{
"key": "induktionsschritt",
"name": "Induktionsschritt",
"text": "Der Nachweis, dass für jedes <img class=\"fm\" src=\"FM:f-178.svg\" alt=\"n \\geq n_0\" style=\"height:0.926em;vertical-align:-0.323em\"> aus <img class=\"fm\" src=\"FM:f-179.svg\" alt=\"A(n)\" style=\"height:1.144em;vertical-align:-0.131em\"> auch <img class=\"fm\" src=\"FM:f-180.svg\" alt=\"A(n + 1)\" style=\"height:1.144em;vertical-align:-0.131em\"> folgt, also dass jeder fallende Stein seinen Nachfolger umwirft. Fehlt er auch nur an einer Stelle, fällt nicht alles.",
"fund": "▲ 2, Etappe 1"
},
{
"key": "induktionsvoraussetzung",
"name": "Induktionsvoraussetzung",
"text": "Die Annahme «<img class=\"fm\" src=\"FM:f-179.svg\" alt=\"A(n)\" style=\"height:1.144em;vertical-align:-0.131em\"> gilt» im Induktionsschritt. Aus ihr wird <img class=\"fm\" src=\"FM:f-180.svg\" alt=\"A(n + 1)\" style=\"height:1.144em;vertical-align:-0.131em\"> hergeleitet.",
"fund": "▲ 2, Etappe 1"
},
{
"key": "kardinalprinzip",
"name": "Kardinalprinzip",
"text": "Beim Zählen sagt das zuletzt genannte Zahlwort, wie viele es sind; so verbinden Kinder ordinal und kardinal (Gelman und Gallistel 1978). Es fehlt noch, wenn ein Kind auf «Wie viele sind es?» von vorn zählt.",
"fund": "2.1, Etappe 4"
},
{
"key": "nachfolger",
"name": "Nachfolger",
"text": "Zu jedem <img class=\"fm\" src=\"FM:f-181.svg\" alt=\"n \\in \\mathbb{N}\" style=\"height:0.737em;vertical-align:-0.059em\"> gibt es genau einen Nachfolger <img class=\"fm\" src=\"FM:f-182.svg\" alt=\"S(n)\" style=\"height:1.144em;vertical-align:-0.131em\">: die Zahl, die beim Zählen als nächste kommt. Was ein Nachfolger ist, wird nicht gesagt, nur wie er sich verhält.",
"fund": "2.1, Etappe 2"
},
{
"key": "nullalsziffer",
"name": "Null als Ziffer",
"text": "Die Ziffer <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> zeigt an, dass eine Stufe nicht besetzt ist. Sie hält die Stelle frei, damit alle anderen Ziffern ihren Stellenwert behalten, etwa die <img class=\"fm\" src=\"FM:f-167.svg\" alt=\"2\" style=\"height:0.753em;vertical-align:-0.059em\"> in <img class=\"fm\" src=\"FM:f-183.svg\" alt=\"4207\" style=\"height:0.774em;vertical-align:-0.059em\">.",
"fund": "2.2, Etappe 1"
},
{
"key": "peanoaxiome",
"name": "Peano-Axiome",
"text": "Vier Regeln für <img class=\"fm\" src=\"FM:f-063.svg\" alt=\"\\mathbb{N}\" style=\"height:0.723em;vertical-align:-0.045em\">, <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> und den Nachfolger <img class=\"fm\" src=\"FM:f-184.svg\" alt=\"S\" style=\"height:0.762em;vertical-align:-0.059em\">: P1 Jede Zahl hat eine Zahl als Nachfolger. P2 Die <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> ist kein Nachfolger. P3 Keine zwei Zahlen haben denselben Nachfolger. P4 Jede Zahl erreicht man, wenn man bei <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> beginnt und immer zum Nachfolger geht. Sie sind <i>unabhängig</i>: Zu jedem Axiom zeigt ein Bild, in dem nur dieses verletzt ist, dass es nicht aus den anderen folgt. Ein <i>Modell</i> ist eine Menge mit Anfang und Nachfolger, in der alle vier gelten, etwa die Perlenkette oder die Mengen nach von Neumann; alle Modelle haben dasselbe Kettenbild.",
"fund": "2.1, Etappe 2 und 3"
},
{
"key": "restverfahren",
"name": "Restverfahren",
"text": "Umrechnen aus dem Zehnersystem in die Basis <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\">: Man teilt immer wieder mit Rest durch <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\">, bis der Quotient <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> ist, und liest die Reste von unten nach oben. Jede Division mit Rest ist ein Bündelungsschritt.",
"fund": "2.2, Etappe 3"
},
{
"key": "stellenwertsystem",
"name": "Stellenwertsystem",
"text": "Eine Zahlschrift, die immer gleich viele Einheiten einer Stufe zu einer Einheit der nächsten Stufe bündelt, jeder Stufe eine feste Stelle gibt und für eine leere Stelle ein eigenes Zeichen hat. Unsere Schrift ist das Stellenwertsystem zur Basis 10, das Zehnersystem.",
"fund": "2.2, Etappe 1"
},
{
"key": "stellenwerttafel",
"name": "Stellenwerttafel",
"wk": "stellenwerttafel",
"fund": "2.2, Etappe 2"
},
{
"key": "vollstaendigeinduktion",
"name": "vollständige Induktion",
"wk": "induktion",
"fund": "2.1, Etappe 3; ausführlich ▲ 2, Etappe 1"
},
{
"key": "zahlalsterm",
"name": "Zahl als Term in Zehnerpotenzen",
"text": "Eine Zahl mit den Ziffern <img class=\"fm\" src=\"FM:f-185.svg\" alt=\"z_n, \\ldots, z_1, z_0\" style=\"height:0.841em;vertical-align:-0.323em\"> ist <img class=\"fm\" src=\"FM:f-186.svg\" alt=\"z = z_n \\cdot 10^n + \\ldots + z_1 \\cdot 10 + z_0\" style=\"height:1.140em;vertical-align:-0.323em\">. In dieser Form beweist man Teilbarkeitsregeln und Aussagen über Zahlen aus Ziffern: Lässt sich der Teiler ausklammern, ist die Aussage bewiesen.",
"fund": "3.1, Etappe 2"
},
{
"key": "zahlaspekte",
"name": "Zahlaspekte",
"text": "Dieselbe Zahl bedeutet je nach Situation etwas anderes: als Kardinalzahl eine Anzahl («Wie viele?»), als Ordinalzahl eine Stelle in einer Reihe (Zählzahl, Ordnungszahl), als Rechenzahl etwas, womit nach Regeln gerechnet wird. Dazu kommen Masszahl, Operator und Codierung; keiner der Aspekte ist «der richtige».",
"fund": "2.1, Etappe 4"
},
{
"key": "zahlenwertundstellenwert",
"name": "Zahlenwert und Stellenwert",
"text": "Jede Ziffer sagt zwei Dinge: ihren Zahlenwert (wie viele) und durch ihre Stelle den Stellenwert (welche Stufe). In <img class=\"fm\" src=\"FM:f-187.svg\" alt=\"352\" style=\"height:0.774em;vertical-align:-0.059em\"> hat die <img class=\"fm\" src=\"FM:f-128.svg\" alt=\"3\" style=\"height:0.774em;vertical-align:-0.059em\"> den Zahlenwert <img class=\"fm\" src=\"FM:f-128.svg\" alt=\"3\" style=\"height:0.774em;vertical-align:-0.059em\"> und den Stellenwert Hunderter, sie steht für <img class=\"fm\" src=\"FM:f-188.svg\" alt=\"300\" style=\"height:0.774em;vertical-align:-0.059em\">.",
"fund": "2.2, Etappe 1"
},
{
"key": "ziffer",
"name": "Ziffer",
"text": "Das Zeichen an einer Stelle: Die Ziffer sagt, wie viele Bündel es sind, ihre Stelle sagt, welche. Zur Basis <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\"> braucht man <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\"> Ziffern, von <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> bis <img class=\"fm\" src=\"FM:f-189.svg\" alt=\"b - 1\" style=\"height:0.812em;vertical-align:-0.059em\">.",
"fund": "2.2, Etappe 1"
}
]
},
{
"key": "potenz",
"name": "Potenz",
"touren": "2.3 Potenzweg, ▲ 6 Primzahlgrat",
"text": "<img class=\"fm\" src=\"FM:f-190.svg\" alt=\"a^n = a \\cdot a \\cdot \\ldots \\cdot a\" style=\"height:0.877em;vertical-align:-0.059em\"> mit <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> Faktoren, insbesondere <img class=\"fm\" src=\"FM:f-191.svg\" alt=\"a^1 = a\" style=\"height:1.025em;vertical-align:-0.059em\">. Man nennt <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> die Basis, <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> den Exponenten und <img class=\"fm\" src=\"FM:f-192.svg\" alt=\"a^n\" style=\"height:0.877em;vertical-align:-0.059em\"> eine Potenz.",
"fund": "2.3, Etappe 1",
"begriffe": [
{
"key": "basispotenz",
"name": "Basis (Potenz)",
"text": "In der Potenz <img class=\"fm\" src=\"FM:f-192.svg\" alt=\"a^n\" style=\"height:0.877em;vertical-align:-0.059em\"> heisst <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> die Basis: die Zahl, die mit sich selbst multipliziert wird, <img class=\"fm\" src=\"FM:f-190.svg\" alt=\"a^n = a \\cdot a \\cdot \\ldots \\cdot a\" style=\"height:0.877em;vertical-align:-0.059em\"> mit <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> Faktoren.",
"fund": "2.3, Etappe 1"
},
{
"key": "exponent",
"name": "Exponent",
"text": "In der Potenz <img class=\"fm\" src=\"FM:f-192.svg\" alt=\"a^n\" style=\"height:0.877em;vertical-align:-0.059em\"> heisst <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> der Exponent: Er sagt, wie viele Faktoren <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> das Produkt hat; insbesondere ist <img class=\"fm\" src=\"FM:f-191.svg\" alt=\"a^1 = a\" style=\"height:1.025em;vertical-align:-0.059em\">.",
"fund": "2.3, Etappe 1"
},
{
"key": "potenzerweitert",
"name": "Exponent null, negativ, gebrochen",
"text": "Für <img class=\"fm\" src=\"FM:f-119.svg\" alt=\"a \\neq 0\" style=\"height:0.818em;vertical-align:-0.103em\"> legt man fest: <img class=\"fm\" src=\"FM:f-193.svg\" alt=\"a^0 := 1\" style=\"height:1.038em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-194.svg\" alt=\"a^{-n} := \\frac{1}{a^n}\" style=\"height:1.704em;vertical-align:-0.480em\">; für <img class=\"fm\" src=\"FM:f-195.svg\" alt=\"a &gt; 0\" style=\"height:0.780em;vertical-align:-0.065em\">: <img class=\"fm\" src=\"FM:f-196.svg\" alt=\"a^{m/n} := \\left(\\wurzel{n}{a}\\right)^m\" style=\"height:1.466em;vertical-align:-0.273em\">. Diese Werte werden nicht ausgerechnet, sondern festgelegt, und zwar als einzige Festlegung, mit der die Potenzgesetze weiter gelten können.",
"fund": "2.3, Etappe 3"
},
{
"key": "natuerlicherlogarithmus",
"name": "natürlicher Logarithmus",
"text": "<img class=\"fm\" src=\"FM:f-197.svg\" alt=\"\\ln x = \\ln 10 \\cdot \\log_{10} x\" style=\"height:1.338em;vertical-align:-0.609em\"> mit <img class=\"fm\" src=\"FM:f-198.svg\" alt=\"\\ln 10 \\approx 2{,}303\" style=\"height:0.892em;vertical-align:-0.163em\">; er wächst beim Verzehnfachen um <img class=\"fm\" src=\"FM:f-199.svg\" alt=\"2{,}303\" style=\"height:0.877em;vertical-align:-0.163em\">. Er ist der Logarithmus zur Basis <img class=\"fm\" src=\"FM:f-200.svg\" alt=\"e \\approx 2{,}718\" style=\"height:0.874em;vertical-align:-0.163em\"> (Taste ln).",
"fund": "▲ 6, Etappe 4"
},
{
"key": "permanenzprinzip",
"name": "Permanenzprinzip",
"wk": "permanenz",
"fund": "2.3, Etappe 3"
},
{
"key": "permanenzreihe",
"name": "Permanenzreihe",
"wk": "permanenzreihe",
"fund": "2.3, Etappe 3"
},
{
"key": "potenzgesetze",
"name": "Potenzgesetze",
"text": "I. <img class=\"fm\" src=\"FM:f-201.svg\" alt=\"a^m \\cdot a^n = a^{m+n}\" style=\"height:0.906em;vertical-align:-0.059em\">, II. <img class=\"fm\" src=\"FM:f-202.svg\" alt=\"a^n \\cdot b^n = (a \\cdot b)^n\" style=\"height:1.144em;vertical-align:-0.131em\">, III. <img class=\"fm\" src=\"FM:f-203.svg\" alt=\"(a^m)^n = a^{m \\cdot n}\" style=\"height:1.144em;vertical-align:-0.131em\">. Für natürliche Exponenten folgen sie direkt aus der Definition, indem man Faktoren zählt.",
"fund": "2.3, Etappe 2"
},
{
"key": "vertraeglichkeit",
"name": "Verträglichkeit",
"wk": "permanenz",
"fund": "2.3, Etappe 4"
},
{
"name": "Wohldefiniertheit",
"siehe": "Wohldefiniertheit",
"skey": "wohldefiniert",
"wk": "wohldefiniert"
},
{
"key": "zehnerlogarithmus",
"name": "Zehnerlogarithmus",
"text": "<img class=\"fm\" src=\"FM:f-204.svg\" alt=\"\\log_{10} x\" style=\"height:1.338em;vertical-align:-0.609em\"> ist für <img class=\"fm\" src=\"FM:f-205.svg\" alt=\"x &gt; 0\" style=\"height:0.780em;vertical-align:-0.065em\"> der Exponent, mit dem man 10 potenzieren muss, um <img class=\"fm\" src=\"FM:f-106.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\"> zu erhalten: <img class=\"fm\" src=\"FM:f-206.svg\" alt=\"10^{\\log_{10} x} = x\" style=\"height:1.345em;vertical-align:-0.059em\">. Aus Gesetz I folgt <img class=\"fm\" src=\"FM:f-207.svg\" alt=\"\\log_{10}(a \\cdot b) = \\log_{10} a + \\log_{10} b\" style=\"height:1.622em;vertical-align:-0.609em\">; Verzehnfachen heisst plus 1.",
"fund": "▲ 6, Etappe 4"
}
]
},
{
"key": "primzahl",
"name": "Primzahl",
"touren": "3.2 Euklidpfad, ▲ 3 Geheimweg, ▲ 6 Primzahlgrat",
"text": "Eine natürliche Zahl, deren Teilermenge genau zwei Elemente hat, <img class=\"fm\" src=\"FM:f-208.svg\" alt=\"T(p) = \\{1, p\\}\" style=\"height:1.399em;vertical-align:-0.386em\">, heisst Primzahl. Die 1 ist keine Primzahl, denn <img class=\"fm\" src=\"FM:f-209.svg\" alt=\"T(1) = \\{1\\}\" style=\"height:1.242em;vertical-align:-0.229em\"> hat nur ein Element.",
"fund": "3.2, Etappe 1",
"begriffe": [
{
"key": "fakultaet",
"name": "Fakultät",
"text": "<img class=\"fm\" src=\"FM:f-210.svg\" alt=\"n! = 1 \\cdot 2 \\cdot 3 \\cdot \\ldots \\cdot n\" style=\"height:0.838em;vertical-align:-0.059em\"> («<img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> Fakultät»), zum Beispiel <img class=\"fm\" src=\"FM:f-211.svg\" alt=\"6! = 720\" style=\"height:0.838em;vertical-align:-0.059em\">. Weil jedes <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> von 2 bis <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> das Produkt <img class=\"fm\" src=\"FM:f-212.svg\" alt=\"n!\" style=\"height:0.837em;vertical-align:-0.059em\"> teilt, gilt <img class=\"fm\" src=\"FM:f-213.svg\" alt=\"k \\mid n! + k\" style=\"height:1.120em;vertical-align:-0.131em\">; damit baut man Lücken zwischen Primzahlen.",
"fund": "▲ 6, Etappe 2"
},
{
"key": "hauptsatz",
"name": "Hauptsatz der Arithmetik",
"text": "Jede natürliche Zahl ab 2 lässt sich als Produkt von Primzahlen schreiben, und zwar bis auf die Reihenfolge nur auf eine Weise, etwa <img class=\"fm\" src=\"FM:f-214.svg\" alt=\"360 = 2^3 \\cdot 3^2 \\cdot 5\" style=\"height:1.038em;vertical-align:-0.059em\">.",
"fund": "3.2, Etappe 1"
},
{
"key": "primfaktorzerlegung",
"name": "Primfaktorzerlegung",
"text": "Man zerlegt eine Zahl in Faktoren, so weit es geht; übrig bleibt ein Produkt aus Primzahlen. Gleiche Faktoren fasst man zu Potenzen zusammen: <img class=\"fm\" src=\"FM:f-214.svg\" alt=\"360 = 2^3 \\cdot 3^2 \\cdot 5\" style=\"height:1.038em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-215.svg\" alt=\"84 = 2^2 \\cdot 3 \\cdot 7\" style=\"height:1.021em;vertical-align:-0.059em\">.",
"fund": "3.2, Etappe 1"
},
{
"key": "primzahlfunktion",
"name": "Primzahlfunktion <img class=\"fm\" src=\"FM:f-216.svg\" alt=\"\\pi(x)\" style=\"height:1.144em;vertical-align:-0.131em\">",
"text": "<img class=\"fm\" src=\"FM:f-216.svg\" alt=\"\\pi(x)\" style=\"height:1.144em;vertical-align:-0.131em\"> ist die Anzahl der Primzahlen bis <img class=\"fm\" src=\"FM:f-106.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\"> (mit <img class=\"fm\" src=\"FM:f-106.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\"> selbst), etwa <img class=\"fm\" src=\"FM:f-217.svg\" alt=\"\\pi(10) = 4\" style=\"height:1.144em;vertical-align:-0.131em\">. Mit der Kreiszahl hat dieses <img class=\"fm\" src=\"FM:f-218.svg\" alt=\"\\pi\" style=\"height:0.618em;vertical-align:-0.059em\"> nichts zu tun.",
"fund": "▲ 6, Etappe 3"
},
{
"key": "primzahlsatz",
"name": "Primzahlsatz",
"text": "Der Quotient <img class=\"fm\" src=\"FM:f-219.svg\" alt=\"\\pi(x) : \\frac{x}{\\ln x}\" style=\"height:1.560em;vertical-align:-0.480em\"> kommt 1 beliebig nahe, wenn <img class=\"fm\" src=\"FM:f-106.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\"> wächst; kurz <img class=\"fm\" src=\"FM:f-220.svg\" alt=\"\\pi(x) \\approx \\frac{x}{\\ln x}\" style=\"height:1.560em;vertical-align:-0.480em\">. Von Gauss vermutet, 1896 von Hadamard und de la Vallée Poussin bewiesen; der Quotient geht gegen 1, die Differenz nicht gegen 0.",
"fund": "▲ 6, Etappe 4"
},
{
"key": "rsa",
"name": "RSA (asymmetrische Verschlüsselung)",
"text": "Bei symmetrischen Verfahren wie Caesar braucht Ver- und Entschlüsseln dasselbe Geheimnis. Bei RSA gilt: Der Schlüssel <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> zum Verschlüsseln ist öffentlich, der Schlüssel <img class=\"fm\" src=\"FM:f-154.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> zum Entschlüsseln geheim, wie beim offenen Vorhängeschloss. Bei RSA ist <img class=\"fm\" src=\"FM:f-221.svg\" alt=\"n = p \\cdot q\" style=\"height:0.923em;vertical-align:-0.386em\"> aus zwei Primzahlen; verschlüsselt wird mit <img class=\"fm\" src=\"FM:f-222.svg\" alt=\"c \\equiv x^k \\md n\" style=\"height:1.144em;vertical-align:-0.131em\">, entschlüsselt mit <img class=\"fm\" src=\"FM:f-223.svg\" alt=\"c^\\ell \\md n\" style=\"height:1.145em;vertical-align:-0.131em\">, wobei <img class=\"fm\" src=\"FM:f-224.svg\" alt=\"k \\cdot \\ell \\equiv 1 \\md m\" style=\"height:1.144em;vertical-align:-0.131em\"> und <img class=\"fm\" src=\"FM:f-225.svg\" alt=\"m = (p - 1)(q - 1)\" style=\"height:1.399em;vertical-align:-0.386em\">. <img class=\"fm\" src=\"FM:f-154.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> findet nur, wer <img class=\"fm\" src=\"FM:f-087.svg\" alt=\"p\" style=\"height:0.923em;vertical-align:-0.386em\"> und <img class=\"fm\" src=\"FM:f-015.svg\" alt=\"q\" style=\"height:0.894em;vertical-align:-0.357em\"> kennt, denn Zerlegen ist schwer.",
"fund": "▲ 3, Abstecher"
},
{
"key": "satzvoneuklid",
"name": "Satz von Euklid",
"text": "Es gibt unendlich viele Primzahlen. Zu einer Liste <img class=\"fm\" src=\"FM:f-226.svg\" alt=\"p_1, \\ldots, p_k\" style=\"height:0.923em;vertical-align:-0.386em\"> hat <img class=\"fm\" src=\"FM:f-227.svg\" alt=\"N = p_1 \\cdot \\ldots \\cdot p_k + 1\" style=\"height:1.092em;vertical-align:-0.386em\"> einen Primteiler, der nicht in der Liste steht.",
"fund": "▲ 6, Etappe 2"
},
{
"key": "zusammengesetzt",
"name": "zusammengesetzte Zahl",
"text": "Eine Zahl ab 2, die keine Primzahl ist; sie lässt sich weiter zerlegen, etwa <img class=\"fm\" src=\"FM:f-228.svg\" alt=\"360 = 6 \\cdot 60\" style=\"height:0.778em;vertical-align:-0.059em\">.",
"fund": "3.2, Etappe 1"
}
]
},
{
"key": "rationalezahl",
"name": "Rationale Zahl",
"touren": "5.1 Baustellenweg, 5.3 Bruchsteig, 6.1 Kommapfad",
"text": "Eine rationale Zahl ist eine Klasse äquivalenter Paare ganzer Zahlen, geschrieben als Bruch <img class=\"fm\" src=\"FM:f-229.svg\" alt=\"\\tfrac ab\" style=\"height:1.554em;vertical-align:-0.480em\"> mit <img class=\"fm\" src=\"FM:f-230.svg\" alt=\"b \\neq 0\" style=\"height:0.855em;vertical-align:-0.103em\">. Die Menge der rationalen Zahlen heisst <img class=\"fm\" src=\"FM:f-005.svg\" alt=\"\\mathbb{Q}\" style=\"height:0.762em;vertical-align:-0.070em\">.",
"fund": "5.1, Etappe 4",
"begriffe": [
{
"key": "nullkommaneunperiode",
"name": "<img class=\"fm\" src=\"FM:f-024.svg\" alt=\"0{,}\\overline9 = 1\" style=\"height:1.172em;vertical-align:-0.163em\">",
"text": "<img class=\"fm\" src=\"FM:f-025.svg\" alt=\"0{,}\\overline9\" style=\"height:1.172em;vertical-align:-0.163em\"> und <img class=\"fm\" src=\"FM:f-026.svg\" alt=\"1\" style=\"height:0.757em;vertical-align:-0.059em\"> sind zwei Namen für dieselbe Zahl, denn die Stücke <img class=\"fm\" src=\"FM:f-231.svg\" alt=\"0{,}9\" style=\"height:0.881em;vertical-align:-0.163em\">, <img class=\"fm\" src=\"FM:f-232.svg\" alt=\"0{,}99\" style=\"height:0.881em;vertical-align:-0.163em\">, … kommen 1 beliebig nahe (Abstandsargument). Lernende zweifeln oft, weil sie <img class=\"fm\" src=\"FM:f-233.svg\" alt=\"0{,}999\\ldots\" style=\"height:0.881em;vertical-align:-0.163em\"> als Prozess statt als Zahl lesen oder eine letzte Stelle denken.",
"fund": "6.1, Etappe 4"
},
{
"key": "abbrechend",
"name": "abbrechend",
"text": "Ein Dezimalbruch bricht ab, wenn die Division aufgeht, also irgendwann der Rest 0 kommt, etwa <img class=\"fm\" src=\"FM:f-234.svg\" alt=\"\\tfrac18 = 0{,}125\" style=\"height:1.704em;vertical-align:-0.480em\">. Bei einem vollständig gekürzten Bruch geschieht das genau dann, wenn der Nenner keine anderen Primfaktoren als 2 und 5 hat.",
"fund": "6.1, Etappe 1"
},
{
"key": "bruchalsklasse",
"name": "Bruch als Klasse von Paaren ganzer Zahlen",
"text": "Paare <img class=\"fm\" src=\"FM:f-019.svg\" alt=\"(a, b)\" style=\"height:1.176em;vertical-align:-0.163em\"> ganzer Zahlen mit <img class=\"fm\" src=\"FM:f-230.svg\" alt=\"b \\neq 0\" style=\"height:0.855em;vertical-align:-0.103em\"> heissen äquivalent, wenn <img class=\"fm\" src=\"FM:f-235.svg\" alt=\"a \\cdot d = b \\cdot c\" style=\"height:0.812em;vertical-align:-0.059em\">; eine rationale Zahl ist eine Klasse äquivalenter Paare, geschrieben als Bruch <img class=\"fm\" src=\"FM:f-229.svg\" alt=\"\\tfrac ab\" style=\"height:1.554em;vertical-align:-0.480em\">, und die Menge dieser Klassen heisst <img class=\"fm\" src=\"FM:f-005.svg\" alt=\"\\mathbb{Q}\" style=\"height:0.762em;vertical-align:-0.070em\">. Gerechnet wird mit Vertretern: <img class=\"fm\" src=\"FM:f-236.svg\" alt=\"(a, b) + (c, d) := (ad + bc,\\ bd)\" style=\"height:1.176em;vertical-align:-0.163em\">, <img class=\"fm\" src=\"FM:f-237.svg\" alt=\"(a, b) \\cdot (c, d) := (ac,\\ bd)\" style=\"height:1.176em;vertical-align:-0.163em\">.",
"fund": "5.1, Etappe 4"
},
{
"key": "bruchaspekte",
"name": "Bruchaspekte",
"text": "Ein Bruch <img class=\"fm\" src=\"FM:f-238.svg\" alt=\"\\tfrac{a}{b}\" style=\"height:1.554em;vertical-align:-0.480em\"> kann für Verschiedenes stehen (nach Padberg und Wartha): Anteil, Quotient <img class=\"fm\" src=\"FM:f-239.svg\" alt=\"a : b\" style=\"height:0.812em;vertical-align:-0.059em\">, Masszahl, Operator («<img class=\"fm\" src=\"FM:f-240.svg\" alt=\"\\tfrac34\" style=\"height:1.717em;vertical-align:-0.480em\"> von 24 Franken»), Verhältnis, Skalenwert auf dem Zahlenstrahl und Lösung der Gleichung <img class=\"fm\" src=\"FM:f-241.svg\" alt=\"b \\cdot x = a\" style=\"height:0.812em;vertical-align:-0.059em\">. Im Unterricht sollen alle Aspekte vorkommen, nicht nur der Anteil am Kreis.",
"fund": "5.3, Etappe 1"
},
{
"key": "bruchzahl",
"name": "Bruchzahl",
"text": "Gleichwertige Brüche bezeichnen dieselbe Bruchzahl; Dezimalbrüche und Prozente sind weitere Namen derselben Zahl: <img class=\"fm\" src=\"FM:f-242.svg\" alt=\"\\tfrac34 = \\tfrac68 = 0{,}75 = 75\\,\\%\" style=\"height:1.720em;vertical-align:-0.480em\">. Eine Bruchzahl ist das, was alle gleichwertigen Brüche gemeinsam haben.",
"fund": "5.3, Etappe 1"
},
{
"key": "schriftlichedivision",
"name": "schriftliche Division",
"text": "Man teilt Stelle für Stelle und schreibt die Reste auf: Der Rest mal 10 wird wieder durch den Nenner geteilt, bei <img class=\"fm\" src=\"FM:f-243.svg\" alt=\"1 : 7\" style=\"height:0.771em;vertical-align:-0.059em\"> etwa <img class=\"fm\" src=\"FM:f-244.svg\" alt=\"10 = 1 \\cdot 7 + 3\" style=\"height:0.786em;vertical-align:-0.071em\">, dann <img class=\"fm\" src=\"FM:f-245.svg\" alt=\"30 = 4 \\cdot 7 + 2\" style=\"height:0.786em;vertical-align:-0.071em\">. Weil es nur endlich viele Reste gibt, kommt der Rest 0 (abbrechend) oder ein Rest wieder (periodisch).",
"fund": "6.1, Etappe 1"
},
{
"key": "erweiternkuerzen",
"name": "Erweitern und Kürzen",
"text": "Erweitern heisst die Einteilung verfeinern: Aus jedem Viertel werden drei Zwölftel, <img class=\"fm\" src=\"FM:f-246.svg\" alt=\"\\tfrac14 = \\tfrac3{12}\" style=\"height:1.717em;vertical-align:-0.480em\">. Kürzen heisst sie vergröbern. Der Anteil bleibt dabei gleich, nur die Stücke sind anders geschnitten.",
"fund": "5.3, Etappe 1"
},
{
"key": "fehlvorstellungenbruchrechnen",
"name": "Fehlvorstellungen beim Bruchrechnen",
"text": "Hinter den typischen Fehlern stehen wenige Fehlvorstellungen: der Bruch als zwei natürliche Zahlen (<img class=\"fm\" src=\"FM:f-247.svg\" alt=\"\\tfrac34 + \\tfrac25 = \\tfrac{3+2}{4+5}\" style=\"height:1.727em;vertical-align:-0.489em\">), vermischte Regeln, Vorstellungen aus <img class=\"fm\" src=\"FM:f-063.svg\" alt=\"\\mathbb{N}\" style=\"height:0.723em;vertical-align:-0.045em\"> («Mal macht grösser») und der Dezimalbruch als zwei Zahlen («Komma trennt»). Abhilfe: Vorstellung vor Regel.",
"fund": "5.3, Etappe 4"
},
{
"key": "gleichwertigebrueche",
"name": "gleichwertige Brüche",
"text": "Zwei Brüche heissen gleichwertig, wenn der eine durch Erweitern oder Kürzen aus dem anderen hervorgeht, etwa <img class=\"fm\" src=\"FM:f-246.svg\" alt=\"\\tfrac14 = \\tfrac3{12}\" style=\"height:1.717em;vertical-align:-0.480em\">.",
"fund": "5.3, Etappe 1"
},
{
"key": "grundvorstellungendivision",
"name": "Grundvorstellungen der Division",
"text": "Von den natürlichen Zahlen kennen Lernende das Verteilen und das Aufteilen. Bei Brüchen trägt das Aufteilen in der Form des Messens; auf <img class=\"fm\" src=\"FM:f-240.svg\" alt=\"\\tfrac34\" style=\"height:1.717em;vertical-align:-0.480em\"> Kinder verteilt man nichts.",
"fund": "5.3, Etappe 4"
},
{
"key": "hauptnenner",
"name": "Hauptnenner",
"text": "Der kleinste gemeinsame Nenner, das kgV der Nenner; man findet ihn am einfachsten in der Reihe des grösseren Nenners. Ein grösserer gemeinsamer Nenner geht auch, erhöht aber die Fehlergefahr.",
"fund": "5.3, Etappe 2"
},
{
"key": "kehrwertregel",
"name": "Kehrwertregel",
"text": "Man dividiert durch einen Bruch, indem man mit seinem Kehrwert multipliziert: <img class=\"fm\" src=\"FM:f-248.svg\" alt=\"\\tfrac{a}{b} : \\tfrac{c}{d} = \\tfrac{a}{b} \\cdot \\tfrac{d}{c}\" style=\"height:1.748em;vertical-align:-0.480em\">. Begründet wird sie mit dem Messen: Vervielfacht man Dividend und Divisor mit derselben Zahl, bleibt der Quotient gleich.",
"fund": "5.3, Etappe 4"
},
{
"key": "kommatrick",
"name": "Komma-Trick",
"text": "Mal <img class=\"fm\" src=\"FM:f-249.svg\" alt=\"10^k\" style=\"height:1.068em;vertical-align:-0.059em\"> schiebt eine ganze Periode der Länge <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> vor das Komma; zieht man die Zahl ab, fällt der unendliche Teil weg. Bei <img class=\"fm\" src=\"FM:f-250.svg\" alt=\"x = 0{,}\\overline{374}\" style=\"height:1.168em;vertical-align:-0.163em\"> ist <img class=\"fm\" src=\"FM:f-251.svg\" alt=\"1000x - x = 374\" style=\"height:0.774em;vertical-align:-0.059em\">, also <img class=\"fm\" src=\"FM:f-252.svg\" alt=\"x = \\tfrac{374}{999}\" style=\"height:1.717em;vertical-align:-0.480em\">. In Etappe 2 trägt er den Beweis, in Etappe 3 ist er das Verfahren für den Rückweg zum Bruch.",
"fund": "6.1, Etappe 2 und 3"
},
{
"key": "koerperdef",
"name": "Körper",
"text": "Eine Menge mit einer Addition und einer Multiplikation heisst Körper, wenn sie mit der Addition eine kommutative Gruppe ist (neutral ist <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\">), ohne die <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> mit der Multiplikation eine kommutative Gruppe (neutral ist <img class=\"fm\" src=\"FM:f-026.svg\" alt=\"1\" style=\"height:0.757em;vertical-align:-0.059em\">) und das Distributivgesetz gilt. <img class=\"fm\" src=\"FM:f-005.svg\" alt=\"\\mathbb{Q}\" style=\"height:0.762em;vertical-align:-0.070em\"> ist ein Körper, invers zu <img class=\"fm\" src=\"FM:f-229.svg\" alt=\"\\tfrac ab\" style=\"height:1.554em;vertical-align:-0.480em\"> ist <img class=\"fm\" src=\"FM:f-253.svg\" alt=\"\\tfrac ba\" style=\"height:1.748em;vertical-align:-0.480em\"> für <img class=\"fm\" src=\"FM:f-119.svg\" alt=\"a \\neq 0\" style=\"height:0.818em;vertical-align:-0.103em\">. <img class=\"fm\" src=\"FM:f-046.svg\" alt=\"\\mathbb{Z}\" style=\"height:0.762em;vertical-align:-0.048em\"> ist keiner, denn <img class=\"fm\" src=\"FM:f-167.svg\" alt=\"2\" style=\"height:0.753em;vertical-align:-0.059em\"> hat dort kein Inverses: <img class=\"fm\" src=\"FM:f-254.svg\" alt=\"1 : 2\" style=\"height:0.757em;vertical-align:-0.059em\"> führt hinaus.",
"fund": "5.1, Etappe 4"
},
{
"key": "messvorstellung",
"name": "Messvorstellung",
"text": "<img class=\"fm\" src=\"FM:f-239.svg\" alt=\"a : b\" style=\"height:0.812em;vertical-align:-0.059em\"> beantwortet die Frage «Wie oft passt <img class=\"fm\" src=\"FM:f-023.svg\" alt=\"b\" style=\"height:0.812em;vertical-align:-0.059em\"> in <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\">?» Sie ist eine Form des Aufteilens und trägt auch bei der Division durch Brüche: <img class=\"fm\" src=\"FM:f-255.svg\" alt=\"\\tfrac34 : \\tfrac16 = 4\\tfrac12\" style=\"height:1.717em;vertical-align:-0.480em\">.",
"fund": "5.3, Etappe 4"
},
{
"key": "periode",
"name": "Periode",
"text": "Die Ziffernfolge, die sich in einem Dezimalbruch ohne Ende wiederholt; ihre Länge heisst Periodenlänge. Man schreibt sie einmal mit einem Strich darüber: <img class=\"fm\" src=\"FM:f-256.svg\" alt=\"0{,}\\overline{09} = 0{,}090909\\ldots\" style=\"height:1.172em;vertical-align:-0.163em\">",
"fund": "6.1, Etappe 1"
},
{
"key": "quasikardinal",
"name": "quasikardinal",
"text": "Bei gleichen Nennern ist der Nenner die Einheit (ein Tortenstück), der Zähler die Anzahl: Man zählt Stücke wie mit natürlichen Zahlen, <img class=\"fm\" src=\"FM:f-257.svg\" alt=\"\\tfrac{5}{12} + \\tfrac{4}{12} = \\tfrac{9}{12}\" style=\"height:1.720em;vertical-align:-0.480em\">.",
"fund": "5.3, Etappe 2"
},
{
"key": "periodisch",
"name": "rein und gemischt periodisch",
"text": "Beginnt die Periode gleich nach dem Komma, heisst der Dezimalbruch rein periodisch (<img class=\"fm\" src=\"FM:f-258.svg\" alt=\"\\tfrac17 = 0{,}\\overline{142857}\" style=\"height:1.704em;vertical-align:-0.480em\">); stehen davor noch Ziffern, die sich nicht wiederholen, heisst er gemischt periodisch (<img class=\"fm\" src=\"FM:f-259.svg\" alt=\"\\tfrac1{12} = 0{,}08\\overline3\" style=\"height:1.704em;vertical-align:-0.480em\">). Beim gekürzten Bruch entscheidet der Nenner: weder 2 noch 5 heisst rein periodisch, 2 oder 5 und noch andere Primfaktoren heisst gemischt periodisch.",
"fund": "6.1, Etappe 1"
},
{
"key": "pfeilkette",
"name": "Pfeilkette",
"text": "Die Reste einer schriftlichen Division, der Reihe nach mit Pfeilen verbunden, bei <img class=\"fm\" src=\"FM:f-260.svg\" alt=\"\\tfrac17\" style=\"height:1.704em;vertical-align:-0.480em\"> etwa <img class=\"fm\" src=\"FM:f-261.svg\" alt=\"1 \\to 3 \\to 2 \\to 6 \\to 4 \\to 5 \\to 1\" style=\"height:0.778em;vertical-align:-0.059em\">. Endet die Kette bei 0, bricht der Dezimalbruch ab; kehrt sie zum Zähler zurück, ist er rein periodisch, sonst gemischt periodisch.",
"fund": "6.1, Etappe 1"
},
{
"key": "unendlicherdezimalbruch",
"name": "unendlicher Dezimalbruch",
"text": "Ein unendlicher Dezimalbruch <img class=\"fm\" src=\"FM:f-262.svg\" alt=\"0{,}d_1d_2d_3\\ldots\" style=\"height:1.075em;vertical-align:-0.323em\"> bezeichnet die Zahl, der seine abgebrochenen Stücke <img class=\"fm\" src=\"FM:f-263.svg\" alt=\"0{,}d_1\" style=\"height:1.062em;vertical-align:-0.309em\">, <img class=\"fm\" src=\"FM:f-264.svg\" alt=\"0{,}d_1d_2\" style=\"height:1.062em;vertical-align:-0.309em\">, … beliebig nahe kommen. So bezeichnet <img class=\"fm\" src=\"FM:f-265.svg\" alt=\"0{,}\\overline3\" style=\"height:1.168em;vertical-align:-0.163em\"> die Zahl <img class=\"fm\" src=\"FM:f-266.svg\" alt=\"\\tfrac13\" style=\"height:1.704em;vertical-align:-0.480em\">.",
"fund": "6.1, Etappe 4"
},
{
"key": "vonansatz",
"name": "von-Ansatz",
"text": "Ein Produkt mit einem Bruch als erstem Faktor wird als Anteil gelesen: <img class=\"fm\" src=\"FM:f-267.svg\" alt=\"\\tfrac14 \\cdot 3\" style=\"height:1.704em;vertical-align:-0.480em\"> heisst «ein Viertel von drei». Er trägt weiter als das Vervielfachen, auch wenn beide Faktoren Brüche sind (Anteil vom Anteil).",
"fund": "5.3, Etappe 3"
},
{
"key": "vorperiode",
"name": "Vorperiode",
"text": "Die Ziffern nach dem Komma, die bei einem gemischt periodischen Dezimalbruch vor der Periode stehen und sich nicht wiederholen. Bei <img class=\"fm\" src=\"FM:f-259.svg\" alt=\"\\tfrac1{12} = 0{,}08\\overline3\" style=\"height:1.704em;vertical-align:-0.480em\"> ist <img class=\"fm\" src=\"FM:f-268.svg\" alt=\"08\" style=\"height:0.774em;vertical-align:-0.059em\"> die Vorperiode und <img class=\"fm\" src=\"FM:f-128.svg\" alt=\"3\" style=\"height:0.774em;vertical-align:-0.059em\"> die Periode.",
"fund": "6.1, Etappe 1"
}
]
},
{
"key": "reellezahl",
"name": "Reelle Zahl",
"touren": "6.2 Wurzelpfad, ▲ 5 Zirkelgrat",
"text": "ort-wurzelRationale und irrationale Zahlen zusammen heissen reelle Zahlen, <img class=\"fm\" src=\"FM:f-114.svg\" alt=\"\\mathbb{R}\" style=\"height:0.763em;vertical-align:-0.058em\">. Anders als <img class=\"fm\" src=\"FM:f-005.svg\" alt=\"\\mathbb{Q}\" style=\"height:0.762em;vertical-align:-0.070em\"> ist <img class=\"fm\" src=\"FM:f-114.svg\" alt=\"\\mathbb{R}\" style=\"height:0.763em;vertical-align:-0.058em\"> lückenlos: Nach dem Vollständigkeitsaxiom erfasst jede Intervallschachtelung genau eine reelle Zahl.",
"fund": "6.2, Etappe 2 und 4",
"begriffe": [
{
"key": "dichtlueckenlos",
"name": "dicht, lückenlos",
"text": "<img class=\"fm\" src=\"FM:f-269.svg\" alt=\"\\mathbb Q\" style=\"height:0.762em;vertical-align:-0.070em\"> ist dicht: Zwischen zwei Brüchen liegen immer weitere. Trotzdem hat <img class=\"fm\" src=\"FM:f-269.svg\" alt=\"\\mathbb Q\" style=\"height:0.762em;vertical-align:-0.070em\"> Lücken, denn es gibt Folgen rationaler Zahlen wie die Heron-Folge für <img class=\"fm\" src=\"FM:f-270.svg\" alt=\"\\sqrt2\" style=\"height:1.098em;vertical-align:-0.134em\">, die beliebig eng zusammenrücken und in <img class=\"fm\" src=\"FM:f-269.svg\" alt=\"\\mathbb Q\" style=\"height:0.762em;vertical-align:-0.070em\"> kein Ziel haben; lückenlos ist erst <img class=\"fm\" src=\"FM:f-271.svg\" alt=\"\\mathbb R\" style=\"height:0.763em;vertical-align:-0.058em\">.",
"fund": "6.2, Etappe 4"
},
{
"key": "heronverfahren",
"name": "Heron-Verfahren",
"text": "Näherungsverfahren für <img class=\"fm\" src=\"FM:f-272.svg\" alt=\"\\sqrt a\" style=\"height:1.098em;vertical-align:-0.225em\">: Aus einem Startwert <img class=\"fm\" src=\"FM:f-273.svg\" alt=\"x_0 &gt; 0\" style=\"height:1.037em;vertical-align:-0.323em\"> rechnet man <img class=\"fm\" src=\"FM:f-274.svg\" alt=\"x_{n+1} = \\frac12\\left(x_n + \\frac{a}{x_n}\\right)\" style=\"height:1.823em;vertical-align:-0.599em\">; geometrisch wird ein Rechteck mit Fläche <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> durch Mitteln der Seiten immer quadratischer. Die Zahl der richtigen Stellen verdoppelt sich etwa, alle Näherungen bleiben Brüche.",
"fund": "6.2, Etappe 3"
},
{
"key": "inkommensurabelwurzel",
"name": "inkommensurabel",
"text": "Seite und Diagonale eines Quadrats haben kein gemeinsames Mass. Darum lässt sich <img class=\"fm\" src=\"FM:f-270.svg\" alt=\"\\sqrt2\" style=\"height:1.098em;vertical-align:-0.134em\"> mit keiner gemeinsamen Einheit abmessen, obwohl die Diagonale exakt gezeichnet ist. Erklärt bei begr-inkommensurabelTeilbarkeit (3.2, Etappe 4).",
"fund": "6.2, Etappe 1"
},
{
"key": "intervallschachtelung",
"name": "Intervallschachtelung",
"text": "Eine Folge von Intervallen <img class=\"fm\" src=\"FM:f-275.svg\" alt=\"[a_1, b_1] \\supseteq [a_2, b_2] \\supseteq \\ldots\" style=\"height:1.136em;vertical-align:-0.309em\">, von denen jedes im vorigen liegt und deren Breite <img class=\"fm\" src=\"FM:f-276.svg\" alt=\"b_n - a_n\" style=\"height:0.962em;vertical-align:-0.210em\"> beliebig klein wird. Nach dem Vollständigkeitsaxiom gibt es genau eine reelle Zahl in allen Intervallen.",
"fund": "6.2, Etappe 4"
},
{
"key": "irrational",
"name": "irrational",
"text": "Eine Zahl auf dem Zahlenstrahl, die nicht rational ist, etwa <img class=\"fm\" src=\"FM:f-010.svg\" alt=\"\\sqrt 2\" style=\"height:1.098em;vertical-align:-0.134em\"> oder <img class=\"fm\" src=\"FM:f-277.svg\" alt=\"\\sqrt n\" style=\"height:1.098em;vertical-align:-0.223em\">, wenn <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> keine Quadratzahl ist. Sie hat einen unendlichen, nicht periodischen Dezimalbruch; an endlich vielen Stellen sieht man das nie.",
"fund": "6.2, Etappe 2"
},
{
"key": "quadratwurzel",
"name": "Quadratwurzel",
"text": "Für <img class=\"fm\" src=\"FM:f-050.svg\" alt=\"a \\ge 0\" style=\"height:0.839em;vertical-align:-0.125em\"> ist <img class=\"fm\" src=\"FM:f-272.svg\" alt=\"\\sqrt a\" style=\"height:1.098em;vertical-align:-0.225em\"> die nicht negative Zahl, deren Quadrat <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> ist: <img class=\"fm\" src=\"FM:f-278.svg\" alt=\"\\sqrt a \\ge 0\" style=\"height:1.098em;vertical-align:-0.225em\"> und <img class=\"fm\" src=\"FM:f-279.svg\" alt=\"\\left(\\sqrt a\\right)^2 = a\" style=\"height:1.428em;vertical-align:-0.273em\">. Geometrisch ist <img class=\"fm\" src=\"FM:f-272.svg\" alt=\"\\sqrt a\" style=\"height:1.098em;vertical-align:-0.225em\"> die Seitenlänge des Quadrats mit dem Flächeninhalt <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\">.",
"fund": "6.2, Etappe 1"
},
{
"key": "quadratwurzelkonstruieren",
"name": "Quadratwurzel konstruieren (Höhensatz)",
"text": "Man trägt hintereinander 1 und <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> ab, zeichnet über der ganzen Strecke den Thaleskreis und errichtet im Teilpunkt das Lot. Nach dem Höhensatz <img class=\"fm\" src=\"FM:f-280.svg\" alt=\"h^2 = p \\cdot q\" style=\"height:1.348em;vertical-align:-0.386em\"> hat es die Länge <img class=\"fm\" src=\"FM:f-281.svg\" alt=\"h = \\sqrt{a}\" style=\"height:1.098em;vertical-align:-0.225em\">.",
"fund": "6.2, Etappe 4; ▲ 5, Etappe 2"
},
{
"key": "rational",
"name": "rational",
"text": "Eine Zahl heisst rational, wenn sie sich als Bruch <img class=\"fm\" src=\"FM:f-282.svg\" alt=\"\\frac ab\" style=\"height:1.554em;vertical-align:-0.480em\"> mit ganzen Zahlen <img class=\"fm\" src=\"FM:f-283.svg\" alt=\"a, b\" style=\"height:0.915em;vertical-align:-0.163em\"> und <img class=\"fm\" src=\"FM:f-230.svg\" alt=\"b \\neq 0\" style=\"height:0.855em;vertical-align:-0.103em\"> schreiben lässt. Ihr Dezimalbruch bricht ab oder ist periodisch.",
"fund": "6.2, Etappe 2"
},
{
"key": "vollstaendigkeitsaxiom",
"name": "Vollständigkeitsaxiom",
"text": "Zu jeder Intervallschachtelung gibt es genau eine reelle Zahl, die in allen Intervallen liegt. Beweisen lässt sich das nicht, man muss es fordern; so füllt das Axiom die Lücken von <img class=\"fm\" src=\"FM:f-269.svg\" alt=\"\\mathbb Q\" style=\"height:0.762em;vertical-align:-0.070em\">.",
"fund": "6.2, Etappe 4"
},
{
"key": "wurzelschnecke",
"name": "Wurzelschnecke",
"text": "Man setzt an eine Strecke der Länge <img class=\"fm\" src=\"FM:f-277.svg\" alt=\"\\sqrt n\" style=\"height:1.098em;vertical-align:-0.223em\"> im rechten Winkel eine Strecke der Länge 1; nach Pythagoras ist die neue Hypotenuse <img class=\"fm\" src=\"FM:f-284.svg\" alt=\"\\sqrt{n+1}\" style=\"height:1.098em;vertical-align:-0.138em\"> lang. Begonnen bei der Diagonale <img class=\"fm\" src=\"FM:f-270.svg\" alt=\"\\sqrt2\" style=\"height:1.098em;vertical-align:-0.134em\"> des Einheitsquadrats, zeichnet man so <img class=\"fm\" src=\"FM:f-285.svg\" alt=\"\\sqrt3, \\sqrt4 = 2, \\sqrt5, \\ldots\" style=\"height:1.138em;vertical-align:-0.163em\"> exakt mit Geodreieck und Zirkel.",
"fund": "6.2, Etappe 1"
}
]
},
{
"key": "teilbarkeit",
"name": "Teilbarkeit",
"touren": "2.2 Stellenwertweg, 3.1 Quersummensteig, 3.2 Euklidpfad",
"text": "Mit Teilbarkeitsregeln sieht man einer Zahl an, ob sie teilbar ist, ohne zu teilen. Eine solche Regel ist eine Allaussage: Ein einziges Gegenbeispiel widerlegt sie, Beispiele beweisen sie nie.",
"fund": "3.1, Etappe 1",
"begriffe": [
{
"name": "Algorithmus",
"siehe": "Natürliche Zahl",
"skey": "algorithmus",
"wk": "algorithmus"
},
{
"key": "euklidalgo",
"name": "euklidischer Algorithmus",
"wk": "euklid",
"fund": "3.2, Etappe 2"
},
{
"key": "euklidrueckwaerts",
"name": "euklidischer Algorithmus rückwärts",
"text": "Setzt man die Zeilen des Algorithmus von unten nach oben ein, erhält man ganze Zahlen <img class=\"fm\" src=\"FM:f-286.svg\" alt=\"s\" style=\"height:0.597em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-287.svg\" alt=\"t\" style=\"height:0.747em;vertical-align:-0.059em\"> mit <img class=\"fm\" src=\"FM:f-288.svg\" alt=\"\\ggT(a, b) = s \\cdot a + t \\cdot b\" style=\"height:1.418em;vertical-align:-0.405em\">, etwa <img class=\"fm\" src=\"FM:f-289.svg\" alt=\"3 = 3 \\cdot 51 - 5 \\cdot 30\" style=\"height:0.774em;vertical-align:-0.059em\">.",
"fund": "3.2, Etappe 3"
},
{
"key": "gewichtstelle",
"name": "Gewicht einer Stelle",
"text": "Die Anzahl Punkte, die die Stufenzahl einer Stelle beim Verteilen auf die Kästen übrig lässt; beim Ausgleichen kann sie negativ sein. Jede Ziffer mal ihr Gewicht, alles addiert, ergibt die gewichtete Quersumme mit demselben Rest wie die Zahl (bei 9 alle Gewichte 1, bei 11 abwechselnd <img class=\"fm\" src=\"FM:f-026.svg\" alt=\"1\" style=\"height:0.757em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-290.svg\" alt=\"-1\" style=\"height:0.757em;vertical-align:-0.059em\">).",
"fund": "3.1, Etappe 3"
},
{
"key": "ggt",
"name": "ggT",
"text": "Der grösste gemeinsame Teiler, das grösste Element von <img class=\"fm\" src=\"FM:f-291.svg\" alt=\"T(a) \\cap T(b)\" style=\"height:1.144em;vertical-align:-0.131em\">, etwa <img class=\"fm\" src=\"FM:f-292.svg\" alt=\"\\ggT(24, 18) = 6\" style=\"height:1.418em;vertical-align:-0.405em\">. Er enthält jede Primzahl mit dem kleineren Exponenten.",
"fund": "3.2, Etappe 1"
},
{
"key": "inkommensurabel",
"name": "inkommensurabel",
"text": "Zwei Strecken ohne gemeinsames Mass: Keine Strecke passt in beide ganz oft. Die Wechselwegnahme, der euklidische Algorithmus an Strecken (die kürzere Strecke so oft wie möglich auf der längeren abtragen und mit dem Rest weitermachen), hört dann nie auf. So sind Seite und Diagonale eines Quadrats.",
"fund": "3.2, Etappe 4"
},
{
"key": "kgv",
"name": "kgV",
"text": "Das kleinste gemeinsame Vielfache, das kleinste Element von <img class=\"fm\" src=\"FM:f-293.svg\" alt=\"V(a) \\cap V(b)\" style=\"height:1.144em;vertical-align:-0.131em\">, etwa <img class=\"fm\" src=\"FM:f-294.svg\" alt=\"\\kgV(24, 18) = 72\" style=\"height:1.418em;vertical-align:-0.405em\">. Es enthält jede Primzahl mit dem grösseren Exponenten; es gilt <img class=\"fm\" src=\"FM:f-295.svg\" alt=\"\\ggT(a, b) \\cdot \\kgV(a, b) = a \\cdot b\" style=\"height:1.418em;vertical-align:-0.405em\">.",
"fund": "3.2, Etappe 1"
},
{
"key": "neunerrest",
"name": "Neunerrest",
"text": "Der Rest beim Teilen durch 9. Eine Zahl hat denselben Neunerrest wie ihre Quersumme; die Regel aus der Schule ist der Sonderfall «Rest 0».",
"fund": "3.1, Etappe 2"
},
{
"key": "quersumme",
"name": "Quersumme",
"text": "Die Summe der Ziffern einer natürlichen Zahl: 213 hat die Quersumme <img class=\"fm\" src=\"FM:f-296.svg\" alt=\"2 + 1 + 3 = 6\" style=\"height:0.790em;vertical-align:-0.071em\">. Zahl und Quersumme unterscheiden sich um ein Vielfaches von 9 (Quersummenregel).",
"fund": "3.1, Etappe 1"
},
{
"key": "teilenmitrest",
"name": "Teilen mit Rest",
"wk": "teilenrest",
"fund": "2.2, Etappe 4; Satz 3.2, Etappe 3"
},
{
"key": "teilervielfaches",
"name": "Teiler, Vielfaches",
"text": "<img class=\"fm\" src=\"FM:f-035.svg\" alt=\"d\" style=\"height:0.812em;vertical-align:-0.059em\"> ist ein Teiler von <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\">, kurz <img class=\"fm\" src=\"FM:f-297.svg\" alt=\"d \\mid a\" style=\"height:1.120em;vertical-align:-0.131em\">, wenn <img class=\"fm\" src=\"FM:f-298.svg\" alt=\"a = k \\cdot d\" style=\"height:0.812em;vertical-align:-0.059em\"> für eine natürliche Zahl <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\">; dann ist <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> ein Vielfaches von <img class=\"fm\" src=\"FM:f-035.svg\" alt=\"d\" style=\"height:0.812em;vertical-align:-0.059em\">. Etwa <img class=\"fm\" src=\"FM:f-299.svg\" alt=\"6 \\mid 24\" style=\"height:1.120em;vertical-align:-0.131em\">, denn <img class=\"fm\" src=\"FM:f-300.svg\" alt=\"24 = 4 \\cdot 6\" style=\"height:0.778em;vertical-align:-0.059em\">.",
"fund": "3.2, Etappe 1"
},
{
"key": "teilerfremd",
"name": "teilerfremd",
"text": "Zwei Zahlen sind teilerfremd, wenn <img class=\"fm\" src=\"FM:f-301.svg\" alt=\"\\ggT(a, b) = 1\" style=\"height:1.418em;vertical-align:-0.405em\"> ist, sie also keinen gemeinsamen Teiler ausser 1 haben, etwa 24 und 25.",
"fund": "3.2, Etappe 1"
},
{
"key": "teilermenge",
"name": "Teilermenge",
"text": "<img class=\"fm\" src=\"FM:f-302.svg\" alt=\"T(a)\" style=\"height:1.144em;vertical-align:-0.131em\"> ist die Menge aller Teiler von <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\">, etwa <img class=\"fm\" src=\"FM:f-303.svg\" alt=\"T(18) = \\{1, 2, 3, 6, 9, 18\\}\" style=\"height:1.242em;vertical-align:-0.229em\">; ebenso ist <img class=\"fm\" src=\"FM:f-304.svg\" alt=\"V(a)\" style=\"height:1.144em;vertical-align:-0.131em\"> die Menge aller Vielfachen von <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\">.",
"fund": "3.2, Etappe 1"
},
{
"key": "wechselquersumme",
"name": "Wechselquersumme",
"text": "Hat <img class=\"fm\" src=\"FM:f-305.svg\" alt=\"z\" style=\"height:0.578em;vertical-align:-0.059em\"> die Ziffern <img class=\"fm\" src=\"FM:f-306.svg\" alt=\"a_n, \\ldots, a_1, a_0\" style=\"height:0.833em;vertical-align:-0.323em\">, ist <img class=\"fm\" src=\"FM:f-307.svg\" alt=\"W(z) = a_0 - a_1 + a_2 - \\ldots + (-1)^n a_n\" style=\"height:1.336em;vertical-align:-0.323em\">, beginnend bei der Einerziffer. Zahl und Wechselquersumme unterscheiden sich um ein Vielfaches von 11.",
"fund": "3.1, Etappe 3"
}
]
},
{
"key": "term",
"name": "Term",
"touren": "1.1 Buchstabenweg, 1.2 Hölzchenweg, 1.3 Formelpfad, ▲ 1 Zahlendreiecke, 4.1 Schachtelpfad, 4.3 Quadratrunde",
"text": "Jede Zahl und jede Variable ist ein Term (Bausteine). Sind <img class=\"fm\" src=\"FM:f-308.svg\" alt=\"T_1\" style=\"height:1.038em;vertical-align:-0.309em\"> und <img class=\"fm\" src=\"FM:f-309.svg\" alt=\"T_2\" style=\"height:1.035em;vertical-align:-0.306em\"> Terme, so auch <img class=\"fm\" src=\"FM:f-310.svg\" alt=\"T_1 + T_2\" style=\"height:1.038em;vertical-align:-0.309em\">, <img class=\"fm\" src=\"FM:f-311.svg\" alt=\"T_1 - T_2\" style=\"height:1.038em;vertical-align:-0.309em\">, <img class=\"fm\" src=\"FM:f-312.svg\" alt=\"T_1 \\cdot T_2\" style=\"height:1.038em;vertical-align:-0.309em\"> und <img class=\"fm\" src=\"FM:f-313.svg\" alt=\"T_1 : T_2\" style=\"height:1.038em;vertical-align:-0.309em\"> (Bauschritte), und mit <img class=\"fm\" src=\"FM:f-314.svg\" alt=\"T\" style=\"height:0.788em;vertical-align:-0.059em\"> auch <img class=\"fm\" src=\"FM:f-315.svg\" alt=\"(T)\" style=\"height:1.144em;vertical-align:-0.131em\"> (Klammern). Ein Term ist ein korrekter mathematischer Ausdruck, der sich in verschiedenen Situationen deuten lässt, darum ohne Einheiten. Setzt man für jede Variable eine Zahl ein, erhält der Term einen Wert, ausser man müsste durch <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\"> teilen.",
"fund": "1.3, Etappe 1",
"begriffe": [
{
"key": "bedeutungsverschiebung",
"name": "Bedeutungs\\-verschiebung",
"text": "Zeichen bedeuten in der Algebra anderes als in der Arithmetik, und daraus entstehen Stolpersteine. Vier sind besonders wichtig: die Konkatenation, das Nebeneinanderschreiben ohne Rechenzeichen (in der Arithmetik addieren, <img class=\"fm\" src=\"FM:f-316.svg\" alt=\"7\\tfrac13 = 7 + \\tfrac13\" style=\"height:1.704em;vertical-align:-0.480em\">; in der Algebra multiplizieren, <img class=\"fm\" src=\"FM:f-317.svg\" alt=\"3a = 3 \\cdot a\" style=\"height:0.774em;vertical-align:-0.059em\">); Rechenzeichen als Aufgabe oder Name (<img class=\"fm\" src=\"FM:f-318.svg\" alt=\"x + 3\" style=\"height:0.786em;vertical-align:-0.071em\">); das Gleichheitszeichen als Ergibt- oder Vergleichszeichen; geschlossene Darstellungen. Dazu kommt das wörtliche Übersetzen: Ein Satz wird Wort für Wort in Zeichen übertragen, «sechsmal so viele Studierende wie Professoren» wird zu <img class=\"fm\" src=\"FM:f-319.svg\" alt=\"6S = P\" style=\"height:0.784em;vertical-align:-0.059em\">.",
"fund": "1.1, Etappe 3"
},
{
"key": "binomischeformeln",
"name": "Binomische Formeln",
"text": "<img class=\"fm\" src=\"FM:f-320.svg\" alt=\"(a + b)^2 = a^2 + 2ab + b^2\" style=\"height:1.144em;vertical-align:-0.131em\">, <img class=\"fm\" src=\"FM:f-321.svg\" alt=\"(a - b)^2 = a^2 - 2ab + b^2\" style=\"height:1.144em;vertical-align:-0.131em\">, <img class=\"fm\" src=\"FM:f-322.svg\" alt=\"(a + b)(a - b) = a^2 - b^2\" style=\"height:1.144em;vertical-align:-0.131em\">. Die Rechengesetze sichern sie für alle Zahlen, das Bild zeigt für positive Längen, warum sie stimmen. Für höhere Potenzen liefert Zeile <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> des Pascalschen Dreiecks die Zahlen vor den Summanden von <img class=\"fm\" src=\"FM:f-042.svg\" alt=\"(a + b)^n\" style=\"height:1.144em;vertical-align:-0.131em\">.",
"fund": "1.3, Etappe 3; ▲ 1, Etappe 1"
},
{
"key": "faktorisieren",
"name": "Faktorisieren",
"text": "Einen Term als Produkt schreiben, etwa <img class=\"fm\" src=\"FM:f-137.svg\" alt=\"x^2 + px + q = (x - x_1)(x - x_2)\" style=\"height:1.399em;vertical-align:-0.386em\">; die Faktoren findet man mit dem Satz von Vieta. Steht rechts null, liefert das Nullprodukt dann die Lösungen.",
"fund": "4.3, Etappe 3"
},
{
"key": "gleichheitszeichen",
"name": "Gleichheitszeichen",
"wk": "gleich",
"fund": "1.1, Etappe 3"
},
{
"key": "gleichwertigeterme",
"name": "Gleichwertige Terme",
"text": "Terme, die für jede Nummer denselben Wert liefern; verschiedene Gliederungen derselben Figur führen zu gleichwertigen Termen. Genau: gleichwertig bezüglich einer Grundmenge <img class=\"fm\" src=\"FM:f-084.svg\" alt=\"G\" style=\"height:0.746em;vertical-align:-0.059em\">, wenn beide bei jeder Einsetzung aus <img class=\"fm\" src=\"FM:f-084.svg\" alt=\"G\" style=\"height:0.746em;vertical-align:-0.059em\"> einen Wert haben und dieser derselbe ist (<img class=\"fm\" src=\"FM:f-323.svg\" alt=\"x : x\" style=\"height:0.581em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-026.svg\" alt=\"1\" style=\"height:0.757em;vertical-align:-0.059em\"> nur ohne die <img class=\"fm\" src=\"FM:f-021.svg\" alt=\"0\" style=\"height:0.774em;vertical-align:-0.059em\">).",
"fund": "1.2, Etappe 1; 1.3, Etappe 2"
},
{
"key": "kleinergauss",
"name": "Kleiner Gauss",
"text": "Die Summenformel <img class=\"fm\" src=\"FM:f-324.svg\" alt=\"1 + 2 + \\ldots + n = \\frac{n(n + 1)}{2}\" style=\"height:1.956em;vertical-align:-0.480em\">: Zwei gleiche Treppen, eine gedreht, ergeben ein Rechteck mit <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> Spalten und <img class=\"fm\" src=\"FM:f-008.svg\" alt=\"n + 1\" style=\"height:0.769em;vertical-align:-0.071em\"> Reihen. In 1.2 dreimal bewiesen: an einem Beispiel, am Bild und mit Variablen.",
"fund": "1.2, Etappe 2 und 4"
},
{
"key": "polynomterm",
"name": "Polynomterm",
"text": "Ein Term wie <img class=\"fm\" src=\"FM:f-325.svg\" alt=\"n^2 + 2n + 2\" style=\"height:1.033em;vertical-align:-0.071em\">, der aus Potenzen von <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> mit Zahlen davor besteht; der höchste Exponent ist sein Grad. Ein Polynomterm vom Grad <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> hat eine konstante <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\">-te Differenz, beim Differenzenbilden sinkt der Grad um 1. Eine Folge hat genau dann einen Polynomterm, wenn eine ihrer Differenzen konstant wird.",
"fund": "▲ 1, Etappe 3"
},
{
"key": "rechengesetze",
"name": "Rechengesetze",
"text": "Die drei Gesetze, auf die sich jede Umformung stützt; sie gelten für alle Zahlen: Kommutativgesetz <img class=\"fm\" src=\"FM:f-326.svg\" alt=\"a + b = b + a\" style=\"height:0.824em;vertical-align:-0.071em\">, <img class=\"fm\" src=\"FM:f-327.svg\" alt=\"a \\cdot b = b \\cdot a\" style=\"height:0.812em;vertical-align:-0.059em\"> (KG); Assoziativgesetz <img class=\"fm\" src=\"FM:f-328.svg\" alt=\"(a + b) + c = a + (b + c)\" style=\"height:1.144em;vertical-align:-0.131em\">, <img class=\"fm\" src=\"FM:f-329.svg\" alt=\"(a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)\" style=\"height:1.144em;vertical-align:-0.131em\"> (AG); Distributivgesetz <img class=\"fm\" src=\"FM:f-330.svg\" alt=\"a \\cdot (b + c) = a \\cdot b + a \\cdot c\" style=\"height:1.144em;vertical-align:-0.131em\"> (DG).",
"fund": "1.3, Etappe 3"
},
{
"key": "register",
"name": "Register (Duval)",
"text": "Duvals Name für Darstellungsarten; bei Termen sprachlich, tabellarisch, bildlich und symbolisch. Man wechselt zwischen Registern oder wandelt innerhalb eines Registers um. Verstanden hat einen Gegenstand, wer ihn in verschiedenen Registern erkennt, zwischen ihnen wechselt und innerhalb umwandelt.",
"fund": "1.3, Etappe 1"
},
{
"key": "streckenmodell",
"name": "Streckenmodell",
"wk": "strecke",
"fund": "1.3, Etappe 3"
},
{
"key": "strukturterm",
"name": "Struktur eines Terms",
"text": "Der letzte Bauschritt bestimmt die Struktur: Der Term ist eine Summe, eine Differenz, ein Produkt oder ein Quotient, und davon hängt ab, was man mit ihm tun darf. Man kann einen Term als Rechenablauf sehen (erst addieren, dann verdoppeln, dann 1 abziehen) oder als gegliedertes Gebilde (das Doppelte von etwas, weniger 1). Wer die Struktur sieht, packt eine Schachtel als Ganzes aus; wer Terme nur als Rechenablauf sieht, hat es in der Algebra auf Dauer schwerer.",
"fund": "1.3, Etappe 2; 4.1, Etappe 4"
},
{
"key": "strukturblick",
"name": "Strukturblick",
"wk": "struktur",
"fund": "1.3, Etappe 2"
},
{
"key": "summenformel",
"name": "Summenformel",
"text": "Ein kurzer Term für eine Summe. Man erhält ihn, indem man die rekursive Beschreibung einer figurierten Zahl (was beim Wachsen dazukommt) mit der direkten (woraus die Figur gebaut ist) gleichsetzt, etwa <img class=\"fm\" src=\"FM:f-331.svg\" alt=\"1 + 3 + \\ldots + (2n - 1) = n^2\" style=\"height:1.144em;vertical-align:-0.131em\">.",
"fund": "1.2, Etappe 2"
},
{
"key": "termauslinkemrand",
"name": "Term aus dem linken Rand",
"text": "Die ersten Zahlen jeder Zeile eines Differenzenschemas bilden seinen linken Rand; ist eine Differenz konstant, legt er die ganze Folge fest. Satz nach Newton: Ist die <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\">-te Differenz konstant und steht am linken Rand <img class=\"fm\" src=\"FM:f-332.svg\" alt=\"r_0, r_1, \\ldots, r_k\" style=\"height:0.880em;vertical-align:-0.353em\">, so gilt <img class=\"fm\" src=\"FM:f-333.svg\" alt=\"a_n = r_0 \\binom{n}{0} + r_1 \\binom{n}{1} + \\ldots + r_k \\binom{n}{k}\" style=\"height:2.214em;vertical-align:-0.927em\">. Man liest die Zahlen am Rand ab und braucht kein Gleichungssystem.",
"fund": "▲ 1, Etappe 1 und 3"
},
{
"key": "termbaum",
"name": "Termbaum",
"text": "Zeigt den Bauplan eines Terms: Unten stehen die Bausteine (Zahlen und Variablen), jeder Knoten darüber ist ein Bauschritt. Man liest ihn von unten nach oben.",
"fund": "1.3, Etappe 2"
}
]
},
{
"key": "unendlichkeit",
"name": "Unendlichkeit",
"touren": "6.3 Höhenweg",
"text": "Mengen vergleicht man, indem man Paare bildet; gelingt das ohne Rest, sind es gleich viele. Bei unendlichen Mengen kann so ein Teil so gross sein wie das Ganze; dazu muss man die Unendlichkeit als fertige Gesamtheit sehen.",
"fund": "6.3, Etappe 1",
"begriffe": [
{
"key": "abzaehlbar",
"name": "abzählbar",
"text": "Eine Menge heisst abzählbar, wenn sie gleichmächtig zu <img class=\"fm\" src=\"FM:f-334.svg\" alt=\"\\mathbb N\" style=\"height:0.723em;vertical-align:-0.045em\"> ist; man kann ihre Elemente dann durchnummerieren, ohne eines auszulassen. <img class=\"fm\" src=\"FM:f-335.svg\" alt=\"\\mathbb Z\" style=\"height:0.762em;vertical-align:-0.048em\"> und <img class=\"fm\" src=\"FM:f-269.svg\" alt=\"\\mathbb Q\" style=\"height:0.762em;vertical-align:-0.070em\"> sind abzählbar.",
"fund": "6.3, Etappe 2"
},
{
"key": "bijektiv",
"name": "bijektiv",
"text": "Eine Zuordnung <img class=\"fm\" src=\"FM:f-336.svg\" alt=\"f\\colon A \\to B\" style=\"height:0.777em;vertical-align:-0.059em\"> heisst bijektiv (eineindeutig), wenn es zu jedem <img class=\"fm\" src=\"FM:f-337.svg\" alt=\"b \\in B\" style=\"height:0.812em;vertical-align:-0.059em\"> genau ein <img class=\"fm\" src=\"FM:f-338.svg\" alt=\"a \\in A\" style=\"height:0.777em;vertical-align:-0.059em\"> gibt mit <img class=\"fm\" src=\"FM:f-339.svg\" alt=\"f(a) = b\" style=\"height:1.144em;vertical-align:-0.131em\">. Beispiel: <img class=\"fm\" src=\"FM:f-340.svg\" alt=\"n \\mapsto n^2\" style=\"height:1.018em;vertical-align:-0.056em\"> von den natürlichen Zahlen zu den Quadratzahlen.",
"fund": "6.3, Etappe 2"
},
{
"key": "diagonalverfahren",
"name": "erstes und zweites Diagonalverfahren",
"text": "Erstes Cantorsches Diagonalverfahren: Man schreibt alle Brüche <img class=\"fm\" src=\"FM:f-341.svg\" alt=\"\\frac mn\" style=\"height:1.579em;vertical-align:-0.477em\"> in eine Tabelle und läuft die endlich langen Diagonalen ab, auf denen <img class=\"fm\" src=\"FM:f-342.svg\" alt=\"m + n\" style=\"height:0.620em;vertical-align:-0.071em\"> gleich ist; so kommt man an jedem Bruch vorbei, <img class=\"fm\" src=\"FM:f-269.svg\" alt=\"\\mathbb Q\" style=\"height:0.762em;vertical-align:-0.070em\"> ist abzählbar. Zweites Cantorsches Diagonalverfahren: Zu einer Liste <img class=\"fm\" src=\"FM:f-343.svg\" alt=\"r_1, r_2, r_3, \\ldots\" style=\"height:0.849em;vertical-align:-0.323em\"> baut man ein Element, das sich vom <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\">-ten Element an der <img class=\"fm\" src=\"FM:f-039.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\">-ten Stelle unterscheidet; es fehlt in der Liste, also ist <img class=\"fm\" src=\"FM:f-271.svg\" alt=\"\\mathbb R\" style=\"height:0.763em;vertical-align:-0.058em\"> nicht abzählbar.",
"fund": "6.3, Etappe 3 und 4"
},
{
"key": "gleichmaechtig",
"name": "gleichmächtig",
"text": "Zwei Mengen <img class=\"fm\" src=\"FM:f-011.svg\" alt=\"A\" style=\"height:0.777em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"FM:f-012.svg\" alt=\"B\" style=\"height:0.767em;vertical-align:-0.059em\"> heissen gleichmächtig, wenn es eine bijektive Zuordnung zwischen ihnen gibt: Jedes Element bekommt genau einen Partner, keines bleibt übrig. Bei unendlichen Mengen kann ein Teil so gross sein wie das Ganze.",
"fund": "6.3, Etappe 2"
},
{
"key": "potentiellaktual",
"name": "potentiell und aktual unendlich",
"text": "Potentiell unendlich ist ein Vorgang, der nie aufhört («nach jeder Zahl kommt noch eine»); es ist nie alles da. Aktual unendlich ist eine fertige Gesamtheit wie die Menge <i>aller</i> natürlichen Zahlen; alles ist auf einmal da.",
"fund": "6.3, Etappe 1"
},
{
"key": "ueberabzaehlbar",
"name": "überabzählbar",
"text": "Eine unendliche Menge, die nicht abzählbar ist, also nicht gleichmächtig zu <img class=\"fm\" src=\"FM:f-334.svg\" alt=\"\\mathbb N\" style=\"height:0.723em;vertical-align:-0.045em\">. <img class=\"fm\" src=\"FM:f-271.svg\" alt=\"\\mathbb R\" style=\"height:0.763em;vertical-align:-0.058em\"> ist überabzählbar; schon die reellen Zahlen zwischen 0 und 1 lassen sich nicht abzählen.",
"fund": "6.3, Etappe 4"
}
]
},
{
"key": "variable",
"name": "Variable",
"touren": "1.1 Buchstabenweg, 1.2 Hölzchenweg",
"text": "Eine Variable ist ein Name für eine Leerstelle in einem mathematischen Ausdruck.",
"fund": "1.1, Etappe 4",
"begriffe": [
{
"key": "buchstabealsetikett",
"name": "Buchstabe als Etikett",
"text": "Der Buchstabe steht für das Ding selbst statt für eine Zahl: <img class=\"fm\" src=\"FM:f-344.svg\" alt=\"F\" style=\"height:0.767em;vertical-align:-0.056em\"> für «die Frau», <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> für «Apfel». Die grösste Hürde am Anfang der Algebra; in der Literatur auch Gegenstandsauffassung, nicht zu verwechseln mit dem Gegenstandsaspekt.",
"fund": "1.1, Etappe 3"
},
{
"key": "nalsnummer",
"name": "<img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> als Nummer",
"text": "In Termen zu Figurenfolgen steht <img class=\"fm\" src=\"FM:f-009.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> nicht für die Hölzchen, sondern für die Nummer der Figur. Die Anzahl ist der Wert des Terms für diese Nummer.",
"fund": "1.2, Etappe 1"
},
{
"key": "rollenvariable",
"name": "Rollen der Variablen",
"text": "Die Rollen sagen, <i>wofür</i> eine Variable steht: als <i>Unbekannte</i> für eine gesuchte Zahl, mit der man rechnet, als wäre sie schon bekannt (Zahlenrätsel, al-Chwarizmi); als <i>allgemeine Zahl</i> für jede Zahl (Zahlentrick, Viète); als <i>Veränderliche</i> für eine veränderliche Grösse (Treppenformel, Descartes); als <i>Platzhalter</i>, in den man Zahlen einsetzt (wie in <img class=\"fm\" src=\"FM:f-345.svg\" alt=\"2x + 1\" style=\"height:0.769em;vertical-align:-0.071em\">).",
"fund": "1.1, Etappe 4"
},
{
"key": "variablenaspekte",
"name": "Variablenaspekte",
"text": "Sie sagen, wie man mit einer Variablen umgeht. <i>Gegenstandsaspekt:</i> Sie steht für eine Zahl, die man nicht kennt oder nicht näher bestimmt. <i>Einsetzungsaspekt:</i> Sie ist ein Platzhalter, in den man nacheinander Zahlen einsetzt. <i>Kalkülaspekt:</i> Sie ist ein Zeichen, mit dem man nach Regeln rechnet, ohne nach ihrer Bedeutung zu fragen.",
"fund": "1.1, Etappe 4; 1.2, Etappe 1"
}
]
},
{
"key": "wohldefiniertheit",
"name": "Wohldefiniertheit",
"touren": "2.3 Potenzweg, 3.3 Kalenderrunde",
"text": "Hat ein Objekt mehrere Namen, wie der Bruch <img class=\"fm\" src=\"FM:f-346.svg\" alt=\"\\frac13 = \\frac26\" style=\"height:1.704em;vertical-align:-0.480em\">, darf ein festgelegter Wert nicht vom Namen abhängen; hängt er nicht davon ab, heisst die Festlegung wohldefiniert. wohldefiniert",
"fund": "2.3, Etappe 3",
"begriffe": [
{
"key": "vertreter",
"name": "Vertreter",
"text": "Eine Zahl, die für einen Rest steht, etwa 15, 1 oder 288 für den 7er-Rest 1. Nach den Rechenregeln für Kongruenzen ist es egal, welchen Vertreter man nimmt; man darf auch negative oder bequeme wählen.",
"fund": "3.3, Etappe 3"
}
]
},
{
"key": "zahlbereich",
"name": "Zahlbereich",
"touren": "4.3 Quadratrunde, ▲ 4 Cardanos Pass, 5.1 Baustellenweg, ▲ 5 Zirkelgrat",
"text": "ort-zahlbereichserweiterungOb eine Gleichung lösbar ist, hängt vom Zahlbereich ab, und jeder neue Zahlbereich schliesst eine Lücke: In <img class=\"fm\" src=\"FM:f-063.svg\" alt=\"\\mathbb{N}\" style=\"height:0.723em;vertical-align:-0.045em\"> kann man nicht immer subtrahieren, in <img class=\"fm\" src=\"FM:f-046.svg\" alt=\"\\mathbb{Z}\" style=\"height:0.762em;vertical-align:-0.048em\"> nicht immer dividieren. Erweitert wird ein Zahlbereich so, dass die alten Rechenregeln weiter gelten.",
"fund": "4.3, Etappe 4; 5.1, Etappe 1",
"begriffe": [
{
"key": "abgeschlossen",
"name": "abgeschlossen",
"text": "Ein Zahlbereich heisst abgeschlossen bezüglich einer Rechenart, wenn diese Rechenart, angewandt auf zwei Zahlen des Bereichs, immer wieder eine Zahl des Bereichs ergibt. <img class=\"fm\" src=\"FM:f-063.svg\" alt=\"\\mathbb{N}\" style=\"height:0.723em;vertical-align:-0.045em\"> ist nicht abgeschlossen bezüglich der Subtraktion, <img class=\"fm\" src=\"FM:f-046.svg\" alt=\"\\mathbb{Z}\" style=\"height:0.762em;vertical-align:-0.048em\"> bezüglich Addition, Subtraktion und Multiplikation schon.",
"fund": "5.1, Etappe 1"
},
{
"key": "erfindenundbauen",
"name": "Erfinden und Bauen",
"text": "Zwei Wege zu neuen Zahlen: Beim Erfinden nimmt man eine Lösung, etwa von <img class=\"fm\" src=\"FM:f-347.svg\" alt=\"x + 3 = 1\" style=\"height:0.786em;vertical-align:-0.071em\">, als neue Zahl dazu und verlangt, dass die Rechengesetze weiter gelten; das sagt, <i>wie</i> man rechnen muss. Beim Bauen konstruiert man die neuen Zahlen aus den alten, etwa aus Paaren; das zeigt, <i>dass</i> es widerspruchsfrei geht.",
"fund": "5.1, Etappe 4"
},
{
"key": "klasse",
"name": "Klasse",
"text": "Alle Paare, die zu einem Paar äquivalent sind, bilden eine Klasse, etwa <img class=\"fm\" src=\"FM:f-348.svg\" alt=\"\\{(0, 3),\\ (1, 4),\\ (2, 5),\\ (3, 6),\\ \\ldots\\}\" style=\"height:1.242em;vertical-align:-0.229em\">. Mit Klassen rechnet man, indem man mit ihren Vertretern rechnet.",
"fund": "5.1, Etappe 2"
},
{
"key": "komplexezahlen",
"name": "komplexe Zahlen (Ausblick)",
"text": "Bei <img class=\"fm\" src=\"FM:f-093.svg\" alt=\"x^3 = 15x + 4\" style=\"height:1.050em;vertical-align:-0.071em\"> führt Cardanos Formel auf <img class=\"fm\" src=\"FM:f-349.svg\" alt=\"\\sqrt{-121}\" style=\"height:1.098em;vertical-align:-0.132em\">. Bombelli rechnete 1572 mit <img class=\"fm\" src=\"FM:f-350.svg\" alt=\"\\sqrt{-1}\" style=\"height:1.098em;vertical-align:-0.132em\">, als wäre es eine Zahl, nach den alten Rechenregeln und mit <img class=\"fm\" src=\"FM:f-351.svg\" alt=\"(\\sqrt{-1})^2 = -1\" style=\"height:1.145em;vertical-align:-0.132em\">; die Wurzeln aus <img class=\"fm\" src=\"FM:f-290.svg\" alt=\"-1\" style=\"height:0.757em;vertical-align:-0.059em\"> heben sich weg, heraus kommt die Lösung <img class=\"fm\" src=\"FM:f-352.svg\" alt=\"x = 4\" style=\"height:0.737em;vertical-align:-0.059em\">. Zahlen mit <img class=\"fm\" src=\"FM:f-350.svg\" alt=\"\\sqrt{-1}\" style=\"height:1.098em;vertical-align:-0.132em\"> heissen heute komplexe Zahlen; mit ihnen wird auch <img class=\"fm\" src=\"FM:f-115.svg\" alt=\"x^2 + 1 = 0\" style=\"height:1.033em;vertical-align:-0.071em\"> lösbar. Sie sind Thema des Moduls MA02.02.",
"fund": "▲ 4, Etappe 4"
},
{
"key": "konstruierbarezahl",
"name": "konstruierbare Zahl",
"text": "Eine reelle Zahl <img class=\"fm\" src=\"FM:f-013.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> heisst konstruierbar, wenn man den Punkt <img class=\"fm\" src=\"FM:f-353.svg\" alt=\"(a \\,|\\, 0)\" style=\"height:1.242em;vertical-align:-0.229em\"> in endlich vielen Schritten mit Zirkel und Lineal aus den Punkten <img class=\"fm\" src=\"FM:f-354.svg\" alt=\"(0 \\,|\\, 0)\" style=\"height:1.242em;vertical-align:-0.229em\"> und <img class=\"fm\" src=\"FM:f-355.svg\" alt=\"(1 \\,|\\, 0)\" style=\"height:1.242em;vertical-align:-0.229em\"> konstruieren kann. Das sind genau die Zahlen, die man aus rationalen Zahlen mit <img class=\"fm\" src=\"FM:f-076.svg\" alt=\"+\" style=\"height:0.620em;vertical-align:-0.071em\">, <img class=\"fm\" src=\"FM:f-077.svg\" alt=\"-\" style=\"height:0.416em;vertical-align:-0.045em\">, <img class=\"fm\" src=\"FM:f-130.svg\" alt=\"\\cdot\" style=\"height:0.365em;vertical-align:-0.045em\">, <img class=\"fm\" src=\"FM:f-131.svg\" alt=\":\" style=\"height:0.567em;vertical-align:-0.045em\"> und Quadratwurzeln erhält.",
"fund": "▲ 5, Etappe 1"
},
{
"key": "koerper",
"name": "Körper",
"text": "Ein Zahlbereich mit 0 und 1, aus dem Addieren, Subtrahieren, Multiplizieren und Dividieren (ausser durch 0) nicht hinausführen. <img class=\"fm\" src=\"FM:f-005.svg\" alt=\"\\mathbb{Q}\" style=\"height:0.762em;vertical-align:-0.070em\">, <img class=\"fm\" src=\"FM:f-114.svg\" alt=\"\\mathbb{R}\" style=\"height:0.763em;vertical-align:-0.058em\">, <img class=\"fm\" src=\"FM:f-356.svg\" alt=\"\\mathbb{Q}(\\sqrt{2})\" style=\"height:1.147em;vertical-align:-0.134em\"> und die konstruierbaren Zahlen sind Körper, <img class=\"fm\" src=\"FM:f-046.svg\" alt=\"\\mathbb{Z}\" style=\"height:0.762em;vertical-align:-0.048em\"> ist keiner: <img class=\"fm\" src=\"FM:f-254.svg\" alt=\"1 : 2\" style=\"height:0.757em;vertical-align:-0.059em\"> führt hinaus.",
"fund": "▲ 5, Etappe 4"
},
{
"key": "qwurzel2",
"name": "<img class=\"fm\" src=\"FM:f-356.svg\" alt=\"\\mathbb{Q}(\\sqrt{2})\" style=\"height:1.147em;vertical-align:-0.134em\">",
"text": "Die Menge aller Zahlen <img class=\"fm\" src=\"FM:f-357.svg\" alt=\"a + b\\sqrt{2}\" style=\"height:1.098em;vertical-align:-0.134em\"> mit <img class=\"fm\" src=\"FM:f-358.svg\" alt=\"a, b \\in \\mathbb{Q}\" style=\"height:0.915em;vertical-align:-0.163em\">. Auch Produkte und Quotienten haben wieder diese Form, etwa <img class=\"fm\" src=\"FM:f-359.svg\" alt=\"\\frac{1}{1 + \\sqrt{2}} = -1 + \\sqrt{2}\" style=\"height:1.884em;vertical-align:-0.660em\">; <img class=\"fm\" src=\"FM:f-356.svg\" alt=\"\\mathbb{Q}(\\sqrt{2})\" style=\"height:1.147em;vertical-align:-0.134em\"> ist ein Körper.",
"fund": "▲ 5, Etappe 4"
},
{
"name": "verträglich",
"siehe": "Potenz",
"skey": "vertraeglichkeit",
"wk": "permanenz"
},
{
"name": "Vertreter",
"siehe": "Wohldefiniertheit",
"skey": "vertreter",
"wk": ""
},
{
"name": "wohldefiniert",
"siehe": "Wohldefiniertheit",
"skey": "wohldefiniert",
"wk": "wohldefiniert"
}
]
}
];
var BRUECKE = {
"1.1": {
"titel": "Stolpersteine bei Figurenfolgen",
"satz": "Sie untersuchen, wie eine Lernumgebung Variablen einführt und wo Lernende stolpern könnten."
},
"1.2": {
"titel": "Dreiecks- und Quadratzahlen",
"satz": "Sie untersuchen, wie ein Schulbuch Lernende gliedern und mit Skizzen begründen lässt."
},
"1.3": {
"titel": "Wo kippen Gleise und Strecken?",
"satz": "Sie beurteilen zwei Schulbuchmodelle für Termumformungen."
},
"1.G": {
"titel": "Was steckt im Deckstein?",
"satz": "Sie finden in einer Zahlenmauer das Pascalsche Dreieck und das Verfahren dieser Tour wieder."
},
"2.1": {
"titel": "Abgemacht oder begründet?",
"satz": "Sie untersuchen, wo eine Schulbuchseite Regeln begründet, wo sie sie festlegt und wo das Begründen aufhört."
},
"2.2": {
"titel": "Was leistet der Stellenwert?",
"satz": "Sie untersuchen an einer Lernumgebung, welche Eigenschaften des Stellenwerts sie nutzt und wo Lernende stolpern."
},
"2.3": {
"titel": "Wird die Festlegung sichtbar?",
"satz": "Sie untersuchen, wie eine Lernumgebung negative Exponenten einführt und ob die Festlegung als Festlegung sichtbar wird."
},
"2.G": {
"titel": "Immer durch 6?",
"satz": "Sie begründen eine «immer»-Aussage wie Lernende und ordnen ein, welche Begründung dort ein Beweis ist."
},
"3.1": {
"titel": "Beschreiben oder begründen?",
"satz": "Sie untersuchen, ob Lernende in mb2 E6 eine Teilbarkeitsregel nur beschreiben oder auch begründen können."
},
"3.2": {
"titel": "Wo treffen sich die Sprünge?",
"satz": "Sie erkunden, wie das mathbuch ggT und kgV am Zahlenstrahl zeigt, und vergleichen mit den Darstellungen dieser Wanderung."
},
"3.3": {
"titel": "Wiederholt sich der Kalender?",
"satz": "Sie erkunden, wie eine Lernumgebung den Kalender mit Resten erschliesst, und finden die Mathematik dieser Wanderung darin wieder."
},
"3.G": {
"titel": "Die Caesar-Scheibe",
"satz": "Sie erkunden, welche Mathematik Lernende beim Verschlüsseln mit einer Caesar-Scheibe benutzen."
},
"4.1": {
"titel": "Knack die Box mit Duvals Brille",
"satz": "Sie untersuchen, welche Darstellungswechsel eine Lernumgebung verlangt und wo sie vom Verstehen zum Umformen übergeht."
},
"4.2": {
"titel": "Wie viele Wege bleiben offen?",
"satz": "Sie untersuchen eine Lernumgebung auf Lösungswege, Darstellungen und Vergleichsanlässe."
},
"4.3": {
"titel": "Gleichungen ohne Formel?",
"satz": "Sie untersuchen, welche Lösungswege eine Lernumgebung der 3. Sek anlegt und wo Lösungen verloren gehen."
},
"4.G": {
"titel": "Würfel aus Würfeln",
"satz": "Sie untersuchen, was ein zerlegter Würfel Lernenden der Sekundarstufe I zeigen kann und wo das Bild aufhört."
},
"5.1": {
"titel": "Auf welchem Weg kommen die neuen Zahlen?",
"satz": "Sie untersuchen, auf welchem Weg eine Lernumgebung neue Zahlen einführt und was sie den Lernenden zumutet."
},
"5.2": {
"titel": "Warum gibt jedes Malkreuz 72?",
"satz": "Sie untersuchen, wie eine Lernumgebung Minus mal Minus begründet und wie sie mit dem Hindernis umgeht."
},
"5.3": {
"titel": "Trägt jedes Modell jede Rechnung?",
"satz": "Sie untersuchen, welche Bruchmodelle eine Lernumgebung für welche Rechenart einsetzt und wo Fehlvorstellungen entstehen könnten."
},
"5.G": {
"titel": "Die Wurzelschnecke",
"satz": "Sie erkunden, welche Zahlen Lernende in einer bekannten Schulkonstruktion bauen."
},
"6.1": {
"titel": "Wo bleiben die Perioden?",
"satz": "Sie untersuchen, wo in einer Lernumgebung periodische Dezimalbrüche entstehen und wie sie damit umgeht."
},
"6.2": {
"titel": "Wie genau ist <img class=\"fm\" src=\"FM:f-010.svg\" alt=\"\\sqrt 2\" style=\"height:1.098em;vertical-align:-0.134em\"> in mb2 E1–E2?",
"satz": "Sie untersuchen, wie eine Lernumgebung zur Wurzel führt und wo Fehlvorstellungen entstehen oder bearbeitet werden."
},
"6.3": {
"titel": "Gibt es eine nächste Zahl nach 0,3?",
"satz": "Sie suchen Unendlichkeit in einer Lernumgebung zu Dezimalzahlen."
},
"6.G": {
"titel": "Unendlich viele Primzahlen im Unterricht",
"satz": "Sie bereiten Euklids Beweis für Lernende der Sekundarstufe I auf."
}
};
(function () { var d = new URL('formeln/', document.currentScript.src).href;
  function f(x) { if (typeof x === 'string') return x.split('src="FM:').join('src="' + d);
    if (Array.isArray(x)) return x.map(f); if (x && typeof x === 'object') { for (var k in x) x[k] = f(x[k]); } return x; }
  ARTEN = f(ARTEN); STUECKE = f(STUECKE); ORTE = f(ORTE); BRUECKE = f(BRUECKE); })();
