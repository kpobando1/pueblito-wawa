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
    g.userData.icono = ic; g.userData.cuerpo = cuerpo; g.userData.id = d.id;
    return g;
  }

  /** Crea la escena de inicio. o.noche: pueblito dormido. */
  I.crear = function (o) {
    o = o || {};
    var e = PW.A3.base({
      vista: { pos: [0, 2.3, 7.6], obj: [0, 1.25, 0], min: 4.5, max: 11 },
      radio: 7, quindi: [0, 2.35, 1.9], mariposas: 4
    });
    var q = e.quindi;
    q.grupo.scale.setScalar(1.55);
    // Botones en arco
    e.botones = {};
    I.ACT.forEach(function (d, i) {
      var a = (i - 2) * 0.42, b = boton(d);
      b.position.set(Math.sin(a) * 3.1, 1.05 + Math.cos(i * 1.7) * 0.08, Math.cos(a) * 3.1 - 2.9);
      b.lookAt(0, 1.2, 6);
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
    e.three.add(W.arbusto(-3.6, 1.2, 1.1), W.arbusto(3.8, 0.6, 1, '#4FAE66'), W.piedra(2.2, 3.4, 1.3), W.piedra(-2.5, 3.6, 1));
    W.flores(e, 140, 6.7, 1.4);
    // Mi plantita
    var pl = PW.progreso.estado.plantita;
    if (pl.sembrada) {
      e.plantita = W.plantita(pl.especie, pl.etapa);
      e.plantita.position.set(-2.3, 0.06, 2.6); e.plantita.scale.setScalar(1.4);
      e.three.add(e.plantita);
      M.tocable(e.plantita, { alTocar: function () { M.chispas(e.plantita, 8); PW.voz.hablar(pl.etapa >= 5 ? '¡Tu plantita dio frutos!' : '¡Mañana veremos cuánto creció!', { interrumpir: true }); } });
    }
    if (o.noche) I.noche(e, false);
    return e;
  };

  /** Explica cada botón: se ilumina y crece mientras Quindi dice qué es. */
  I.explicar = function (s, e) {
    var lista = I.ACT.map(function (d) { return { obj: e.botones[d.id], frase: I.FRASE[d.id] }; });
    return PW.A3.explicarOpciones(s, lista, ['¿A dónde vamos hoy?', 'Toca un botón.']);
  };

  /** Llegada del visitante del día (camina, salta o vuela hasta su lugar). */
  I.llegaVisitante = async function (e, idx, acc) {
    var a = PW.P3.visitante(idx, acc), d = a.datos;
    var fin = new T.Vector3(2.5, 0.06, 2.4), ini;
    a.en(e, 'visitante', 0, 0, 0, -0.5);
    e.visitante = a;
    if (d.llegada === 'vuela') { ini = new T.Vector3(7, 5, -3); a.vuela = true; }
    else ini = new T.Vector3(7.5, 0.06, 1.5);
    a.grupo.position.copy(ini);
    await M.irCamara(new T.Vector3(3.2, 1.8, 6.4), new T.Vector3(2.5, 0.7, 2.2), 1.1);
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
    var a = PW.P3.visitante(idx, acc);
    a.en(e, 'visitante', 2.5, 0.06, 2.4, -0.4);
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
    M.animar(dur, function (k) {
      e.hemi.intensity = h0 + (0.35 - h0) * k;
      e.sol.intensity = s0 + (0.35 - s0) * k;
      e.sol.color.copy(c0).lerp(c1, k);
    });
    // Linternitas cálidas sobre los botones
    Object.keys(e.botones || {}).forEach(function (k) {
      var l = new T.PointLight('#FFD58A', animado ? 0 : 0.6, 2.5, 2);
      l.position.copy(e.botones[k].position).add(new T.Vector3(0, 0.9, 0.3)); e.three.add(l);
      if (animado) M.animar(dur, function (q) { l.intensity = q * 0.6; });
    });
    var q = e.quindi;
    q.casa.set(0, 1.0, 1.6);
    return W.colorCielo(e, '#141D45', '#3B3F8C', dur).then(function () { q.dormir(true); });
  };
  /** Atardecer (antes de la noche). */
  I.atardecer = function (e) { return W.colorCielo(e, '#7A6BC2', '#FFB17A', 3); };
})();
