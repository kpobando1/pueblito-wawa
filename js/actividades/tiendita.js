/* =========================================================
   actividades/tiendita.js — LA TIENDITA DEL AHORRO (3D)
   Inserción: Educación Financiera.
   Inteligencias: lógico-matemática, interpersonal.
   Paso 1: Necesito o quiero · Paso 2: Pagar · Paso 3: Alcancía
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, M = PW.M3, W = PW.W3, A = PW.A3, O = PW.O3, P = PW.P3;
  PW.actividades = PW.actividades || {};

  var CAT = { agua: 'necesito', pan: 'necesito', abrigo: 'necesito', pelota: 'quiero', caramelo: 'quiero', robot: 'quiero' };
  /* Lo que dice Doña Rosita al tomar y al acertar cada cosa */
  var DECIR = {
    agua: ['¡Agua!', '¡Ajá! El agua la necesitamos.'],
    pan: ['¡Pan!', '¡Ajá! La comida la necesitamos.'],
    abrigo: ['¡Un abrigo!', '¡Ajá! La ropa nos abriga.'],
    pelota: ['¡Una pelota!', 'Ajá, la pelota la queremos.'],
    caramelo: ['¡Un caramelo!', 'Ajá, el caramelo lo queremos.'],
    robot: ['¡Un robot!', 'Ajá, el robot lo queremos.']
  };
  var ORDEN = [['agua', 'pelota', 'pan', 'caramelo', 'abrigo', 'robot'], ['robot', 'pan', 'pelota', 'agua', 'caramelo', 'abrigo'], ['caramelo', 'abrigo', 'robot', 'pan', 'agua', 'pelota']];
  var FRUTAS_VAR = [['manzana', 'platano', 'naranja'], ['uvas', 'mango', 'pina'], ['frutilla', 'naranjilla', 'sandia']];
  var NOMBRE_FRUTA = { manzana: 'la manzana', platano: 'el plátano', naranja: 'la naranja', uvas: 'las uvas', mango: 'el mango', pina: 'la piña', frutilla: 'la frutilla', naranjilla: 'la naranjilla', sandia: 'la sandía' };
  var NUM = ['uno', 'dos', 'tres', 'cuatro', 'cinco'];
  // giro/polar/min: la cámara gira un poco, pero no se mete detrás del mostrador ni sube tanto
  // que el toldo tape a Doña Rosita (ni baja tanto que el mostrador tape las monedas)
  var VISTA = { pos: [0, 2.5, 6.4], obj: [0, 0.9, -0.2], min: 4.5, max: 9, giro: 0.6, polar: [0.95, 1.38] };
  var VISTA_MOSTRADOR = { pos: [0, 2.15, 3.3], obj: [0, 1.05, -1.0], min: 3.3, max: 6, giro: 0.5, polar: [1.05, 1.35] };
  /* Distribución del mostrador (paso 2 y 3), para que nada tape a Doña Rosita:
     a su izquierda la fruta con su precio (y luego el chanchito); a su derecha la bandeja. */
  var ROSITA_X = 0.2, TARIMA = 0.45, IZQ_X = -0.85, BANDEJA_X = 0.9;

  /* ---------------- Escena: la tiendita de barrio ---------------- */
  function crear() {
    var e = A.base({ vista: VISTA, radio: 6.5, pasto: '#5FC744', quindi: [-2.4, 1.9, 1.2] });
    var t = new T.Group(); e.three.add(t);
    var piso = W.cajaRedonda(5.4, 0.08, 3.3, 0.03, '#C99064'); piso.position.set(0, 0.08, -1.25); t.add(piso);
    for (var i = 0; i < 6; i++) { var tabla = W.malla(G().caja(), W.mat('#B07A4E'), [5.3, 0.005, 0.02], [0, 0.125, -2.7 + i * 0.55], false); t.add(tabla); }
    var pared = W.cajaRedonda(5.4, 2.7, 0.22, 0.06, '#FFD6A5'); pared.position.set(0, 1.35, -2.8); t.add(pared);
    var zocalo = W.cajaRedonda(5.42, 0.4, 0.24, 0.04, '#E8344E'); zocalo.position.set(0, 0.32, -2.78); t.add(zocalo);
    // Columnas y toldo a rayas
    [-1, 1].forEach(function (s) { t.add(W.cil('#A8703F', 0.09, 2.8, [s * 2.6, 1.4, -0.3])); });
    var toldo = new T.Group(); toldo.position.set(0, 2.75, -0.55); toldo.rotation.x = 0.45; t.add(toldo);
    for (var k = 0; k < 10; k++) {
      var franja = W.cajaRedonda(0.56, 0.05, 1.3, 0.02, k % 2 ? '#FFFFFF' : '#EF476F'); franja.position.x = -2.52 + k * 0.56; toldo.add(franja);
      toldo.add(W.esfera(k % 2 ? '#FFFFFF' : '#EF476F', [0.28, 0.12, 0.05], [-2.52 + k * 0.56, -0.02, 0.65]));
    }
    e.al(function (tt) { toldo.rotation.x = 0.45 + Math.sin(tt * 1.3) * 0.02; });
    // Letrero con una moneda
    var letrero = W.cajaRedonda(1.6, 0.42, 0.1, 0.06, '#A8703F'); letrero.position.set(0, 3.15, -0.3); t.add(letrero);
    var mon = W.moneda(); mon.rotation.x = Math.PI / 2; mon.position.set(0, 3.15, -0.22); mon.scale.setScalar(1.3); t.add(mon);
    e.al(function (tt) { mon.rotation.z = tt; });
    // Estantes con frascos de colores y frutas
    var cols = ['#EF476F', '#3BB273', '#FFD23F', '#3A8FC8', '#9B5DE5', '#FF8A3C', '#FF8FB1'];
    [1.35, 2.0].forEach(function (y, fila) {
      var est = W.cajaRedonda(4.6, 0.08, 0.4, 0.02, '#A8703F'); est.position.set(0, y, -2.5); t.add(est);
      for (var j = 0; j < 10; j++) {
        var x = -2.05 + j * 0.46, c = cols[(j + fila * 3) % 7];
        t.add(W.cil(c, 0.11, 0.26, [x, y + 0.17, -2.5], { r: 0.3 }), W.cil('#E7C08F', 0.12, 0.05, [x, y + 0.32, -2.5]));
      }
    });
    // Mostrador con balanza
    var most = W.cajaRedonda(3, 0.95, 0.72, 0.08, '#A8703F'); most.position.set(0, 0.55, -1.3); t.add(most);
    var tapa = W.cajaRedonda(3.2, 0.08, 0.88, 0.03, '#E7C08F'); tapa.position.set(0, 1.0, -1.3); t.add(tapa);
    var bal = new T.Group(); bal.position.set(1.25, 1.04, -1.45); t.add(bal);
    bal.add(W.cil('#FFD23F', 0.03, 0.5, [0, 0.25, 0], { m: 0.6, r: 0.3 }));
    var brazo = new T.Group(); brazo.position.y = 0.5; bal.add(brazo);
    var barra = W.cil('#FFD23F', 0.02, 0.6, [0, 0, 0], { m: 0.6, r: 0.3 }); barra.rotation.z = Math.PI / 2; brazo.add(barra);
    [-1, 1].forEach(function (s) { brazo.add(W.cil('#FFD23F', 0.12, 0.02, [s * 0.3, -0.18, 0], { m: 0.6, r: 0.3 })); });
    e.al(function (tt) { brazo.rotation.z = Math.sin(tt * 1.2) * 0.08; });
    // Canastas de frutas a los lados
    [[-2.1, -1.95, 'naranja'], [2.15, -1.95, 'manzana']].forEach(function (c) {
      var cn = W.canasta('#D6A15E'); cn.position.set(c[0], 0.12, c[1]); cn.scale.setScalar(0.8); t.add(cn);
      for (var q = 0; q < 4; q++) { var f = O.fruta(c[2]); f.position.set(c[0] + (q % 2 - 0.5) * 0.22, 0.5 + Math.floor(q / 2) * 0.12, c[1] + (q - 1.5) * 0.06); t.add(f); }
    });
    // Lámpara colgante cálida
    t.add(W.cil('#3D2C4E', 0.01, 0.5, [0, 2.45, -1.5]));
    var pantalla = W.malla(new T.ConeGeometry(0.25, 0.2, 20, 1, true), W.mat('#3BB273'), null, [0, 2.15, -1.5]); pantalla.material.side = T.DoubleSide; t.add(pantalla);
    t.add(W.esfera('#FFF6C9', 0.07, [0, 2.08, -1.5], { e: '#FFE9A0', ei: 1 }));
    var luz = new T.PointLight('#FFD58A', 0.8, 5, 2); luz.position.set(0, 2.0, -1.4); e.three.add(luz);
    // Afuera: árboles y flores
    var arb = [W.arbol(-4.4, -1.5, 1.1), W.arbol(4.5, -1.2, 1, 'oscuro'), W.arbol(-4, 2.6, 0.8, 'oscuro'), W.arbol(4.2, 2.8, 0.9)];
    arb.forEach(function (a) { e.three.add(a); }); W.mecer(e, arb);
    W.flores(e, 90, 6.4, 3.4);
    // Doña Rosita detrás del mostrador, sobre una tarima: así se le ve medio cuerpo
    // (antes su cabeza quedaba a la altura del mostrador y no se la veía)
    var tarima = W.cajaRedonda(0.9, TARIMA, 0.55, 0.04, '#8A5A3C'); tarima.position.set(ROSITA_X, 0.12 + TARIMA / 2, -2.05); t.add(tarima);
    e.rosita = P.rosita().en(e, 'rosita', ROSITA_X, 0.12 + TARIMA, -2.05);
    return e;
  }
  function G() { return W.geo; }

  /* ---------------- Actividad ---------------- */
  async function iniciar(e, ctx) {
    var s = ctx.s, rosita = e.rosita;
    function rosa(t, o) { return s.voz(t, Object.assign({ quien: 'rosita', ancla: rosita.ancla(o && o.suave) }, o || {})); }
    function rosaYa(t, o) { return PW.voz.hablar(t, Object.assign({ quien: 'rosita', ancla: rosita.ancla(o && o.suave) }, o || {})); }

    await s.esperar(400);
    rosita.saltar(0.2);
    await rosa('¡Hola! Bienvenido a mi tiendita.');

    /* ---- Paso 1: Necesito o quiero ---- */
    var canasta = W.canasta(); canasta.position.set(-1.7, 0.12, 0.25); canasta.scale.setScalar(1.35); e.three.add(canasta);
    // La casita (símbolo de "necesito") flota más arriba: así no tapa la canasta
    var casa = O.casita(); casa.position.set(-1.7, 1.5, 0.25); casa.scale.setScalar(1.4); e.three.add(casa);
    var nube = O.nube(); nube.position.set(1.7, 0.85, 0.25); nube.scale.setScalar(1.25); e.three.add(nube);
    A.flotar(e, casa, 0.06); A.flotar(e, nube, 0.08, 1.4);
    e.al(function (t) { casa.rotation.y = Math.sin(t) * 0.4; });
    var objs = ORDEN[ctx.variante].map(function (k, i) {
      var o = O[k](); o.userData.k = k;
      o.position.set(-2.1 + i * 0.84, 0.42, 1.85); o.scale.setScalar(1.5);   // un poco más adelante: no rozan la canasta ni la nube
      e.three.add(o); A.flotar(e, o, 0.05);
      return o;
    });
    await A.explicarOpciones(s, [
      { obj: canasta, frase: 'Aquí va lo que necesitamos.' },
      { obj: nube, frase: 'Aquí va lo que solo queremos.' }
    ], ['¿Lo necesitas o lo quieres?', 'Arrastra cada cosa.']);
    await new Promise(function (res) {
      var hechos = 0;
      objs.forEach(function (o) {
        A.arrastrable(s, o, {
          destinos: [{ obj: canasta, radio: 1.0, cat: 'necesito' }, { obj: nube, radio: 1.0, cat: 'quiero' }],
          alTomar: function () { rosaYa(DECIR[o.userData.k][0], { opcional: true, suave: 'quieta' }); },
          acepta: function (d) { return CAT[o.userData.k] === d.cat; },
          alColocar: function (d) {
            o.userData.quieto = true;
            var off = d.cat === 'necesito' ? [(hechos % 3 - 1) * 0.15, 0.35, 0] : [(hechos % 3 - 1) * 0.25, 0.45, 0.15];
            A.encajar(o, d.obj, off, 1.1);
            hechos++;
            rosita.celebrar();
            rosaYa(DECIR[o.userData.k][1], { suave: 'quieta' });   // la cámara no se mueve mientras juega
            if (hechos === 6) PW.voz.esperarSilencio().then(function () { return rosa('¡Muy bien! Primero lo que necesitamos.'); }).then(res);
          },
          alFallar: function () { rosaYa('Mmm... ¿seguro? Probemos otra vez.', { opcional: true, suave: 'quieta' }); }
        });
      });
    });
    ctx.paso(1);
    await s.esperar(500);
    [canasta, casa, nube].concat(objs).forEach(function (o) { M.animar(0.4, function (k) { o.scale.multiplyScalar(1 - k * 0.2); }).then(function () { o.visible = false; }); });

    /* ---- Paso 2: Pagar (3 compras) ---- */
    await M.fijarVista(VISTA_MOSTRADOR, 1.2);
    var banco = W.cajaRedonda(2.4, 0.5, 0.5, 0.08, '#C99064'); banco.position.set(0, 0.35, -0.15); e.three.add(banco);
    var bandeja = W.cajaRedonda(1.15, 0.05, 0.5, 0.02, '#E8A010'); bandeja.position.set(BANDEJA_X, 1.06, -1.0); e.three.add(bandeja);
    var frutas = FRUTAS_VAR[ctx.variante], precios = [2, 3, 4];
    for (var c = 0; c < 3; c++) await compra(frutas[c], precios[c], c === 0);
    ctx.paso(2);

    async function compra(fruta, precio, primera) {
      var f = O.fruta(fruta); f.position.set(IZQ_X, 1.3, -1.15); f.scale.setScalar(2.4); e.three.add(f);
      M.animar(0.5, function (k) { f.scale.setScalar(2.4 * k); }, 'rebote');
      e.al(function (t) { f.rotation.y = Math.sin(t * 1.5) * 0.4; });
      // Precio: monedas que flotan sobre la fruta
      var precioG = new T.Group(); precioG.position.set(IZQ_X, 1.85, -1.15); e.three.add(precioG);
      var slots = [];
      for (var i = 0; i < precio; i++) {
        var pm = W.moneda(); pm.rotation.x = Math.PI / 2; pm.position.x = (i - (precio - 1) / 2) * 0.36; precioG.add(pm);
        var slot = W.malla(new T.TorusGeometry(0.13, 0.02, 8, 24), W.mat('#FFFFFF', { t: 0.8 }), null, [BANDEJA_X + (i - (precio - 1) / 2) * 0.28, 1.1, -1.0]);
        slot.rotation.x = Math.PI / 2; e.three.add(slot); slots.push(slot);
      }
      var monedas = [];
      for (var j = 0; j < 5; j++) { var m = W.moneda(); m.position.set(-0.9 + j * 0.45, 0.72, -0.15); m.scale.setScalar(1.5); e.three.add(m); A.flotar(e, m, 0.04); monedas.push(m); }
      var nom = NOMBRE_FRUTA[fruta].replace(/^./, function (x) { return x.toUpperCase(); });
      rosita.hacer('senalar');
      await rosa(nom + (/^las /.test(NOMBRE_FRUTA[fruta]) ? ' cuestan ' : ' cuesta ') + NUM[precio - 1] + ' monedas.', { instruccion: true });
      rosita.hacer(null);
      if (primera) await s.voz('Pon las monedas en el mostrador.');
      await new Promise(function (res) {
        var n = 0;
        monedas.forEach(function (m) {
          A.arrastrable(s, m, {
            destinos: [{ obj: bandeja, radio: 1.0 }],
            acepta: function () { return n < precio; },
            alColocar: function () {
              m.userData.quieto = true;
              var slot = slots[n]; n++;
              A.encajar(m, slot, [0, 0.03, 0], 1.2);
              PW.audio.tocar('tin');
              var conteo = rosaYa(NUM[n - 1], { suave: 'quieta' });
              if (n === precio) {
                monedas.forEach(function (x) { if (!x.userData.quieto) { M.quitarTocable(x); M.guiar(x, false); } });
                conteo.then(function () {
                  rosita.celebrar(); M.chispas(f, 12);
                  M.animar(0.8, function (k) { f.position.x = IZQ_X * (1 - k); f.position.z = -1.15 + k * 1.6; f.position.y = 1.3 + Math.sin(k * Math.PI) * 0.6; f.scale.setScalar(2.4 * (1 - k)); }, 'suave');
                  return rosa('¡Gracias! Aquí tienes.');
                }).then(res);
              }
            }
          });
        });
      });
      [precioG].concat(monedas, slots).forEach(function (x) { x.visible = false; M.quitarTocable(x); });
      f.visible = false;
      await s.esperar(300);
    }

    /* ---- Paso 3: La alcancía ---- */
    // El chanchito va a un lado del mostrador: en el centro tapaba a Doña Rosita
    var chancho = O.chanchito(); chancho.position.set(IZQ_X, 1.04, -1.15); chancho.scale.setScalar(1.25); e.three.add(chancho);
    M.animar(0.6, function (k) { chancho.scale.setScalar(1.25 * k); }, 'rebote');
    var monedas = [];
    // Monedas sobre el banco (a 0.72: al flotar ya no se hunden en él)
    for (var q = 0; q < 3; q++) { var m3 = W.moneda(); m3.position.set(-0.45 + q * 0.45, 0.72, -0.15); m3.scale.setScalar(1.5); e.three.add(m3); A.flotar(e, m3, 0.04); monedas.push(m3); }
    await s.voz(['¡Sobraron monedas!', 'Guárdalas en el chanchito.'], { instruccion: true });
    await new Promise(function (res) {
      var n = 0;
      monedas.forEach(function (m) {
        A.arrastrable(s, m, {
          destinos: [{ obj: chancho, radio: 1.0 }],
          alColocar: function () {
            m.userData.quieto = true;
            A.encajar(m, chancho, [0, 0.95, 0], 1.0).then(function () {
              M.animar(0.3, function (k) { m.position.y -= 0.02; m.scale.setScalar(1.5 * (1 - k)); }).then(function () { m.visible = false; });
            });
            n++;
            PW.audio.tocar('tin');
            A.rebotar(chancho);
            var cuerpo = chancho.userData.cuerpo.material;
            cuerpo.emissive = new T.Color('#FFD23F'); cuerpo.emissiveIntensity = n * 0.12;
            var habla = PW.voz.hablar(NUM[n - 1]);
            if (n === 3) habla.then(res);
          }
        });
      });
    });
    // ¡El sueño! Una cometa sale volando
    var cometa = O.cometa(); cometa.position.set(IZQ_X, 1.6, -1.1); cometa.scale.setScalar(0.1); e.three.add(cometa);
    PW.audio.tocar('despertar'); M.chispas(chancho, 16);
    await M.animar(0.6, function (k) { cometa.scale.setScalar(0.1 + k * 0.9); }, 'rebote');
    PW.voz.hablar('¡Ahorrar cumple sueños!');
    M.irCamara(new T.Vector3(0, 2.4, 4.6), new T.Vector3(0, 2.6, -1), 1.6);
    e.al(function (t) { cometa.rotation.z = Math.sin(t * 2) * 0.25; cometa.userData.cola.rotation.z = Math.sin(t * 3) * 0.4; });
    await M.animar(3, function (k) { cometa.position.set(IZQ_X * (1 - k * 0.6) + Math.sin(k * 6) * 0.4, 1.6 + k * 2.4, -1.1 - k * 1.5); }, 'suave');
    await PW.voz.esperarSilencio();
    await M.volverVista(1);
    ctx.terminar();
  }

  PW.actividades.tiendita = { titulo: 'La Tiendita del Ahorro', crear: crear, iniciar: iniciar };
})();
