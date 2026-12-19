// Was schon offen ist (Rike 19.12.2026). Freischalten heisst: hier eintragen, sonst nichts.
// Teil 2 (Gebiete 4 bis 6) folgt, weil sich Etappen und Reihenfolge noch aendern koennen.
// Werkstatt und Playlist folgen. Die PDFs von Teil 1 werden eingetragen, sobald Lore sie liefert.
var FREI = {
  gebiete: [1, 2, 3],
  pdf: {},          // z. B. "1.1": "fuehrer/1-1-buchstabenweg.pdf"
  werkstatt: {},    // z. B. "1.1": "https://..."
  playlist: {},     // z. B. "1.1": "https://..."
};
function frei(k) { return FREI.gebiete.indexOf(+String(k)[0]) >= 0; }
