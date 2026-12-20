
(function () {
  'use strict';
  var FARBEN = ['#2d2924', '#0065A9', '#A6083D', '#007D57'];
  function farbe_von(i) { return FARBEN[i] || FARBEN[0]; }
  var KARO = 24, RAND = 18, KOPF = 34;
  var KARTE_B = 124, KARTE_H = 62;   
  document.querySelectorAll('.notizleiste').forEach(einrichten);
  function einrichten(leiste) {
  var MODUL = leiste.dataset.modul || 'lars';
  var ORT = leiste.dataset.ort || document.title;
  var EIGEN = leiste.dataset.schluessel || location.pathname;   
  var SCHLUESSEL = 'lars-notiz-' + MODUL + '-' + EIGEN;
  var schirm = leiste.querySelector('.notizschirm');
  var rolle = leiste.querySelector('.notizrolle');
  var bogen = leiste.querySelector('.notizblatt');
  var blatt = leiste.querySelector('canvas.notizstriche');
  var textlage = leiste.querySelector('.notiztexte');
  var kartenlage = leiste.querySelector('.notizkartenlage');
  var kb = KARTE_B, kh = KARTE_H;
  if (kartenlage && kartenlage.dataset.kartenmass) {
    var mm = kartenlage.dataset.kartenmass.split('x');
    kb = Number(mm[0]) || KARTE_B;
    kh = Number(mm[1]) || KARTE_H;
  }
  var stand = leiste.querySelector('.notizstand');
  var stift = blatt.getContext('2d');
  var zustand = { striche: [], texte: [], hoehe: 0 };
  var modus = 'schreiben';
  var farbe = 0;   
  var uhr = null;
  function einsammeln() {
    zustand.texte = [].slice.call(textlage.children).map(function (t) {
      var o = { x: parseFloat(t.dataset.ox), y: parseFloat(t.dataset.y),   
               text: t.textContent };
      if (Number(t.dataset.f)) o.f = Number(t.dataset.f);   
      return o;
    }).filter(function (t) { return t.text.trim(); });
    zustand.ort = ORT;
    kartenmerken();     
  }
  function ablegen() {
    einsammeln();
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(zustand)); return true; }
    catch (_) { return false; }
  }
  function merken() {
    clearTimeout(uhr);
    uhr = setTimeout(function () {
      if (!ablegen()) {
        stand.textContent = 'konnte nicht gemerkt werden — der Speicher '
                          + 'ist voll. Bitte laden Sie Ihre Blätter herunter.';
        stand.dataset.art = 'schlecht';
        return;
      }
    }, 400);
  }
  function laden() {
    try {
      var d = JSON.parse(localStorage.getItem(SCHLUESSEL) || 'null');
      if (d && d.striche) zustand = d;
    } catch (_) {}
    (zustand.texte || []).forEach(function (t) { textkasten(t.x, t.y, t.text, t.f); });
  }
  function sicht() { return rolle.getBoundingClientRect(); }
  function bogenhoehe(neu) {
    zustand.hoehe = Math.max(zustand.hoehe || 0, neu || 0);
    bogen.style.height = zustand.hoehe + 'px';
    seitenmass();
  }
  function seitenmass() {
    var h = seitenhoehe();
    if (h > 200) bogen.style.setProperty('--notiz-seite', h + 'px');
  }
  if (window.ResizeObserver) {
    new ResizeObserver(seitenmass).observe(rolle);
  } else {
    window.addEventListener('resize', seitenmass);
  }
  function seitenhoehe() {
    return Math.round((sicht().width || 800) * 297 / 210);
  }
  function nachwachsen(bis) {
    var h = seitenhoehe();
    if (bis > zustand.hoehe - 500) bogenhoehe(Math.ceil((bis + 500) / h) * h);
  }
  function neuzeichnen() {
    var b = sicht();
    var dpr = window.devicePixelRatio || 1;
    blatt.width = Math.max(1, Math.round(b.width * dpr));
    blatt.height = Math.max(1, Math.round(b.height * dpr));
    var oben = rolle.scrollTop;
    stift.setTransform(dpr, 0, 0, dpr, 0, 0);
    stift.clearRect(0, 0, b.width, b.height);
    stift.translate(0, -oben);
    stift.lineCap = 'round';
    stift.lineJoin = 'round';
    stift.lineWidth = 2;
    stift.strokeStyle = '#2d2924';
    var unten = oben + b.height;
    (zustand.striche || []).forEach(function (s) {
      if (s.length < 2) return;
      var hoch = s[0][1], tief = s[0][1];
      for (var k = 1; k < s.length; k++) {
        if (s[k][1] < hoch) hoch = s[k][1];
        if (s[k][1] > tief) tief = s[k][1];
      }
      if (tief < oben - 4 || hoch > unten + 4) return;
      stift.strokeStyle = farbe_von(s[0][2]);   
      stift.beginPath();
      stift.moveTo(s[0][0], s[0][1]);
      for (var i = 1; i < s.length; i++) stift.lineTo(s[i][0], s[i][1]);
      stift.stroke();
    });
    kaesten_richten();
  }
  function punkt(e) {
    var r = sicht();
    return [Math.round((e.clientX - r.left) * 10) / 10,
            Math.round((e.clientY - r.top + rolle.scrollTop) * 10) / 10];
  }
  var stiftgesehen = false;
  function handballen(e) {
    return stiftgesehen && e.pointerType === 'touch';
  }
  function stift_merken(e) {
    if (e.pointerType !== 'pen' || stiftgesehen) return;
    stiftgesehen = true;
    rolle.dataset.stift = 'ja';
  }
  function auswahl_loesen() {
    var s = window.getSelection && window.getSelection();
    if (s && !s.isCollapsed) { try { s.removeAllRanges(); } catch (_) {} }
  }
  var RADIUS = 13;
  function nah_dran(s, px, py) {
    for (var i = 1; i < s.length; i++) {
      var ax = s[i - 1][0], ay = s[i - 1][1];
      var bx = s[i][0], by = s[i][1];
      var dx = bx - ax, dy = by - ay;
      var laenge = dx * dx + dy * dy;
      var t = laenge ? ((px - ax) * dx + (py - ay) * dy) / laenge : 0;
      t = t < 0 ? 0 : (t > 1 ? 1 : t);
      var ex = px - (ax + t * dx), ey = py - (ay + t * dy);
      if (ex * ex + ey * ey <= RADIUS * RADIUS) return true;
    }
    return s.length === 1
        && (px - s[0][0]) * (px - s[0][0])
         + (py - s[0][1]) * (py - s[0][1]) <= RADIUS * RADIUS;
  }
  function radieren(p) {
    var vorher = zustand.striche.length;
    zustand.striche = zustand.striche.filter(function (s) {
      return !nah_dran(s, p[0], p[1]);
    });
    var kaesten = 0;
    [].slice.call(textlage.children).forEach(function (t) {
      var x = parseFloat(t.dataset.x), y = parseFloat(t.dataset.y);
      if (p[0] >= x - 4 && p[0] <= x + t.offsetWidth + 4
          && p[1] >= y - 4 && p[1] <= y + t.offsetHeight + 4) { t.remove(); kaesten++; }
    });
    if (zustand.striche.length === vorher && !kaesten) return;
    neuzeichnen();
    merken();
  }
  var malt = null, radiert = false;
  rolle.addEventListener('pointerdown', function (e) {
    stift_merken(e);
    if (handballen(e)) return;                       
    if (modus === 'radieren') {
      radiert = true;
      rolle.setPointerCapture(e.pointerId);
      radieren(punkt(e));
      e.preventDefault();
      return;
    }
    if (e.target.closest('.notiztext')) return;      
    auswahl_loesen();
    var zeichnen = e.pointerType === 'pen' || modus === 'schreiben';
    if (zeichnen) {
      malt = [punkt(e)];
      if (farbe) malt[0].push(farbe);              
      stift.strokeStyle = farbe_von(farbe);
      zustand.striche.push(malt);
      rolle.setPointerCapture(e.pointerId);
      e.preventDefault();
    } else {
      var p = punkt(e);
      textkasten(p[0], p[1], '', farbe).focus();
      e.preventDefault();
    }
  });
  rolle.addEventListener('pointermove', function (e) {
    if (radiert) { radieren(punkt(e)); return; }
    if (!malt) return;
    var p = punkt(e), v = malt[malt.length - 1];
    malt.push(p);
    var oben = rolle.scrollTop;
    stift.beginPath();
    stift.moveTo(v[0], v[1]);
    stift.lineTo(p[0], p[1]);
    stift.stroke();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) {
    rolle.addEventListener(t, function () {
      radiert = false;
      if (!malt) return;
      if (malt.length < 2) zustand.striche.pop();    
      else nachwachsen(Math.max.apply(null, malt.map(function (p) { return p[1]; })));
      malt = null;
      merken();
    });
  });
  rolle.addEventListener('scroll', function () {
    if (!malt) neuzeichnen();
  });
  var MINDEST = 150, LUFT = 14;
  function passend(t, x) {
    var breit = sicht().width || 600;
    var links = Math.max(0, Math.min(x, breit - MINDEST - LUFT));
    t.dataset.ox = x;
    t.dataset.x = links;
    t.style.left = links + 'px';
    t.style.maxWidth = Math.max(MINDEST, breit - links - LUFT) + 'px';
  }
  function kaesten_richten() {
    [].forEach.call(textlage.children, function (t) {
      passend(t, parseFloat(t.dataset.ox));
    });
  }
  function textkasten(x, y, wort, f) {
    var t = document.createElement('div');
    if (f) { t.dataset.f = f; t.style.color = farbe_von(f); }   
    t.className = 'notiztext';
    t.contentEditable = 'true';
    t.spellcheck = false;
    t.dataset.y = y;
    t.style.top = y + 'px';
    passend(t, x);
    t.textContent = wort || '';
    t.addEventListener('input', function () {
      nachwachsen(parseFloat(t.dataset.y) + t.getBoundingClientRect().height);
      merken();
    });
    t.addEventListener('blur', function () {
      if (!t.textContent.trim()) t.remove();
      merken();
    });
    textlage.appendChild(t);
    nachwachsen(y + 60);
    return t;
  }
  var ziehen = leiste.querySelector('.notizziehen');
  if (ziehen) {
    var start = null;
    ziehen.addEventListener('pointerdown', function (e) {
      start = [e.clientX, schirm.getBoundingClientRect().width];
      ziehen.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    ziehen.addEventListener('pointermove', function (e) {
      if (!start) return;
      breite(start[1] + (start[0] - e.clientX));
      neuzeichnen();
    });
    ['pointerup', 'pointercancel'].forEach(function (x) {
      ziehen.addEventListener(x, function () {
        if (!start) return;
        start = null;
        if (schirm.getBoundingClientRect().width < SCHWELLE) breite(SCHMAL);
        neuzeichnen();
      });
    });
  }
  var SCHMAL = 52, SCHWELLE = 140;
  var streifen = leiste.dataset.lage !== "block";
  function breite(px) {
    if (!streifen) return px;
    var deckel = window.innerWidth > 820
      ? window.innerWidth * 0.5
      : window.innerWidth * 0.94;
    var b = Math.min(deckel, Math.max(SCHMAL, px));
    leiste.style.setProperty('--notiz-breite', Math.round(b) + 'px');
    leiste.classList.toggle('schmal', b < SCHWELLE);
    leiste.classList.toggle('knapp', b < 510);
    return b;
  }
  breite(SCHMAL);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !e.target.closest('.notiztext')) {
      breite(SCHMAL);
      neuzeichnen();
    }
  });
  leiste.querySelectorAll('[data-modus]').forEach(function (k) {
    k.addEventListener('click', function () {
      modus = k.dataset.modus;
      leiste.querySelectorAll('[data-modus]').forEach(function (x) {
        x.setAttribute('aria-pressed', String(x === k));
      });
      rolle.dataset.modus = modus;
    });
  });
  var farbknopf = leiste.querySelector('.notizfarbe');
  var palette = leiste.querySelector('.notizpalette');
  function farbe_setzen(i) {
    farbe = i;
    if (farbknopf) farbknopf.style.setProperty('--tupfen', farbe_von(i));
    if (palette) palette.querySelectorAll('[data-farbe]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.farbe) === i));
    });
    var a = document.activeElement;
    if (a && textlage.contains(a) && a.classList.contains('notiztext')) {
      if (i) a.dataset.f = i; else delete a.dataset.f;
      a.style.color = i ? farbe_von(i) : '';
      merken();
    }
  }
  if (farbknopf && palette) {
    farbknopf.addEventListener('pointerdown', function (e) { e.preventDefault(); });
    farbknopf.addEventListener('click', function () {
      palette.hidden = !palette.hidden;
      farbknopf.setAttribute('aria-expanded', String(!palette.hidden));
    });
    palette.querySelectorAll('[data-farbe]').forEach(function (b) {
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); });
      b.addEventListener('click', function () {
        farbe_setzen(Number(b.dataset.farbe));
        palette.hidden = true;
        farbknopf.setAttribute('aria-expanded', 'false');
        if (modus === 'radieren') leiste.querySelector('[data-modus="schreiben"]').click();
      });
    });
    farbe_setzen(0);
  }
  var leeren = leiste.querySelector('.notizleeren');
  if (leeren) leeren.addEventListener('click', function () {
    if (!zustand.striche.length && !textlage.children.length) return;
    if (!window.confirm('Das ganze Blatt dieser Etappe leeren?')) return;
    zustand.striche = [];
    textlage.replaceChildren();
    zustand.hoehe = 0;
    bogenhoehe(seitenhoehe());
    neuzeichnen();
    merken();
  });
  var hilfeknopf = leiste.querySelector('.notizhilfe');
  var erklaerung = leiste.querySelector('.notizerklaerung');
  var mehrknopf = leiste.querySelector('.notizmehr');
  if (mehrknopf && hilfeknopf) {
    mehrknopf.addEventListener('click', function () {
      if (erklaerung && erklaerung.hidden) hilfeknopf.click();
      if (erklaerung) erklaerung.scrollIntoView({ block: 'nearest' });
    });
  }
  if (hilfeknopf && erklaerung) hilfeknopf.addEventListener('click', function () {
    var auf = erklaerung.hidden;
    erklaerung.hidden = !auf;
    hilfeknopf.setAttribute('aria-expanded', String(auf));
    requestAnimationFrame(neuzeichnen);
  });
  window.addEventListener('resize', function () {
    breite(schirm.getBoundingClientRect().width);
  });
  laden();
  bogenhoehe(zustand.hoehe || seitenhoehe());
  kartenlegen();
  if (window.ResizeObserver) {
    new ResizeObserver(function () {
      kaesten_richten();
      neuzeichnen();
    }).observe(rolle);
  } else {
    requestAnimationFrame(neuzeichnen);
  }
  function streuung(n, weite) {
    var x = Math.sin(n * 12.9898) * 43758.5453;
    return ((x - Math.floor(x)) - 0.5) * weite;
  }
  function kartenlegen() {
    if (!kartenlage) return;
    var breit = sicht().width || 700;
    var hoch = sicht().height || 560;
    var zahl = kartenlage.children.length;
    var haufen = Math.max(2 * (kb + 10), breit * 0.5);
    var spalten = Math.max(2, Math.floor((haufen - 16) / (kb + 10)));
    var reihen = Math.ceil(zahl / spalten);
    var schritt = Math.min(kh + 10, (hoch - 28) / Math.max(1, reihen));
    var spaltevon = null;
    if (kartenlage.dataset.vorsortiert) {
      spaltevon = {};
      var kapitel = [];
      [].forEach.call(kartenlage.children, function (k) {
        var kp = k.dataset.kapitel || '';
        if (!spaltevon[kp]) { spaltevon[kp] = []; kapitel.push(kp); }
        spaltevon[kp].push(k);
      });
      kapitel.sort(function (a, b) { return Number(a) - Number(b); });
      var koepfe = kartenlage.parentNode
                     .querySelector('.notizspaltenkoepfe');
      if (!koepfe) {
        koepfe = document.createElement('div');
        koepfe.className = 'notizspaltenkoepfe';
        kartenlage.parentNode.insertBefore(koepfe, kartenlage);
      }
      koepfe.textContent = '';
      var proBand = Math.max(1, Math.floor((breit - 24) / (kb + 12)));
      var bandhoehe = [], obenAb = [0];
      kapitel.forEach(function (kp, i) {
        var b = Math.floor(i / proBand);
        bandhoehe[b] = Math.max(bandhoehe[b] || 0, spaltevon[kp].length);
      });
      for (var b = 1; b < bandhoehe.length; b++) {
        obenAb[b] = obenAb[b - 1] + 34 + bandhoehe[b - 1] * (kh + 6) + 18;
      }
      kapitel.forEach(function (kp, i) {
        spaltevon[kp].sort(function (a, b2) {
          return streuung(Number(a.dataset.nr) + 7, 1000)
               - streuung(Number(b2.dataset.nr) + 7, 1000);
        });
        var band = Math.floor(i / proBand);
        var links = 16 + (i % proBand) * (kb + 12);
        var oben = obenAb[band] + 34;
        spaltevon[kp].forEach(function (k, j) {
          k._vx = links + streuung(Number(k.dataset.nr) + 3, 16);
          k._vy = oben + j * (kh + 5) + streuung(Number(k.dataset.nr) + 61, 9);
        });
        var kopf = document.createElement('span');
        kopf.className = 'notizspaltenkopf';
        kopf.textContent = 'Kap. ' + kp;
        kopf.style.left = links + 'px';
        kopf.style.top = (obenAb[band] + 8) + 'px';
        kopf.style.width = kb + 'px';
        koepfe.appendChild(kopf);
      });
    }
    [].forEach.call(kartenlage.children, function (k, n) {
      var wo = (zustand.karten || {})[k.dataset.nr];
      var x = wo && Number(wo.x), y = wo && Number(wo.y);
      if (!Number.isFinite(x) || !Number.isFinite(y)) {
        if (spaltevon) {
          x = k._vx; y = k._vy;
        } else {
          x = 20 + (n % spalten) * (kb + 10) + streuung(n, 26);
          y = 20 + Math.floor(n / spalten) * schritt + streuung(n + 99, 20);
        }
        x = Math.max(6, x);
        y = Math.max(6, y);
      }
      if (!k.style.transform) {
        k.style.transform = 'rotate(' + streuung(n + 41, 7).toFixed(1) + 'deg)';
      }
      k.style.left = Math.round(x) + 'px';
      k.style.top = Math.round(y) + 'px';
      k._x = Math.round(x);
      k._y = Math.round(y);
    });
  }
  function kartenmerken() {
    if (!kartenlage) return;
    zustand.karten = {};
    zustand.kartenmass = [kb, kh];
    [].forEach.call(kartenlage.children, function (k) {
      zustand.karten[k.dataset.nr] = {
        x: Math.round(k._x), y: Math.round(k._y),
        wort: k.textContent, farbe: k.dataset.farbe || "fach"
      };
    });
  }
  if (kartenlage) {
    var obenauf = 10;
    [].forEach.call(kartenlage.children, function (k) {
      var gx = 0, gy = 0;
      k.addEventListener('pointerdown', function (e) {
        k.setPointerCapture(e.pointerId);
        k.classList.add('gefasst');
        k.style.zIndex = ++obenauf;
        gx = e.clientX - k._x;
        gy = e.clientY - k._y;
        e.preventDefault();
        e.stopPropagation();          
      });
      k.addEventListener('pointermove', function (e) {
        if (!k.classList.contains('gefasst')) return;
        k._x = e.clientX - gx;
        k._y = e.clientY - gy;
        k.style.left = k._x + 'px';
        k.style.top = k._y + 'px';
      });
      ['pointerup', 'pointercancel'].forEach(function (x) {
        k.addEventListener(x, function () {
          if (!k.classList.contains('gefasst')) return;
          k.classList.remove('gefasst');
          nachwachsen(k._y + 80);
          kartenmerken();
          merken();
        });
      });
    });
  }
  function dieses(fuer_druck) {
    einsammeln();
    var m = ausmass(zustand, Math.round(sicht().width));
    return blattbild(zustand, ORT, m[0], m[1], fuer_druck);
  }
  var fenster = leiste.querySelector('.notizabgabe');
  var namenslabel = fenster && fenster.querySelector('.notizname');
  var namensfeld = namenslabel && namenslabel.querySelector('input');
  var mangel = fenster && fenster.querySelector('.notizmangel');
  var danach = fenster && fenster.querySelector('.notizdanach');
  var holen = fenster && fenster.querySelector('.notizholen');
  var wege = fenster ? fenster.querySelectorAll('input[name="notizweg"]') : [];
  var neuzeile = fenster && fenster.querySelector('.notizneu');
  var wiederreihe = fenster
    && fenster.querySelectorAll('.notizabgabeknoepfe')[1];
  var wieder = fenster && fenster.querySelector('.notizwieder');
  var weiter = fenster && fenster.querySelector('.notizweiter');
  function zweiterSchritt(zeigen) {
    if (neuzeile) neuzeile.hidden = !zeigen;
    if (wiederreihe) wiederreihe.hidden = !zeigen;
  }
  var umfang = 'kapitel';
  function kapitelmarke(pfad) {
    var m = String(pfad).match(/\/(lernweg|kapitel|station)-([0-9]+)\//);
    return m ? m[1] + '-' + m[2] : null;
  }
  var kapitelknopf = leiste.querySelector('.notizkapitel');
  var alleknopf = leiste.querySelector('.notizalle');
  var wasgesagt = fenster && fenster.querySelector('.was');
  function abgabefenster() {
    if (wasgesagt) {
      wasgesagt.innerHTML = (umfang === 'kapitel'
        ? '<b>Die Blätter dieses Kapitels</b>'
        : '<b>Alle Blätter dieses Moduls</b>')
        + ' — Notizen und Sortierung — kommen in eine Datei.';
    }
    fenster.hidden = false;
    danach.hidden = true;
    mangel.hidden = true;
    if (namenslabel) namenslabel.hidden = true;
    if (weiter) weiter.hidden = true;
    zweiterSchritt(false);
    for (var i = 0; i < wege.length; i++) wege[i].checked = false;
    if (holen) holen.focus();
  }
  if (kapitelknopf && window.ZV_SKRIPT) kapitelknopf.addEventListener('click', function () {
    if (schirm.getBoundingClientRect().width < 420) { breite(420); neuzeichnen(); }
    fenster.hidden = false;
    mangel.hidden = true;
    if (danach) danach.hidden = true;
    if (holen) holen.focus();
  });
  else if (kapitelknopf && fenster) kapitelknopf.addEventListener('click', function () {
    umfang = 'kapitel';
    abgabefenster();
  });
  if (alleknopf && fenster) alleknopf.addEventListener('click', function () {
    umfang = 'modul';
    abgabefenster();
  });
  var zurueck = fenster && fenster.querySelector('.notizzurueck');
  if (zurueck) zurueck.addEventListener('click', function () {
    fenster.hidden = true;
  });
  if (holen) holen.addEventListener('click', function () {
    mangel.hidden = true;
    einpacken('', false);
  });
  for (var i = 0; i < wege.length; i++) {
    wege[i].addEventListener('change', function () {
      var komp = this.value === 'komp';
      if (namenslabel) namenslabel.hidden = !komp;
      zweiterSchritt(komp);
      if (weiter) weiter.hidden = false;
      mangel.hidden = true;
      if (komp && namensfeld) namensfeld.focus();
    });
  }
  if (wieder) wieder.addEventListener('click', function () {
    var name = (namensfeld && namensfeld.value || '').trim();
    if (!name) {
      mangel.hidden = false;
      if (namensfeld) namensfeld.focus();
      return;
    }
    mangel.hidden = true;
    einpacken(name, true);
  });
  function einpacken(name, kompensation) {
    merken();
    var vorsatz = 'lars-notiz-' + MODUL + '-';
    var blaetter = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k.indexOf(vorsatz) !== 0) continue;
      var d;
      try { d = JSON.parse(localStorage.getItem(k)); } catch (_) { continue; }
      if (!d) continue;
      if (!(d.striche || []).length && !(d.texte || []).length) continue;
      var pfad = k.slice(vorsatz.length);
      if (umfang === 'kapitel') {
        var hier = kapitelmarke(location.pathname);
        if (hier && kapitelmarke(pfad) !== hier) continue;
      }
      blaetter.push({ pfad: pfad, daten: d });
    }
    if (window.ZV_SKRIPT) return skriptPacken(blaetter);   
    if (!blaetter.length) {
      mangel.textContent = 'Es ist noch nichts notiert oder sortiert.';
      mangel.hidden = false;
      return;
    }
    blaetter.sort(function (a, b) { return a.pfad.localeCompare(b.pfad, 'de'); });
    var breite = Math.round(sicht().width) || 900;
    var wieviele = blaetter.length === 1 ? 'ein Blatt'
                                         : blaetter.length + ' Blätter';
    holen.disabled = true;
    if (wieder) wieder.disabled = true;
    stand.textContent = 'packe ' + wieviele + ' …';
    var titel = document.createElement('canvas');
    titel.width = A4.b; titel.height = A4.h;
    (function (g) {
      g.fillStyle = '#fff'; g.fillRect(0, 0, A4.b, A4.h);
      g.fillStyle = '#1c1c1c';
      g.font = '72px "Patrick Hand", system-ui, sans-serif';
      g.fillText('Meine Notizen', 90, 420);
      g.font = '42px "Patrick Hand", system-ui, sans-serif';
      g.fillStyle = '#6b6b6b';
      g.fillText(MODUL, 90, 500);
      var z = 560;
      if (name) { g.fillText(name, 90, z); z += 60; }
      var kap = [];
      blaetter.forEach(function (x) {
        var m2 = String(x.daten.ort || '').match(/^([^·—]+)/);
        var w = m2 ? m2[1].trim() : '';
        if (w && kap.indexOf(w) < 0) kap.push(w);
      });
      kap.sort(function (a, b) {
        var za = parseInt((a.match(/\d+/) || [0])[0], 10);
        var zb = parseInt((b.match(/\d+/) || [0])[0], 10);
        return za - zb;
      });
      var schritt = kap.length > 8 ? 40 : 52;
      if (kap.length > 8) g.font = '32px "Patrick Hand", system-ui, sans-serif';
      kap.forEach(function (w) { g.fillText(w, 90, z); z += schritt; });
      if (kap.length > 8) g.font = '42px "Patrick Hand", system-ui, sans-serif';
      z += 8;
      g.fillText(blaetter.length + (blaetter.length === 1
                 ? ' Blatt' : ' Blätter'), 90, z); z += 60;
      g.fillText(new Date().toLocaleDateString('de-CH'), 90, z); z += 80;
      if (kompensation) {
        g.fillStyle = '#A6083D';
        g.fillText('als Kompensation eingereicht', 90, z);
      }
    })(titel.getContext('2d'));
    var seiten = [titel];
    blaetter.forEach(function (b) {
      var m = ausmass(b.daten, breite);
      var c = (b.pfad === EIGEN)   
        ? dieses(true)
        : blattbild(b.daten, b.daten.ort || b.pfad, m[0], m[1], true);
      var ort = String(b.daten.ort || b.pfad);
      var stueck = ort.split(' — ');
      var kopf = stueck.length > 1 ? stueck.slice(1).join(' — ') : ort;
      var unter = stueck.length > 1 ? stueck[0] : '';
      seiten = seiten.concat(seiten_fuer(kopf, unter, c));
    });
    Promise.all(seiten.map(jpeg)).then(function (bilder) {
      herunterladen(pdf(bilder),
                    'Notizen-' + MODUL
                    + (name ? '-' + dateiname(name) : '') + '.pdf');
      stand.textContent = seiten.length + ' Seiten';
      holen.disabled = false;
      if (wieder) wieder.disabled = false;
      danach.hidden = false;
    });
  }
  function skriptPacken(blaetter) {
    var Z = window.ZV_SKRIPT;
    var gewaehlt = function (name) {
      return [].slice.call(fenster.querySelectorAll('input[name="' + name + '"]:checked'))
        .map(function (x) { return x.value; });
    };
    var etappen = gewaehlt('etappe').map(Number), teil = gewaehlt('teil');
    var mitFuehrer = teil.indexOf('fuehrer') >= 0, mitNotizen = teil.indexOf('notizen') >= 0,
        mitLoesungen = teil.indexOf('loesungen') >= 0;
    var breite = Math.max(Math.round(sicht().width) || 0, 900);
    var blattVon = {}, seitenNotiz = {};
    blaetter.forEach(function (b) {
      var e = Z.blatt[b.pfad];
      if (e != null) blattVon[e] = b;
      var m = /^seite-(\d+)$/.exec(b.pfad);        
      if (m) (seitenNotiz[Number(m[1]) - 1] = seitenNotiz[Number(m[1]) - 1] || []).push(b);
      var ts = Z.teilseite && Z.teilseite[b.pfad];   
      if (ts != null) (seitenNotiz[ts] = seitenNotiz[ts] || []).push(b);
    });
    var ohneLeere = teil.indexOf('ohneleere') >= 0;
    var seiteGehoert = function (i) {
      if (i === 0) return etappen.length > 0;          
      return etappen.some(function (e) { return (Z.etappen[e] || []).indexOf(i) >= 0; });
    };
    var teile = [];
    Z.seiten.forEach(function (url, i) {
      var sn = (seitenNotiz[i] || []).filter(function (b) {
        if (b.pfad === EIGEN) { einsammeln(); b.daten = zustand; }
        return (b.daten.striche || []).length || (b.daten.texte || []).length;
      });
      var hatNotiz = mitNotizen && sn.length;
      if (mitFuehrer && seiteGehoert(i) && hatNotiz) {
        var nbs = sn.map(function (b) {
          var mm = ausmass(b.daten, 560), ort = String(b.daten.ort || ''), st = ort.split(' — ');
          return { bild: blattbild(b.daten, '', mm[0], mm[1], true),
                   titel: /^seite-/.test(b.pfad) ? 'meine Notiz zu Seite ' + (i + 1) : (st[1] || 'meine Notiz') };
        });
        teile.push(seitenbild(url).then(function (c) { return querblatt(c, nbs); }));
      } else if (mitFuehrer && seiteGehoert(i) && !(ohneLeere && mitNotizen)) teile.push(seitenbild(url));
      etappen.forEach(function (e) {
        var s = Z.etappen[e] || [];
        if (s[s.length - 1] !== i) return;           
        var b = blattVon[e];
        if (mitNotizen && b) {
          if (b.pfad === EIGEN) { einsammeln(); b.daten = zustand; }   
          if ((b.daten.striche || []).length || (b.daten.texte || []).length) {
            var m = ausmass(b.daten, breite);
            var c = blattbild(b.daten, b.daten.ort || b.pfad, m[0], m[1], true);
            var ort = String(b.daten.ort || b.pfad), st = ort.split(' — ');
            seiten_fuer(st.length > 1 ? st.slice(1).join(' — ') : ort,
                        (st.length > 1 ? st[0] + ' · ' : '') + 'meine Notizen', c)
              .forEach(function (x) { teile.push(x); });
          }
        }
        if (mitLoesungen) (Z.loesungen[e] || []).forEach(function (u) { teile.push(seitenbild(u)); });
      });
    });
    if (!teile.length) {
      mangel.textContent = !etappen.length || !teil.length
        ? 'Bitte wählen Sie mindestens eine Etappe und einen Inhalt.'
        : 'Zu dieser Auswahl gibt es noch nichts: Die gewählten Etappen haben keine Notizen.';
      mangel.hidden = false;
      return;
    }
    mangel.hidden = true;
    if (holen) holen.disabled = true;
    stand.textContent = 'packe das Skript …';
    Promise.all(teile).then(function (cs) { return Promise.all(cs.map(jpeg)); })
      .then(function (bilder) {
        herunterladen(pdf(bilder), Z.datei);
        stand.textContent = bilder.length + ' Seiten';
        if (holen) holen.disabled = false;
        fenster.hidden = true;
      }, function () {
        stand.textContent = 'Das Skript liess sich nicht laden.';
        if (holen) holen.disabled = false;
      });
  }
  }   
  function ausCss(name, ersatz) {
    var w = getComputedStyle(document.documentElement)
              .getPropertyValue(name).trim();
    return w || ersatz;
  }
  function kartenfarbe(f) { return ausCss('--kk-' + f, '#f2ede4'); }
  function kartenrand(f) { return ausCss('--' + f, '#8a8378'); }
  function rundeck(s, x, y, b, h, r) {
    s.beginPath();
    s.moveTo(x + r, y);
    s.arcTo(x + b, y, x + b, y + h, r);
    s.arcTo(x + b, y + h, x, y + h, r);
    s.arcTo(x, y + h, x, y, r);
    s.arcTo(x, y, x + b, y, r);
    s.closePath();
  }
  function mittig(s, text, mx, my, breit, zeilenhoehe) {
    var zeilen = [], zeile = '';
    text.split(/\s+/).forEach(function (w) {
      var neu = zeile ? zeile + ' ' + w : w;
      if (s.measureText(neu).width > breit && zeile) {
        zeilen.push(zeile);
        zeile = w;
      } else zeile = neu;
    });
    if (zeile) zeilen.push(zeile);
    var oben = my - (zeilen.length - 1) * zeilenhoehe / 2 + 5;
    var vorher = s.textAlign;
    s.textAlign = 'center';
    zeilen.forEach(function (z, i) { s.fillText(z, mx, oben + i * zeilenhoehe); });
    s.textAlign = vorher;
  }
  function umbrechen(s, text, x, y, breit, zeilenhoehe) {
    var zeile = '', hoch = y;
    text.split(/\s+/).forEach(function (w) {
      var neu = zeile ? zeile + ' ' + w : w;
      if (s.measureText(neu).width > breit && zeile) {
        s.fillText(zeile, x, hoch);
        hoch += zeilenhoehe;
        zeile = w;
      } else zeile = neu;
    });
    if (zeile) s.fillText(zeile, x, hoch);
  }
  function blattbild(daten, ort, breite, hoehe, fuer_druck) {
    var f = 2;
    var c = document.createElement('canvas');
    c.width = breite * f;
    c.height = (hoehe + KOPF) * f;
    var s = c.getContext('2d');
    s.setTransform(f, 0, 0, f, 0, 0);
    s.fillStyle = fuer_druck ? '#ffffff' : '#fffdf7';
    s.fillRect(0, 0, breite, hoehe + KOPF);
    if (!fuer_druck) {
      s.fillStyle = '#6b6355';
      s.font = '13px "Iowan Old Style", Georgia, serif';
      s.fillText(ort, RAND, 22);
      s.strokeStyle = '#e3dccb';
      s.lineWidth = 1;
      s.beginPath();
      s.moveTo(0, KOPF - 0.5); s.lineTo(breite, KOPF - 0.5);
      s.stroke();
    }
    s.save();
    s.translate(0, fuer_druck ? 0 : KOPF);
    s.strokeStyle = fuer_druck ? 'rgba(0,0,0,0)' : '#e8e0cc';
    s.lineWidth = 1;
    s.beginPath();
    for (var x = KARO; x < breite; x += KARO) { s.moveTo(x + 0.5, 0); s.lineTo(x + 0.5, hoehe); }
    for (var y = KARO; y < hoehe; y += KARO) { s.moveTo(0, y + 0.5); s.lineTo(breite, y + 0.5); }
    s.stroke();
    s.strokeStyle = '#2d2924';
    s.lineWidth = 2;
    s.lineCap = 'round';
    s.lineJoin = 'round';
    (daten.striche || []).forEach(function (st) {
      if (st.length < 2) return;
      s.strokeStyle = farbe_von(st[0][2]);   
      s.beginPath();
      s.moveTo(st[0][0], st[0][1]);
      for (var i = 1; i < st.length; i++) s.lineTo(st[i][0], st[i][1]);
      s.stroke();
    });
    var mb = (daten.kartenmass || [KARTE_B, KARTE_H])[0] || KARTE_B;
    var mh = (daten.kartenmass || [KARTE_B, KARTE_H])[1] || KARTE_H;
    var schrift = Math.max(8, Math.round(mh * 0.202 * 10) / 10);
    Object.keys(daten.karten || {}).forEach(function (n) {
      var k = daten.karten[n];
      s.fillStyle = kartenfarbe(k.farbe);
      s.strokeStyle = kartenrand(k.farbe);
      s.lineWidth = 1.2;
      rundeck(s, k.x, k.y, mb, mh, Math.min(9, mh / 7));
      s.fill();
      s.stroke();
      s.fillStyle = '#2d2924';
      s.font = schrift + 'px "Patrick Hand", "Bradley Hand", cursive';
      mittig(s, k.wort || '', k.x + mb / 2, k.y + mh / 2,
             mb - 10, schrift + .5);
    });
    s.fillStyle = '#2d2924';
    var tl = document.querySelector('.notiztexte');
    s.font = '15px ' + (tl ? getComputedStyle(tl).fontFamily : '"Iowan Old Style", Georgia, serif');
    (daten.texte || []).forEach(function (t) {
      s.fillStyle = farbe_von(t.f);   
      var rest = breite - t.x - RAND;
      var zeile = '', hoch = t.y + 14;
      t.text.split(/\s+/).forEach(function (w) {
        var neu = zeile ? zeile + ' ' + w : w;
        if (s.measureText(neu).width > rest && zeile) {
          s.fillText(zeile, t.x, hoch);
          hoch += 19;
          zeile = w;
        } else zeile = neu;
      });
      if (zeile) s.fillText(zeile, t.x, hoch);
    });
    s.restore();
    return c;
  }
  function ausmass(daten, mindestbreite) {
    var rechts = mindestbreite || 0, tief = 240;
    (daten.striche || []).forEach(function (s) {
      s.forEach(function (pkt) {
        if (pkt[0] > rechts) rechts = pkt[0];
        if (pkt[1] > tief) tief = pkt[1];
      });
    });
    (daten.texte || []).forEach(function (x) {
      if (x.x + 260 > rechts) rechts = x.x + 260;
      if (x.y + 60 > tief) tief = x.y + 60;
    });
    Object.keys(daten.karten || {}).forEach(function (n) {
      var k = daten.karten[n];
      var _b = (daten.kartenmass || [KARTE_B])[0] || KARTE_B;
      if (k.x + _b > rechts) rechts = k.x + _b;
      var _h = (daten.kartenmass || [0, KARTE_H])[1] || KARTE_H;
      if (k.y + _h > tief) tief = k.y + _h;
    });
    return [Math.ceil(rechts + RAND), Math.ceil(tief + RAND)];
  }
  function dateiname(ort) {
    return (ort || 'notiz')
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'notiz';
  }
  var A4 = { b: 1240, h: 1754 };   
  function seitenbild(url) {
    return new Promise(function (ok, nein) {
      var im = new Image();
      im.onload = function () {
        var c = document.createElement('canvas');
        c.width = A4.b; c.height = A4.h;
        var g = c.getContext('2d');
        g.fillStyle = '#fff'; g.fillRect(0, 0, A4.b, A4.h);
        g.drawImage(im, 0, 0, A4.b, A4.h);
        ok(c);
      };
      im.onerror = nein;
      im.src = url;
    });
  }
  function querblatt(seite, notizen) {
    var c = document.createElement('canvas');
    c.width = 2 * A4.b; c.height = A4.h;
    var g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(seite, 0, 0, A4.b, A4.h);
    g.strokeStyle = '#e0ddd8'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(A4.b + 1, 60); g.lineTo(A4.b + 1, A4.h - 60); g.stroke();
    var x0 = A4.b + 80, w = A4.b - 160, oben = 70, kopf = 70, luft = 40;
    var platz = A4.h - oben - 70 - notizen.length * kopf - (notizen.length - 1) * luft;
    var summe = notizen.reduce(function (a, n) { return a + n.bild.height; }, 0);
    var breit = notizen.reduce(function (a, n) { return Math.max(a, n.bild.width); }, 1);
    var f = Math.min(w / breit, platz / summe, 1.6);
    var y = oben;
    notizen.forEach(function (n) {
      g.fillStyle = '#1c1c1c';
      g.font = '40px "RikeHand Black", "Patrick Hand", system-ui, sans-serif';
      g.fillText(n.titel, x0, y + 46);
      y += kopf;
      g.drawImage(n.bild, x0, y, n.bild.width * f, n.bild.height * f);
      y += n.bild.height * f + luft;
    });
    return c;
  }
  function jpeg(c) {
    return new Promise(function (fertig) {
      c.toBlob(function (b) {
        b.arrayBuffer().then(function (p) {
          var d = new Uint8Array(p);
          d.b = c.width; d.h = c.height;   
          fertig(d);
        });
      }, 'image/jpeg', 0.86);
    });
  }
  var UEBERLAPP = 0;
  function seiten_fuer(kopf, unter, bild) {
    var rand = 90;
    var pb = A4.b - 2 * rand;
    var grund = bild && bild.width ? pb / bild.width : 1;
    var seiten = [], teil = 0, gelesen = 0;
    do {
      var f = grund;
      var c = document.createElement('canvas');
      c.width = A4.b; c.height = A4.h;
      var g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, A4.b, A4.h);
      var y = rand + 30;
      if (kopf) {
        g.fillStyle = '#1c1c1c';
        g.font = '46px "Patrick Hand", system-ui, sans-serif';
        g.fillText(kopf + (teil ? '  (Fortsetzung)' : ''), rand, y);
        y += 24;
      }
      if (unter && !teil) {
        g.fillStyle = '#6b6b6b';
        g.font = '30px "Patrick Hand", system-ui, sans-serif';
        g.fillText(unter, rand, y + 24); y += 52;
      }
      if (kopf || unter) {
        y += 18;
        g.strokeStyle = '#e0ddd8'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(rand, y); g.lineTo(A4.b - rand, y); g.stroke();
        y += 30;
      }
      var platz = A4.h - y - rand;
      if (bild && bild.width) {
        var passt = Math.round(platz / f);
        var rest = bild.height - gelesen;
        if (rest > passt && rest <= passt * 1.12) {
          f = platz / rest;
          passt = rest;
        }
        var nimm = Math.min(passt, rest);
        g.drawImage(bild, 0, gelesen, bild.width, nimm,
                    rand, y, Math.round(bild.width * f),
                    Math.round(nimm * f));
        gelesen += nimm;
        if (gelesen < bild.height) gelesen -= Math.round(UEBERLAPP / f);
      }
      seiten.push(c);
      teil += 1;
    } while (bild && gelesen < bild.height && teil < 30);
    return seiten;
  }
  function pdf(bilder) {
    var teile = [], laenge = 0, versatz = [];
    function schreiben(s) {
      var d = (typeof s === 'string') ? new TextEncoder().encode(s) : s;
      teile.push(d); laenge += d.length;
    }
    function objekt(n, txt) { versatz[n] = laenge; schreiben(n + ' 0 obj\n' + txt + '\nendobj\n'); }
    schreiben('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    var n = bilder.length;
    var seitenIds = [];
    for (var i = 0; i < n; i++) seitenIds.push(3 + i * 3);
    objekt(1, '<< /Type /Catalog /Pages 2 0 R >>');
    objekt(2, '<< /Type /Pages /Count ' + n + ' /Kids ['
              + seitenIds.map(function (x) { return x + ' 0 R'; }).join(' ') + '] >>');
    for (var j = 0; j < n; j++) {
      var pid = 3 + j * 3, iid = pid + 1, cid = pid + 2;
      var bb = bilder[j].b || A4.b, bh = bilder[j].h || A4.h, quer = bb > bh;
      var pw = quer ? 1191 : 595, ph = 842;
      objekt(pid, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] '
                  + '/Resources << /XObject << /Bild ' + iid + ' 0 R >> >> '
                  + '/Contents ' + cid + ' 0 R >>');
      versatz[iid] = laenge;
      schreiben(iid + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width '
                + bb + ' /Height ' + bh
                + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 '
                + '/Filter /DCTDecode /Length ' + bilder[j].length + ' >>\nstream\n');
      schreiben(bilder[j]);
      schreiben('\nendstream\nendobj\n');
      var inhalt = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Bild Do Q';
      objekt(cid, '<< /Length ' + inhalt.length + ' >>\nstream\n' + inhalt + '\nendstream');
    }
    var xref = laenge, zahl = 3 + n * 3;
    var z = 'xref\n0 ' + zahl + '\n0000000000 65535 f \n';
    for (var k = 1; k < zahl; k++) {
      z += String(versatz[k] || 0).padStart(10, '0') + ' 00000 n \n';
    }
    z += 'trailer\n<< /Size ' + zahl + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
    schreiben(z);
    return new Blob(teile, { type: 'application/pdf' });
  }
  function herunterladen(daten, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(daten);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  var PRUEFTAFEL = (function () {
    var t = new Uint32Array(256);
    for (var i = 0; i < 256; i++) {
      var c = i;
      for (var j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();
  function pruefsumme(u8) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < u8.length; i++) c = PRUEFTAFEL[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function paket(dateien) {
    var teile = [], verzeichnis = [], versatz = 0;
    var schrift = new TextEncoder();
    dateien.forEach(function (d) {
      var name = schrift.encode(d.name);
      var summe = pruefsumme(d.daten);
      var kopf = new DataView(new ArrayBuffer(30));
      kopf.setUint32(0, 0x04034b50, true);
      kopf.setUint16(4, 20, true);
      kopf.setUint32(14, summe, true);
      kopf.setUint32(18, d.daten.length, true);
      kopf.setUint32(22, d.daten.length, true);
      kopf.setUint16(26, name.length, true);
      teile.push(new Uint8Array(kopf.buffer), name, d.daten);
      var eintrag = new DataView(new ArrayBuffer(46));
      eintrag.setUint32(0, 0x02014b50, true);
      eintrag.setUint16(4, 20, true);
      eintrag.setUint16(6, 20, true);
      eintrag.setUint32(16, summe, true);
      eintrag.setUint32(20, d.daten.length, true);
      eintrag.setUint32(24, d.daten.length, true);
      eintrag.setUint16(28, name.length, true);
      eintrag.setUint32(42, versatz, true);
      verzeichnis.push(new Uint8Array(eintrag.buffer), name);
      versatz += 30 + name.length + d.daten.length;
    });
    var laenge = verzeichnis.reduce(function (s, t) { return s + t.length; }, 0);
    var schluss = new DataView(new ArrayBuffer(22));
    schluss.setUint32(0, 0x06054b50, true);
    schluss.setUint16(8, dateien.length, true);
    schluss.setUint16(10, dateien.length, true);
    schluss.setUint32(12, laenge, true);
    schluss.setUint32(16, versatz, true);
    return new Blob(teile.concat(verzeichnis, [new Uint8Array(schluss.buffer)]),
                    { type: 'application/zip' });
  }
  function zvDaten(modul, pfad) {
    try {
      var d = JSON.parse(localStorage.getItem('lars-notiz-' + modul + '-' + pfad) || 'null');
      return d && ((d.striche || []).length || (d.texte || []).length) ? d : null;
    } catch (_) { return null; }
  }
  window.ZV_NOTIZMASS = function (modul, pfad) {
    var d = zvDaten(modul, pfad);
    return d ? ausmass(d, 0) : null;
  };
  window.ZV_NOTIZBILD = function (modul, pfad, breite) {
    var d = zvDaten(modul, pfad);
    if (!d) return null;
    var m = ausmass(d, breite || 0);
    return { bild: blattbild(d, '', m[0], m[1], true), b: m[0], h: m[1] };
  };
})();
