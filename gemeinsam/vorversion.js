
(function () {
  const basis = document.currentScript.src.replace(/gemeinsam\/[^/]*$/, "");   
  const name = k => `<a href="${basis}wanderung.html#${k}">${k.replace(/(\d)\.G/, "▲ $1")} ${W[k][0]}</a>`;
  const css = document.createElement("style");
  css.textContent = `
  dialog#vorversion { border: 0; border-radius: 2px; padding: 0; width: min(34rem, 92vw); box-shadow: 0 1rem 3rem rgba(40,30,15,.4); color: var(--tinte); }
  dialog#vorversion::backdrop { background: rgba(40,30,15,.45); }
  #vorversion .vk { background: var(--weg); color: #fff; padding: .8rem 1.3rem .7rem; }
  #vorversion .vk h2 { margin: 0; font: 700 1.8rem/1.1 var(--hand); color: #fff; }
  #vorversion .vz { display: flex; gap: .9rem; align-items: flex-start; padding: .8rem 1.3rem 0; }
  #vorversion .vz p { margin: 0; line-height: 1.45; } #vorversion .vz b { display: block; }
  #vorversion .vz a { color: var(--weg-tief); white-space: nowrap; }
  #vorversion .vf { padding: 1.1rem 1.3rem 1.2rem; text-align: right; }
  #vorversion .vf button { border: 0; border-radius: 2px; background: var(--weg); color: #fff; font: 500 1rem var(--text); padding: .6rem 1.3rem; cursor: pointer; }
  .vvzeile { flex: none; background: var(--weg-tief); color: #fff; font: 400 .82rem/1.35 var(--text); }
  .vvzeile > div { max-width: 78rem; margin: 0 auto; padding: .2rem 1.5rem; box-sizing: border-box; }
  .vvzeile b { font-weight: 600; }
  .vvzeile button { all: unset; cursor: pointer; text-decoration: underline; margin-left: .3rem; } .vvzeile button:focus-visible { outline: 2px solid #fff; }
  .vvzeile ~ main { padding-bottom: .3rem !important; }   /* 1280x720 bleibt ohne Scrollen */
  @media print { .vvzeile { display: none; } }`;
  document.head.append(css);
  const d = document.createElement("dialog"); d.id = "vorversion"; d.setAttribute("aria-labelledby", "vv-t");
  d.innerHTML = `<div class="vk"><h2 id="vv-t">Das ist eine Vorversion</h2></div>
    <div class="vz"><span class="sq fa">&#xf2f1;</span><p><b>Laufend aktualisiert</b>Die Seite wird Schritt für Schritt ergänzt. Stand: ${FREI.stand}.</p></div>
    <div class="vz"><span class="sq fa">&#xf00c;</span><p><b>Schon fertig</b>${FREI.fertig.filter(k => !FREI.ohneVideos.includes(k)).map(name).join(", ")}, mit PDF, Werkstatt und Videos.${FREI.ohneVideos.length ? ` ${FREI.ohneVideos.map(name).join(" und ")} vorerst mit PDF und Lösungen.` : ""} Wo «folgt» steht, ist noch etwas in Arbeit.</p></div>
    <div class="vz"><span class="sq fa">&#xf073;</span><p><b>Zur Orientierung</b>Im Semester machen Sie zwei Wanderungen pro Woche. Los geht es am 1. März 2027. Wie eine Wanderung abläuft, zeigt <a href="${basis}sowandern.html">So wandern Sie</a>.</p></div>
    <div class="vf"><button type="button" autofocus>Alles klar</button></div>`;
  document.body.append(d);
  d.querySelector("button").onclick = () => d.close();
  d.querySelectorAll("a").forEach(a => a.addEventListener("click", () => d.close()));
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
  const merken = "zv-vorversion";
  d.addEventListener("close", () => { try { localStorage.setItem(merken, FREI.stand); } catch (e) {} });
  const z = document.createElement("div"); z.className = "vvzeile";
  z.innerHTML = `<div><b>Sie sehen eine Vorversion.</b> Sie wird laufend aktualisiert. Stand: ${FREI.stand}. <button type="button" data-vorversion>Was heisst das?</button></div>`;
  document.body.prepend(z);
  document.querySelectorAll("[data-vorversion]").forEach(b => b.onclick = () => d.showModal());
  let gesehen = ""; try { gesehen = localStorage.getItem(merken); } catch (e) {}
  if (gesehen !== FREI.stand) d.showModal();
})();
