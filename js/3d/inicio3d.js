/* =========================================================
   3d/inicio3d.js — PANTALLA DE INICIO en 3D.
   Quindi en primer plano, flotando, y un botón grande, redondo
   y colorido por actividad:
     Educación Financiera  → La Tiendita  (alcancía)
     Seguridad Vial        → El Cruce     (semáforo)
     Desarrollo Sostenible → El Huerto    (plantita)
     Valores               → La Plaza     (corazón)
     Emociones             → La Casita    (carita feliz)
   También: el visitante del día y "Mi plantita".
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, M = PW.M3, W = PW.W3, G = W.geo;
  var I = PW.Inicio = {};

  /* ---------------- Íconos 3D de cada botón ---------------- */
  var ICONO = {
    tiendita: function () {
      var g = new T.Group();
      g.add(W.esfera('#F99DBD', [0.26, 0.21, 0.22], [0, 0, 0], { r: 0.35 }));
      g.add(W.esfera('#F07FA6', [0.08, 0.07, 0.05], [0, -0.02, 0.21]));
      g.add(W.esfera('#3D2C4E', 0.015, [-0.025, -0.02, 0.255]), W.esfera('#3D2C4E', 0.015, [0.025, -0.02, 0.255]));
      [-1, 1].forEach(function (s) { g.add(W.esfera('#F07FA6', [0.05, 0.07, 0.03], [s * 0.12, 0.17, 0.05])); g.add(W.esfera('#120A1C', 0.025, [s * 0.09, 0.06, 0.19])); g.add(W.cil('#F07FA6', 0.04, 0.1, [s * 0.12, -0.2, 0.05])); });
      var mon = W.moneda(); mon.rotation.x = Math.PI / 2; mon.position.set(0, 0.32, 0); mon.scale.setScalar(1.1); g.add(mon);
      g.userData.giraHijo = mon;
      return g;
    },
    cruce: function () {
      var g = new T.Group();
      g.add(W.cajaRedonda(0.26, 0.62, 0.16, 0.06, '#3E3A52'));
      ['#EF476F', '#FFD23F', '#3BB273'].forEach(function (c, i) {
        g.add(W.esfera(c, [0.075, 0.075, 0.04], [0, 0.19 - i * 0.19, 0.08], { e: c, ei: 0.55, r: 0.3 }));
      });
      g.add(W.cil('#3E3A52', 0.03, 0.25, [0, -0.42, 0]));
      return g;
    },
    huerto: function () {
      var g = W.plantita(1, 4); g.scale.setScalar(1.15); g.position.y = -0.38;
      return g;
    },
    plaza: function () {
      var g = new T.Group(), c = '#FF5C8A';
      g.add(W.esfera(c, 0.17, [-0.11, 0.06, 0], { r: 0.3 }), W.esfera(c, 0.17, [0.11, 0.06, 0], { r: 0.3 }));
      var p = W.cono(c, 0.24, 0.3, [0, -0.16, 0], { r: 0.3 }); p.rotation.z = Math.PI; g.add(p);
      g.add(W.esfera('#FFFFFF', [0.05, 0.03, 0.02], [-0.15, 0.14, 0.15], { e: '#FFFFFF', ei: 0.5 }));
      return g;
    },
    casita: function () {
      var g = new T.Group();
      g.add(W.esfera('#FFD23F', 0.27, [0, 0, 0], { r: 0.35 }));
      [-1, 1].forEach(function (s) { g.add(W.esfera('#FFFFFF', [0.06, 0.075, 0.03], [s * 0.09, 0.06, 0.24])); g.add(W.esfera('#120A1C', [0.035, 0.045, 0.02], [s * 0.09, 0.05, 0.27])); });
      var boca = W.malla(new T.TorusGeometry(0.1, 0.022, 8, 16, Math.PI), W.mat('#8E2F4F'), null, [0, -0.04, 0.25]); boca.rotation.z = Math.PI; g.add(boca);
      g.add(W.esfera('#FF8FB1', [0.05, 0.03, 0.02], [-0.17, -0.04, 0.2]), W.esfera('#FF8FB1', [0.05, 0.03, 0.02], [0.17, -0.04, 0.2]));
      return g;
    }
  };

  I.ACT = [
    { id: 'tiendita', color: '#FFB020', claro: '#FFE08A' },
    { id: 'cruce', color: '#EF476F', claro: '#FFB3C3' },
    { id: 'huerto', color: '#2FB36B', claro: '#B5F5CF' },
    { id: 'plaza', color: '#9B5DE5', claro: '#E3CCFF' },
    { id: 'casita', color: '#1E9FD8', claro: '#9BE3FF' }
  ];
  I.FRASE = {
    tiendita: 'La tiendita: aprendemos a ahorrar.',
    cruce: 'El cruce: cruzamos la calle seguros.',
    huerto: 'El huerto: cuidamos las plantas.',
    plaza: 'La plaza: aprendemos a compartir.',
    casita: 'La casita: conocemos las emociones.'
  };

  /** Botón redondo grande con su ícono 3D. */
  function boton(d) {
    var g = new T.Group();
    var cuerpo = new T.Group(); g.add(cuerpo);
    var disco = W.malla(new T.CylinderGeometry(0.62, 0.62, 0.2, 48), W.matPropio(d.color, { r: 0.35 }));
    disco.rotation.x = Math.PI / 2;
    var frente = W.malla(new T.CylinderGeometry(0.54, 0.54, 0.05, 48), W.matPropio(d.claro, { r: 0.4 }), null, [0, 0, 0.1]);
    frente.rotation.x = Math.PI / 2;
    var aro = W.malla(new T.TorusGeometry(0.62, 0.06, 12, 48), W.mat('#FFFFFF', { r: 0.3 }), null, [0, 0, 0.02]);
    var brillo = W.esfera('#FFFFFF', [0.18, 0.07, 0.02], [-0.25, 0.33, 0.14], { e: '#FFFFFF', ei: 0.6, t: 0.6 });
    brillo.rotation.z = 0.6; brillo.userData.sinBrillo = true;
    cuerpo.add(disco, frente, aro, brillo);
    var ic = ICONO[d.id](); ic.position.z = 0.28; ic.scale.multiplyScalar(1.25); cuerpo.add(ic);
    // Cinta con el área y el título divertido (tocarla también abre la actividad)
    var t = PW.TITULOS[d.id], cinta = W.etiqueta(t.area, t.titulo, d.color);
    cinta.position.set(0, -1.0, 0.15); g.add(cinta);
    g.userData.icono = ic; g.userData.cuerpo = cuerpo; g.userData.id = d.id; g.userData.cinta = cinta;
    return g;
  }

  /** Crea la escena de inicio. o.noche: pueblito dormido. */
  I.crear = function (o) {
    o = o || {};
    // Distribución según la pantalla: una fila (horizontal) o grilla 2×3 (celular vertical)
    var asp = window.innerWidth / window.innerHeight, vertical = asp < 0.9;
    var lugares, escCinta, vista, quindiPos;
    if (vertical) {
      vista = { pos: [0, 2.9, 10.6], obj: [0, 2.55, 0], min: 6, max: 14, fijo: true };
      var col = Math.min(1.05, 10.6 * Math.tan(21 * Math.PI / 180) * asp - 0.85);
      lugares = [[-col, 4.75], [col, 4.75], [-col, 2.85], [col, 2.85], [-col, 1.0]];
      quindiPos = [col, 1.15, 0.6]; escCinta = Math.min(1.3, col * 1.6);   // entre fila y fila: la cinta no toca al botón de abajo
    } else {
      vista = { pos: [0, 2.3, 7.6], obj: [0, 1.25, 0], min: 4.5, max: 11 };
      var f = asp < 1.35 ? Math.pow(1.35 / asp, 0.85) : 1, anchoMedio = 7.67 * f * Math.tan(21 * Math.PI / 180) * asp;
      var paso = Math.min(1.8, (anchoMedio - 0.95) / 2);
      lugares = [0, 1, 2, 3, 4].map(function (i) { return [(i - 2) * paso, 1.38]; });
      quindiPos = [0, 2.85, 0.1]; escCinta = Math.min(1.6, paso * 0.96);
    }
    var e = PW.A3.base({ vista: vista, radio: 7, quindi: quindiPos, mariposas: 4 });
    // Fila de adelante: la plantita (a la izquierda), los vecinos y el visitante del día (a la derecha).
    // Va entre la cámara y los botones, más abajo que las cintas y a la medida del ancho de la pantalla:
    // así ningún letrero ni botón tapa a los personajes (antes los vecinos vivían detrás de los botones
    // y el visitante quedaba pegado a las cintas o se salía de la pantalla).
    var camZ = vertical ? 10.6 : 7.6 * (asp < 1.35 ? Math.pow(1.35 / asp, 0.85) : 1);
    var dist = vertical ? 7.8 : 4.7, zFila = camZ - dist, n = vertical ? 4 : 6;
    var medio = dist * Math.tan(21 * Math.PI / 180) * asp * (vertical ? 0.68 : 0.78), pasoF = 2 * medio / (n - 0.25);   // la plantita deja más lugar: tiene su letrero al lado
    var fila = [];
    for (var k = 0; k < n; k++) { var xf = k === 0 ? -medio : -medio + (k + 0.75) * pasoF; fila.push([xf, zFila, Math.atan2(-xf, camZ - zFila) * 0.6]); }
    e.escFila = vertical ? 0.46 : 0.52;
    e.escPlantita = vertical ? 0.42 : 0.65;   // en vertical la plantita es más baja: no llega a la cinta de arriba
    e.puestos = { plantita: fila[0], visitante: fila[n - 1], vecinos: fila.slice(1, n - 1) };
    var q = e.quindi;
    q.grupo.scale.setScalar(vertical ? 1.15 : 1.35);
    e.quindiCasa = q.casa.clone(); e.vertical = vertical;
    // Botones (separados para que las cintas con títulos no se tapen)
    e.botones = {};
    I.ACT.forEach(function (d, i) {
      var b = boton(d), L = lugares[i];
      b.position.set(L[0], L[1] + Math.cos(i * 1.7) * 0.04, 0.3 - Math.abs(L[0]) * 0.12);
      b.lookAt(0, vertical ? 2.9 : 1.6, 8);
      // La cinta va DEBAJO del botón, sin taparlo: el aro mide 0.68 y el botón sube y baja 0.07.
      // (El recuadro blanco ocupa ~0.71 del alto del sprite: su borde de arriba queda en y - alto·0.355.)
      var escB = vertical ? 0.82 : 1; b.userData.cuerpo.scale.setScalar(escB);
      var c = b.userData.cinta; c.scale.multiplyScalar(escCinta / 1.6); c.position.y = -(0.68 * escB + 0.1) - c.scale.y * 0.36;
      // Si la cinta queda bajo el pasto (botón de abajo en vertical), se acerca a la cámara por su misma
      // línea de vista y se achica en proporción: en pantalla se ve igual, pero ya no la corta el suelo.
      b.updateMatrixWorld(true);
      var P = c.getWorldPosition(new T.Vector3()), C = new T.Vector3().fromArray(vista.pos), medioAlto = c.scale.y * 0.36;
      if (P.y - medioAlto < 0.1) {
        var tc = (0.1 + medioAlto - P.y) / (C.y - P.y + medioAlto);
        c.position.copy(b.worldToLocal(P.lerp(C, tc))); c.scale.multiplyScalar(1 - tc);
      }
      e.three.add(b);
      e.botones[d.id] = b;
      var f = i * 1.3;
      e.al(function (t) {
        var c = b.userData.cuerpo;
        if (!b.userData.levantado) c.position.y = Math.sin(t * 1.6 + f) * 0.07;
        c.rotation.z = Math.sin(t * 0.9 + f) * 0.05;
        b.userData.icono.rotation.y = Math.sin(t * 1.2 + f) * 0.35;
      });
      // Sombra suave en el suelo bajo cada botón
      var s = W.malla(new T.CircleGeometry(0.5, 24), new T.MeshBasicMaterial({ color: '#3D2C4E', transparent: true, opacity: 0.15, depthWrite: false }), null, [b.position.x, 0.07, b.position.z], false);
      s.rotation.x = -Math.PI / 2; e.three.add(s);
    });
    // Decoración: árboles, arbustos, flores, casitas andinas al fondo
    var arboles = [W.arbol(-5.2, -2.6, 1.2), W.arbol(5.4, -2, 1.1, 'oscuro'), W.arbol(-4.6, 2.6, 0.9, 'oscuro'), W.arbol(5, 2.8, 0.95), W.arbol(-2.8, -5, 1, 'eucalipto'), W.arbol(3.2, -5.2, 1.1, 'eucalipto')];
    arboles.forEach(function (a) { e.three.add(a); });
    W.mecer(e, arboles);
    [W.casa(-1.6, -5.4, 0.9, '#FFD6A5', '#D9653B', 0.2), W.casa(1.5, -5.6, 0.85, '#BDE0FE', '#C9542F', -0.2)].forEach(function (c) { e.three.add(c); });
    e.three.add(W.arbusto(-3.6, 1.2, 1.1), W.arbusto(3.8, 0.6, 1, '#4FAE66'), W.piedra(4.3, -0.6, 1.2), W.piedra(-4.2, -0.4, 1));   // piedras atrás, a los lados: no tapan a la fila de adelante
    W.flores(e, 140, 6.7, 1.4);
    // Mi plantita
    // Quindi nunca se pone encima de los botones (aunque aún no se puedan tocar)
    e.evitar = Object.keys(e.botones).map(function (k) { return e.botones[k]; });
    var pl = PW.progreso.estado.plantita;
    if (pl.sembrada) I.ponerPlantita(e, false);
    if (o.noche) I.noche(e, false);
    return e;
  };

  /** "Mi plantita de [nombre]": maceta con su letrero. animado: crece desde cero. */
  I.ponerPlantita = function (e, animado) {
    var pl = PW.progreso.estado.plantita, nom = PW.nombre();
    if (e.plantita) { e.plantita.visible = false; M.quitarTocable(e.plantita); }
    var g = new T.Group(), pp = e.puestos ? e.puestos.plantita : [-2.4, 2.5]; g.position.set(pp[0], 0.06, pp[1]);
    // El tamaño va en un grupo interno: main.js anima la escala de g al crecer (0 → 1)
    var cont = new T.Group(); cont.scale.setScalar(e.escPlantita || 0.75); g.add(cont);
    var p = W.plantita(pl.especie, pl.etapa); p.scale.setScalar(1.4); cont.add(p);
    var cartel = W.letrero(nom ? 'Mi plantita de ' + nom : 'Mi plantita'); cartel.position.set(0.62, 0, 0.1); cartel.rotation.y = -0.25; cartel.scale.setScalar(0.85); cont.add(cartel);
    e.three.add(g); e.plantita = g;
    if (animado) g.scale.setScalar(0.01);
    M.tocable(g, {
      alTocar: function () {
        M.chispas(g, 8);
        var f = pl.etapa >= 5 ? '¡Tu plantita dio frutos!' : '¡Mañana veremos cuánto creció!';
        PW.voz.hablar(nom ? ['¡Es la plantita de ' + nom + '!', f] : f, { interrumpir: true });
      }
    });
    return g;
  };

  /** Dice el área y el título de un botón (por ejemplo: "Educación Vial. ¡Cruzo seguro!"). */
  I.frases = function (id) { var t = PW.TITULOS[id]; return [t.area + '.', t.titulo]; };

  /** Explica cada botón: se ilumina y crece mientras Quindi dice su área y su título. */
  I.explicar = function (s, e) {
    var lista = I.ACT.map(function (d) { return { obj: e.botones[d.id], frase: I.frases(d.id) }; });
    return PW.A3.explicarOpciones(s, lista, ['¿A dónde vamos hoy?', 'Toca un botón.']);
  };

  /** Llegada del visitante del día (camina, salta o vuela hasta su lugar). */
  I.llegaVisitante = async function (e, idx, acc) {
    var a = PW.P3.visitante(idx, acc), d = a.datos, pv = e.puestos ? e.puestos.visitante : [2.5, 2.4];
    var fin = new T.Vector3(pv[0], 0.06, pv[1]), ini;
    a.en(e, 'visitante', 0, 0, 0, -0.5);
    a.grupo.scale.setScalar(e.escFila || 1); a.plegado = true;
    e.visitante = a;
    if (d.llegada === 'vuela') { ini = new T.Vector3(7, 5, -3); a.vuela = true; }
    else ini = new T.Vector3(7.5, 0.06, 1.5);
    a.grupo.position.copy(ini);
    var kc = 0.45 + 0.55 * (e.escFila || 1);   // la cámara se acerca según el tamaño del visitante
    await M.irCamara(new T.Vector3(fin.x + 0.7 * kc, 0.06 + 3.1 * kc, fin.z + 3.6 * kc), new T.Vector3(fin.x, 0.06 + 0.75 * kc, fin.z - 0.2), 1.1);
    PW.audio.tocar(d.llegada === 'vuela' ? 'whoosh' : 'paso');
    if (d.llegada === 'vuela') {
      await M.animar(2.2, function (k) { a.grupo.position.lerpVectors(ini, fin, k); a.grupo.position.y += Math.sin(k * Math.PI) * 1.2; }, 'suave');
      a.vuela = false;
    } else if (d.llegada === 'salta') {
      var saltos = 4;
      for (var i = 0; i < saltos; i++) {
        var p0 = a.grupo.position.clone(), p1 = ini.clone().lerp(fin, (i + 1) / saltos);
        a.saltar(0.01);
        await M.animar(0.55, function (k) { a.grupo.position.lerpVectors(p0, p1, k); a.grupo.position.y = fin.y + Math.sin(k * Math.PI) * 0.6; }, 'lineal');
      }
    } else {
      await a.caminarA(fin, d.llegada === 'lento' ? 4 : d.llegada === 'corre' ? 1.4 : 2.6);
    }
    await a.mirarA(0, 8);
    a.saltar(0.25); M.chispas(a.grupo, 12); PW.audio.tocar('chispa');
    await PW.P3.hablaVisitante(a, d.frases);
    M.tocable(a.grupo, { alTocar: function () { a.saltar(0.3); M.corazones(a.grupo, 3); PW.P3.hablaVisitante(a, d.frases[0]); } });
    M.volverVista(1);
    return a;
  };

  /** Pone un visitante que ya llegó (sin animación de llegada). */
  I.ponerVisitante = function (e, idx, acc) {
    var a = PW.P3.visitante(idx, acc), pv = e.puestos ? e.puestos.visitante : [2.5, 2.4];
    a.en(e, 'visitante', pv[0], 0.06, pv[1], pv[2] != null ? pv[2] : -0.4);
    a.grupo.scale.setScalar(e.escFila || 1); a.plegado = true;
    e.visitante = a;
    M.tocable(a.grupo, { alTocar: function () { a.saltar(0.3); M.corazones(a.grupo, 3); PW.P3.hablaVisitante(a, a.datos.frases[0]); } });
    return a;
  };

  /** Noche: cielo oscuro, estrellas y Quindi durmiendo en su nido. */
  I.noche = function (e, animado) {
    var dur = animado ? 4 : 0.01;
    if (!e.estrellas) e.estrellas = W.estrellas(e);
    e.estrellas.userData.obj = 1;
    if (!animado) e.estrellas.opacity = 1;
    var h0 = e.hemi.intensity, s0 = e.sol.intensity;
    var c0 = e.sol.color.clone(), c1 = new T.Color('#9DB4FF');
    if (!e.luzDia) e.luzDia = { h: h0, s: s0, c: c0.clone(), a: e.cielo.uniforms.a.value.clone(), b: e.cielo.uniforms.b.value.clone() };
    e.linternas = e.linternas || [];
    M.animar(dur, function (k) {
      e.hemi.intensity = h0 + (0.35 - h0) * k;
      e.sol.intensity = s0 + (0.35 - s0) * k;
      e.sol.color.copy(c0).lerp(c1, k);
    });
    // Linternitas cálidas sobre los botones
    Object.keys(e.botones || {}).forEach(function (k) {
      var l = new T.PointLight('#FFD58A', animado ? 0 : 0.6, 2.5, 2);
      l.position.copy(e.botones[k].position).add(new T.Vector3(0, 0.9, 0.3)); e.three.add(l); e.linternas.push(l);
      if (animado) M.animar(dur, function (q) { l.intensity = q * 0.6; });
    });
    var q = e.quindi;
    // Duerme donde no tapa botones ni el cartel de la noche
    if (e.vertical) q.casa.copy(e.quindiCasa); else q.casa.set(2.35, 0, 2.6);
    // El nido baja 0.40 desde el centro de Quindi: lo apoyamos SOBRE el pasto (antes quedaba enterrado)
    q.casa.y = 0.08 + 0.4 * (e.vertical ? 1.15 : 1.35);
    return W.colorCielo(e, '#141D45', '#3B3F8C', dur).then(function () { q.dormir(true); });
  };
  /** Amanece otra vez (el adulto dio más tiempo): Quindi despierta. */
  I.despertar = function (e) {
    var d = e.luzDia, q = e.quindi;
    if (!d) { q.dormir(false); return Promise.resolve(); }
    var h0 = e.hemi.intensity, s0 = e.sol.intensity, c0 = e.sol.color.clone();
    if (e.estrellas) e.estrellas.userData.obj = 0;
    (e.linternas || []).forEach(function (l) { var i0 = l.intensity; M.animar(2, function (k) { l.intensity = i0 * (1 - k); }); });
    M.animar(2.2, function (k) { e.hemi.intensity = h0 + (d.h - h0) * k; e.sol.intensity = s0 + (d.s - s0) * k; e.sol.color.copy(c0).lerp(d.c, k); });
    q.dormir(false); q.celebrar();
    q.casa.copy(e.quindiCasa || q.casa);
    return W.colorCielo(e, '#' + d.a.getHexString(), '#' + d.b.getHexString(), 2.2);
  };
  /** Atardecer (antes de la noche). */
  I.atardecer = function (e) { return W.colorCielo(e, '#7A6BC2', '#FFB17A', 3); };
})();
