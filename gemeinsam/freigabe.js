
var FREI = {
  gebiete: [1, 2, 3],
  pdf: {
    "1.1": "fuehrer/1-1-buchstabenweg.pdf?v=764cec4b",
    "1.2": "fuehrer/1-2-hoelzchenweg.pdf?v=b530c6d6",
    "1.3": "fuehrer/1-3-formelpfad.pdf?v=a5a50e98",
    "1.G": "fuehrer/1-G-zahlendreiecke.pdf?v=ba0f60df",
    "2.1": "fuehrer/2-1-zaehlpfad.pdf?v=cf92cf74",
    "2.2": "fuehrer/2-2-stellenwertweg.pdf?v=cc307303",
    "2.3": "fuehrer/2-3-potenzweg.pdf?v=4e025833",
    "2.G": "fuehrer/2-G-dominograt.pdf?v=655f3fcb",
    "3.1": "fuehrer/3-1-quersummensteig.pdf?v=c43d784a",
    "3.2": "fuehrer/3-2-euklidpfad.pdf?v=482a396c",
    "3.3": "fuehrer/3-3-kalenderrunde.pdf?v=a887dbcd",
    "3.G": "fuehrer/3-G-geheimweg.pdf?v=e6794652",
  },
  werkstatt: {},    
  playlist: {},     
  fuehrer: { A: "fuehrer/wanderfuehrer-teil-a.pdf?v=37e9d88c" },
  loesungsband: { A: "fuehrer/Loesungsband-TeilA.pdf?v=647a2eb1" },  
  stand: { A: "Vorversion · Stand 19.12.2026" },
  sowandern: "fuehrer/so-wandern-sie.pdf?v=d483c5d4",
  film: "",         
};
function frei(k) { return FREI.gebiete.indexOf(+String(k)[0]) >= 0; }
