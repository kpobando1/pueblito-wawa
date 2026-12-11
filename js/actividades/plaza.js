/* =========================================================
   actividades/plaza.js — LA PLAZA DE LOS VALORES (3D)
   Inserción: Cívica, Ética e Integridad.
   Inteligencias: lingüística, interpersonal.
   3 cuentos: compartir, el turno y la verdad.
   Cada opción se ve como una escena animada en un pedestal
   (se entiende solo mirándola) y se explica en voz alta.
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, M = PW.M3, W = PW.W3, A = PW.A3, O = PW.O3, P = PW.P3;
  PW.actividades = PW.actividades || {};
  var VISTA = { pos: [0, 2.5, 6.2], obj: [0, 0.8, 0.6], min: 3, max: 9 };

  /* Objetos de "compartir" y "romper" según la variante del día */
  var COSA = [
    { crear: function (n) { return O.bloques(n); }, frase: 'Sofi tiene muchos bloques.', ninguno: 'Yo no tengo ninguno.', a: '¿Compartir los bloques con Mateo?', b: '¿O quedarte con todos?' },
    { crear: function (n) { return O.galletas(n); }, frase: 'Sofi tiene muchas galletas.', ninguno: 'Yo no tengo ninguno.', a: '¿Compartir las galletas con Mateo?', b: '¿O quedarte con todas?' },
    { crear: function (n) { return O.crayones(n); }, frase: 'Sofi tiene muchos crayones.', ninguno: 'Yo no tengo ninguno.', a: '¿Compartir los crayones con Mateo?', b: '¿O quedarte con todos?' }
  ];
  var ROMPE = [
    { frase: 'Jugando, se rompió una maceta.', b: '¿O esconder la maceta?' },
    { frase: 'Jugando, se rompió un vaso.', b: '¿O esconder el vaso?' },
    { frase: 'Jugando, se rompió una maceta.', b: '¿O esconder la maceta?' }
  ];

  function crear() {
    var e = A.base({ vista: VISTA, radio: 6.8, pasto: '#5FC744', quindi: [-2.7, 2.2, 1.4] });
    // Piso de piedra de la plaza
    var piso = W.cil('#E6DCCF', 3.4, 0.06, [0, 0.07, -0.4], { r: 0.9 }); e.three.add(piso);
    var anillo = W.malla(new T.TorusGeometry(2.6, 0.04, 6, 64), W.mat('#CFC2B2'), null, [0, 0.1, -0.4]); anillo.rotation.x = Math.PI / 2; e.three.add(anillo);
    e.pileta = O.pileta(); e.pileta.position.set(0, 0.08, -2.1); e.pileta.scale.setScalar(0.85); e.three.add(e.pileta);
    e.al(function (t) { e.pileta.animar(t); });
    e.columpio = O.columpio(); e.columpio.position.set(-3.1, 0.08, -1.6); e.columpio.rotation.y = 0.5; e.three.add(e.columpio);
    e.al(function (t) { e.columpio.asiento.rotation.x = Math.sin(t * 1.6) * 0.25; });
    [[2.9, -1.5, -0.6], [-1.2, -3.2, 0.2]].forEach(function (b) { var bc = O.banca(); bc.position.set(b[0], 0.08, b[1]); bc.rotation.y = b[2]; e.three.add(bc); });
    var arb = [W.arbol(3.6, -2.8, 1.4), W.arbol(-4.2, 0.8, 1.1, 'oscuro'), W.arbol(4.4, 1.6, 0.9), W.arbol(-3.6, -3.4, 1.1, 'eucalipto')];
    arb.forEach(function (a) { e.three.add(a); }); W.mecer(e, arb);
    var ban = O.banderines(5); ban.position.set(0, 2.6, -2.6); e.three.add(ban);
    [['#EF476F', -2.2], ['#FFD23F', -1.9], ['#3A8FC8', -1.6]].forEach(function (g) { var gl = O.globo(g[0]); gl.position.set(2.4, 0.8, g[1] + 0.6); e.three.add(gl); A.flotar(e, gl, 0.08, 1.2); });
    W.flores(e, 70, 6.7, 3.6);
    e.sofi = P.sofi().en(e, 'sofi', -0.7, 0.1, 0.2, 0.25);
    e.mateo = P.mateo().en(e, 'mateo', 0.7, 0.1, 0.2, -0.25);
    e.juana = P.juana().en(e, 'juana', 2.3, 0.1, -0.6, -0.7);
    e.juana.grupo.visible = false;
    return e;
  }

  /** Pedestal redondo para una opción, con mini personajes actuándola. */
  function pedestal(e, x, color) {
    var g = new T.Group(), vert = innerWidth < innerHeight * 0.8;
    // En celular vertical, los pedestales se acercan para que no queden cortados
    g.position.set(vert ? x * 0.6 : x, 0.08, 1.85); if (vert) g.scale.setScalar(0.72);
    var base = W.malla(new T.CylinderGeometry(0.95, 1.0, 0.2, 40), W.matPropio(color, { r: 0.4 }), null, [0, 0.1, 0]); g.add(base);
    var tope = W.malla(new T.CylinderGeometry(0.88, 0.88, 0.04, 40), W.matPropio('#FFF8EC', { r: 0.6 }), null, [0, 0.22, 0]); g.add(tope);
    var aro = W.malla(new T.TorusGeometry(0.97, 0.04, 8, 40), W.mat('#FFFFFF'), null, [0, 0.2, 0]); aro.rotation.x = Math.PI / 2; g.add(aro);
    e.three.add(g);
    g.escenario = new T.Group(); g.escenario.position.y = 0.24; g.add(g.escenario);
    g.mini = [];
    return g;
  }
  /** Mini personaje dentro de un pedestal (no se registra como actor que habla). */
  function mini(e, ped, tipo, x, z, rot) {
    var a = P[tipo](); a.grupo.scale.setScalar(0.58);
    a.grupo.position.set(x, 0, z); a.grupo.rotation.y = rot || 0;
    ped.escenario.add(a.grupo); e.al(a._upd);
    ped.mini.push(a);
    return a;
  }
  function vaciar(e, ped) {
    ped.mini.forEach(function (a) { var i = e.actualizar.indexOf(a._upd); if (i >= 0) e.actualizar.splice(i, 1); });
    ped.mini = [];
    (ped.fns || []).forEach(function (fn) { var i = e.actualizar.indexOf(fn); if (i >= 0) e.actualizar.splice(i, 1); });
    ped.fns = [];
    while (ped.escenario.children.length) ped.escenario.remove(ped.escenario.children[0]);
  }
  function anim(e, ped, fn) { ped.fns = ped.fns || []; ped.fns.push(fn); e.al(fn); }

  async function iniciar(e, ctx) {
    var s = ctx.s, sofi = e.sofi, mateo = e.mateo, juana = e.juana;
    var cosa = COSA[ctx.variante], rompe = ROMPE[ctx.variante];
    function dice(actor, t) { return s.voz(t, { quien: actor.clave, ancla: actor.ancla() }); }
    var izq = pedestal(e, -1.9, '#2FB36B'), der = pedestal(e, 1.9, '#9B5DE5');
    var corazon = O.corazon(); corazon.position.set(0, 1.9, 0.3); corazon.scale.setScalar(0.01); e.three.add(corazon);
    e.al(function (t) { corazon.rotation.y = Math.sin(t * 2) * 0.4; });
    function crecerCorazon() {
      PW.audio.tocar('corazon');
      M.corazones(corazon, 6);
      return M.animar(0.9, function (k) { corazon.scale.setScalar(0.01 + k * 1.6); }, 'rebote');
    }
    function ocultarCorazon() { return M.animar(0.4, function (k) { corazon.scale.setScalar(1.6 * (1 - k) + 0.01); }); }

    /* Escena genérica: arma opciones, explica, espera la elección correcta */
    async function cuento(c) {
      vaciar(e, izq); vaciar(e, der);
      c.armar();
      await M.volverVista(0.8);
      await c.intro();
      await A.explicarOpciones(s, [{ obj: izq, frase: c.a }, { obj: der, frase: c.b }], '¿Qué decides?');
      var correcta = 0;
      while (true) {
        var r = await A.elegir(s, [izq, der], { pregunta: '¿Qué decides?' });
        A.rebotar(r.obj);
        if (r.i === correcta) { await c.bien(); break; }
        await c.mal();
        await s.voz('Elijamos otra vez.');
        c.restaurar();
      }
      await ocultarCorazon();
    }

    await s.esperar(400);

    /* ---- Cuento 1: Compartir ---- */
    var montonSofi = cosa.crear(6); montonSofi.position.set(-0.45, 0.62, 0.45); montonSofi.scale.setScalar(1.2); e.three.add(montonSofi);
    await cuento({
      a: cosa.a, b: cosa.b,
      armar: function () {
        // Opción A: Sofi le da la mitad a Mateo, los dos felices
        var s1 = mini(e, izq, 'sofi', -0.32, 0, 0.6), m1 = mini(e, izq, 'mateo', 0.32, 0, -0.6);
        s1.hacer('dar').expresion('celebra'); m1.expresion('celebra');
        var pila = cosa.crear(3); pila.scale.setScalar(0.7); izq.escenario.add(pila);
        anim(e, izq, function (t) { var u = (Math.sin(t * 1.6) + 1) / 2; pila.position.set(-0.15 + u * 0.3, 0.42 + Math.sin(u * Math.PI) * 0.12, 0.12); });
        // Opción B: Sofi abraza todo y Mateo queda triste
        var s2 = mini(e, der, 'sofi', -0.25, 0, 0.3), m2 = mini(e, der, 'mateo', 0.38, 0, -0.5);
        s2.hacer('abrazar').expresion('pensativo'); m2.expresion('triste');
        var todo = cosa.crear(6); todo.scale.setScalar(0.65); todo.position.set(-0.22, 0.38, 0.2); der.escenario.add(todo);
        anim(e, der, function (t) { s2.grupo.rotation.y = 0.3 + Math.sin(t * 1.2) * 0.35; });
      },
      intro: async function () {
        sofi.expresion('feliz'); mateo.expresion('pensativo');
        await s.voz(cosa.frase);
        mateo.expresion('triste');
        await dice(mateo, cosa.ninguno);
      },
      bien: async function () {
        sofi.hacer('dar').expresion('celebra');
        var mitad = cosa.crear(3); mitad.scale.setScalar(1.2); mitad.position.copy(montonSofi.position); mitad.userData.esMitad = true; e.three.add(mitad);
        M.llevar(mitad, new T.Vector3(0.45, 0.62, 0.45), 0.9, 0.5);
        await dice(sofi, '¡Toma, compartamos!');
        mateo.expresion('celebra'); mateo.celebrar();
        await dice(mateo, '¡Gracias, Sofi!');
        sofi.hacer(null); crecerCorazon(); sofi.celebrar();
        await s.voz('¡Compartir nos hace felices!');
      },
      mal: async function () {
        sofi.hacer('abrazar').expresion('pensativo'); mateo.expresion('triste');
        await dice(mateo, 'Me siento triste.');
        PW.guia.expresion('pensativo');
        await s.voz('¿Cómo se siente Mateo?');
        PW.guia.expresion('feliz');
      },
      restaurar: function () { sofi.hacer(null).expresion('feliz'); mateo.expresion('pensativo'); }
    });
    ctx.paso(1);
    montonSofi.visible = false; e.three.children.forEach(function (o) { if (o.userData && o.userData.esMitad) o.visible = false; });
    await s.esperar(400);

    /* ---- Cuento 2: El turno en el columpio ---- */
    await M.animar(0.6, function (k) { sofi.grupo.position.x = -0.7 - k * 1.4; sofi.grupo.position.z = 0.2 - k * 1.3; });
    sofi.grupo.visible = true;
    var colG = e.columpio;
    await cuento({
      a: '¿Esperar su turno?', b: '¿O empujar a Sofi?',
      armar: function () {
        var col = O.columpio(); col.scale.setScalar(0.42); col.position.set(-0.25, 0, -0.2); izq.escenario.add(col);
        var s1 = mini(e, izq, 'sofi', -0.25, -0.2, 0); col.asiento.add(s1.grupo); s1.grupo.position.set(0, -1.15, 0); s1.grupo.scale.setScalar(1.35);
        var m1 = mini(e, izq, 'mateo', 0.45, 0.1, -0.4); m1.hacer('esperar').expresion('feliz');
        anim(e, izq, function (t) { col.asiento.rotation.x = Math.sin(t * 2) * 0.35; });
        var s2 = mini(e, der, 'sofi', -0.15, 0, 0.4), m2 = mini(e, der, 'mateo', 0.32, 0.05, -1.2);
        s2.expresion('triste'); m2.hacer('empujar').expresion('pensativo');
        anim(e, der, function (t) { var pu = Math.max(0, Math.sin(t * 5)); s2.grupo.position.x = -0.15 - pu * 0.18; s2.grupo.rotation.z = pu * 0.3; });
      },
      intro: async function () {
        mateo.caminarA(new T.Vector3(-1.4, 0.1, -0.3), 1);
        await s.voz('Hay fila para el columpio.');
        mateo.saltar(0.15);
        await dice(mateo, '¡Yo quiero subir ya!');
      },
      bien: async function () {
        mateo.hacer('esperar').expresion('feliz');
        await dice(mateo, 'Espero mi turno.');
        sofi.celebrar();
        await dice(sofi, '¡Gracias, Mateo!');
        crecerCorazon(); mateo.hacer(null); mateo.celebrar();
        await s.voz('¡Esperar el turno es justo!');
      },
      mal: async function () {
        mateo.hacer('empujar'); sofi.expresion('triste'); sofi.saltar(0.1);
        await dice(sofi, '¡Ay! Me empujaste.');
        mateo.hacer(null).expresion('pensativo');
        PW.guia.expresion('pensativo');
        await s.voz('¿Cómo se siente Sofi?');
        PW.guia.expresion('feliz');
      },
      restaurar: function () { sofi.expresion('feliz'); mateo.expresion('feliz'); }
    });
    ctx.paso(2);
    await s.esperar(400);

    /* ---- Cuento 3: La verdad ---- */
    sofi.grupo.position.set(-0.8, 0.1, 0.2); mateo.grupo.position.set(0.1, 0.1, 0.4); mateo.grupo.rotation.y = 0.3;
    var rota = O.maceta(true); rota.position.set(0.55, 0.1, 0.6); rota.scale.setScalar(1.4); rota.visible = false; e.three.add(rota);
    await cuento({
      a: '¿Decir la verdad?', b: rompe.b,
      armar: function () {
        var m1 = mini(e, izq, 'mateo', -0.3, 0, 0.7), j1 = mini(e, izq, 'juana', 0.35, -0.05, -0.7);
        m1.hablando(true); m1.hacer('senalar'); j1.expresion('feliz');
        var r1 = O.maceta(true); r1.scale.setScalar(0.9); r1.position.set(0.05, 0, 0.35); izq.escenario.add(r1);
        anim(e, izq, function (t) { m1.habla = Math.sin(t * 2) > -0.3; m1.aplicarBoca(); });
        var m2 = mini(e, der, 'mateo', 0, 0, Math.PI * 0.9); m2.hacer('esconder').expresion('pensativo');
        var r2 = O.maceta(true); r2.scale.setScalar(0.9); r2.position.set(0, 0.1, -0.25); der.escenario.add(r2);
        der.escenario.add(W.arbusto(0.05, -0.45, 1.1));
        anim(e, der, function (t) { m2.grupo.position.x = Math.sin(t * 2.4) * 0.05; });
      },
      intro: async function () {
        PW.audio.tocar('crash'); rota.visible = true; M.chispas(rota, 10);
        sofi.expresion('sorpresa'); mateo.expresion('sorpresa'); sofi.saltar(0.15); mateo.saltar(0.15);
        await s.voz(rompe.frase);
        juana.grupo.visible = true; juana.grupo.position.set(2.6, 0.1, -0.4);
        await juana.caminarA(new T.Vector3(1.4, 0.1, 0.1), 1.2);
        await juana.mirarA(0.3, 0.6);
        juana.expresion('pensativo');
        await dice(juana, '¿Qué pasó aquí?');
      },
      bien: async function () {
        mateo.expresion('pensativo');
        await dice(mateo, 'Fuimos nosotros. Perdón.');
        juana.expresion('celebra');
        await dice(juana, 'Gracias por decir la verdad.');
        crecerCorazon(); mateo.celebrar(); sofi.celebrar();
        await s.voz('¡Decir la verdad es valiente!');
      },
      mal: async function () {
        mateo.hacer('esconder'); juana.expresion('triste');
        await dice(juana, 'Me siento triste.');
        mateo.hacer(null);
        PW.guia.expresion('pensativo');
        await s.voz('¿Cómo se siente Mama Juana?');
        PW.guia.expresion('feliz');
      },
      restaurar: function () { juana.expresion('pensativo'); mateo.expresion('sorpresa'); }
    });
    ctx.terminar();
  }

  PW.actividades.plaza = { titulo: 'La Plaza de los Valores', crear: crear, iniciar: iniciar };
})();
