/* =========================================================
   voz.js — Única puerta de entrada a la voz.
   - Cola de frases: cada frase se dice COMPLETA y luego sigue
     la siguiente (nada de cortar a la mitad).
   - Cada personaje tiene su propia voz (tono y velocidad).
     Quindi: aguda y llamativa.
   - El globo de texto sale del personaje que habla y muestra
     exactamente lo que dice.
   - La voz nunca bloquea la interacción.
   ========================================================= */
(function () {
  'use strict';
  var synth = window.speechSynthesis || null;
  var VOCES = { f: null, m: null, todas: [] };

  /* =========================================================
     PERFILES DE VOZ POR PERSONAJE  ← aquí se ajusta cada voz
     - g: 'f' voz femenina / 'm' voz masculina
     - pitch: tono (0.1 grave … 2 agudo)
     - rate: velocidad (0.7 lenta … 1.3 rápida)
     - pref: nombres de voces preferidas (se usa la primera que
       exista en la computadora y que no tenga otro personaje).
     A cada personaje se le asigna una VOZ DISTINTA de las que
     tenga instaladas el equipo. Si no alcanzan, se repiten pero
     con otro tono y otra velocidad.
     ========================================================= */
  var PERFIL = {
    quindi: { g: 'f', pitch: 1.85, rate: 1.08, nombre: 'Quindi', pref: /(dalia|andrea|camila|paulina|sabina|google espa)/i },
    rosita: { g: 'f', pitch: 1.05, rate: 0.95, nombre: 'Doña Rosita', pref: /(helena|elena|laura|salom|paloma)/i },
    agente: { g: 'm', pitch: 0.75, rate: 1.0, nombre: 'el agente', pref: /(jorge|ra[uú]l|[aá]lvaro|gonzalo|alonso)/i },
    juana: { g: 'f', pitch: 0.8, rate: 0.85, nombre: 'Mama Juana', pref: /(elvira|laura|ximena|teresa|lupe)/i },
    sofi: { g: 'f', pitch: 1.6, rate: 1.05, nombre: 'Sofi', pref: /(renata|camila|beatriz|valentina|luc[ií]a|larissa)/i },
    mateo: { g: 'm', pitch: 1.55, rate: 1.08, nombre: 'Mateo', pref: /(luis|tom[aá]s|gerardo|pablo|emilio)/i },
    michi: { g: 'f', pitch: 2, rate: 1.1, nombre: 'Michi', pref: /(paloma|andrea|elena|marina|irene)/i },
    animal: { g: 'm', pitch: 1.2, rate: 1, nombre: 'un visitante', pref: /(pablo|alonso|federico|gonzalo)/i }
  };
  var ORDEN_ASIGNAR = ['quindi', 'rosita', 'agente', 'juana', 'sofi', 'mateo', 'michi', 'animal'];

  var FEM = /(sabina|helena|laura|paulina|m[oó]nica|elvira|dalia|elena|paloma|luc[ií]a|francisca|camila|valentina|isabel|marisol|ximena|andrea|renata|beatriz|salom[eé]|catalina|lupe|marina|teresa|karina|larissa|irene|abril|triana|vera|female|mujer|zira|esperanza|conchita|pilar|google espa)/i;
  var MAS = /(ra[uú]l|pablo|jorge|diego|juan|[aá]lvaro|gerardo|carlos|enrique|tom[aá]s|male|hombre|alonso|jos[eé]|andr[eé]s|miguel|luis|gonzalo|federico|emilio|sebasti[aá]n|cristian|nicol[aá]s|liam|arnau|dario|saul)/i;

  function generoDe(v) {
    if (FEM.test(v.name) && !MAS.test(v.name)) return 'f';
    if (MAS.test(v.name)) return 'm';
    return '?';
  }

  /* Reparte una voz distinta a cada personaje */
  function asignarVoces(es) {
    var usadas = [];
    function libre(v) { return usadas.indexOf(v) < 0; }
    ORDEN_ASIGNAR.forEach(function (k) {
      var p = PERFIL[k], contrario = p.g === 'f' ? 'm' : 'f';
      var v = es.filter(function (x) { return libre(x) && p.pref.test(x.name) && generoDe(x) !== contrario; })[0] ||
        es.filter(function (x) { return libre(x) && generoDe(x) === p.g; })[0] ||
        es.filter(function (x) { return libre(x) && generoDe(x) === '?'; })[0] ||
        es.filter(libre)[0] ||
        (p.g === 'm' ? VOCES.m : VOCES.f);
      p.voz = v || null;
      if (v && libre(v)) usadas.push(v);
    });
  }

  /* Visitantes (perfil propio): cada uno toma, de forma estable,
     una voz de su género entre todas las disponibles. */
  var cacheVisitante = {};
  function vozVisitante(p) {
    var clave = p.g + p.pitch + '_' + p.rate;
    if (cacheVisitante[clave] !== undefined) return cacheVisitante[clave];
    var delGenero = VOCES.todas.filter(function (x) { return generoDe(x) === p.g || generoDe(x) === '?'; });
    if (!delGenero.length) delGenero = VOCES.todas;
    var h = 0; for (var i = 0; i < clave.length; i++) h = (h * 31 + clave.charCodeAt(i)) >>> 0;
    var v = delGenero.length ? delGenero[h % delGenero.length] : (p.g === 'm' ? VOCES.m : VOCES.f);
    cacheVisitante[clave] = v || null;
    return cacheVisitante[clave];
  }

  function elegirVoces() {
    if (!synth) return;
    var orden = ['es-ec', 'es-mx', 'es-us', 'es-419', 'es-co', 'es-pe', 'es-ar', 'es-cl', 'es-es', 'es'];
    var es = (synth.getVoices() || []).filter(function (v) { return (v.lang || '').toLowerCase().indexOf('es') === 0; });
    es.sort(function (a, b) {
      var pa = orden.indexOf(a.lang.toLowerCase().replace('_', '-')), pb = orden.indexOf(b.lang.toLowerCase().replace('_', '-'));
      if (pa < 0) pa = 99; if (pb < 0) pb = 99;
      if (/natural|online|google/i.test(a.name)) pa -= 0.5;
      if (/natural|online|google/i.test(b.name)) pb -= 0.5;
      return pa - pb;
    });
    VOCES.todas = es;
    VOCES.f = es.filter(function (v) { return generoDe(v) === 'f'; })[0] || null;
    VOCES.m = es.filter(function (v) { return generoDe(v) === 'm'; })[0] || null;
    if (!VOCES.f) VOCES.f = es.filter(function (v) { return v !== VOCES.m; })[0] || es[0] || null;
    if (!VOCES.m) VOCES.m = es.filter(function (v) { return v !== VOCES.f; })[0] || VOCES.f;
    cacheVisitante = {};
    asignarVoces(es);
  }
  if (synth) {
    elegirVoces();
    if ('onvoiceschanged' in synth) synth.onvoiceschanged = elegirVoces;
  }

  /* =========================================================
     VOCES NATURALES GRABADAS
     js/voces-lista.js dice qué archivo MP3 corresponde a cada
     frase de cada personaje. Si una frase no tiene audio
     (por ejemplo, el nombre del niño), se usa la voz del navegador.
     ========================================================= */
  (function cargarLista() {
    var sc = document.createElement('script');
    sc.src = 'js/voces-lista.js';
    document.head.appendChild(sc);
  })();
  var reproductor = new Audio();
  reproductor.preload = 'auto';
  // Desbloquea el audio con el primer toque (necesario en celulares)
  function desbloquear() {
    document.removeEventListener('pointerdown', desbloquear, true);
    try {
      reproductor.muted = true;
      reproductor.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
      var pr = reproductor.play();
      var listo = function () { reproductor.muted = false; };
      if (pr && pr.then) pr.then(listo, listo); else listo();
    } catch (e) { reproductor.muted = false; }
  }
  document.addEventListener('pointerdown', desbloquear, true);

  function normalizar(t) { return String(t).toLowerCase().replace(/[¡¿!?.,…:;"']/g, '').replace(/\s+/g, ' ').trim(); }
  function buscarAudio(it) {
    var L = PW.VOCES_AUDIO;
    if (!L) return null;
    var n = normalizar(it.texto);
    var src = L[it.quien + '|' + n] || L['quindi|' + n];
    if (src) return src;
    // Frases con el nombre del niño ("¡Hola, Ana!"): se usa la misma frase
    // con voz natural pero sin el nombre (el nombre se ve en pantalla).
    var nom = PW.nombre ? normalizar(PW.nombre()) : '';
    if (nom) {
      var esc = nom.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      var sin = n.replace(new RegExp('(^| )' + esc + '(?= |$)', 'g'), ' ').replace(/\s+/g, ' ').trim();
      if (sin === 'es la plantita de') sin = 'es tu plantita';
      if (sin && sin !== n) return L[it.quien + '|' + sin] || L['quindi|' + sin] || null;
    }
    return null;
  }

  function palabras(t) { return t.trim().split(/\s+/).length; }
  function vozActiva() { return PW.progreso.estado.config.voz; }
  function perfilDe(it) {
    if (it.perfil && typeof it.perfil === 'object') return it.perfil;
    return PERFIL[it.perfil || it.quien] || PERFIL.animal;
  }

  var cola = [], actual = null, turno = 0, ultimaInstruccion = null, timerFin = null;
  var FELICITACIONES = ['¡Muy bien!', '¡Lo lograste!', '¡Bravo!', '¡Genial!', '¡Qué bien!'];
  var iFel = 0;

  /**
   * hablar(texto | [t1, t2, t3], opciones) → Promesa (se cumple al terminar de hablar)
   * opciones.quien: 'quindi' (por defecto), 'rosita', 'agente', 'juana', 'sofi', 'mateo', 'michi', 'animal'
   * opciones.ancla: elemento (o función que lo devuelve) del que sale el globo
   * opciones.perfil: clave o {pitch, rate, g} para voces especiales
   * opciones.picto: pictograma del globo de Quindi
   * opciones.instruccion: se guarda para la oreja y descarta lo pendiente
   * opciones.interrumpir: corta lo que se está diciendo (solo para salir o repetir)
   * opciones.opcional: se puede omitir si ya hay mucho por decir
   */
  function hablar(texto, o) {
    o = o || {};
    var frases = (Array.isArray(texto) ? texto : [texto]).slice(0, 3);
    frases.forEach(function (fr) { if (palabras(fr) > 8 && window.console) console.warn('[voz] Más de 8 palabras:', fr); });
    if (o.interrumpir) callar();
    else if (o.instruccion) limpiarCola();
    if (o.opcional && (cola.length >= 2)) return Promise.resolve();
    if (o.instruccion) ultimaInstruccion = { texto: frases, o: { quien: o.quien, ancla: o.ancla, perfil: o.perfil, picto: o.picto } };
    return new Promise(function (res) {
      frases.forEach(function (fr, i) {
        cola.push({ texto: fr, quien: o.quien || 'quindi', ancla: o.ancla, perfil: o.perfil, picto: o.picto, opcional: !!o.opcional, res: i === frases.length - 1 ? res : null });
      });
      // Evita acumular demasiado: se descartan primero las frases opcionales
      while (cola.length > 6) {
        var idx = -1;
        for (var k = 0; k < cola.length; k++) if (cola[k].opcional) { idx = k; break; }
        var q = cola.splice(idx < 0 ? 0 : idx, 1)[0];
        if (q.res) q.res();
      }
      procesar();
    });
  }

  function limpiarCola() { cola.forEach(function (c) { if (c.res) c.res(); }); cola = []; }

  function resolverAncla(a) { try { return typeof a === 'function' ? a() : a; } catch (e) { return null; } }

  function mostrar(it, si) {
    if (it.quien === 'quindi') {
      if (si) { PW.guia.subtitulo(it.texto, it.picto); if (PW.ui.ocultarBurbujaPj) PW.ui.ocultarBurbujaPj(); }
      PW.guia.hablando(si);
    } else {
      var el = resolverAncla(it.ancla);
      if (si && PW.ui.burbujaPj) { PW.ui.burbujaPj(it.texto, el, it.quien); PW.guia.ocultarBurbuja(); }
      if (el) {
        var pj = el.classList && el.classList.contains('pj') ? [el] : Array.prototype.slice.call(el.querySelectorAll ? el.querySelectorAll('.pj') : []);
        pj.forEach(function (p) { p.classList.toggle('hablando', si); });
      }
    }
  }

  function procesar() {
    if (actual) return;
    if (!cola.length) { if (PW.audio && PW.audio.duck) PW.audio.duck(false); return; }
    var it = actual = cola.shift(), miTurno = ++turno, terminado = false;
    var p = perfilDe(it);
    mostrar(it, true);
    if (PW.audio && PW.audio.duck) PW.audio.duck(true);
    var est = 500 + palabras(it.texto) * 380 / (p.rate || 1);
    function fin() {
      if (terminado || miTurno !== turno) return;
      terminado = true;
      clearTimeout(timerFin);
      mostrar(it, false);
      actual = null;
      if (it.res) it.res();
      setTimeout(procesar, 200);
    }
    if (!vozActiva()) { timerFin = setTimeout(fin, est); return; }
    // 1.º Voz natural grabada (archivo MP3 de audio/voces/)
    var src = buscarAudio(it);
    if (src) {
      var fallo = false;
      var aRespaldo = function () {
        if (fallo || terminado || miTurno !== turno) return;
        fallo = true; clearTimeout(timerFin);
        try { reproductor.pause(); } catch (e) { } // que no suenen dos voces a la vez
        vozNavegador();
      };
      reproductor.onended = function () { if (!fallo) fin(); };
      reproductor.onerror = aRespaldo;
      reproductor.onloadedmetadata = function () {
        if (miTurno !== turno) return;
        clearTimeout(timerFin);
        timerFin = setTimeout(fin, ((reproductor.duration || 4) + 1.5) * 1000);
      };
      reproductor.muted = false;
      reproductor.src = src;
      timerFin = setTimeout(aRespaldo, 10000); // si el archivo no carga (internet lento), voz del navegador
      var pr = reproductor.play();
      if (pr && pr.catch) pr.catch(function (e) { if (!e || e.name !== 'AbortError') aRespaldo(); });
      return;
    }
    vozNavegador();
  }

  // 2.º Respaldo: voz del navegador (si no existe el audio de esa frase)
  function vozNavegador() {
    var it = actual, miTurno = turno, p = perfilDe(it), terminado = false;
    var est = 500 + palabras(it.texto) * 380 / (p.rate || 1);
    function fin() {
      if (terminado || miTurno !== turno) return;
      terminado = true;
      clearTimeout(timerFin);
      mostrar(it, false);
      actual = null;
      if (it.res) it.res();
      setTimeout(procesar, 200);
    }
    if (!synth) { timerFin = setTimeout(fin, est); return; }
    try {
      var u = new SpeechSynthesisUtterance(it.texto.replace(/[¡¿]/g, ''));
      var v = p.voz !== undefined ? p.voz : vozVisitante(p);
      if (!v) v = p.g === 'm' ? VOCES.m : VOCES.f;
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-MX';
      u.pitch = Math.max(0.1, Math.min(2, p.pitch || 1));
      u.rate = p.rate || 1; u.volume = 1;
      var empezo = false;
      u.onstart = function () { empezo = true; };
      u.onend = fin; u.onerror = fin;
      if (synth.paused) synth.resume();
      synth.speak(u);
      // Seguridad: si el navegador no empezó a hablar, se sigue con el subtítulo;
      // si sí habla, se espera a que termine la frase completa.
      timerFin = setTimeout(function () {
        if (!empezo) fin();
        else timerFin = setTimeout(fin, 6000);
      }, est + 400);
    } catch (e) { timerFin = setTimeout(fin, est); }
  }

  /** Detiene todo (al salir de una escena). */
  function callar() {
    turno++;
    clearTimeout(timerFin);
    limpiarCola();
    if (actual) { mostrar(actual, false); if (actual.res) actual.res(); actual = null; }
    if (synth) { try { synth.cancel(); } catch (e) { } }
    try { reproductor.pause(); } catch (e) { }
    if (PW.audio && PW.audio.duck) PW.audio.duck(false);
  }

  PW.voz = {
    hablar: hablar,
    callar: callar,
    felicitar: function (o) {
      var t = FELICITACIONES[iFel++ % FELICITACIONES.length];
      o = o || {};
      return hablar(t, { quien: o.quien, ancla: o.ancla, picto: 'estrella', opcional: true });
    },
    reintentar: function (o) {
      o = o || {};
      return hablar(o.texto || 'Probemos otra vez.', { quien: o.quien, ancla: o.ancla, picto: 'mano', opcional: true });
    },
    repetir: function () {
      if (ultimaInstruccion) return hablar(ultimaInstruccion.texto, Object.assign({ interrumpir: true }, ultimaInstruccion.o));
      return hablar('¡Toca lo que brilla!', { picto: 'mano', interrumpir: true });
    },
    olvidarInstruccion: function () { ultimaInstruccion = null; },
    ocupado: function () { return !!actual || cola.length > 0; },
    esperarSilencio: function () {
      return new Promise(function (r) { (function mirar() { if (!actual && !cola.length) r(); else setTimeout(mirar, 150); })(); });
    },
    disponible: function () { return !!synth; },
    /* Qué voz de la computadora usa cada personaje */
    reparto: function () {
      return ORDEN_ASIGNAR.map(function (k) {
        var p = PERFIL[k];
        return { clave: k, nombre: p.nombre, voz: p.voz ? p.voz.name : '(voz del navegador)' };
      });
    },
    cantidadVoces: function () { return VOCES.todas.length; },
    /* Cada personaje se presenta con su voz (Rincón del adulto) */
    probarVoces: function () {
      callar();
      ORDEN_ASIGNAR.forEach(function (k) {
        cola.push({ texto: '¡Hola! Soy ' + PERFIL[k].nombre + '.', quien: k, res: null });
      });
      procesar();
    },
    PERFIL: PERFIL
  };
})();
