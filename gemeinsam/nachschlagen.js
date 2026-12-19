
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
"text": "Das Gleichheitszeichen hat verschiedene Bedeutungen: als «ergibt» in <span class=\"m\">4 + 5 = 9</span>, als Beziehung zwischen gleichwertigen Termen, in einer Gleichung als Frage, für welche Werte beide Seiten übereinstimmen. Dazu kommen weitere Gleichheiten: gleicher Rest (<span class=\"m\">≡</span>), dieselbe Lösungsmenge (äquivalente Gleichungen), dieselbe Zahl unter verschiedenen Namen (<span class=\"m\">2/4 = 1/2</span>, <span class=\"m\">0,<span style=\"text-decoration:overline\">9</span> = 1</span>). Wer «gleich» liest, fragt: gleich in welchem Sinn?",
"eingefuehrt": "1.1 Buchstabenweg, Etappe 3",
"wieder": "1.3, 2.3, 3.3, 4.1, 5.1, 5.3, 6.1"
},
{
"farbe": "fach",
"key": "struktur",
"name": "Strukturblick",
"art": "Ideen",
"text": "Einen Term als gegliedertes Ganzes sehen: Welcher Bauschritt kommt zuletzt, ist der Term also eine Summe oder ein Produkt? Welche Teile kommen mehrfach vor? Der Blick entscheidet, was man darf (kürzen nur Faktoren) und was sich lohnt: ausmultiplizieren oder ausklammern, je nachdem, worauf man hinauswill. Der Termbaum schult ihn.",
"eingefuehrt": "1.3 Formelpfad, Etappe 1",
"wieder": "▲ 1, ▲ 2, 4.1, 4.2, 4.3"
},
{
"farbe": "fach",
"key": "axiome",
"name": "Axiome",
"art": "Ideen",
"text": "Grundannahmen, die nicht bewiesen, sondern festgelegt werden; alles Weitere wird aus ihnen hergeleitet. Das erste Beispiel sind die Peano-Axiome der natürlichen Zahlen. Später werden die Rechengesetze zu Axiomen der Zahlbereiche, und das Vollständigkeitsaxiom macht aus <span class=\"m\">ℚ</span> die reellen Zahlen.",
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
"text": "Beim Teilen durch <span class=\"m\">m</span> zählt oft nur der Rest. Zahlen mit gleichem Rest verhalten sich in vielem gleich: beim Wochentag, auf der Uhr, beim Rechnen mit Kongruenzen. Reste entscheiden über Teilbarkeit, und aus Resten entstehen die Perioden von Dezimalbrüchen.",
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
"key": "rechteck",
"name": "Rechteckmodell, Malkreuz",
"art": "Darstellungen",
"text": "Ein Produkt <span class=\"m\">a · b</span> ist ein Rechteck mit den Seiten <span class=\"m\">a</span> und <span class=\"m\">b</span>, Teilprodukte sind Teilflächen. Das Malkreuz ist ein Rechteck ohne Massstab: Es zeigt nur, welche Teilprodukte entstehen, und trägt darum weiter, bis zu negativen Zahlen.",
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
"text": "Eine Folge von Rechnungen, deren Muster man über das Bekannte hinaus fortsetzt, etwa <span class=\"m\">2<sup>3</sup>, 2<sup>2</sup>, 2<sup>1</sup>, 2<sup>0</sup>, 2<sup>-1</sup></span>: Jedes Mal wird halbiert. So zeigt sie, wie man neue Fälle sinnvoll festlegt.",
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
"key": "gegenbeispiel",
"name": "Gegenbeispiel",
"art": "Beweistypen",
"text": "Ein einziger Fall, in dem eine Aussage über alle falsch ist, widerlegt sie. Beispiele, in denen sie stimmt, beweisen dagegen nichts.",
"eingefuehrt": "1.3 Formelpfad, Etappe 1",
"wieder": "▲ 1, 2.1, 2.3, 3.1, 3.3, ▲ 3, 5.1, 6.1, ▲ 6"
},
{
"farbe": "beweis",
"key": "induktion",
"name": "Vollständige Induktion",
"art": "Beweistypen",
"text": "Gilt eine Aussage für einen Anfang, und folgt sie für <span class=\"m\">n + 1</span>, sobald sie für <span class=\"m\">n</span> gilt, dann gilt sie für alle natürlichen Zahlen ab diesem Anfang. Sie beruht auf dem Induktionsaxiom der Peano-Axiome.",
"eingefuehrt": "2.1 Zählpfad, Etappe 3",
"wieder": "▲ 2 (ausführlich), 3.3"
},
{
"farbe": "beweis",
"key": "widerspruch",
"name": "Widerspruchsbeweis",
"art": "Beweistypen",
"text": "Man nimmt das Gegenteil der Behauptung an und leitet daraus etwas Unmögliches her. Also ist das Gegenteil falsch und die Behauptung wahr. Ein Beispiel: <span class=\"m\"> 2</span> ist irrational.",
"eingefuehrt": "bekannt aus dem Grundjahr; 3.2 Euklidpfad, Etappe 4",
"wieder": "5.1, 6.1, 6.2, 6.3, ▲ 6"
},
{
"farbe": "beweis",
"key": "umkehrung",
"name": "Satz und Umkehrung",
"art": "Beweistypen",
"text": "Ein Satz «Wenn <span class=\"m\">A</span>, dann <span class=\"m\">B</span>» sagt nichts über seine Umkehrung «Wenn <span class=\"m\">B</span>, dann <span class=\"m\">A</span>». Eine Aussage «genau dann, wenn» braucht darum zwei Beweise, einen für jede Richtung.",
"eingefuehrt": "bekannt aus dem Grundjahr; 3.1 Quersummensteig, Etappe 2",
"wieder": "3.3, ▲ 3, 4.1, 4.2, 4.3, ▲ 5, 6.1"
},
{
"farbe": "aktion",
"key": "teilenrest",
"name": "Teilen mit Rest",
"art": "Verfahren",
"text": "Zu jeder ganzen Zahl <span class=\"m\">a</span> und jeder natürlichen Zahl <span class=\"m\">b > 0</span> gibt es genau eine ganze Zahl <span class=\"m\">q</span> und genau ein <span class=\"m\">r</span> mit <span class=\"m\">a = q · b + r</span> und <span class=\"m\">0 ≤ r < b</span>.",
"eingefuehrt": "bekannt aus dem Grundjahr; 2.2 Stellenwertweg, Etappe 3",
"wieder": "3.2 (als Satz), 3.3, ▲ 3, 6.1"
},
{
"farbe": "aktion",
"key": "euklid",
"name": "Euklidischer Algorithmus",
"art": "Verfahren",
"text": "Teilen mit Rest, wiederholt: Man ersetzt das Paar <span class=\"m\">(a, b)</span> durch <span class=\"m\">(b, r)</span>, bis der Rest <span class=\"m\">0</span> ist. Der letzte Rest, der nicht <span class=\"m\">0</span> ist, ist <span class=\"m\">ggT(a, b)</span>. Rückwärts gelesen schreibt er den ggT als Summe von Vielfachen von <span class=\"m\">a</span> und <span class=\"m\">b</span>.",
"eingefuehrt": "bekannt aus dem Grundjahr; 3.2 Euklidpfad, Etappe 2",
"wieder": "3.3, ▲ 3, ▲ 6"
},
{
"farbe": "aktion",
"key": "aequivalenz",
"name": "Äquivalenzumformung",
"art": "Verfahren",
"text": "Eine Umformung, die die Lösungsmenge einer Gleichung nicht ändert, etwa auf beiden Seiten dasselbe addieren oder beide Seiten mit derselben Zahl ungleich <span class=\"m\">0</span> multiplizieren. Sie lässt sich rückgängig machen.",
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
"wieder": "2.1 (Zahlaspekte), 5.2 (Minuszeichen), 5.3 (Bruchaspekte)"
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
"eingefuehrt": "EIS bekannt aus MA01.03; 1.3 Formelpfad, Etappe 2 (Duval)",
"wieder": "3.1, 3.2, 3.3, ▲ 3, 4.1, 4.2, ▲ 4, ▲ 5, ▲ 6"
},
{
"farbe": "didaktik",
"key": "ueben",
"name": "Intelligentes Üben",
"art": "Didaktik",
"text": "Üben, das entdeckungsoffen, selbstdifferenzierend und reflexiv ist: «Übend entdecken, entdeckend üben» (Winter). Vergleichsaufgaben gehören dazu: Sie lassen Wege vergleichen und fördern die Flexibilität.",
"eingefuehrt": "bekannt aus MA01.03; 1.3 Formelpfad, Etappe 4",
"wieder": "3.3, 4.2, 4.3"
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
"touren": "1.2 Hölzchenweg, 1.3 Formelpfad, 3.1 Quersummensteig, 3.2 Euklidpfad, 4.1 Schachtelpfad, 6.1 Periodenrunde, 6.2 Wurzelpfad",
"text": "Ein Beweis zeigt, warum eine Aussage in jedem Fall gilt, etwa für jede Nummer einer Folge. Beispiele bestätigen nur, auch sehr viele; als Vorstufe zur Vermutung sind sie trotzdem wertvoll.",
"fund": "1.2, Etappe 4",
"begriffe": [
{
"key": "abstandsargument",
"name": "Abstandsargument",
"text": "Widerspruchsbeweis für <span class=\"m\">0,<span style=\"text-decoration:overline\">9</span> = 1</span>: Hätten <span class=\"m\">0,<span style=\"text-decoration:overline\">9</span></span> und <span class=\"m\">1</span> einen Abstand <span class=\"m\">d > 0</span>, so läge ein Stück <span class=\"m\">0,99…9</span> mit Abstand <span class=\"m\">1/10<sup>n</sup> < d</span> näher bei 1 und wäre grösser als <span class=\"m\">0,<span style=\"text-decoration:overline\">9</span></span> selbst. Also gibt es keinen Abstand.",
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
"text": "Ein Beweis, der mit Variablen und Rechengesetzen arbeitet; er benutzt keine bestimmte Zahl und gilt darum für jede. Generisches Beispiel und ikonischer Beweis heissen dagegen präformal (Kirsch): ein ganzes Argument, nur nicht formal.",
"fund": "1.2, Etappe 4"
},
{
"key": "gegenbeispiel",
"name": "Gegenbeispiel",
"wk": "gegenbeispiel",
"fund": "1.3, Etappe 1"
},
{
"key": "genaudannwenn",
"name": "Genau-dann-wenn",
"text": "Gelten ein Satz und seine Umkehrung, sagt man «<span class=\"m\">A</span> genau dann, wenn <span class=\"m\">B</span>» und schreibt <span class=\"m\">A ⇔ B</span>. Ein Beweis dafür hat immer zwei Teile; wer nur eine Richtung beweist, hat die Aussage nicht bewiesen.",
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
"fund": "1.3, Etappe 2"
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
"text": "Typisch sind vier: Näherung gleich Wert (<span class=\"m\"> 2 = 1,41</span>), der Rechner ist exakt, irrational heisst ungenau, und die Wurzel ist proportional (halbe Zahl, halbe Wurzel). Dahinter steht ein epistemologisches Hindernis: Auch die Mathematik klärte erst im 19. Jahrhundert, was eine irrationale Zahl ist.",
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
"fund": "1.3, Etappe 4"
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
"text": "Eine Folge gibt zu jeder Nummer <span class=\"m\">n</span> eine Zahl oder eine Figur an, etwa Häuser aus Hölzchen. Gesucht ist ein Term für die <span class=\"m\">n</span>-te Zahl; endlich viele Zahlen legen ihn nicht fest, erst eine Regel, wie die Folge weitergeht.",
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
"text": "Eine Folge von Figuren, die nach einem Muster wachsen, etwa Häuser aus Hölzchen. Gesucht ist ein Term für die Anzahl in der <span class=\"m\">n</span>-ten Figur; man findet ihn über eine geschickte Gliederung der Figur.",
"fund": "1.2, Etappe 1"
},
{
"key": "figuriertezahlen",
"name": "Figurierte Zahlen, Vieleckszahlen",
"text": "Zahlen, die man als Steine zu Figuren legen kann. Eine Zahl heisst Dreieckszahl <span class=\"m\">D<sub>n</sub></span>, Quadratzahl <span class=\"m\">Q<sub>n</sub></span> oder Fünfeckzahl <span class=\"m\">F<sub>n</sub></span>, wenn man so viele Steine zu einem regelmässigen Dreieck, Quadrat oder Fünfeck legen kann; alle Vieleckszahlen setzen sich aus Dreieckszahlen zusammen.",
"fund": "1.2, Etappe 2"
},
{
"key": "linearequadratischefolge",
"name": "Lineare, quadratische Folge",
"text": "Ist die Differenz immer gleich <span class=\"m\">d</span>, heisst die Folge linear: <span class=\"m\">a<sub>n</sub> = a<sub>1</sub> + (n - 1) · d = d · n + (a<sub>1</sub> - d)</span>. Ist die 2. Differenz konstant, vergleicht man mit <span class=\"m\">c · n<sup>2</sup></span> (halbe 2. Differenz) und erhält einen linearen Rest.",
"fund": "1.2, Etappe 3"
},
{
"key": "pascalzahl",
"name": "Pascalsches Dreieck, Pascal-Zahl <span class=\"m\">(n über k)</span>, Binomialkoeffizient",
"text": "Im Pascalschen Dreieck steht am Rand immer 1, jede andere Zahl ist die Summe der beiden Zahlen schräg darüber. Die Zahl an der Stelle <span class=\"m\">k</span> in Zeile <span class=\"m\">n</span>, beide ab 0 gezählt, heisst Pascal-Zahl <span class=\"m\">(n über k)</span>, gelesen «<span class=\"m\">n</span> über <span class=\"m\">k</span>»; für <span class=\"m\">k > n</span> ist <span class=\"m\">(n über k) = 0</span>. Zeile <span class=\"m\">n</span> enthält die Zahlen vor den Summanden von <span class=\"m\">(a + b)<sup>n</sup></span>. In der Kombinatorik heissen die Pascal-Zahlen Binomialkoeffizienten.",
"fund": "▲ 1, Etappe 1 und 2"
},
{
"key": "rekursivdirekt",
"name": "Rekursiv, direkt (explizit)",
"text": "Eine <i>rekursive</i> Beschreibung sagt, wie man von einer Figur zur nächsten kommt («immer 3 dazu»); ein <i>direkter</i> (expliziter) Term liefert jede Figur auf einmal, etwa <span class=\"m\">6 + 3 · (n - 1)</span>. Bei den Dreieckszahlen: <span class=\"m\">D<sub>n</sub> = D<sub>n - 1</sub> + n</span> und <span class=\"m\">D<sub>n</sub> = n(n + 1)/2</span>.",
"fund": "1.2, Etappe 1 und 2"
}
]
},
{
"key": "ganzezahl",
"name": "Ganze Zahl",
"touren": "2.1 Zählpfad, 5.1 Baustellenweg, 5.2 Minusschlaufe",
"text": "Eine ganze Zahl ist eine Klasse äquivalenter Paare natürlicher Zahlen; die Menge dieser Klassen heisst <span class=\"m\">ℤ</span>. Anschaulich setzt man den Zahlenstrahl über die Null hinaus nach links fort: <span class=\"m\">ℤ = {…, -2, -1, 0, 1, 2, …}</span>.",
"fund": "5.1, Etappe 2; 5.2, Etappe 2",
"begriffe": [
{
"key": "betrag",
"name": "Betrag",
"text": "Der Betrag <span class=\"m\">|a|</span> ist der Abstand von <span class=\"m\">a</span> zur Null: <span class=\"m\">|a| = a</span> für <span class=\"m\">a ≥ 0</span> und <span class=\"m\">|a| = -a</span> für <span class=\"m\">a < 0</span>. So ist <span class=\"m\">|-3| = |3| = 3</span>.",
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
"text": "Der Pfeil <span class=\"m\">(b, a)</span> ist so lang wie <span class=\"m\">(a, b)</span>, zeigt aber in die andere Richtung; er ist die Gegenzahl von <span class=\"m\">(a, b)</span>. Die Gegenzahl <span class=\"m\">-a</span> von <span class=\"m\">a</span> ist die Zahl mit <span class=\"m\">a + (-a) = 0</span>, am Zahlenstrahl das Spiegelbild von <span class=\"m\">a</span> an der Null.",
"fund": "5.1, Etappe 2"
},
{
"key": "kleiner",
"name": "kleiner (bei ganzen Zahlen)",
"text": "<span class=\"m\">a < b</span> heisst: <span class=\"m\">a</span> liegt auf dem Zahlenstrahl links von <span class=\"m\">b</span>, etwa <span class=\"m\">-5 < -3</span>. Die aus <span class=\"m\">ℕ</span> mitgebrachten Vorstellungen «weniger der Anzahl nach» und «kommt beim Zählen früher» tragen in <span class=\"m\">ℤ</span> nicht mehr; tragfähig ist «weiter links», kälter auf dem Thermometer, ärmer auf dem Konto.",
"fund": "5.2, Etappe 2"
},
{
"key": "kontomodell",
"name": "Kontomodell",
"text": "Der Kontostand ist eine Zahl über oder unter null; Geldscheine sind positiv, Schuldscheine negativ, bekommen heisst addieren, abgeben heisst subtrahieren. Einen Schuldschein abgeben wirkt wie einen Geldschein bekommen: <span class=\"m\">a - (-b) = a + b</span>. Beim Multiplizieren trägt das Modell nicht mehr.",
"fund": "5.2, Etappe 1"
},
{
"key": "paarnatuerlicherzahlen",
"name": "Paar natürlicher Zahlen",
"text": "Ein Paar <span class=\"m\">(a, b)</span> natürlicher Zahlen steht für die Differenz <span class=\"m\">b - a</span>, ohne sie auszurechnen. Zwei Paare stehen für dieselbe ganze Zahl, wenn sie äquivalent sind: <span class=\"m\">(a, b) (c, d) : a + d = b + c</span>; eine ganze Zahl ist eine Klasse äquivalenter Paare.",
"fund": "5.1, Etappe 2"
},
{
"key": "pfeilmodell",
"name": "Pfeilmodell",
"text": "Eine ganze Zahl wird als Pfeil gezeichnet: Seine Länge ist der Betrag, seine Richtung das Vorzeichen (nach rechts positiv, nach links negativ); wo er liegt, spielt keine Rolle. Der Pfeil von <span class=\"m\">a</span> nach <span class=\"m\">b</span> steht für <span class=\"m\">b - a</span>.",
"fund": "5.2, Etappe 1"
},
{
"key": "rollendesminuszeichens",
"name": "Rollen des Minuszeichens",
"text": "Das Minuszeichen hat drei Rollen: Vorzeichen, Teil des Namens einer negativen Zahl wie in <span class=\"m\">-4</span>; zweistelliges Rechenzeichen, die Subtraktion <span class=\"m\">a - b</span>; einstelliges Rechenzeichen, die Gegenzahl <span class=\"m\">-a</span>, also die Lösung von <span class=\"m\">a + x = 0</span>. Darum ist <span class=\"m\">-a</span> nicht immer negativ: Für <span class=\"m\">a = -4</span> ist <span class=\"m\">-a = 4</span>.",
"fund": "5.2, Etappe 2"
},
{
"key": "vorzeichenregeln",
"name": "Vorzeichenregeln",
"text": "Sollen in <span class=\"m\">ℤ</span> Kommutativ-, Assoziativ- und Distributivgesetz und <span class=\"m\">a + (-a) = 0</span> gelten, dann folgt <span class=\"m\">-(-a) = a</span>, <span class=\"m\">(-a) + (-b) = -(a + b)</span>, <span class=\"m\">a · (-b) = -(a · b)</span> und <span class=\"m\">(-a) · (-b) = a · b</span>. Beim Multiplizieren und Dividieren ergeben gleiche Vorzeichen <span class=\"m\">+</span>, verschiedene <span class=\"m\">-</span>; subtrahieren heisst die Gegenzahl addieren.",
"fund": "5.2, Etappe 3"
},
{
"key": "zahlenpfeil",
"name": "Zahlenpfeil",
"text": "Ein Paar <span class=\"m\">(a, b)</span> natürlicher Zahlen deutet man als Pfeil vom Punkt <span class=\"m\">a</span> zum Punkt <span class=\"m\">b</span> auf dem Zahlenstrahl. Pfeile gleicher Länge und Richtung stehen für dieselbe Zahl; addieren heisst Pfeile aneinanderhängen.",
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
"text": "Eine Gleichung, die jede Zahl wahr macht, <span class=\"m\">L = G</span>; ihre beiden Seiten sind gleichwertige Terme. Beim Umformen bleibt eine wahre Aussage: <span class=\"m\">2(x + 2) = 2x + 4 ⇔ 4 = 4</span>.",
"fund": "4.1, Etappe 3"
},
{
"key": "aequivalentegleichungen",
"name": "äquivalente Gleichungen",
"text": "Zwei Gleichungen heissen äquivalent bezüglich einer Grundmenge <span class=\"m\">G</span>, wenn sie dieselbe Lösungsmenge haben. Man schreibt <span class=\"m\">⇔</span> zwischen sie. Ebenso heissen zwei Gleichungssysteme äquivalent, wenn sie dieselbe Lösungsmenge haben.",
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
"text": "Die Gleichung <span class=\"m\">x<sup>3</sup> + px = q</span> mit positiven <span class=\"m\">p</span> und <span class=\"m\">q</span> hat die Lösung <span class=\"m\">x = ∛U - ∛V</span> mit <span class=\"m\">U = q/2 + √(q/2)<sup>2</sup> + (p/3)<sup>3</sup></span> und <span class=\"m\">V = U - q</span>. Die Idee: <span class=\"m\">x = u - v</span> setzen, den Würfel um die Ecke <span class=\"m\">v<sup>3</sup></span> ergänzen und mit Vieta auf eine quadratische Gleichung zurückführen.",
"fund": "▲ 4, Etappe 3"
},
{
"key": "casusirreducibilis",
"name": "Casus irreducibilis",
"text": "Der Fall, in dem eine Gleichung <span class=\"m\">x<sup>3</sup> + px = q</span> drei verschiedene reelle Lösungen hat: Dann steht in Cardanos Formel immer eine negative Zahl unter der Quadratwurzel. Beispiel ist <span class=\"m\">x<sup>3</sup> = 15x + 4</span> mit der Lösung <span class=\"m\">4</span>.",
"fund": "▲ 4, Etappe 4"
},
{
"key": "diskriminante",
"name": "Diskriminante",
"text": "Für <span class=\"m\">ax<sup>2</sup> + bx + c = 0</span> heisst <span class=\"m\">D = b<sup>2</sup> - 4ac</span> die Diskriminante. Ist <span class=\"m\">D > 0</span>, gibt es zwei Lösungen, bei <span class=\"m\">D = 0</span> genau eine, bei <span class=\"m\">D < 0</span> keine.",
"fund": "4.3, Etappe 3"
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
"text": "Ein Schritt, der nur in eine Richtung gilt (<span class=\"m\">⇒</span>): Aus <span class=\"m\">x = -3</span> folgt <span class=\"m\">x<sup>2</sup> = 9</span>, aber nicht umgekehrt. Dabei können Lösungen hinzukommen; dass am Ende etwas Wahres steht, beweist dann nichts.",
"fund": "4.1, Etappe 3"
},
{
"key": "gegenoperation",
"name": "Gegenoperation",
"text": "Die Operation, die einen Rechenschritt rückgängig macht: zu <span class=\"m\">+4</span> gehört <span class=\"m\">-4</span>, zu <span class=\"m\">· 5</span> das <span class=\"m\">:5</span>. Beim Auspacken macht man die Schritte in umgekehrter Reihenfolge mit ihrer Gegenoperation rückgängig.",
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
"text": "Eine Gleichung in <span class=\"m\">x</span> und <span class=\"m\">y</span> wie <span class=\"m\">2x + 5 = 3y + 3</span>. Allein hat sie meist viele Lösungen; erst eine zweite Gleichung, die zugleich gelten soll, legt sie fest.",
"fund": "4.2, Etappe 1"
},
{
"key": "gleichungssystem",
"name": "Gleichungssystem (linear)",
"text": "Zwei oder mehr Gleichungen, die zugleich gelten sollen; eine Lösung ist ein Zahlenpaar, das jede Gleichung erfüllt, und die Lösungsmenge ist die Schnittmenge der einzelnen Lösungsmengen. Linear heisst das System, wenn die Variablen nur in der ersten Potenz vorkommen, ohne Produkte wie <span class=\"m\">xy</span>.",
"fund": "4.2, Etappe 1"
},
{
"key": "grundmenge",
"name": "Grundmenge",
"text": "Die Menge <span class=\"m\">G</span> der Zahlen, die man für die Variablen einsetzen darf. Sie gehört zur Gleichung dazu: Bei den Boxen ist <span class=\"m\">G = {0, 1, 2, …}</span>, in <span class=\"m\">ℚ</span> hätte dieselbe Gleichung viel mehr Lösungen.",
"fund": "1.3, Etappe 1"
},
{
"key": "loesbarkeitzahlbereich",
"name": "Lösbarkeit im Zahlbereich",
"text": "Ob eine Gleichung lösbar ist, hängt auch davon ab, welche Zahlen man zulässt: <span class=\"m\">x + 5 = 3</span> ist erst in <span class=\"m\">ℤ</span> lösbar, <span class=\"m\">3x = 2</span> erst in <span class=\"m\">ℚ</span>, <span class=\"m\">x<sup>2</sup> = 2</span> erst in <span class=\"m\">ℝ</span>, <span class=\"m\">x<sup>2</sup> + 1 = 0</span> in <span class=\"m\">ℝ</span> nicht. Jeder neue Zahlbereich schliesst eine Lücke.",
"fund": "4.3, Etappe 4"
},
{
"key": "loesung",
"name": "Lösung",
"text": "Eine Einsetzung aus der Grundmenge, die aus der Gleichung eine wahre Aussage macht. Zum Beispiel ist <span class=\"m\">4</span> eine Lösung von <span class=\"m\">2x + 1 = 9</span>.",
"fund": "4.1, Etappe 1"
},
{
"key": "loesungzahlenpaar",
"name": "Lösung als Zahlenpaar",
"text": "Eine Lösung einer Gleichung mit zwei Variablen ist ein Zahlenpaar <span class=\"m\">(x | y)</span>, das beim Einsetzen eine wahre Aussage ergibt. Beim Krötenrätsel ist es <span class=\"m\">(7 | 8)</span>: 7 Kröten <i>und</i> 8 Enten.",
"fund": "4.2, Etappe 1"
},
{
"key": "loesungsformel",
"name": "Lösungsformel",
"text": "Die Gleichung <span class=\"m\">ax<sup>2</sup> + bx + c = 0</span> mit <span class=\"m\">a ≠ 0</span> hat die Lösungen <span class=\"m\">x<sub>1,2</sub> = (-b ± √b<sup>2</sup> - 4ac )/(2a)</span>, falls <span class=\"m\">b<sup>2</sup> - 4ac ≥ 0</span> ist, und sonst keine. Sie entsteht, wenn man die quadratische Ergänzung allgemein ausführt.",
"fund": "4.3, Etappe 3"
},
{
"key": "loesungsmenge",
"name": "Lösungsmenge",
"text": "Alle Lösungen einer Gleichung zusammen, geschrieben <span class=\"m\">L</span>. Zum Beispiel hat <span class=\"m\">2x + 1 = 9</span> in <span class=\"m\">G = ℚ</span> die Lösungsmenge <span class=\"m\">L = {4}</span>.",
"fund": "4.1, Etappe 1"
},
{
"key": "modellegleichung",
"name": "Modelle: Boxen, Verpacken, Waage, Rechenstreifen",
"text": "Veranschaulichungen von Gleichungen: Schachteln (Boxen) und Waage zeigen die Gleichung als Gleichgewicht, Verpacken, Rechenstreifen und Rechteck zeigen Operation und Gegenoperation. Jedes Modell kippt irgendwo, etwa bei negativen Zahlen oder <span class=\"m\">x<sup>2</sup></span>; darum braucht es mehrere Modelle und am Ende eine Begründung ohne Modell.",
"fund": "4.1, Etappe 2"
},
{
"key": "nullprodukt",
"name": "Nullprodukt",
"text": "Ein Produkt ist genau dann null, wenn mindestens ein Faktor null ist: <span class=\"m\">u · v = 0 u = 0 oder v = 0</span>. So hat <span class=\"m\">x(x - 3) = 0</span> die Lösungen <span class=\"m\">0</span> und <span class=\"m\">3</span>.",
"fund": "4.3, Etappe 1"
},
{
"key": "probe",
"name": "Probe",
"text": "Einsetzen der gefundenen Zahlen in die ursprüngliche Gleichung. Nach einer Folgerung wie Quadrieren oder Multiplizieren mit <span class=\"m\">x</span> ist sie Pflicht, weil sie aussortiert, was durch die Umformung hineingekommen ist; verlorene Lösungen findet sie nicht.",
"fund": "4.1, Etappe 3"
},
{
"key": "quadratischeergaenzung",
"name": "quadratische Ergänzung",
"text": "Man ergänzt die fehlende Ecke, sodass links ein Quadrat steht und <span class=\"m\">x</span> nur noch einmal vorkommt: <span class=\"m\">x<sup>2</sup> + 10x = 39 ⇔ (x + 5)<sup>2</sup> = 64</span>. Als Algorithmus: normieren, die Zahl nach rechts, die Ecke ergänzen, als Quadrat schreiben, mit zwei Wegen zurück.",
"fund": "4.3, Etappe 2"
},
{
"key": "abelruffini",
"name": "Satz von Abel und Ruffini",
"text": "Für Gleichungen fünften und höheren Grades gibt es keine allgemeine Formel, die die Lösungen aus den Zahlen der Gleichung mit <span class=\"m\">+</span>, <span class=\"m\">-</span>, <span class=\"m\">·</span>, <span class=\"m\">:</span> und Wurzeln berechnet (Ruffini 1799 mit Lücke, Abel 1824). Keine Formel heisst nicht keine Lösung.",
"fund": "▲ 4, Etappe 4"
},
{
"key": "satzvonvieta",
"name": "Satz von Vieta",
"text": "Hat <span class=\"m\">x<sup>2</sup> + px + q = 0</span> die Lösungen <span class=\"m\">x<sub>1</sub></span> und <span class=\"m\">x<sub>2</sub></span>, dann gilt <span class=\"m\">x<sub>1</sub> + x<sub>2</sub> = -p</span> und <span class=\"m\">x<sub>1</sub> · x<sub>2</sub> = q</span>, und umgekehrt. Dann ist <span class=\"m\">x<sup>2</sup> + px + q = (x - x<sub>1</sub>)(x - x<sub>2</sub>)</span>; man sucht also zwei Zahlen zu Summe und Produkt.",
"fund": "4.3, Etappe 3"
},
{
"key": "unloesbar",
"name": "unlösbar",
"text": "Eine Gleichung, die keine Zahl wahr macht, <span class=\"m\">L = { }</span>. Das zeigt sich, wenn die Variable beim Umformen herausfällt und eine falsche Aussage bleibt: <span class=\"m\">2(x + 2) = 2x ⇔ 4 = 0</span>.",
"fund": "4.1, Etappe 3"
}
]
},
{
"key": "kongruenz",
"name": "Kongruenz",
"touren": "3.3 Kalenderrunde, ▲ 3 Geheimweg",
"text": "Zwei ganze Zahlen <span class=\"m\">a</span> und <span class=\"m\">b</span> sind kongruent modulo <span class=\"m\">m</span>, <span class=\"m\">a ≡ b m</span>, wenn sie beim Teilen durch <span class=\"m\">m</span> denselben Rest lassen; gleichwertig: <span class=\"m\">a - b</span> ist ein Vielfaches von <span class=\"m\">m</span>. Etwa ist <span class=\"m\">365 ≡ 1 7</span>.",
"fund": "3.3, Etappe 2 und 3",
"begriffe": [
{
"key": "diffiehellman",
"name": "Diffie-Hellman (gemeinsamer Schlüssel)",
"text": "Zwei Personen vereinbaren über einen offenen Kanal einen gemeinsamen Schlüssel. Öffentlich sind ein Modul <span class=\"m\">n</span> und eine Basis <span class=\"m\">g</span>. Ana wählt geheim <span class=\"m\">a</span> und schickt <span class=\"m\">g<sup>a</sup></span>, Ben wählt geheim <span class=\"m\">b</span> und schickt <span class=\"m\">g<sup>b</sup></span>. Beide erhalten <span class=\"m\">g<sup>ab</sup> n</span>, denn <span class=\"m\">(g<sup>b</sup>)<sup>a</sup> = (g<sup>a</sup>)<sup>b</sup></span>. Wer mithört, müsste einen Exponenten zurückfinden, und das ist schwer.",
"fund": "▲ 3, Etappe 3 und 4"
},
{
"key": "kuerzungsregel",
"name": "Kürzungsregel",
"text": "Sind <span class=\"m\">c</span> und der Modul <span class=\"m\">m</span> teilerfremd, dann folgt aus <span class=\"m\">c · x ≡ c · y m</span>, dass <span class=\"m\">x ≡ y m</span>. Sonst darf man nicht kürzen: <span class=\"m\">2 · 5 ≡ 2 · 2 6</span>, aber <span class=\"m\">5 ≡ 2 6</span>.",
"fund": "3.3, Etappe 3"
},
{
"key": "modul",
"name": "Modul",
"text": "Die Zahl <span class=\"m\">m</span>, durch die in <span class=\"m\">a ≡ b m</span> geteilt wird. Er gehört dazu: <span class=\"m\">365 ≡ 288 7</span>, aber <span class=\"m\">365 ≡ 288 6</span>.",
"fund": "3.3, Etappe 2"
},
{
"key": "inversesmodn",
"name": "multiplikatives Inverses modulo <span class=\"m\">n</span>",
"text": "Eine ganze Zahl <span class=\"m\"></span> mit <span class=\"m\"> · k ≡ 1 n</span>; sie macht das Multiplizieren mit <span class=\"m\">k</span> rückgängig. Es gibt sie genau dann, wenn <span class=\"m\">ggT(k, n) = 1</span> ist, und man findet sie mit dem euklidischen Algorithmus rückwärts, etwa <span class=\"m\">15 · 7 ≡ 1 26</span>.",
"fund": "▲ 3, Etappe 2"
},
{
"key": "rechnenkongruenzen",
"name": "Rechnen mit Kongruenzen",
"text": "Aus <span class=\"m\">a ≡ b</span> und <span class=\"m\">c ≡ d m</span> folgt <span class=\"m\">a ± c ≡ b ± d</span>, <span class=\"m\">a · c ≡ b · d</span> und <span class=\"m\">a<sup>n</sup> ≡ b<sup>n</sup> m</span>. In Summen, Differenzen, Produkten und Potenzen darf man also zuerst reduzieren, im Exponenten aber nicht.",
"fund": "3.3, Etappe 3"
},
{
"key": "reduzierenmod",
"name": "Reduzieren",
"text": "Eine Zahl modulo <span class=\"m\">m</span> reduzieren heisst, Vielfache von <span class=\"m\">m</span> abzuziehen oder dazuzuzählen; das Ergebnis ist zur Zahl kongruent. Liegt es zwischen <span class=\"m\">0</span> und <span class=\"m\">m - 1</span>, ist die Zahl vollständig reduziert, und das Ergebnis ist der Rest.",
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
"text": "Die Bündelungszahl eines Stellenwertsystems, also wie viele Einheiten einer Stufe eine Einheit der nächsten ergeben. Jede Basis <span class=\"m\">b ≥ 2</span> taugt; man schreibt sie klein darunter, etwa <span class=\"m\">582 = 4312<sub>(5)</sub></span>.",
"fund": "2.2, Etappe 1"
},
{
"key": "buendelung",
"name": "Bündelung",
"text": "Je <span class=\"m\">b</span> Einheiten einer Stufe werden zu einer Einheit der nächsten Stufe zusammengefasst, etwa zehn Einer zu einem Zehner: <span class=\"m\">345 = 3 · 100 + 4 · 10 + 5</span>. An der Stellenwerttafel ist das ein Tausch von <span class=\"m\">b</span> Plättchen gegen eines in der Spalte links; der Wert ändert sich nicht, nur die Darstellung.",
"fund": "2.2, Etappe 1"
},
{
"key": "dualhexadezimal",
"name": "Dual- und Hexadezimal\\-system",
"text": "Das Dualsystem (Binärsystem) ist das Stellenwertsystem zur Basis <span class=\"m\">2</span>, das Hexadezimalsystem das zur Basis <span class=\"m\">16</span>; seine sechs zusätzlichen Ziffern sind <span class=\"m\">A = 10</span>, …, <span class=\"m\">F = 15</span>. Vom Dual- ins Hexadezimalsystem rechnet man auf dem Kurzweg um: Je vier Dualziffern von rechts bilden eine Hexadezimalziffer, weil <span class=\"m\">16 = 2<sup>4</sup></span>.",
"fund": "2.2, Etappe 3"
},
{
"key": "induktionsanfang",
"name": "Induktionsanfang",
"text": "Der Nachweis, dass <span class=\"m\">A(n<sub>0</sub>)</span> gilt, also dass der erste Stein fällt. Der Anfang muss nicht bei <span class=\"m\">1</span> liegen, sondern dort, wo die Aussage zum ersten Mal stimmt und der Schritt von da an trägt.",
"fund": "▲ 2, Etappe 1"
},
{
"key": "induktionsaxiom",
"name": "Induktionsaxiom",
"text": "Das Axiom P4: Ist <span class=\"m\">E ℕ</span> mit <span class=\"m\">0 ∈ E</span>, und ist mit jedem <span class=\"m\">n ∈ E</span> auch <span class=\"m\">S(n) ∈ E</span>, dann ist <span class=\"m\">E = ℕ</span>. Auf ihm beruht die vollständige Induktion.",
"fund": "2.1, Etappe 2"
},
{
"key": "induktionsschritt",
"name": "Induktionsschritt",
"text": "Der Nachweis, dass für jedes <span class=\"m\">n ≥ n<sub>0</sub></span> aus <span class=\"m\">A(n)</span> auch <span class=\"m\">A(n + 1)</span> folgt, also dass jeder fallende Stein seinen Nachfolger umwirft. Fehlt er auch nur an einer Stelle, fällt nicht alles.",
"fund": "▲ 2, Etappe 1"
},
{
"key": "induktionsvoraussetzung",
"name": "Induktionsvoraussetzung",
"text": "Die Annahme «<span class=\"m\">A(n)</span> gilt» im Induktionsschritt. Aus ihr wird <span class=\"m\">A(n + 1)</span> hergeleitet.",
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
"text": "Zu jedem <span class=\"m\">n ∈ ℕ</span> gibt es genau einen Nachfolger <span class=\"m\">S(n)</span>: die Zahl, die beim Zählen als nächste kommt. Was ein Nachfolger ist, wird nicht gesagt, nur wie er sich verhält.",
"fund": "2.1, Etappe 2"
},
{
"key": "nullalsziffer",
"name": "Null als Ziffer",
"text": "Die Ziffer <span class=\"m\">0</span> zeigt an, dass eine Stufe nicht besetzt ist. Sie hält die Stelle frei, damit alle anderen Ziffern ihren Stellenwert behalten, etwa die <span class=\"m\">2</span> in <span class=\"m\">4207</span>.",
"fund": "2.2, Etappe 1"
},
{
"key": "peanoaxiome",
"name": "Peano-Axiome",
"text": "Vier Regeln für <span class=\"m\">ℕ</span>, <span class=\"m\">0</span> und den Nachfolger <span class=\"m\">S</span>: P1 Jede Zahl hat eine Zahl als Nachfolger. P2 Die <span class=\"m\">0</span> ist kein Nachfolger. P3 Keine zwei Zahlen haben denselben Nachfolger. P4 Jede Zahl erreicht man, wenn man bei <span class=\"m\">0</span> beginnt und immer zum Nachfolger geht. Sie sind <i>unabhängig</i>: Zu jedem Axiom zeigt ein Bild, in dem nur dieses verletzt ist, dass es nicht aus den anderen folgt. Ein <i>Modell</i> ist eine Menge mit Anfang und Nachfolger, in der alle vier gelten, etwa die Perlenkette oder die Mengen nach von Neumann; alle Modelle haben dasselbe Kettenbild.",
"fund": "2.1, Etappe 2 und 3"
},
{
"key": "restverfahren",
"name": "Restverfahren",
"text": "Umrechnen aus dem Zehnersystem in die Basis <span class=\"m\">b</span>: Man teilt immer wieder mit Rest durch <span class=\"m\">b</span>, bis der Quotient <span class=\"m\">0</span> ist, und liest die Reste von unten nach oben. Jede Division mit Rest ist ein Bündelungsschritt.",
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
"text": "Eine Zahl mit den Ziffern <span class=\"m\">z<sub>n</sub>, …, z<sub>1</sub>, z<sub>0</sub></span> ist <span class=\"m\">z = z<sub>n</sub> · 10<sup>n</sup> + … + z<sub>1</sub> · 10 + z<sub>0</sub></span>. In dieser Form beweist man Teilbarkeitsregeln und Aussagen über Zahlen aus Ziffern: Lässt sich der Teiler ausklammern, ist die Aussage bewiesen.",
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
"text": "Jede Ziffer sagt zwei Dinge: ihren Zahlenwert (wie viele) und durch ihre Stelle den Stellenwert (welche Stufe). In <span class=\"m\">352</span> hat die <span class=\"m\">3</span> den Zahlenwert <span class=\"m\">3</span> und den Stellenwert Hunderter, sie steht für <span class=\"m\">300</span>.",
"fund": "2.2, Etappe 1"
},
{
"key": "ziffer",
"name": "Ziffer",
"text": "Das Zeichen an einer Stelle: Die Ziffer sagt, wie viele Bündel es sind, ihre Stelle sagt, welche. Zur Basis <span class=\"m\">b</span> braucht man <span class=\"m\">b</span> Ziffern, von <span class=\"m\">0</span> bis <span class=\"m\">b - 1</span>.",
"fund": "2.2, Etappe 1"
}
]
},
{
"key": "potenz",
"name": "Potenz",
"touren": "2.3 Potenzweg, ▲ 6 Primzahlgrat",
"text": "<span class=\"m\">a<sup>n</sup> = a · a · … · a</span> mit <span class=\"m\">n</span> Faktoren, insbesondere <span class=\"m\">a<sup>1</sup> = a</span>. Man nennt <span class=\"m\">a</span> die Basis, <span class=\"m\">n</span> den Exponenten und <span class=\"m\">a<sup>n</sup></span> eine Potenz.",
"fund": "2.3, Etappe 1",
"begriffe": [
{
"key": "basispotenz",
"name": "Basis (Potenz)",
"text": "In der Potenz <span class=\"m\">a<sup>n</sup></span> heisst <span class=\"m\">a</span> die Basis: die Zahl, die mit sich selbst multipliziert wird, <span class=\"m\">a<sup>n</sup> = a · a · … · a</span> mit <span class=\"m\">n</span> Faktoren.",
"fund": "2.3, Etappe 1"
},
{
"key": "exponent",
"name": "Exponent",
"text": "In der Potenz <span class=\"m\">a<sup>n</sup></span> heisst <span class=\"m\">n</span> der Exponent: Er sagt, wie viele Faktoren <span class=\"m\">a</span> das Produkt hat; insbesondere ist <span class=\"m\">a<sup>1</sup> = a</span>.",
"fund": "2.3, Etappe 1"
},
{
"key": "potenzerweitert",
"name": "Exponent null, negativ, gebrochen",
"text": "Für <span class=\"m\">a ≠ 0</span> legt man fest: <span class=\"m\">a<sup>0</sup> := 1</span> und <span class=\"m\">a<sup>-n</sup> := 1/a<sup>n</sup></span>; für <span class=\"m\">a > 0</span>: <span class=\"m\">a<sup>m/n</sup> := ≤ft(<sup>n</sup>√a)<sup>m</sup></span>. Diese Werte werden nicht ausgerechnet, sondern festgelegt, und zwar als einzige Festlegung, mit der die Potenzgesetze weiter gelten können.",
"fund": "2.3, Etappe 3"
},
{
"key": "natuerlicherlogarithmus",
"name": "natürlicher Logarithmus",
"text": "<span class=\"m\"> x = 10 · <sub>10</sub> x</span> mit <span class=\"m\"> 10 ≈ 2,303</span>; er wächst beim Verzehnfachen um <span class=\"m\">2,303</span>. Er ist der Logarithmus zur Basis <span class=\"m\">e ≈ 2,718</span> (Taste ln).",
"fund": "▲ 6, Etappe 3"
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
"text": "I. <span class=\"m\">a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup></span>, II. <span class=\"m\">a<sup>n</sup> · b<sup>n</sup> = (a · b)<sup>n</sup></span>, III. <span class=\"m\">(a<sup>m</sup>)<sup>n</sup> = a<sup>m · n</sup></span>. Für natürliche Exponenten folgen sie direkt aus der Definition, indem man Faktoren zählt.",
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
"text": "<span class=\"m\"><sub>10</sub> x</span> ist für <span class=\"m\">x > 0</span> der Exponent, mit dem man 10 potenzieren muss, um <span class=\"m\">x</span> zu erhalten: <span class=\"m\">10<sup><sub>10</sub> x</sup> = x</span>. Aus Gesetz I folgt <span class=\"m\"><sub>10</sub>(a · b) = <sub>10</sub> a + <sub>10</sub> b</span>; Verzehnfachen heisst plus 1.",
"fund": "▲ 6, Etappe 3"
}
]
},
{
"key": "primzahl",
"name": "Primzahl",
"touren": "3.2 Euklidpfad, ▲ 3 Geheimweg, ▲ 6 Primzahlgrat",
"text": "Eine natürliche Zahl, deren Teilermenge genau zwei Elemente hat, <span class=\"m\">T(p) = {1, p}</span>, heisst Primzahl. Die 1 ist keine Primzahl, denn <span class=\"m\">T(1) = {1}</span> hat nur ein Element.",
"fund": "3.2, Etappe 1",
"begriffe": [
{
"key": "fakultaet",
"name": "Fakultät",
"text": "<span class=\"m\">n! = 1 · 2 · 3 · … · n</span> («<span class=\"m\">n</span> Fakultät»), zum Beispiel <span class=\"m\">6! = 720</span>. Weil jedes <span class=\"m\">k</span> von 2 bis <span class=\"m\">n</span> das Produkt <span class=\"m\">n!</span> teilt, gilt <span class=\"m\">k | n! + k</span>; damit baut man Lücken zwischen Primzahlen.",
"fund": "▲ 6, Etappe 2"
},
{
"key": "hauptsatz",
"name": "Hauptsatz der Arithmetik",
"text": "Jede natürliche Zahl ab 2 lässt sich als Produkt von Primzahlen schreiben, und zwar bis auf die Reihenfolge nur auf eine Weise, etwa <span class=\"m\">360 = 2<sup>3</sup> · 3<sup>2</sup> · 5</span>.",
"fund": "3.2, Etappe 1"
},
{
"key": "primfaktorzerlegung",
"name": "Primfaktorzerlegung",
"text": "Man zerlegt eine Zahl in Faktoren, so weit es geht; übrig bleibt ein Produkt aus Primzahlen. Gleiche Faktoren fasst man zu Potenzen zusammen: <span class=\"m\">360 = 2<sup>3</sup> · 3<sup>2</sup> · 5</span> und <span class=\"m\">84 = 2<sup>2</sup> · 3 · 7</span>.",
"fund": "3.2, Etappe 1"
},
{
"key": "primzahlfunktion",
"name": "Primzahlfunktion <span class=\"m\">(x)</span>",
"text": "<span class=\"m\">(x)</span> ist die Anzahl der Primzahlen bis <span class=\"m\">x</span> (mit <span class=\"m\">x</span> selbst), etwa <span class=\"m\">(10) = 4</span>. Mit der Kreiszahl hat dieses <span class=\"m\"></span> nichts zu tun.",
"fund": "▲ 6, Etappe 3"
},
{
"key": "primzahlsatz",
"name": "Primzahlsatz",
"text": "Der Quotient <span class=\"m\">(x) : x/ x</span> kommt 1 beliebig nahe, wenn <span class=\"m\">x</span> wächst; kurz <span class=\"m\">(x) ≈ x/ x</span>. Von Gauss vermutet, 1896 von Hadamard und de la Vallée Poussin bewiesen; der Quotient geht gegen 1, die Differenz nicht gegen 0.",
"fund": "▲ 6, Etappe 3"
},
{
"key": "rsa",
"name": "RSA (asymmetrische Verschlüsselung)",
"text": "Bei symmetrischen Verfahren wie Caesar braucht Ver- und Entschlüsseln dasselbe Geheimnis. Bei RSA gilt: Der Schlüssel <span class=\"m\">k</span> zum Verschlüsseln ist öffentlich, der Schlüssel <span class=\"m\"></span> zum Entschlüsseln geheim, wie beim offenen Vorhängeschloss. Bei RSA ist <span class=\"m\">n = p · q</span> aus zwei Primzahlen; verschlüsselt wird mit <span class=\"m\">c ≡ x<sup>k</sup> n</span>, entschlüsselt mit <span class=\"m\">c^ n</span>, wobei <span class=\"m\">k · ≡ 1 m</span> und <span class=\"m\">m = (p - 1)(q - 1)</span>. <span class=\"m\"></span> findet nur, wer <span class=\"m\">p</span> und <span class=\"m\">q</span> kennt, denn Zerlegen ist schwer.",
"fund": "▲ 3, Abstecher"
},
{
"key": "satzvoneuklid",
"name": "Satz von Euklid",
"text": "Es gibt mehr Primzahlen als jede vorgelegte Anzahl von Primzahlen. Zu einer Liste <span class=\"m\">p<sub>1</sub>, …, p<sub>k</sub></span> hat <span class=\"m\">N = p<sub>1</sub> · … · p<sub>k</sub> + 1</span> einen Primteiler, der nicht in der Liste steht.",
"fund": "▲ 6, Etappe 2"
},
{
"key": "zusammengesetzt",
"name": "zusammengesetzte Zahl",
"text": "Eine Zahl ab 2, die keine Primzahl ist; sie lässt sich weiter zerlegen, etwa <span class=\"m\">360 = 6 · 60</span>.",
"fund": "3.2, Etappe 1"
}
]
},
{
"key": "rationalezahl",
"name": "Rationale Zahl",
"touren": "5.1 Baustellenweg, 5.3 Bruchsteig, 6.1 Periodenrunde",
"text": "Eine rationale Zahl ist eine Klasse äquivalenter Paare ganzer Zahlen, geschrieben als Bruch <span class=\"m\"> ab</span> mit <span class=\"m\">b ≠ 0</span>. Die Menge der rationalen Zahlen heisst <span class=\"m\">ℚ</span>.",
"fund": "5.1, Etappe 4",
"begriffe": [
{
"key": "nullkommaneunperiode",
"name": "<span class=\"m\">0,<span style=\"text-decoration:overline\">9</span> = 1</span>",
"text": "<span class=\"m\">0,<span style=\"text-decoration:overline\">9</span></span> und <span class=\"m\">1</span> sind zwei Namen für dieselbe Zahl, denn die Stücke <span class=\"m\">0,9</span>, <span class=\"m\">0,99</span>, … kommen 1 beliebig nahe (Abstandsargument). Lernende zweifeln oft, weil sie <span class=\"m\">0,999…</span> als Prozess statt als Zahl lesen oder eine letzte Stelle denken.",
"fund": "6.1, Etappe 4"
},
{
"key": "abbrechend",
"name": "abbrechend",
"text": "Ein Dezimalbruch bricht ab, wenn die Division aufgeht, also irgendwann der Rest 0 kommt, etwa <span class=\"m\">1/8 = 0,125</span>. Bei einem vollständig gekürzten Bruch geschieht das genau dann, wenn der Nenner keine anderen Primfaktoren als 2 und 5 hat.",
"fund": "6.1, Etappe 1"
},
{
"key": "bruchalsklasse",
"name": "Bruch als Klasse von Paaren ganzer Zahlen",
"text": "Paare <span class=\"m\">(a, b)</span> ganzer Zahlen mit <span class=\"m\">b ≠ 0</span> heissen äquivalent, wenn <span class=\"m\">a · d = b · c</span>; eine rationale Zahl ist eine Klasse äquivalenter Paare, geschrieben als Bruch <span class=\"m\"> ab</span>, und die Menge dieser Klassen heisst <span class=\"m\">ℚ</span>. Gerechnet wird mit Vertretern: <span class=\"m\">(a, b) + (c, d) := (ad + bc, bd)</span>, <span class=\"m\">(a, b) · (c, d) := (ac, bd)</span>.",
"fund": "5.1, Etappe 4"
},
{
"key": "bruchaspekte",
"name": "Bruchaspekte",
"text": "Ein Bruch <span class=\"m\">a/b</span> kann für Verschiedenes stehen (nach Padberg und Wartha): Anteil, Quotient <span class=\"m\">a : b</span>, Masszahl, Operator («<span class=\"m\">3/4</span> von 24 Franken»), Verhältnis, Skalenwert auf dem Zahlenstrahl und Lösung der Gleichung <span class=\"m\">b · x = a</span>. Im Unterricht sollen alle Aspekte vorkommen, nicht nur der Anteil am Kreis.",
"fund": "5.3, Etappe 1"
},
{
"key": "bruchzahl",
"name": "Bruchzahl",
"text": "Gleichwertige Brüche bezeichnen dieselbe Bruchzahl; Dezimalbrüche und Prozente sind weitere Namen derselben Zahl: <span class=\"m\">3/4 = 6/8 = 0,75 = 75 %</span>. Eine Bruchzahl ist das, was alle gleichwertigen Brüche gemeinsam haben.",
"fund": "5.3, Etappe 1"
},
{
"key": "divisionsschema",
"name": "Divisionsschema",
"text": "Hält bei der schriftlichen Division neben jeder Ziffer den Rest fest: Der verzehnfachte Rest des vorigen Schritts wird durch den Nenner geteilt, etwa <span class=\"m\">10 = 1 · 7 + 3</span>, dann <span class=\"m\">30 = 4 · 7 + 2</span>. Weil es nur endlich viele Reste gibt, kommt der Rest 0 (abbrechend) oder ein Rest wieder (periodisch).",
"fund": "6.1, Etappe 2"
},
{
"key": "erweiternkuerzen",
"name": "Erweitern und Kürzen",
"text": "Erweitern heisst die Einteilung verfeinern: Aus jedem Viertel werden drei Zwölftel, <span class=\"m\">1/4 = 3/12</span>. Kürzen heisst sie vergröbern. Der Anteil bleibt dabei gleich, nur die Stücke sind anders geschnitten.",
"fund": "5.3, Etappe 1"
},
{
"key": "fehlvorstellungenbruchrechnen",
"name": "Fehlvorstellungen beim Bruchrechnen",
"text": "Hinter den typischen Fehlern stehen wenige Fehlvorstellungen: der Bruch als zwei natürliche Zahlen (<span class=\"m\">3/4 + 2/5 = 3+2/4+5</span>), vermischte Regeln, Vorstellungen aus <span class=\"m\">ℕ</span> («Mal macht grösser») und der Dezimalbruch als zwei Zahlen («Komma trennt»). Abhilfe: Vorstellung vor Regel.",
"fund": "5.3, Etappe 4"
},
{
"key": "gleichwertigebrueche",
"name": "gleichwertige Brüche",
"text": "Zwei Brüche heissen gleichwertig, wenn der eine durch Erweitern oder Kürzen aus dem anderen hervorgeht, etwa <span class=\"m\">1/4 = 3/12</span>.",
"fund": "5.3, Etappe 1"
},
{
"key": "grundvorstellungendivision",
"name": "Grundvorstellungen der Division",
"text": "Von den natürlichen Zahlen kennen Lernende das Verteilen und das Aufteilen. Bei Brüchen trägt das Aufteilen in der Form des Messens; auf <span class=\"m\">3/4</span> Kinder verteilt man nichts.",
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
"text": "Man dividiert durch einen Bruch, indem man mit seinem Kehrwert multipliziert: <span class=\"m\">a/b : c/d = a/b · d/c</span>. Begründet wird sie mit dem Messen: Vervielfacht man Dividend und Divisor mit derselben Zahl, bleibt der Quotient gleich.",
"fund": "5.3, Etappe 4"
},
{
"key": "messvorstellung",
"name": "Messvorstellung",
"text": "<span class=\"m\">a : b</span> beantwortet die Frage «Wie oft passt <span class=\"m\">b</span> in <span class=\"m\">a</span>?» Sie ist eine Form des Aufteilens und trägt auch bei der Division durch Brüche: <span class=\"m\">3/4 : 1/6 = 41/2</span>.",
"fund": "5.3, Etappe 4"
},
{
"key": "periode",
"name": "Periode",
"text": "Die Ziffernfolge, die sich in einem Dezimalbruch ohne Ende wiederholt; ihre Länge heisst Periodenlänge. Man schreibt sie einmal mit einem Strich darüber: <span class=\"m\">0,<span style=\"text-decoration:overline\">09</span> = 0,090909…</span>",
"fund": "6.1, Etappe 1"
},
{
"key": "quasikardinal",
"name": "quasikardinal",
"text": "Bei gleichen Nennern ist der Nenner die Einheit (ein Tortenstück), der Zähler die Anzahl: Man zählt Stücke wie mit natürlichen Zahlen, <span class=\"m\">5/12 + 4/12 = 9/12</span>.",
"fund": "5.3, Etappe 2"
},
{
"key": "periodisch",
"name": "rein und gemischt periodisch",
"text": "Beginnt die Periode gleich nach dem Komma, heisst der Dezimalbruch rein periodisch (<span class=\"m\">1/7 = 0,<span style=\"text-decoration:overline\">142857</span></span>); stehen davor noch Ziffern, die sich nicht wiederholen, heisst er gemischt periodisch (<span class=\"m\">1/12 = 0,08<span style=\"text-decoration:overline\">3</span></span>). Beim gekürzten Bruch entscheidet der Nenner: weder 2 noch 5 heisst rein periodisch, 2 oder 5 und noch andere Primfaktoren heisst gemischt periodisch.",
"fund": "6.1, Etappe 1"
},
{
"key": "unendlicherdezimalbruch",
"name": "unendlicher Dezimalbruch",
"text": "Ein unendlicher Dezimalbruch <span class=\"m\">0,d<sub>1</sub>d<sub>2</sub>d<sub>3</sub>…</span> bezeichnet die Zahl, der seine abgebrochenen Stücke <span class=\"m\">0,d<sub>1</sub></span>, <span class=\"m\">0,d<sub>1</sub>d<sub>2</sub></span>, … beliebig nahe kommen. So bezeichnet <span class=\"m\">0,<span style=\"text-decoration:overline\">3</span></span> die Zahl <span class=\"m\">1/3</span>.",
"fund": "6.1, Etappe 4"
},
{
"key": "vonansatz",
"name": "von-Ansatz",
"text": "Ein Produkt mit einem Bruch als erstem Faktor wird als Anteil gelesen: <span class=\"m\">1/4 · 3</span> heisst «ein Viertel von drei». Er trägt weiter als das Vervielfachen, auch wenn beide Faktoren Brüche sind (Anteil vom Anteil).",
"fund": "5.3, Etappe 3"
},
{
"key": "vorperiode",
"name": "Vorperiode",
"text": "Die Ziffern nach dem Komma, die bei einem gemischt periodischen Dezimalbruch vor der Periode stehen und sich nicht wiederholen. Bei <span class=\"m\">1/12 = 0,08<span style=\"text-decoration:overline\">3</span></span> ist <span class=\"m\">08</span> die Vorperiode und <span class=\"m\">3</span> die Periode.",
"fund": "6.1, Etappe 1"
}
]
},
{
"key": "reellezahl",
"name": "Reelle Zahl",
"touren": "6.2 Wurzelpfad, ▲ 5 Zirkelgrat",
"text": "ort-wurzelRationale und irrationale Zahlen zusammen heissen reelle Zahlen, <span class=\"m\">ℝ</span>. Anders als <span class=\"m\">ℚ</span> ist <span class=\"m\">ℝ</span> lückenlos: Nach dem Vollständigkeitsaxiom erfasst jede Intervallschachtelung genau eine reelle Zahl.",
"fund": "6.2, Etappe 2 und 4",
"begriffe": [
{
"key": "dichtlueckenlos",
"name": "dicht, lückenlos",
"text": "<span class=\"m\"> Q</span> ist dicht: Zwischen zwei Brüchen liegen immer weitere. Trotzdem hat <span class=\"m\"> Q</span> Lücken, denn es gibt Folgen rationaler Zahlen wie die Heron-Folge für <span class=\"m\">2</span>, die beliebig eng zusammenrücken und in <span class=\"m\"> Q</span> kein Ziel haben; lückenlos ist erst <span class=\"m\"> R</span>.",
"fund": "6.2, Etappe 4"
},
{
"key": "heronverfahren",
"name": "Heron-Verfahren",
"text": "Näherungsverfahren für <span class=\"m\"> a</span>: Aus einem Startwert <span class=\"m\">x<sub>0</sub> > 0</span> rechnet man <span class=\"m\">x<sub>n+1</sub> = 1/2≤ft(x<sub>n</sub> + a/x<sub>n</sub>)</span>; geometrisch wird ein Rechteck mit Fläche <span class=\"m\">a</span> durch Mitteln der Seiten immer quadratischer. Die Zahl der richtigen Stellen verdoppelt sich etwa, alle Näherungen bleiben Brüche.",
"fund": "6.2, Etappe 3"
},
{
"key": "intervallschachtelung",
"name": "Intervallschachtelung",
"text": "Eine Folge von Intervallen <span class=\"m\">[a<sub>1</sub>, b<sub>1</sub>] [a<sub>2</sub>, b<sub>2</sub>] …</span>, von denen jedes im vorigen liegt und deren Breite <span class=\"m\">b<sub>n</sub> - a<sub>n</sub></span> beliebig klein wird. Nach dem Vollständigkeitsaxiom gibt es genau eine reelle Zahl in allen Intervallen.",
"fund": "6.2, Etappe 4"
},
{
"key": "irrational",
"name": "irrational",
"text": "Eine Zahl auf dem Zahlenstrahl, die nicht rational ist, etwa <span class=\"m\"> 2</span> oder <span class=\"m\"> n</span>, wenn <span class=\"m\">n</span> keine Quadratzahl ist. Sie hat einen unendlichen, nicht periodischen Dezimalbruch; an endlich vielen Stellen sieht man das nie.",
"fund": "6.2, Etappe 2"
},
{
"key": "quadratwurzel",
"name": "Quadratwurzel",
"text": "Für <span class=\"m\">a ≥ 0</span> ist <span class=\"m\"> a</span> die nicht negative Zahl, deren Quadrat <span class=\"m\">a</span> ist: <span class=\"m\"> a ≥ 0</span> und <span class=\"m\">≤ft( a)<sup>2</sup> = a</span>. Geometrisch ist <span class=\"m\"> a</span> die Seitenlänge des Quadrats mit dem Flächeninhalt <span class=\"m\">a</span>.",
"fund": "6.2, Etappe 1"
},
{
"key": "quadratwurzelkonstruieren",
"name": "Quadratwurzel konstruieren (Höhensatz)",
"text": "Man trägt hintereinander 1 und <span class=\"m\">a</span> ab, zeichnet über der ganzen Strecke den Thaleskreis und errichtet im Teilpunkt das Lot. Nach dem Höhensatz <span class=\"m\">h<sup>2</sup> = p · q</span> hat es die Länge <span class=\"m\">h = √a</span>.",
"fund": "6.2, Etappe 4; ▲ 5, Etappe 2"
},
{
"key": "rational",
"name": "rational",
"text": "Eine Zahl heisst rational, wenn sie sich als Bruch <span class=\"m\"> ab</span> mit ganzen Zahlen <span class=\"m\">a, b</span> und <span class=\"m\">b ≠ 0</span> schreiben lässt. Ihr Dezimalbruch bricht ab oder ist periodisch.",
"fund": "6.2, Etappe 2"
},
{
"key": "vollstaendigkeitsaxiom",
"name": "Vollständigkeitsaxiom",
"text": "Zu jeder Intervallschachtelung gibt es genau eine reelle Zahl, die in allen Intervallen liegt. Beweisen lässt sich das nicht, man muss es fordern; so füllt das Axiom die Lücken von <span class=\"m\"> Q</span>.",
"fund": "6.2, Etappe 4"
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
"text": "Setzt man die Zeilen des Algorithmus von unten nach oben ein, erhält man ganze Zahlen <span class=\"m\">s</span> und <span class=\"m\">t</span> mit <span class=\"m\">ggT(a, b) = s · a + t · b</span>, etwa <span class=\"m\">3 = 3 · 51 - 5 · 30</span>.",
"fund": "3.2, Etappe 3"
},
{
"key": "gewichtstelle",
"name": "Gewicht einer Stelle",
"text": "Die Anzahl Punkte, die die Stufenzahl einer Stelle beim Verteilen auf die Kästen übrig lässt; beim Ausgleichen kann sie negativ sein. Jede Ziffer mal ihr Gewicht, alles addiert, ergibt die gewichtete Quersumme mit demselben Rest wie die Zahl (bei 9 alle Gewichte 1, bei 11 abwechselnd <span class=\"m\">1</span> und <span class=\"m\">-1</span>).",
"fund": "3.1, Etappe 3"
},
{
"key": "ggt",
"name": "ggT",
"text": "Der grösste gemeinsame Teiler, das grösste Element von <span class=\"m\">T(a) T(b)</span>, etwa <span class=\"m\">ggT(24, 18) = 6</span>. Er enthält jede Primzahl mit dem kleineren Exponenten.",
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
"text": "Das kleinste gemeinsame Vielfache, das kleinste Element von <span class=\"m\">V(a) V(b)</span>, etwa <span class=\"m\">kgV(24, 18) = 72</span>. Es enthält jede Primzahl mit dem grösseren Exponenten; es gilt <span class=\"m\">ggT(a, b) · kgV(a, b) = a · b</span>.",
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
"text": "Die Summe der Ziffern einer natürlichen Zahl: 213 hat die Quersumme <span class=\"m\">2 + 1 + 3 = 6</span>. Zahl und Quersumme unterscheiden sich um ein Vielfaches von 9 (Quersummenregel).",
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
"text": "<span class=\"m\">d</span> ist ein Teiler von <span class=\"m\">a</span>, kurz <span class=\"m\">d | a</span>, wenn <span class=\"m\">a = k · d</span> für eine natürliche Zahl <span class=\"m\">k</span>; dann ist <span class=\"m\">a</span> ein Vielfaches von <span class=\"m\">d</span>. Etwa <span class=\"m\">6 | 24</span>, denn <span class=\"m\">24 = 4 · 6</span>.",
"fund": "3.2, Etappe 1"
},
{
"key": "teilerfremd",
"name": "teilerfremd",
"text": "Zwei Zahlen sind teilerfremd, wenn <span class=\"m\">ggT(a, b) = 1</span> ist, sie also keinen gemeinsamen Teiler ausser 1 haben, etwa 24 und 25.",
"fund": "3.2, Etappe 1"
},
{
"key": "teilermenge",
"name": "Teilermenge",
"text": "<span class=\"m\">T(a)</span> ist die Menge aller Teiler von <span class=\"m\">a</span>, etwa <span class=\"m\">T(18) = {1, 2, 3, 6, 9, 18}</span>; ebenso ist <span class=\"m\">V(a)</span> die Menge aller Vielfachen von <span class=\"m\">a</span>.",
"fund": "3.2, Etappe 1"
},
{
"key": "wechselquersumme",
"name": "Wechselquersumme",
"text": "Hat <span class=\"m\">z</span> die Ziffern <span class=\"m\">a<sub>n</sub>, …, a<sub>1</sub>, a<sub>0</sub></span>, ist <span class=\"m\">W(z) = a<sub>0</sub> - a<sub>1</sub> + a<sub>2</sub> - … + (-1)<sup>n</sup> a<sub>n</sub></span>, beginnend bei der Einerziffer. Zahl und Wechselquersumme unterscheiden sich um ein Vielfaches von 11.",
"fund": "3.1, Etappe 3"
}
]
},
{
"key": "term",
"name": "Term",
"touren": "1.1 Buchstabenweg, 1.2 Hölzchenweg, 1.3 Formelpfad, ▲ 1 Zahlendreiecke, 4.1 Schachtelpfad, 4.3 Quadratrunde",
"text": "Jede Zahl und jede Variable ist ein Term (Bausteine). Sind <span class=\"m\">T<sub>1</sub></span> und <span class=\"m\">T<sub>2</sub></span> Terme, so auch <span class=\"m\">(T<sub>1</sub>) + (T<sub>2</sub>)</span>, <span class=\"m\">(T<sub>1</sub>) - (T<sub>2</sub>)</span>, <span class=\"m\">(T<sub>1</sub>) · (T<sub>2</sub>)</span> und <span class=\"m\">(T<sub>1</sub>) : (T<sub>2</sub>)</span> (Bauschritte). Setzt man für jede Variable eine Zahl ein, erhält der Term einen Wert, ausser man müsste durch <span class=\"m\">0</span> teilen.",
"fund": "1.3, Etappe 1",
"begriffe": [
{
"key": "bedeutungsverschiebung",
"name": "Bedeutungs\\-verschiebung",
"text": "Zeichen bedeuten in der Algebra anderes als in der Arithmetik, und daraus entstehen Stolpersteine. Vier sind besonders wichtig: die Konkatenation, das Nebeneinanderschreiben ohne Rechenzeichen (in der Arithmetik addieren, <span class=\"m\">71/3 = 7 + 1/3</span>; in der Algebra multiplizieren, <span class=\"m\">3a = 3 · a</span>); Rechenzeichen als Aufgabe oder Name (<span class=\"m\">x + 3</span>); das Gleichheitszeichen als Ergibt- oder Vergleichszeichen; geschlossene Darstellungen. Dazu kommt das wörtliche Übersetzen: Ein Satz wird Wort für Wort in Zeichen übertragen, «sechsmal so viele Studierende wie Professoren» wird zu <span class=\"m\">6S = P</span>.",
"fund": "1.1, Etappe 3"
},
{
"key": "binomischeformeln",
"name": "Binomische Formeln",
"text": "<span class=\"m\">(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></span>, <span class=\"m\">(a - b)<sup>2</sup> = a<sup>2</sup> - 2ab + b<sup>2</sup></span>, <span class=\"m\">(a + b)(a - b) = a<sup>2</sup> - b<sup>2</sup></span>. Die Rechengesetze sichern sie für alle Zahlen, das Bild zeigt für positive Längen, warum sie stimmen. Für höhere Potenzen liefert Zeile <span class=\"m\">n</span> des Pascalschen Dreiecks die Zahlen vor den Summanden von <span class=\"m\">(a + b)<sup>n</sup></span>.",
"fund": "1.3, Etappe 3; ▲ 1, Etappe 1"
},
{
"key": "faktorisieren",
"name": "Faktorisieren",
"text": "Einen Term als Produkt schreiben, etwa <span class=\"m\">x<sup>2</sup> + px + q = (x - x<sub>1</sub>)(x - x<sub>2</sub>)</span>; die Faktoren findet man mit dem Satz von Vieta. Steht rechts null, liefert das Nullprodukt dann die Lösungen.",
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
"text": "Terme, die für jede Nummer denselben Wert liefern; verschiedene Gliederungen derselben Figur führen zu gleichwertigen Termen. Genau: gleichwertig bezüglich einer Grundmenge <span class=\"m\">G</span>, wenn beide bei jeder Einsetzung aus <span class=\"m\">G</span> einen Wert haben und dieser derselbe ist (<span class=\"m\">x : x</span> und <span class=\"m\">1</span> nur ohne die <span class=\"m\">0</span>).",
"fund": "1.2, Etappe 1; 1.3, Etappe 1"
},
{
"key": "kleinergauss",
"name": "Kleiner Gauss",
"text": "Die Summenformel <span class=\"m\">1 + 2 + … + n = n(n + 1)/2</span>: Zwei gleiche Treppen, eine gedreht, ergeben ein Rechteck mit <span class=\"m\">n</span> Spalten und <span class=\"m\">n + 1</span> Reihen. In 1.2 dreimal bewiesen: an einem Beispiel, am Bild und mit Variablen.",
"fund": "1.2, Etappe 2 und 4"
},
{
"key": "malkreuz",
"name": "Malkreuz",
"wk": "rechteck",
"fund": "1.3, Etappe 3"
},
{
"key": "polynomterm",
"name": "Polynomterm",
"text": "Ein Term wie <span class=\"m\">n<sup>2</sup> + 2n + 2</span>, der aus Potenzen von <span class=\"m\">n</span> mit Zahlen davor besteht; der höchste Exponent ist sein Grad. Ein Polynomterm vom Grad <span class=\"m\">k</span> hat eine konstante <span class=\"m\">k</span>-te Differenz, beim Differenzenbilden sinkt der Grad um 1. Eine Folge hat genau dann einen Polynomterm, wenn eine ihrer Differenzen konstant wird.",
"fund": "▲ 1, Etappe 3"
},
{
"key": "rechengesetze",
"name": "Rechengesetze",
"text": "Die drei Gesetze, auf die sich jede Umformung stützt; sie gelten für alle Zahlen: Kommutativgesetz <span class=\"m\">a + b = b + a</span>, <span class=\"m\">a · b = b · a</span> (KG); Assoziativgesetz <span class=\"m\">(a + b) + c = a + (b + c)</span>, <span class=\"m\">(a · b) · c = a · (b · c)</span> (AG); Distributivgesetz <span class=\"m\">a · (b + c) = a · b + a · c</span> (DG).",
"fund": "1.3, Etappe 3"
},
{
"key": "rechteckmodell",
"name": "Rechteckmodell",
"wk": "rechteck",
"fund": "1.3, Etappe 3"
},
{
"key": "register",
"name": "Register (Duval)",
"text": "Duvals Name für Darstellungsarten: diskursiv oder nicht diskursiv, mehrfunktional oder monofunktional (Sprache; Zahlen, Formeln; Figuren, Skizzen; Graphen, Diagramme). Man wandelt innerhalb eines Registers um oder wechselt zwischen Registern; verstanden hat einen Gegenstand erst, wer ihn in zwei Registern erkennt und zwischen ihnen wechseln kann.",
"fund": "1.3, Etappe 2"
},
{
"key": "strukturterm",
"name": "Struktur eines Terms",
"text": "Der letzte Bauschritt bestimmt die Struktur: Der Term ist eine Summe, eine Differenz, ein Produkt oder ein Quotient, und davon hängt ab, was man mit ihm tun darf. Man kann einen Term als Rechenablauf sehen (erst addieren, dann verdoppeln, dann 1 abziehen) oder als gegliedertes Gebilde (das Doppelte von etwas, weniger 1). Wer die Struktur sieht, packt eine Schachtel als Ganzes aus; wer Terme nur als Rechenablauf sieht, hat es in der Algebra auf Dauer schwerer.",
"fund": "1.3, Etappe 1; 4.1, Etappe 4"
},
{
"key": "strukturblick",
"name": "Strukturblick",
"wk": "struktur",
"fund": "1.3, Etappe 1"
},
{
"key": "summenformel",
"name": "Summenformel",
"text": "Ein kurzer Term für eine Summe. Man erhält ihn, indem man die rekursive Beschreibung einer figurierten Zahl (was beim Wachsen dazukommt) mit der direkten (woraus die Figur gebaut ist) gleichsetzt, etwa <span class=\"m\">1 + 3 + … + (2n - 1) = n<sup>2</sup></span>.",
"fund": "1.2, Etappe 2"
},
{
"key": "termauslinkemrand",
"name": "Term aus dem linken Rand",
"text": "Die ersten Zahlen jeder Zeile eines Differenzenschemas bilden seinen linken Rand; ist eine Differenz konstant, legt er die ganze Folge fest. Satz nach Newton: Ist die <span class=\"m\">k</span>-te Differenz konstant und steht am linken Rand <span class=\"m\">r<sub>0</sub>, r<sub>1</sub>, …, r<sub>k</sub></span>, so gilt <span class=\"m\">a<sub>n</sub> = r<sub>0</sub> (n über 0) + r<sub>1</sub> (n über 1) + … + r<sub>k</sub> (n über k)</span>. Man liest die Zahlen am Rand ab und braucht kein Gleichungssystem.",
"fund": "▲ 1, Etappe 1 und 3"
},
{
"key": "termbaum",
"name": "Termbaum",
"text": "Zeigt den Bauplan eines Terms: Unten stehen die Bausteine (Zahlen und Variablen), jeder Knoten darüber ist ein Bauschritt. Man liest ihn von unten nach oben.",
"fund": "1.3, Etappe 1"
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
"text": "Eine Menge heisst abzählbar, wenn sie gleichmächtig zu <span class=\"m\"> N</span> ist; man kann ihre Elemente dann durchnummerieren, ohne eines auszulassen. <span class=\"m\"> Z</span> und <span class=\"m\"> Q</span> sind abzählbar.",
"fund": "6.3, Etappe 2"
},
{
"key": "bijektiv",
"name": "bijektiv",
"text": "Eine Zuordnung <span class=\"m\">f A B</span> heisst bijektiv (eineindeutig), wenn es zu jedem <span class=\"m\">b ∈ B</span> genau ein <span class=\"m\">a ∈ A</span> gibt mit <span class=\"m\">f(a) = b</span>. Beispiel: <span class=\"m\">n n<sup>2</sup></span> von den natürlichen Zahlen zu den Quadratzahlen.",
"fund": "6.3, Etappe 2"
},
{
"key": "diagonalverfahren",
"name": "erstes und zweites Diagonalverfahren",
"text": "Erstes Cantorsches Diagonalverfahren: Man schreibt alle Brüche <span class=\"m\"> mn</span> in eine Tabelle und läuft die endlich langen Diagonalen ab, auf denen <span class=\"m\">m + n</span> gleich ist; so kommt man an jedem Bruch vorbei, <span class=\"m\"> Q</span> ist abzählbar. Zweites Cantorsches Diagonalverfahren: Zu einer Liste <span class=\"m\">r<sub>1</sub>, r<sub>2</sub>, r<sub>3</sub>, …</span> baut man ein Element, das sich vom <span class=\"m\">k</span>-ten Element an der <span class=\"m\">k</span>-ten Stelle unterscheidet; es fehlt in der Liste, also ist <span class=\"m\"> R</span> nicht abzählbar.",
"fund": "6.3, Etappe 3 und 4"
},
{
"key": "gleichmaechtig",
"name": "gleichmächtig",
"text": "Zwei Mengen <span class=\"m\">A</span> und <span class=\"m\">B</span> heissen gleichmächtig, wenn es eine bijektive Zuordnung zwischen ihnen gibt: Jedes Element bekommt genau einen Partner, keines bleibt übrig. Bei unendlichen Mengen kann ein Teil so gross sein wie das Ganze.",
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
"text": "Eine unendliche Menge, die nicht abzählbar ist, also nicht gleichmächtig zu <span class=\"m\"> N</span>. <span class=\"m\"> R</span> ist überabzählbar; schon die reellen Zahlen zwischen 0 und 1 lassen sich nicht abzählen.",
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
"text": "Der Buchstabe steht für das Ding selbst statt für eine Zahl: <span class=\"m\">F</span> für «die Frau», <span class=\"m\">a</span> für «Apfel». Die grösste Hürde am Anfang der Algebra; in der Literatur auch Gegenstandsauffassung, nicht zu verwechseln mit dem Gegenstandsaspekt.",
"fund": "1.1, Etappe 3"
},
{
"key": "nalsnummer",
"name": "<span class=\"m\">n</span> als Nummer",
"text": "In Termen zu Figurenfolgen steht <span class=\"m\">n</span> nicht für die Hölzchen, sondern für die Nummer der Figur. Die Anzahl ist der Wert des Terms für diese Nummer.",
"fund": "1.2, Etappe 1"
},
{
"key": "rollenvariable",
"name": "Rollen der Variablen",
"text": "Die Rollen sagen, <i>wofür</i> eine Variable steht: als <i>Unbekannte</i> für eine gesuchte Zahl, mit der man rechnet, als wäre sie schon bekannt (Zahlenrätsel, al-Chwarizmi); als <i>allgemeine Zahl</i> für jede Zahl (Zahlentrick, Viète); als <i>Veränderliche</i> für eine veränderliche Grösse (Treppenformel, Descartes); als <i>Platzhalter</i>, in den man Zahlen einsetzt (wie in <span class=\"m\">2x + 1</span>).",
"fund": "1.1, Etappe 4"
},
{
"key": "variablenaspekte",
"name": "Variablenaspekte",
"text": "Sie sagen, wie man mit einer Variablen umgeht. <i>Gegenstandsaspekt:</i> Sie steht für eine Zahl, die man nicht kennt oder nicht näher bestimmt. <i>Einsetzungsaspekt:</i> Sie ist ein Platzhalter, in den man nacheinander Zahlen einsetzt. <i>Kalkülaspekt:</i> Sie ist ein Zeichen, mit dem man nach Regeln rechnet, ohne nach ihrer Bedeutung zu fragen.",
"fund": "1.1, Etappe 4"
}
]
},
{
"key": "wohldefiniertheit",
"name": "Wohldefiniertheit",
"touren": "2.3 Potenzweg, 3.3 Kalenderrunde",
"text": "Hat ein Objekt mehrere Namen, wie der Bruch <span class=\"m\">1/3 = 2/6</span>, darf ein festgelegter Wert nicht vom Namen abhängen; hängt er nicht davon ab, heisst die Festlegung wohldefiniert. wohldefiniert",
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
"text": "ort-zahlbereichserweiterungOb eine Gleichung lösbar ist, hängt vom Zahlbereich ab, und jeder neue Zahlbereich schliesst eine Lücke: In <span class=\"m\">ℕ</span> kann man nicht immer subtrahieren, in <span class=\"m\">ℤ</span> nicht immer dividieren. Erweitert wird ein Zahlbereich so, dass die alten Rechenregeln weiter gelten.",
"fund": "4.3, Etappe 4; 5.1, Etappe 1",
"begriffe": [
{
"key": "abgeschlossen",
"name": "abgeschlossen",
"text": "Ein Zahlbereich heisst abgeschlossen bezüglich einer Rechenart, wenn diese Rechenart, angewandt auf zwei Zahlen des Bereichs, immer wieder eine Zahl des Bereichs ergibt. <span class=\"m\">ℕ</span> ist nicht abgeschlossen bezüglich der Subtraktion, <span class=\"m\">ℤ</span> bezüglich Addition, Subtraktion und Multiplikation schon.",
"fund": "5.1, Etappe 1"
},
{
"key": "erfindenundbauen",
"name": "Erfinden und Bauen",
"text": "Zwei Wege zu neuen Zahlen: Beim Erfinden nimmt man eine Lösung, etwa von <span class=\"m\">x + 3 = 1</span>, als neue Zahl dazu und verlangt, dass die Rechengesetze weiter gelten; das sagt, <i>wie</i> man rechnen muss. Beim Bauen konstruiert man die neuen Zahlen aus den alten, etwa aus Paaren; das zeigt, <i>dass</i> es widerspruchsfrei geht.",
"fund": "5.1, Etappe 4"
},
{
"key": "klasse",
"name": "Klasse",
"text": "Alle Paare, die zu einem Paar äquivalent sind, bilden eine Klasse, etwa <span class=\"m\">{(0, 3), (1, 4), (2, 5), (3, 6), …}</span>. Mit Klassen rechnet man, indem man mit ihren Vertretern rechnet.",
"fund": "5.1, Etappe 2"
},
{
"key": "komplexezahlen",
"name": "komplexe Zahlen (Ausblick)",
"text": "Bei <span class=\"m\">x<sup>3</sup> = 15x + 4</span> führt Cardanos Formel auf <span class=\"m\">√-121</span>. Bombelli rechnete 1572 mit <span class=\"m\">√-1</span>, als wäre es eine Zahl, nach den alten Rechenregeln und mit <span class=\"m\">(√-1)<sup>2</sup> = -1</span>; die Wurzeln aus <span class=\"m\">-1</span> heben sich weg, heraus kommt die Lösung <span class=\"m\">x = 4</span>. Zahlen mit <span class=\"m\">√-1</span> heissen heute komplexe Zahlen; mit ihnen wird auch <span class=\"m\">x<sup>2</sup> + 1 = 0</span> lösbar. Sie sind Thema des Moduls MA02.02.",
"fund": "▲ 4, Etappe 4"
},
{
"key": "konstruierbarezahl",
"name": "konstruierbare Zahl",
"text": "Eine reelle Zahl <span class=\"m\">a</span> heisst konstruierbar, wenn man den Punkt <span class=\"m\">(a | 0)</span> in endlich vielen Schritten mit Zirkel und Lineal aus den Punkten <span class=\"m\">(0 | 0)</span> und <span class=\"m\">(1 | 0)</span> konstruieren kann. Das sind genau die Zahlen, die man aus rationalen Zahlen mit <span class=\"m\">+</span>, <span class=\"m\">-</span>, <span class=\"m\">·</span>, <span class=\"m\">:</span> und Quadratwurzeln erhält.",
"fund": "▲ 5, Etappe 1"
},
{
"key": "koerper",
"name": "Körper",
"text": "Ein Zahlbereich mit 0 und 1, aus dem Addieren, Subtrahieren, Multiplizieren und Dividieren (ausser durch 0) nicht hinausführen. <span class=\"m\">ℚ</span>, <span class=\"m\">ℝ</span>, <span class=\"m\">ℚ(√2)</span> und die konstruierbaren Zahlen sind Körper, <span class=\"m\">ℤ</span> ist keiner: <span class=\"m\">1 : 2</span> führt hinaus.",
"fund": "▲ 5, Etappe 4"
},
{
"key": "qwurzel2",
"name": "<span class=\"m\">ℚ(√2)</span>",
"text": "Die Menge aller Zahlen <span class=\"m\">a + b√2</span> mit <span class=\"m\">a, b ∈ ℚ</span>. Auch Produkte und Quotienten haben wieder diese Form, etwa <span class=\"m\">1/1 + √2 = -1 + √2</span>; <span class=\"m\">ℚ(√2)</span> ist ein Körper.",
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
"titel": "Wie genau ist <span class=\"m\"> 2</span> in mb2 E1–E2?",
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
