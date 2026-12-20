
(function () {
  const v = document.getElementById("notizvorlage").innerHTML, park = document.getElementById("seitenparkplatz");
  const T = window.ZV_TEILE || {};
  Object.keys(T).forEach((e) => {
    T[e].map((t) => t.id).concat(["e" + (+e + 1) + "-weitere"]).forEach((id) => {
      park.insertAdjacentHTML("beforeend", v.replace(/TEIL/g, id).replace("ETAPPE", String(+e + 1)).replace("ORT", "Notiz " + id));
    });
  });
  ((window.ZV_WERKSTATT || {}).zusatz || []).forEach((z) => z.teile.forEach((t) => {
    if (t.id) park.insertAdjacentHTML("beforeend", v.replace(/TEIL/g, t.id).replace("ETAPPE", String(z.etappe)).replace("ORT", z.name + " · " + t.id));
  }));
  ((window.ZV_WERKSTATT || {}).zusatz || []).forEach((z) => {
    const id = "z-" + z.name + "-notiz";
    park.insertAdjacentHTML("beforeend", v.replace(/TEIL/g, id).replace("ETAPPE", String(z.etappe)).replace("ORT", z.name + " · Notizen"));
  });
})();
