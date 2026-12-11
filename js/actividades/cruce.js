/* =========================================================
   actividades/cruce.js — EL CRUCE SEGURO (3D)
   Inserción: Seguridad Vial y Movilidad Sostenible.
   Inteligencias: corporal-kinestésica, espacial.
   Paso 1: Semáforo en movimiento · Paso 2: Ayuda a cruzar ·
   Paso 3: ¿Seguro o peligroso? (escenas 3D y pulgares)
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, M = PW.M3, W = PW.W3, A = PW.A3, O = PW.O3, P = PW.P3;
  PW.actividades = PW.actividades || {};

  var SECUENCIAS = [
    ['verde', 'amarillo', 'rojo', 'verde', 'amarillo', 'rojo'],
    ['rojo', 'verde', 'amarillo', 'rojo', 'verde', 'amarillo'],
    ['amarillo', 'rojo', 'verde', 'rojo', 'verde', 'amarillo']
  ];
  var FRASE = { rojo: '¡Rojo, estatua!', verde: '¡Verde, marcha!', amarillo: '¡Amarillo, atento!' };
  var SITUACION = {
    cebra: { seguro: true, txt: 'Cruzar por el paso cebra con un adulto.', bien: '¡Sí! Así se cruza seguro.' },
    pelota: { seguro: false, txt: 'Jugar con la pelota en la calle.', bien: '¡Cuidado! Eso es peligroso.' },
    silla: { seguro: true, txt: 'Ir en silla de auto con cinturón.', bien: '¡Sí! El cinturón nos cuida.' },
    correr: { seguro: false, txt: 'Correr solo por la calle.', bien: '¡Cuidado! Siempre con un adulto.' }
  };
  /* Vistas de cada momento. giro/polar/min limitan la cámara orbital: el niño puede
     girar un poco, pero nunca ponerse detrás de un objeto grande (semáforo, botón,
     pulgares) ni tan cerca que ese objeto tape a los personajes o a las opciones. */
  var VISTA = { pos: [0, 2.7, 6], obj: [0, 0.6, 0.2], min: 4.2, max: 9, giro: 0.55, polar: [0.7, 1.35] };
  var VISTA_SEMAFORO = { pos: [0.5, 2.2, 5.9], obj: [0.55, 1.15, 1.3], min: 3.8, max: 7, giro: 0.5, polar: [0.95, 1.45] };
  // Cruzar: más alejada y mirando más arriba, para que los DOS semáforos entren enteros en la pantalla
  // (antes la punta del semáforo se cortaba arriba). Casi sin giro ni zoom: la vista siempre centrada.
  var VISTA_CRUZAR = { pos: [0.2, 3.4, 7.2], obj: [0, 1.1, 0], min: 6.8, max: 8.4, giro: 0.15, polar: [1.15, 1.32] };
  var VISTA_PULGARES = { pos: [0, 3.0, 6.2], obj: [0, 0.7, 0.6], min: 5.5, max: 8.5, giro: 0.4, polar: [1.0, 1.18] };

  function crear() {
    var e = A.base({ vista: VISTA, radio: 6.6, quindi: [-2.6, 2.1, 1.6] });
    // Calle con línea amarilla, veredas y paso cebra
    var calle = W.cajaRedonda(12.4, 0.06, 1.8, 0.02, '#8C8698'); calle.position.set(0, 0.07, 0); e.three.add(calle);
    for (var i = 0; i < 24; i++) { var x0 = -6 + i * 0.55; if (Math.abs(x0) > 0.9) e.three.add(W.malla(W.geo.caja(), W.mat('#FFE680'), [0.3, 0.01, 0.06], [x0, 0.105, 0], false)); }
    [-1, 1].forEach(function (s) { var v = W.cajaRedonda(12.4, 0.16, 0.7, 0.04, '#E6DCCF'); v.position.set(0, 0.1, s * 1.25); e.three.add(v); });
    e.three.add(O.cebra(1.4, 1.7, 5));
    // Semáforos
    e.semaforo = O.semaforo(2.0); e.semaforo.position.set(-1.4, 0.18, -1.25); e.three.add(e.semaforo);
    e.peaton = O.semaforoPeaton(); e.peaton.position.set(1.05, 0.18, -1.25); e.three.add(e.peaton);
    // Casitas andinas al fondo y árboles
    [[-3.6, '#FFC8DD'], [-1.6, '#BDE0FE'], [0.6, '#CDEAC0'], [2.7, '#FFD6A5'], [4.6, '#FFF3E0']].forEach(function (c, k) { e.three.add(W.casa(c[0], -2.8, 1.05, c[1], k % 2 ? '#C9542F' : '#D9653B')); });
    var arb = [W.arbol(-4.6, 2.4, 0.9), W.arbol(4.5, 2.5, 1, 'oscuro'), W.arbol(-2.6, -1.75, 0.7), W.arbol(3.4, -1.75, 0.7, 'oscuro')];
    arb.forEach(function (a) { e.three.add(a); }); W.mecer(e, arb);
    W.flores(e, 60, 6.5, 2.2);
    // Autos que circulan (y se detienen cuando los peatones tienen verde)
    e.autos = [{ g: O.auto('#EF476F'), dir: 1, z: 0.42, x: -5 }, { g: O.auto('#3A8FC8'), dir: -1, z: -0.42, x: 3 }];
    e.autos.forEach(function (a) { a.g.position.set(a.x, 0.1, a.z); a.g.rotation.y = a.dir > 0 ? 0 : Math.PI; e.three.add(a.g); });
    e.trafico = true;
    e.al(function (t, dt) {
      e.autos.forEach(function (a) {
        a.g.visible = e.trafico;
        if (!e.trafico) return;
        var x = a.g.position.x, antes = a.dir > 0 ? (x > -1.9 && x < -1.0) : (x < 1.9 && x > 1.0);
        if (!(e.peaton.verde && antes)) {
          a.g.position.x += a.dir * dt * 1.6;
          a.g.ruedas.forEach(function (r) { r.rotation.y += dt * 8 * a.dir; });
        }
        if (a.g.position.x > 6.5) a.g.position.x = -6.5;
        if (a.g.position.x < -6.5) a.g.position.x = 6.5;
      });
    });
    // Personajes
    e.agente = P.agente().en(e, 'agente', 2.1, 0.18, 1.45, -0.5);
    e.mateo = P.mateo().en(e, 'mateo', 0.4, 0.18, 1.9, 0);
    return e;
  }

  async function iniciar(e, ctx) {
    var s = ctx.s, ag = e.agente, mt = e.mateo;
    function agente(t, o) { return s.voz(t, Object.assign({ quien: 'agente', ancla: ag.ancla(o && o.suave) }, o || {})); }
    function agenteYa(t, o) { return PW.voz.hablar(t, Object.assign({ quien: 'agente', ancla: ag.ancla(o && o.suave) }, o || {})); }
    await s.esperar(400);
    ag.saltar(0.2); PW.audio.tocar('silbato');
    await agente('¡Hola! Soy el agente.');

    /* ---- Paso 1: Semáforo en movimiento ---- */
    // El semáforo grande va en la vereda, a la izquierda de Mateo y lejos de la cámara:
    // antes estaba casi pegado a ella y, al moverse la cámara, quedaba gigante al frente.
    var grande = O.semaforo(1.4); grande.position.set(-0.7, 0.18, 1.2); grande.scale.setScalar(0.01); e.three.add(grande);
    M.animar(0.6, function (k) { grande.scale.setScalar(0.01 + 0.99 * k); }, 'rebote');
    e.evitar = [grande];   // Quindi tampoco se pone delante del semáforo
    await M.fijarVista(VISTA_SEMAFORO);
    await s.voz(['¡Ponte de pie!', 'Haz lo que dice el semáforo.'], { instruccion: true });
    var sec = SECUENCIAS[ctx.variante];
    for (var i = 0; i < sec.length; i++) {
      var c = sec[i];
      grande.encender(c); e.semaforo.encender(c);
      M.chispas(grande, 6);
      PW.audio.tocar(c === 'rojo' ? 'silbato' : 'chispa');
      if (c === 'rojo') mt.hacer(null).expresion('sorpresa');
      else if (c === 'verde') mt.hacer('marchar', 1.2).expresion('celebra');
      else mt.hacer('esperar').expresion('pensativo');
      await agente(FRASE[c], { suave: 'quieta' });   // la cámara se queda quieta: el semáforo siempre a la vista
      await s.esperar(2600);
    }
    mt.hacer(null).expresion('feliz'); grande.encender(null);
    M.animar(0.4, function (k) { grande.scale.setScalar(1 - k + 0.001); }).then(function () { grande.visible = false; e.evitar = []; });
    mt.caminarA(new T.Vector3(0.25, 0.18, 1.35), 0.8);
    ctx.paso(1);

    /* ---- Paso 2: Ayuda a cruzar (3 cruces) ---- */
    await M.fijarVista(VISTA_CRUZAR);
    // El semáforo PEATONAL es el protagonista: más grande y con un aro de luz que late con su color
    e.peaton.scale.setScalar(1.5);
    var aroMat = new T.MeshBasicMaterial({ color: '#FF3B5C', transparent: true, opacity: 0.9 });
    var aro = W.malla(new T.TorusGeometry(0.33, 0.045, 10, 36), aroMat, null, [0, 1.6, 0.13], false); aro.userData.sinBrillo = true;
    e.peaton.add(aro);
    var tLuz = 0;
    e.al(function (t, dt) {
      tLuz += dt;
      var k = Math.max(0, 1 - tLuz / 1.2);   // al cambiar: el aro crece y brilla, luego late suave
      aro.scale.setScalar(1 + k * 0.5 + Math.sin(t * (e.peaton.verde ? 7 : 3)) * 0.06);
      aroMat.opacity = 0.65 + k * 0.35;
    });
    var mama = P.familiar('mama').en(e, 'mama', -0.25, 0.18, 1.35, Math.PI);
    mt.grupo.rotation.y = Math.PI;
    // Botón 3D "cruzar" con el muñequito verde
    var boton = new T.Group();
    var disco = W.malla(new T.CylinderGeometry(0.45, 0.45, 0.14, 40), W.matPropio('#2FB36B', { r: 0.35 })); disco.rotation.x = Math.PI / 2; boton.add(disco);
    boton.add(W.malla(new T.TorusGeometry(0.45, 0.045, 10, 40), W.mat('#FFFFFF')));
    var vm = W.mat('#FFFFFF', { e: '#FFFFFF', ei: 0.3 });
    boton.add(W.malla(W.geo.esfera(), vm, 0.07, [0, 0.2, 0.1]), W.malla(W.geo.capsula(), vm, [0.1, 0.12, 0.06], [0, 0.02, 0.1]));
    [-1, 1].forEach(function (sg) { var p = W.malla(W.geo.capsula(), vm, [0.055, 0.09, 0.05], [sg * 0.06, -0.18, 0.1]); p.rotation.z = sg * 0.45; boton.add(p); });
    // (en horizontal estaba en x 2.5 y quedaba cortado en el borde derecho de la pantalla)
    if (innerWidth < innerHeight * 0.8) boton.position.set(1.0, 0.62, 2.6); else boton.position.set(1.75, 0.9, 2.3);
    boton.lookAt(0.6, 2.4, 6); e.three.add(boton);
    A.flotar(e, boton, 0.05);
    // El agente se pasa a la vereda de la izquierda (rodeando a la familia):
    // a la derecha quedaba justo detrás del botón y el botón lo tapaba.
    ag.caminarA(new T.Vector3(0.9, 0.18, 2.15), 0.7)
      .then(function () { return ag.caminarA(new T.Vector3(-1.25, 0.18, 1.6), 1.0); })
      .then(function () { ag.mirarA(0, 1.35); });
    await s.voz(['Ayúdalos a cruzar.', 'Toca cruzar con el verde.'], { instruccion: true });
    var verde = false, cruzando = false, cruces = 0, lado = 1;
    function luz(v, sinSonido) {
      verde = v; e.peaton.poner(v); e.semaforo.encender(v ? 'rojo' : 'verde'); M.guiar(boton, v);
      aroMat.color.set(v ? '#2FD67A' : '#FF3B5C'); tLuz = 0;
      if (sinSonido) return;
      // Sonido distinto para cada color: el niño se da cuenta aunque no esté mirando el semáforo
      PW.audio.tocar(v ? 'peatonVerde' : 'peatonRojo');
      M.chispas(e.peaton, v ? 12 : 6, v ? '#2FD67A' : '#FF3B5C');
    }
    luz(false, true);
    s.cada(function () { if (!cruzando && cruces < 3) luz(!verde); }, 5000);
    await new Promise(function (res) {
      M.tocable(boton, {
        alTocar: async function () {
          if (cruzando || cruces >= 3) return;
          A.rebotar(boton);
          if (!verde) {
            PW.audio.tocar('silbato');
            mama.saltar(0.08); mt.saltar(0.08);
            agenteYa('¡Alto! Espera el verde.', { opcional: true, suave: 'quieta' });   // la cámara no se mueve: el semáforo siempre a la vista
            return;
          }
          cruzando = true;
          agenteYa('¡Ahora sí, crucen!', { opcional: true, suave: 'quieta' });
          var zDest = lado > 0 ? -1.3 : 1.35;
          await Promise.all([mama.caminarA(new T.Vector3(-0.25, 0.18, zDest), 2.6), mt.caminarA(new T.Vector3(0.25, 0.18, zDest), 2.6)]);
          mama.grupo.rotation.y = mt.grupo.rotation.y = lado > 0 ? 0 : Math.PI;
          lado = -lado; cruces++; cruzando = false;
          mt.celebrar(); M.chispas(mt.grupo, 12); PW.voz.felicitar();
          if (cruces >= 3) { M.quitarTocable(boton); M.guiar(boton, false); res(); }
        }
      });
    });
    await PW.voz.esperarSilencio();
    boton.visible = false; luz(false, true); M.guiar(boton, false);
    aro.visible = false; e.peaton.scale.setScalar(1);
    ctx.paso(2);

    /* ---- Paso 3: ¿Seguro o peligroso? ---- */
    e.trafico = false;
    await M.fijarVista(VISTA_PULGARES);
    // Los pulgares van abajo, al frente y separados: no tapan al agente ni la situación
    // (y la vista es un poco más alta para que no se corten en el borde de la pantalla)
    var arriba = O.pulgar(true), abajo = O.pulgar(false);
    arriba.position.set(-0.85, 0.55, 2.6); abajo.position.set(0.85, 0.55, 2.6);
    [arriba, abajo].forEach(function (b) { b.lookAt(0, 3.0, 6.8); b.scale.setScalar(0.95); e.three.add(b); A.flotar(e, b, 0.04); });
    // El agente se hace a un lado para mirar la situación
    ag.caminarA(new T.Vector3(innerWidth < innerHeight * 0.8 ? 1.75 : 2.6, 0.18, 0.9), 0.9).then(function () { ag.mirarA(0, 2); });
    var orden = [['cebra', 'pelota', 'silla', 'correr'], ['pelota', 'silla', 'correr', 'cebra'], ['silla', 'correr', 'cebra', 'pelota']][ctx.variante];
    for (var k = 0; k < orden.length; k++) {
      var sit = SITUACION[orden[k]];
      var vineta = armar(orden[k]);
      await s.voz(sit.txt, { instruccion: true });
      if (k === 0) await A.explicarOpciones(s, [{ obj: arriba, frase: 'Pulgar arriba: es seguro.' }, { obj: abajo, frase: 'Pulgar abajo: es peligroso.' }], '¿Es seguro o peligroso?');
      else await A.explicarOpciones(s, [{ obj: arriba, frase: '¿Seguro?' }, { obj: abajo, frase: '¿O peligroso?' }]);
      while (true) {
        var r = await A.elegir(s, [arriba, abajo], { pregunta: '¿Es seguro o peligroso?' });
        A.rebotar(r.obj);
        if ((r.i === 0) === sit.seguro) {
          PW.audio.tocar('chispa'); M.chispas(r.obj, 14);
          await agente(sit.bien);
          break;
        }
        await s.voz('Probemos otra vez.');
      }
      vineta.limpiar();
    }
    await s.esperar(300);
    ctx.terminar();

    /* Arma cada situación en 3D, sobre la calle */
    function armar(id) {
      var extras = [], fns = [], sofi = null, auto = null;
      mama.grupo.visible = mt.grupo.visible = false;
      function ponerAuto(color, x, z, dir) { auto = O.auto(color); auto.position.set(x, 0.1, z); auto.rotation.y = dir > 0 ? 0 : Math.PI; e.three.add(auto); extras.push(auto); return auto; }
      if (id === 'cebra') {
        mama.grupo.visible = mt.grupo.visible = true;
        mama.grupo.rotation.y = mt.grupo.rotation.y = Math.PI; mama.hacer('caminar'); mt.hacer('caminar');
        e.peaton.poner(true);
        fns.push(function (t) { var z = 0.7 - ((t * 0.3) % 1.4); mama.grupo.position.set(-0.25, 0.18, z); mt.grupo.position.set(0.25, 0.18, z); });
      } else if (id === 'pelota') {
        sofi = P.sofi().en(e, 'sofi', 0.6, 0.18, 0.15, -1.2); sofi.hacer('caminar', 1.5).expresion('sorpresa');
        var bola = O.pelota(); bola.position.set(-0.4, 0.3, 0.1); bola.scale.setScalar(1.3); e.three.add(bola); extras.push(bola);
        ponerAuto('#3A8FC8', -4, 0.42, 1);
        fns.push(function (t) { bola.position.x = -0.4 - Math.abs(Math.sin(t)) * 0.4; bola.rotation.z = t * 4; bola.position.y = 0.3 + Math.abs(Math.sin(t * 3)) * 0.15; auto.position.x = -4 + ((t * 0.6) % 2.2); });
      } else if (id === 'silla') {
        var a = ponerAuto('#3BB273', 0, 0, 1); a.scale.setScalar(1.7);
        // Auto sin techo y Sofi con su silla más arriba: antes el techo y la carrocería la tapaban entera
        a.children[1].visible = a.children[2].visible = false;
        var silla = W.cajaRedonda(0.38, 0.45, 0.32, 0.06, '#9B5DE5'); silla.position.set(-0.2, 1.07, -0.12); e.three.add(silla); extras.push(silla);
        sofi = P.sofi().en(e, 'sofi', -0.15, 0.85, 0, 0); sofi.grupo.scale.setScalar(0.55);
        var cint = W.cajaRedonda(0.05, 0.36, 0.04, 0.01, '#FFD23F'); cint.position.set(-0.13, 1.2, 0.13); cint.rotation.z = 0.7; e.three.add(cint); extras.push(cint);
        fns.push(function (t) { a.position.y = 0.1 + Math.abs(Math.sin(t * 4)) * 0.02; });
      } else {
        mt.grupo.visible = true; mt.hacer('caminar', 2.2).expresion('celebra');
        ponerAuto('#EF476F', 4, -0.42, -1);
        fns.push(function (t) { mt.grupo.position.set(Math.sin(t * 1.2) * 1.4, 0.18, 0.1); mt.grupo.rotation.y = Math.cos(t * 1.2) > 0 ? Math.PI / 2 : -Math.PI / 2; auto.position.x = 4 - ((t * 0.6) % 2.4); });
      }
      fns.forEach(function (fn) { e.al(fn); });
      return {
        limpiar: function () {
          fns.forEach(function (fn) { var i = e.actualizar.indexOf(fn); if (i >= 0) e.actualizar.splice(i, 1); });
          extras.forEach(function (x) { x.visible = false; });
          if (sofi) { sofi.grupo.visible = false; delete e.actores.sofi; }
          mama.hacer(null); mt.hacer(null).expresion('feliz');
          e.peaton.poner(false);
        }
      };
    }
  }

  PW.actividades.cruce = { titulo: 'El Cruce Seguro', crear: crear, iniciar: iniciar };
})();
