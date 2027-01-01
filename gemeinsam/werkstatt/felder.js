
(function () {
  const W = window.ZV_WERKSTATT, T = window.ZV_TEILE || {}, V = (window.VIDEOS || {})[(W || {}).kurz];
  if (!V) return;
  const rahmen = (id, titel) => `<figure class="zvideo"><div class="zvrahmen"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${titel}" allow="fullscreen; picture-in-picture" loading="lazy"></iframe></div>
    <figcaption><span class="fa">&#xf144;</span><a href="https://youtu.be/${id}" target="_blank" rel="noopener">Auf YouTube öffnen</a></figcaption></figure>`;
  V.etappen.forEach((v, e) => {
    const et = W.etappen[e];
    if (!v) { et.inkuerze = true; return; }
    et.video = { id: v.id, dauer: v.dauer, pausen: [] };
    const zeiten = v.teile || {};
    const videolink = /<p class="kommtw"><span class="fa">&#xf144;<\/span><a href="[^"]*"[^>]*>Video: .*?<\/a><\/p>/g;
    (T[e] || []).forEach((t) => ["html", "antwort", "nachher"].forEach((k) => { if (t[k]) t[k] = t[k].replace(videolink, ""); }));
    (T[e] || []).forEach((t) => {
      if (!(t.id in zeiten) || t.halt != null) return;
      t.sek = zeiten[t.id];
      t.bei = t.sek ? 0 : "anfang";
    });
    (v.pausen || []).forEach((p) => {
      const t = p.teil && (T[e] || []).find((x) => x.id === p.teil && x.halt != null);
      if (p.teil && !t) console.warn("Werkstatt " + W.kurz + ": Pause ohne Skriptteil: " + p.teil);
      if (t) {
        t.sek = et.halte[t.halt].sek = p.sek;
        t.bei = et.halte[t.halt].bei === "anfang" ? "anfang" : 0;
        et.halte[t.halt].bei = 0;
      }
      et.video.pausen.push({ sek: p.sek, halt: t ? t.halt : null, titel: p.titel || "Kurz innehalten", text: p.text || "" });
    });
  });
  W.zusatz = W.zusatz || [];
  (V.zusatz || []).forEach((z) => {
    W.zusatz.push({ art: z.art, etappe: z.etappe, name: z.name, titel: z.titel, ziel: z.ziel, ohnepdf: true,
      teile: [{ art: "text", html: rahmen(z.id, z.titel) }] });
    if (z.art === "hilfe") { W.etappen[z.etappe - 1].halte.find((h) => h.nr === z.auftrag).hilfe = z.name; return; }
    const letzter = T[z.etappe - 1].slice(-1)[0];
    letzter[letzter.halt == null ? "html" : "nachher"] = (letzter.halt == null ? letzter.html : "") +
      `<div class="mehrplatz abstecher" data-ziel="${z.name}" data-titel="${z.titel}"><span class="aicon fa">&#xf005;</span><div class="atext"><span class="mkopf">Abstecher</span><small>freiwillig, nicht prüfungsrelevant</small><b>${z.titel}</b> ${z.ziel}</div></div>`;
  });
})();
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
