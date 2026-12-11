/* =========================================================
   3d/actividad3d.js — Ayudas comunes de las actividades 3D:
   - explicarOpciones: cada opción se ilumina y crece mientras
     se dice en voz alta, una por una, y luego se pregunta.
   - elegir: espera a que el niño toque una opción; si no toca
     nada en unos segundos, se repite la pregunta con cariño.
   - arrastrable: objetos que se arrastran (o se tocan y luego
     se toca el destino) hacia una zona.
   - escena base con cielo, luces, diorama y Quindi.
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, M = PW.M3, W = PW.W3;
  var A = PW.A3 = {};

  /** Escena base: cielo, luces, diorama, montañas, nubes y Quindi. */
  A.base = function (o) {
    o = o || {};
    var e = M.nuevaEscena(o.vista);
    W.cielo(e, o.cieloArriba || '#1E8FF0', o.cieloAbajo || '#9FDCFF');
    W.luces(e, o.luces);
    if (o.diorama !== false) W.diorama(e, o.radio || 6.5, o.pasto, o.tierra);
    if (o.montanas !== false) W.montanas(e, o.radioMontanas || 30);
    W.nubes(e, 8, 26, 9);
    if (o.vida !== false) { W.mariposas(e, o.mariposas || 3, (o.radio || 6.5) * 0.7); W.hojas(e, 5, o.radio || 6.5); }
    var q = PW.P3.quindi().en(e, 'quindi', o.quindi ? o.quindi[0] : -2.2, o.quindi ? o.quindi[1] : 1.6, o.quindi ? o.quindi[2] : 1.5);
    q.casa.copy(q.grupo.position);
    e.quindi = q;
    return e;
  };

  /** Frase de alguien que no es Quindi (con su voz y enfoque de cámara). */
  A.dice = function (actor, texto, o) {
    return PW.voz.hablar(texto, Object.assign({ quien: actor.clave === 'familia' ? 'quindi' : actor.clave, ancla: actor.ancla() }, o || {}));
  };

  /**
   * Explica las opciones en voz alta, una por una:
   * cada opción se ilumina y crece mientras se dice su frase.
   * lista: [{ obj, frase, quien? (actor que lo dice) }]
   */
  A.explicarOpciones = async function (s, lista, pregunta) {
    await M.volverVista(0.8);
    await s.esperar(350);
    for (var i = 0; i < lista.length; i++) {
      var op = lista[i];
      if (!s.vivo) return;
      // 1) Se enciende la opción (y una flecha la señala), suena la campanita…
      M.resaltar(op.obj, true);
      var flecha = A.flecha(op.obj);
      PW.audio.tocar('campanita');
      M.chispas(op.obj, 10);
      // 2) …una pausa para que el niño la mire, y recién se nombra
      await s.esperar(550);
      if (op.frase) await s.voz(op.frase, op.quien ? { quien: op.quien.clave, ancla: op.quien.ancla() } : {});
      else await s.esperar(900);
      // 3) Sigue encendida un momento y luego otra pausa antes de la siguiente
      await s.esperar(600);
      flecha.quitar();
      M.resaltar(op.obj, false);
      await s.esperar(500);
    }
    if (pregunta) await s.voz(pregunta, { instruccion: true });
  };

  /** Flecha HTML que rebota encima de un objeto 3D (señala la opción que se está nombrando). */
  A.flecha = function (obj) {
    var el = document.createElement('div'); el.className = 'flecha-opcion'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg viewBox="0 0 48 56"><path d="M14 4 H34 V26 H44 L24 52 L4 26 H14 Z" fill="#FFD23F" stroke="#3D2C4E" stroke-width="4" stroke-linejoin="round"/></svg>';
    document.body.appendChild(el);
    var caja = new T.Box3(), v = new T.Vector3(), vivo = true;
    (function seguir() {
      if (!vivo) return;
      caja.setFromObject(obj);
      if (!caja.isEmpty()) {
        v.set((caja.min.x + caja.max.x) / 2, caja.max.y, (caja.min.z + caja.max.z) / 2);
        var p = M.aPantalla(v);
        el.style.left = p.x + 'px'; el.style.top = Math.max(70, p.y) + 'px';
      }
      requestAnimationFrame(seguir);
    })();
    requestAnimationFrame(function () { el.classList.add('visible'); });
    return { quitar: function () { vivo = false; el.classList.remove('visible'); setTimeout(function () { el.remove(); }, 300); } };
  };

  /**
   * Espera a que el niño toque una de las opciones.
   * Mientras tanto, las opciones laten suavemente. Si no toca nada
   * en 9 segundos, se repite la pregunta con cariño.
   * Devuelve la opción tocada (objeto) y su índice.
   */
  A.elegir = function (s, objs, o) {
    o = o || {};
    return new Promise(function (res) {
      var listo = false, timer = null;
      function recordar() {
        clearTimeout(timer);
        timer = setTimeout(async function () {
          if (listo || !s.vivo) return;
          var frases = o.recordatorio || ['Tómate tu tiempo.', o.pregunta || '¿Qué decides?'];
          for (var i = 0; i < objs.length && !listo; i++) { M.resaltar(objs[i], true, 1.15); await PW.esperar(260); M.resaltar(objs[i], false); }
          if (!listo && s.vivo) PW.voz.hablar(frases, { instruccion: true });
          recordar();
        }, o.espera || 9000);
      }
      objs.forEach(function (obj, i) {
        M.guiar(obj, true);
        M.tocable(obj, {
          radioIman: o.iman || 70,
          alTocar: function () {
            if (listo) return;
            if (o.filtro && !o.filtro(obj, i)) { recordar(); return; }
            listo = true; clearTimeout(timer);
            objs.forEach(function (x) { M.guiar(x, false); M.quitarTocable(x); });
            M.chispas(obj, 10);
            res({ obj: obj, i: i });
          }
        });
      });
      recordar();
      s.t(function () { }, 0);
      var finS = s.fin; s.fin = function () { clearTimeout(timer); finS(); };
    });
  };

  /**
   * Objeto que se arrastra hacia destinos (o se toca y luego se toca el destino).
   * o.destinos: [{ obj, radio }]; o.acepta(destino) → true/false; o.alColocar(destino); o.alFallar()
   */
  A.arrastrable = function (s, obj, o) {
    var inicio = obj.position.clone();
    o.destinos.forEach(function (d) { M.tocable(d.obj, { esDestino: true, radioIman: 90 }); });
    M.guiar(obj, true);
    M.tocable(obj, {
      radioIman: 60,
      alTocar: function () { },
      arrastre: {
        destinos: o.destinos, altura: o.altura || 0.3,
        alTomar: function () { M.resaltar(obj, true, 1.12); if (o.alTomar) o.alTomar(obj); },
        alSoltar: function () {
          M.resaltar(obj, false);
          // ¿Cayó cerca de un destino?
          var p = new T.Vector3(); obj.getWorldPosition(p);
          var mejor = null, md = 1e9;
          o.destinos.forEach(function (d) {
            var q = new T.Vector3(); d.obj.getWorldPosition(q);
            var dist = Math.hypot(p.x - q.x, p.z - q.z);
            if (dist < (d.radio || 0.9) && dist < md) { md = dist; mejor = d; }
          });
          if (mejor && (!o.acepta || o.acepta(mejor))) {
            M.guiar(obj, false); M.quitarTocable(obj);
            if (o.alColocar) o.alColocar(mejor);
            return true;
          }
          if (mejor && o.alFallar) o.alFallar(mejor);
          M.regresar(obj, inicio);
          obj.position.y = inicio.y;
          return true;
        }
      }
    });
    obj.userData.inicio = inicio;
  };

  /** Lleva un objeto dentro de un destino con un saltito y chispas. */
  A.encajar = function (obj, destino, offset, escala) {
    var p = new T.Vector3(); destino.getWorldPosition(p);
    if (offset) p.add(new T.Vector3(offset[0], offset[1], offset[2]));
    obj.parent.worldToLocal(p);
    PW.audio.tocar('pop');
    var e0 = obj.scale.x, e1 = escala || e0;
    return M.animar(0.5, function (k) {
      obj.position.lerp(p, k);
      obj.position.y += Math.sin(k * Math.PI) * 0.4 * (1 - k);
      obj.scale.setScalar(e0 + (e1 - e0) * k);
    }, 'salida').then(function () { M.chispas(destino, 8); });
  };

  /** Pequeño rebote de un objeto (respuesta inmediata al toque). */
  A.rebotar = function (obj) {
    var e = obj.userData.escBase ? obj.userData.escBase.x : obj.scale.x;
    return M.animar(0.45, function (k) { var q = 1 + Math.sin(k * Math.PI) * 0.18; obj.scale.set(e * q, e * (2 - q), e * q); }, 'lineal')
      .then(function () { obj.scale.setScalar(e); });
  };

  /** Flota suavemente arriba y abajo (objetos que invitan a tocarlos). */
  A.flotar = function (esc, obj, amp, vel) {
    var y0 = obj.position.y, f = Math.random() * 6;
    esc.al(function (t) { if (!obj.userData.levantado && !obj.userData.quieto) obj.position.y = y0 + Math.sin(t * (vel || 2) + f) * (amp || 0.05); });
  };
})();
