/* =========================================================
   actividades/casita.js — LA CASITA DE LAS EMOCIONES (3D)
   Inserción: Educación Socioemocional.
   Inteligencias: intrapersonal, musical, interpersonal.
   Paso 1: Conozco mis emociones (5 caritas que se mueven y suenan)
   Paso 2: ¿Cómo se siente? (Sofi y Mateo actúan cada situación)
   Paso 3: Rincón de calma (respiración del globo con Michi)
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, M = PW.M3, W = PW.W3, A = PW.A3, O = PW.O3, P = PW.P3;
  PW.actividades = PW.actividades || {};

  var CLAVES = ['alegria', 'tristeza', 'enojo', 'miedo', 'sorpresa'];
  var NOMBRE = { alegria: 'Alegría', tristeza: 'Tristeza', enojo: 'Enojo', miedo: 'Miedo', sorpresa: 'Sorpresa' };
  /* Expresión de los personajes para cada emoción */
  var EXP = { alegria: 'celebra', tristeza: 'triste', enojo: 'enojo', miedo: 'miedo', sorpresa: 'sorpresa' };
  var SIT = {
    regalo: { emo: 'alegria', txt: 'Sofi recibe un regalo.' },
    helado: { emo: 'tristeza', txt: 'A Mateo se le cae el helado.' },
    perro: { emo: 'miedo', txt: 'Un perro grande ladra fuerte.' },
    fiesta: { emo: 'sorpresa', txt: '¡Una fiesta sorpresa para Mateo!' },
    dibujo: { emo: 'enojo', txt: 'Alguien rompió el dibujo de Mateo.' }
  };
  var VAR_SIT = [['regalo', 'helado', 'perro', 'fiesta'], ['dibujo', 'regalo', 'perro', 'helado'], ['fiesta', 'dibujo', 'helado', 'regalo']];
  var VISTA = { pos: [0, 2.4, 6.2], obj: [0, 0.9, -0.2], min: 3, max: 9 };
  var VISTA_SIT = { pos: [0, 2.2, 5.0], obj: [0, 0.85, 0.2], min: 2.5, max: 8 };
  var VISTA_CALMA = { pos: [0.3, 1.9, 4.4], obj: [0.3, 1.2, 0.2], min: 2.5, max: 7 };

  /* ---------------- Escena: la sala de la casita ---------------- */
  function crear() {
    var e = A.base({ vista: VISTA, radio: 6.4, pasto: '#5FC744', quindi: [-2.6, 2.1, 1.4] });
    var c = new T.Group(); e.three.add(c);
    // Piso de madera con tablas
    var piso = W.cajaRedonda(6, 0.08, 4.2, 0.03, '#D9A36E'); piso.position.set(0, 0.08, -0.9); c.add(piso);
    for (var i = 0; i < 7; i++) c.add(W.malla(W.geo.caja(), W.mat('#C08A55'), [5.9, 0.005, 0.02], [0, 0.125, -2.7 + i * 0.6], false));
    // Pared celeste con lunares y zócalo
    var pared = W.cajaRedonda(6, 2.9, 0.22, 0.06, '#BDE7FF'); pared.position.set(0, 1.45, -3.0); c.add(pared);
    for (var x = 0; x < 11; x++) for (var y = 0; y < 4; y++) {
      if (x >= 6 && x <= 9 && y >= 1) continue; // espacio de la ventana
      var lun = W.esfera('#FFFFFF', [0.05, 0.05, 0.01], [-2.6 + x * 0.52 + (y % 2) * 0.26, 0.75 + y * 0.55, -2.88], { t: 0.6 }); lun.castShadow = false; c.add(lun);
    }
    var zocalo = W.cajaRedonda(6.02, 0.36, 0.24, 0.04, '#7C6BC9'); zocalo.position.set(0, 0.3, -2.98); c.add(zocalo);
    // Ventana con montañas y cortinas
    var marco = W.cajaRedonda(1.7, 1.4, 0.12, 0.06, '#A8703F'); marco.position.set(1.55, 1.75, -2.85); c.add(marco);
    var vidrio = W.cajaRedonda(1.5, 1.2, 0.04, 0.03, '#FFD6A5', { e: '#FFC48A', ei: 0.35 }); vidrio.position.set(1.55, 1.75, -2.78); c.add(vidrio);
    [[1.25, 0.45, '#7FB685'], [1.75, 0.55, '#6FA877'], [1.55, 0.7, '#9A86B8']].forEach(function (m) {
      var mt = W.cono(m[2], 0.32, m[1], [m[0], 1.2 + m[1] / 2, -2.74], { d: 5 }); mt.castShadow = false; c.add(mt);
    });
    var nieve = W.cono('#FFFFFF', 0.12, 0.16, [1.55, 1.82, -2.73], { d: 5 }); nieve.castShadow = false; c.add(nieve);
    c.add(W.esfera('#FFD23F', [0.12, 0.12, 0.02], [1.05, 2.1, -2.74], { e: '#FFD23F', ei: 0.7 }));
    var cruzV = W.cajaRedonda(0.06, 1.2, 0.05, 0.02, '#A8703F'); cruzV.position.set(1.55, 1.75, -2.74); c.add(cruzV);
    var cruzH = W.cajaRedonda(1.5, 0.06, 0.05, 0.02, '#A8703F'); cruzH.position.set(1.55, 1.75, -2.74); c.add(cruzH);
    var cortinas = [-1, 1].map(function (s) {
      var ct = W.esfera('#FF8FB1', [0.2, 0.78, 0.08], [1.55 + s * 0.95, 1.65, -2.7], { r: 0.8 }); c.add(ct); return ct;
    });
    e.al(function (t) { cortinas.forEach(function (ct, k) { ct.rotation.z = Math.sin(t * 1.1 + k) * 0.03; }); });
    // Estante con libros y una maceta
    var est = W.cajaRedonda(1.9, 0.08, 0.36, 0.02, '#A8703F'); est.position.set(-1.6, 1.55, -2.72); c.add(est);
    var cols = ['#EF476F', '#3A8FC8', '#FFD23F', '#3BB273', '#9B5DE5', '#FF8A3C', '#FF8FB1'];
    for (var b = 0; b < 8; b++) {
      var alto = 0.32 - (b % 3) * 0.05, libro = W.cajaRedonda(0.14, alto, 0.26, 0.02, cols[b % 7]);
      libro.position.set(-2.38 + b * 0.16, 1.6 + alto / 2, -2.72); libro.rotation.z = b === 7 ? -0.25 : 0; c.add(libro);
    }
    var mac = W.plantita(2, 4); mac.position.set(-0.85, 1.59, -2.72); mac.scale.setScalar(0.9); c.add(mac);
    // Alfombra tejida redonda y cojines
    [['#EF476F', 1.9], ['#FFD23F', 1.62], ['#118AB2', 1.34], ['#3BB273', 1.06], ['#EF476F', 0.78]].forEach(function (a, k) {
      var al = W.cil(a[0], a[1], 0.02, [0, 0.13 + k * 0.004, 0.2], { r: 0.95 }); al.scale.z = a[1] * 0.62; al.castShadow = false; c.add(al);
    });
    var cojin1 = W.esfera('#9B5DE5', [0.5, 0.17, 0.42], [-2.1, 0.24, 0.1], { r: 0.8 }); c.add(cojin1);
    var cojin2 = W.esfera('#FFD23F', [0.5, 0.17, 0.42], [2.15, 0.24, -0.4], { r: 0.8 }); c.add(cojin2);
    // Lámpara colgante cálida
    c.add(W.cil('#3D2C4E', 0.01, 0.6, [0, 2.6, -0.9]));
    var pantalla = W.malla(new T.ConeGeometry(0.3, 0.24, 24, 1, true), W.mat('#FFD23F'), null, [0, 2.2, -0.9]); pantalla.material.side = T.DoubleSide; c.add(pantalla);
    c.add(W.esfera('#FFF6C9', 0.08, [0, 2.12, -0.9], { e: '#FFE9A0', ei: 1 }));
    var luz = new T.PointLight('#FFD58A', 0.7, 5, 2); luz.position.set(0, 2.0, -0.8); e.three.add(luz);
    // Luz de calma (morada, se enciende al respirar)
    e.luzCalma = new T.PointLight('#B48CFF', 0, 6, 2); e.luzCalma.position.set(0.3, 2.2, 1.2); e.three.add(e.luzCalma);
    // Afuera: árboles y flores
    var arb = [W.arbol(-4.3, -1.6, 1.1), W.arbol(4.4, -1.3, 1, 'oscuro'), W.arbol(-4, 2.6, 0.8, 'oscuro'), W.arbol(4.1, 2.7, 0.9)];
    arb.forEach(function (a) { e.three.add(a); }); W.mecer(e, arb);
    W.flores(e, 80, 6.3, 3.6);
    // Michi descansa en su cojín; Sofi y Mateo aparecen en las situaciones
    e.michi = P.michi().en(e, 'michi', 2.15, 0.33, -0.4, -0.5);
    e.sofi = P.sofi().en(e, 'sofi', -0.45, 0.13, -0.2, 0.2); e.sofi.grupo.visible = false;
    e.mateo = P.mateo().en(e, 'mateo', 0.45, 0.13, -0.2, -0.2); e.mateo.grupo.visible = false;
    // Tocar a Michi: ronronea y salta
    M.tocable(e.michi.grupo, { radioIman: 50, alTocar: function () { PW.audio.tocar('ronroneo'); e.michi.celebrar(); M.corazones(e.michi.grupo, 3); } });
    return e;
  }

  /* ---------------- Movimiento de cada carita (se ve la emoción) ---------------- */
  function animarCarita(c, k) {
    var base = c.userData.escBase ? c.userData.escBase.x : c.scale.x, y0 = c.userData.y0;
    c.userData.quieto = true;
    var rz = c.rotation.z;
    var fin = function () { c.scale.setScalar(base); c.rotation.z = rz; c.position.y = y0; c.userData.quieto = false; };
    var ry = c.rotation.y;
    if (k === 'alegria') return M.animar(0.9, function (q) { c.position.y = y0 + Math.sin(q * Math.PI) * 0.45; c.rotation.y = ry + q * Math.PI * 2; }, 'suave').then(function () { c.rotation.y = ry; fin(); });
    if (k === 'tristeza') return M.animar(1.4, function (q) { var u = Math.sin(q * Math.PI); c.position.y = y0 - u * 0.12; c.scale.set(base * (1 + u * 0.06), base * (1 - u * 0.14), base); c.rotation.z = rz + u * 0.15; }, 'suave').then(fin);
    if (k === 'enojo') return M.animar(0.9, function (q) { var u = Math.sin(q * Math.PI); c.rotation.z = rz + Math.sin(q * 40) * 0.12 * u; c.scale.setScalar(base * (1 + u * 0.12)); }, 'lineal').then(fin);
    if (k === 'miedo') return M.animar(1.1, function (q) { var u = Math.sin(q * Math.PI); c.position.x = c.userData.x0 + Math.sin(q * 70) * 0.03 * u; c.scale.setScalar(base * (1 - u * 0.15)); }, 'lineal').then(function () { c.position.x = c.userData.x0; fin(); });
    return M.animar(0.8, function (q) { var u = Math.sin(q * Math.PI); c.scale.setScalar(base * (1 + u * 0.3)); c.position.y = y0 + u * 0.15; }, 'rebote').then(fin);
  }

  async function iniciar(e, ctx) {
    var s = ctx.s, michi = e.michi, sofi = e.sofi, mateo = e.mateo;
    function michiDice(t, o) { return PW.voz.hablar(t, Object.assign({ quien: 'michi', ancla: michi.ancla(o && o.suave) }, o || {})); }
    await s.esperar(400);

    /* ---- Paso 1: Conozco mis emociones ---- */
    var caritas = CLAVES.map(function (k, i) {
      var c = O.carita(k); c.userData.k = k;
      c.position.set((i - 2) * (innerWidth < innerHeight * 0.8 ? 0.74 : 1.0), 0.95 + (i % 2) * 0.12, 1.35); c.lookAt(0, 2.4, 6.2);
      c.userData.x0 = c.position.x; c.userData.y0 = c.position.y;
      c.scale.setScalar(0.01); e.three.add(c);
      // Flota suave sobre su altura actual (y0 cambia en el paso 2)
      e.al(function (t) { if (!c.userData.quieto) c.position.y = c.userData.y0 + Math.sin(t * 1.6 + i) * 0.05; });
      return c;
    });
    await Promise.all(caritas.map(function (c, i) {
      return s.esperar(i * 120).then(function () { PW.audio.tocar('pop'); return M.animar(0.5, function (q) { c.scale.setScalar(0.01 + q * 0.99); }, 'rebote'); });
    }));
    caritas.forEach(function (c) { c.userData.escBase = new T.Vector3(1, 1, 1); });
    await new Promise(function (res) {
      var vistas = {};
      caritas.forEach(function (c) {
        M.guiar(c, true);
        M.tocable(c, {
          radioIman: 60,
          alTocar: function () {
            var k = c.userData.k;
            if (c.userData.quieto) return;
            animarCarita(c, k);
            PW.audio.emocion(k);
            PW.voz.hablar(NOMBRE[k], { opcional: true });
            if (!vistas[k]) {
              vistas[k] = true; M.guiar(c, false); M.chispas(c, 8);
              if (Object.keys(vistas).length === 5) s.t(res, 1800);
            }
          }
        });
      });
      PW.voz.hablar(['¡Mira estas caritas!', 'Toca cada una.'], { instruccion: true });
    });
    caritas.forEach(function (c) { M.quitarTocable(c); M.guiar(c, false); });
    ctx.paso(1);
    await PW.voz.esperarSilencio();
    await s.esperar(500);

    /* ---- Paso 2: ¿Cómo se siente? ---- */
    // Las caritas bajan a una fila más pequeña, delante de la alfombra
    await Promise.all(caritas.map(function (c, i) {
      var p1 = new T.Vector3((i - 2) * (innerWidth < innerHeight * 0.8 ? 0.66 : 0.85), 0.6, 2.05);
      c.userData.quieto = true;
      var p0 = c.position.clone();
      return M.animar(0.7, function (q) { c.position.lerpVectors(p0, p1, q); c.position.y += Math.sin(q * Math.PI) * 0.3; c.scale.setScalar(1 - q * 0.25); }, 'suave').then(function () {
        c.userData.x0 = p1.x; c.userData.y0 = p1.y; c.userData.escBase = new T.Vector3(0.75, 0.75, 0.75); c.lookAt(0, 2.2, 5.0);
        c.userData.quieto = false;
      });
    }));
    await M.fijarVista(VISTA_SIT, 1.1);
    var lista = VAR_SIT[ctx.variante];
    for (var n = 0; n < lista.length; n++) {
      if (!s.vivo) return;
      var sit = SIT[lista[n]];
      var esc = await armarSituacion(lista[n]);
      await s.voz([sit.txt, '¿Cómo se siente?'], { instruccion: true });
      while (true) {
        var r = await A.elegir(s, caritas, { pregunta: '¿Cómo se siente?', recordatorio: ['Tómate tu tiempo.', '¿Cómo se siente?'] });
        var k = r.obj.userData.k;
        if (k === sit.emo) break;
        // Otra emoción: suena, se apaga un momento y se vuelve a intentar
        PW.audio.emocion(k);
        animarCarita(r.obj, k);
        PW.voz.reintentar();
        await s.esperar(900);
      }
      animarCarita(r.obj, sit.emo);
      PW.audio.emocion(sit.emo);
      M.chispas(r.obj, 12);
      if (sit.emo === 'alegria' || sit.emo === 'sorpresa') esc.actor.celebrar();
      await s.voz('¡Sí! Siente ' + NOMBRE[sit.emo].toLowerCase() + '.');
      await s.esperar(500);
      esc.limpiar();
      await s.esperar(300);
    }
    ctx.paso(2);
    await Promise.all(caritas.map(function (c) { var e0 = c.scale.x; return M.animar(0.4, function (q) { c.scale.setScalar(e0 * (1 - q) + 0.001); }).then(function () { c.visible = false; }); }));

    /* ---- Paso 3: Rincón de calma ---- */
    await M.fijarVista(VISTA_CALMA, 1.2);
    var globo = O.globoCalma(); globo.position.set(0, 1.35, 0.4); globo.scale.setScalar(0.01); e.three.add(globo);
    // Carita tranquila en el globo
    var cara = new T.Group(); cara.position.set(0, 0.02, 0.47); globo.add(cara);
    [-1, 1].forEach(function (sg) { cara.add(W.esfera('#3D2C4E', [0.045, 0.06, 0.02], [sg * 0.15, 0.08, 0])); });
    var son = W.malla(new T.TorusGeometry(0.09, 0.02, 8, 16, Math.PI), W.mat('#8E2F4F'), null, [0, -0.06, 0.01]); son.rotation.z = Math.PI; cara.add(son);
    cara.add(W.esfera('#FF5C8A', [0.06, 0.035, 0.01], [-0.25, -0.04, -0.02], { t: 0.7 }), W.esfera('#FF5C8A', [0.06, 0.035, 0.01], [0.25, -0.04, -0.02], { t: 0.7 }));
    PW.audio.tocar('pop');
    await M.animar(0.7, function (q) { globo.scale.setScalar(0.01 + q * 0.64); }, 'rebote');
    var flota = e.al(function (t) { globo.rotation.z = Math.sin(t * 0.8) * 0.05; });
    // Michi baja de su cojín y se sienta junto al globo
    michi.saltar(0.3);
    await michi.caminarA(new T.Vector3(1.05, 0.13, 0.7), 1.2);
    await michi.mirarA(0, 6, 0.4);
    await s.voz('Respiremos con el globo.', { instruccion: true });
    await michiDice('¡Miau! Respira conmigo.');
    await PW.voz.esperarSilencio();
    var i0 = e.hemi.intensity;
    // La respiración va con el reloj real (4 s + 4 s), igual que el sonido,
    // aunque el equipo dibuje pocos cuadros por segundo.
    var resp = { ini: 0, sube: true, activa: false };
    var animResp = e.al(function () {
      if (!resp.activa) return;
      var q = M.EASE.suave(Math.min(1, (performance.now() - resp.ini) / 4000));
      if (resp.sube) { globo.scale.setScalar(0.65 + q * 0.55); e.luzCalma.intensity = q * 1.4; e.hemi.intensity = i0 - q * 0.25; }
      else { globo.scale.setScalar(1.2 - q * 0.55); e.luzCalma.intensity = 1.4 * (1 - q) + 0.2; e.hemi.intensity = i0 - 0.25 + q * 0.2; }
    });
    for (var ciclo = 0; ciclo < 3; ciclo++) {
      if (!s.vivo) return;
      // Inhala: el globo se infla y la sala se pone suave y morada
      michiDice('Inhala...', { suave: true });
      PW.audio.respira(true, 4);
      resp.ini = performance.now(); resp.sube = true; resp.activa = true;
      await s.esperar(4000);
      // Exhala: se desinfla despacito
      michiDice('Exhala...', { suave: true });
      PW.audio.respira(false, 4);
      resp.ini = performance.now(); resp.sube = false;
      await s.esperar(4000);
    }
    resp.activa = false;
    var ir = e.actualizar.indexOf(animResp); if (ir >= 0) e.actualizar.splice(ir, 1);
    await M.animar(0.8, function (q) { e.luzCalma.intensity = 0.2 * (1 - q); e.hemi.intensity = i0 - 0.05 + q * 0.05; });
    var ix = e.actualizar.indexOf(flota); if (ix >= 0) e.actualizar.splice(ix, 1);
    michi.celebrar(); M.corazones(globo, 6); PW.audio.tocar('ronroneo');
    await s.voz('¡Qué calma tan bonita!');
    ctx.terminar();

    /* Arma cada situación en 3D, sobre la alfombra */
    async function armarSituacion(id) {
      var extras = [], fns = [], actor;
      function poner(obj, x, y, z, esc) { obj.position.set(x, y, z); obj.scale.setScalar(esc || 1); e.three.add(obj); extras.push(obj); return obj; }
      function anim(fn) { fns.push(fn); e.al(fn); }
      function mostrarActor(a, x, z, rot) { a.grupo.position.set(x, 0.13, z); a.grupo.rotation.y = rot || 0; a.grupo.visible = true; a.hacer(null).expresion('feliz'); a.saltar(0.15); return a; }
      if (id === 'regalo') {
        actor = mostrarActor(sofi, -0.25, 0.1, 0.25);
        var reg = poner(O.regalo(), 0.45, 0.13, 0.25, 0.01);
        await M.animar(0.5, function (q) { reg.scale.setScalar(0.01 + q * 1.2); }, 'rebote');
        PW.audio.tocar('chispa'); M.chispas(reg, 10);
        sofi.expresion('celebra'); sofi.hacer('brazos');
        anim(function (t) { reg.rotation.y = Math.sin(t * 2) * 0.3; });
      } else if (id === 'helado') {
        actor = mostrarActor(mateo, 0, 0.1, 0);
        var hel = poner(O.helado(false), 0.24, 0.55, 0.22, 1.3);
        mateo.hacer('dar');
        await s.esperar(700);
        PW.audio.tocar('pop');
        await M.animar(0.6, function (q) { hel.position.y = 0.55 - q * 0.4; hel.rotation.z = q * 1.6; }, 'salida');
        hel.visible = false;
        poner(O.helado(true), 0.35, 0.2, 0.35, 1.3);
        mateo.hacer(null).expresion('triste');
      } else if (id === 'perro') {
        actor = mostrarActor(sofi, -0.45, 0.2, 0.5);
        var perro = poner(O.perro(), 0.75, 0.13, -0.1, 0.7);
        perro.rotation.y = -1.1;
        sofi.expresion('miedo'); sofi.hacer('esconder');
        anim(function (t) {
          var ladra = Math.sin(t * 6) > 0.2;
          perro.boca.scale.y = ladra ? 1.8 : 0.6;
          perro.cabeza.rotation.x = ladra ? -0.15 : 0;
        });
        PW.audio.tocar('crash');
      } else if (id === 'fiesta') {
        actor = mostrarActor(mateo, 0, 0.1, 0);
        var ban = poner(O.banderines(3.4), 0, 2.2, -0.9);
        var globos = [['#EF476F', -1.3, -0.5], ['#FFD23F', 1.3, -0.4], ['#3A8FC8', -1.0, 0.3]].map(function (g) { var gl = poner(O.globo(g[0]), g[1], 0.13, g[2]); return gl; });
        var reg2 = poner(O.regalo(), 0.6, 0.13, 0.35, 0.8);
        ban.scale.setScalar(0.01);
        await M.animar(0.5, function (q) { ban.scale.setScalar(0.01 + q); globos.forEach(function (g) { g.position.y = 0.13 + q * 0.4; }); }, 'rebote');
        PW.audio.tocar('despertar'); PW.particulas.confeti(24);
        mateo.expresion('sorpresa'); mateo.saltar(0.35);
        anim(function (t) { globos.forEach(function (g, i) { g.position.y = 0.53 + Math.sin(t * 1.4 + i) * 0.08; }); reg2.rotation.y = Math.sin(t * 1.5) * 0.3; });
      } else {
        actor = mostrarActor(mateo, -0.1, 0.1, 0.15);
        var dib = poner(O.dibujoRoto(), 0.45, 0.85, 0.35, 1.6);
        dib.rotation.x = -0.2;
        PW.audio.tocar('crash');
        mateo.expresion('enojo');
        anim(function (t) { dib.rotation.z = Math.sin(t * 1.3) * 0.08; mateo.cuerpo.position.x = Math.sin(t * 30) * 0.004; });
      }
      return {
        actor: actor,
        limpiar: function () {
          fns.forEach(function (fn) { var i = e.actualizar.indexOf(fn); if (i >= 0) e.actualizar.splice(i, 1); });
          extras.forEach(function (x) { x.visible = false; });
          [sofi, mateo].forEach(function (a) { a.grupo.visible = false; a.hacer(null).expresion('feliz'); });
        }
      };
    }
  }

  PW.actividades.casita = { titulo: 'La Casita de las Emociones', crear: crear, iniciar: iniciar };
})();
