
var FREI = {
  gebiete: [1, 2, 3, 4, 5, 6],   
  material: [1, 2, 3],           
  pdf: {
    "1.1": "wanderfuehrer/1-1-buchstabenweg.pdf?v=50fe149b",
    "1.2": "wanderfuehrer/1-2-hoelzchenweg.pdf?v=b72d18a6",
    "1.3": "wanderfuehrer/1-3-formelpfad.pdf?v=0e0e8393",
    "1.G": "wanderfuehrer/1-G-zahlendreiecke.pdf?v=66024b67",
    "2.1": "wanderfuehrer/2-1-zaehlpfad.pdf?v=ddaf1190",
    "2.2": "wanderfuehrer/2-2-stellenwertweg.pdf?v=c4fcad01",
    "2.3": "wanderfuehrer/2-3-potenzweg.pdf?v=376dd593",
    "2.G": "wanderfuehrer/2-G-dominograt.pdf?v=73de7554",
    "3.1": "wanderfuehrer/3-1-quersummensteig.pdf?v=b36fd72c",
    "3.2": "wanderfuehrer/3-2-euklidpfad.pdf?v=5240bef1",
    "3.3": "wanderfuehrer/3-3-kalenderrunde.pdf?v=0793daa3",
    "3.G": "wanderfuehrer/3-G-geheimweg.pdf?v=5e4beb3b",
  },
  werkstatt: {},    
  playlist: {},     
  fuehrer: { A: "wanderfuehrer/wanderfuehrer-teil-a.pdf?v=9450e78f" },
  loesungsband: { A: "wanderfuehrer/Loesungsband-TeilA.pdf?v=5aed513b" },  
  stand: { A: "Vorversion · Stand 20.12.2026" },
  sowandern: "wanderfuehrer/so-wandern-sie.pdf?v=a0ac9b60",
  film: "",         
};
function frei(k) { return FREI.gebiete.indexOf(+String(k)[0]) >= 0; }
