"use strict";
const W = window.ZV_WERKSTATT;
const ICON = { fach: "\uf02b", zugang: "\uf06e", didaktik: "\uf002", aktion: "\uf44b", beweis: "\uf0eb", weg: "\uf557" };
const ART = {
  auftrag:    { name: "Auftrag",    icon: "\uf303" },
  innehalten: { name: "Innehalten", icon: "\uf04c" },
  merke:      { name: "Merke",      icon: "\uf0eb" },
};
const m = (t) => `<span class="m">${t}</span>`;
const ETAPPEN = W.etappen;
const TEILE = {};
Object.keys(window.ZV_TEILE || {}).forEach((e) => {
  TEILE[e] = window.ZV_TEILE[e].concat([{ id: "e" + (+e + 1) + "-weitere", immer: true,
    seite: (window.ZV_TEILE[e].slice(-1)[0] || {}).seite || 0,
    html: `<h3 class="teilk">Weitere Notizen</h3><p class="leise">Was zu keinem Teil passt: Fragen, Ideen, Verbindungen.</p>` }]);
});
const ROUTE = W.route;
const BRSCHLAG = W.brueckenschlag;
const KURZ = W.kurz;
const MITVIDEO = (et) => !!(et && et.video);
const MODUL = "zahl_und_variable-" + KURZ;
const SPEICHER = "zv-werkstatt-" + KURZ;
let fertig = {};
try { fertig = JSON.parse(localStorage.getItem(SPEICHER)) || {}; } catch (e) {}
const merken = () => { try { localStorage.setItem(SPEICHER, JSON.stringify(fertig)); } catch (e) {} };
const istFertig = (e, h) => !!fertig[e + "." + h];
const etappeFertig = (e) => !!fertig["hk" + e];
const abhaken = (wo) => `<button type="button" class="abhaken ${wo}${etappeFertig(E) ? " an" : ""}" title="Wird nur in diesem Browser gespeichert" data-tu="abhaken" aria-pressed="${etappeFertig(E)}"><span class="fa kasten"></span>${E === 4 ? "Brückenschlag" : "Etappe " + (E + 1)} abgeschlossen${wo === "unten" ? " <small>(nur in diesem Browser gespeichert)</small>" : ""}</button>`;
let E = 0, H = -1;
const css = (f) => `var(--${f})`;
const $ = (id) => document.getElementById(id);
let LSG = null;
const lsgDa = fetch("../loesungen/index.html").then((r) => r.text()).then((t) => {
  const d = new DOMParser().parseFromString(t, "text/html");
  d.querySelectorAll("img[src]").forEach((i) => {
    const s = i.getAttribute("src");
    if (!/^(https?:|\/|data:)/.test(s)) i.setAttribute("src", "../loesungen/" + s);
  });
  LSG = d;
});
function auftragTeile(id) {
  const a = LSG && LSG.getElementById(id);
  if (!a) return null;
  const einl = a.querySelector(":scope > .aufgabe.einl");
  const e = einl ? einl.cloneNode(true) : null;
  if (e) e.querySelector(".ak")?.remove();
  const teile = [...a.querySelectorAll(":scope > .lteil")].map((s) => ({
    bu: s.querySelector(".buchst")?.textContent || "", text: s.querySelector(".atext")?.innerHTML || "",
    lsg: s.querySelector(".lsg")?.innerHTML || "" }));
  const ganz = a.querySelector(":scope > .lsg");      
  return { einl: e ? e.innerHTML : "", teile, lsg: ganz ? ganz.innerHTML : "" };
}
function route() {
  const st = '<span class="strich"></span>';
  let s = '<span class="start">Start</span>' + st;
  s += ETAPPEN.map((et, i) => `<button type="button" data-e="${i}" style="--c:${css(et.farbe)}" class="${i === E ? "aktiv" : ""} ${etappeFertig(i) ? "fertig" : ""}" aria-label="Etappe ${i + 1}: ${et.titel}"><span class="kreis">${ICON[et.farbe]}</span><span class="lab"><i>${i + 1}</i><span>${ROUTE[i]}</span></span></button>`).join(st);
  s += st + `<button type="button" data-e="4" style="--c:var(--weg)" class="${E === 4 ? "aktiv" : ""} ${etappeFertig(4) ? "fertig" : ""}"><span class="kreis">${ICON.weg}</span><span class="lab">Brückenschlag</span></button>`;
  $("route").innerHTML = s;
  $("route").querySelectorAll("button").forEach((b) => b.onclick = () => gehe(+b.dataset.e));
}
function kopf(et) {
  return `<div class="etkopf" style="--c:${css(et.farbe)}"><small>Wanderung ${KURZ} · Etappe ${E + 1} von ${ETAPPEN.length}</small><h2>${et.titel}</h2></div>
    <p class="ziel"><b>Ziel</b><span>${et.ziel}</span></p>`;
}
function begriffe(liste) {
  if (!liste) return "";
  return `<div class="begriffe">Im Ortslexikon:${liste.map((b) => `<button type="button" class="begriff" data-k="${b}"><span class="fa">&#xf3c5;</span>${lex(b).name}</button>`).join("")}</div>`;
}
function haltBlatt(et, h, teil) {
  const x = et.halte[h];
  if (teil && teil.html && x.art === "innehalten")
    return `<div id="halt">${teil.html}</div><div class="antwort" id="antwort"${istFertig(E, h) && h !== H ? "" : " hidden"}>${teil.antwort || ""}</div>`;   
  if (teil && teil.html && x.art === "merke") return `<div id="halt">${teil.html}</div>${begriffe(x.begriffe)}`;
  if (x.art === "auftrag") {
    const t = auftragTeile(x.loesung);
    const inhalt = t ? `<div class="einl">${t.einl}</div>${x.nachher || ""}${t.teile.length ? `<ol class="teile">${t.teile.map((p) => `<li><span class="bu">${p.bu}</span><span>${p.text}</span></li>`).join("")}</ol>` : ""}`
                     : `<p class="hinweisv">Der Auftrag wird geladen …</p>`;
    return `<section class="auftrag" id="halt"><span class="randzeichen">&#xf303;</span><span class="reiter">Auftrag ${x.nr} · ${x.tun}</span>${x.applet || ""}${inhalt}
      <div class="zurlsg"><button type="button" data-tu="loesung">&#x2192; Lösung · ${KURZ}, Auftrag ${x.nr}</button></div></section><div id="lsgplatz"></div>`;
  }
  if (x.art === "innehalten") {
    return `${x.vorher || ""}<section class="innehalten" id="halt"><span class="pz">&#xf04c;</span><div><h3>Kurz innehalten</h3>${x.html}<div class="ueb">Überlegen Sie, bevor Sie weiterlesen.</div></div></section>
      <div class="antwort" id="antwort" hidden><div class="weiterlinie">weiter, wenn Sie überlegt haben</div>${x.antwort}</div>`;
  }
  return `<section class="merke" id="halt"><h3>Das nehmen Sie mit</h3><div>${x.html}</div></section>${begriffe(x.begriffe)}`;
}
function startBlatt(et, naechster) {
  const liste = et.halte.map((x, h) => {
    const a = ART[x.art];
    return `<li><span class="fa">${a.icon}</span><span>${x.art === "auftrag" ? "Auftrag " + x.nr : x.art === "innehalten" ? "Kurz innehalten" : "Das nehmen Sie mit"} · ${x.titel}</span></li>`;
  }).join("");
  const hinweis = naechster == null
    ? "Alle Halte dieser Etappe sind geschafft."
    : `Starten Sie das Video. Es hält beim nächsten Halt an: <b>${et.halte[naechster].titel}</b>. Mit den Marken unter dem Video springen Sie direkt hin.`;
  return `<div class="unterwegs"><h3>Unterwegs</h3><ul>${liste}</ul></div><p class="hinweisv">${hinweis}</p>`;
}
function knoepfe(et) {
  if (H < 0) {
    const offen = et.halte.findIndex((_, h) => !istFertig(E, h));
    if (offen < 0) return E < 3 ? `<button type="button" class="haupt" data-tu="etappe">Weiter zu Etappe ${E + 2}<span class="fa">&#xf061;</span></button>` : `<button type="button" class="haupt" data-tu="etappe">Weiter zum Brückenschlag<span class="fa">&#xf061;</span></button>`;
    if (!MITVIDEO(et)) return `<button type="button" class="haupt" data-tu="springen" data-h="${offen}">Zum nächsten Halt<span class="fa">&#xf051;</span></button>`;
    return `<button type="button" data-tu="springen" data-h="${offen}">Zum nächsten Halt springen<span class="fa">&#xf051;</span></button><button type="button" class="haupt" data-tu="abspielen">Video abspielen<span class="fa">&#xf04b;</span></button>`;
  }
  const x = et.halte[H];
  const weiter = H < et.halte.length - 1 ? (MITVIDEO(et) ? "Weiter im Video" : "Zum nächsten Halt") : (E < ETAPPEN.length - 1 ? "Weiter zu Etappe " + (E + 2) : "Weiter zum Brückenschlag");
  let k = "";
  if (x.art === "auftrag") {
    k += `<button type="button" data-tu="loesung"><span class="fa">&#xf00c;</span>Lösung</button>`;
    if (x.hilfe) k += `<button type="button" data-tu="zusatz" data-z="${x.hilfe}"><span class="fa">&#xf144;</span>Hilfe im Video</button>`;
  }
  if (x.art === "innehalten") k += `<button type="button" data-tu="antwort"><span class="fa">&#xf06e;</span>Weiterlesen</button>`;
  return k + `<button type="button" class="haupt" data-tu="weiter">${weiter}<span class="fa">${x.art === "merke" ? "&#xf061;" : MITVIDEO(et) ? "&#xf04b;" : "&#xf051;"}</span></button>`;
}
function platzhalter(et) {
  if (et.inkuerze) return `<div class="vplatz" style="--c:${css(et.farbe)}"><span class="fa">&#xf03d;</span><b>Video zu Etappe ${E + 1}</b>
    <span>kommt in Kürze</span><small>Bis dahin gehen Sie das Skript rechts durch. Die Marken unten führen zu den Halten.</small></div>`;
  return `<div class="vplatz" style="--c:${css(et.farbe)}"><span class="fa">&#xf03d;</span><b>Video zu Etappe ${E + 1}</b>
    <span>folgt mit der neuen Aufnahme</span><small>Bis dahin gehen Sie das Skript rechts durch. Die Marken unten führen zu den Halten.</small></div>`;
}
function zeige() {
  route();
  notizblattZeigen();
  const b = $("buehne");
  seitenParken();
  if (E === 4) { uhrAus(); PLAYER = null; b.dataset.e = "4"; b.innerHTML = zielBlatt(); return; }
  const et = ETAPPEN[E];
  if (b.dataset.e !== String(E) || !$("video")) {
    b.dataset.e = String(E);
    b.innerHTML = `<div class="links"><div class="video" id="video"></div>
      ${MITVIDEO(et) ? `<div class="notfall"><span class="fa">&#xf144;</span><a href="https://youtu.be/${et.video.id}" target="_blank" rel="noopener">Auf YouTube öffnen</a></div>` : ""}
      <div class="pausentext" id="pausentext" hidden></div>
      <div class="marken" id="marken"></div></div>
    <div class="rechts" id="rechts"></div>`;
    if (MITVIDEO(et)) videoEinhaengen(et);
    else { uhrAus(); PLAYER = null; $("video").innerHTML = platzhalter(et); }
  }
  $("marken").innerHTML = `<span class="t">${MITVIDEO(et) ? "Halte im Video:" : "Halte:"}</span>` + et.halte.map((x, h) => {
    const a = ART[x.art];
    const lab = x.art === "auftrag" ? "Auftrag " + x.nr : x.art === "innehalten" ? (/^Innehalten/.test(x.titel) ? x.titel : "Innehalten: " + x.titel) : "Das nehmen Sie mit";
    return `<button type="button" data-h="${h}" class="${h === H ? "aktiv" : ""}" style="--c:${css(et.farbe)}"><span class="fa">${a.icon}</span>${lab}</button>`;
  }).join("");
  const offen = et.halte.findIndex((_, h) => !istFertig(E, h));
  const blatt = TEILE[E] ? mitlauf(et) : H >= 0 ? haltBlatt(et, H) : startBlatt(et, offen >= 0 ? offen : null);
  const kn = knoepfe(et);
  const r = $("rechts");
  r.style.setProperty("--c", css(et.farbe));
  r.innerHTML = `<div class="blatt skript" id="blatt">${kopf(et)}${blatt}${abhaken("unten")}</div>${kn ? `<div class="knoepfe">${kn}</div>` : ""}`;
  $("marken").insertAdjacentHTML("beforeend", abhaken("oben") + `<button type="button" class="breiter" id="breiter">${document.body.classList.contains("breit") ? "<span class=\"fa\">&#xf03d;</span>Video grösser" : "<span class=\"fa\">&#xf337;</span>Skript breiter"}</button>`);
  const plaetze = [...$("blatt").querySelectorAll(".appletplatz, .mehrplatz")];
  const breiter = $("breiter");
  const MARKE = { applet: ["&#xf108;", "Applet"], abstecher: ["&#xf005;", "Abstecher"], ueben: ["&#xf1cd;", "Mehr üben"] };
  plaetze.forEach((pl, i) => {
    const art = pl.classList.contains("appletplatz") ? "applet" : pl.classList.contains("abstecher") ? "abstecher" : "ueben";
    breiter.insertAdjacentHTML("beforebegin",
      `<button type="button" class="zusatz ${art}${pl.classList.contains("folgt") ? " folgt" : ""}" data-ap="${i}" style="--c:${art === "applet" ? css(et.farbe) : "var(--weg)"}"><span class="fa">${MARKE[art][0]}</span>${MARKE[art][1]}: ${pl.dataset.titel}</button>`);
  });
  $("marken").querySelectorAll("button[data-ap]").forEach((x) => x.onclick = () => {
    const pl = plaetze[+x.dataset.ap], bl = $("blatt");
    if (pl.dataset.ziel && zusatzVon(pl.dataset.ziel)) { zusatzZeigen(pl.dataset.ziel); return; }
    const ap = pl.querySelector('[data-tu="applet"]');
    if (ap) { appletZeigen(ap.dataset.href, ap.dataset.titel); return; }
    bl.scrollBy({ top: pl.getBoundingClientRect().top - bl.getBoundingClientRect().top - 60, behavior: "smooth" });
    pl.classList.remove("blink"); void pl.offsetWidth; pl.classList.add("blink");
  });
  $("marken").querySelectorAll("button[data-h]").forEach((x) => x.onclick = () => springe(+x.dataset.h));
  $("breiter").onclick = () => { document.body.classList.toggle("breit"); fertig.breit = document.body.classList.contains("breit") ? 1 : 0; merken(); zeige(); window.dispatchEvent(new Event("resize")); };
  if (TEILE[E]) { teilNotizenSetzen(); randmarken(); begriffeImText($("blatt")); zusatzKnoepfe(); appletKnoepfe(); MASS.observe($("blatt")); }
}
function bisher() { return fertig["t" + E] || 0; }
function teilZeit(et, t) { return zeitVon(et, t); }
function teilSichtbar(et, t, i) {
  if (!MITVIDEO(et)) return true;
  if (t.immer || t.bei === "anfang") return true;
  if (t.halt != null && (istFertig(E, t.halt) || t.halt === H)) return true;
  if (t.halt != null && t.bei === "ende") return false;
  return teilZeit(et, t) <= bisher() + 0.5;
}
function jetztIndex(et) {
  if (!MITVIDEO(et)) return -1;   
  let j = -1;
  TEILE[E].forEach((t, i) => { if (!t.immer && teilSichtbar(et, t, i)) j = i; });
  return j;
}
function mitlauf(et) {
  const liste = TEILE[E];
  const html = liste.map((t, i) => {
    const inhalt = t.halt != null ? haltBlatt(et, t.halt, t).replace(/ id="(halt|antwort)"/g, t.halt === H ? ' id="$1"' : "") + (t.nachher || "") : t.html;
    const sicht = teilSichtbar(et, t, i);
    return `<div class="steil${t.immer ? " immer" : ""}${sicht ? "" : " kommt"}${i === jetztIndex(et) ? " jetzt" : ""}" data-teil="${t.id}">${inhalt}
      <div class="tzeile">${MITVIDEO(et) ? `<button type="button" data-tu="imvideo" data-i="${i}" ><span class="fa">&#xf04b;</span><span class="dort">im Video</span><span class="hier">Weiter im Video</span></button>` : ""}<button type="button" data-tu="tnotiz" data-i="${i}"><span class="fa">&#xf303;</span>Notiz dazu</button></div>
      <div class="tnotiz"></div></div>`;
  }).join("");
  const rest = liste.filter((t, i) => !teilSichtbar(et, t, i)).length;
  return html + `<div class="forumzeile">Fragen zu dieser Etappe? ${forumLink("Ins Frageforum", "forumlink")}</div><div class="druckzeile"><button type="button" data-tu="drucken"><span class="fa">&#xf02f;</span>Skript mit meinen Notizen <small>Wanderung ${KURZ}, als PDF sichern</small></button></div>`;
}
function hatNotiz(schl) {
  try {
    const d = JSON.parse(localStorage.getItem("lars-notiz-" + MODUL + "-" + schl) || "null");
    return !!(d && ((d.striche || []).length || (d.texte || []).length));
  } catch (e) { return false; }
}
function teilNotizOeffnen(id, zeigen) {
  const st = document.querySelector('.steil[data-teil="' + id + '"]');
  const l = document.querySelector('.teilnotiz[data-teil="' + id + '"]');
  if (!st || !l) return;
  st.querySelector(".tnotiz").appendChild(l);
  st.querySelector('[data-tu="tnotiz"]').hidden = true;
  st.querySelector(".tzeile").classList.add("offen");
  window.dispatchEvent(new Event("resize"));
  passend(id);
  if (zeigen) { const bl = $("blatt"), f = st.querySelector(".tnotiz"); if (bl) bl.scrollBy({ top: f.getBoundingClientRect().bottom - bl.getBoundingClientRect().bottom + 12, behavior: "smooth" }); }
}
const RANDART = [
  [/^Schon gesehen:\s*/, "Schon gesehen", "&#xf1da;"],
  [/^Kommt wieder:\s*/, "Kommt wieder", "&#xf04e;"],   
  [/^Kompass:\s*/, "Kompass", "&#xf14e;"],
  [/^Stand:\s*/, "Stand", "&#xf0ae;"],
];
const WORT_NICHT = new Set(["Lösung", "Vermutung", "Folgerung", "Term", "Zahl", "Variable"]);
let WORTE = null;
function worte() {
  if (WORTE) return WORTE;
  const liste = [];
  (typeof ORTE !== "undefined" ? ORTE : []).forEach((o) => (o.begriffe || []).forEach((b) => {
    const klar = b.name.replace(/<[^>]+>/g, "").replace(/\\-/g, "").replace(/\([^)]*\)/g, "");
    const st = klar.split(/,\s*/).map((x) => x.trim());
    st.filter((x) => x.length >= 4 && !WORT_NICHT.has(x) && (st.length === 1 || /\s/.test(x) || !/(e|iv|isch|ell|al)$/.test(x)))
      .forEach((x) => liste.push([x, b.key]));
  }));
  liste.sort((a, b) => b[0].length - a[0].length);
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  WORTE = { liste, re: new RegExp("(?<![\\p{L}])(" + liste.map(([x]) => "[" + x[0].toUpperCase() + x[0].toLowerCase() + "]" + esc(x.slice(1))).join("|") + ")(e|en|n|s|es|er|ern)?(?![\\p{L}])", "gu") };
  return WORTE;
}
function begriffeImText(wurzel) {
  if (!wurzel || !worte().liste.length) return;
  const schluessel = (wort) => { const w = wort.toLowerCase(); const f = WORTE.liste.find(([x]) => x.toLowerCase() === w); return f && f[1]; };
  wurzel.querySelectorAll(".steil").forEach((st) => {
    const schon = new Set();
    const gang = document.createTreeWalker(st, NodeFilter.SHOW_TEXT, { acceptNode: (n) =>
      n.parentElement.closest("a, button, .m, h3, h4, figure, .randm, .begriffe, .tzeile, .tnotiz, .begriff, .reiter, .etkopf") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const knoten = [];
    while (gang.nextNode()) knoten.push(gang.currentNode);
    knoten.forEach((n) => {
      const t = n.nodeValue; let m, aus = [], pos = 0;
      WORTE.re.lastIndex = 0;
      while ((m = WORTE.re.exec(t))) {
        const k = schluessel(m[1]);
        if (!k || schon.has(k)) continue;
        schon.add(k);
        aus.push([m.index, m[0], k]);
      }
      if (!aus.length) return;
      const f = document.createDocumentFragment();
      aus.forEach(([i, w, k]) => {
        f.append(t.slice(pos, i));
        const sp = document.createElement("span");
        sp.className = "begriff wort"; sp.dataset.k = k; sp.tabIndex = 0; sp.title = "Im Ortslexikon"; sp.textContent = w;
        f.append(sp); pos = i + w.length;
      });
      f.append(t.slice(pos));
      n.replaceWith(f);
    });
  });
}
function randmarken() {
  $("blatt").querySelectorAll(".steil .kommtw").forEach((z) => {
    let titel, icon, inhalt;
    if (z.classList.contains("begriffe")) {
      titel = "Im Ortslexikon"; icon = "&#xf3c5;";
      inhalt = `<div class="begriffe">${[...z.querySelectorAll(".begriff")].map((b) => b.outerHTML).join("")}</div>`;
    } else {
      const fa = z.querySelector(".fa"), ic = fa ? fa.innerHTML : "&#xf05a;";
      if (fa) fa.remove();
      const txt = z.innerHTML.trim(), art = RANDART.find((r) => r[0].test(z.textContent.trim()));
      if (art) { titel = art[1]; icon = art[2]; inhalt = txt.replace(art[0], ""); }
      else { titel = z.querySelector("a") ? "Link" : "Hinweis"; icon = ic; inhalt = txt; }
    }
    const k = document.createElement("span");
    k.className = "randm";
    k.innerHTML = `<button type="button" title="${titel}" aria-label="${titel}"><span class="fa">${icon}</span></button>
      <span class="randf" hidden><b>${titel}</b>${inhalt}</span>`;
    z.replaceWith(k);
  });
  $("blatt").querySelectorAll(".steil .randm").forEach((k) => {
    let n = 0, v = k.previousElementSibling;
    while (v && v.classList.contains("randm")) { n++; v = v.previousElementSibling; }
    k.style.setProperty("--n", n);
  });
}
document.addEventListener("click", (ev) => {
  const b = ev.target.closest(".randm > button");
  const offen = document.querySelectorAll(".randm.offen");
  offen.forEach((k) => { if (!b || k !== b.parentElement) { k.classList.remove("offen"); k.querySelector(".randf").hidden = true; } });
  if (!b) return;
  const k = b.parentElement, f = k.querySelector(".randf");
  f.hidden = !f.hidden; k.classList.toggle("offen", !f.hidden);
});
function teilNotizenSetzen() {
  TEILE[E].forEach((t) => { if (t.immer || hatNotiz("teil-" + t.id)) teilNotizOeffnen(t.id); });
  TEILE[E].forEach((t) => passend(t.id));
}
function passend(id) {
  const st = document.querySelector('.steil[data-teil="' + id + '"]');
  const sch = st && st.querySelector(".tnotiz .notizschirm");
  if (!sch) return;
  const m = window.ZV_NOTIZMASS && window.ZV_NOTIZMASS(MODUL, "teil-" + id);
  const h = Math.max(260, Math.min(1600, (m ? m[1] : 0) + 200));
  if (Math.abs(sch.offsetHeight - h) > 8) { sch.style.height = h + "px"; window.dispatchEvent(new Event("resize")); }
}
["pointerup", "keyup", "focusout"].forEach((ev) => document.addEventListener(ev, (e) => {
  const st = e.target.closest && e.target.closest(".steil");
  if (st && e.target.closest(".tnotiz")) setTimeout(() => passend(st.dataset.teil), 80);
}));
const DRUCK_HOCH = 960;   
function notizStuecke(id) {
  const n = window.ZV_NOTIZBILD && window.ZV_NOTIZBILD(MODUL, "teil-" + id, 0);
  if (!n) return [];
  const r = n.bild.width / n.b, aus = [];
  for (let y = 0; y < n.h; y += DRUCK_HOCH) {
    const h = Math.min(DRUCK_HOCH, n.h - y), c = document.createElement("canvas");
    c.width = n.bild.width; c.height = Math.round(h * r);
    c.getContext("2d").drawImage(n.bild, 0, Math.round(y * r), c.width, c.height, 0, 0, c.width, c.height);
    aus.push(`<img src="${c.toDataURL("image/png")}" style="width:${n.b}px" alt="">`);
  }
  return aus;
}
function druckSetzen(e) {
  const et = ETAPPEN[e], liste = TEILE[e] || [];
  let html = `<div class="dzeile dkopf"><div>${kopf(et)}</div><div class="dmeine">meine Notizen</div></div>`;
  liste.forEach((t) => {
    let links = t.halt != null ? haltBlatt(et, t.halt, t).replace(/ id="[^"]*"/g, "") : t.html;
    const st = notizStuecke(t.id);
    if (t.immer && !st.length) return;
    html += `<div class="dzeile"><div class="dteil steil">${links}</div><div class="dnotiz">${st[0] || ""}</div></div>`;
    st.slice(1).forEach((x) => { html += `<div class="dzeile fort"><div class="dfort">Fortsetzung der Notiz</div><div class="dnotiz">${x}</div></div>`; });
  });
  ZUSATZ.filter((z) => z.etappe === e + 1).forEach((z) => {
    const geloest = z.teile.filter((t) => t.id && notizStuecke(t.id).length);
    const nid = "z-" + z.name + "-notiz";
    if (notizStuecke(nid).length) geloest.push({ id: nid, html: `<h4 class="unterk">Meine Notizen zu «${z.titel}»</h4>` });
    if (!geloest.length) return;
    html += `<div class="dzeile dzkopf"><div><div class="etkopf"><small>${zusatzKopf(z)}</small><h2>${z.titel}</h2></div></div><div class="dmeine">meine Lösung</div></div>`;
    geloest.forEach((t) => {
      const st = notizStuecke(t.id);
      html += `<div class="dzeile"><div class="dteil steil">${t.html}</div><div class="dnotiz">${st[0]}</div></div>`;
      st.slice(1).forEach((x) => { html += `<div class="dzeile fort"><div class="dfort">Fortsetzung der Lösung</div><div class="dnotiz">${x}</div></div>`; });
    });
  });
  return `<section class="dteilstueck" style="--c:${css(et.farbe)}">${html}</section>`;
}
function drucken() {
  let d = $("druck");
  if (d) d.remove();
  d = document.createElement("div");
  d.id = "druck"; d.className = "skript";
  d.innerHTML = Object.keys(TEILE).map((e) => druckSetzen(+e)).join("");
  document.body.appendChild(d);
  const weg = () => { d.remove(); window.removeEventListener("afterprint", weg); };
  window.addEventListener("afterprint", weg);
  setTimeout(() => window.print(), 100);
}
const MASS = new ResizeObserver((es) => es.forEach((e) => {
  const st = getComputedStyle(e.target), w = e.target.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
  e.target.style.setProperty("--pt", (w / 402).toFixed(3) + "px");
}));
function jetztZeigen() {
  const bl = $("blatt"), j = document.querySelector(".steil.jetzt");
  if (bl && j) bl.scrollTop += j.getBoundingClientRect().top - bl.getBoundingClientRect().top - 16;
}
function mitlaufen(t) {
  if (!TEILE[E]) return;
  if (t > bisher()) { fertig["t" + E] = t; merken(); }
  const et = ETAPPEN[E], bl = $("blatt");
  const alt = document.querySelector(".steil.jetzt");
  const j = jetztIndex(et);
  TEILE[E].forEach((x, i) => {
    const el = document.querySelector('.steil[data-teil="' + x.id + '"]');
    if (!el) return;
    const war = el.classList.contains("kommt"), kommt = !teilSichtbar(et, x, i);
    el.classList.toggle("kommt", kommt);
    if (war && !kommt) el.classList.add("neu");
    el.classList.toggle("jetzt", i === j);
  });
  const neu = document.querySelector(".steil.jetzt");
  if (neu && neu !== alt && bl) {
    const r = alt ? alt.getBoundingClientRect() : null, b = bl.getBoundingClientRect();
    if (!r || (r.bottom > b.top && r.top < b.bottom))
      bl.scrollBy({ top: neu.getBoundingClientRect().top - b.top - 16, behavior: "smooth" });
  }
}
const ZUSATZ = W.zusatz || [];
const FRAGEFORUM = "";
function forumLink(text, klasse) {
  return FRAGEFORUM
    ? `<a class="${klasse}" href="${FRAGEFORUM}" target="_blank" rel="noopener"><span class="fa">&#xf086;</span>${text}</a>`
    : `<a class="${klasse} folgt" aria-disabled="true" title="Der Link zum Frageforum im Moodle-Kurs folgt"><span class="fa">&#xf086;</span>${text}</a>`;
}
(function () {
  const nav = document.querySelector("header.kopf nav");
  if (nav) nav.insertAdjacentHTML("beforeend", forumLink("Frageforum", "forumnav"));
})();
const zusatzVon = (name) => ZUSATZ.find((z) => z.name === name);
function zusatzKopf(z) {
  if (z.art === "hilfe") return `&#xf144; Hilfe · freiwillig · zu Etappe ${z.etappe}`;
  return `${z.art === "abstecher" ? "&#xf005; Abstecher · freiwillig" : "&#xf1cd; Mehr üben"} · zu Etappe ${z.etappe}`;
}
function zusatzZeigen(name) {
  const z = zusatzVon(name);
  if (!z) return;
  zusatzZu();
  video("pauseVideo");
  const links = document.querySelector(".links");
  links.classList.add("mitzusatz");
  links.insertAdjacentHTML("afterbegin", `<div class="zusatzblatt" id="zusatzblatt" style="--c:var(--weg)">
    <div class="zleiste"><span class="fa">${zusatzKopf(z).slice(0, 8)}</span><span>${zusatzKopf(z).replace(/^&#x[0-9a-f]+; /, "")}</span>
      ${z.ohnepdf ? "" : `<a class="zpdf" href="../mehr/${z.name}.pdf" target="_blank" rel="noopener">als PDF<span class="fa">&#xf35d;</span></a>`}
      <button type="button" data-tu="zusatzzu"><span class="fa">&#xf03d;</span>zurück zum Video</button></div>
    <div class="zinhalt skript" id="zinhalt"><h2 class="ztitel">${z.titel}</h2><p class="ziel"><b>Ziel</b><span>${z.ziel}</span></p>
    ${z.teile.map((t) => t.art === "auftrag"
      ? `<div class="steil zauftrag" data-teil="${t.id}">${t.html}
          <div class="tzeile offen"><span class="zhinweis"><span class="fa">&#xf303;</span>Hier lösen, von Hand</span>${t.loesung ? `<button type="button" data-tu="zloesung"><span class="fa">&#xf06e;</span>Lösung zeigen</button>` : ""}</div>
          <div class="tnotiz"></div>${t.loesung ? `<div class="zloesung" hidden><div class="zlkopf">Lösung</div>${t.loesung}</div>` : ""}</div>`
      : `<div class="steil">${t.html}</div>`).join("")}
    <div class="steil zauftrag znotizen" data-teil="z-${z.name}-notiz"><h4 class="unterk">Meine Notizen</h4>
      <div class="tzeile offen"><span class="zhinweis"><span class="fa">&#xf303;</span>Was Ihnen dazu einfällt, von Hand</span></div><div class="tnotiz"></div></div></div></div>`);
  z.teile.concat([{ id: "z-" + z.name + "-notiz" }]).forEach((t) => {
    if (!t.id) return;
    const l = document.querySelector('.teilnotiz[data-teil="' + t.id + '"]');
    if (l) document.querySelector('.zauftrag[data-teil="' + t.id + '"] .tnotiz').appendChild(l);
  });
  begriffeImText($("zinhalt"));
  appletKnoepfe($("zinhalt"));
  MASS.observe($("zinhalt"));
  window.dispatchEvent(new Event("resize"));
  z.teile.forEach((t) => t.id && passend(t.id));
  passend("z-" + z.name + "-notiz");
}
let APPLET_VORHER = null;
function appletZeigen(href, titel) {
  appletZu();
  APPLET_VORHER = document.body.classList.contains("breit");
  document.body.classList.add("breit", "mitapplet");
  const r = $("rechts");
  r.insertAdjacentHTML("afterbegin", `<div class="appletblatt" id="appletblatt">
    <div class="zleiste"><span class="fa">&#xf108;</span><span>Applet · ${titel}</span>
      <a class="zpdf" href="${href}" target="_blank" rel="noopener">eigenes Fenster<span class="fa">&#xf35d;</span></a>
      <button type="button" data-tu="appletzu"><span class="fa">&#xf15c;</span>zurück zum Skript</button></div>
    <div class="aprahmen"><div class="aplade">Das Applet wird geladen …</div>
      <iframe src="${href}${href.includes("?") ? "&" : "?"}rahmen" title="${titel}" allow="fullscreen"></iframe></div></div>`);
  window.dispatchEvent(new Event("resize"));
}
function appletZu() {
  const b = $("appletblatt");
  if (!b) return;
  b.remove();
  document.body.classList.remove("mitapplet");
  if (!APPLET_VORHER) document.body.classList.remove("breit");
  window.dispatchEvent(new Event("resize"));
}
window.addEventListener("message", (ev) => {
  if (ev.data && ev.data.bereit) { const l = document.querySelector("#appletblatt .aplade"); if (l) l.remove(); }
});
function appletKnoepfe(wurzel) {
  (wurzel || $("blatt")).querySelectorAll(".appletplatz:not(.folgt) a.aknopf").forEach((a) => {
    const href = a.getAttribute("href");
    if (!/^\.\.\/applet\//.test(href)) return;
    a.dataset.tu = "applet"; a.dataset.href = href; a.dataset.titel = a.closest(".appletplatz").dataset.titel;
    a.removeAttribute("target");
    a.innerHTML = 'Applet öffnen<span class="fa">&#xf108;</span>';
  });
}
function zusatzZu() {
  const b = $("zusatzblatt");
  if (!b) return;
  const park = $("seitenparkplatz");
  b.querySelectorAll(".teilnotiz").forEach((l) => park.appendChild(l));
  MASS.unobserve($("zinhalt"));
  b.remove();
  document.querySelector(".links").classList.remove("mitzusatz");
  window.dispatchEvent(new Event("resize"));
}
function zusatzKnoepfe() {
  $("blatt").querySelectorAll(".mehrplatz[data-ziel]").forEach((pl) => {
    if (!zusatzVon(pl.dataset.ziel)) return;
    const pdf = pl.querySelector(".aknopf, .afolgt");
    const k = `<span class="zknoepfe"><button type="button" class="aknopf" data-tu="zusatz" data-z="${pl.dataset.ziel}">${zusatzVon(pl.dataset.ziel).ohnepdf ? "Video ansehen" : "In der Werkstatt lösen"}<span class="fa">&#xf35d;</span></button>${pdf && pdf.matches("a") ? `<a class="zpdf" href="${pdf.getAttribute("href")}" target="_blank" rel="noopener">als PDF</a>` : ""}</span>`;
    if (pdf) pdf.outerHTML = k; else pl.insertAdjacentHTML("beforeend", k);
    pl.classList.remove("folgt");
  });
}
function seitenParken() {
  zusatzZu();
  appletZu();
  const park = $("seitenparkplatz");
  document.querySelectorAll(".seitennotiz").forEach((l) => { if (l.parentNode !== park) park.appendChild(l); });
  const alt = $("skriptansicht");
  if (alt) alt.remove();
  $("buehne").classList.remove("skript");
}
function haltZeigen() {
  const bl = $("blatt"), h = $("halt");
  if (!bl || !h) return;
  const oben = h.getBoundingClientRect().top - bl.getBoundingClientRect().top + bl.scrollTop;
  const unten = oben + h.offsetHeight - bl.clientHeight + 16;
  bl.scrollTop = Math.max(0, Math.min(oben - 12, unten));
}
function zielBlatt() {
  const B = BRSCHLAG;
  const zeilen = ETAPPEN.map((et, i) => ({ farbe: et.farbe, icon: ICON[et.farbe], lz: et.lz, k: String(i + 1), e: i }))
    .concat([{ farbe: "weg", icon: ICON.weg, lz: B.lz, k: "B", e: 4 }]);
  const amz = zeilen.map((z) => {
    const w = fertig["z." + z.k];
    const zur = z.e < 4 ? `<button type="button" data-tu="zurueckzu" data-e="${z.e}">&#x2190; ${z.k}</button>` : `&#x2190; B`;
    return `<tr style="--c:${css(z.farbe)}"><td class="ic"><span>${z.icon}</span></td><td>${z.lz}</td>
      <td class="k"><input type="radio" name="${z.k}" value="sicher" ${w === "sicher" ? "checked" : ""} aria-label="sicher"></td>
      <td class="k"><input type="radio" name="${z.k}" value="unsicher" ${w === "unsicher" ? "checked" : ""} aria-label="unsicher"></td>
      <td class="k">${zur}</td></tr>`;
  }).join("");
  return `<div class="bs">
  <div class="rechts links-blatt" style="--c:var(--weg)"><div class="blatt skript">
    <div class="bskopf"><small><span class="fa">&#xf557;</span>Wanderung ${KURZ} · Brückenschlag</small><h2>${B.titel}</h2></div>
    <p class="ziel" style="--c:var(--weg)"><b>Ziel</b><span>${B.ziel}</span></p>
    <div class="einstieg">${B.einstieg}</div>
    <div class="lu"><span class="fa">&#xf1c1;</span><span><b>Lernumgebung</b> · Seiten aus dem Schulbuch, im Moodle-Kurs (Urheberrecht) · Link folgt</span></div>
    <div class="selbst"><h3>Selbst lösen</h3><p style="margin:.2rem 0 0">${B.selbst}</p>
      <div class="trenn"></div>
      <h3>Mit der Ausrüstung hinschauen<small>Schwerpunkte dieser Lernumgebung</small></h3>
      <div class="fragen">${B.fragen.map((f) => `<div class="frage" style="--c:${css(f.farbe)}"><b><span class="fa">${f.icon || ICON[f.farbe] || ""}</span>${f.name}</b>${f.text}</div>`).join("")}</div>
    </div>
  </div></div>
  <div class="rechts" style="--c:var(--weg)"><div class="blatt skript">
    <div class="merke" style="--c:var(--weg)"><h3>Am Ziel</h3><div>
      <p style="margin-top:0">Kreuzen Sie an. Wo Sie unsicher sind, führt der Pfeil zurück zur Etappe.</p>
      <table class="amzt"><tr><th colspan="2">Ich kann …</th><th>sicher</th><th>unsicher</th><th>zurück</th></tr>${amz}</table>
    </div></div>
    <p class="hinweisv">Ihre Antworten zum Brückenschlag schreiben Sie ins Notizblatt am rechten Rand. Ihr Skript mit Ihren Notizen zu jedem Teil gibt es als PDF.</p>
  </div><div class="knoepfe"><button type="button" data-tu="drucken"><span class="fa">&#xf02f;</span>Skript mit meinen Notizen</button><button type="button" class="haupt" data-tu="zurueck">Zurück zur Wanderung<span class="fa">&#xf279;</span></button></div></div>
  </div>`;
}
let PLAYER = null, UHR = null, YT_DA = null;
function ytLaden() {
  if (!YT_DA) YT_DA = new Promise((fertigGeladen) => {
    window.onYouTubeIframeAPIReady = fertigGeladen;
    const sc = document.createElement("script");
    sc.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(sc);
  });
  return YT_DA;
}
function videoEinhaengen(et) {
  uhrAus();
  PLAYER = null;
  const fuer = E;
  $("video").innerHTML = '<div id="yt"></div>';
  ytLaden().then(() => {
    if (E !== fuer || !$("yt")) return;
    const p = new YT.Player("yt", {
      host: "https://www.youtube-nocookie.com", videoId: et.video.id,
      playerVars: { start: et.video.start, rel: 0, playsinline: 1 },
      events: {
        onReady: () => { if (E === fuer) PLAYER = p; },
        onStateChange: (ev) => {
          if (E !== fuer) return;
          if (ev.data === YT.PlayerState.PLAYING) uhrAn();
          else uhrAus();
          if (ev.data === YT.PlayerState.ENDED) amEnde();
        },
      },
    });
  });
}
function laenge(et) { return et.video.ende || et.video.dauer || (PLAYER && PLAYER.getDuration && PLAYER.getDuration()) || 0; }
function zeitVon(et, x) {
  const a = et.video.start || 0, e = laenge(et);
  if (x.sek != null) return x.sek;   
  if (x.bei === "anfang") return a;
  if (x.bei === "ende" || x.bei == null) return e;
  return a + x.bei * (e - a);
}
function naechster() {
  return ETAPPEN[E].halte.findIndex((_, h) => h > H && !istFertig(E, h));
}
const VORLAUF = 0.1;
let GEHALTEN = null;
function pausenVon(et) {
  if ((et.video.pausen || []).length) return et.video.pausen;
  return et.halte.map((x, h) => ({ sek: zeitVon(et, x), halt: h, bei: x.bei })).filter((p) => p.bei !== "ende" && p.bei !== "anfang");
}
function uhrAn() {
  uhrAus();
  pauseText(null);
  let vorher = null, takt = 0;
  UHR = setInterval(() => {
    if (!PLAYER || E > 3) return;
    const et = ETAPPEN[E], t = PLAYER.getCurrentTime();
    if (takt++ % 6 === 0 && PLAYER.getPlayerState && PLAYER.getPlayerState() === 1) mitlaufen(t);
    if (GEHALTEN != null && (t > GEHALTEN + 1 || t < GEHALTEN - 3)) GEHALTEN = null;
    if (vorher != null && t > vorher && t - vorher < 2.5) {
      const p = pausenVon(et).find((x) => x.sek !== GEHALTEN && vorher < x.sek - VORLAUF && t >= x.sek - VORLAUF);
      if (p) return pausieren(p);
    }
    vorher = t;
    if (et.video.ende && t >= et.video.ende) { video("pauseVideo"); amEnde(); }
  }, 50);
}
function uhrAus() { clearInterval(UHR); UHR = null; }
function pausieren(p) {
  GEHALTEN = p.sek;
  if (p.halt != null) return anhalten(p.halt);
  video("pauseVideo");
  uhrAus();
  H = -1; zeige(); pauseText(p);
}
function pauseText(p) {
  const f = $("pausentext");
  if (!f) return;
  f.hidden = !p;
  f.innerHTML = p ? `<span class="fa">&#xf04c;</span><span><b>${p.titel}</b> ${p.text}</span>` : "";
}
function amEnde() {
  const h = ETAPPEN[E].halte.findIndex((x) => x.bei === "ende");
  const n = h >= 0 ? h : naechster();
  if (n >= 0) anhalten(n);
}
function anhalten(h) {
  video("pauseVideo");
  uhrAus();
  const et = ETAPPEN[E], z = et.halte[h].bei === "ende" ? laenge(et) : zeitVon(et, et.halte[h]);
  if (TEILE[E] && z > bisher()) { fertig["t" + E] = z; merken(); }
  H = h; zeige(); haltZeigen();
}
function springe(h) {
  const et = ETAPPEN[E];
  pauseText(null);
  if (et.halte[h].sek != null) GEHALTEN = et.halte[h].sek;
  if (PLAYER && PLAYER.seekTo) { PLAYER.seekTo(et.halte[h].sek != null ? et.halte[h].sek - VORLAUF : zeitVon(et, et.halte[h]), true); PLAYER.pauseVideo(); }
  if (TEILE[E]) { const z = et.halte[h].bei === "ende" ? laenge(et) : zeitVon(et, et.halte[h]); if (z > bisher()) { fertig["t" + E] = z; merken(); } }
  H = h; zeige(); haltZeigen();
}
function video(cmd) {
  if (PLAYER && PLAYER[cmd]) PLAYER[cmd]();
}
function notizblattZeigen() {
  const n = E + 1;   
  document.querySelectorAll(".notizleiste[data-etappe]").forEach((l) => { l.hidden = +l.dataset.etappe !== n || !!TEILE[E]; });
  window.dispatchEvent(new Event("resize"));
  notizLage();
}
function notizLage() {
  const sch = document.querySelector(".notizleiste[data-etappe]:not([hidden]) .notizschirm");
  const w = sch ? Math.round(sch.getBoundingClientRect().width) : 0;
  const offen = w >= 140;
  const vorher = document.body.classList.contains("notizen-offen");
  document.body.classList.toggle("notizen-offen", offen);
  document.body.style.setProperty("--nb", w + "px");
  if (offen !== vorher && offen) haltZeigen();
}
const LAGE = new ResizeObserver(notizLage);
document.querySelectorAll(".notizleiste[data-etappe] .notizschirm").forEach((x) => LAGE.observe(x));
function gehe(e) {
  video("pauseVideo");
  E = e; H = -1; GEHALTEN = null;
  if (E < 4) { const x = ETAPPEN[E].halte[0]; if (x.bei === "anfang" && !istFertig(E, 0)) H = 0; }
  zeige();
  if (H >= 0) haltZeigen();
}
function weiter() {
  const hier = ETAPPEN[E].halte[H];
  fertig[E + "." + H] = 1; merken();
  const n = naechster();
  if (n < 0 && !(MITVIDEO(ETAPPEN[E]) && hier.bei !== "ende")) return gehe(E + 1);   
  if (!MITVIDEO(ETAPPEN[E])) return springe(n);
  H = -1; zeige(); jetztZeigen();
  video("playVideo");
}
function loesungZeigen() {
  const et = ETAPPEN[E], x = et.halte[H >= 0 && et.halte[H].art === "auftrag" ? H : et.halte.findIndex((y) => y.art === "auftrag")], platz = $("lsgplatz");
  if (!platz) return;
  if (platz.innerHTML) { platz.innerHTML = ""; return; }
  const t = auftragTeile(x.loesung);
  if (!t) return;
  const teile = t.teile.length
    ? t.teile.map((p, i) => `<section class="lteil" id="lt-${i}"><div class="teilkopf">${p.bu}</div><div class="lsg">${p.lsg}</div></section>`).join("")
    : `<div class="lsg">${t.lsg}</div>`;
  const sprung = t.teile.length > 1
    ? `<nav class="teilsprung" aria-label="Teile der Lösung">Zu Teil ${t.teile.map((p, i) => `<button type="button" data-lt="${i}">${p.bu.replace(/[).]/g, "")}</button>`).join("")}</nav>` : "";
  platz.innerHTML = `<div class="lsgblock" id="lsg"><span class="reiterl">Lösung · Auftrag ${x.nr}</span>${sprung}<div class="loesung">${teile}</div>
    <p class="hinweisv">Eine Lösung ist ein Vorschlag: Andere Wege sind oft genauso richtig.</p></div>`;
  const bl = $("blatt");
  bl.scrollTop = $("lsg").offsetTop - 8;
  platz.querySelectorAll("[data-lt]").forEach((k) => k.onclick = () => {
    bl.scrollTo({ top: $("lt-" + k.dataset.lt).offsetTop - platz.querySelector(".teilsprung").offsetHeight - 4, behavior: "smooth" });
    platz.querySelectorAll("[data-lt]").forEach((x) => x.classList.toggle("da", x === k));
  });
  bl.onscroll = () => {
    let da = 0;
    platz.querySelectorAll(".lteil").forEach((el, i) => { if (el.offsetTop - 60 <= bl.scrollTop) da = i; });
    if (bl.scrollTop + bl.clientHeight >= bl.scrollHeight - 4) da = platz.querySelectorAll(".lteil").length - 1;   
    platz.querySelectorAll("[data-lt]").forEach((k, i) => k.classList.toggle("da", i === da));
  };
}
function fenster(titel, html, icon, breit) {
  const f = $("fenster");
  f.classList.toggle("breit", !!breit);
  $("f-titel").textContent = titel;
  $("f-icon").innerHTML = icon || "";
  $("f-inhalt").innerHTML = html;
  f.showModal();
}
function lex(k) {
  for (const o of ORTE) {
    if (o.key === k) return { name: o.name.replace(/\\-/g, ""), text: o.text, fund: o.fund, ort: o.name };
    for (const b of o.begriffe || []) if (b.key === k) return { name: b.name.replace(/\\-/g, ""), text: b.text, fund: b.fund, ort: o.name };
  }
  return { name: k, text: "", fund: "", ort: "" };
}
document.addEventListener("click", (ev) => {
  const t = ev.target.closest("#buehne [data-tu], #buehne .begriff, #buehne img[data-gross]");
  if (ev.target.matches && ev.target.matches(".amzt input")) {     
    fertig["z." + ev.target.name] = ev.target.value; merken(); return;
  }
  if (!t) return;
  if (t.matches(".begriff")) {
    const l = lex(t.dataset.k);
    fenster(l.name, `<p style="margin:0">${l.text}</p><p style="margin-top:.7rem;font-size:.8rem;color:var(--grau)">Am Ort <b>${l.ort.replace(/\\-/g, "")}</b> · eingeführt in ${l.fund} · <a href="../../ortslexikon.html" target="_blank" rel="noopener">Ortslexikon</a></p>`, "&#xf3c5;");
    return;
  }
  if (t.matches("img[data-gross]")) { fenster(t.alt, `<img src="${t.getAttribute("src")}" alt="">`, "&#xf00e;", true); return; }
  switch (t.dataset.tu) {
    case "loesung": loesungZeigen(); break;
    case "abhaken":
      fertig["hk" + E] = etappeFertig(E) ? 0 : 1; merken(); route();
      document.querySelectorAll('[data-tu="abhaken"]').forEach((b) => { b.classList.toggle("an", etappeFertig(E)); b.setAttribute("aria-pressed", etappeFertig(E)); });
      break;
    case "drucken": drucken(); break;
    case "zusatz": zusatzZeigen(t.dataset.z); break;
    case "zusatzzu": zusatzZu(); break;
    case "applet": ev.preventDefault(); appletZeigen(t.dataset.href, t.dataset.titel); break;
    case "appletzu": appletZu(); break;
    case "zloesung": { const l = t.closest(".zauftrag").querySelector(".zloesung"); l.hidden = !l.hidden;
      t.innerHTML = l.hidden ? '<span class="fa">&#xf06e;</span>Lösung zeigen' : '<span class="fa">&#xf070;</span>Lösung verbergen'; break; }
    case "tnotiz": teilNotizOeffnen(TEILE[E][+t.dataset.i].id, true); break;
    case "imvideo": {
      if (t.closest(".steil.jetzt") && PLAYER && !(H >= 0 && ETAPPEN[E].halte[H].bei === "ende")) {
        if (H >= 0) weiter(); else video("playVideo");
        break;
      }
      const et = ETAPPEN[E], x = TEILE[E][+t.dataset.i];
      if (PLAYER && PLAYER.seekTo) { PLAYER.seekTo(x.bei === "ende" ? Math.max(et.video.start || 0, laenge(et) - 20) : teilZeit(et, x), true); PLAYER.playVideo(); }
      break;
    }
    case "antwort": {
      const a = $("antwort"); a.hidden = false; t.remove();
      $("blatt").scrollTop = a.offsetTop - 40;
      break;
    }
    case "weiter": weiter(); break;
    case "springen": springe(+t.dataset.h); break;
    case "abspielen": video("playVideo"); break;
    case "etappe": gehe(E + 1); break;
    case "zurueckzu": gehe(+t.dataset.e); break;
    case "zurueck": location.href = "../../wanderung.html#" + KURZ; break;
  }
});
$("neu").onclick = (ev) => {
  ev.preventDefault();
  fertig = {}; merken(); gehe(0);
};
if (fertig.breit) document.body.classList.add("breit");
gehe(0);
lsgDa.then(() => { if (E < 4) { zeige(); if (H >= 0) haltZeigen(); } });
