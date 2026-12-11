/* =========================================================
   actividades/huerto.js — EL HUERTO DE LA MINGA (3D)
   Inserción: Desarrollo Sostenible.
   Inteligencias: naturalista, corporal-kinestésica.
   Paso 1: Limpiemos el huerto · Paso 2: Sembrar · Paso 3: Cuidar
   Al final nace "Mi plantita" (crece una etapa por día visitado).
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, M = PW.M3, W = PW.W3, A = PW.A3, O = PW.O3, P = PW.P3;
  PW.actividades = PW.actividades || {};

  var CAT = { cascara: 'org', hoja: 'org', manzana: 'org', huevo: 'org', zanahoria: 'org', naranja: 'org', botella: 'rec', papel: 'rec', lata: 'rec', carton: 'rec' };
  var NOMBRES = { cascara: '¡Cáscara de plátano!', hoja: '¡Una hoja seca!', manzana: '¡Manzana mordida!', huevo: '¡Cáscara de huevo!', zanahoria: '¡Restos de zanahoria!', naranja: '¡Cáscara de naranja!', botella: '¡Una botella!', papel: '¡Papel!', lata: '¡Una lata!', carton: '¡Cartón!' };
  /* Por qué va en ese tacho (frases cortas, máx. 8 palabras) */
  var PORQUE = {
    cascara: 'La cáscara se vuelve abono para las plantas.',
    hoja: 'La hoja seca alimenta la tierra.',
    manzana: 'La manzana se vuelve abono para la tierra.',
    huevo: 'La cáscara de huevo nutre la tierra.',
    zanahoria: 'La zanahoria se vuelve abono.',
    naranja: 'La cáscara de naranja se vuelve abono.',
    botella: 'La botella se recicla, se usa otra vez.',
    papel: 'El papel reciclado vuelve a ser papel.',
    lata: 'La lata se recicla para hacer cosas nuevas.',
    carton: 'El cartón se recicla para hacer cajas nuevas.'
  };
  var SETS =[['cascara', 'hoja', 'botella', 'papel', 'lata', 'manzana'], ['huevo', 'botella', 'hoja', 'carton', 'zanahoria', 'lata'], ['papel', 'naranja', 'lata', 'manzana', 'carton', 'hoja']];
  var SEMILLAS = [{ esp: 0, nombre: 'maíz' }, { esp: 1, nombre: 'fréjol' }, { esp: 2, nombre: 'girasol' }];
  var VISTA = { pos: [0, 2.8, 6.2], obj: [0, 0.6, 0.4], min: 3, max: 9 };

  function crear() {
    var e = A.base({ vista: VISTA, radio: 6.6, pasto: '#56C23E', quindi: [-2.6, 2.1, 1.5] });
    // Surcos de tierra
    for (var i = 0; i < 4; i++) {
      var s = W.cajaRedonda(4.2, 0.18, 0.38, 0.09, '#8A5D3B'); s.position.set(0, 0.12, -2.4 + i * 0.55); e.three.add(s);
      for (var j = 0; j < 7; j++) { var p = W.plantita(j % 3, 2 + (i + j) % 3, false); p.position.set(-1.8 + j * 0.6, 0.2, -2.4 + i * 0.55); p.scale.setScalar(1.3); e.three.add(p); }
    }
    // Cerca de palos al fondo
    for (var k = 0; k < 15; k++) { var palo = W.cil('#C89A66', 0.05, 0.75, [-4.2 + k * 0.6, 0.38, -3.4]); e.three.add(palo); }
    [0.25, 0.55].forEach(function (y) { var b = W.cil('#A8703F', 0.03, 8.6, [0, y, -3.4]); b.rotation.z = Math.PI / 2; e.three.add(b); });
    // Cobertizo de adobe con techo de teja
    e.three.add(W.casa(3.6, -2.7, 0.9, '#E7C9A0', '#D9653B', -0.4));
    // Espantapájaros simpático
    var esp = new T.Group(); esp.position.set(-3.4, 0, -1.6); e.three.add(esp);
    esp.add(W.cil('#A8703F', 0.04, 1.5, [0, 0.75, 0]));
    var br = W.cil('#A8703F', 0.03, 1.1, [0, 1.15, 0]); br.rotation.z = Math.PI / 2; esp.add(br);
    esp.add(W.cajaRedonda(0.5, 0.5, 0.25, 0.08, '#EF476F')); esp.children[2].position.y = 1.05;
    esp.add(W.esfera('#F4D79B', 0.2, [0, 1.45, 0]), W.cil('#E9C46A', 0.35, 0.04, [0, 1.6, 0]), W.cil('#E9C46A', 0.17, 0.18, [0, 1.7, 0]));
    [-1, 1].forEach(function (sg) { esp.add(W.esfera('#3D2C4E', 0.03, [sg * 0.07, 1.48, 0.18])); });
    e.al(function (t) { esp.rotation.z = Math.sin(t * 0.9) * 0.04; });
    var arb = [W.arbol(-4.6, 2.2, 0.9), W.arbol(4.7, 2, 1, 'oscuro'), W.arbol(-4.8, -2.6, 1.1, 'eucalipto')];
    arb.forEach(function (a) { e.three.add(a); }); W.mecer(e, arb);
    W.flores(e, 80, 6.5, 2.5);
    W.mariposas(e, 3, 3);
    e.juana = P.juana().en(e, 'juana', 2.3, 0.08, 0.9, -0.6);
    return e;
  }

  async function iniciar(e, ctx) {
    var s = ctx.s, ju = e.juana;
    function juana(t, o) { return s.voz(t, Object.assign({ quien: 'juana', ancla: ju.ancla(o && o.suave) }, o || {})); }
    function juanaYa(t, o) { return PW.voz.hablar(t, Object.assign({ quien: 'juana', ancla: ju.ancla(o && o.suave) }, o || {})); }
    await s.esperar(400);
    ju.saltar(0.15);
    await juana('¡Ayúdame a limpiar el huerto!');

    /* ---- Paso 1: Limpiemos el huerto ---- */
    var verde = O.tacho('#22A85A', 'hoja'), azul = O.tacho('#1E6FD8', 'reciclaje');
    verde.position.set(-1.6, 0.08, 0.1); azul.position.set(1.3, 0.08, 0.1);
    verde.rotation.y = 0.15; azul.rotation.y = -0.15;
    e.three.add(verde, azul);
    // Mama Juana se hace a un lado para no tapar los tachos
    ju.caminarA(innerWidth < innerHeight * 0.8 ? new T.Vector3(2.35, 0.08, -0.7) : new T.Vector3(2.9, 0.08, 0.6), 0.8).then(function () { ju.mirarA(0, 3); });
    var res = SETS[ctx.variante].map(function (k, i) {
      var o = O.residuo(k); o.userData.k = k;
      var sep = innerWidth < innerHeight * 0.8 ? 0.74 : 0.9;
      o.position.set((i - 2.5) * sep, 0.28, 1.75 + (i % 2) * 0.3); o.scale.setScalar(2.0);
      o.rotation.y = (i % 2 ? -0.25 : 0.25);
      e.three.add(o); A.flotar(e, o, 0.04);
      return o;
    });
    await A.explicarOpciones(s, [
      { obj: verde, frase: 'Tacho verde: lo orgánico.' },
      { obj: azul, frase: 'Tacho azul: lo reciclable.' }
    ], 'Cada cosa a su tacho.');
    await new Promise(function (fin) {
      var n = 0;
      res.forEach(function (o) {
        A.arrastrable(s, o, {
          destinos: [{ obj: verde, radio: 0.9, cat: 'org' }, { obj: azul, radio: 0.9, cat: 'rec' }],
          // Al tomarlo, Mama Juana dice qué es
          alTomar: function () { juanaYa(NOMBRES[o.userData.k], { interrumpir: true, suave: 'quieta' }); },
          acepta: function (d) { return CAT[o.userData.k] === d.cat; },
          alColocar: function (d) {
            var k = o.userData.k;
            o.userData.quieto = true;
            A.encajar(o, d.obj, [0, 1.1, 0], 1.2).then(function () {
              M.animar(0.35, function (q) { o.position.y -= 0.03; o.scale.multiplyScalar(0.9); }).then(function () { o.visible = false; });
              A.rebotar(d.obj);
            });
            n++; ju.celebrar();
            // ...y al soltarlo bien, explica POR QUÉ va ahí
            juanaYa([d.cat === 'org' ? '¡Orgánico! Abona la tierra.' : '¡Reciclable! Se usa otra vez.', PORQUE[k]], { interrumpir: true, suave: 'quieta' });
            if (n === res.length) PW.voz.esperarSilencio().then(fin);
          },
          // Si se equivoca, explica con cariño por qué va en el otro tacho
          alFallar: function () {
            var k = o.userData.k, org = CAT[k] === 'org';
            juanaYa(['Mmm... ese va en el otro.', PORQUE[k], org ? 'Va al tacho verde.' : 'Va al tacho azul.'], { interrumpir: true, suave: 'quieta' });
            M.guiar(org ? verde : azul, true);
            setTimeout(function () { M.guiar(org ? verde : azul, false); }, 3500);
          }
        });
      });
    });
    ctx.paso(1);
    [verde, azul].forEach(function (b) { M.animar(0.4, function (k) { b.scale.setScalar(1 - k); }).then(function () { b.visible = false; }); });

    /* ---- Paso 2: Sembrar (pala, semilla, tierra, agua) ---- */
    var semilla = SEMILLAS[ctx.variante];
    await M.fijarVista({ pos: [0, 2.4, 4.6], obj: [0, 0.6, 0.8], min: 2.5, max: 8 });
    var parcela = new T.Group(); parcela.position.set(0, 0.08, 0.6); e.three.add(parcela);
    parcela.add(W.cil('#8A5D3B', 0.75, 0.12, [0, 0.04, 0], { r: 1 }));
    var hoyo = W.cil('#3E2716', 0.28, 0.02, [0, 0.105, 0]); hoyo.scale.setScalar(0.01); parcela.add(hoyo);
    var grano = W.esfera('#FFD23F', [0.06, 0.05, 0.05], [0, 0.4, 0]); grano.visible = false; parcela.add(grano);
    var monticulo = W.esfera('#7A4E30', [0.32, 0.1, 0.32], [0, 0.1, 0], { r: 1 }); monticulo.scale.setScalar(0.01); parcela.add(monticulo);
    var mojado = W.cil('#4A3020', 0.5, 0.01, [0, 0.115, 0], { t: 0.6 }); mojado.visible = false; parcela.add(mojado);
    var ORDEN = ['pala', 'semillas', 'saco', 'gotaAgua'];
    var NOM = { pala: 'La pala.', semillas: 'La semilla.', saco: 'La tierra.', gotaAgua: 'El agua.' };
    var FR = { pala: 'Primero, la pala.', semillas: 'Ahora, la semilla.', saco: 'Ahora, la tierra.', gotaAgua: 'Por último, el agua.' };
    var mezcla = [['saco', 'pala', 'gotaAgua', 'semillas'], ['gotaAgua', 'semillas', 'pala', 'saco'], ['semillas', 'saco', 'pala', 'gotaAgua']][ctx.variante];
    var herr = mezcla.map(function (k, i) {
      var h = O[k](); h.userData.k = k;
      h.position.set(-1.65 + i * 1.1, k === 'pala' ? 0.12 : 0.45, 2.0); h.scale.setScalar(1.5);
      if (k === 'pala') h.rotation.z = 0.4;
      e.three.add(h); A.flotar(e, h, 0.05);
      return h;
    });
    await juana('¡Vamos a sembrar ' + semilla.nombre + '!');
    await A.explicarOpciones(s, herr.map(function (h) { return { obj: h, frase: NOM[h.userData.k] }; }));
    for (var paso = 0; paso < 4; paso++) {
      var objetivo = ORDEN[paso];
      await s.voz(FR[objetivo], { instruccion: true });
      while (true) {
        var r = await A.elegir(s, herr.filter(function (h) { return h.visible; }), { recordatorio: ['Tómate tu tiempo.', FR[objetivo]] });
        if (r.obj.userData.k === objetivo) break;
        A.rebotar(r.obj);
        await s.voz(FR[objetivo]);
      }
      var h = r.obj;
      h.userData.quieto = true;
      await A.encajar(h, parcela, [0.25, 0.6, 0], 1.3);
      if (objetivo === 'pala') {
        for (var c = 0; c < 2; c++) await M.animar(0.35, function (k) { h.rotation.z = 0.4 + Math.sin(k * Math.PI) * 0.8; h.position.y += Math.sin(k * Math.PI * 2) * 0.02; });
        PW.audio.tocar('paso'); M.animar(0.5, function (k) { hoyo.scale.setScalar(0.01 + k); }, 'rebote');
      } else if (objetivo === 'semillas') {
        grano.visible = true; grano.position.y = 0.6;
        await M.animar(0.6, function (k) { grano.position.y = 0.6 - k * 0.48; }, 'salida'); PW.audio.tocar('pop');
      } else if (objetivo === 'saco') {
        PW.audio.tocar('paso'); grano.visible = false;
        await M.animar(0.6, function (k) { monticulo.scale.setScalar(0.01 + k); hoyo.scale.setScalar(1 - k * 0.99); }, 'rebote');
      } else {
        var sp = M.aPantalla(parcela); PW.particulas.gotas(sp.x, sp.y - 60, 10); PW.audio.tocar('gota');
        mojado.visible = true;
      }
      M.chispas(parcela, 10);
      M.animar(0.4, function (k) { h.scale.setScalar(1.3 * (1 - k)); }).then(function () { h.visible = false; });
      PW.voz.felicitar();
    }
    ju.celebrar();
    await juana('¡Bien sembrado, wawa!');
    ctx.paso(2);

    /* ---- Paso 3: Cuidar (regar 3 veces y tocar el sol) ---- */
    var regadera = O.regadera(); regadera.position.set(-1.7, 0.3, 1.9); regadera.scale.setScalar(1.6); e.three.add(regadera);
    A.flotar(e, regadera, 0.05);
    await s.voz(['¡A cuidar la semilla!', 'Riega tres veces.'], { instruccion: true });
    var riegos = 0;
    await new Promise(function (fin) {
      function preparar() {
        A.arrastrable(s, regadera, {
          destinos: [{ obj: parcela, radio: 1.1 }],
          alColocar: async function () {
            riegos++;
            regadera.userData.quieto = true;
            await A.encajar(regadera, parcela, [-0.5, 0.75, 0], 1.6);
            await M.animar(0.4, function (k) { regadera.rotation.z = -k * 0.7; });
            var sp = M.aPantalla(parcela); PW.particulas.gotas(sp.x + 10, sp.y - 50, 9); PW.audio.tocar('gota');
            var cuenta = PW.voz.hablar(['uno', 'dos', 'tres'][riegos - 1]);
            await M.animar(0.5, function (k) { regadera.rotation.z = -0.7 * (1 - k); });
            if (riegos >= 3) { cuenta.then(fin); return; }
            regadera.userData.quieto = false;
            await M.regresar(regadera, regadera.userData.inicio);
            preparar();
          }
        });
      }
      preparar();
    });
    regadera.visible = false;
    // El sol
    var sol = O.sol(); sol.position.set(1.6, 2.4, 0.6); sol.scale.setScalar(0.01); e.three.add(sol);
    await M.animar(0.6, function (k) { sol.scale.setScalar(0.01 + k * 1.1); }, 'rebote');
    e.al(function (t) { sol.rotation.z = t * 0.5; });
    await s.voz('¡Ahora toca el sol!', { instruccion: true });
    await A.elegir(s, [sol], { recordatorio: ['¡Ahora toca el sol!'] });
    PW.audio.tocar('despertar');
    var i0 = e.sol.intensity;
    M.animar(1.2, function (k) { sol.scale.setScalar(1.1 + Math.sin(k * Math.PI) * 0.4); e.sol.intensity = i0 + Math.sin(k * Math.PI) * 1.2; });
    // ¡Nace el brote!
    var brote = W.plantita(semilla.esp, 1, false); brote.position.set(0, 0.17, 0); brote.scale.setScalar(0.01); parcela.add(brote);
    await M.animar(1.2, function (k) { brote.scale.setScalar(0.01 + k * 2.6); }, 'rebote');
    M.chispas(parcela, 16);
    var pl = PW.progreso.estado.plantita;
    ju.celebrar();
    if (!pl.sembrada) {
      pl.sembrada = true; pl.especie = semilla.esp; pl.etapa = 1;
      PW.progreso.estado.hoy.plantaVista = true;
      PW.progreso.guardar();
      await juana(PW.nombre() ? '¡Es la plantita de ' + PW.nombre() + '!' : '¡Es tu plantita!');
      await s.voz('Crecerá un poquito cada día.');
    } else await juana('¡Qué bien cuidas las plantas!');
    ctx.terminar();
  }

  PW.actividades.huerto = { titulo: 'El Huerto de la Minga', crear: crear, iniciar: iniciar };
})();
