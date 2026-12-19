
var FREI = {
  gebiete: [1, 2, 3],
  pdf: {
    "1.1": "fuehrer/1-1-buchstabenweg.pdf",
    "1.2": "fuehrer/1-2-hoelzchenweg.pdf",
    "1.3": "fuehrer/1-3-formelpfad.pdf",
    "1.G": "fuehrer/1-G-zahlendreiecke.pdf",
    "2.1": "fuehrer/2-1-zaehlpfad.pdf",
    "2.2": "fuehrer/2-2-stellenwertweg.pdf",
    "2.3": "fuehrer/2-3-potenzweg.pdf",
    "2.G": "fuehrer/2-G-dominograt.pdf",
    "3.1": "fuehrer/3-1-quersummensteig.pdf",
    "3.2": "fuehrer/3-2-euklidpfad.pdf",
    "3.3": "fuehrer/3-3-kalenderrunde.pdf",
    "3.G": "fuehrer/3-G-geheimweg.pdf",
  },
  werkstatt: {},    
  playlist: {},     
  fuehrer: { A: "fuehrer/wanderfuehrer-teil-a.pdf" },
  loesungsband: { A: "fuehrer/Loesungsband-TeilA.pdf" },  
  stand: { A: "Vorversion · Stand 19.12.2026" },
  sowandern: "fuehrer/so-wandern-sie.pdf",
  film: "",         
};
function frei(k) { return FREI.gebiete.indexOf(+String(k)[0]) >= 0; }
