
var FREI = {
  gebiete: [1, 2, 3],
  pdf: {
    "1.1": "fuehrer/1-1-buchstabenweg.pdf?v=34922451",
    "1.2": "fuehrer/1-2-hoelzchenweg.pdf?v=b1d3fdd4",
    "1.3": "fuehrer/1-3-formelpfad.pdf?v=5a6ff425",
    "1.G": "fuehrer/1-G-zahlendreiecke.pdf?v=d51189cd",
    "2.1": "fuehrer/2-1-zaehlpfad.pdf?v=8c73d645",
    "2.2": "fuehrer/2-2-stellenwertweg.pdf?v=ff0866be",
    "2.3": "fuehrer/2-3-potenzweg.pdf?v=0293c2db",
    "2.G": "fuehrer/2-G-dominograt.pdf?v=cb38e4ef",
    "3.1": "fuehrer/3-1-quersummensteig.pdf?v=8a61d1c3",
    "3.2": "fuehrer/3-2-euklidpfad.pdf?v=474b38c8",
    "3.3": "fuehrer/3-3-kalenderrunde.pdf?v=b0c9d5af",
    "3.G": "fuehrer/3-G-geheimweg.pdf?v=d8e20c53",
  },
  werkstatt: {},    
  playlist: {},     
  fuehrer: { A: "fuehrer/wanderfuehrer-teil-a.pdf?v=37e9d88c" },
  loesungsband: { A: "fuehrer/Loesungsband-TeilA.pdf?v=8a7aab48" },  
  stand: { A: "Vorversion · Stand 19.12.2026" },
  sowandern: "fuehrer/so-wandern-sie.pdf?v=d483c5d4",
  film: "",         
};
function frei(k) { return FREI.gebiete.indexOf(+String(k)[0]) >= 0; }
