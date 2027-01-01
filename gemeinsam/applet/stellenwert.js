
(function () {
  const AP = window.AP;
  AP.Tafel = function (svg, opt) {
    const T = {
      basis: opt.basis || 10, stellen: opt.stellen || 4, farbe: opt.farbe || AP.FARBE.zugang,
      zahl: new Array(opt.stellen || 4).fill(0),     
      knoepfe: opt.knoepfe !== false, laeuft: false, max: opt.max || 40,
    };
    let G = null, flug = null;
    T.exp = (i) => T.stellen - 1 - i;
    T.wert = () => T.zahl.reduce((s, z, i) => s + z * Math.pow(T.basis, T.exp(i)), 0);
    T.fertig = () => T.zahl.every((z) => z < T.basis);
    function mass() {
      const r = svg.getBoundingClientRect(), W = r.width, H = r.height, n = T.stellen;
      const rand = 14, colW = (W - 2 * rand) / n, kopfH = Math.max(48, Math.min(64, H * .12));
      const knopfH = T.knoepfe ? Math.max(40, Math.min(48, H * .09)) : 0;
      const y0 = rand + kopfH, y1 = H - rand - knopfH - (T.knoepfe ? 8 : 0);
      const r0 = Math.min(colW * .078, (y1 - y0 - 24) / (Math.ceil(T.max / 5) * 2.3), 16);
      return { W, H, n, rand, colW, kopfH, knopfH, y0, y1, r: r0, d: r0 * 2.3 };
    }
    T.lage = function (i, k) {
      const x = G.rand + i * G.colW + G.colW / 2, zeile = Math.floor(k / 5), sp = k % 5;
      return [x + (sp - 2) * G.d, G.y0 + 16 + G.r + zeile * G.d];
    };
    T.zeichne = function () {
      G = mass();
      svg.setAttribute("viewBox", `0 0 ${G.W} ${G.H}`);
      svg.innerHTML = "";
      const g = AP.el("g", {}, svg);
      for (let i = 0; i < G.n; i++) {
        const x = G.rand + i * G.colW, voll = T.zahl[i] >= T.basis;
        AP.el("rect", { x, y: G.y0, width: G.colW, height: G.y1 - G.y0, fill: voll ? AP.hell(T.farbe, 14) : "#fff",
          stroke: voll ? T.farbe : "#24211C", "stroke-width": voll ? 3 : 1.5 }, g);
        AP.el("rect", { x, y: G.rand, width: G.colW, height: G.kopfH, fill: AP.hell(T.farbe, 8), stroke: "#24211C", "stroke-width": 1.5 }, g);
        const e = T.exp(i), kt = AP.el("text", { x: x + G.colW / 2, y: G.rand + G.kopfH * .44, class: "sw-kopf" }, g);
        kt.textContent = e === 0 ? "1" : String(T.basis);
        if (e >= 2) { const h = AP.el("tspan", { "baseline-shift": "super", "font-size": "70%" }, kt); h.textContent = e; }
        if (e >= 2) {
          const kw = AP.el("text", { x: x + G.colW / 2, y: G.rand + G.kopfH * .82, class: "sw-kopfwert" }, g);
          kw.textContent = "= " + Math.pow(T.basis, e).toLocaleString("de-CH");
        }
        const z = T.zahl[i] - (flug && flug.von === i ? flug.weg : 0);
        for (let k = 0; k < z; k++) { const [px, py] = T.lage(i, k); AP.el("circle", { cx: px, cy: py, r: G.r, class: "sw-pl" }, g); }
        if (T.zahl[i] > T.max) {
          const t = AP.el("text", { x: x + G.colW / 2, y: G.y1 - 10, class: "sw-viel" }, g); t.textContent = T.zahl[i];
        }
        if (T.knoepfe) knoepfe(i, x, g);
      }
      if (flug) for (const f of flug.teile) {
        const s = flug.s, ein = (a, b) => a + (b - a) * s;
        AP.el("circle", { cx: ein(f[0], f[2]), cy: ein(f[1], f[3]), r: G.r, class: "sw-pl flieg", fill: T.farbe, opacity: flug.blass ? 1 - .6 * s : 1 }, g);
      }
    };
    function knoepfe(i, x, g) {
      const y = G.y1 + 8, h = G.knopfH, w = (G.colW - 10) / 2, schmal = G.colW < 118;
      const kn = (bx, ok, txt, art) => {
        const k = AP.el("g", { class: "sw-knopf" + (ok ? "" : " aus"), "data-art": art, "data-i": i, role: "button",
          "aria-label": art === "b" ? "bündeln" : "entbündeln" }, g);
        AP.el("rect", { x: bx, y, width: w, height: h, rx: 7 }, k);
        const t = AP.el("text", { x: bx + w / 2, y: y + h / 2 }, k); t.textContent = txt;
      };
      kn(x + 4, i > 0 && T.zahl[i] >= T.basis && !T.laeuft, schmal ? "←" : "← bündeln", "b");
      kn(x + 6 + w, i < G.n - 1 && T.zahl[i] >= 1 && !T.laeuft, schmal ? "→" : "entb. →", "e");
    }
    function fliege(teile, von, weg, blass, dauer) {
      return new Promise((fertig) => {
        if (AP.still || document.hidden || dauer <= 0) { fertig(); return; }   
        T.laeuft = true; flug = { teile, von, weg, blass, s: 0 };
        const t0 = performance.now();
        const schritt = (t) => {
          const s = Math.min(1, (t - t0) / dauer); flug.s = s < .5 ? 2 * s * s : 1 - 2 * (1 - s) * (1 - s);
          T.zeichne();
          if (s < 1 && !aus) requestAnimationFrame(schritt); else ende();
        };
        let aus = false;
        const ende = () => { if (aus) return; aus = true; flug = null; T.laeuft = false; fertig(); };
        setTimeout(ende, dauer + 250);
        requestAnimationFrame(schritt);
      });
    }
    T.buendeln = async function (i, dauer = 650) {
      if (T.laeuft || i <= 0 || T.zahl[i] < T.basis) return false;
      if (!G) G = mass();
      const c = T.zahl[i], ziel = T.lage(i - 1, Math.min(T.zahl[i - 1], T.max - 1));
      const teile = [];
      for (let k = c - T.basis; k < c; k++) { const p = T.lage(i, Math.min(k, T.max - 1)); teile.push([p[0], p[1], ziel[0], ziel[1]]); }
      await fliege(teile, i, T.basis, true, dauer);
      T.zahl[i] -= T.basis; T.zahl[i - 1] += 1; T.zeichne();
      opt.neu && opt.neu("b", i);
      return true;
    };
    T.entbuendeln = async function (i, dauer = 650) {
      if (T.laeuft || i >= T.stellen - 1 || T.zahl[i] < 1) return false;
      if (!G) G = mass();
      const p = T.lage(i, Math.min(T.zahl[i] - 1, T.max - 1)), c2 = T.zahl[i + 1], teile = [];
      for (let k = 0; k < T.basis; k++) { const q = T.lage(i + 1, Math.min(c2 + k, T.max - 1)); teile.push([p[0], p[1], q[0], q[1]]); }
      await fliege(teile, i, 1, false, dauer);
      T.zahl[i] -= 1; T.zahl[i + 1] += T.basis; T.zeichne();
      opt.neu && opt.neu("e", i);
      return true;
    };
    T.allesBuendeln = async function (dauer) {
      for (let i = T.stellen - 1; i > 0; i--) while (T.zahl[i] >= T.basis) await T.buendeln(i, dauer);
    };
    T.setzeWert = function (n) {
      for (let i = T.stellen - 1; i >= 0; i--) {
        if (i === 0) { T.zahl[0] = n; break; }
        T.zahl[i] = n % T.basis; n = Math.floor(n / T.basis);
      }
      T.zeichne();
    };
    svg.addEventListener("click", (e) => {
      const k = e.target.closest(".sw-knopf");
      if (!k || k.classList.contains("aus")) return;
      const i = +k.dataset.i;
      (k.dataset.art === "b" ? T.buendeln(i) : T.entbuendeln(i));
    });
    return T;
  };
})();
