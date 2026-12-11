/* =========================================================
   3d/mundo.js — Piezas para construir los dioramas 3D:
   materiales, cielo degradado, luces cálidas, suelo redondeado,
   nubes, árboles, flores, mariposas, hojas, montañas andinas,
   volcán nevado, casitas y objetos cotidianos.
   Todo con formas redondeadas y colores alegres.
   ========================================================= */
(function () {
  'use strict';
  var T = THREE;
  var W = PW.W3 = {};

  /* ---------------- Materiales ---------------- */
  var cacheMat = {};
  /** Material compartido (no se libera al cambiar de escena). */
  W.mat = function (color, o) {
    o = o || {};
    var k = color + '|' + (o.r == null ? 0.62 : o.r) + '|' + (o.m || 0) + '|' + (o.e || '') + '|' + (o.t || '');
    if (cacheMat[k]) return cacheMat[k];
    var m = new T.MeshStandardMaterial({ color: color, roughness: o.r == null ? 0.62 : o.r, metalness: o.m || 0 });
    if (o.e) { m.emissive = new T.Color(o.e); m.emissiveIntensity = o.ei || 0.6; }
    if (o.t) { m.transparent = true; m.opacity = o.t; }
    m.userData.compartido = true;
    cacheMat[k] = m;
    return m;
  };
  /** Material propio (se puede iluminar o atenuar por separado). */
  W.matPropio = function (color, o) {
    o = o || {};
    var m = new T.MeshStandardMaterial({ color: color, roughness: o.r == null ? 0.58 : o.r, metalness: o.m || 0 });
    if (o.t) { m.transparent = true; m.opacity = o.t; }
    if (o.e) { m.emissive = new T.Color(o.e); m.emissiveIntensity = o.ei || 0.6; }
    return m;
  };

  /* ---------------- Geometrías compartidas ---------------- */
  var cacheGeo = {};
  function comp(k, f) { if (!cacheGeo[k]) { cacheGeo[k] = f(); cacheGeo[k].userData.compartida = true; } return cacheGeo[k]; }
  W.geo = {
    esfera: function (d) { return comp('e' + (d || 28), function () { return new T.SphereGeometry(1, d || 28, Math.round((d || 28) * 0.75)); }); },
    cil: function (d) { return comp('c' + (d || 24), function () { return new T.CylinderGeometry(1, 1, 1, d || 24); }); },
    cono: function (d) { return comp('k' + (d || 24), function () { return new T.ConeGeometry(1, 1, d || 24); }); },
    caja: function () { return comp('b', function () { return new T.BoxGeometry(1, 1, 1); }); },
    capsula: function () { return comp('p', function () { return new T.CapsuleGeometry(0.5, 1, 8, 16); }); },
    toro: function (r) { return comp('t' + r, function () { return new T.TorusGeometry(1, r || 0.25, 12, 36); }); }
  };

  /** Malla rápida: tipo, material, escala [x,y,z], posición [x,y,z]. */
  W.malla = function (geo, mat, esc, pos, sombra) {
    var m = new T.Mesh(geo, mat);
    if (esc) { if (typeof esc === 'number') m.scale.setScalar(esc); else m.scale.set(esc[0], esc[1], esc[2]); }
    if (pos) m.position.set(pos[0], pos[1], pos[2]);
    if (sombra !== false) { m.castShadow = true; m.receiveShadow = true; }
    return m;
  };
  W.esfera = function (color, r, pos, o) { var e = typeof r === 'number' ? [r, r, r] : r; return W.malla(W.geo.esfera(o && o.d), o && o.propio ? W.matPropio(color, o) : W.mat(color, o), e, pos); };
  W.cil = function (color, r, h, pos, o) { return W.malla(W.geo.cil(o && o.d), o && o.propio ? W.matPropio(color, o) : W.mat(color, o), [r, h, r], pos); };
  W.cono = function (color, r, h, pos, o) { return W.malla(W.geo.cono(o && o.d), o && o.propio ? W.matPropio(color, o) : W.mat(color, o), [r, h, r], pos); };

  /** Caja con esquinas redondeadas (estilo juguete). */
  var cacheCaja = {};
  W.cajaRedonda = function (w, h, d, r, color, o) {
    var k = [w, h, d, r].join('_');
    if (!cacheCaja[k]) {
      var s = new T.Shape(), x = -w / 2 + r, y = -h / 2 + r, ww = w - 2 * r, hh = h - 2 * r;
      s.moveTo(x, y - r); s.lineTo(x + ww, y - r); s.quadraticCurveTo(x + ww + r, y - r, x + ww + r, y);
      s.lineTo(x + ww + r, y + hh); s.quadraticCurveTo(x + ww + r, y + hh + r, x + ww, y + hh + r);
      s.lineTo(x, y + hh + r); s.quadraticCurveTo(x - r, y + hh + r, x - r, y + hh); s.lineTo(x - r, y); s.quadraticCurveTo(x - r, y - r, x, y - r);
      var g = new T.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.98, bevelSegments: 4, curveSegments: 6 });
      g.translate(0, 0, -(d - 2 * r) / 2);
      g.userData.compartida = true;
      cacheCaja[k] = g;
    }
    var m = new T.Mesh(cacheCaja[k], o && o.propio ? W.matPropio(color, o) : W.mat(color, o));
    m.castShadow = true; m.receiveShadow = true;
    return m;
  };

  /* ---------------- Cielo degradado ---------------- */
  W.cielo = function (esc, arriba, abajo) {
    var mat = new T.ShaderMaterial({
      side: T.BackSide, depthWrite: false,
      uniforms: { a: { value: new T.Color(arriba || '#5DB8F5') }, b: { value: new T.Color(abajo || '#FFE9C9') } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 a; uniform vec3 b; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6+0.08,0.0,1.0); gl_FragColor = linearToOutputTexel(vec4(mix(b,a,pow(h,0.6)),1.0)); }'
    });
    var s = new T.Mesh(new T.SphereGeometry(180, 32, 16), mat);
    esc.three.add(s);
    esc.cielo = mat;
    return mat;
  };
  /** Cambia el color del cielo suavemente (día, atardecer, noche). */
  W.colorCielo = function (esc, arriba, abajo, dur) {
    if (!esc.cielo) return;
    var a0 = esc.cielo.uniforms.a.value.clone(), b0 = esc.cielo.uniforms.b.value.clone(), a1 = new T.Color(arriba), b1 = new T.Color(abajo);
    return PW.M3.animar(dur || 3, function (k) { esc.cielo.uniforms.a.value.copy(a0).lerp(a1, k); esc.cielo.uniforms.b.value.copy(b0).lerp(b1, k); });
  };

  /* ---------------- Luces cálidas ---------------- */
  W.luces = function (esc, o) {
    o = o || {};
    // Luz de cielo + sol cálido, sin sobreexponer (colores vivos, sombras suaves)
    var hemi = new T.HemisphereLight(o.cieloLuz || '#CDEBFF', o.sueloLuz || '#8A7A4A', o.hemi || 0.62);
    esc.three.add(hemi);
    var sol = new T.DirectionalLight(o.solColor || '#FFE4BC', o.sol || 1.3);
    sol.position.set(o.x || -6, o.y || 11, o.z || 7);
    sol.castShadow = PW.M3.sombrasActivas();
    var tam = o.alcance || 9;
    sol.shadow.camera.left = -tam; sol.shadow.camera.right = tam; sol.shadow.camera.top = tam; sol.shadow.camera.bottom = -tam;
    sol.shadow.camera.near = 1; sol.shadow.camera.far = 40;
    sol.shadow.mapSize.set(1024, 1024);
    sol.shadow.bias = -0.0008; sol.shadow.normalBias = 0.02;
    sol.shadow.radius = 4;
    esc.three.add(sol);
    var relleno = new T.DirectionalLight('#B9D7FF', 0.28);
    relleno.position.set(6, 4, -5);
    esc.three.add(relleno);
    esc.sol = sol; esc.hemi = hemi;
    // Luz de "quien habla": sigue al personaje que habla
    var foco = new T.PointLight('#FFE7B0', 0, 3.2, 2);
    esc.three.add(foco);
    esc.luzFoco = foco;
    return sol;
  };

  /* ---------------- Suelo tipo diorama ---------------- */
  W.diorama = function (esc, radio, colorPasto, colorTierra) {
    var g = new T.Group();
    var base = W.malla(new T.CylinderGeometry(radio, radio * 0.94, 0.7, 64), W.mat(colorTierra || '#A86F45'), null, [0, -0.35, 0]);
    var pasto = W.malla(new T.CylinderGeometry(radio + 0.05, radio + 0.05, 0.12, 64), W.mat(colorPasto || '#5FC744', { r: 0.9 }), null, [0, 0, 0]);
    pasto.receiveShadow = true;
    var borde = W.malla(new T.TorusGeometry(radio + 0.02, 0.08, 10, 64), W.mat(colorPasto || '#5FC744', { r: 0.9 }), null, [0, 0.03, 0]);
    borde.rotation.x = Math.PI / 2;
    g.add(base, pasto, borde);
    // Suelo lejano para que no se vea el vacío
    var lejos = W.malla(new T.CircleGeometry(150, 48), W.mat('#58B847', { r: 1 }), null, [0, -0.9, 0], false);
    lejos.rotation.x = -Math.PI / 2; lejos.receiveShadow = false;
    g.add(lejos);
    esc.three.add(g);
    return g;
  };

  /* ---------------- Nubes que se mueven ---------------- */
  W.nubes = function (esc, n, radio, altura) {
    var g = new T.Group(), blanco = W.mat('#FFFFFF', { r: 1, e: '#FFFFFF', ei: 0.25 });
    for (var i = 0; i < (n || 7); i++) {
      var nube = new T.Group(), k = 3 + (i % 3);
      for (var j = 0; j < k; j++) {
        var e = W.esfera('#FFFFFF', 0.6 + Math.random() * 0.5, [j * 0.75 - k * 0.35, Math.random() * 0.3, Math.random() * 0.4]);
        e.material = blanco; e.castShadow = false; e.scale.y *= 0.72;
        nube.add(e);
      }
      var a = i / (n || 7) * Math.PI * 2, r = (radio || 26) + Math.random() * 6;
      nube.position.set(Math.cos(a) * r, (altura || 9) + Math.random() * 4, Math.sin(a) * r);
      nube.lookAt(0, nube.position.y, 0);
      nube.scale.setScalar(1.2 + Math.random() * 1.2);
      g.add(nube);
    }
    esc.three.add(g);
    esc.al(function (t, dt) { g.rotation.y += dt * 0.012; });
    return g;
  };

  /* ---------------- Montañas andinas y volcán ---------------- */
  W.montanas = function (esc, radio) {
    var g = new T.Group(), cols = ['#4DB06A', '#3A9B5A', '#62C27A', '#2F8C55'];
    for (var i = 0; i < 16; i++) {
      var a = i / 16 * Math.PI * 2 + 0.2, r = (radio || 34) + (i % 3) * 5, h = 6 + (i * 7 % 5) * 2;
      var m = W.cono(cols[i % 4], 5 + (i % 4), h, [Math.cos(a) * r, h / 2 - 1, Math.sin(a) * r], { r: 1, d: 7 });
      m.castShadow = false; m.rotation.y = i;
      g.add(m);
    }
    // Volcán nevado (tipo Cotopaxi) al fondo
    var v = new T.Group();
    var cono = W.cono('#7E62B8', 11, 16, [0, 7, 0], { r: 1, d: 24 }); cono.castShadow = false;
    var nieve = W.cono('#FFFFFF', 4.3, 6.3, [0, 12.2, 0], { r: 0.8, d: 24 }); nieve.castShadow = false;
    var vapor = W.esfera('#FFFFFF', [2.2, 0.9, 1.6], [0, 16, 0], { r: 1, t: 0.7 }); vapor.castShadow = false;
    v.add(cono, nieve, vapor);
    v.position.set(4, -1, -(radio || 34) - 8);
    g.add(v);
    esc.al(function (t) { vapor.position.y = 16 + Math.sin(t * 0.4) * 0.3; vapor.position.x = Math.sin(t * 0.25) * 0.6; });
    esc.three.add(g);
    return g;
  };

  /* ---------------- Vegetación ---------------- */
  W.arbol = function (x, z, s, tipo) {
    var g = new T.Group();
    var tronco = W.cil('#8A5A3C', 0.12, 1, [0, 0.5, 0]);
    g.add(tronco);
    var verde = tipo === 'oscuro' ? '#1F9A4A' : tipo === 'eucalipto' ? '#3FA06E' : '#35B84A';
    var claro = tipo === 'oscuro' ? '#3DBA5E' : tipo === 'eucalipto' ? '#66C08E' : '#7BDB4C';
    if (tipo === 'eucalipto') {
      g.add(W.esfera(verde, [0.45, 1.1, 0.45], [0, 1.7, 0]));
      g.add(W.esfera(claro, [0.3, 0.7, 0.3], [0.1, 2.1, 0.1]));
    } else {
      g.add(W.esfera(verde, 0.65, [0, 1.35, 0]));
      g.add(W.esfera(claro, 0.48, [-0.35, 1.6, 0.2]));
      g.add(W.esfera(verde, 0.5, [0.38, 1.5, -0.1]));
      g.add(W.esfera(claro, 0.38, [0.05, 1.9, 0.12]));
    }
    g.position.set(x, 0, z); g.scale.setScalar(s || 1);
    g.userData.fase = Math.random() * 6;
    return g;
  };
  /** Árboles que se mecen suavemente con el viento. */
  W.mecer = function (esc, grupos) {
    esc.al(function (t) { grupos.forEach(function (g) { g.rotation.z = Math.sin(t * 0.9 + g.userData.fase) * 0.025; }); });
  };
  W.arbusto = function (x, z, s, color) {
    var g = new T.Group(), c = color || '#36B04E';
    g.add(W.esfera(c, 0.32, [0, 0.2, 0]), W.esfera(c, 0.25, [0.25, 0.15, 0.05]), W.esfera(c, 0.24, [-0.22, 0.14, 0.08]));
    g.position.set(x, 0, z); g.scale.setScalar(s || 1);
    return g;
  };
  /** Flores con InstancedMesh (muchas, livianas). */
  W.flores = function (esc, n, radio, excluir) {
    var tallo = new T.InstancedMesh(W.geo.cil(6), W.mat('#3BB273'), n);
    var flor = new T.InstancedMesh(W.geo.esfera(10), W.matPropio('#FFFFFF', { r: 0.5 }), n);
    var cols = ['#FFD23F', '#FF8FB1', '#FFFFFF', '#C29BF5', '#EF476F', '#FFB17A'];
    var m = new T.Matrix4(), q = new T.Quaternion(), c = new T.Color();
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, r = (excluir || 1.5) + Math.random() * ((radio || 6) - (excluir || 1.5));
      var x = Math.cos(a) * r, z = Math.sin(a) * r, h = 0.1 + Math.random() * 0.12;
      m.compose(new T.Vector3(x, h / 2, z), q, new T.Vector3(0.012, h, 0.012)); tallo.setMatrixAt(i, m);
      m.compose(new T.Vector3(x, h, z), q, new T.Vector3(0.05, 0.04, 0.05)); flor.setMatrixAt(i, m);
      flor.setColorAt(i, c.set(cols[i % cols.length]));
    }
    tallo.castShadow = false; flor.castShadow = false;
    esc.three.add(tallo, flor);
  };
  W.piedra = function (x, z, s) {
    var p = W.malla(new T.DodecahedronGeometry(0.3, 1), W.mat('#C9C1B6', { r: 0.9 }), [1, 0.55, 0.8], [x, 0.08, z]);
    p.scale.multiplyScalar(s || 1); p.rotation.y = x * 3;
    return p;
  };

  /* ---------------- Vida: mariposas y hojas ---------------- */
  W.mariposas = function (esc, n, radio) {
    var cols = ['#FFD23F', '#FF8FB1', '#8FD3FF', '#C29BF5'];
    for (var i = 0; i < (n || 3); i++) {
      (function (i) {
        var g = new T.Group();
        var mat = W.mat(cols[i % 4], { r: 0.4 });
        var ala1 = W.malla(new T.CircleGeometry(0.09, 12), mat, null, [0.08, 0, 0], false); ala1.material.side = T.DoubleSide;
        var ala2 = W.malla(new T.CircleGeometry(0.09, 12), mat, null, [-0.08, 0, 0], false);
        var p1 = new T.Group(), p2 = new T.Group(); p1.add(ala1); p2.add(ala2);
        g.add(p1, p2, W.esfera('#3D2C4E', [0.02, 0.02, 0.07], [0, 0, 0]));
        esc.three.add(g);
        var f = Math.random() * 10, r = radio || 4;
        esc.al(function (t) {
          var u = t * 0.35 + f;
          g.position.set(Math.cos(u) * r * 0.8, 1 + Math.sin(u * 2.3) * 0.4, Math.sin(u * 1.3) * r * 0.6);
          g.rotation.y = -u;
          var a = Math.sin(t * 22 + f) * 1.1;
          p1.rotation.z = a; p2.rotation.z = -a;
          p1.rotation.x = p2.rotation.x = -Math.PI / 2;
        });
      })(i);
    }
  };
  W.hojas = function (esc, n, radio) {
    var mat = W.mat('#7BD36B', { r: 0.7 }); mat.side = T.DoubleSide;
    var mat2 = W.mat('#E9B44C', { r: 0.7 }); mat2.side = T.DoubleSide;
    for (var i = 0; i < (n || 6); i++) {
      (function (i) {
        var h = W.malla(new T.CircleGeometry(0.07, 8), i % 2 ? mat : mat2, [1, 1.8, 1], null, false);
        esc.three.add(h);
        var f = Math.random() * 20, r = radio || 5;
        esc.al(function (t) {
          var u = ((t * 0.12 + f / 20) % 1);
          h.position.set(Math.sin(f) * r * 0.7 + Math.sin(t + f) * 0.4, 5 - u * 5, Math.cos(f) * r * 0.5);
          h.rotation.set(t * 2 + f, t * 1.3, t);
        });
      })(i);
    }
  };

  /* ---------------- Casitas andinas (fondo) ---------------- */
  W.casa = function (x, z, s, pared, techo, rotY) {
    var g = new T.Group();
    var cuerpo = W.cajaRedonda(1.4, 1, 1.1, 0.06, pared || '#FFF3E0'); cuerpo.position.y = 0.5;
    g.add(cuerpo);
    // Techo de teja a dos aguas
    var tg = new T.CylinderGeometry(0.01, 1.05, 0.6, 4, 1); tg.rotateY(Math.PI / 4);
    var t = W.malla(tg, W.mat(techo || '#D9653B', { r: 0.7 }), [1.15, 1, 0.92], [0, 1.3, 0]);
    g.add(t);
    var puerta = W.cajaRedonda(0.3, 0.5, 0.05, 0.03, '#A8703F'); puerta.position.set(0.25, 0.25, 0.56);
    var ventana = W.cajaRedonda(0.3, 0.28, 0.05, 0.03, '#BDE7FF'); ventana.position.set(-0.3, 0.6, 0.56);
    var marco = W.cajaRedonda(0.36, 0.34, 0.03, 0.02, '#8A5A3C'); marco.position.set(-0.3, 0.6, 0.545);
    g.add(marco, ventana, puerta);
    g.add(W.esfera('#EF476F', 0.05, [-0.38, 0.44, 0.6]), W.esfera('#EF476F', 0.05, [-0.22, 0.44, 0.6]), W.esfera('#3BB273', [0.2, 0.05, 0.06], [-0.3, 0.42, 0.6]));
    g.position.set(x, 0, z); g.scale.setScalar(s || 1); g.rotation.y = rotY || 0;
    return g;
  };

  /* ---------------- Objetos cotidianos ---------------- */
  W.moneda = function () {
    var g = new T.Group();
    var m = W.malla(W.geo.cil(28), W.mat('#FFD23F', { r: 0.25, m: 0.55 }), [0.16, 0.035, 0.16]);
    var aro = W.malla(new T.TorusGeometry(0.16, 0.015, 8, 28), W.mat('#E8A010', { r: 0.3, m: 0.6 }), null, [0, 0.018, 0]);
    aro.rotation.x = Math.PI / 2;
    var estrella = W.esfera('#FFF1A8', [0.06, 0.02, 0.06], [0, 0.02, 0], { e: '#FFE680', ei: 0.4 });
    g.add(m, aro, estrella);
    return g;
  };
  W.canasta = function (color) {
    var g = new T.Group();
    var cesta = W.malla(new T.CylinderGeometry(0.5, 0.38, 0.4, 24, 1, true), W.mat(color || '#D6A15E', { r: 0.8 }), null, [0, 0.2, 0]);
    cesta.material.side = T.DoubleSide;
    var fondo = W.cil(color || '#C08A48', 0.38, 0.04, [0, 0.02, 0]);
    var asa = W.malla(new T.TorusGeometry(0.42, 0.035, 8, 24, Math.PI), W.mat('#A8703F'), null, [0, 0.4, 0]);
    var borde = W.malla(new T.TorusGeometry(0.5, 0.04, 8, 28), W.mat('#A8703F'), null, [0, 0.4, 0]); borde.rotation.x = Math.PI / 2;
    for (var i = 0; i < 3; i++) { var r = W.malla(new T.TorusGeometry(0.42 + i * 0.03, 0.012, 6, 28), W.mat('#B07A40'), null, [0, 0.1 + i * 0.1, 0]); r.rotation.x = Math.PI / 2; g.add(r); }
    g.add(cesta, fondo, asa, borde);
    return g;
  };
  /** Sprite de texto pequeño (solo para "Z" del sueño o números grandes). */
  W.sprite = function (texto, color, tam) {
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var x = c.getContext('2d');
    x.font = 'bold 96px Fredoka, Arial Rounded MT Bold, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.lineWidth = 10; x.strokeStyle = '#3D2C4E'; x.strokeText(texto, 64, 68);
    x.fillStyle = color || '#FFFFFF'; x.fillText(texto, 64, 68);
    var tex = new T.CanvasTexture(c); tex.encoding = T.sRGBEncoding;
    var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    s.scale.setScalar(tam || 0.4);
    return s;
  };

  /** Parte un texto en líneas que quepan en "ancho" píxeles. */
  function partir(x, texto, ancho) {
    var pal = texto.split(' '), lineas = [], l = '';
    pal.forEach(function (p) { var prueba = l ? l + ' ' + p : p; if (x.measureText(prueba).width > ancho && l) { lineas.push(l); l = p; } else l = prueba; });
    if (l) lineas.push(l);
    return lineas;
  }
  function rectRedondo(x, a, b, w, h, r) {
    x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath();
  }
  var FUENTE = 'Fredoka, "Arial Rounded MT Bold", Arial, sans-serif';
  /**
   * Cinta con el área (pequeña) y el título divertido (grande), para los
   * botones del inicio. Devuelve un Sprite (siempre mira a la cámara).
   */
  W.etiqueta = function (area, titulo, color) {
    var c = document.createElement('canvas'), x = c.getContext('2d'), Wc = 512, Hc = 300;
    c.width = Wc; c.height = Hc;
    // El título entra completo en 2 líneas (si no cabe, la letra se achica)
    var tam = 58, lt;
    do { x.font = '700 ' + tam + 'px ' + FUENTE; lt = partir(x, titulo, Wc - 50); tam -= 4; } while (lt.length > 2 && tam > 30);
    tam += 4;
    var alto = 62 + lt.length * 62 + 26;
    var y0 = (Hc - alto) / 2;
    rectRedondo(x, 8, y0, Wc - 16, alto, 40);
    x.fillStyle = '#FFFFFF'; x.fill();
    x.lineWidth = 9; x.strokeStyle = color || '#3D2C4E'; x.stroke();
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '600 34px ' + FUENTE; x.fillStyle = color || '#3D2C4E';
    x.fillText(area, Wc / 2, y0 + 40);
    x.font = '700 ' + tam + 'px ' + FUENTE; x.lineWidth = 8; x.strokeStyle = '#3D2C4E'; x.lineJoin = 'round';
    lt.forEach(function (l, i) { var yy = y0 + 104 + i * 62; x.fillStyle = '#3D2C4E'; x.fillText(l, Wc / 2, yy + 3); x.fillStyle = color || '#FFD23F'; x.strokeText(l, Wc / 2, yy); x.fillText(l, Wc / 2, yy); });
    var tex = new T.CanvasTexture(c); tex.encoding = T.sRGBEncoding; tex.anisotropy = 4;
    // Con depthTest: lo que está delante (un visitante, Quindi) se ve encima de la cinta.
    // Antes (depthTest false) la cinta se dibujaba sobre todo y tapaba a los personajes.
    var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: true }));
    s.renderOrder = 5;
    s.scale.set(1.6, 1.6 * Hc / Wc, 1);
    s.userData.sinBrillo = true;
    return s;
  };
  /** Letrero de madera con un texto (por ejemplo "Mi plantita de Ana"). */
  W.letrero = function (texto) {
    var g = new T.Group();
    var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 512; c.height = 192;
    rectRedondo(x, 6, 6, 500, 180, 36); x.fillStyle = '#C98A4B'; x.fill(); x.lineWidth = 10; x.strokeStyle = '#6E4424'; x.stroke();
    x.strokeStyle = 'rgba(110,68,36,.35)'; x.lineWidth = 4; [60, 110, 150].forEach(function (yy) { x.beginPath(); x.moveTo(30, yy); x.lineTo(482, yy); x.stroke(); });
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 60px ' + FUENTE;
    var ls = partir(x, texto, 460).slice(0, 2);
    if (ls.length > 1) x.font = '700 50px ' + FUENTE;
    ls.forEach(function (l, i) { var yy = 96 + (i - (ls.length - 1) / 2) * 56; x.lineWidth = 8; x.strokeStyle = '#5A3518'; x.strokeText(l, 256, yy); x.fillStyle = '#FFF6DC'; x.fillText(l, 256, yy); });
    var tex = new T.CanvasTexture(c); tex.encoding = T.sRGBEncoding;
    var tabla = new T.Mesh(new T.PlaneGeometry(1.0, 0.375), new T.MeshStandardMaterial({ map: tex, roughness: 0.8, side: T.DoubleSide }));
    tabla.position.y = 0.62; tabla.castShadow = true;
    g.add(tabla, W.cil('#8A5A3C', 0.03, 0.62, [0, 0.31, -0.02]));
    return g;
  };

  /* ---------------- Mi plantita (6 etapas, 4 especies) ---------------- */
  /** especie: 0 maíz, 1 fréjol, 2 girasol, 3 papa · etapa: 0 semilla … 5 fruto */
  W.plantita = function (especie, etapa, conMaceta) {
    var g = new T.Group();
    if (conMaceta !== false) {
      var perfil = [new T.Vector2(0.16, 0), new T.Vector2(0.2, 0.02), new T.Vector2(0.24, 0.26), new T.Vector2(0.27, 0.3), new T.Vector2(0.27, 0.34), new T.Vector2(0.22, 0.34)];
      g.add(W.malla(new T.LatheGeometry(perfil, 28), W.mat('#D9653B', { r: 0.8 })));
      var tierra = W.cil('#6E4A30', 0.22, 0.03, [0, 0.31, 0], { r: 1 }); g.add(tierra);
    }
    var base = conMaceta === false ? 0 : 0.32, p = new T.Group(); p.position.y = base; g.add(p);
    if (etapa === 0) { p.add(W.esfera('#A0522D', [0.05, 0.035, 0.04], [0, 0.02, 0])); return g; }
    var alto = [0, 0.12, 0.28, 0.42, 0.5, 0.56][etapa];
    p.add(W.cil('#3BB273', 0.016, alto, [0, alto / 2, 0]));
    var hojas = etapa === 1 ? 1 : etapa === 2 ? 2 : 3;
    for (var i = 0; i < hojas; i++) {
      [-1, 1].forEach(function (s) {
        var h = W.esfera('#5BC26A', [0.09 + etapa * 0.012, 0.025, 0.045], [s * 0.07, alto * (0.3 + i * 0.25), 0], { r: 0.5 });
        h.rotation.z = s * 0.5; p.add(h);
      });
    }
    var top = new T.Vector3(0, alto, 0);
    if (etapa === 3) p.add(W.esfera('#7BD36B', [0.04, 0.06, 0.04], [0, alto + 0.03, 0]));
    if (etapa === 4) {
      var col = ['#FFD23F', '#FFFFFF', '#FFD23F', '#C29BF5'][especie];
      for (var k = 0; k < 6; k++) { var a = k / 6 * Math.PI * 2; p.add(W.esfera(col, [0.04, 0.02, 0.04], [Math.cos(a) * 0.05, alto + 0.02, Math.sin(a) * 0.05])); }
      p.add(W.esfera('#F08A3C', 0.03, [0, alto + 0.03, 0]));
    }
    if (etapa === 5) {
      if (especie === 0) { var mz = W.esfera('#FFD23F', [0.04, 0.11, 0.04], [0.06, alto * 0.6, 0.02]); mz.rotation.z = -0.3; p.add(mz, W.esfera('#9BD36B', [0.05, 0.12, 0.03], [0.08, alto * 0.58, 0.01])); }
      else if (especie === 1) { [-1, 1].forEach(function (s) { var v = W.esfera('#5BC26A', [0.025, 0.1, 0.02], [s * 0.07, alto * 0.55, 0.03]); v.rotation.z = s * 0.3; p.add(v); }); }
      else if (especie === 2) { for (var j = 0; j < 10; j++) { var b = j / 10 * Math.PI * 2; p.add(W.esfera('#FFD23F', [0.05, 0.025, 0.03], [Math.cos(b) * 0.1, alto + Math.sin(b) * 0.1, 0.02])); } p.add(W.esfera('#8A5A3C', [0.07, 0.07, 0.03], [0, alto, 0.03])); }
      else { p.add(W.esfera('#D9A47A', [0.06, 0.045, 0.05], [-0.07, 0.03, 0.05]), W.esfera('#D9A47A', [0.05, 0.04, 0.045], [0.07, 0.03, 0.06]), W.esfera('#FFFFFF', 0.03, [0, alto + 0.02, 0])); }
    }
    return g;
  };

  /* ---------------- Estrellas (noche) ---------------- */
  W.estrellas = function (esc) {
    var n = 260, pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, b = Math.random() * 1.2 + 0.15, r = 150;
      pos[i * 3] = Math.cos(a) * Math.cos(b) * r; pos[i * 3 + 1] = Math.sin(b) * r; pos[i * 3 + 2] = Math.sin(a) * Math.cos(b) * r;
    }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
    var m = new T.PointsMaterial({ color: '#FFF6C9', size: 1.6, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false });
    var p = new T.Points(g, m); esc.three.add(p);
    esc.al(function (t) { if (m.userData.obj != null) m.opacity += (m.userData.obj - m.opacity) * 0.02; m.size = 1.4 + Math.sin(t * 2) * 0.2; });
    return m;
  };

  /** Anillo dorado en el suelo que late (indica "tócame"). */
  W.anilloGuia = function (esc, radio) {
    var m = new T.MeshBasicMaterial({ color: '#FFD23F', transparent: true, opacity: 0.5, depthWrite: false });
    var a = new T.Mesh(new T.RingGeometry(radio * 0.85, radio, 40), m);
    a.rotation.x = -Math.PI / 2; a.position.y = 0.02;
    esc.al(function (t) { var k = (Math.sin(t * 3) + 1) / 2; a.scale.setScalar(1 + k * 0.12); m.opacity = 0.25 + k * 0.4; });
    return a;
  };
})();
