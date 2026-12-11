/* =========================================================
   3d/objetos3d.js — Objetos 3D de las actividades:
   frutas, cosas de la tiendita, alcancía, cometa, residuos,
   tachos, herramientas del huerto, semáforos, autos, juegos
   de la plaza y objetos de las emociones.
   Todo redondeado, con colores alegres. Tamaños en metros
   "de juguete" (un niño mide ~1).
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, W = PW.W3, G = W.geo;
  var O = PW.O3 = {};
  function grupo() { return new T.Group(); }
  function e(c, r, p, o) { return W.esfera(c, r, p, o); }

  /* ---------------- Frutas ---------------- */
  O.fruta = function (tipo) {
    var g = grupo(), hoja = function (x, y) { var h = e('#5BC26A', [0.05, 0.015, 0.025], [x, y, 0]); h.rotation.z = 0.5; g.add(h); };
    switch (tipo) {
      case 'manzana': g.add(e('#E8344E', [0.14, 0.13, 0.14], [0, 0, 0], { r: 0.3 }), W.cil('#6B4A3A', 0.01, 0.06, [0, 0.14, 0])); hoja(0.04, 0.15); break;
      case 'platano': for (var i = 0; i < 3; i++) { var b = W.malla(new T.TorusGeometry(0.12, 0.035, 10, 20, Math.PI * 0.8), W.mat('#FFD23F', { r: 0.5 }), null, [0, -0.04 + i * 0.03, i * 0.04 - 0.04]); b.rotation.z = 2.3; g.add(b); } break;
      case 'naranja': g.add(e('#FF9A1F', 0.13, [0, 0, 0], { r: 0.6 })); hoja(0.03, 0.13); break;
      case 'uvas': [[0, 0.08], [-0.06, 0.02], [0.06, 0.02], [0, -0.04], [-0.05, -0.08], [0.05, -0.08], [0, -0.13]].forEach(function (p) { g.add(e('#8E5BD6', 0.05, [p[0], p[1], Math.random() * 0.02], { r: 0.3 })); }); hoja(0.03, 0.14); break;
      case 'mango': g.add(e('#FF8A3C', [0.15, 0.11, 0.11], [0, 0, 0], { r: 0.4 }), e('#E8344E', [0.08, 0.08, 0.06], [0.06, 0.03, 0.05], { r: 0.4, t: 0.6 })); break;
      case 'pina': g.add(e('#F5B820', [0.1, 0.15, 0.1], [0, 0, 0], { r: 0.8 })); for (var j = 0; j < 5; j++) { var p = W.cono('#3BB273', 0.03, 0.14, [Math.cos(j) * 0.03, 0.2, Math.sin(j) * 0.03]); p.rotation.z = (j - 2) * 0.25; g.add(p); } break;
      case 'frutilla': var f = W.cono('#E8344E', 0.1, 0.17, [0, 0, 0], { r: 0.4 }); f.rotation.z = Math.PI; g.add(f, e('#3BB273', [0.08, 0.02, 0.08], [0, 0.09, 0])); break;
      case 'naranjilla': g.add(e('#FFB21F', 0.12, [0, 0, 0], { r: 0.8 }), e('#3BB273', [0.06, 0.02, 0.06], [0, 0.11, 0])); break;
      case 'sandia': var s = W.malla(new T.SphereGeometry(0.16, 24, 12, 0, Math.PI), W.mat('#EF476F', { r: 0.5 })); s.rotation.x = Math.PI / 2; var c = W.malla(new T.SphereGeometry(0.17, 24, 12, 0, Math.PI), W.mat('#2FA35B', { r: 0.5 })); c.rotation.x = Math.PI / 2; c.position.z = -0.005; g.add(c, s); break;
    }
    return g;
  };

  /* ---------------- Tiendita: necesito o quiero ---------------- */
  O.agua = function () {
    var g = grupo();
    var b = W.malla(G.capsula(), new T.MeshPhysicalMaterial({ color: '#9FE0FF', roughness: 0.1, transmission: 0.6, thickness: 0.1, transparent: true, opacity: 0.85 }), [0.14, 0.15, 0.14], [0, 0, 0]);
    g.add(b, W.cil('#2C7FB8', 0.045, 0.06, [0, 0.24, 0]), W.cil('#FFFFFF', 0.072, 0.07, [0, 0, 0], { t: 0.9 }));
    return g;
  };
  O.pan = function () {
    var g = grupo(); g.add(e('#E9A04A', [0.2, 0.11, 0.12], [0, 0, 0], { r: 0.7 }));
    for (var i = -1; i <= 1; i++) { var c = e('#FFE2BE', [0.015, 0.02, 0.07], [i * 0.08, 0.09, 0]); c.rotation.z = 0.4; g.add(c); }
    return g;
  };
  O.abrigo = function () {
    var g = grupo();
    g.add(W.cajaRedonda(0.3, 0.32, 0.12, 0.05, '#2C7FB8'));
    [-1, 1].forEach(function (s) { var m = W.cil('#2C7FB8', 0.05, 0.26, [s * 0.19, -0.02, 0]); m.rotation.z = s * 0.3; g.add(m); });
    for (var i = 0; i < 3; i++) g.add(e('#FFD23F', 0.02, [0, 0.08 - i * 0.08, 0.065]));
    g.add(e('#FFF3E0', [0.12, 0.04, 0.06], [0, 0.16, 0.03]));
    return g;
  };
  O.pelota = function () {
    var g = grupo(); g.add(e('#EF476F', 0.15, [0, 0, 0], { r: 0.35 }));
    var t1 = W.malla(new T.TorusGeometry(0.15, 0.015, 8, 32), W.mat('#FFFFFF')); var t2 = t1.clone(); t2.rotation.y = Math.PI / 2; g.add(t1, t2);
    return g;
  };
  O.caramelo = function () {
    var g = grupo(); g.add(e('#FF8FB1', [0.11, 0.09, 0.09], [0, 0, 0], { r: 0.25 }));
    [-1, 1].forEach(function (s) { var c = W.cono('#FFC2D6', 0.07, 0.12, [s * 0.15, 0, 0]); c.rotation.z = s * Math.PI / 2; g.add(c); });
    var r = W.malla(new T.TorusGeometry(0.09, 0.012, 6, 24), W.mat('#FFFFFF')); r.rotation.y = Math.PI / 2; g.add(r);
    return g;
  };
  O.robot = function () {
    var g = grupo();
    g.add(W.cajaRedonda(0.2, 0.16, 0.16, 0.04, '#9AA1B4')); g.children[0].position.y = 0.12;
    g.add(W.cajaRedonda(0.22, 0.2, 0.15, 0.04, '#2C7FB8'));
    [-1, 1].forEach(function (s) { g.add(e('#8FDDFF', 0.03, [s * 0.05, 0.13, 0.085], { e: '#8FDDFF', ei: 0.6 })); });
    g.add(W.cil('#3D2C4E', 0.008, 0.08, [0, 0.24, 0]), e('#EF476F', 0.025, [0, 0.29, 0], { e: '#EF476F', ei: 0.5 }), W.cajaRedonda(0.1, 0.05, 0.02, 0.01, '#FFD23F'));
    g.children[g.children.length - 1].position.set(0, -0.02, 0.08);
    return g;
  };
  /** Nube para "lo que queremos" (con una estrella). */
  O.nube = function () {
    var g = grupo();
    [[0, 0, 0, 0.32], [-0.32, -0.06, 0, 0.24], [0.32, -0.06, 0, 0.25], [-0.15, 0.16, 0, 0.22], [0.16, 0.14, 0, 0.22]].forEach(function (p) { var n = e('#FFFFFF', p[3], [p[0], p[1], p[2]], { r: 0.9 }); g.add(n); });
    var est = O.estrella('#FFD23F'); est.position.set(0, 0.02, 0.3); est.scale.setScalar(0.7); g.add(est);
    return g;
  };
  O.estrella = function (color) {
    var s = new T.Shape();
    for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.1 : 0.22; if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r); else s.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    var m = W.malla(new T.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3 }), W.mat(color || '#FFD23F', { r: 0.3, e: color || '#FFD23F', ei: 0.25 }));
    return m;
  };
  /** Casita pequeña (símbolo de "lo que necesitamos"). */
  O.casita = function () {
    var g = grupo(); var b = W.cajaRedonda(0.22, 0.18, 0.18, 0.03, '#FFF3E0'); g.add(b);
    var t = W.malla(new T.ConeGeometry(0.19, 0.14, 4), W.mat('#D9653B'), null, [0, 0.16, 0]); t.rotation.y = Math.PI / 4; g.add(t);
    var p = W.cajaRedonda(0.06, 0.1, 0.02, 0.01, '#A8703F'); p.position.set(0, -0.04, 0.09); g.add(p);
    return g;
  };

  /* ---------------- Alcancía y sueño ---------------- */
  O.chanchito = function () {
    var g = grupo(), r = '#F99DBD';
    var cuerpo = W.esfera(r, [0.42, 0.36, 0.34], [0, 0.36, 0], { r: 0.3, propio: true }); g.add(cuerpo);
    g.add(e('#F07FA6', [0.12, 0.1, 0.06], [0, 0.34, 0.34]), e('#3D2C4E', 0.02, [-0.04, 0.34, 0.4]), e('#3D2C4E', 0.02, [0.04, 0.34, 0.4]));
    [-1, 1].forEach(function (s) {
      g.add(e('#F07FA6', [0.08, 0.1, 0.04], [s * 0.18, 0.66, 0.12]));
      g.add(W.cil('#F07FA6', 0.06, 0.16, [s * 0.2, 0.06, 0.14]), W.cil('#F07FA6', 0.06, 0.16, [s * 0.2, 0.06, -0.14]));
      g.add(e('#FFFFFF', [0.065, 0.08, 0.04], [s * 0.13, 0.48, 0.28]), e('#120A1C', [0.035, 0.045, 0.02], [s * 0.13, 0.47, 0.31]));
    });
    g.add(W.cajaRedonda(0.16, 0.03, 0.04, 0.012, '#3D2C4E')); g.children[g.children.length - 1].position.set(0, 0.72, 0);
    var cola = W.malla(new T.TorusGeometry(0.05, 0.015, 6, 12), W.mat('#F07FA6'), null, [0, 0.4, -0.36]); g.add(cola);
    g.userData.cuerpo = cuerpo;
    return g;
  };
  O.cometa = function () {
    var g = grupo();
    var s = new T.Shape(); s.moveTo(0, 0.5); s.lineTo(0.32, 0); s.lineTo(0, -0.5); s.lineTo(-0.32, 0); s.lineTo(0, 0.5);
    var m = W.malla(new T.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }), W.mat('#FFD23F', { r: 0.5 }));
    g.add(m);
    var cruz = W.cajaRedonda(0.64, 0.03, 0.04, 0.01, '#A8703F'); cruz.position.z = 0.03; g.add(cruz);
    var cruz2 = W.cajaRedonda(0.03, 1, 0.04, 0.01, '#A8703F'); cruz2.position.z = 0.03; g.add(cruz2);
    var tri = new T.Shape(); tri.moveTo(0, 0.5); tri.lineTo(0.32, 0); tri.lineTo(0, 0); tri.lineTo(0, 0.5);
    var r = W.malla(new T.ShapeGeometry(tri), W.mat('#EF476F')); r.position.z = 0.025; g.add(r);
    var tri2 = new T.Shape(); tri2.moveTo(0, -0.5); tri2.lineTo(-0.32, 0); tri2.lineTo(0, 0); tri2.lineTo(0, -0.5);
    var a = W.malla(new T.ShapeGeometry(tri2), W.mat('#118AB2')); a.position.z = 0.025; g.add(a);
    var cola = grupo(); cola.position.y = -0.5; g.add(cola);
    for (var i = 0; i < 6; i++) cola.add(e(['#EF476F', '#FFD23F', '#3BB273'][i % 3], [0.05, 0.03, 0.02], [Math.sin(i) * 0.06, -i * 0.12, 0]));
    g.userData.cola = cola;
    return g;
  };

  /* ---------------- Huerto: residuos ---------------- */
  /** Hoja con forma de hoja de verdad (silueta, nervio y tallo). */
  function formaHoja(color, largo, nervio) {
    var s = new T.Shape(), L = largo, A = largo * 0.42;
    s.moveTo(0, 0); s.bezierCurveTo(A, L * 0.2, A * 0.9, L * 0.75, 0, L); s.bezierCurveTo(-A * 0.9, L * 0.75, -A, L * 0.2, 0, 0);
    var g = grupo();
    var m = W.malla(new T.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 }), W.mat(color, { r: 0.6 }));
    g.add(m);
    var n = W.malla(G.cil(6), W.mat(nervio || '#8A5A2B'), [0.006, L * 0.95, 0.006], [0, L * 0.47, 0.022]); g.add(n);
    for (var i = 1; i <= 3; i++) {
      [-1, 1].forEach(function (sg) { var r = W.malla(G.cil(5), W.mat(nervio || '#8A5A2B'), [0.004, L * 0.22, 0.004], [sg * L * 0.07, L * (0.2 + i * 0.18), 0.022]); r.rotation.z = -sg * 0.9; g.add(r); });
    }
    var tallo = W.malla(G.cil(6), W.mat(nervio || '#8A5A2B'), [0.008, L * 0.18, 0.008], [0, -L * 0.08, 0.01]); g.add(tallo);
    return g;
  }
  O.formaHoja = formaHoja;

  /* Residuos grandes y reconocibles: cada uno se ve como lo que es. */
  O.residuo = function (tipo) {
    var g = grupo();
    switch (tipo) {
      case 'cascara': { // cáscara de plátano abierta, con puntas cafés
        g.add(W.cil('#C9B045', 0.035, 0.12, [0, 0.2, 0]), e('#6B4A2A', [0.04, 0.025, 0.04], [0, 0.27, 0]));
        g.add(e('#FFF6D6', [0.06, 0.07, 0.06], [0, 0.08, 0], { r: 0.6 }));
        for (var i = 0; i < 4; i++) {
          var a = i / 4 * Math.PI * 2 + 0.4, p = grupo(); p.rotation.y = a; g.add(p);
          var hoja = e('#FFD23F', [0.07, 0.2, 0.03], [0, -0.02, 0.1], { r: 0.45 }); hoja.rotation.x = 1.05; p.add(hoja);
          var interior = e('#FFF3C4', [0.05, 0.16, 0.02], [0, -0.0, 0.085], { r: 0.6 }); interior.rotation.x = 1.05; p.add(interior);
          p.add(e('#7A5230', [0.04, 0.04, 0.03], [0, -0.1, 0.27]));
          p.add(e('#8A6A2A', 0.012, [0.02, 0.0, 0.15]), e('#8A6A2A', 0.01, [-0.02, -0.04, 0.2]));
        }
        g.scale.setScalar(1.15);
        break;
      }
      case 'hoja': { // hoja seca naranja-café, un poco doblada
        var h = formaHoja('#D9822B', 0.34, '#7A4A1E'); h.rotation.set(-1.15, 0.3, 0.5); h.position.set(0, 0.02, 0.12); g.add(h);
        g.add(e('#A85A1E', 0.02, [0.06, 0.06, 0.05]), e('#A85A1E', 0.015, [-0.03, 0.04, 0]));
        break;
      }
      case 'manzana': { // manzana roja con una mordida y semillitas
        var mz = W.malla(new T.SphereGeometry(0.15, 28, 18, 0.9, Math.PI * 2 - 1.8), W.mat('#E8344E', { r: 0.3 }), [1, 0.95, 1], [0, 0, 0]); g.add(mz);
        var pulpa = W.malla(new T.SphereGeometry(0.135, 20, 14, 0.9 + Math.PI * 2 - 1.8, 1.8), W.mat('#FFF1CF', { r: 0.7 }), [1, 0.95, 1]); g.add(pulpa);
        g.add(e('#4A2C1E', [0.014, 0.022, 0.01], [0.075, 0.02, 0.0]), e('#4A2C1E', [0.014, 0.022, 0.01], [0.072, -0.03, 0.02]));
        g.add(W.cil('#6B4A3A', 0.012, 0.09, [0, 0.17, 0]));
        var hj = e('#4CC24A', [0.06, 0.015, 0.03], [0.05, 0.19, 0]); hj.rotation.z = 0.5; g.add(hj);
        g.add(e('#FFFFFF', [0.04, 0.025, 0.01], [-0.06, 0.08, 0.12], { e: '#FFFFFF', ei: 0.4 }));
        g.rotation.y = -0.6;
        break;
      }
      case 'huevo': { // cáscara de huevo rota en dos, con borde en zigzag
        var perfil = [];
        for (var k = 0; k <= 10; k++) { var u = k / 10 * Math.PI * 0.55; perfil.push(new T.Vector2(Math.sin(u) * 0.11 + 0.001, -Math.cos(u) * 0.14)); }
        [-1, 1].forEach(function (s) {
          var mitad = grupo();
          var c = W.malla(new T.LatheGeometry(perfil, 24), W.mat('#FFF4E0', { r: 0.55 })); c.material.side = T.DoubleSide; mitad.add(c);
          for (var z2 = 0; z2 < 10; z2++) { var an = z2 / 10 * Math.PI * 2, d = W.cono('#FFF4E0', 0.022, 0.05, [Math.cos(an) * 0.11, 0.0, Math.sin(an) * 0.11], { d: 4 }); mitad.add(d); }
          mitad.add(W.malla(new T.CircleGeometry(0.1, 20), W.mat('#FFFDF7', { r: 0.8 }), null, [0, -0.005, 0]));
          mitad.children[mitad.children.length - 1].rotation.x = -Math.PI / 2;
          mitad.position.set(s * 0.13, 0.1, 0); mitad.rotation.z = s * 0.35;
          g.add(mitad);
        });
        g.add(e('#FFD23F', [0.05, 0.02, 0.05], [0.13, 0.08, 0]));
        break;
      }
      case 'zanahoria': {
        var z = W.cono('#FF7A1F', 0.07, 0.34, [0, 0, 0], { r: 0.5 }); z.rotation.z = Math.PI / 2 + 0.3; g.add(z);
        for (var j = 0; j < 3; j++) { var hz = W.cono('#3BB273', 0.02, 0.14, [-0.2, 0.06 + j * 0.02, (j - 1) * 0.03]); hz.rotation.z = Math.PI / 2 + 0.3 + (j - 1) * 0.3; g.add(hz); }
        for (var r2 = 0; r2 < 3; r2++) { var raya = W.malla(new T.TorusGeometry(0.045 - r2 * 0.012, 0.005, 6, 16), W.mat('#D9601A'), null, [-0.05 + r2 * 0.06, 0.02 - r2 * 0.02, 0]); raya.rotation.y = Math.PI / 2; raya.rotation.x = 0.3; g.add(raya); }
        break;
      }
      case 'naranja': {
        var n = W.malla(new T.SphereGeometry(0.14, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), W.mat('#FF9A1F', { r: 0.7 })); n.material.side = T.DoubleSide; n.rotation.x = Math.PI; n.position.y = 0.14; g.add(n);
        g.add(W.malla(new T.CircleGeometry(0.13, 20), W.mat('#FFE3B0'), null, [0, 0.141, 0])); g.children[1].rotation.x = -Math.PI / 2;
        break;
      }
      case 'botella': { // botella de plástico con tapa, etiqueta y cuello
        var vidrio = new T.MeshPhysicalMaterial({ color: '#7FD3FF', roughness: 0.08, transparent: true, opacity: 0.72, clearcoat: 1 });
        var cpo = W.malla(G.cil(24), vidrio, [0.09, 0.3, 0.09], [0, 0, 0]); g.add(cpo);
        g.add(W.malla(G.esfera(20), vidrio, [0.09, 0.07, 0.09], [0, 0.15, 0]));
        g.add(W.malla(G.cil(16), vidrio, [0.035, 0.08, 0.035], [0, 0.23, 0]));
        g.add(W.cil('#1E6FD8', 0.042, 0.05, [0, 0.28, 0], { r: 0.4 }));
        g.add(W.cil('#FFFFFF', 0.092, 0.1, [0, -0.02, 0], { r: 0.5 }), W.cil('#3BB273', 0.093, 0.035, [0, -0.02, 0], { r: 0.5 }));
        g.add(W.malla(G.esfera(16), vidrio, [0.09, 0.03, 0.09], [0, -0.15, 0]));
        g.rotation.z = Math.PI / 2.3; g.position.y = 0.05;
        break;
      }
      case 'papel': { // bola de papel arrugado (con rayitas de cuaderno)
        var geo = new T.IcosahedronGeometry(0.14, 1), pos = geo.attributes.position, v = new T.Vector3();
        for (var q = 0; q < pos.count; q++) { v.fromBufferAttribute(pos, q); var f = 0.82 + ((Math.sin(q * 12.9898) * 43758.5453) % 1 + 1) % 1 * 0.3; pos.setXYZ(q, v.x * f, v.y * f, v.z * f); }
        geo.computeVertexNormals();
        g.add(W.malla(geo, W.mat('#FFFFFF', { r: 0.95 })));
        for (var l = 0; l < 3; l++) { var lin = W.malla(new T.TorusGeometry(0.135, 0.004, 4, 24, 1.6), W.mat('#7FB2E8'), null, [0, -0.04 + l * 0.045, 0]); lin.rotation.set(Math.PI / 2 + 0.2, 0, l); g.add(lin); }
        g.position.y = 0.05;
        break;
      }
      case 'lata': { // lata de bebida con anillo y franja
        g.add(W.cil('#E8344E', 0.075, 0.22, [0, 0, 0], { r: 0.3, m: 0.4 }));
        g.add(W.cil('#C9CEDA', 0.065, 0.025, [0, 0.12, 0], { m: 0.8, r: 0.25 }), W.cil('#C9CEDA', 0.065, 0.02, [0, -0.115, 0], { m: 0.8, r: 0.25 }));
        g.add(W.cil('#FFFFFF', 0.076, 0.06, [0, 0.01, 0], { r: 0.4 }));
        var anillo = W.malla(new T.TorusGeometry(0.022, 0.007, 6, 12), W.mat('#B8BECC', { m: 0.8, r: 0.25 }), null, [0.02, 0.135, 0]); anillo.rotation.x = Math.PI / 2; g.add(anillo);
        g.rotation.z = Math.PI / 2; g.rotation.y = 0.4; g.position.y = 0.03;
        break;
      }
      case 'carton': { // caja de cartón con solapas abiertas y cinta
        g.add(W.cajaRedonda(0.26, 0.2, 0.22, 0.015, '#C98F4E'));
        [-1, 1].forEach(function (s) {
          var sol1 = W.cajaRedonda(0.26, 0.012, 0.1, 0.004, '#B87A3C'); sol1.position.set(0, 0.11, s * 0.15); sol1.rotation.x = s * 0.7; g.add(sol1);
        });
        var cinta = W.cajaRedonda(0.05, 0.205, 0.225, 0.004, '#E9C98A'); g.add(cinta);
        g.add(W.malla(new T.PlaneGeometry(0.08, 0.05), W.mat('#3D2C4E'), null, [0.07, 0.03, 0.112]));
        break;
      }
    }
    return g;
  };

  /** Símbolo de reciclaje: tres flechas en triángulo. */
  function simboloReciclaje(color) {
    var g = grupo(), mat = W.mat(color, { r: 0.4 });
    for (var i = 0; i < 3; i++) {
      var a = i / 3 * Math.PI * 2, p = grupo(); p.rotation.z = a; g.add(p);
      var arco = W.malla(new T.TorusGeometry(0.13, 0.026, 8, 16, 1.5), mat); arco.rotation.z = 0.35; p.add(arco);
      var punta = W.malla(G.cono(3), mat, [0.06, 0.08, 0.02], [Math.cos(1.85) * 0.13, Math.sin(1.85) * 0.13, 0]); punta.rotation.z = 1.85 + Math.PI * 0.05 + Math.PI; p.add(punta);
    }
    return g;
  }
  O.simboloReciclaje = simboloReciclaje;

  /** Tacho: verde con hojita (orgánico) o azul con reciclaje (reciclable). */
  O.tacho = function (color, simbolo) {
    var g = grupo();
    var cuerpo = W.malla(new T.CylinderGeometry(0.46, 0.36, 0.9, 32), W.matPropio(color, { r: 0.4 }), null, [0, 0.45, 0]);
    var aro = W.malla(new T.TorusGeometry(0.47, 0.04, 10, 32), W.matPropio(color, { r: 0.4 }), null, [0, 0.9, 0]); aro.rotation.x = Math.PI / 2;
    var tapa = W.malla(new T.CylinderGeometry(0.5, 0.5, 0.07, 32), W.matPropio(color, { r: 0.4 }), null, [0, 0.98, -0.32]);
    tapa.rotation.x = -1.0;
    var boca = W.cil('#2F2A40', 0.43, 0.02, [0, 0.9, 0]);
    g.add(cuerpo, aro, tapa, boca);
    for (var i = 0; i < 2; i++) { var franja = W.malla(new T.TorusGeometry(0.43 - i * 0.04, 0.012, 6, 32), W.mat('#FFFFFF', { r: 0.5 }), null, [0, 0.72 - i * 0.5, 0]); franja.rotation.x = Math.PI / 2; g.add(franja); }
    // Placa blanca redonda al frente con el ícono
    var placa = W.malla(new T.CylinderGeometry(0.24, 0.24, 0.04, 32), W.mat('#FFFFFF', { r: 0.4 }), null, [0, 0.47, 0.42]); placa.rotation.x = Math.PI / 2 - 0.11; g.add(placa);
    var ic;
    if (simbolo === 'hoja') { ic = formaHoja('#2FB36B', 0.3, '#1D7A45'); ic.position.set(0, 0.34, 0.45); ic.rotation.z = -0.5; ic.rotation.x = -0.11; ic.scale.setScalar(1.05); }
    else { ic = simboloReciclaje('#1E6FD8'); ic.position.set(0, 0.47, 0.45); ic.rotation.x = -0.11; ic.scale.setScalar(1.2); }
    g.add(ic);
    g.userData.sinBrilloIcono = true;
    return g;
  };

  /* ---------------- Huerto: herramientas ---------------- */
  O.pala = function () {
    var g = grupo(); g.add(W.cil('#A8703F', 0.025, 0.6, [0, 0.35, 0]), W.cil('#A8703F', 0.06, 0.04, [0, 0.66, 0]));
    var hoja = W.esfera('#9AA1B4', [0.11, 0.16, 0.03], [0, 0.03, 0], { m: 0.6, r: 0.3 }); g.add(hoja);
    return g;
  };
  O.semillas = function () {
    var g = grupo(); g.add(W.cajaRedonda(0.24, 0.3, 0.1, 0.04, '#F5DEB3'));
    for (var i = 0; i < 4; i++) g.add(e('#FFD23F', [0.03, 0.04, 0.02], [(i % 2 - 0.5) * 0.08, 0.03 - Math.floor(i / 2) * 0.08, 0.055]));
    return g;
  };
  O.saco = function () {
    var g = grupo(); g.add(e('#B4825A', [0.2, 0.22, 0.17], [0, 0.18, 0], { r: 0.95 }), e('#6E4A30', [0.12, 0.05, 0.1], [0, 0.38, 0]));
    return g;
  };
  O.gotaAgua = function () {
    var g = grupo(); var gota = e('#4FC3E8', [0.13, 0.13, 0.13], [0, 0, 0], { r: 0.1, m: 0.1 }); var punta = W.cono('#4FC3E8', 0.09, 0.16, [0, 0.14, 0], { r: 0.1 }); g.add(gota, punta);
    return g;
  };
  O.regadera = function () {
    var g = grupo(); g.add(W.cil('#3BB273', 0.2, 0.3, [0, 0.15, 0], { r: 0.4 }));
    var pico = W.cil('#3BB273', 0.03, 0.4, [0.28, 0.25, 0]); pico.rotation.z = -1; g.add(pico);
    g.add(W.cil('#2A9A5F', 0.06, 0.04, [0.44, 0.36, 0]));
    var asa = W.malla(new T.TorusGeometry(0.12, 0.025, 8, 16, Math.PI), W.mat('#2A9A5F'), null, [-0.12, 0.3, 0]); asa.rotation.z = Math.PI / 2; g.add(asa);
    return g;
  };
  O.sol = function () {
    var g = grupo();
    g.add(e('#FFD23F', 0.3, [0, 0, 0], { e: '#FFB020', ei: 0.6, r: 0.4 }));
    for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2, r = W.cono('#FFE680', 0.06, 0.18, [Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0], { e: '#FFD23F', ei: 0.5 }); r.rotation.z = a - Math.PI / 2; g.add(r); }
    [-1, 1].forEach(function (s) { g.add(e('#3D2C4E', [0.03, 0.045, 0.02], [s * 0.1, 0.06, 0.28])); });
    var b = W.malla(new T.TorusGeometry(0.1, 0.02, 8, 16, Math.PI), W.mat('#8E2F4F'), null, [0, -0.06, 0.28]); b.rotation.z = Math.PI; g.add(b);
    return g;
  };

  /* ---------------- Cruce ---------------- */
  /** Semáforo vehicular: luces .rojo/.amarillo/.verde que se encienden. */
  O.semaforo = function (alto) {
    var g = grupo(), h = alto || 2.2;
    g.add(W.cil('#3E3A52', 0.05, h, [0, h / 2, 0]));
    var caja = W.cajaRedonda(0.34, 0.9, 0.26, 0.08, '#3E3A52'); caja.position.y = h + 0.3; g.add(caja);
    g.luces = {};
    ['rojo', 'amarillo', 'verde'].forEach(function (k, i) {
      var c = { rojo: '#FF3B5C', amarillo: '#FFD23F', verde: '#2FD67A' }[k];
      var m = new T.MeshStandardMaterial({ color: '#4A4560', emissive: new T.Color(c), emissiveIntensity: 0, roughness: 0.3 });
      var l = W.malla(G.esfera(), m, [0.11, 0.11, 0.06], [0, h + 0.6 - i * 0.29, 0.13]);
      var visera = W.malla(new T.CylinderGeometry(0.13, 0.13, 0.1, 16, 1, true, -Math.PI / 2, Math.PI), W.mat('#2A2638'), null, [0, h + 0.62 - i * 0.29, 0.16]);
      visera.rotation.x = Math.PI / 2; visera.material.side = T.DoubleSide;
      g.add(l, visera); g.luces[k] = { m: m, c: new T.Color(c) };
    });
    g.encender = function (k) {
      Object.keys(g.luces).forEach(function (q) { var L = g.luces[q]; L.m.emissiveIntensity = q === k ? 1.6 : 0; L.m.color.set(q === k ? L.c : '#4A4560'); });
    };
    g.encender(null);
    return g;
  };
  /** Semáforo peatonal: muñequito rojo (quieto) o verde (caminando). */
  O.semaforoPeaton = function () {
    var g = grupo(); g.add(W.cil('#3E3A52', 0.04, 1.4, [0, 0.7, 0]));
    var caja = W.cajaRedonda(0.3, 0.5, 0.2, 0.06, '#3E3A52'); caja.position.y = 1.6; g.add(caja);
    var rojo = new T.MeshStandardMaterial({ color: '#FF3B5C', emissive: new T.Color('#FF3B5C'), emissiveIntensity: 1.2 });
    var verde = new T.MeshStandardMaterial({ color: '#2FD67A', emissive: new T.Color('#2FD67A'), emissiveIntensity: 0 });
    var mR = grupo(); mR.position.set(0, 1.72, 0.11); g.add(mR);
    mR.add(W.malla(G.esfera(), rojo, 0.03, [0, 0.06, 0]), W.malla(G.capsula(), rojo, [0.05, 0.04, 0.02], [0, -0.02, 0]));
    var mV = grupo(); mV.position.set(0, 1.5, 0.11); g.add(mV);
    mV.add(W.malla(G.esfera(), verde, 0.03, [0, 0.06, 0]), W.malla(G.capsula(), verde, [0.05, 0.04, 0.02], [0, -0.02, 0]));
    var p1 = W.malla(G.capsula(), verde, [0.02, 0.04, 0.02], [0.02, -0.08, 0]); p1.rotation.z = 0.4; mV.add(p1);
    g.poner = function (v) { rojo.emissiveIntensity = v ? 0.05 : 1.4; verde.emissiveIntensity = v ? 1.6 : 0.05; rojo.color.set(v ? '#5A3040' : '#FF3B5C'); verde.color.set(v ? '#2FD67A' : '#2A4A3A'); g.verde = v; };
    g.poner(false);
    return g;
  };
  O.auto = function (color) {
    var g = grupo();
    var cuerpo = W.cajaRedonda(1.1, 0.34, 0.55, 0.14, color || '#EF476F'); cuerpo.position.y = 0.3; g.add(cuerpo);
    var cab = W.cajaRedonda(0.6, 0.3, 0.5, 0.12, color || '#EF476F'); cab.position.set(-0.05, 0.56, 0); g.add(cab);
    var vid = W.cajaRedonda(0.62, 0.2, 0.52, 0.08, '#BDE7FF'); vid.position.set(-0.05, 0.58, 0); g.add(vid);
    g.ruedas = [];
    [[-0.32, 0.27], [0.32, 0.27], [-0.32, -0.27], [0.32, -0.27]].forEach(function (p) {
      var r = W.malla(new T.CylinderGeometry(0.14, 0.14, 0.1, 20), W.mat('#2F2A40', { r: 0.8 }), null, [p[0], 0.14, p[1]]); r.rotation.x = Math.PI / 2; g.add(r); g.ruedas.push(r);
      g.add(W.malla(new T.CylinderGeometry(0.06, 0.06, 0.11, 12), W.mat('#C9CEDA', { m: 0.6 }), null, [p[0], 0.14, p[1]])); g.children[g.children.length - 1].rotation.x = Math.PI / 2;
    });
    g.add(e('#FFF6C9', [0.03, 0.05, 0.08], [0.55, 0.32, 0.17], { e: '#FFF6C9', ei: 0.8 }), e('#FFF6C9', [0.03, 0.05, 0.08], [0.55, 0.32, -0.17], { e: '#FFF6C9', ei: 0.8 }));
    return g;
  };
  /** Paso cebra (franjas blancas) para una calle a lo largo de X. */
  O.cebra = function (ancho, largo, n) {
    var g = grupo(), mat = W.mat('#FFFFFF', { r: 0.8 });
    for (var i = 0; i < (n || 6); i++) {
      var f = W.malla(G.caja(), mat, [ancho, 0.02, largo / ((n || 6) * 2 - 1)], [0, 0.07, -largo / 2 + (i * 2 + 0.5) * largo / ((n || 6) * 2 - 1)], false);
      f.receiveShadow = true; g.add(f);
    }
    return g;
  };
  /** Pulgar arriba (verde) o abajo (rojo) como botón 3D grande. */
  O.pulgar = function (arriba) {
    var g = grupo(), c = arriba ? '#2FB36B' : '#EF476F';
    var disco = W.malla(new T.CylinderGeometry(0.45, 0.45, 0.14, 40), W.matPropio(c, { r: 0.35 })); disco.rotation.x = Math.PI / 2; g.add(disco);
    var aro = W.malla(new T.TorusGeometry(0.45, 0.045, 10, 40), W.mat('#FFFFFF')); g.add(aro);
    var mano = grupo(); mano.position.z = 0.12; g.add(mano);
    mano.add(W.cajaRedonda(0.26, 0.2, 0.12, 0.06, '#FFD6B0'));
    var dedo = W.cajaRedonda(0.08, 0.2, 0.1, 0.04, '#FFD6B0'); dedo.position.set(-0.06, 0.17, 0); mano.add(dedo);
    var manga = W.cajaRedonda(0.1, 0.22, 0.13, 0.04, '#FFFFFF'); manga.position.set(0.18, -0.02, 0); mano.add(manga);
    if (!arriba) mano.rotation.z = Math.PI;
    return g;
  };

  /* ---------------- Plaza ---------------- */
  O.bloques = function (n) {
    var g = grupo(), cols = ['#EF476F', '#3A8FC8', '#FFD23F', '#3BB273', '#9B5DE5', '#FF8A3C'];
    for (var i = 0; i < (n || 6); i++) { var b = W.cajaRedonda(0.12, 0.12, 0.12, 0.025, cols[i % 6]); b.position.set((i % 3 - 1) * 0.13, Math.floor(i / 3) * 0.13, 0); b.rotation.y = i * 0.3; g.add(b); }
    return g;
  };
  O.crayones = function (n) {
    var g = grupo(), cols = ['#EF476F', '#3A8FC8', '#FFD23F', '#3BB273', '#9B5DE5', '#FF8A3C'];
    for (var i = 0; i < (n || 6); i++) { var c = W.cil(cols[i % 6], 0.025, 0.22, [(i - (n || 6) / 2) * 0.055, 0, 0]); var p = W.cono('#FFE2BE', 0.025, 0.05, [(i - (n || 6) / 2) * 0.055, 0.135, 0]); g.add(c, p); }
    return g;
  };
  O.galletas = function (n) {
    var g = grupo();
    for (var i = 0; i < (n || 6); i++) { var c = W.cil('#E9A04A', 0.07, 0.025, [(i % 3 - 1) * 0.12, Math.floor(i / 3) * 0.03, 0]); g.add(c, e('#5A3A24', 0.012, [(i % 3 - 1) * 0.12 + 0.02, Math.floor(i / 3) * 0.03 + 0.013, 0.02])); }
    return g;
  };
  O.columpio = function () {
    var g = grupo(), mad = '#A8703F';
    [-1, 1].forEach(function (s) {
      var a = W.cil(mad, 0.05, 1.8, [s * 0.75, 0.85, 0.3]); a.rotation.x = -0.25; var b = W.cil(mad, 0.05, 1.8, [s * 0.75, 0.85, -0.3]); b.rotation.x = 0.25; g.add(a, b);
    });
    var barra = W.cil(mad, 0.06, 1.7, [0, 1.72, 0]); barra.rotation.z = Math.PI / 2; g.add(barra);
    var asiento = grupo(); asiento.position.set(0, 1.7, 0); g.add(asiento);
    [-1, 1].forEach(function (s) { asiento.add(W.cil('#6B4A3A', 0.012, 1.2, [s * 0.22, -0.6, 0])); });
    asiento.add(W.cajaRedonda(0.55, 0.06, 0.25, 0.03, '#EF476F')); asiento.children[2].position.y = -1.2;
    g.asiento = asiento;
    return g;
  };
  O.banca = function () {
    var g = grupo();
    var a = W.cajaRedonda(1.2, 0.07, 0.36, 0.03, '#A8703F'); a.position.y = 0.4; g.add(a);
    var r = W.cajaRedonda(1.2, 0.3, 0.06, 0.03, '#A8703F'); r.position.set(0, 0.68, -0.16); g.add(r);
    [-1, 1].forEach(function (s) { g.add(W.cil('#3E3A52', 0.03, 0.4, [s * 0.5, 0.2, 0.1]), W.cil('#3E3A52', 0.03, 0.4, [s * 0.5, 0.2, -0.12])); });
    return g;
  };
  O.pileta = function () {
    var g = grupo();
    var perfil = [new T.Vector2(0, 0), new T.Vector2(1.1, 0), new T.Vector2(1.2, 0.1), new T.Vector2(1.2, 0.35), new T.Vector2(1.05, 0.38), new T.Vector2(1.0, 0.2), new T.Vector2(0, 0.2)];
    g.add(W.malla(new T.LatheGeometry(perfil, 40), W.mat('#E6E0D7', { r: 0.8 })));
    var agua = W.cil('#4FC3E8', 1.02, 0.05, [0, 0.3, 0], { r: 0.05, m: 0.1, t: 0.85 }); g.add(agua);
    g.add(W.cil('#E6E0D7', 0.14, 0.8, [0, 0.6, 0], { r: 0.8 }));
    var taza = [new T.Vector2(0, 0), new T.Vector2(0.45, 0.05), new T.Vector2(0.5, 0.15), new T.Vector2(0.42, 0.12), new T.Vector2(0, 0.08)];
    var t = W.malla(new T.LatheGeometry(taza, 32), W.mat('#E6E0D7', { r: 0.8 }), null, [0, 1.0, 0]); g.add(t);
    g.add(e('#E6E0D7', 0.1, [0, 1.25, 0]));
    // chorros de agua (gotitas animadas)
    g.gotas = [];
    for (var i = 0; i < 10; i++) { var gt = e('#9BE3FF', 0.04, [0, 1.3, 0], { t: 0.8, r: 0.1 }); gt.castShadow = false; g.add(gt); g.gotas.push(gt); }
    g.animar = function (t) {
      g.gotas.forEach(function (gt, i) {
        var u = (t * 0.7 + i / 10) % 1, a = i / 10 * Math.PI * 2;
        gt.position.set(Math.cos(a) * u * 0.45, 1.3 + Math.sin(u * Math.PI) * 0.35 - u * 0.25, Math.sin(a) * u * 0.45);
      });
      agua.position.y = 0.3 + Math.sin(t * 2) * 0.01;
    };
    return g;
  };
  O.maceta = function (rota) {
    var g = grupo();
    if (!rota) { g.add(W.plantita(2, 4)); return g; }
    for (var i = 0; i < 4; i++) { var p = W.malla(new T.CylinderGeometry(0.1, 0.08, 0.14, 8, 1, true, i * 1.5, 1.4), W.mat('#D9653B', { r: 0.8 })); p.material.side = T.DoubleSide; p.position.set(Math.cos(i * 1.6) * 0.2, 0.05, Math.sin(i * 1.6) * 0.15); p.rotation.set(0.6 * (i % 2), i, 0.8); g.add(p); }
    g.add(e('#6E4A30', [0.25, 0.04, 0.2], [0, 0.02, 0], { r: 1 }), W.plantita(2, 3, false));
    g.children[g.children.length - 1].rotation.z = 1.2; g.children[g.children.length - 1].position.set(0.1, 0.05, 0.05);
    return g;
  };
  O.globo = function (color) {
    var g = grupo(); g.add(e(color, [0.18, 0.22, 0.18], [0, 0.6, 0], { r: 0.25 }), W.cil('#3D2C4E', 0.004, 0.45, [0, 0.25, 0]));
    return g;
  };
  O.corazon = function () { var g = PW.Inicio && null; var h = grupo(); var c = '#FF5C8A'; h.add(e(c, 0.17, [-0.11, 0.06, 0], { r: 0.3 }), e(c, 0.17, [0.11, 0.06, 0], { r: 0.3 })); var p = W.cono(c, 0.24, 0.3, [0, -0.16, 0], { r: 0.3 }); p.rotation.z = Math.PI; h.add(p); return h; };

  /* ---------------- Emociones ---------------- */
  var EMO = { alegria: '#FFD23F', tristeza: '#4FA3E8', enojo: '#EF476F', miedo: '#A374EA', sorpresa: '#FF9A3C' };
  /** Carita de emoción grande (bola con cara). */
  O.carita = function (k) {
    var g = grupo(), c = EMO[k];
    var b = W.esfera(c, 0.36, [0, 0, 0], { r: 0.35, propio: true }); g.add(b);
    var ojo = function (x, y, rx, ry) { g.add(e('#FFFFFF', [rx, ry, 0.04], [x, y, 0.31])); g.add(e('#120A1C', [rx * 0.55, ry * 0.6, 0.03], [x, y - ry * 0.1, 0.345])); g.add(e('#FFFFFF', rx * 0.2, [x - rx * 0.2, y + ry * 0.25, 0.37], { e: '#FFFFFF', ei: 0.5 })); };
    var boca = function (arriba, ancho) { var m = W.malla(new T.TorusGeometry(ancho, 0.025, 8, 16, Math.PI), W.mat('#5A1830'), null, [0, arriba ? -0.12 : -0.2, 0.33]); if (arriba) m.rotation.z = Math.PI; g.add(m); };
    var ceja = function (x, y, rot) { var m = W.cajaRedonda(0.12, 0.025, 0.02, 0.01, '#3D2C4E'); m.position.set(x, y, 0.34); m.rotation.z = rot; g.add(m); };
    if (k === 'alegria') { ojo(-0.12, 0.08, 0.07, 0.09); ojo(0.12, 0.08, 0.07, 0.09); boca(true, 0.13); }
    if (k === 'tristeza') { ojo(-0.12, 0.06, 0.065, 0.08); ojo(0.12, 0.06, 0.065, 0.08); boca(false, 0.09); ceja(-0.12, 0.2, -0.35); ceja(0.12, 0.2, 0.35); g.add(e('#BFEAFF', [0.03, 0.05, 0.02], [0.16, -0.06, 0.33])); }
    if (k === 'enojo') { ojo(-0.12, 0.04, 0.065, 0.07); ojo(0.12, 0.04, 0.065, 0.07); boca(false, 0.09); ceja(-0.12, 0.16, 0.45); ceja(0.12, 0.16, -0.45); }
    if (k === 'miedo') { ojo(-0.12, 0.06, 0.08, 0.1); ojo(0.12, 0.06, 0.08, 0.1); var z = W.malla(new T.TorusGeometry(0.06, 0.02, 6, 12), W.mat('#5A1830'), [1.6, 0.6, 1], [0, -0.16, 0.33]); g.add(z); ceja(-0.12, 0.22, -0.2); ceja(0.12, 0.22, 0.2); }
    if (k === 'sorpresa') { ojo(-0.12, 0.08, 0.08, 0.1); ojo(0.12, 0.08, 0.08, 0.1); g.add(e('#5A1830', [0.06, 0.08, 0.03], [0, -0.15, 0.33])); ceja(-0.12, 0.24, 0); ceja(0.12, 0.24, 0); }
    g.add(e('#FF8FB1', [0.06, 0.035, 0.02], [-0.2, -0.06, 0.3], { t: 0.7 }), e('#FF8FB1', [0.06, 0.035, 0.02], [0.2, -0.06, 0.3], { t: 0.7 }));
    g.userData.bola = b;
    return g;
  };
  O.regalo = function () {
    var g = grupo(); g.add(W.cajaRedonda(0.4, 0.34, 0.4, 0.04, '#F99DBD'));
    g.add(W.cajaRedonda(0.08, 0.36, 0.42, 0.02, '#FFD23F'), W.cajaRedonda(0.42, 0.36, 0.08, 0.02, '#FFD23F'));
    [-1, 1].forEach(function (s) { var l = W.malla(new T.TorusGeometry(0.07, 0.025, 8, 16), W.mat('#FFD23F'), null, [s * 0.07, 0.22, 0]); l.rotation.y = s * 0.6; g.add(l); });
    return g;
  };
  O.helado = function (caido) {
    var g = grupo();
    var cono = W.cono('#E9A04A', 0.07, 0.22, [0, 0, 0]); cono.rotation.z = caido ? 1.3 : Math.PI; g.add(cono);
    var bola = e('#FFC8DD', caido ? [0.16, 0.05, 0.14] : 0.09, caido ? [-0.2, -0.06, 0] : [0, 0.13, 0], { r: 0.5 }); g.add(bola);
    return g;
  };
  O.perro = function () {
    var g = grupo(), c = '#A0663D';
    g.add(e(c, [0.4, 0.3, 0.55], [0, 0.55, 0]));
    [[-0.2, 0.3], [0.2, 0.3], [-0.2, -0.3], [0.2, -0.3]].forEach(function (p) { g.add(W.cil(c, 0.08, 0.4, [p[0], 0.2, p[1]])); });
    var h = grupo(); h.position.set(0, 0.95, 0.5); g.add(h);
    h.add(e(c, 0.3, [0, 0, 0]), e('#F2C9A0', [0.17, 0.13, 0.15], [0, -0.07, 0.25]), e('#2A1E38', 0.05, [0, -0.02, 0.4]));
    [-1, 1].forEach(function (s) { h.add(e('#6B4A3A', [0.08, 0.18, 0.06], [s * 0.27, -0.05, 0])); h.add(e('#FFFFFF', 0.06, [s * 0.1, 0.08, 0.25])); h.add(e('#120A1C', 0.035, [s * 0.1, 0.07, 0.3])); });
    var boca = e('#7A1E3C', [0.1, 0.06, 0.04], [0, -0.17, 0.3]); h.add(boca);
    g.cabeza = h; g.boca = boca;
    return g;
  };
  O.banderines = function (largo) {
    var g = grupo(), cols = ['#EF476F', '#FFD23F', '#3A8FC8', '#3BB273', '#9B5DE5'];
    for (var i = 0; i < 9; i++) { var b = W.cono(cols[i % 5], 0.09, 0.2, [-largo / 2 + i * largo / 8, -Math.sin(i / 8 * Math.PI) * 0.15, 0], { d: 3 }); b.rotation.z = Math.PI; g.add(b); }
    return g;
  };
  O.dibujoRoto = function () {
    var g = grupo();
    var a = W.cajaRedonda(0.22, 0.32, 0.01, 0.005, '#FFFFFF'); a.position.set(-0.13, 0, 0); a.rotation.z = 0.2; g.add(a);
    var b = W.cajaRedonda(0.22, 0.32, 0.01, 0.005, '#FFFFFF'); b.position.set(0.14, -0.03, 0); b.rotation.z = -0.25; g.add(b);
    g.add(e('#FFD23F', [0.07, 0.07, 0.01], [-0.1, 0.05, 0.01]), e('#3BB273', [0.08, 0.02, 0.01], [0.13, -0.1, 0.01]));
    return g;
  };
  O.globoCalma = function () {
    var g = grupo();
    var b = W.esfera('#FF8FB1', [0.5, 0.6, 0.5], [0, 0, 0], { r: 0.2, propio: true }); g.add(b);
    g.add(W.cono('#F07FA6', 0.06, 0.08, [0, -0.62, 0]));
    var hilo = W.cil('#3D2C4E', 0.005, 0.8, [0, -1.05, 0]); g.add(hilo);
    g.add(e('#FFFFFF', [0.1, 0.18, 0.05], [-0.2, 0.25, 0.4], { e: '#FFFFFF', ei: 0.5, t: 0.6 }));
    g.userData.bola = b;
    return g;
  };
})();
