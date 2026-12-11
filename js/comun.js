/* =========================================================
   comun.js — Utilidades compartidas:
   - Puente entre la voz (js/voz.js) y el mundo 3D: SIN globos
     ni subtítulos. Cuando alguien habla, la cámara lo enfoca,
     se ilumina, rebota y mueve la boca (o el pico).
   - Botones HTML grandes, huellitas de progreso, sesiones de
     tiempo, celebración y tarjeta de reto para casa.
   ========================================================= */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  PW.$ = $;
  PW.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  PW.html = function (h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };

  /* ---------------- Sesiones: tiempos que se cancelan al salir ---------------- */
  PW.sesion = function () {
    var s = { vivo: true, ts: [], is: [] };
    s.t = function (fn, ms) { var id = setTimeout(function () { if (s.vivo) fn(); }, ms); s.ts.push(id); return id; };
    s.esperar = function (ms) { return new Promise(function (r) { s.t(r, ms); }); };
    s.cada = function (fn, ms) { var id = setInterval(function () { if (s.vivo) fn(); }, ms); s.is.push(id); return id; };
    s.fin = function () { s.vivo = false; s.ts.forEach(clearTimeout); s.is.forEach(clearInterval); };
    /** Habla y espera a que termine (solo continúa si la escena sigue viva). */
    s.voz = function (t, o) { return new Promise(function (r) { PW.voz.hablar(t, o).then(function () { if (s.vivo) r(); }); }); };
    return s;
  };
  PW.esperar = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  /* ---------------- Nombre del niño o niña (guardado en el dispositivo) ---------------- */
  PW.nombre = function () { return (PW.progreso.estado.nombre || '').trim(); };
  PW.escapar = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------------- Áreas y títulos divertidos de cada actividad ---------------- */
  PW.TITULOS = {
    tiendita: { area: 'Educación Financiera', titulo: '¡Mi alcancía mágica!', color: '#FFB020' },
    cruce: { area: 'Educación Vial', titulo: '¡Cruzo seguro!', color: '#EF476F' },
    huerto: { area: 'Desarrollo Sostenible', titulo: '¡Cuidamos la Tierra!', color: '#2FB36B' },
    plaza: { area: 'Educación en Valores', titulo: '¡Compartir es querer!', color: '#9B5DE5' },
    casita: { area: 'Educación Socioemocional', titulo: '¡Mis sentimientos importan!', color: '#1E9FD8' }
  };

  /* Felicitaciones con el nombre: de vez en cuando, "¡Muy bien, Ana!" (voz de quien felicita). */
  (function () {
    var original = PW.voz.felicitar, n = 0;
    PW.voz.felicitar = function (o) {
      var nom = PW.nombre();
      if (nom && ++n % 3 === 0) { o = o || {}; return PW.voz.hablar('¡Muy bien, ' + nom + '!', { quien: o.quien, ancla: o.ancla, opcional: true }); }
      return original(o);
    };
  })();

  /* =========================================================
     QUINDI GUÍA (puente con voz.js)
     voz.js llama a PW.guia.subtitulo() y PW.guia.hablando()
     cuando habla Quindi: aquí NO se muestra texto; Quindi vuela
     al primer plano y mueve el pico.
     ========================================================= */
  function quindi() { var e = PW.M3 && PW.M3.escena(); return e && e.actores ? e.actores.quindi : null; }
  PW.guia = {
    q: quindi,
    subtitulo: function () { /* sin subtítulos: todo se dice en voz alta */ },
    ocultarBurbuja: function () { },
    hablando: function (si) { var q = quindi(); if (q) PW.M3.hablaActor(q, !!si); },
    estado: function (n) {
      var q = quindi(); if (!q) return;
      if (n === 'durmiendo') q.dormir(true);
      else { if (q.modo === 'dormir') q.dormir(false); q.expresion(n === 'volando' ? 'feliz' : n === 'celebra' ? 'celebra' : n); }
    },
    celebrar: function () { var q = quindi(); if (q) q.celebrar(); },
    expresion: function (e) { var q = quindi(); if (q) q.expresion(e); },
    /* Restos del Quindi 2D: en 3D Quindi vive en la escena. Se dejan
       vacías para que la pausa activa y la fiesta no fallen. */
    irA: function () { return Promise.resolve(); },
    mostrar: function () { }, esquina: function () { }, mirar: function () { }, iniciar: function () { }
  };

  /* Los demás personajes: la "ancla" de cada uno ya avisa al motor 3D.
     Se dejan estas funciones vacías para que voz.js no muestre globos. */
  PW.ui = {};
  PW.ui.burbujaPj = function () { };
  PW.ui.ocultarBurbujaPj = function () { };

  /* =========================================================
     BOTONES HTML (se hunden y rebotan)
     ========================================================= */
  PW.ui.boton = function (el, fn, sonido) {
    el.addEventListener('pointerdown', function () { el.classList.add('presionado'); PW.audio.tocar(sonido || 'toque'); });
    var soltar = function () { el.classList.remove('presionado'); };
    el.addEventListener('pointerup', soltar);
    el.addEventListener('pointerleave', soltar);
    el.addEventListener('pointercancel', soltar);
    el.addEventListener('click', function (e) {
      el.classList.remove('rebote'); void el.offsetWidth; el.classList.add('rebote');
      if (fn) fn(e);
    });
    return el;
  };
  /**
   * Botón de "mantener presionado": un anillo se llena mientras se mantiene
   * el dedo; al soltar antes de tiempo, se vacía. el debe contener un
   * <circle class="anillo-mantener"> (r = 20 → 126 de largo) o se usa --k.
   */
  PW.ui.mantener = function (el, ms, alCompletar, alAvanzar) {
    var t0 = 0, raf = 0, id = null;
    var anillo = el.querySelector('.anillo-mantener'), largo = anillo ? parseFloat(anillo.getAttribute('data-largo') || 126) : 0;
    function pintar(k) {
      if (anillo) anillo.style.strokeDashoffset = String(largo * (1 - k));
      el.style.setProperty('--k', k.toFixed(3));
      if (alAvanzar) alAvanzar(k);
    }
    function paso() {
      var k = Math.min(1, (performance.now() - t0) / ms);
      pintar(k);
      if (k >= 1) { terminar(false); alCompletar(); return; }
      raf = requestAnimationFrame(paso);
    }
    function empezar(e) {
      if (e.button > 0) return;
      e.preventDefault();
      if (raf) return;
      id = e.pointerId;
      try { el.setPointerCapture(id); } catch (er) { }
      t0 = performance.now();
      el.classList.add('cargando');
      raf = requestAnimationFrame(paso);
    }
    function terminar(soltado) {
      cancelAnimationFrame(raf); raf = 0;
      el.classList.remove('cargando');
      if (soltado) pintar(0);
      else setTimeout(function () { pintar(0); }, 300);
    }
    el.addEventListener('pointerdown', empezar);
    el.addEventListener('pointerup', function () { if (raf) terminar(true); });
    el.addEventListener('pointercancel', function () { if (raf) terminar(true); });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    pintar(0);
    return el;
  };
  /** Anillo SVG para PW.ui.mantener. */
  PW.ui.anilloSVG = function () {
    return '<svg class="anillo-svg" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" class="anillo-mantener-fondo"/><circle cx="24" cy="24" r="20" class="anillo-mantener" data-largo="125.7"/></svg>';
  };

  PW.ui.centro = function (el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r }; };
  PW.ui.guiar = function (el, si) { if (el) el.classList.toggle('guiado', si !== false); };

  /** Botón grande flotante (por ejemplo "¡A jugar!"). Devuelve el elemento. */
  PW.ui.botonGrande = function (id, icono, color, fn, posicion) {
    var b = PW.html('<button class="btn-3d btn-flotante btn-' + (color || 'verde') + ' ' + (posicion || 'abajo-centro') + '" id="' + id + '">' + PW.icono(icono) + '</button>');
    $('#capa-ui').appendChild(b);
    PW.ui.boton(b, fn);
    requestAnimationFrame(function () { b.classList.add('visible'); });
    return b;
  };
  PW.ui.limpiarUI = function () { $('#capa-ui').innerHTML = ''; };

  /* =========================================================
     HUELLITAS DE PROGRESO (3 pasos)
     ========================================================= */
  var HUELLA = '<svg viewBox="0 0 60 60"><ellipse cx="30" cy="38" rx="14" ry="12" class="h-pie"/><circle cx="16" cy="20" r="6" class="h-pie"/><circle cx="26" cy="13" r="6" class="h-pie"/><circle cx="37" cy="14" r="6" class="h-pie"/><circle cx="46" cy="22" r="6" class="h-pie"/></svg>';
  PW.ui.huellitas = function (mostrar) {
    var h = $('#huellitas');
    if (!mostrar) { h.classList.remove('visible'); return; }
    h.innerHTML = '<span class="huella">' + HUELLA + '</span><span class="huella">' + HUELLA + '</span><span class="huella">' + HUELLA + '</span>';
    h.classList.add('visible');
  };
  PW.ui.progreso = function (n) {
    PW.$$('#huellitas .huella').forEach(function (h, i) {
      if (i < n && !h.classList.contains('llena')) {
        h.classList.add('llena');
        var c = PW.ui.centro(h);
        PW.particulas.chispas(c.x, c.y, 8);
        PW.audio.tocar('chispa');
      }
    });
  };

  /* =========================================================
     CELEBRACIÓN (Quindi da una voltereta y todos festejan)
     ========================================================= */
  PW.ui.celebrar = function (frase) {
    PW.audio.tocar('celebrar');
    PW.particulas.confeti(40);
    var esc = PW.M3.escena();
    if (esc) Object.keys(esc.actores).forEach(function (k) { var a = esc.actores[k]; if (a && a.celebrar) a.celebrar(); });
    var cada = setInterval(function () { PW.guia.celebrar(); PW.particulas.confeti(14); }, 1500);
    var nom = PW.nombre();
    var voz = PW.voz.hablar(nom ? ['¡Bravo, ' + nom + '!', frase || '¡Lo lograste!'] : (frase || '¡Lo lograste!'));
    return Promise.all([voz, PW.esperar(PW.reducido ? 1500 : 3000)]).then(function () { clearInterval(cada); });
  };

  /* =========================================================
     TARJETA DE RETO PARA CASA (paso a paso ilustrado)
     Las imágenes vienen de js/arte/pasos.js (PW.RETOS).
     Quindi lee el título y cada paso mientras se resalta.
     ========================================================= */
  function htmlPasos(R) {
    return '<div class="pasos-reto">' + R.pasos.map(function (p, i) {
      return '<div class="paso-reto" data-i="' + i + '"><span class="paso-num">' + (i + 1) + '</span>' +
        '<svg viewBox="0 0 160 120">' + p[1]() + '</svg></div>';
    }).join('') + '</div>';
  }

  PW.ui.tarjetaReto = function (lugar, idx, titulo) {
    return new Promise(function (res) {
      var capa = $('#capa-modal'), R = PW.RETOS[lugar][idx], vivo = true;
      capa.innerHTML = '<div class="tarjeta tarjeta-reto tarjeta-pasos entra">' +
        '<div class="tarjeta-cinta">' + PW.icono('casa') + '</div>' + htmlPasos(R) +
        '<button class="btn-3d btn-grande btn-verde" id="reto-listo" aria-label="Listo">' + PW.icono('listo') + '</button></div>';
      capa.classList.add('visible');
      var paneles = PW.$$('.paso-reto', capa), boton = $('#reto-listo');
      (async function () {
        await PW.voz.hablar(R.titulo, { instruccion: true });
        for (var i = 0; i < R.pasos.length && vivo; i++) {
          paneles.forEach(function (p, k) { p.classList.toggle('activo', k === i); });
          PW.audio.tocar('pop');
          await PW.voz.hablar(R.pasos[i][0]);
        }
        if (vivo) { paneles.forEach(function (p) { p.classList.remove('activo'); }); PW.ui.guiar(boton, true); }
      })();
      PW.ui.boton(boton, function () {
        vivo = false;
        PW.voz.callar();
        $('.tarjeta', capa).classList.add('sale');
        setTimeout(function () { capa.classList.remove('visible'); capa.innerHTML = ''; res(); }, 380);
      });
    });
  };

  /** Pregunta "¿Hicieron el reto?" con dos botones grandes (sí / todavía no). */
  PW.ui.preguntaReto = function (lugar, idx) {
    return new Promise(function (res) {
      var capa = $('#capa-modal');
      capa.innerHTML = '<div class="tarjeta tarjeta-reto tarjeta-pasos entra">' +
        '<div class="tarjeta-cinta">' + PW.icono('pregunta') + '</div>' + htmlPasos(PW.RETOS[lugar][idx]) +
        '<div class="fila-botones"><button class="btn-3d btn-grande btn-verde" id="reto-si" aria-label="Sí, lo hicimos">' + PW.icono('listo') + '</button>' +
        '<button class="btn-3d btn-grande btn-amarillo" id="reto-no" aria-label="Todavía no">' + PW.icono('todavia') + '</button></div></div>';
      capa.classList.add('visible');
      var si = $('#reto-si'), no = $('#reto-no');
      (async function () {
        await PW.voz.hablar('¿Hicieron el reto?', { instruccion: true });
        PW.ui.guiar(si, true); await PW.voz.hablar('Verde: ¡sí, lo hicimos!'); PW.ui.guiar(si, false);
        PW.ui.guiar(no, true); await PW.voz.hablar('Amarillo: todavía no.'); PW.ui.guiar(no, false);
      })();
      function cerrar(v) {
        PW.voz.callar();
        $('.tarjeta', capa).classList.add('sale');
        setTimeout(function () { capa.classList.remove('visible'); capa.innerHTML = ''; res(v); }, 380);
      }
      PW.ui.boton(si, function () { cerrar(true); });
      PW.ui.boton(no, function () { cerrar(false); });
    });
  };
})();
