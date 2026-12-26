
var FREI = {
  gebiete: [1, 2, 3, 4, 5, 6],   
  material: [1, 2, 3],           
  pdf: {
    "1.1": "wanderfuehrer/1-1-buchstabenweg.pdf?v=9dcf371d",
    "1.2": "wanderfuehrer/1-2-hoelzchenweg.pdf?v=e42f0c43",
    "1.3": "wanderfuehrer/1-3-formelpfad.pdf?v=a0aad324",
    "1.G": "wanderfuehrer/1-G-zahlendreiecke.pdf?v=00e334ba",
    "2.1": "wanderfuehrer/2-1-zaehlpfad.pdf?v=9b1ae03c",
    "2.2": "wanderfuehrer/2-2-stellenwertweg.pdf?v=1f491d2e",
    "2.3": "wanderfuehrer/2-3-potenzweg.pdf?v=6c5176ad",
    "2.G": "wanderfuehrer/2-G-dominograt.pdf?v=5d27fc19",
    "3.1": "wanderfuehrer/3-1-quersummensteig.pdf?v=9d8021c2",
    "3.2": "wanderfuehrer/3-2-euklidpfad.pdf?v=0d3b028d",
    "3.3": "wanderfuehrer/3-3-kalenderrunde.pdf?v=3cba679e",
    "3.G": "wanderfuehrer/3-G-geheimweg.pdf?v=8e008d82",
  },
  werkstatt: {},    
  playlist: {},     
  fuehrer: { A: "wanderfuehrer/wanderfuehrer-teil-a.pdf?v=841cb330" },
  loesungsband: { A: "wanderfuehrer/Loesungsband-TeilA.pdf?v=0f40b6e2" },  
  stand: { A: "Vorversion · Stand 20.12.2026" },
  sowandern: "wanderfuehrer/so-wandern-sie.pdf?v=d483c5d4",
  film: "",         
};
function frei(k) { return FREI.gebiete.indexOf(+String(k)[0]) >= 0; }
