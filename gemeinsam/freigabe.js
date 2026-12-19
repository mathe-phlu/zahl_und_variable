
var FREI = {
  gebiete: [1, 2, 3],
  pdf: {},          
  werkstatt: {},    
  playlist: {},     
  film: "",         
};
function frei(k) { return FREI.gebiete.indexOf(+String(k)[0]) >= 0; }
