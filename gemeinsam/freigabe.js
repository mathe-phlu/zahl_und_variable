
var FREI = {
  gebiete: [1, 2, 3],
  pdf: {
    "1.1": "fuehrer/1-1-buchstabenweg.pdf?v=34922451",
    "1.2": "fuehrer/1-2-hoelzchenweg.pdf?v=14333843",
    "1.3": "fuehrer/1-3-formelpfad.pdf?v=f8f6f741",
    "1.G": "fuehrer/1-G-zahlendreiecke.pdf?v=017b6d14",
    "2.1": "fuehrer/2-1-zaehlpfad.pdf?v=8c73d645",
    "2.2": "fuehrer/2-2-stellenwertweg.pdf?v=336b863a",
    "2.3": "fuehrer/2-3-potenzweg.pdf?v=0293c2db",
    "2.G": "fuehrer/2-G-dominograt.pdf?v=c8e6f41a",
    "3.1": "fuehrer/3-1-quersummensteig.pdf?v=367c8071",
    "3.2": "fuehrer/3-2-euklidpfad.pdf?v=dcd0d18e",
    "3.3": "fuehrer/3-3-kalenderrunde.pdf?v=b0c9d5af",
    "3.G": "fuehrer/3-G-geheimweg.pdf?v=d8e20c53",
  },
  werkstatt: {},    
  playlist: {},     
  fuehrer: { A: "fuehrer/wanderfuehrer-teil-a.pdf?v=1e8df40c" },
  loesungsband: { A: "fuehrer/Loesungsband-TeilA.pdf?v=d47beef9" },  
  stand: { A: "Vorversion · Stand 19.12.2026" },
  sowandern: "fuehrer/so-wandern-sie.pdf?v=d483c5d4",
  film: "",         
};
function frei(k) { return FREI.gebiete.indexOf(+String(k)[0]) >= 0; }
