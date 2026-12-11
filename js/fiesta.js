/* =========================================================
   fiesta.js — LA FIESTA DEL PUEBLITO, EN 3D (20-30 s)
   Guirnaldas de banderines, música andina (Web Audio), desfile
   de amigos y visitantes bailando en ronda, fuegos suaves sin
   destellos y Quindi celebrando. Al terminar, main.js vuelve
   al inicio.
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, M = PW.M3, W = PW.W3, P = PW.P3;

  /** Guirnalda de banderines triangulares entre dos postes. */
  function guirnalda(e, largo, y, z, n) {
    var g = new T.Group(), cols = ['#EF476F', '#FFD23F', '#1E9FD8', '#2FB36B', '#9B5DE5', '#FF8A3C'];
    var tri = new T.Shape(); tri.moveTo(-0.16, 0); tri.lineTo(0.16, 0); tri.lineTo(0, -0.34); tri.lineTo(-0.16, 0);
    var geo = new T.ShapeGeometry(tri);
    for (var i = 0; i < n; i++) {
      var k = i / (n - 1), x = -largo / 2 + k * largo, caida = Math.sin(k * Math.PI) * 0.45;
      var b = new T.Mesh(geo, W.mat(cols[i % cols.length], { r: 0.6 })); b.material.side = T.DoubleSide;
      b.position.set(x, -caida, 0); b.userData.f = i; g.add(b);
    }
    var cuerda = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-largo / 2, 0, 0), new T.Vector3(0, -0.47, 0), new T.Vector3(largo / 2, 0, 0)]), 20, 0.012, 6), W.mat('#3D2C4E'));
    g.add(cuerda);
    g.position.set(0, y, z); e.three.add(g);
    e.three.add(W.cil('#A8703F', 0.05, y, [-largo / 2, y / 2, z]), W.cil('#A8703F', 0.05, y, [largo / 2, y / 2, z]));
    e.al(function (t) { g.children.forEach(function (b) { if (b.userData.f != null) b.rotation.x = Math.sin(t * 3 + b.userData.f) * 0.25; }); });
    return g;
  }

  /** Todos los amigos (y los visitantes) que ya despertaron. */
  function participantes() {
    var E = PW.progreso.estado, l = [], mv = PW.movimiento;
    if (E.despiertas.tiendita) l.push(P.rosita());
    if (E.despiertas.cruce) l.push(P.agente());
    if (E.despiertas.huerto) l.push(P.juana());
    l.push(P.sofi()); l.push(P.mateo());
    if (E.despiertas.casita) l.push(mv.moverAnimal(P.michi(), 'michi'));
    PW.dia.visitantesPresentes().slice(-6).forEach(function (v) {
      var d = PW.VISITANTES[v.idx];
      if (d.llegada !== 'vuela') l.push(mv.moverAnimal(P.visitante(v.idx, v.accesorio), d.id));
    });
    return l;
  }

  function iniciar() {
    return new Promise(async function (res) {
      var dur = 26, s = PW.sesion(), terminado = false;
      var ronda = [];
      var e = await M.cambiarEscena(function () {
        var esc = PW.movimiento.escenario({ atardecer: true, banderines: false, vista: { pos: [0, 2.6, 7.2], obj: [0, 0.9, 0], min: 4, max: 10 } });
        guirnalda(esc, 7.4, 3.0, -1.8, 17);
        guirnalda(esc, 6.0, 2.6, -0.9, 13);
        ronda = participantes();
        ronda.forEach(function (a, i) { a.en(esc, 'fiesta' + i, 0, 0.08, 0); a.grupo.scale.setScalar(1.1); a.fase = i; });
        // Desfile en ronda alrededor de la tarima
        var n = ronda.length;
        esc.al(function (t) {
          ronda.forEach(function (a, i) {
            var ang = t * 0.35 + i / n * Math.PI * 2, r = 2.1;
            a.grupo.position.set(Math.sin(ang) * r, 0.08, Math.cos(ang) * r * 0.7 + 0.2);
            a.grupo.rotation.y = ang + Math.PI / 2;
          });
        });
        return esc;
      }, { vuelo: PW.reducido ? 0.5 : 1.2 });
      var pasos = ['bailar', 'aplaudir', 'brazos', 'saltar'];
      ronda.forEach(function (a, i) { a.hacer(pasos[i % 4]); a.expresion('celebra'); });
      s.cada(function () { ronda.forEach(function (a, i) { a.hacer(pasos[(i + Math.floor(Date.now() / 4000)) % 4]); }); }, 4000);
      PW.audio.tocar('despertar');
      var parar = PW.audio.musica(dur, 'fiesta');
      PW.voz.hablar(['¡Fiesta del Pueblito!', '¡Todos a celebrar!']);
      PW.particulas.confeti(40);
      s.cada(function () { PW.guia.celebrar(); }, 2600);
      s.cada(function () {
        PW.particulas.fuego(window.innerWidth * (0.15 + Math.random() * 0.7), window.innerHeight * (0.12 + Math.random() * 0.2));
      }, 1400);
      s.cada(function () { PW.particulas.confeti(10); }, 3000);
      s.t(function () { PW.voz.hablar('¡Gracias por despertar el pueblito!'); }, 9000);
      function fin() {
        if (terminado) return; terminado = true;
        s.fin(); parar();
        PW.fiesta.terminarYa = function () { };
        res();
      }
      s.t(fin, dur * 1000);
      PW.fiesta.terminarYa = fin;
    });
  }

  PW.fiesta = { iniciar: iniciar, terminarYa: function () { } };
})();
