
window.ZV_WERKSTATT = {
 "kurz": "3.G",
 "name": "Geheimweg",
 "quelle": "3-G-geheimweg.tex",
 "route": [
  "Caesar<br>knacken",
  "Vom Addieren zum<br>Multiplizieren",
  "Ein Geheimnis<br>vereinbaren",
  "Diffie-Hellman<br>an kleinen Zahlen"
 ],
 "etappen": [
  {
   "farbe": "aktion",
   "titel": "Caesar knacken",
   "ziel": "Sie verschlüsseln mit der Caesar-Scheibe, erkennen darin das Rechnen modulo 26 und knacken Caesar.",
   "lz": "Caesar als Rechnen modulo 26 erklären, knacken und sagen, warum er unsicher ist.",
   "video": null,
   "halte": [
    {
     "art": "innehalten",
     "bei": 0.333,
     "seite": 1,
     "titel": "Die Caesar-Scheibe"
    },
    {
     "art": "auftrag",
     "bei": 0.593,
     "seite": 1,
     "nr": 1,
     "tun": "Entdecken",
     "loesung": "auftrag-1",
     "titel": "Auftrag 1"
    },
    {
     "art": "merke",
     "bei": "ende",
     "seite": 1,
     "titel": "Das nehmen Sie mit"
    }
   ]
  },
  {
   "farbe": "beweis",
   "titel": "Vom Addieren zum Multiplizieren",
   "ziel": "Sie verschlüsseln durch Multiplizieren, finden heraus, welche Schlüssel taugen, und begründen es.",
   "lz": "begründen, welche Schlüssel beim Multiplizieren taugen, und den Rückweg mit dem euklidischen Algorithmus finden.",
   "video": null,
   "halte": [
    {
     "art": "auftrag",
     "bei": 0.086,
     "seite": 3,
     "nr": 2,
     "tun": "Entdecken",
     "loesung": "auftrag-2",
     "titel": "Auftrag 2"
    },
    {
     "art": "merke",
     "bei": "ende",
     "seite": 4,
     "titel": "Das nehmen Sie mit"
    }
   ]
  },
  {
   "farbe": "zugang",
   "titel": "Ein Geheimnis vereinbaren",
   "ziel": "Sie sehen, warum symmetrische Verfahren ein Problem haben, und lernen die Idee, die es löst.",
   "lz": "erklären, wie man über einen offenen Kanal ein gemeinsames Geheimnis vereinbart und welche Rechnung es dafür braucht.",
   "video": null,
   "halte": [
    {
     "art": "innehalten",
     "bei": 0.052,
     "seite": 4,
     "titel": "Innehalten 1"
    },
    {
     "art": "auftrag",
     "bei": 0.865,
     "seite": 7,
     "nr": 3,
     "tun": "Entdecken",
     "loesung": "auftrag-3",
     "titel": "Auftrag 3"
    },
    {
     "art": "merke",
     "bei": "ende",
     "seite": 7,
     "titel": "Das nehmen Sie mit"
    }
   ]
  },
  {
   "farbe": "aktion",
   "titel": "Diffie-Hellman an kleinen Zahlen",
   "ziel": "Sie vereinbaren mit Diffie-Hellman von Hand einen gemeinsamen Schlüssel und begründen, warum Eve ihn nicht findet.",
   "lz": "mit Diffie-Hellman von Hand einen gemeinsamen Schlüssel berechnen und begründen, warum beide ihn erhalten, Eve aber nicht.",
   "video": null,
   "halte": [
    {
     "art": "auftrag",
     "bei": 0.472,
     "seite": 7,
     "nr": 4,
     "tun": "Anwenden",
     "loesung": "auftrag-4",
     "titel": "Auftrag 4"
    },
    {
     "art": "auftrag",
     "bei": 0.568,
     "seite": 7,
     "nr": 5,
     "tun": "Anwenden",
     "loesung": "auftrag-5",
     "titel": "Auftrag 5"
    },
    {
     "art": "merke",
     "bei": "ende",
     "seite": 10,
     "titel": "Das nehmen Sie mit"
    }
   ]
  }
 ],
 "brueckenschlag": {
  "titel": "Die Caesar-Scheibe",
  "ziel": "Sie erkunden, welche Mathematik Lernende beim Verschlüsseln mit einer Caesar-Scheibe benutzen.",
  "einstieg": "<p>Mit einer <b>Caesar-Scheibe</b> aus zwei Kartonkreisen, innen und aussen je das Alphabet, verschlüsseln schon Lernende der Mittelstufe.</p>",
  "selbst": "Basteln Sie eine Caesar-Scheibe und verschlüsseln Sie einen Satz. Was passiert, wenn man um 26 weiterdreht?",
  "satz": "Sie erkunden, welche Mathematik Lernende beim Verschlüsseln mit einer Caesar-Scheibe benutzen.",
  "lz": "an einer Caesar-Scheibe zeigen, welche Mathematik Lernende beim Verschlüsseln benutzen.",
  "fragen": [
   {
    "farbe": "aktion",
    "name": "Verfahren",
    "text": "Wo steckt auf der Scheibe das Rechnen modulo 26?"
   },
   {
    "farbe": "beweis",
    "name": "Sätze, Zusammenhänge",
    "text": "Warum gibt es keine Einstellung fürs Multiplizieren?"
   },
   {
    "farbe": "zugang",
    "name": "Zugänge, Darstellungen",
    "text": "Scheibe, Kreis oder <img class=\"fm\" src=\"teile/formel-124.svg\" alt=\"x \\mapsto x + k\" style=\"height:0.824em;vertical-align:-0.071em\">: Welche Darstellung hilft beim Verschlüsseln, welche beim Begründen?"
   }
  ]
 },
 "zusatz": [
  {
   "art": "abstecher",
   "farbe": "aktion",
   "etappe": 1,
   "name": "etappe-1-abstecher",
   "titel": "Viele Caesars auf einmal",
   "ziel": "Sie lesen, wie man den häufigsten Buchstaben unsichtbar macht, und warum auch das nicht genügt.",
   "teile": [
    {
     "art": "text",
     "html": "<figure class=\"zvideo\"><div class=\"zvrahmen\"><iframe src=\"https://www.youtube-nocookie.com/embed/ha-NL2VAMg0\" title=\"Video zum Abstecher\" allow=\"fullscreen; picture-in-picture\" loading=\"lazy\"></iframe></div><figcaption><span class=\"fa\">&#xf144;</span>Video zum Abstecher</figcaption></figure>\n<p>Blaise de Vigenère beschrieb im 16. Jahrhundert ein Verfahren gegen den zweiten Angriff: Man wechselt den Caesar-Schlüssel von Buchstabe zu Buchstabe nach einem Schlüsselwort. Mit dem Schlüsselwort <code>BLA</code> wird der 1., 4., 7., … Buchstabe um 1 verschoben, der 2., 5., 8., … um 11, der 3., 6., 9., … um 0. Jetzt wird E einmal zu F, einmal zu P und einmal zu E, und die Häufigkeiten verschwimmen. Fast dreihundert Jahre galt das als unknackbar. Charles Babbage und Friedrich Kasiski fanden im 19. Jahrhundert, wie man aus Wiederholungen im Geheimtext die Länge des Schlüsselworts errät: Dann zerfällt die Nachricht in mehrere gewöhnliche Caesars.</p>"
    }
   ]
  },
  {
   "art": "ueben",
   "farbe": "beweis",
   "etappe": 2,
   "name": "etappe-2-ueben",
   "titel": "Abgefangen",
   "ziel": "Sie knacken eine multiplikativ verschlüsselte Nachricht mit dem häufigsten Buchstaben und einer Gleichung modulo 26.",
   "teile": [
    {
     "art": "text",
     "html": "<p>In Etappe 2 haben Sie gesehen, welche Schlüssel beim Multiplizieren taugen und wie man mit dem euklidischen Algorithmus rückwärts zurückkommt, etwa von 7 zu 15. Jetzt sind Sie in der Rolle der Gegnerin.</p>"
    },
    {
     "art": "auftrag",
     "html": "<figure class=\"tbild\"><img src=\"teile/bild-23.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 440.0)\"></figure>",
     "id": "z2-ueben1-a1",
     "titel": "Abgefangen",
     "loesung": "<p><b>a)</b>  C <img class=\"fm\" src=\"teile/formel-024.svg\" alt=\"= 2\" style=\"height:0.753em;vertical-align:-0.059em\"> soll für E <img class=\"fm\" src=\"teile/formel-025.svg\" alt=\"= 4\" style=\"height:0.737em;vertical-align:-0.059em\"> stehen, also muss der Schlüssel E in C verwandeln: <img class=\"fm\" src=\"teile/formel-026.svg\" alt=\"k \\cdot 4 \\equiv 2 \\md{26}\" style=\"height:1.144em;vertical-align:-0.131em\">. Durch 4 kürzen darf man nicht, denn <img class=\"fm\" src=\"teile/formel-027.svg\" alt=\"\\ggT(4, 26) = 2\" style=\"height:1.418em;vertical-align:-0.405em\">. Man geht über die Differenz:\n<b>Umformen.</b>  <img class=\"fm\" src=\"teile/formel-028.svg\" alt=\"4k - 2\" style=\"height:0.812em;vertical-align:-0.059em\"> muss ein Vielfaches von 26 sein, <img class=\"fm\" src=\"teile/formel-029.svg\" alt=\"4k - 2 = 26j\" style=\"height:1.049em;vertical-align:-0.296em\">. Teilt man durch 2, muss <img class=\"fm\" src=\"teile/formel-030.svg\" alt=\"2k - 1 = 13j\" style=\"height:1.049em;vertical-align:-0.296em\"> ein Vielfaches von 13 sein:</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-031.svg\" alt=\"2k \\equiv 1 \\md{13} \\quad\\Longrightarrow\\quad k \\equiv 7 \\md{13}, \\quad\\text{denn } 2 \\cdot 7 = 14 \\equiv 1\" style=\"height:1.393em;vertical-align:-0.186em\"></div>\n<p><b>Lösungen zwischen 0 und 25.</b>  <img class=\"fm\" src=\"teile/formel-032.svg\" alt=\"k = 7\" style=\"height:0.812em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"teile/formel-033.svg\" alt=\"k = 20\" style=\"height:0.812em;vertical-align:-0.059em\">. Probe: <img class=\"fm\" src=\"teile/formel-034.svg\" alt=\"4 \\cdot 7 = 28 \\equiv 2\" style=\"height:0.771em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"teile/formel-035.svg\" alt=\"4 \\cdot 20 = 80 = 3 \\cdot 26 + 2 \\equiv 2\" style=\"height:0.790em;vertical-align:-0.071em\">. Probieren mit <img class=\"fm\" src=\"teile/formel-036.svg\" alt=\"k = 0, \\ldots, 25\" style=\"height:0.915em;vertical-align:-0.163em\"> gibt dasselbe.\n<b>Welche taugt?</b>  Ein Schlüssel taugt nur, wenn er zu 26 teilerfremd ist: <img class=\"fm\" src=\"teile/formel-037.svg\" alt=\"\\ggT(7, 26) = 1\" style=\"height:1.418em;vertical-align:-0.405em\">, aber <img class=\"fm\" src=\"teile/formel-038.svg\" alt=\"\\ggT(20, 26) = 2\" style=\"height:1.418em;vertical-align:-0.405em\">.</p>\n<p><b>Der Schlüssel ist <img class=\"fm\" src=\"teile/formel-032.svg\" alt=\"k = 7\" style=\"height:0.812em;vertical-align:-0.059em\">.</b></p>\n<p><b>b)</b>  Zurück geht es mit dem Inversen von 7, also <img class=\"fm\" src=\"teile/formel-039.svg\" alt=\"\\ell = 15\" style=\"height:0.820em;vertical-align:-0.062em\"> (Etappe 2): jeden Geheimbuchstaben <img class=\"fm\" src=\"teile/formel-040.svg\" alt=\"y\" style=\"height:0.947em;vertical-align:-0.410em\"> durch <img class=\"fm\" src=\"teile/formel-041.svg\" alt=\"15 \\cdot y \\md{26}\" style=\"height:1.423em;vertical-align:-0.410em\"> ersetzen.</p>\n<figure class=\"tbild\"><img src=\"teile/bild-24.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 217.0)\"></figure>\n<p>Zum Beispiel D: <img class=\"fm\" src=\"teile/formel-042.svg\" alt=\"15 \\cdot 3 = 45 = 26 + 19 \\equiv 19\" style=\"height:0.790em;vertical-align:-0.071em\">, und 19 ist T.</p>\n<p><b><code>DPCJJCN XCKDC KG AOXD</code> heisst <code>TREFFEN HEUTE UM ACHT</code>.</b></p>\n<p><b>c)</b>  Taugliche Schlüssel sind die Zahlen von 1 bis 25, die zu <img class=\"fm\" src=\"teile/formel-043.svg\" alt=\"26 = 2 \\cdot 13\" style=\"height:0.778em;vertical-align:-0.059em\"> teilerfremd sind, also weder gerade noch 13:</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-044.svg\" alt=\"1, \\ 3, \\ 5, \\ 7, \\ 9, \\ 11, \\ 15, \\ 17, \\ 19, \\ 21, \\ 23, \\ 25\" style=\"height:1.039em;vertical-align:-0.186em\"></div>\n<p><b>12 taugliche Schlüssel, weniger als die 25 bei Caesar. Sicherer ist das nicht: Auch hier hat der häufigste Buchstabe den Schlüssel verraten.</b></p>"
    }
   ]
  },
  {
   "art": "ueben",
   "farbe": "aktion",
   "etappe": 4,
   "name": "etappe-4-ueben",
   "titel": "Schlüssel tauschen",
   "ziel": "Sie vereinbaren mit Diffie-Hellman als Ana und als Ben einen Schlüssel und verschlüsseln damit.",
   "teile": [
    {
     "art": "text",
     "html": "<p>In Etappe 4 haben Ana und Ben mit <img class=\"fm\" src=\"teile/formel-015.svg\" alt=\"n = 26\" style=\"height:0.778em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"teile/formel-016.svg\" alt=\"g = 7\" style=\"height:1.116em;vertical-align:-0.405em\"> den Schlüssel <img class=\"fm\" src=\"teile/formel-045.svg\" alt=\"s = 9\" style=\"height:0.778em;vertical-align:-0.059em\"> vereinbart. Die Potenzen von 7 modulo 26:</p>\n<figure class=\"tbild\"><img src=\"teile/bild-25.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 253.0)\"></figure>"
    },
    {
     "art": "auftrag",
     "html": "<figure class=\"tbild\"><img src=\"teile/bild-26.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 440.0)\"></figure>",
     "id": "z4-ueben1-a1",
     "titel": "Schlüssel tauschen",
     "loesung": "<p><b>a)</b>  Ana schickt <img class=\"fm\" src=\"teile/formel-046.svg\" alt=\"A \\equiv 7^7\" style=\"height:1.036em;vertical-align:-0.059em\"> und rechnet <img class=\"fm\" src=\"teile/formel-047.svg\" alt=\"B^7 = 9^7\" style=\"height:1.036em;vertical-align:-0.059em\">.\n<b>Anas Zahl.</b>  Aus der Tafel oder mit <img class=\"fm\" src=\"teile/formel-048.svg\" alt=\"7^4 \\equiv 9\" style=\"height:1.009em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"teile/formel-049.svg\" alt=\"7^3 \\equiv 5\" style=\"height:1.038em;vertical-align:-0.059em\">:  <img class=\"fm\" src=\"teile/formel-050.svg\" alt=\"7^7 \\equiv 9 \\cdot 5 = 45 \\equiv 19\" style=\"height:1.036em;vertical-align:-0.059em\">.\n<b>Der Schlüssel.</b>  <img class=\"fm\" src=\"teile/formel-051.svg\" alt=\"9^2 = 81 \\equiv 3\" style=\"height:1.021em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"teile/formel-052.svg\" alt=\"9^3 \\equiv 3 \\cdot 9 = 27 \\equiv 1\" style=\"height:1.038em;vertical-align:-0.059em\">. Also ist <img class=\"fm\" src=\"teile/formel-053.svg\" alt=\"9^7 = (9^3)^2 \\cdot 9 \\equiv 1 \\cdot 9 = 9\" style=\"height:1.144em;vertical-align:-0.131em\">.</p>\n<p><b>Ana schickt 19, der Schlüssel ist 9.</b></p>\n<p><b>b)</b>  Ben schickt <img class=\"fm\" src=\"teile/formel-054.svg\" alt=\"B \\equiv 7^4 \\equiv 9\" style=\"height:1.009em;vertical-align:-0.059em\"> und rechnet <img class=\"fm\" src=\"teile/formel-055.svg\" alt=\"A^4 = 23^4\" style=\"height:1.009em;vertical-align:-0.059em\">. Mit <img class=\"fm\" src=\"teile/formel-056.svg\" alt=\"23 \\equiv -3\" style=\"height:0.774em;vertical-align:-0.059em\"> ist <img class=\"fm\" src=\"teile/formel-057.svg\" alt=\"23^4 \\equiv (-3)^4 = 81 \\equiv 3\" style=\"height:1.144em;vertical-align:-0.131em\">.</p>\n<p><b>Ben schickt 9, der Schlüssel ist 3.</b></p>\n<p><b>c)</b>  In der Tafel steht <img class=\"fm\" src=\"teile/formel-058.svg\" alt=\"7^2 \\equiv 23\" style=\"height:1.021em;vertical-align:-0.059em\">, also hat Ana <img class=\"fm\" src=\"teile/formel-059.svg\" alt=\"a = 2\" style=\"height:0.753em;vertical-align:-0.059em\"> gewählt. Sie rechnet <img class=\"fm\" src=\"teile/formel-060.svg\" alt=\"B^2 = 9^2 = 81 \\equiv 3\" style=\"height:1.021em;vertical-align:-0.059em\">.</p>\n<p><b><img class=\"fm\" src=\"teile/formel-059.svg\" alt=\"a = 2\" style=\"height:0.753em;vertical-align:-0.059em\">, und auch Ana erhält den Schlüssel 3.</b></p>\n<p><b>d)</b>  Jeder Buchstabe wird um 9 verschoben: G <img class=\"fm\" src=\"teile/formel-061.svg\" alt=\"= 6 \\mapsto 15 =\" style=\"height:0.778em;vertical-align:-0.059em\"> P,  E <img class=\"fm\" src=\"teile/formel-062.svg\" alt=\"= 4 \\mapsto 13 =\" style=\"height:0.774em;vertical-align:-0.059em\"> N,  H <img class=\"fm\" src=\"teile/formel-063.svg\" alt=\"= 7 \\mapsto 16 =\" style=\"height:0.778em;vertical-align:-0.059em\"> Q,  I <img class=\"fm\" src=\"teile/formel-064.svg\" alt=\"= 8 \\mapsto 17 =\" style=\"height:0.771em;vertical-align:-0.059em\"> R,  M <img class=\"fm\" src=\"teile/formel-065.svg\" alt=\"= 12 \\mapsto 21 =\" style=\"height:0.757em;vertical-align:-0.059em\"> V.</p>\n<p><b><code>GEHEIM</code> wird zu <code>PNQNRV</code>.</b></p>"
    }
   ]
  },
  {
   "art": "abstecher",
   "farbe": "aktion",
   "etappe": 4,
   "name": "etappe-4-abstecher",
   "titel": "RSA: öffentlich verschlüsseln",
   "ziel": "Sie sehen, wie man mit einem öffentlichen Schlüssel verschlüsselt, führen RSA an kleinen Zahlen durch und lernen den kleinen Satz von Fermat kennen, der RSA trägt.",
   "teile": [
    {
     "art": "text",
     "html": "<p>Mit Diffie-Hellman vereinbaren Ana und Ben einen gemeinsamen Schlüssel. Ein Jahr später, 1977, fanden Ronald Rivest, Adi Shamir und Leonard Adleman ein Verfahren, bei dem man gar nichts vereinbaren muss: Ben veröffentlicht einen Schlüssel, mit dem jede ihm schreiben kann, aber nur er kann lesen.</p>"
    },
    {
     "art": "text",
     "html": "<h4 class=\"unterk\">Das Vorhängeschloss, wörtlich</h4>\n<p>RSA setzt das Vorhängeschloss aus Etappe 3 direkt um: Ben veröffentlicht einen Schlüssel <img class=\"fm\" src=\"teile/formel-002.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> zum Zuschliessen und behält den Schlüssel <img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> zum Aufschliessen. Aus <img class=\"fm\" src=\"teile/formel-002.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> darf niemand <img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> berechnen können, ausser Ben selbst: Er kennt eine <em>Hintertür</em>. Zuerst ein Versuch, warum das Multiplizieren dafür nicht taugt und was stattdessen helfen könnte.</p>"
    },
    {
     "art": "auftrag",
     "html": "<figure class=\"tbild\"><img src=\"teile/bild-27.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 440.0)\"></figure>",
     "id": "z4-abstecher1-a1",
     "titel": "Multiplizieren und zerlegen",
     "loesung": "<p><b>a)</b>  Man zerlegt einen Faktor und multipliziert schriftlich oder in Teilen:</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-066.svg\" alt=\"251 \\cdot 263 = 251 \\cdot 200 + 251 \\cdot 63 = 50\\,200 + 15\\,813 = 66\\,013\" style=\"height:0.929em;vertical-align:-0.077em\"></div>\n<p><b><img class=\"fm\" src=\"teile/formel-067.svg\" alt=\"251 \\cdot 263 = 66\\,013\" style=\"height:0.778em;vertical-align:-0.059em\">, in ein bis zwei Minuten.</b></p>\n<p><b>b)</b>  Man probiert die Primzahlen der Reihe nach, <img class=\"fm\" src=\"teile/formel-068.svg\" alt=\"2, 3, 5, 7, 11, \\ldots\" style=\"height:0.877em;vertical-align:-0.163em\">, und teilt jedes Mal. Der kleinere Faktor ist 241, und 241 ist erst die 53. Primzahl:</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-069.svg\" alt=\"64\\,829 = 241 \\cdot 269\" style=\"height:0.915em;vertical-align:-0.062em\"></div>\n<p><b>In fünf Minuten kommt man ohne Rechner kaum so weit. Zurück dauert viel länger als hin.</b></p>\n<p><b>c)</b>  Bei der multiplikativen Verschlüsselung ist der Rückweg <img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> das Inverse von <img class=\"fm\" src=\"teile/formel-002.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\">. Wer <img class=\"fm\" src=\"teile/formel-002.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> kennt, findet <img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> mit dem euklidischen Algorithmus rückwärts in wenigen Zeilen, wie beim Rückweg zu 7 in Etappe 2 des Geheimwegs.</p>\n<p><b>Wäre <img class=\"fm\" src=\"teile/formel-002.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> öffentlich, könnte jede entschlüsseln: Der Rückweg ist ebenso leicht wie der Hinweg.</b></p>"
    },
    {
     "art": "text",
     "html": "<h4 class=\"unterk\">Eine Einbahnstrasse</h4>\n<p>Multiplizieren geht in einer Minute, Zerlegen dauert viel länger. Bei Zahlen mit 600 Stellen, wie sie heute benutzt werden, schafft das Zerlegen kein Computer der Welt in absehbarer Zeit.</p>\n<p>RSA rechnet mit <b>Potenzieren</b> modulo <img class=\"fm\" src=\"teile/formel-070.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\">, wobei <img class=\"fm\" src=\"teile/formel-070.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> das Produkt zweier Primzahlen ist. Die Hintertür sind die beiden Primzahlen.</p>\n<p>Potenzen wie <img class=\"fm\" src=\"teile/formel-071.svg\" alt=\"13^{27}\" style=\"height:1.036em;vertical-align:-0.059em\"> rechnet niemand von Hand. Den Rest liefert in GeoGebra (CAS) der Befehl <span class=\"nb\"><code>Mod(13\\^27, 55)</code></span>.</p>"
    },
    {
     "art": "text",
     "html": "<h4 class=\"unterk\">Potenzieren</h4>\n<p>Verschlüsselt wird mit <img class=\"fm\" src=\"teile/formel-072.svg\" alt=\"x^k\" style=\"height:1.068em;vertical-align:-0.059em\">.\nZurück geht es wieder mit Potenzieren: <img class=\"fm\" src=\"teile/formel-073.svg\" alt=\"(x^k)^\\ell = x^{k\\ell}\" style=\"height:1.145em;vertical-align:-0.131em\"> soll wieder <img class=\"fm\" src=\"teile/formel-074.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\"> sein. Dabei läuft der Exponent auf einer eigenen Uhr.</p>"
    },
    {
     "art": "auftrag",
     "html": "<figure class=\"tbild\"><img src=\"teile/bild-28.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 440.0)\"></figure>",
     "id": "z4-abstecher1-a2",
     "titel": "Die Exponenten-Uhr",
     "loesung": "<p><b>a) und b)</b>  Mit dem Rechner, etwa <code>Mod(2\\^21, 33)</code>:</p>\n<figure class=\"tbild\"><img src=\"teile/bild-29.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 134.0)\"></figure>\n<p><b>Die Exponenten 21, 41 und 61 geben jede Zahl unverändert zurück, wie der Exponent 1.</b></p>\n<p>Die Exponenten <img class=\"fm\" src=\"teile/formel-075.svg\" alt=\"1, 21, 41, 61, \\ldots\" style=\"height:0.881em;vertical-align:-0.163em\"> liegen je 20 auseinander: Es sind genau die Exponenten, die modulo 20 gleich 1 sind. Der Exponent läuft also auf einer Uhr mit 20 Stellen.</p>\n<p><b>c)</b>  Zurück soll <img class=\"fm\" src=\"teile/formel-076.svg\" alt=\"(x^k)^\\ell = x^{k \\cdot \\ell}\" style=\"height:1.145em;vertical-align:-0.131em\"> wieder <img class=\"fm\" src=\"teile/formel-074.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\"> ergeben. Nach a) und b) ist das so, wenn <img class=\"fm\" src=\"teile/formel-077.svg\" alt=\"k \\cdot \\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> einer der Exponenten <img class=\"fm\" src=\"teile/formel-078.svg\" alt=\"1, 21, 41, \\ldots\" style=\"height:0.860em;vertical-align:-0.163em\"> ist.</p>\n<p><b><img class=\"fm\" src=\"teile/formel-079.svg\" alt=\"k \\cdot \\ell \\equiv 1 \\md{20}\" style=\"height:1.144em;vertical-align:-0.131em\">, also modulo 20, nicht modulo 33.</b></p>\n<p>Modulo 33 gilt <img class=\"fm\" src=\"teile/formel-080.svg\" alt=\"x^{21} \\equiv x\" style=\"height:1.025em;vertical-align:-0.059em\"> für jedes <img class=\"fm\" src=\"teile/formel-074.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\">: Die Exponenten laufen auf einer Uhr mit 20 Stellen, und <img class=\"fm\" src=\"teile/formel-081.svg\" alt=\"20 = (3 - 1)(11 - 1)\" style=\"height:1.144em;vertical-align:-0.131em\">. Ist <img class=\"fm\" src=\"teile/formel-079.svg\" alt=\"k \\cdot \\ell \\equiv 1 \\md{20}\" style=\"height:1.144em;vertical-align:-0.131em\">, dann ist <img class=\"fm\" src=\"teile/formel-082.svg\" alt=\"(x^k)^\\ell \\equiv x\" style=\"height:1.145em;vertical-align:-0.131em\">. Darum sucht man <img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> modulo <img class=\"fm\" src=\"teile/formel-083.svg\" alt=\"m = (p - 1)(q - 1)\" style=\"height:1.399em;vertical-align:-0.386em\">, nicht modulo <img class=\"fm\" src=\"teile/formel-070.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\">.</p>\n<figure class=\"tbild\"><img src=\"teile/bild-30.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 409.0)\"></figure>\n<figure class=\"tbild\"><img src=\"teile/bild-31.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 408.0)\"></figure>"
    },
    {
     "art": "text",
     "html": "<h4 class=\"unterk\">Wer was wissen muss</h4>\n<p>Eve kennt <img class=\"fm\" src=\"teile/formel-070.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> und <img class=\"fm\" src=\"teile/formel-002.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\">, genau wie Ana. Was hindert sie?</p>"
    },
    {
     "art": "auftrag",
     "html": "<figure class=\"tbild\"><img src=\"teile/bild-32.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 440.0)\"></figure>",
     "id": "z4-abstecher1-a3",
     "titel": "Eve und RSA",
     "loesung": "<p><b>a)</b>  Eve findet <img class=\"fm\" src=\"teile/formel-084.svg\" alt=\"\\ell = 73\" style=\"height:0.820em;vertical-align:-0.062em\">, denn <img class=\"fm\" src=\"teile/formel-085.svg\" alt=\"5 \\cdot 73 = 365 = 4 \\cdot 91 + 1\" style=\"height:0.790em;vertical-align:-0.071em\">. Der Rechner gibt aber <img class=\"fm\" src=\"teile/formel-086.svg\" alt=\"32^{73} \\equiv 32 \\md{91}\" style=\"height:1.144em;vertical-align:-0.131em\">, nicht den Klartext. Der Grund: Der Exponent läuft nicht auf einer Uhr mit 91 Stellen, sondern auf der Exponenten-Uhr mit <img class=\"fm\" src=\"teile/formel-083.svg\" alt=\"m = (p - 1)(q - 1)\" style=\"height:1.399em;vertical-align:-0.386em\"> Stellen. Aus <img class=\"fm\" src=\"teile/formel-087.svg\" alt=\"5 \\cdot 73 \\equiv 1 \\md{91}\" style=\"height:1.144em;vertical-align:-0.131em\"> folgt nicht <img class=\"fm\" src=\"teile/formel-088.svg\" alt=\"x^{5 \\cdot 73} \\equiv x\" style=\"height:1.038em;vertical-align:-0.059em\">.</p>\n<p><b>Im Exponenten darf man nicht modulo <img class=\"fm\" src=\"teile/formel-089.svg\" alt=\"n = 91\" style=\"height:0.778em;vertical-align:-0.059em\"> rechnen.</b></p>\n<figure class=\"tbild\"><img src=\"teile/bild-33.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 398.0)\"></figure>\n<p><b>Der Klartext ist <img class=\"fm\" src=\"teile/formel-090.svg\" alt=\"x = 2\" style=\"height:0.753em;vertical-align:-0.059em\">.</b></p>\n<p><b>c)</b>  Eve müsste die 600-stellige Zahl <img class=\"fm\" src=\"teile/formel-070.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> in <img class=\"fm\" src=\"teile/formel-091.svg\" alt=\"p\" style=\"height:0.923em;vertical-align:-0.386em\"> und <img class=\"fm\" src=\"teile/formel-092.svg\" alt=\"q\" style=\"height:0.894em;vertical-align:-0.357em\"> zerlegen, um <img class=\"fm\" src=\"teile/formel-001.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\"> zu kennen; das schafft kein Computer in absehbarer Zeit. Ben hat <img class=\"fm\" src=\"teile/formel-091.svg\" alt=\"p\" style=\"height:0.923em;vertical-align:-0.386em\"> und <img class=\"fm\" src=\"teile/formel-092.svg\" alt=\"q\" style=\"height:0.894em;vertical-align:-0.357em\"> selbst gewählt und <img class=\"fm\" src=\"teile/formel-070.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\"> durch Multiplizieren erzeugt.</p>\n<p><b>Ben kennt <img class=\"fm\" src=\"teile/formel-001.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\"> und damit <img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\">, Eve nicht.</b></p>"
    },
    {
     "art": "text",
     "html": "<h4 class=\"unterk\">Der Clou</h4>\n<p>Eves Versuch zeigt die Hintertür: Den Rückweg sucht man auf der Exponenten-Uhr modulo <img class=\"fm\" src=\"teile/formel-083.svg\" alt=\"m = (p - 1)(q - 1)\" style=\"height:1.399em;vertical-align:-0.386em\">, nicht modulo <img class=\"fm\" src=\"teile/formel-070.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\">. Den Wert <img class=\"fm\" src=\"teile/formel-001.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\"> kennt nur, wer <img class=\"fm\" src=\"teile/formel-091.svg\" alt=\"p\" style=\"height:0.923em;vertical-align:-0.386em\"> und <img class=\"fm\" src=\"teile/formel-092.svg\" alt=\"q\" style=\"height:0.894em;vertical-align:-0.357em\"> kennt.</p>\n<figure class=\"tbild\"><img src=\"teile/bild-34.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 407.0)\"></figure>"
    },
    {
     "art": "text",
     "html": "<h4 class=\"unterk\">RSA selbst</h4>\n<p>Im Beispiel «RSA mit <img class=\"fm\" src=\"teile/formel-093.svg\" alt=\"n = 33\" style=\"height:0.774em;vertical-align:-0.059em\">» hat Ben mit <img class=\"fm\" src=\"teile/formel-094.svg\" alt=\"p = 3\" style=\"height:1.100em;vertical-align:-0.386em\"> und <img class=\"fm\" src=\"teile/formel-095.svg\" alt=\"q = 11\" style=\"height:1.055em;vertical-align:-0.357em\"> den öffentlichen Schlüssel <img class=\"fm\" src=\"teile/formel-096.svg\" alt=\"(33, 3)\" style=\"height:1.176em;vertical-align:-0.163em\"> und den geheimen Schlüssel <img class=\"fm\" src=\"teile/formel-097.svg\" alt=\"\\ell = 7\" style=\"height:0.820em;vertical-align:-0.062em\"> bestimmt. Die Potenzen rechnet der Rechner, in GeoGebra (CAS) etwa <span class=\"nb\"><code>Mod(31\\^7, 33)</code></span>.</p>"
    },
    {
     "art": "auftrag",
     "html": "<figure class=\"tbild\"><img src=\"teile/bild-35.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 440.0)\"></figure>",
     "id": "z4-abstecher1-a4",
     "titel": "RSA selbst",
     "loesung": "<p><b>a)</b>  Ben rechnet wie in der Methode RSA.</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-098.svg\" alt=\"n = 5 \\cdot 11 = 55 \\qquad\\qquad m = (5 - 1)(11 - 1) = 4 \\cdot 10 = 40\" style=\"height:1.355em;vertical-align:-0.148em\"></div>\n<p><b><img class=\"fm\" src=\"teile/formel-099.svg\" alt=\"k = 3\" style=\"height:0.812em;vertical-align:-0.059em\"> taugt,</b>  denn <img class=\"fm\" src=\"teile/formel-100.svg\" alt=\"\\ggT(3, 40) = 1\" style=\"height:1.418em;vertical-align:-0.405em\">: 40 ist nicht durch 3 teilbar.\n<b><img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> bestimmen.</b>  Gesucht ist <img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> mit <img class=\"fm\" src=\"teile/formel-101.svg\" alt=\"3 \\cdot \\ell \\equiv 1 \\md{40}\" style=\"height:1.144em;vertical-align:-0.131em\">. Der euklidische Algorithmus ist hier nach einer Zeile fertig:</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-102.svg\" alt=\"\\fz{beweis}{40} = 13 \\cdot \\fz{aktion}{3} + \\fz{zugang}{1} \\quad\\Longrightarrow\\quad \\fz{zugang}{1} = \\fz{beweis}{40} - 13 \\cdot \\fz{aktion}{3}\" style=\"height:1.147em;vertical-align:-0.180em\"></div>\n<p>Also ist <img class=\"fm\" src=\"teile/formel-103.svg\" alt=\"(-13) \\cdot 3 \\equiv 1 \\md{40}\" style=\"height:1.144em;vertical-align:-0.131em\"> und <img class=\"fm\" src=\"teile/formel-104.svg\" alt=\"\\ell = -13 + 40 = 27\" style=\"height:0.830em;vertical-align:-0.071em\">. Probe: <img class=\"fm\" src=\"teile/formel-105.svg\" alt=\"3 \\cdot 27 = 81 = 2 \\cdot 40 + 1\" style=\"height:0.786em;vertical-align:-0.071em\">.</p>\n<p><b><img class=\"fm\" src=\"teile/formel-106.svg\" alt=\"n = 55\" style=\"height:0.747em;vertical-align:-0.059em\">, <img class=\"fm\" src=\"teile/formel-107.svg\" alt=\"m = 40\" style=\"height:0.774em;vertical-align:-0.059em\">, <img class=\"fm\" src=\"teile/formel-108.svg\" alt=\"\\ell = 27\" style=\"height:0.820em;vertical-align:-0.062em\">.</b></p>\n<p><b>b)</b>  Ben rechnet <img class=\"fm\" src=\"teile/formel-109.svg\" alt=\"c^\\ell \\md n\" style=\"height:1.145em;vertical-align:-0.131em\">, in GeoGebra <code>Mod(13\\^27, 55)</code>:</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-110.svg\" alt=\"13^{27} \\equiv 7 \\md{55}\" style=\"height:1.355em;vertical-align:-0.148em\"></div>\n<p><b>Der Klartext ist <img class=\"fm\" src=\"teile/formel-111.svg\" alt=\"x = 7\" style=\"height:0.771em;vertical-align:-0.059em\">.</b></p>\n<p><b>c)</b>  Ana hätte <img class=\"fm\" src=\"teile/formel-112.svg\" alt=\"x^3 \\md{55}\" style=\"height:1.144em;vertical-align:-0.131em\"> geschickt:</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-113.svg\" alt=\"7^3 = 343 = 6 \\cdot 55 + 13 \\equiv 13 \\md{55}\" style=\"height:1.355em;vertical-align:-0.148em\"></div>\n<p><b>Ja, <img class=\"fm\" src=\"teile/formel-114.svg\" alt=\"7^3\" style=\"height:1.038em;vertical-align:-0.059em\"> ergibt modulo 55 wieder 13.</b></p>"
    },
    {
     "art": "text",
     "html": "<h4 class=\"unterk\">Warum RSA immer aufgeht</h4>\n"
    },
    {
     "art": "auftrag",
     "html": "<figure class=\"tbild\"><img src=\"teile/bild-36.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 440.0)\"></figure>",
     "id": "z4-abstecher1-a5",
     "titel": "Vierte Potenzen modulo 5",
     "loesung": "<p>Man rechnet die vierten Potenzen aus und teilt durch 5:</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-115.svg\" alt=\"1^4 = 1 \\qquad 2^4 = 16 = 3 \\cdot 5 + 1 \\qquad 3^4 = 81 = 16 \\cdot 5 + 1 \\qquad 4^4 = 256 = 51 \\cdot 5 + 1\" style=\"height:1.131em;vertical-align:-0.077em\"></div>\n<p><b>Alle vier lassen beim Teilen durch 5 den Rest 1: <img class=\"fm\" src=\"teile/formel-116.svg\" alt=\"a^4 \\equiv 1 \\md 5\" style=\"height:1.144em;vertical-align:-0.131em\">.</b></p>\n<p>Was dahintersteckt, steht im Text nach dem Auftrag.</p>\n<p class=\"zvhinweis\"><span class=\"fa\">&#xf071;</span>nur bis ca. 15:08</p>\n<figure class=\"zvideo\"><div class=\"zvrahmen\"><iframe src=\"https://www.youtube-nocookie.com/embed/IJovH_I39JM?start=202\" title=\"Video zum Abstecher\" allow=\"fullscreen; picture-in-picture\" loading=\"lazy\"></iframe></div><figcaption><span class=\"fa\">&#xf144;</span>Video zum Abstecher</figcaption></figure>\n<p>Pierre de Fermat bemerkte um 1640: Ist <img class=\"fm\" src=\"teile/formel-091.svg\" alt=\"p\" style=\"height:0.923em;vertical-align:-0.386em\"> eine Primzahl und <img class=\"fm\" src=\"teile/formel-117.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> nicht durch <img class=\"fm\" src=\"teile/formel-091.svg\" alt=\"p\" style=\"height:0.923em;vertical-align:-0.386em\"> teilbar, dann ist <img class=\"fm\" src=\"teile/formel-118.svg\" alt=\"a^{p - 1} \\equiv 1 \\md p\" style=\"height:1.468em;vertical-align:-0.386em\">. Die Idee des Beweises steckt in Etappe 2: Multiplizieren mit <img class=\"fm\" src=\"teile/formel-117.svg\" alt=\"a\" style=\"height:0.570em;vertical-align:-0.059em\"> vertauscht die Reste <img class=\"fm\" src=\"teile/formel-119.svg\" alt=\"1, \\ldots, p - 1\" style=\"height:1.083em;vertical-align:-0.386em\"> nur. Also hat <img class=\"fm\" src=\"teile/formel-120.svg\" alt=\"(a \\cdot 1)(a \\cdot 2) \\cdots (a \\cdot (p - 1))\" style=\"height:1.399em;vertical-align:-0.386em\"> denselben Rest wie <img class=\"fm\" src=\"teile/formel-121.svg\" alt=\"1 \\cdot 2 \\cdots (p - 1)\" style=\"height:1.399em;vertical-align:-0.386em\">, und Kürzen lässt <img class=\"fm\" src=\"teile/formel-122.svg\" alt=\"a^{p - 1} \\equiv 1\" style=\"height:1.142em;vertical-align:-0.059em\"> übrig. Für RSA folgt daraus: Weil <img class=\"fm\" src=\"teile/formel-077.svg\" alt=\"k \\cdot \\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> ein Vielfaches von <img class=\"fm\" src=\"teile/formel-023.svg\" alt=\"(p - 1)(q - 1)\" style=\"height:1.399em;vertical-align:-0.386em\"> plus 1 ist, gibt <img class=\"fm\" src=\"teile/formel-123.svg\" alt=\"x^{k \\ell}\" style=\"height:1.073em;vertical-align:-0.059em\"> modulo <img class=\"fm\" src=\"teile/formel-091.svg\" alt=\"p\" style=\"height:0.923em;vertical-align:-0.386em\"> und modulo <img class=\"fm\" src=\"teile/formel-092.svg\" alt=\"q\" style=\"height:0.894em;vertical-align:-0.357em\"> wieder <img class=\"fm\" src=\"teile/formel-074.svg\" alt=\"x\" style=\"height:0.578em;vertical-align:-0.059em\">, also auch modulo <img class=\"fm\" src=\"teile/formel-070.svg\" alt=\"n\" style=\"height:0.569em;vertical-align:-0.056em\">. Leonhard Euler hat den Satz auf beliebige Moduln verallgemeinert (Satz von Euler-Fermat).</p>"
    }
   ]
  }
 ]
};
window.ZV_TEILE = {
 "0": [
  {
   "id": "e1-text",
   "seite": 1,
   "bei": "anfang",
   "html": "<p>Diese Gipfeltour fragt, wie man sicher verschlüsselt. Sie beginnt beim ältesten bekannten Verfahren und sucht zuerst seine Schwäche. Jede Etappe repariert dann eine Schwäche der vorigen.</p>"
  },
  {
   "id": "e1-die-caesar-scheibe",
   "seite": 1,
   "bei": 0.053,
   "html": "<h3 class=\"teilk\">Die Caesar-Scheibe</h3>\n<figure class=\"tbild\"><img src=\"teile/bild-01.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 396.0)\"></figure>"
  },
  {
   "id": "e1-innehalten1",
   "seite": 1,
   "bei": 0.333,
   "halt": 0,
   "art": "innehalten",
   "html": "<figure class=\"tbild\"><img src=\"teile/bild-02.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 407.0)\"></figure>",
   "antwort": "<p>Aus <code>ZAHL</code> wird <code>CDKO</code>: Das <code>Z</code> läuft über das Ende des Alphabets hinaus zum <code>C</code>. Entschlüsselt wird, indem man die Scheibe um drei Stellen zurückdreht.</p>"
  },
  {
   "id": "e1-die-mathematik-dahinter",
   "seite": 1,
   "bei": 0.421,
   "html": "<h3 class=\"teilk\">Die Mathematik dahinter</h3>\n<p class=\"kommtw\"><span class=\"fa\">&#xf1da;</span>Schon gesehen: 3.3 Kalenderrunde · die Uhr, Rechnen modulo <img class=\"fm\" src=\"teile/formel-001.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\"></p>\n<p>Die Scheibe hat kein Ende: Nach Z kommt wieder A. Sie ist eine Uhr mit 26 Stellen, so wie die Woche eine Uhr mit 7 Stellen ist. Nummeriert man A, B, …, Z mit 0, 1, …, 25, dann heisst Drehen um <img class=\"fm\" src=\"teile/formel-002.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> Stellen: <img class=\"fm\" src=\"teile/formel-002.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> addieren. Über Z hinaus wird modulo 26 reduziert, wie beim Wochentag modulo 7:</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-003.svg\" alt=\"x \\mapsto x + k \\md{26}, \\qquad \\text{bei Caesar } k = 3.\" style=\"height:1.393em;vertical-align:-0.186em\"></div>\n<p>Zurückdrehen heisst <img class=\"fm\" src=\"teile/formel-004.svg\" alt=\"x \\mapsto x - k\" style=\"height:0.812em;vertical-align:-0.059em\">, oder vorwärts um <img class=\"fm\" src=\"teile/formel-005.svg\" alt=\"26 - k\" style=\"height:0.812em;vertical-align:-0.059em\"> Stellen, denn <img class=\"fm\" src=\"teile/formel-006.svg\" alt=\"-k \\equiv 26 - k \\md{26}\" style=\"height:1.144em;vertical-align:-0.131em\">. Mathematisch ist die Scheibe also genau das Rechnen modulo <img class=\"fm\" src=\"teile/formel-001.svg\" alt=\"m\" style=\"height:0.604em;vertical-align:-0.059em\"> aus der Kalenderrunde.</p>"
  },
  {
   "id": "e1-caesar-knacken",
   "seite": 1,
   "bei": 0.574,
   "html": "<h3 class=\"teilk\">Caesar knacken</h3>\n<p>Jetzt sind Sie in der Rolle der Gegnerin, die den Schlüssel nicht kennt.</p>"
  },
  {
   "id": "e1-auftrag2",
   "seite": 1,
   "bei": 0.593,
   "halt": 1,
   "art": "auftrag"
  },
  {
   "id": "e1-zwei-angriffe",
   "seite": 1,
   "bei": 0.746,
   "html": "<h3 class=\"teilk\">Zwei Angriffe</h3>\n<p>Wer die Nachricht geknackt hat, hat meist einen von zwei Wegen genommen:</p>\n<figure class=\"tbild\"><img src=\"teile/bild-03.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 390.0)\"></figure>\n<figure class=\"tbild\"><img src=\"teile/bild-04.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 407.0)\"></figure>"
  },
  {
   "id": "e1-merke3",
   "seite": 1,
   "bei": 0.907,
   "halt": 2,
   "art": "merke",
   "html": "<figure class=\"tbild\"><img src=\"teile/bild-05.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 407.0)\"></figure>"
  },
  {
   "id": "e1-text-2",
   "seite": 1,
   "bei": 0.951,
   "html": "<div class=\"mehrplatz abstecher\" data-ziel=\"etappe-1-abstecher\" data-titel=\"Viele Caesars auf einmal.\"><span class=\"aicon fa\">&#xf005;</span><div class=\"atext\"><span class=\"mkopf\">Abstecher</span><small>freiwillig, nicht prüfungsrelevant</small><b>Viele Caesars auf einmal.</b> Wie Vigenère den häufigsten Buchstaben unsichtbar machte und warum auch das nicht genügt. Ein Lesetext mit Video.</div><a class=\"aknopf\" href=\"../mehr/etappe-1-abstecher.pdf\" target=\"_blank\" rel=\"noopener\">Lesetext · PDF<span class=\"fa\">&#xf35d;</span></a></div>"
  }
 ],
 "1": [
  {
   "id": "e2-text",
   "seite": 3,
   "bei": "anfang",
   "html": "<p>Caesar addiert, und darin liegt seine Schwäche: Jeder Buchstabe wird gleich weit verschoben. Ein einziges Paar wie E und I verrät den Schlüssel, und mehr als 25 Schlüssel gibt es nicht. Die nächste Rechenart ist das Multiplizieren. Es verschiebt nicht, es streckt: Auch die Abstände zwischen den Buchstaben werden mit <img class=\"fm\" src=\"teile/formel-002.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> multipliziert. Dabei stellen sich zwei neue Fragen. Taugt jeder Schlüssel? Und wie kommt man zurück, wenn es modulo 26 kein «durch <img class=\"fm\" src=\"teile/formel-002.svg\" alt=\"k\" style=\"height:0.812em;vertical-align:-0.059em\"> teilen» gibt?</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-007.svg\" alt=\"x \\mapsto k \\cdot x \\md{26}\" style=\"height:1.355em;vertical-align:-0.148em\"></div>"
  },
  {
   "id": "e2-auftrag1",
   "seite": 3,
   "bei": 0.086,
   "halt": 0,
   "art": "auftrag"
  },
  {
   "id": "e2-was-die-tafel-zeigt",
   "seite": 3,
   "bei": 0.17,
   "html": "<h3 class=\"teilk\">Was die Tafel zeigt</h3>\n<figure class=\"tbild\"><img src=\"teile/bild-06.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 180.0)\"></figure>\n<p>Ein Schlüssel taugt nur, wenn verschiedene Buchstaben verschieden verschlüsselt werden. Sonst weiss beim Entschlüsseln niemand, welcher gemeint war. Mit <img class=\"fm\" src=\"teile/formel-008.svg\" alt=\"k = 4\" style=\"height:0.812em;vertical-align:-0.059em\"> werden A und N beide zu A. In der Tafel modulo 6 haben nur die Zeilen <img class=\"fm\" src=\"teile/formel-009.svg\" alt=\"k = 1\" style=\"height:0.812em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"teile/formel-010.svg\" alt=\"k = 5\" style=\"height:0.812em;vertical-align:-0.059em\"> jeden Rest genau einmal, also genau die Zahlen, die mit 6 keinen gemeinsamen Teiler ausser 1 haben. In der Zeile <img class=\"fm\" src=\"teile/formel-008.svg\" alt=\"k = 4\" style=\"height:0.812em;vertical-align:-0.059em\"> fallen dagegen je zwei Buchstaben zusammen.</p>"
  },
  {
   "id": "e2-wie-man-zurueckkommt",
   "seite": 4,
   "bei": 0.358,
   "html": "<h3 class=\"teilk\">Wie man zurückkommt</h3>\n<p>Zum Entschlüsseln möchte man «durch 7 teilen». Modulo 26 gibt es aber keine Brüche. Man sucht eine ganze Zahl <img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\">, die das Multiplizieren mit 7 rückgängig macht:</p>\n<div class=\"formel\"><img class=\"fm\" src=\"teile/formel-012.svg\" alt=\"\\ell \\cdot 7 \\equiv 1 \\md{26}, \\qquad \\text{dann ist} \\qquad \\ell \\cdot (7 \\cdot x) \\equiv x.\" style=\"height:1.393em;vertical-align:-0.186em\"></div>\n<p>Ein solches <img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> heisst <b>multiplikatives Inverses</b> von 7 modulo 26. Es ist eine ganze Zahl, kein Bruch: «<img class=\"fm\" src=\"teile/formel-013.svg\" alt=\"\\frac17\" style=\"height:1.703em;vertical-align:-0.480em\">» gibt es modulo 26 nicht.</p>\n<figure class=\"tbild\"><img src=\"teile/bild-07.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 409.0)\"></figure>"
  },
  {
   "id": "e2-der-euklidische-algorithmus-ruec",
   "seite": 4,
   "bei": 0.583,
   "html": "<h3 class=\"teilk\">Der euklidische Algorithmus rückwärts</h3>\n<p>Der Beweis zeigt auch, wie man <img class=\"fm\" src=\"teile/formel-011.svg\" alt=\"\\ell\" style=\"height:0.820em;vertical-align:-0.062em\"> findet: Man rechnet den euklidischen Algorithmus für 7 und 26 und setzt die Reste von unten nach oben ein, bis nur noch 7 und 26 dastehen, wie beim Satz «Euklidischer Algorithmus rückwärts» in 3.2. Die Zahl vor der 7 ist das Inverse.</p>\n<figure class=\"tbild\"><img src=\"teile/bild-08.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 387.0)\"></figure>\n<p class=\"kommtw\"><span class=\"fa\">&#xf144;</span><a href=\"https://youtu.be/KS8ESaS7z0M\" target=\"_blank\" rel=\"noopener\">Video: Der Algorithmus rückwärts</a></p>"
  },
  {
   "id": "e2-warum-all-das-nicht-sicher-ist",
   "seite": 4,
   "bei": 0.791,
   "html": "<h3 class=\"teilk\">Warum all das nicht sicher ist</h3>\n<p>Multiplizieren hat sogar weniger Schlüssel als Caesar: Modulo 26 taugen nur die 12 Zahlen, die zu 26 teilerfremd sind. Beide Verfahren ersetzen jeden Buchstaben immer durch denselben, darum knackt sie die <b>Häufigkeitsanalyse</b>. Das gilt sogar bei beliebig vertauschten Buchstaben: Unter <img class=\"fm\" src=\"teile/formel-014.svg\" alt=\"26! \\approx 4 \\cdot 10^{26}\" style=\"height:1.041em;vertical-align:-0.059em\"> Schlüsseln verraten sich E, N, I, S, R trotzdem. Viele Schlüssel allein machen ein Verfahren nicht sicher.</p>"
  },
  {
   "id": "e2-die-grenze",
   "seite": 4,
   "bei": 0.867,
   "html": "<h3 class=\"teilk\">Die Grenze</h3>\n<p>Wichtiger noch ist etwas anderes:</p>\n<figure class=\"tbild\"><img src=\"teile/bild-09.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 407.0)\"></figure>\n<figure class=\"tbild\"><img src=\"teile/bild-10.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 363.0)\"></figure>"
  },
  {
   "id": "e2-merke2",
   "seite": 4,
   "bei": 0.923,
   "halt": 1,
   "art": "merke",
   "html": "<figure class=\"tbild\"><img src=\"teile/bild-11.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 407.0)\"></figure>"
  },
  {
   "id": "e2-text-2",
   "seite": 4,
   "bei": 0.966,
   "html": "<div class=\"mehrplatz ueben\" data-ziel=\"etappe-2-ueben\" data-titel=\"Abgefangen.\"><span class=\"aicon fa\">&#xf1cd;</span><div class=\"atext\"><span class=\"mkopf\">Mehr üben</span><small>zum Lernziel dieser Etappe</small><b>Abgefangen.</b> Eine multiplikativ verschlüsselte Nachricht, ihr häufigster Buchstabe und eine Gleichung modulo 26: Knacken Sie sie. Mit Lösung.</div><a class=\"aknopf\" href=\"../mehr/etappe-2-ueben.pdf\" target=\"_blank\" rel=\"noopener\">Online-Blatt · PDF<span class=\"fa\">&#xf35d;</span></a></div>"
  }
 ],
 "2": [
  {
   "id": "e3-text",
   "seite": 4,
   "bei": "anfang",
   "html": "<p>Etappe 2 endet mit einer Grenze: Wer verschlüsseln kann, kann auch entschlüsseln. Warum ist das ein Problem, und wie löst man es?</p>\n<p>Ana will Ben eine geheime Nachricht schicken. Sie haben sich nie getroffen und können nur über das Internet reden, wo Eve mitliest. Mit Caesar oder mit Multiplizieren müsste Ana den Schlüssel zuerst an Ben schicken, und dann kennt ihn auch Eve.</p>"
  },
  {
   "id": "e3-innehalten1",
   "seite": 4,
   "bei": 0.052,
   "halt": 0,
   "art": "innehalten",
   "html": "<figure class=\"tbild\"><img src=\"teile/bild-12.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 407.0)\"></figure>"
  },
  {
   "id": "e3-das-schluesselproblem",
   "seite": 4,
   "bei": 0.073,
   "html": "<h3 class=\"teilk\">Das Schlüsselproblem</h3>\n<p>Den Schlüssel zu verschlüsseln hilft nicht: Dafür braucht es wieder einen.</p>\n<figure class=\"tbild\"><img src=\"teile/bild-13.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 407.0)\"></figure>\n<p>Jahrhundertelang hat man das mit Boten, Codebüchern und Treffen gelöst. Für Milliarden von Verbindungen im Internet geht das nicht.</p>"
  },
  {
   "id": "e3-die-idee-ein-oeffentlicher-und-e",
   "seite": 6,
   "bei": 0.127,
   "html": "<h3 class=\"teilk\">Die Idee: ein öffentlicher und ein geheimer Teil</h3>\n<p>Whitfield Diffie und Martin Hellman schlugen 1976 vor, den Schlüssel zu teilen. Ben verschickt keinen Schlüssel, sondern <em>offene Vorhängeschlösser</em>. Jede darf eins nehmen, eine Kiste damit zuschliessen und an Ben schicken. Zuschliessen kann jede, aufschliessen nur Ben.</p>\n<figure class=\"tbild\"><img src=\"teile/bild-14.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 385.0)\"></figure>\n<p>Caesar und Multiplizieren sind <b>symmetrisch</b>: ein gemeinsamer Schlüssel für beide Richtungen, der vorher ausgetauscht sein muss. Verfahren mit einem öffentlichen und einem geheimen Teil heissen <b>asymmetrisch</b>. Den öffentlichen Teil darf auch Eve kennen, aus ihm darf sie den geheimen aber nicht berechnen können. Mathematisch braucht man dafür eine Rechnung, die <em>leicht hin und schwer zurück</em> geht.</p>"
  },
  {
   "id": "e3-ein-beispiel-diffie-hellman-mit-",
   "seite": 6,
   "bei": 0.333,
   "html": "<h3 class=\"teilk\">Ein Beispiel: Diffie-Hellman mit Farben</h3>\n<p>Diffie und Hellman setzten die Idee zuerst so um, dass zwei Personen über den offenen Kanal einen gemeinsamen Schlüssel vereinbaren. Mit Farben sieht das so aus: Ana und Ben einigen sich offen auf eine Grundfarbe, hier Gelb. Beide mischen eine geheime Farbe dazu und schicken die Mischung offen weiter. Dann gibt jede Person ihre geheime Farbe in die Mischung, die sie bekommen hat.</p>\n<figure class=\"tbild\"><img src=\"teile/bild-15.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 367.0)\"></figure>\n<p>Beide haben am Ende dieselbe Mischung aus Gelb, Rot und Blau, denn beim Mischen kommt es auf die Reihenfolge nicht an. Eve sieht Gelb und die beiden Mischungen. Um die gemeinsame Farbe zu bekommen, müsste sie eine Mischung wieder entmischen, und das geht nicht.</p>\n<p>Niemand muss entmischen: Die gemeinsame Mischung ist schon der Schlüssel, mit dem Ana und Ben danach wie in Etappe 1 verschlüsseln. Jede geheime Farbe ist ein geheimer Teil, jede Mischung ein öffentlicher.</p>"
  },
  {
   "id": "e3-welche-rechnung-mischt-wie-farbe",
   "seite": 7,
   "bei": 0.719,
   "html": "<h3 class=\"teilk\">Welche Rechnung mischt wie Farben?</h3>\n<p>Gesucht ist eine Rechnung, die kann, was das Mischen kann: Die Reihenfolge spielt keine Rolle, und aus dem Ergebnis bekommt Eve die geheime Zahl nicht heraus. Die Grundzahl ist 7, gerechnet wird modulo 26. Die drei Rechenarten dieser Tour im Vergleich:</p>\n<figure class=\"tbild\"><img src=\"teile/bild-16.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 384.0)\"></figure>\n<p>Beim Addieren und beim Multiplizieren kennt Eve die Gegenrechnung, die Rückwege aus Etappe 1 und 2. Beim Potenzieren gibt es keine: Den Exponenten findet sie nur, indem sie Potenzen durchprobiert. Wie schwer das ist, zeigt Auftrag 3.</p>"
  },
  {
   "id": "e3-auftrag2",
   "seite": 7,
   "bei": 0.865,
   "halt": 1,
   "art": "auftrag"
  },
  {
   "id": "e3-eine-einbahnstrasse",
   "seite": 7,
   "bei": 0.929,
   "html": "<h3 class=\"teilk\">Eine Einbahnstrasse</h3>\n<p>Potenzieren geht auch bei riesigen Zahlen schnell, weil man unterwegs reduziert. Das Probieren dagegen dauert bei einem Modul mit 600 Stellen länger, als jeder Computer der Welt Zeit hat.</p>"
  },
  {
   "id": "e3-merke3",
   "seite": 7,
   "bei": 0.955,
   "halt": 2,
   "art": "merke",
   "html": "<figure class=\"tbild\"><img src=\"teile/bild-17.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 407.0)\"></figure>"
  }
 ],
 "3": [
  {
   "id": "e4-text",
   "seite": 7,
   "bei": "anfang",
   "html": "<p>Etappe 3 hat gezeigt: <b>Potenzieren</b> mischt wie Farben. Jetzt vereinbaren Ana und Ben damit einen Schlüssel, modulo 26 wie in Etappe 1 und 2.</p>\n<p>Die Potenzen von 7 durchlaufen modulo 26 zwölf Reste, dann beginnt alles von vorn. Die Tafel ist Eves Probieren aus Auftrag 3:</p>\n<figure class=\"tbild\"><img src=\"teile/bild-18.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 253.0)\"></figure>\n<figure class=\"tbild\"><img src=\"teile/bild-19.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 409.0)\"></figure>\n<figure class=\"tbild\"><img src=\"teile/bild-20.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 400.0)\"></figure>\n<figure class=\"tbild\"><img src=\"teile/bild-21.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 409.0)\"></figure>"
  },
  {
   "id": "e4-auftrag1",
   "seite": 7,
   "bei": 0.472,
   "halt": 0,
   "art": "auftrag"
  },
  {
   "id": "e4-wer-was-weiss",
   "seite": 7,
   "bei": 0.551,
   "html": "<h3 class=\"teilk\">Wer was weiss</h3>\n<p>Eve kennt alles Öffentliche: <img class=\"fm\" src=\"teile/formel-015.svg\" alt=\"n = 26\" style=\"height:0.778em;vertical-align:-0.059em\">, <img class=\"fm\" src=\"teile/formel-016.svg\" alt=\"g = 7\" style=\"height:1.116em;vertical-align:-0.405em\">, <img class=\"fm\" src=\"teile/formel-017.svg\" alt=\"A = 11\" style=\"height:0.777em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"teile/formel-018.svg\" alt=\"B = 3\" style=\"height:0.774em;vertical-align:-0.059em\">. Was hindert sie?</p>"
  },
  {
   "id": "e4-auftrag2",
   "seite": 7,
   "bei": 0.568,
   "halt": 1,
   "art": "auftrag"
  },
  {
   "id": "e4-die-uhr-der-exponenten",
   "seite": 7,
   "bei": 0.677,
   "html": "<h3 class=\"teilk\">Die Uhr der Exponenten</h3>\n<p>Im Exponenten darf man nicht modulo 26 rechnen: <img class=\"fm\" src=\"teile/formel-019.svg\" alt=\"7^{14} \\equiv 23\" style=\"height:1.025em;vertical-align:-0.059em\">, der Schlüssel ist aber 9. Die Tafel zeigt, was stattdessen gilt: <img class=\"fm\" src=\"teile/formel-020.svg\" alt=\"7^{12} \\equiv 1\" style=\"height:1.025em;vertical-align:-0.059em\">, danach wiederholen sich die Potenzen. Der Exponent läuft auf einer eigenen Uhr mit 12 Stellen. Wegen <img class=\"fm\" src=\"teile/formel-021.svg\" alt=\"40 \\equiv 4 \\md{12}\" style=\"height:1.144em;vertical-align:-0.131em\"> ist <img class=\"fm\" src=\"teile/formel-022.svg\" alt=\"7^{40} \\equiv 7^4 \\equiv 9\" style=\"height:1.038em;vertical-align:-0.059em\">. Wie lang die Uhr ist, liest man hier an der Tafel ab. Bei RSA hängt alles an dieser Uhr, mehr dazu im Abstecher.</p>"
  },
  {
   "id": "e4-der-clou",
   "seite": 10,
   "bei": 0.763,
   "html": "<h3 class=\"teilk\">Der Clou</h3>\n<p>Beim Potenzieren findet niemand den Rückweg leicht, und niemand braucht ihn: Ana und Ben rechnen beide nur vorwärts. Damit ist die Reihe vollständig. Addieren und Multiplizieren macht rückgängig, wer den Schlüssel kennt, beim Potenzieren muss niemand zurück.</p>"
  },
  {
   "id": "e4-merke3",
   "seite": 10,
   "bei": 0.814,
   "halt": 2,
   "art": "merke",
   "html": "<figure class=\"tbild\"><img src=\"teile/bild-22.svg\" alt=\"\" style=\"width:calc(var(--pt, 1.33px) * 407.0)\"></figure>"
  },
  {
   "id": "e4-text-2",
   "seite": 10,
   "bei": 0.892,
   "html": "<div class=\"mehrplatz ueben\" data-ziel=\"etappe-4-ueben\" data-titel=\"Schlüssel tauschen.\"><span class=\"aicon fa\">&#xf1cd;</span><div class=\"atext\"><span class=\"mkopf\">Mehr üben</span><small>zum Lernziel dieser Etappe</small><b>Schlüssel tauschen.</b> Mit <img class=\"fm\" src=\"teile/formel-015.svg\" alt=\"n = 26\" style=\"height:0.778em;vertical-align:-0.059em\"> und <img class=\"fm\" src=\"teile/formel-016.svg\" alt=\"g = 7\" style=\"height:1.116em;vertical-align:-0.405em\"> als Ana und als Ben einen Schlüssel vereinbaren, eine Nachricht verschlüsseln, die Probe machen. Mit Lösung.</div><a class=\"aknopf\" href=\"../mehr/etappe-4-ueben.pdf\" target=\"_blank\" rel=\"noopener\">Online-Blatt · PDF<span class=\"fa\">&#xf35d;</span></a></div>\n\n<div class=\"mehrplatz abstecher\" data-ziel=\"etappe-4-abstecher\" data-titel=\"RSA: öffentlich verschlüsseln.\"><span class=\"aicon fa\">&#xf005;</span><div class=\"atext\"><span class=\"mkopf\">Abstecher</span><small>freiwillig, nicht prüfungsrelevant</small><b>RSA: öffentlich verschlüsseln.</b> Mit RSA verschlüsselt jede mit einem öffentlichen Schlüssel, entschlüsseln kann nur Ben. Dahinter steckt eine Exponenten-Uhr mit <img class=\"fm\" src=\"teile/formel-023.svg\" alt=\"(p - 1)(q - 1)\" style=\"height:1.399em;vertical-align:-0.386em\"> Stellen. Warum sie stimmt, zeigt der kleine Satz von Fermat. Mit Aufträgen, Lösungen und Video.</div><a class=\"aknopf\" href=\"../mehr/etappe-4-abstecher.pdf\" target=\"_blank\" rel=\"noopener\">Lesetext · PDF<span class=\"fa\">&#xf35d;</span></a></div>"
  }
 ]
};
