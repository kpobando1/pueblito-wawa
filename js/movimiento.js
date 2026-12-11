/* =========================================================
   movimiento.js — Movimiento físico en cada visita, EN 3D
   (mismo motor que las actividades):
   calentamiento, pausa activa y baile del pueblito.
   - El personaje (Sofi, Mateo, conejo, cóndor, tortuga, rana)
     hace el movimiento de verdad, exagerado, para imitarlo.
   - Cada movimiento empieza justo cuando la voz lo dice.
   - Música y conteo visible con objetos 3D (no con texto).
   - Quindi anima desde un costado, sin tapar a nadie.
   Al terminar, la escena queda abierta: main.js vuelve al inicio.
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, M = PW.M3, W = PW.W3, A = PW.A3, O = PW.O3, P = PW.P3, $ = PW.$;
  var actual = null; // { terminar }

  /* Guiones. Cada paso: [frase, acción, velocidad, segundos extra moviéndose]
     · acción null = sigue igual · 'quieto' = se detiene
     · { cuenta: 'acción' } = "¡Cuenta conmigo!" + uno…cinco con objetos */
  var EJ = {
    sacudir: { actor: 'sofi', objeto: 'estrella', guion: [
      ['¡Pausa activa!', 'bailar', 1, 1], ['Sacude los brazos.', 'sacudir-brazos', 1, 2.5], ['¿Lo estás haciendo?', null, 0, 1.5],
      ['¡Más fuerte!', 'sacudir-brazos', 1.7, 2.5], ['Ahora sacude las piernas.', 'sacudir-piernas', 1, 2.5], ['¡Repítelo!', 'sacudir-piernas', 1.6, 2],
      { cuenta: 'sacudir-brazos' }, ['¡Muy bien! Respira.', 'respirar', 1, 2.5]] },
    marchar: { actor: 'mateo', objeto: 'estrella', guion: [
      ['¡A marchar en tu lugar!', 'marchar', 1, 1.5], ['Levanta las rodillas.', 'marchar', 1.1, 2], { cuenta: 'marchar', vel: 0.9 },
      ['¿Lo estás haciendo?', null, 0, 1.5], ['¡Más rápido!', 'marchar', 1.8, 2.5], ['Ahora despacito.', 'marchar', 0.45, 3],
      ['¡Otra vez rápido!', 'marchar', 1.8, 2.5], ['¡Muy bien!', 'celebrar', 1, 1.2]] },
    arbol: { actor: 'sofi', objeto: 'hoja', guion: [
      ['Estírate como un árbol.', 'estirar', 0.9, 1.5], ['Brazos arriba, bien alto.', 'arbol', 1, 2.5], ['¡Más alto!', 'arbol-alto', 1, 2.5],
      ['Muévete como el viento.', 'viento', 1, 2.5], { cuenta: 'viento' }, ['¿Lo estás haciendo?', null, 0, 1.5],
      ['Ahora abajo, despacito.', 'agachar-lento', 1, 2.5], ['¡Muy bien!', 'celebrar', 1, 1.2]] },
    conejo: { actor: 'conejo', objeto: 'zanahoria', guion: [
      ['Salta como conejo.', 'saltar', 1, 2], { cuenta: 'saltar' }, ['¡Otra vez!', 'saltar', 1, 0.5], { cuenta: 'saltar', sinFrase: true, reiniciar: true },
      ['¡Muy bien!', 'quieto', 1, 1.2]] },
    condor: { actor: 'condor', objeto: 'pluma', guion: [
      ['Abre tus alas como cóndor.', 'volar', 0.8, 1.5], ['Vuela despacito.', 'volar', 0.6, 2.5], ['¿Lo estás haciendo?', null, 0, 1.5],
      ['¡Vuela alto!', 'volar-alto', 1, 2.5], { cuenta: 'volar-alto', vel: 0.8 }, ['Ahora da una vuelta.', 'vuelta', 1, 3.5],
      ['Aterriza suave.', 'quieto', 1, 2], ['¡Muy bien!', 'celebrar', 1, 1]] },
    tortuga: { actor: 'tortuga', objeto: 'hoja', guion: [
      ['Camina lento como tortuga.', 'caminar', 0.35, 2], ['Muy, muy despacito.', 'caminar', 0.25, 3], { cuenta: 'caminar', vel: 0.3 },
      ['¿Lo estás haciendo?', null, 0, 1.5], ['Ahora rápido como conejo.', 'caminar', 2.2, 3], ['¡Otra vez lento!', 'caminar', 0.3, 3],
      ['¡Muy bien!', 'celebrar', 1, 1]] },
    rana: { actor: 'rana', objeto: 'mosca', guion: [
      ['Agáchate como rana.', 'agachar', 1, 2], ['¡Y salta!', 'saltar', 1, 2], ['¡Otra vez!', 'agachar', 1, 1.2], { cuenta: 'saltar' },
      ['¿Lo estás haciendo?', null, 0, 1.5], ['¡Más alto!', 'saltar-alto', 1, 2.5], ['¡Salta, salta!', 'saltar-alto', 1.2, 2.5],
      ['¡Muy bien!', 'quieto', 1, 1]] },
    molinito: { actor: 'mateo', objeto: 'estrella', guion: [
      ['Gira como un molinito.', 'girar', 0.9, 2], ['Despacito, despacito.', 'girar', 0.5, 2.5], { cuenta: 'girar', vel: 0.7 },
      ['Ahora al otro lado.', 'girar-reves', 0.8, 2.5], ['¿Lo estás haciendo?', null, 0, 1.5], ['Para y respira.', 'respirar', 1, 2],
      ['Inhala... exhala.', 'respirar', 1, 2.5], ['¡Muy bien!', 'celebrar', 1, 1]] }
  };
  var CALENTAR = ['conejo', 'condor', 'tortuga', 'arbol', 'rana', 'marchar'];
  var PAUSAS = ['sacudir', 'marchar', 'molinito', 'arbol', 'rana', 'condor', 'conejo'];
  var NUM = ['uno', 'dos', 'tres', 'cuatro', 'cinco'];

  /* ---------------- Objetos del conteo ---------------- */
  var CONTEO = {
    estrella: function () { var o = O.estrella('#FFD23F'); o.scale.setScalar(1.4); return o; },
    hoja: function () {
      var g = new T.Group(), h = W.esfera('#3DBA5E', [0.16, 0.035, 0.09], [0, 0, 0], { r: 0.5 }); h.rotation.z = 0.5; g.add(h);
      var n = W.cil('#2A8A45', 0.008, 0.26, [0, 0, 0.02]); n.rotation.z = Math.PI / 2 + 0.5; g.add(n);
      g.rotation.x = Math.PI / 2.4; g.scale.setScalar(1.3); return g;
    },
    zanahoria: function () {
      var g = new T.Group(), z = W.cono('#FF7A1F', 0.08, 0.34, [0, 0, 0], { r: 0.5 }); z.rotation.z = Math.PI; g.add(z);
      for (var i = 0; i < 3; i++) { var h = W.cono('#3BB273', 0.025, 0.16, [(i - 1) * 0.035, 0.22, 0]); h.rotation.z = (i - 1) * 0.35; g.add(h); }
      g.scale.setScalar(1.2); return g;
    },
    pluma: function () {
      var g = new T.Group(), p = W.esfera('#2F2A40', [0.06, 0.2, 0.02], [0, 0, 0], { r: 0.6 }); g.add(p, W.esfera('#FFFFFF', [0.045, 0.07, 0.022], [0, -0.1, 0]));
      g.rotation.z = 0.4; g.scale.setScalar(1.3); return g;
    },
    mosca: function () {
      var g = new T.Group(); g.add(W.esfera('#3D2C4E', [0.07, 0.06, 0.09], [0, 0, 0]));
      [-1, 1].forEach(function (s) { var a = W.esfera('#CFEFFF', [0.09, 0.015, 0.05], [s * 0.09, 0.05, 0], { t: 0.8 }); a.rotation.z = s * 0.4; g.add(a); });
      g.add(W.esfera('#FFFFFF', 0.025, [-0.03, 0.02, 0.07]), W.esfera('#FFFFFF', 0.025, [0.03, 0.02, 0.07]));
      g.scale.setScalar(1.5); return g;
    }
  };

  /* ---------------- Escenario 3D ---------------- */
  function escenario(o) {
    o = o || {};
    var e = A.base({
      vista: o.vista || { pos: [0, 1.7, 5.2], obj: [0, 1.0, 0], min: 3, max: 8.5 }, radio: 6.4, mariposas: 3,
      quindi: [-2.3, 2.2, 0.3], cieloArriba: o.atardecer ? '#5B4DB8' : null, cieloAbajo: o.atardecer ? '#FF9F6B' : null
    });
    var arb = [W.arbol(-3.8, -2.2, 1.15), W.arbol(3.9, -2.0, 1.05, 'oscuro'), W.arbol(-4.6, 1.2, 0.95, 'oscuro'), W.arbol(4.5, 1.4, 0.9), W.arbol(-2.2, -4.2, 1.1, 'eucalipto'), W.arbol(2.4, -4.4, 1.0, 'eucalipto')];
    arb.forEach(function (a) { e.three.add(a); }); W.mecer(e, arb);
    e.three.add(W.arbusto(-2.6, 1.6, 1.1), W.arbusto(2.8, 1.3, 1, '#2FA04A'), W.piedra(-1.9, 2.9, 1), W.piedra(2.1, 2.8, 0.9));
    W.flores(e, 110, 6.2, 1.6);
    // Tarima redonda (el escenario donde se mueve el personaje)
    var tarima = W.malla(new T.CylinderGeometry(1.25, 1.32, 0.12, 48), W.mat('#F6C77A', { r: 0.6 }), null, [0, 0.1, 0.2]);
    var borde = W.malla(new T.TorusGeometry(1.27, 0.05, 10, 48), W.mat('#E8913A', { r: 0.5 }), null, [0, 0.16, 0.2]); borde.rotation.x = Math.PI / 2;
    e.three.add(tarima, borde);
    if (o.banderines !== false) {
      var b = O.banderines(7); b.position.set(0, 2.9, -1.6); e.three.add(b);
      [-3.5, 3.5].forEach(function (x) { e.three.add(W.cil('#A8703F', 0.05, 3.1, [x, 1.55, -1.6])); });
    }
    return e;
  }

  /* ---------------- Personajes que hacen el ejercicio ---------------- */
  /** Animales sin brazos: el movimiento se hace con todo el cuerpo. */
  function moverAnimal(a, tipo) {
    var base = a.extra, patas = a.cuerpo.children.slice(0, 4), y0 = patas.map(function (p) { return p.position.clone(); });
    var alto = 0;
    a.extra = function (t, dt) {
      if (base) base(t, dt);
      var ac = a.accion, v = a.vel || 1, objAlto = 0;
      if (tipo === 'condor') {
        var vuela = ac === 'volar' || ac === 'volar-alto' || ac === 'vuelta';
        a.alas.forEach(function (g, i) {
          var s = i ? 1 : -1;
          g.rotation.z = vuela ? s * (0.15 + Math.sin(t * 4.2 * v) * 0.75) : ac === 'celebrar' ? s * (0.6 + Math.sin(t * 9) * 0.3) : s * 0.15;
        });
        // Vuela bajito: antes subía hasta quedar pegado a la barra de arriba (y tapado por los botones)
        if (vuela) objAlto = (ac === 'volar' ? 0.12 : 0.3) + Math.sin(t * 4.2 * v) * 0.06;
        a.cuerpo.rotation.x = vuela ? 0.06 : 0;   // casi sin inclinarse: se le ve la cara, no la espalda
        if (ac === 'vuelta') a.grupo.rotation.y += dt * 2.4;   // la vuelta es rápida: de espaldas solo un instante
        else {
          // vuelve a mirar de frente por el camino más corto (antes "desenrollaba" las vueltas y quedaba de espaldas)
          var ry = a.grupo.rotation.y % (Math.PI * 2); if (ry > Math.PI) ry -= Math.PI * 2; if (ry < -Math.PI) ry += Math.PI * 2;
          a.grupo.rotation.y = ry + (0 - ry) * Math.min(1, dt * 4);
        }
      } else if (tipo === 'tortuga') {
        if (ac === 'caminar') {
          var w = t * 5 * v;
          patas.forEach(function (p, i) { var f = (i === 0 || i === 3) ? 0 : Math.PI; p.position.y = y0[i].y + Math.max(0, Math.sin(w + f)) * 0.07; p.position.z = y0[i].z + Math.sin(w + f) * 0.05; });
          a.grupo.position.x = Math.sin(t * 0.5 * Math.min(v, 1.5)) * 0.7;
          a.grupo.rotation.y = Math.cos(t * 0.5 * Math.min(v, 1.5)) * 0.5;
          a.cuerpo.rotation.z = Math.sin(w) * 0.05;
          if (a.cabezaG) a.cabezaG.position.z = 0.55 + Math.sin(w * 0.5) * 0.04;
        } else {
          patas.forEach(function (p, i) { p.position.lerp(y0[i], Math.min(1, dt * 6)); });
          a.grupo.position.x += (0 - a.grupo.position.x) * Math.min(1, dt * 2);
          a.grupo.rotation.y += (0 - a.grupo.rotation.y) * Math.min(1, dt * 3);
          if (ac === 'celebrar' && a.tSalto < 0) a.saltar(0.25);
        }
      } else {
        // conejo, rana y bailarines sin brazos
        if (ac === 'saltar' || ac === 'saltar-alto' || ac === 'celebrar' || ac === 'brazos') { if (a.tSalto < 0) a.saltar((ac === 'saltar-alto' ? 0.75 : ac === 'saltar' ? 0.5 : 0.3) * (tipo === 'rana' ? 1.1 : 1)); }
        if (ac === 'agachar') { a.cuerpo.scale.y *= 0.7 + Math.abs(Math.sin(t * 2.5)) * 0.06; a.cuerpo.scale.x *= 1.12; a.cuerpo.scale.z *= 1.12; }
        if (ac === 'bailar' || ac === 'aplaudir') { a.cuerpo.rotation.z = Math.sin(t * 6) * 0.18; a.cuerpo.position.y = Math.abs(Math.sin(t * 6)) * 0.06; }
        if (ac === 'girar') a.salto.rotation.y += dt * 3.2 * v;
      }
      if (a.tSalto < 0) { alto += (objAlto - alto) * Math.min(1, dt * 3); a.salto.position.y = alto; }
    };
    return a;
  }

  function crearActor(tipo) {
    var a, esc = 1.6;
    if (tipo === 'sofi') a = P.sofi();
    else if (tipo === 'mateo') a = P.mateo();
    else if (tipo === 'conejo') { a = moverAnimal(P.conejo(), 'conejo'); esc = 1.9; }
    else if (tipo === 'condor') { a = moverAnimal(P.visitante(3), 'condor'); esc = 1.25; }   // con las alas abiertas es muy ancho y alto
    else if (tipo === 'tortuga') { a = moverAnimal(P.visitante(5), 'tortuga'); esc = 1.7; }
    else if (tipo === 'rana') { a = moverAnimal(P.visitante(6), 'rana'); esc = 2.1; }
    a.grupo.scale.setScalar(esc);
    a.distFoco = 2.6;
    return a;
  }

  /** Pone la acción del guion en el personaje (con nombres propios de cada animal). */
  function accion(a, ac, vel) {
    if (ac == null) return;
    if (ac === 'quieto') { a.hacer(null); a.expresion('feliz'); return; }
    if (ac === 'girar-reves') { a.reves = true; a.hacer('girar', vel); return; }
    if (ac === 'girar') a.reves = false;
    if (ac === 'celebrar') { a.celebrar(); return; }
    a.hacer(ac, vel || 1);
    a.expresion(/saltar|volar|marchar|bailar/.test(ac) ? 'celebra' : 'feliz');
  }

  /* ---------------- Botones y anillo (HTML, en los costados) ---------------- */
  function overlays(dur) {
    var ui = $('#capa-ui');
    var reloj = PW.html('<div class="mv-reloj" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" class="anillo-fondo"/><circle cx="50" cy="50" r="42" class="anillo-prog"/></svg>' + PW.icono('cuerpo') + '</div>');
    var listo = PW.html('<button class="btn-3d btn-grande btn-verde mv-listo" aria-label="Listo">' + PW.icono('listo') + '</button>');
    ui.appendChild(reloj); ui.appendChild(listo);
    var anillo = reloj.querySelector('.anillo-prog');
    return {
      reloj: reloj, listo: listo,
      progreso: function (k) { anillo.style.strokeDashoffset = String(264 * (1 - Math.max(0, Math.min(1, k)))); },
      quitar: function () { reloj.remove(); listo.remove(); }
    };
  }

  /** Fila de 5 lugares para los objetos del conteo (arriba del personaje). */
  function filaConteo(e, tipo) {
    // Fila sobre el pasto, delante de la tarima: no tapa los botones de arriba
    var g = new T.Group(); g.position.set(0, 0.36, 1.9); g.scale.setScalar(0.62); e.three.add(g);
    var huecos = [];
    for (var i = 0; i < 5; i++) {
      var x = (i - 2) * 0.7, y = 0;
      var h = W.malla(new T.CircleGeometry(0.2, 24), new T.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.55, depthWrite: false }), null, [x, y, -0.05], false);
      g.add(h); huecos.push({ x: x, y: y, h: h, obj: null });
    }
    e.al(function (t) { huecos.forEach(function (u, i) { if (u.obj) { u.obj.rotation.y = Math.sin(t * 2 + i) * 0.5; u.obj.position.y = u.y + Math.sin(t * 3 + i) * 0.04; } }); });
    g.visible = false;
    return {
      mostrar: function () { g.visible = true; },
      poner: function (n) {
        var u = huecos[n - 1]; if (!u) return;
        var o = CONTEO[tipo](); o.position.set(u.x, u.y, 0); var s0 = o.scale.x; o.scale.setScalar(0.01); g.add(o); u.obj = o;
        u.h.visible = false;
        M.animar(0.45, function (k) { o.scale.setScalar(0.01 + s0 * k); }, 'rebote');
        M.chispas(o, 8);
      },
      vaciar: function () { huecos.forEach(function (u) { if (u.obj) { g.remove(u.obj); u.obj = null; } u.h.visible = true; }); }
    };
  }

  /* ---------------- Ejercicio guiado ---------------- */
  async function ejercicio(clave) {
    var m = EJ[clave], s = PW.sesion(), terminado = false, resolver;
    ocultarDormir();
    var hecho = new Promise(function (r) { resolver = r; });
    var e = await M.cambiarEscena(function () { return escenario({ banderines: false }); }, { vuelo: PW.reducido ? 0.5 : 1.1 });
    var a = crearActor(m.actor).en(e, 'ejercicio', 0, 0.16, 0.2, 0);
    a.grupo.scale.multiplyScalar(0.01);
    var escA = a.grupo.scale.x * 100;
    M.animar(0.6, function (k) { a.grupo.scale.setScalar(0.01 + (escA - 0.01) * k); }, 'rebote');
    var fila = filaConteo(e, m.objeto || 'estrella');
    var ov = overlays();
    var parar = PW.audio.musica(70, 'activa');
    s.cada(function () { PW.particulas.notas(Math.random() * window.innerWidth, window.innerHeight * 0.85, 1); }, 1300);
    var total = m.guion.reduce(function (n, p) { return n + (p.cuenta ? 5 : 1); }, 0), avance = 0;
    ov.progreso(0);
    function fin() {
      if (terminado) return; terminado = true;
      s.fin(); actual = null; parar();
      ov.progreso(1);
      a.hacer(null); a.celebrar(); PW.guia.celebrar();
      PW.audio.tocar('celebrar'); PW.particulas.confeti(24);
      PW.voz.hablar('¡Excelente! Ya nos movimos.', { interrumpir: true }).then(function () { ov.quitar(); resolver(); });
    }
    actual = { terminar: fin };
    PW.ui.boton(ov.listo, fin);
    s.t(function () { ov.listo.classList.add('visible'); }, 8000);

    (async function () {
      await s.esperar(500);
      for (var i = 0; i < m.guion.length && !terminado; i++) {
        var p = m.guion[i];
        if (p.cuenta) {
          fila.mostrar();
          if (p.reiniciar) fila.vaciar();
          accion(a, p.cuenta, p.vel || 1);
          if (!p.sinFrase) await s.voz('¡Cuenta conmigo!');
          for (var n = 1; n <= 5 && !terminado; n++) {
            fila.poner(n);
            PW.audio.contar(n);
            if (/saltar/.test(p.cuenta) && a.tSalto < 0) a.saltar(0.5);
            await s.voz(NUM[n - 1]);
            avance++; ov.progreso(avance / total);
            await s.esperar(350);
          }
          continue;
        }
        accion(a, p[1], p[2]);
        if (/Muy bien|Más|Otra/.test(p[0])) { PW.guia.celebrar(); M.chispas(a.grupo, 8); }
        await s.voz(p[0], { instruccion: i === 0 });
        avance++; ov.progreso(avance / total);
        await s.esperar((p[3] || 1.5) * 1000);
      }
      if (!terminado) { ov.listo.classList.add('visible', 'guiado'); fin(); }
    })();
    return hecho;
  }

  /* ---------------- Baile del pueblito (3D) ---------------- */
  var PASOS = [
    { txt: '¡Aplaude!', ac: 'aplaudir', icono: '<svg viewBox="0 0 48 48"><path d="M14 30 L22 10 L28 14 L22 32Z M34 30 L26 10 L20 14 L26 32Z" fill="url(#g-piel1)" stroke="#3D2C4E" stroke-width="3" stroke-linejoin="round"/><path d="M24 4 v-2 M14 8 l-3 -3 M34 8 l3 -3" stroke="#FFD23F" stroke-width="3" stroke-linecap="round"/></svg>' },
    { txt: '¡Gira!', ac: 'girar', icono: '<svg viewBox="0 0 48 48"><path d="M38 24 A14 14 0 1 1 30 11" fill="none" stroke="#118AB2" stroke-width="4" stroke-linecap="round"/><path d="M26 4 L32 11 L24 15" fill="none" stroke="#118AB2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { txt: '¡Salta!', ac: 'saltar', icono: '<svg viewBox="0 0 48 48"><path d="M24 40 V10 M14 20 L24 8 L34 20" fill="none" stroke="#3BB273" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 44 H36" stroke="#3D2C4E" stroke-width="3" stroke-linecap="round"/></svg>' },
    { txt: '¡Brazos arriba!', ac: 'brazos', icono: '<svg viewBox="0 0 48 48"><circle cx="24" cy="20" r="6" fill="url(#g-piel1)" stroke="#3D2C4E" stroke-width="2.5"/><path d="M24 26 V38 M24 26 L12 8 M24 26 L36 8 M24 38 L16 46 M24 38 L32 46" stroke="#3D2C4E" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>' }
  ];
  var ANIMO = ['¡Así se baila!', '¡Más alegría!', '¡Qué bien bailas!', '¡Sigue, sigue!'];

  /** Amigos que ya despertaron (y algunos visitantes): todos bailan. */
  function bailarines() {
    var E = PW.progreso.estado, l = [];
    if (E.despiertas.tiendita) l.push(P.rosita());
    if (E.despiertas.cruce) l.push(P.agente());
    if (E.despiertas.huerto) l.push(P.juana());
    l.push(P.sofi()); l.push(P.mateo());
    if (E.despiertas.casita) l.push(moverAnimal(P.michi(), 'michi'));
    PW.dia.visitantesPresentes().slice(-3).forEach(function (v) {
      var d = PW.VISITANTES[v.idx]; if (d.llegada === 'vuela') return;
      l.push(moverAnimal(P.visitante(v.idx, v.accesorio), d.id));
    });
    return l;
  }

  /** Reparte los bailarines en un arco frente a la cámara. */
  function ponerEnArco(e, lista, radio, z0) {
    var n = lista.length;
    lista.forEach(function (a, i) {
      var k = n === 1 ? 0 : i / (n - 1) - 0.5, ang = k * Math.min(2.2, 0.55 * n);
      var x = Math.sin(ang) * radio, z = z0 - (1 - Math.cos(ang)) * radio * 0.9;
      a.en(e, 'bailarin' + i, x, 0.08, z, -ang * 0.4);
      a.grupo.scale.setScalar(1.2);
      a.fase = i * 0.7;
    });
  }

  /** El botón de "ir a dormir" no se muestra mientras nos movemos: ocupaba el mismo lugar que "listo". */
  function ocultarDormir() { var b = document.getElementById('btn-descansar'); if (b) b.classList.remove('visible', 'guiado'); }

  function baile(segundos, tipo) {
    segundos = segundos || 30;
    ocultarDormir();
    return new Promise(async function (res) {
      var s = PW.sesion(), terminado = false;
      var e = await M.cambiarEscena(function () {
        var esc = escenario({ atardecer: tipo === 'fiesta', vista: { pos: [0, 2.2, 6.6], obj: [0, 0.9, 0], min: 3.5, max: 9.5 } });
        ponerEnArco(esc, bailarines(), 2.6, 0.6);
        return esc;
      }, { vuelo: PW.reducido ? 0.5 : 1.1 });
      var ds = Object.keys(e.actores).filter(function (k) { return k.indexOf('bailarin') === 0; }).map(function (k) { return e.actores[k]; });
      var cartel = PW.html('<div class="paso-cartel" aria-hidden="true"></div>');
      $('#capa-ui').appendChild(cartel);
      var parar = PW.audio.musica(segundos, tipo || 'baile');
      var i = 0, cada = (segundos * 1000) / 4;
      function paso() {
        var p = PASOS[i % 4];
        ds.forEach(function (a, k) { a.reves = k % 2 === 1; a.hacer(p.ac, 1); a.expresion('celebra'); });
        cartel.innerHTML = p.icono; // sin texto: el paso se dice en voz alta
        cartel.classList.remove('pop'); void cartel.offsetWidth; cartel.classList.add('pop');
        PW.voz.hablar(p.txt, { instruccion: true });
        s.t(function () { PW.voz.hablar(ANIMO[i % 4], { opcional: true }); }, cada * 0.55);
        PW.guia.celebrar();
        PW.particulas.notas(window.innerWidth / 2, window.innerHeight * 0.6, 3);
        i++;
      }
      paso();
      s.cada(function () { if (i < 4) paso(); }, cada);
      s.cada(function () { PW.particulas.notas(Math.random() * window.innerWidth, window.innerHeight * 0.75, 1); }, 900);
      function fin() {
        if (terminado) return; terminado = true;
        s.fin(); actual = null; parar();
        ds.forEach(function (a) { a.hacer(null); a.celebrar(); });
        PW.voz.felicitar();
        setTimeout(function () { cartel.remove(); res(); }, 900);
      }
      actual = { terminar: fin };
      s.t(fin, segundos * 1000);
    });
  }

  PW.movimiento = {
    calentamiento: function () { return ejercicio(CALENTAR[PW.dia.indiceDia() % CALENTAR.length]); },
    pausaActiva: function () {
      var E = PW.progreso.estado, n = E.pausasHechas || 0;
      E.pausasHechas = n + 1; PW.progreso.guardar();
      return ejercicio(PAUSAS[n % PAUSAS.length]);
    },
    ejercicio: ejercicio,
    baile: function () { return baile(30, 'baile'); },
    baileFiesta: function (seg) { return baile(seg, 'fiesta'); },
    terminarYa: function () { if (actual) actual.terminar(); },
    escenario: escenario, bailarines: bailarines, ponerEnArco: ponerEnArco, moverAnimal: moverAnimal,
    EJ: EJ
  };
})();
