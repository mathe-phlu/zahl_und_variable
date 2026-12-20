
var FREI = {
  gebiete: [1, 2, 3],
  pdf: {
    "1.1": "wanderfuehrer/1-1-buchstabenweg.pdf?v=632c9eaf",
    "1.2": "wanderfuehrer/1-2-hoelzchenweg.pdf?v=bf692894",
    "1.3": "wanderfuehrer/1-3-formelpfad.pdf?v=fcce4907",
    "1.G": "wanderfuehrer/1-G-zahlendreiecke.pdf?v=a1707ba0",
    "2.1": "wanderfuehrer/2-1-zaehlpfad.pdf?v=291eda96",
    "2.2": "wanderfuehrer/2-2-stellenwertweg.pdf?v=8f6e0219",
    "2.3": "wanderfuehrer/2-3-potenzweg.pdf?v=b81c04e5",
    "2.G": "wanderfuehrer/2-G-dominograt.pdf?v=734110e3",
    "3.1": "wanderfuehrer/3-1-quersummensteig.pdf?v=b7b3081b",
    "3.2": "wanderfuehrer/3-2-euklidpfad.pdf?v=43ec92aa",
    "3.3": "wanderfuehrer/3-3-kalenderrunde.pdf?v=d5fc1aa7",
    "3.G": "wanderfuehrer/3-G-geheimweg.pdf?v=7eaf4e94",
  },
  werkstatt: {},    
  playlist: {},     
  fuehrer: { A: "wanderfuehrer/wanderfuehrer-teil-a.pdf?v=70c8453c" },
  loesungsband: { A: "wanderfuehrer/Loesungsband-TeilA.pdf?v=299e6ca8" },  
  stand: { A: "Vorversion · Stand 20.12.2026" },
  sowandern: "wanderfuehrer/so-wandern-sie.pdf?v=d483c5d4",
  film: "",         
};
function frei(k) { return FREI.gebiete.indexOf(+String(k)[0]) >= 0; }
