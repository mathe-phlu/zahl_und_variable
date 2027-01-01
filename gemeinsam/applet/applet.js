
(function () {
  const AP = (window.AP = {});
  const qs = new URLSearchParams(location.search);
  AP.rahmen = qs.has("rahmen") || window.self !== window.top;
  if (AP.rahmen) document.body.classList.add("rahmen");
  AP.FARBE = { fach: "#0065A9", zugang: "#007D57", beweis: "#E09E5A", aktion: "#9867A5", didaktik: "#A6083D",
    weg: "#94743A", grau: "#6B6B6B", tinte: "#24211C" };
  AP.SCHRIFT = { beweis: "#B4762F" };
  AP.text = (f) => AP.SCHRIFT[f] || AP.FARBE[f] || f;
  AP.hell = function (hex, p) {
    const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, q = p / 100;
    const m = (c) => Math.round(c * q + 255 * (1 - q)).toString(16).padStart(2, "0");
    return "#" + m(r) + m(g) + m(b);
  };
  const NS = "http://www.w3.org/2000/svg";
  AP.el = function (name, attr, eltern) {
    const e = document.createElementNS(NS, name);
    for (const k in attr || {}) e.setAttribute(k, attr[k]);
    if (eltern) eltern.appendChild(e);
    return e;
  };
  AP.regler = function (el, opt) {
    const inp = el.querySelector("input"), out = el.querySelector("output");
    const setze = (v) => { inp.value = v; out.textContent = v; };
    inp.addEventListener("input", () => { out.textContent = inp.value; opt.neu(+inp.value); });
    setze(opt.wert);
    return { setze, wert: () => +inp.value };
  };
  window.addEventListener("DOMContentLoaded", () => {
    const z = document.getElementById("zurueck");
    if (z && !AP.rahmen) {
      const vonPdf = /\.pdf(\?|#|$)/i.test(document.referrer);
      if (vonPdf || history.length > 1) {
        if (!vonPdf) z.querySelector("span:last-child").textContent = "Zurück";
        z.hidden = false;
        z.addEventListener("click", (e) => { e.preventDefault(); history.back(); });
      }
    }
    if (AP.rahmen && window.parent !== window) {
      try { window.parent.postMessage({ applet: document.body.dataset.applet, bereit: true }, "*"); } catch (e) {  }
    }
  });
})();
window.AP.still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
