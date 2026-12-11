/* =========================================================
   3d/personajes3d.js — Personajes 3D estilo película animada:
   formas redondeadas, OJOS GRANDES con iris y dos brillos,
   mejillas rosadas, respiración, parpadeo natural, boca que
   se mueve al hablar, expresiones (feliz, sorpresa, pensativo,
   celebra, triste), saltos con "squash & stretch", bailes y
   todos los movimientos de las pausas activas.
   Todos miran hacia +Z (hacia la cámara) por defecto.
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, W = PW.W3, G = W.geo;
  var P = PW.P3 = {};

  /* =========================================================
     ACTOR: base común de todos los personajes
     ========================================================= */
  function Actor(nombre) {
    this.nombre = nombre;
    this.grupo = new T.Group();       // posición/rotación en la escena
    this.salto = new T.Group();       // saltos y rebotes
    this.cuerpo = new T.Group();      // respiración y balanceo
    this.grupo.add(this.salto); this.salto.add(this.cuerpo);
    this.mats = []; this.ojos = []; this.cejas = []; this.boca = {};
    this.exp = 'feliz'; this.habla = false; this.accion = null; this.vel = 1;
    this.brillo = 1; this.brilloObj = 1; this.glow = 0; this.glowObj = 0; this.glowPrev = -1;
    this.fase = Math.random() * 10; this.proxParpadeo = 1 + Math.random() * 3; this.parp = 0;
    this.tSalto = -1; this.distFoco = 1.9; this.alturaFoco = 0.8;
    this.grupo.userData.actor = this;
    var self = this;
    this.grupo.traverseVisible = this.grupo.traverseVisible;
    this._upd = function (t, dt) { self.actualizar(t, dt); };
  }
  P.Actor = Actor;

  Actor.prototype.m = function (color, o) {
    var m = W.matPropio(color, o);
    m.userData.base = new T.Color(color);
    this.mats.push(m);
    return m;
  };
  /** Agrega una malla propia del personaje. */
  Actor.prototype.parte = function (geo, color, esc, pos, padre, o) {
    var mesh = W.malla(geo, this.m(color, o), esc, pos, !(o && o.sinSombra));
    mesh.userData.matPropio = true;
    (padre || this.cuerpo).add(mesh);
    return mesh;
  };
  Actor.prototype.esf = function (color, r, pos, padre, o) { return this.parte(G.esfera(o && o.d), color, typeof r === 'number' ? [r, r, r] : r, pos, padre, o); };
  Actor.prototype.cap = function (color, ancho, alto, pos, padre, o) { return this.parte(G.capsula(), color, [ancho, alto / 2, ancho], pos, padre, o); };

  /** Ojo grande: esclerótica, iris, pupila y dos brillos. */
  Actor.prototype.ojo = function (padre, x, y, z, r, iris, rotY) {
    var g = new T.Group(); g.position.set(x, y, z); g.rotation.y = rotY || 0;
    var e = this.esf('#FFFFFF', [r, r * 1.12, r * 0.75], [0, 0, 0], g, { r: 0.18, sinSombra: true });
    e.castShadow = false;
    this.esf(iris || '#6B4226', [r * 0.66, r * 0.72, r * 0.32], [0, -r * 0.06, r * 0.58], g, { r: 0.25, sinSombra: true });
    this.esf('#120A1C', [r * 0.36, r * 0.4, r * 0.2], [0, -r * 0.06, r * 0.74], g, { r: 0.1, sinSombra: true });
    var bmat = new T.MeshBasicMaterial({ color: '#FFFFFF' });
    var b1 = W.malla(G.esfera(12), bmat, r * 0.2, [-r * 0.22, r * 0.26, r * 0.82], false);
    var b2 = W.malla(G.esfera(10), bmat, r * 0.09, [r * 0.22, -r * 0.24, r * 0.84], false);
    b1.userData.sinBrillo = b2.userData.sinBrillo = true;
    g.add(b1, b2);
    padre.add(g);
    g.userData.base = { y: g.scale.y };
    this.ojos.push(g);
    return g;
  };

  /**
   * Cabeza con cara completa.
   * o: { iris, sinBoca, sinNariz, sinMejillas, orejas, ojoEsc, cejas }
   */
  Actor.prototype.cabeza = function (R, piel, pos, o) {
    o = o || {};
    var h = new T.Group(); h.position.set(pos[0], pos[1], pos[2]);
    this.cuerpo.add(h);
    this.cabezaG = h; this.R = R;
    this.esf(piel, R, [0, 0, 0], h, { r: 0.5 });
    if (o.orejas !== false) {
      this.esf(piel, R * 0.22, [R * 0.97, -R * 0.05, 0], h); this.esf(piel, R * 0.22, [-R * 0.97, -R * 0.05, 0], h);
    }
    if (!o.sinMejillas) {
      var mj = { r: 0.6, t: 0.6 };
      this.esf('#FF8FB1', [R * 0.2, R * 0.12, R * 0.06], [R * 0.56, -R * 0.24, R * 0.8], h, mj);
      this.esf('#FF8FB1', [R * 0.2, R * 0.12, R * 0.06], [-R * 0.56, -R * 0.24, R * 0.8], h, mj);
    }
    if (!o.sinNariz) this.esf(o.colorNariz || piel, R * 0.1, [0, -R * 0.1, R * 0.99], h, { r: 0.4 });
    var er = R * 0.24 * (o.ojoEsc || 1), sep = R * 0.38, oy = R * 0.06;
    this.ojo(h, -sep, oy, R * 0.8, er, o.iris, -0.32);
    this.ojo(h, sep, oy, R * 0.8, er, o.iris, 0.32);
    // Cejas
    var cc = o.cejas || '#3A2620';
    [-1, 1].forEach(function (s) {
      var c = this.cap(cc, R * 0.055, R * 0.26, [s * sep, oy + er * 1.35, R * 0.86], h, { sinSombra: true });
      c.rotation.z = Math.PI / 2; c.userData.s = s; c.userData.y0 = c.position.y;
      this.cejas.push(c);
    }, this);
    if (!o.sinBoca) this.crearBoca(h, R);
    return h;
  };

  /** Boca con varias formas (se muestra una según la expresión o al hablar). */
  Actor.prototype.crearBoca = function (h, R) {
    var b = new T.Group(); b.position.set(0, -R * 0.42, R * 0.88); b.rotation.x = 0.35;
    h.add(b);
    var rojo = '#8E2F4F';
    var sonrisa = this.parte(new T.TorusGeometry(R * 0.2, R * 0.04, 8, 20, Math.PI), rojo, null, [0, R * 0.08, 0], b, { sinSombra: true });
    sonrisa.rotation.z = Math.PI;
    var triste = this.parte(new T.TorusGeometry(R * 0.14, R * 0.035, 8, 16, Math.PI), rojo, null, [0, -R * 0.06, 0], b, { sinSombra: true });
    var abierta = new T.Group(); b.add(abierta);
    this.esf('#7A1E3C', [R * 0.17, R * 0.15, R * 0.07], [0, 0, 0], abierta, { sinSombra: true });
    this.esf('#FF8FA8', [R * 0.1, R * 0.06, R * 0.06], [0, -R * 0.07, R * 0.02], abierta, { sinSombra: true });
    var chica = this.cap(rojo, R * 0.05, R * 0.16, [0, 0, 0], b, { sinSombra: true }); chica.rotation.z = Math.PI / 2 - 0.2;
    this.boca = { g: b, sonrisa: sonrisa, triste: triste, abierta: abierta, chica: chica };
    this.aplicarBoca();
  };

  Actor.prototype.aplicarBoca = function () {
    var b = this.boca; if (!b.g) return;
    var e = this.exp, h = this.habla;
    b.sonrisa.visible = !h && (e === 'feliz');
    b.triste.visible = !h && (e === 'triste' || e === 'enojo');
    b.chica.visible = !h && e === 'pensativo';
    b.abierta.visible = h || e === 'sorpresa' || e === 'celebra' || e === 'miedo';
  };

  /** Cambia la expresión: feliz, sorpresa, pensativo, celebra, triste, dormido. */
  Actor.prototype.expresion = function (e) { this.exp = e; this.aplicarBoca(); return this; };
  Actor.prototype.hablando = function (si) { this.habla = !!si; this.aplicarBoca(); if (si) this.rebote(); };
  /** Se ilumina con una luz suave (quien habla). */
  Actor.prototype.iluminar = function (si) {
    this.glowObj = si ? 0.22 : 0;
    var esc = PW.M3.escena();
    if (esc && esc.luzFoco) {
      if (si) { esc.luzFoco.userData.sigue = this; esc.luzFoco.intensity = 1.2; }
      else if (esc.luzFoco.userData.sigue === this) { esc.luzFoco.intensity = 0; esc.luzFoco.userData.sigue = null; }
    }
  };
  /** Se atenúa un poco (cuando habla otro). */
  Actor.prototype.atenuar = function (si) { this.brilloObj = si ? 0.62 : 1; };

  /** Punto de la cabeza en el mundo (para enfocar la cámara). */
  Actor.prototype.puntoFoco = function () {
    var v = new T.Vector3();
    if (this.cabezaG) this.cabezaG.getWorldPosition(v); else { this.grupo.getWorldPosition(v); v.y += this.alturaFoco; }
    return v;
  };

  /* ---------------- Movimientos ---------------- */
  /** Salto con aplastar y estirar. */
  Actor.prototype.saltar = function (alto) { this.tSalto = 0; this.altoSalto = alto || 0.35; return this; };
  /** Rebotito pequeño (al empezar a hablar). */
  Actor.prototype.rebote = function () { if (this.tSalto < 0) { this.tSalto = 0; this.altoSalto = 0.08; } };
  /** Celebración: salta dos veces con los brazos arriba. */
  Actor.prototype.celebrar = function () {
    var self = this, prev = this.exp, accPrev = this.accion;
    this.expresion('celebra'); this.accion = 'celebrar'; this.saltar(0.4);
    setTimeout(function () { self.saltar(0.3); }, 650);
    setTimeout(function () { self.accion = accPrev === 'celebrar' ? null : accPrev; self.expresion(prev === 'celebra' ? 'feliz' : prev); }, 1700);
  };
  /** Acción continua: null, 'sacudir-brazos', 'sacudir-piernas', 'marchar', 'estirar', 'viento', 'girar',
   *  'saltar', 'aplaudir', 'brazos', 'bailar', 'caminar', 'dar', 'abrazar', 'empujar', 'esconder', 'senalar', 'esperar' */
  Actor.prototype.hacer = function (accion, vel) { this.accion = accion; this.vel = vel || 1; if (accion !== 'girar') this.salto.rotation.y = 0; return this; };

  /** Camina hasta una posición (local del padre). */
  Actor.prototype.caminarA = function (destino, dur) {
    var self = this, p0 = this.grupo.position.clone(), prev = this.accion;
    var d = destino.clone ? destino.clone() : new T.Vector3(destino[0], destino[1], destino[2]);
    var ang = Math.atan2(d.x - p0.x, d.z - p0.z), r0 = this.grupo.rotation.y;
    this.hacer('caminar', 1.3);
    return PW.M3.animar(dur || 1.5, function (k) {
      self.grupo.position.lerpVectors(p0, d, k);
      self.grupo.rotation.y = r0 + (ang - r0) * Math.min(1, k * 4);
    }, 'lineal').then(function () { self.hacer(prev === 'caminar' ? null : prev); });
  };
  /** Gira para mirar un punto (en el plano). */
  Actor.prototype.mirarA = function (x, z, dur) {
    var self = this, r0 = this.grupo.rotation.y, p = this.grupo.position;
    var r1 = Math.atan2(x - p.x, z - p.z);
    while (r1 - r0 > Math.PI) r1 -= Math.PI * 2; while (r1 - r0 < -Math.PI) r1 += Math.PI * 2;
    return PW.M3.animar(dur || 0.4, function (k) { self.grupo.rotation.y = r0 + (r1 - r0) * k; });
  };

  /* ---------------- Actualización por cuadro ---------------- */
  Actor.prototype.actualizar = function (t, dt) {
    var f = this.fase, v = this.vel || 1;
    // Respiración y balanceo suave (aunque esté quieto)
    var resp = Math.sin(t * 2.1 + f);
    this.cuerpo.scale.set(1 - resp * 0.008, 1 + resp * 0.016, 1 - resp * 0.008);
    this.cuerpo.rotation.z = Math.sin(t * 0.8 + f) * 0.025;
    this.cuerpo.rotation.x = 0;
    this.cuerpo.position.y = 0;
    // Parpadeo natural
    this.proxParpadeo -= dt;
    if (this.proxParpadeo <= 0) { this.parp = 0.16; this.proxParpadeo = 2.5 + Math.random() * 3.5; }
    var cerrado = 1;
    if (this.parp > 0) { this.parp -= dt; cerrado = 0.1 + Math.abs(this.parp - 0.08) / 0.08 * 0.9; }
    var ojoY = this.exp === 'celebra' ? 0.38 : (this.exp === 'sorpresa' || this.exp === 'miedo') ? 1.15 : this.exp === 'triste' ? 0.85 : this.exp === 'enojo' ? 0.75 : this.exp === 'dormido' ? 0.06 : 1;
    var ojoE = this.exp === 'sorpresa' ? 1.12 : 1;
    for (var i = 0; i < this.ojos.length; i++) {
      var o = this.ojos[i];
      o.scale.set(ojoE, ojoY * Math.min(1, cerrado), ojoE);
      o.rotation.x = this.exp === 'pensativo' ? -0.25 : 0;
    }
    // Cejas según la expresión
    for (var c = 0; c < this.cejas.length; c++) {
      var ce = this.cejas[c], s = ce.userData.s, R = this.R || 0.2;
      var dy = (this.exp === 'sorpresa' || this.exp === 'miedo') ? R * 0.12 : this.exp === 'celebra' ? R * 0.07 : this.exp === 'pensativo' ? (s > 0 ? R * 0.12 : 0) : this.exp === 'enojo' ? -R * 0.05 : 0;
      ce.position.y = ce.userData.y0 + dy;
      ce.rotation.z = Math.PI / 2 + ((this.exp === 'triste' || this.exp === 'miedo') ? -s * 0.35 : this.exp === 'enojo' ? s * 0.45 : this.exp === 'pensativo' && s > 0 ? -0.2 : 0);
    }
    // Hablar: la boca se abre y se cierra, la cabeza acompaña
    if (this.habla && this.boca.abierta) {
      var a = Math.abs(Math.sin(t * 13 + f)) * 0.8 + 0.25;
      this.boca.abierta.scale.set(1, a, 1);
    } else if (this.boca.abierta) this.boca.abierta.scale.set(this.exp === 'miedo' ? 0.7 : 1, this.exp === 'celebra' ? 1.25 : this.exp === 'miedo' ? 0.6 + Math.abs(Math.sin(t * 20)) * 0.2 : 1, 1);
    if (this.exp === 'miedo') this.cuerpo.position.x = Math.sin(t * 40) * 0.006; else this.cuerpo.position.x = 0;
    if (this.cabezaG) {
      this.cabezaG.rotation.z = this.exp === 'pensativo' ? 0.18 : Math.sin(t * 1.1 + f) * 0.04;
      this.cabezaG.rotation.x = this.habla ? Math.sin(t * 7) * 0.05 : 0;
    }
    // Salto (aplastar y estirar)
    if (this.tSalto >= 0) {
      this.tSalto += dt * (v > 1 ? v : 1);
      var k = this.tSalto / 0.62, h = this.altoSalto;
      if (k < 0.2) { var q = k / 0.2; this.salto.scale.set(1 + q * 0.12, 1 - q * 0.16, 1 + q * 0.12); this.salto.position.y = 0; }
      else if (k < 0.8) { var u = (k - 0.2) / 0.6; this.salto.position.y = Math.sin(u * Math.PI) * h; var st = Math.sin(u * Math.PI) * 0.1; this.salto.scale.set(1 - st * 0.6, 1 + st, 1 - st * 0.6); }
      else if (k < 1) { var w = (k - 0.8) / 0.2; this.salto.position.y = 0; var sq = Math.sin(w * Math.PI) * 0.12; this.salto.scale.set(1 + sq, 1 - sq, 1 + sq); }
      else { this.tSalto = -1; this.salto.position.y = 0; this.salto.scale.set(1, 1, 1); }
    }
    this.pose(t, dt);
    // Brillo (atenuar / iluminar)
    this.brillo += (this.brilloObj - this.brillo) * Math.min(1, dt * 5);
    this.glow += (this.glowObj - this.glow) * Math.min(1, dt * 5);
    if (Math.abs(this.brillo - (this._b || 0)) > 0.003 || Math.abs(this.glow - this.glowPrev) > 0.003) {
      this._b = this.brillo; this.glowPrev = this.glow;
      for (var m = 0; m < this.mats.length; m++) {
        var mt = this.mats[m];
        if (mt.userData.base) mt.color.copy(mt.userData.base).multiplyScalar(this.brillo);
        if (mt.emissive && !mt.userData.emisivoPropio) mt.emissive.setRGB(1, 0.85, 0.6).multiplyScalar(this.glow);
      }
    }
    if (this.extra) this.extra(t, dt);
  };

  /** Brazos y piernas según la acción. */
  Actor.prototype.pose = function (t, dt) {
    var A = this.brazos, L = this.piernas;
    if (!A) return;
    var v = this.vel || 1, f = this.fase, ac = this.accion;
    var bz = [0.14, 0.14], bx = [0, 0], pz = [0, 0], px = [0, 0];
    var sw = Math.sin(t * 1.3 + f) * 0.05;
    if (this.habla && !ac) { bz[1] = 0.35 + Math.sin(t * 5) * 0.2; bx[1] = -0.5; }
    var punta = 0; // ponerse de puntitas (árbol)
    switch (ac) {
      case 'sacudir-brazos': bz = [1.1 + Math.sin(t * 18 * v) * 0.8, 1.1 + Math.sin(t * 18 * v + 1.5) * 0.8]; bx = [Math.sin(t * 22 * v) * 0.5, Math.cos(t * 22 * v) * 0.5]; this.cuerpo.position.y = Math.abs(Math.sin(t * 9 * v)) * 0.03; this.cuerpo.rotation.z = Math.sin(t * 9 * v) * 0.08; break;
      case 'sacudir-piernas':
        // una pierna arriba sacudiéndose, luego la otra
        var lado = Math.sin(t * 1.6) > 0 ? 0 : 1, sac = Math.sin(t * 28 * v) * 0.28;
        px = lado === 0 ? [-0.75 + sac, 0] : [0, -0.75 + sac]; pz = [0.08, 0.08]; bz = [0.9, 0.9];
        this.cuerpo.rotation.z = (lado === 0 ? 1 : -1) * 0.06; this.cuerpo.position.y = 0.02; break;
      case 'marchar': case 'caminar':
        var w = Math.sin(t * (ac === 'caminar' ? 9 : 6) * v), amp = ac === 'caminar' ? 0.5 : 1.35;
        px = [-Math.max(0, w) * amp, -Math.max(0, -w) * amp]; bx = [w * (ac === 'caminar' ? 0.6 : 1.1), -w * (ac === 'caminar' ? 0.6 : 1.1)];
        this.cuerpo.position.y = Math.abs(w) * (ac === 'caminar' ? 0.03 : 0.07); break;
      case 'estirar': var e = (Math.sin(t * 1.6 * v) + 1) / 2; bz = [0.3 + e * 2.6, 0.3 + e * 2.6]; this.cuerpo.scale.y *= 1 + e * 0.06; break;
      case 'arbol': case 'arbol-alto':
        var al = ac === 'arbol-alto' ? 1 : 0.6;
        bz = [2.95, 2.95]; punta = 0.04 + al * 0.05 + Math.sin(t * 2) * 0.015;
        this.cuerpo.scale.y *= 1 + al * 0.08; this.cuerpo.rotation.z = Math.sin(t * 1.3) * 0.03; break;
      case 'respirar': var rp = (Math.sin(t * 1.4) + 1) / 2; bz = [0.25 + rp * 2.5, 0.25 + rp * 2.5]; this.cuerpo.scale.y *= 1 + rp * 0.04; break;
      case 'agachar-lento': var ag = (Math.sin(t * 1.2) + 1) / 2; this.cuerpo.scale.y *= 0.78 + ag * 0.12; this.cuerpo.rotation.x = 0.28 - ag * 0.1; bz = [0.35, 0.35]; bx = [-0.4, -0.4]; break;
      case 'viento': bz = [2.7, 2.7]; this.cuerpo.rotation.z = Math.sin(t * 1.6 * v) * 0.2; break;
      case 'girar': bz = [1.4, 1.4]; this.salto.rotation.y += dt * 3.2 * v * (this.reves ? -1 : 1); break;
      case 'saltar': if (this.tSalto < 0) this.saltar(0.3); bz = this.tSalto > 0.1 ? [2.4, 2.4] : [0.5, 0.5]; break;
      case 'celebrar': case 'brazos': bz = [2.5 + Math.sin(t * 10) * 0.25, 2.5 - Math.sin(t * 10) * 0.25]; break;
      case 'aplaudir': bx = [-1.25, -1.25]; bz = [Math.abs(Math.sin(t * 8)) * 0.5 - 0.15, Math.abs(Math.sin(t * 8)) * 0.5 - 0.15]; this.cuerpo.position.y = Math.abs(Math.sin(t * 4)) * 0.03; break;
      case 'bailar': bz = [1.2 + Math.sin(t * 6) * 0.8, 1.2 - Math.sin(t * 6) * 0.8]; this.cuerpo.rotation.z = Math.sin(t * 3) * 0.12; this.cuerpo.position.y = Math.abs(Math.sin(t * 6)) * 0.05; break;
      case 'dar': bx = [-0.2, -1.2]; bz = [0.15, 0.25]; break;
      case 'abrazar': bx = [-1.2, -1.2]; bz = [-0.5, -0.5]; this.cuerpo.rotation.x = 0.08; break;
      case 'empujar': var pu = Math.max(0, Math.sin(t * 5)); bx = [-1.3 * pu - 0.2, -1.3 * pu - 0.2]; this.cuerpo.rotation.x = 0.15 * pu; break;
      case 'esconder': bx = [-1.0, -1.0]; bz = [-0.3, -0.3]; this.cuerpo.scale.y *= 0.86; this.cuerpo.rotation.x = 0.25; break;
      case 'senalar': bx = [0, -1.5]; bz = [0.14, 0.4]; break;
      case 'esperar': bx = [0.25, 0.25]; bz = [0.05, 0.05]; this.cuerpo.rotation.z = Math.sin(t * 1.2) * 0.05; break;
      case 'agachar': this.cuerpo.scale.y *= 0.8 + Math.abs(Math.sin(t * 2)) * 0.15; bz = [0.6, 0.6]; break;
    }
    if (this.tSalto < 0) this.salto.position.y += (punta - this.salto.position.y) * Math.min(1, dt * 8);
    for (var i = 0; i < 2; i++) {
      var s = i === 0 ? -1 : 1;
      A[i].rotation.z = s * (bz[i] + sw);
      A[i].rotation.x = bx[i];
      if (L) { L[i].rotation.x = px[i]; L[i].rotation.z = s * pz[i]; }
    }
  };

  /** Agrega el personaje a la escena y lo registra para hablar. */
  Actor.prototype.en = function (esc, clave, x, y, z, rotY) {
    this.grupo.position.set(x || 0, y || 0, z || 0);
    this.grupo.rotation.y = rotY || 0;
    esc.three.add(this.grupo);
    esc.al(this._upd);
    if (clave) esc.actores[clave] = this;
    this.clave = clave;
    return this;
  };
  /** Objeto para la opción "ancla" de PW.voz.hablar: así voz.js anima a este personaje. */
  Actor.prototype.ancla = function (suave) {
    var self = this, k = suave === 'quieta' ? '_anclaQuieta' : suave ? '_anclaSuave' : '_ancla';
    if (!this[k]) this[k] = { actor: self, classList: { contains: function () { return true; }, toggle: function (c, si) { PW.M3.hablaActor(self, !!si, { suave: !!suave, quieta: suave === 'quieta' }); } } };
    return this[k];
  };

  /* =========================================================
     HUMANOS (niños y adultos)
     ========================================================= */
  /**
   * cfg: { nino, piel, iris, ropa, mangas, abajo: 'pantalon'|'vestido'|'falda', colorAbajo, piernas, zapatos,
   *        pelo, estilo, extras(actor) }
   */
  P.humano = function (nombre, cfg) {
    var a = new Actor(nombre), n = cfg.nino;
    var pierna = n ? 0.2 : 0.32, cad = pierna + 0.05, torso = n ? 0.28 : 0.4, R = n ? 0.22 : 0.19, ancho = n ? 0.27 : 0.3;
    a.R = R;
    // Piernas
    a.piernas = [-1, 1].map(function (s) {
      var g = new T.Group(); g.position.set(s * ancho * 0.24, cad, 0); a.cuerpo.add(g);
      a.cap(cfg.piernas || cfg.colorAbajo || '#4A6FA5', n ? 0.09 : 0.1, pierna, [0, -pierna / 2, 0], g);
      a.esf(cfg.zapatos || '#5A4A6E', [0.065, 0.05, 0.1], [0, -pierna + 0.01, 0.03], g, { r: 0.35 });
      return g;
    });
    // Torso
    if (cfg.abajo === 'vestido' || cfg.abajo === 'falda') {
      var top = cfg.abajo === 'vestido' ? torso : torso * 0.5;
      a.parte(new T.CylinderGeometry(ancho * 0.36, ancho * 0.62, top + 0.06, 28), cfg.abajo === 'vestido' ? cfg.ropa : cfg.colorAbajo, null, [0, cad + (top + 0.06) / 2 - 0.04, 0]);
      if (cfg.abajo === 'falda') a.cap(cfg.ropa, ancho * 0.85, torso * 0.65, [0, cad + torso * 0.62, 0]);
      else a.esf(cfg.ropa, [ancho * 0.4, 0.1, ancho * 0.32], [0, cad + torso, 0]);
    } else {
      a.cap(cfg.ropa, ancho, torso + 0.04, [0, cad + torso / 2, 0]);
    }
    // Brazos (pivote en el hombro)
    var hombro = cad + torso * 0.92, largo = n ? 0.2 : 0.3;
    a.brazos = [-1, 1].map(function (s) {
      var g = new T.Group(); g.position.set(s * ancho * 0.5, hombro, 0); a.cuerpo.add(g);
      a.cap(cfg.mangas || cfg.ropa, n ? 0.075 : 0.085, largo, [0, -largo / 2 + 0.02, 0], g);
      a.esf(cfg.manos || cfg.piel, n ? 0.05 : 0.055, [0, -largo - 0.02, 0], g);
      return g;
    });
    // Cabeza
    var cy = cad + torso + R * 0.82;
    a.cabeza(R, cfg.piel, [0, cy, 0], { iris: cfg.iris, cejas: cfg.cejas });
    a.alturaFoco = cy; a.distFoco = n ? 1.5 : 1.75;
    if (cfg.pelo) P.pelo(a, cfg.estilo, cfg.pelo, R);
    if (cfg.extras) cfg.extras(a, { cad: cad, torso: torso, R: R, ancho: ancho, cy: cy });
    return a;
  };

  /** Peinados y sombreros. */
  P.pelo = function (a, estilo, color, R) {
    var h = a.cabezaG;
    var gorro = new T.SphereGeometry(1, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.52);
    var casco = a.parte(gorro, color, [R * 1.06, R * 1.06, R * 1.06], [0, R * 0.02, -R * 0.03], h, { r: 0.7 });
    casco.rotation.x = -0.22;
    if (estilo === 'trenzas') { // dos colitas con lazos (Sofi)
      [-1, 1].forEach(function (s) {
        a.esf(color, R * 0.36, [s * R * 1.05, R * 0.05, -R * 0.15], h, { r: 0.7 });
        a.esf(color, R * 0.26, [s * R * 1.2, -R * 0.3, -R * 0.15], h, { r: 0.7 });
        a.esf('#FF8FB1', R * 0.14, [s * R * 0.95, R * 0.32, -R * 0.1], h, { r: 0.4 });
      });
    } else if (estilo === 'trenzasLargas') { // trenzas andinas (Rosita)
      [-1, 1].forEach(function (s) {
        for (var i = 0; i < 6; i++) a.esf(color, R * (0.2 - i * 0.012), [s * R * 0.72, -R * 0.35 - i * R * 0.3, -R * 0.45], h, { r: 0.7 });
        a.esf('#EF476F', R * 0.11, [s * R * 0.72, -R * 2.2, -R * 0.45], h, { r: 0.4 });
      });
      a.esf(color, [R * 0.9, R * 0.2, R * 0.4], [0, R * 0.62, R * 0.45], h, { r: 0.7 });
    } else if (estilo === 'corto') { // copete (Mateo)
      a.esf(color, [R * 0.3, R * 0.22, R * 0.3], [R * 0.15, R * 1.02, R * 0.25], h, { r: 0.7 }).rotation.z = -0.5;
      a.esf(color, [R * 0.9, R * 0.2, R * 0.35], [0, R * 0.7, R * 0.5], h, { r: 0.7 });
    } else if (estilo === 'coleta') { // coleta (mamá)
      for (var j = 0; j < 4; j++) a.esf(color, R * (0.3 - j * 0.04), [0, -R * 0.1 - j * R * 0.32, -R * 1.0], h, { r: 0.7 });
      a.esf(color, [R * 0.9, R * 0.2, R * 0.4], [0, R * 0.62, R * 0.48], h, { r: 0.7 });
    } else if (estilo === 'gorra') { // gorra del agente
      a.parte(gorro, '#1F78B4', [R * 1.1, R * 0.95, R * 1.1], [0, R * 0.12, 0], h, { r: 0.5 });
      var visera = a.parte(G.cil(24), '#0B4F6C', [R * 0.75, R * 0.06, R * 0.5], [0, R * 0.38, R * 0.75], h);
      visera.rotation.x = 0.25;
      a.esf('#FFD23F', [R * 0.16, R * 0.16, R * 0.06], [0, R * 0.68, R * 0.82], h, { r: 0.2, m: 0.6 });
    } else if (estilo === 'sombrero') { // sombrero de paño (Mama Juana)
      a.esf(color, R * 0.3, [0, R * 0.2, -R * 1.0], h, { r: 0.7 });
      a.parte(G.cil(28), '#8A5A3C', [R * 1.75, R * 0.07, R * 1.75], [0, R * 0.62, 0], h, { r: 0.8 });
      a.parte(G.cil(28), '#8A5A3C', [R * 0.85, R * 0.65, R * 0.85], [0, R * 0.95, 0], h, { r: 0.8 });
      a.parte(G.cil(28), '#EF476F', [R * 0.87, R * 0.14, R * 0.87], [0, R * 0.72, 0], h, { r: 0.5 });
    }
  };

  /* ---------------- Personajes del pueblito ---------------- */
  P.sofi = function () {
    return P.humano('sofi', { nino: true, piel: '#E9B585', ropa: '#FFD23F', abajo: 'vestido', piernas: '#E9B585', zapatos: '#F07FA6', pelo: '#4E342A', estilo: 'trenzas',
      extras: function (a, d) { a.esf('#FFFFFF', 0.035, [0, d.cad + d.torso * 0.55, d.ancho * 0.42]); } });
  };
  P.mateo = function () {
    return P.humano('mateo', { nino: true, piel: '#CF956A', ropa: '#3A8FC8', mangas: '#3A8FC8', abajo: 'pantalon', colorAbajo: '#2F4F7F', zapatos: '#3D2C4E', pelo: '#2A1A15', estilo: 'corto',
      extras: function (a, d) { // poncho rojo con franjas
        a.parte(new T.ConeGeometry(d.ancho * 0.72, d.torso * 0.85, 4), '#E63E5C', null, [0, d.cad + d.torso * 0.62, 0]).rotation.y = Math.PI / 4;
        a.parte(new T.TorusGeometry(d.ancho * 0.42, 0.012, 6, 24), '#FFD23F', null, [0, d.cad + d.torso * 0.45, 0]).rotation.x = Math.PI / 2;
      } });
  };
  P.rosita = function () {
    return P.humano('rosita', { piel: '#E9B585', ropa: '#FFFFFF', mangas: '#FFFFFF', abajo: 'falda', colorAbajo: '#E63E5C', piernas: '#E9B585', zapatos: '#3D2C4E', pelo: '#2A1A15', estilo: 'trenzasLargas',
      extras: function (a, d) { // delantal y collar de walcas
        var del = a.parte(G.caja(), '#FFF3F7', [d.ancho * 0.6, d.torso * 0.75, 0.02], [0, d.cad + d.torso * 0.35, d.ancho * 0.42]);
        del.rotation.x = -0.18;
        a.esf('#FF8FB1', [0.05, 0.035, 0.02], [0, d.cad + d.torso * 0.3, d.ancho * 0.47]);
        for (var i = -2; i <= 2; i++) a.esf('#FFD23F', 0.022, [i * 0.035, d.cad + d.torso * 0.9 - Math.abs(i) * 0.006, d.ancho * 0.36], null, { r: 0.2, m: 0.6 });
        a.esf('#FFD23F', 0.02, [0.18, d.cy - 0.03, 0.02], null, { r: 0.2, m: 0.6 }); a.esf('#FFD23F', 0.02, [-0.18, d.cy - 0.03, 0.02], null, { r: 0.2, m: 0.6 });
      } });
  };
  P.agente = function () {
    return P.humano('agente', { piel: '#F8D2B4', iris: '#2F6FA0', ropa: '#2C7FB8', mangas: '#2C7FB8', abajo: 'pantalon', colorAbajo: '#2F3550', zapatos: '#1E1A28', manos: '#FFFFFF', pelo: '#3A2620', estilo: 'gorra',
      extras: function (a, d) { // chaleco reflectivo y silbato
        a.cap('#D9F23A', d.ancho * 1.06, d.torso * 0.85, [0, d.cad + d.torso * 0.52, 0]);
        for (var i = 0; i < 2; i++) a.parte(new T.TorusGeometry(d.ancho * 0.54, 0.016, 6, 28), '#F2F5FA', null, [0, d.cad + d.torso * (0.35 + i * 0.25), 0], null, { r: 0.2, m: 0.5 }).rotation.x = Math.PI / 2;
        a.silbato = a.cap('#C9CEDA', 0.035, 0.07, [0.07, d.cad + d.torso * 0.95, d.ancho * 0.5], null, { m: 0.7, r: 0.25 });
        a.silbato.rotation.x = Math.PI / 2;
      } });
  };
  P.juana = function () {
    return P.humano('juana', { piel: '#CF956A', ropa: '#F99DBD', mangas: '#F99DBD', abajo: 'falda', colorAbajo: '#2F6FA0', piernas: '#CF956A', zapatos: '#3D2C4E', pelo: '#E3DEEA', estilo: 'sombrero', cejas: '#BFB6CC',
      extras: function (a, d) { // chalina morada y lentes
        a.parte(new T.ConeGeometry(d.ancho * 0.72, d.torso * 0.55, 24), '#8E5BD6', null, [0, d.cad + d.torso * 0.82, 0]);
        var h = a.cabezaG, R = d.R;
        [-1, 1].forEach(function (s) { a.parte(new T.TorusGeometry(R * 0.27, R * 0.03, 8, 24), '#9B5DE5', null, [s * R * 0.38, R * 0.06, R * 0.98], h, { r: 0.3 }); });
      } });
  };
  P.familiar = function (tipo) {
    if (tipo === 'papa') return P.humano('papa', { piel: '#E9B585', ropa: '#3BB273', abajo: 'pantalon', colorAbajo: '#3A5F9A', zapatos: '#6A4226', pelo: '#2A1A15', estilo: 'corto' });
    return P.humano('mama', { piel: '#F8D2B4', ropa: '#9B5DE5', abajo: 'pantalon', colorAbajo: '#3A5F9A', zapatos: '#E63E5C', pelo: '#4E342A', estilo: 'coleta' });
  };
  P.musico = function (color) { return P.humano('musico', { nino: true, piel: '#E9B585', ropa: color || '#3BB273', abajo: 'pantalon', colorAbajo: '#3D2C4E', zapatos: '#6A4226', pelo: '#2A1A15', estilo: 'corto' }); };

  /* =========================================================
     MICHI, el gatito naranja
     ========================================================= */
  P.michi = function () {
    var a = new Actor('michi'), nar = '#FFA040';
    a.esf(nar, [0.26, 0.24, 0.24], [0, 0.22, 0]);
    a.esf('#FFF3E0', [0.15, 0.16, 0.1], [0, 0.22, 0.16]);
    [-1, 1].forEach(function (s) { a.esf(nar, [0.08, 0.06, 0.12], [s * 0.12, 0.04, 0.14]); a.esf('#D4661C', [0.05, 0.02, 0.1], [s * 0.2, 0.3, 0.05]); });
    var h = a.cabeza(0.22, nar, [0, 0.55, 0.03], { iris: '#5EA83A', orejas: false, sinNariz: true, ojoEsc: 1.1, cejas: '#C85A1A' });
    [-1, 1].forEach(function (s) {
      var o = a.parte(G.cono(4), nar, [0.08, 0.14, 0.06], [s * 0.13, 0.19, 0], h); o.rotation.z = -s * 0.3;
      var oi = a.parte(G.cono(4), '#FFB8C8', [0.045, 0.09, 0.03], [s * 0.13, 0.18, 0.03], h); oi.rotation.z = -s * 0.3;
      for (var i = 0; i < 2; i++) { var b = a.parte(G.cil(6), '#3D2C4E', [0.003, 0.16, 0.003], [s * 0.15, -0.07 - i * 0.03, 0.17], h, { sinSombra: true }); b.rotation.z = Math.PI / 2 + s * (0.1 - i * 0.2); }
    });
    a.esf('#FF7FA8', [0.03, 0.022, 0.02], [0, -0.05, 0.215], h);
    a.esf('#D4661C', [0.12, 0.025, 0.06], [0, 0.19, 0.1], h);
    // Cola que se mueve
    var cola = new T.Group(); cola.position.set(0, 0.1, -0.2); a.cuerpo.add(cola);
    var seg = [];
    for (var i = 0; i < 7; i++) seg.push(a.esf(i > 4 ? '#D4661C' : nar, 0.055 - i * 0.003, [0, i * 0.07, -i * 0.02], cola));
    a.extra = function (t) { cola.rotation.z = Math.sin(t * 2.2) * 0.4; cola.rotation.x = -0.4 + Math.sin(t * 1.3) * 0.1; };
    a.alturaFoco = 0.55; a.distFoco = 1.3;
    return a;
  };

  /* =========================================================
     QUINDI, el quinde (colibrí) guía
     ========================================================= */
  P.quindi = function () {
    var a = new Actor('quindi');
    a.esQuindi = true;
    var verde = '#22B87A';
    // Iridiscencia en el cuerpo y la garganta
    var iris = new T.MeshPhysicalMaterial({ color: '#2FD69A', roughness: 0.28, metalness: 0.15, iridescence: 1, iridescenceIOR: 1.35, iridescenceThicknessRange: [200, 700], clearcoat: 0.6 });
    iris.userData.base = new T.Color('#2FD69A'); a.mats.push(iris);
    var gar = new T.MeshPhysicalMaterial({ color: '#36D8E6', roughness: 0.2, metalness: 0.35, iridescence: 1, iridescenceIOR: 1.5, iridescenceThicknessRange: [300, 900], clearcoat: 1 });
    gar.userData.base = new T.Color('#36D8E6'); a.mats.push(gar);
    var cuerpo = W.malla(G.esfera(), iris, [0.24, 0.22, 0.28], [0, 0, -0.05]); cuerpo.userData.matPropio = true; a.cuerpo.add(cuerpo);
    a.esf('#F3FFF8', [0.17, 0.15, 0.16], [0, -0.04, 0.09], null, { r: 0.6 });
    var garganta = W.malla(G.esfera(), gar, [0.15, 0.09, 0.1], [0, 0.1, 0.12]); garganta.userData.matPropio = true; a.cuerpo.add(garganta);
    // Cabeza grande y tierna
    var h = a.cabeza(0.24, verde, [0, 0.27, 0.08], { iris: '#1B2A44', sinBoca: true, sinNariz: true, orejas: false, ojoEsc: 1.25, cejas: '#0E5A40' });
    h.children[0].material = iris; // cabeza con el mismo brillo iridiscente
    a.esf('#8CF5C4', [0.12, 0.05, 0.08], [-0.05, 0.2, 0.06], h, { r: 0.4 });
    // Copete
    for (var c = 0; c < 3; c++) { var cp = a.esf(verde, [0.035, 0.1, 0.035], [-0.02 + c * 0.03, 0.25, -0.05 - c * 0.04], h); cp.rotation.x = -0.6 - c * 0.2; }
    // Pico largo: superior fijo, inferior se abre al hablar
    // Pico largo, recto y GRUESO (un solo pico, no dos rayitas: antes parecían bigotes de gato)
    var picoS = a.parte(G.cono(16), '#4A3B5C', [0.05, 0.44, 0.045], [0, -0.03, 0.43], h, { r: 0.35 }); picoS.rotation.x = Math.PI / 2;
    var inf = new T.Group(); inf.position.set(0, -0.055, 0.2); h.add(inf);
    var picoI = a.parte(G.cono(16), '#3A2D4A', [0.036, 0.38, 0.03], [0, 0, 0.2], inf, { r: 0.35 }); picoI.rotation.x = Math.PI / 2;
    a.picoInf = inf;
    // Alas que aletean rápido (con una copia transparente como "desenfoque")
    a.alas = [-1, 1].map(function (s) {
      // Las alas salen de la espalda y se van hacia atrás (antes salían paradas a los lados de la cabeza y parecían orejas)
      var g = new T.Group(); g.position.set(s * 0.15, 0.03, -0.12); g.rotation.y = s * 0.6; a.cuerpo.add(g);
      var ala = a.esf('#A6EFCF', [0.34, 0.05, 0.14], [s * 0.3, 0.05, 0], g, { r: 0.35 });
      ala.rotation.z = s * 0.35;
      var borroso = new T.Mesh(G.esfera(), new T.MeshBasicMaterial({ color: '#D6FFF0', transparent: true, opacity: 0.25, depthWrite: false }));
      borroso.scale.set(0.34, 0.03, 0.16); borroso.position.set(s * 0.3, 0.05, 0); borroso.userData.sinBrillo = true;
      var gb = new T.Group(); gb.add(borroso); g.add(gb);
      g.userData.borroso = gb;
      return g;
    });
    // Cola en abanico
    for (var k = -1; k <= 1; k++) { var pl = a.esf('#14895F', [0.06, 0.02, 0.2], [k * 0.06, -0.1, -0.32], null, { r: 0.4 }); pl.rotation.set(0.5, k * 0.35, 0); }
    // Patitas (al posarse)
    a.patas = new T.Group(); a.cuerpo.add(a.patas);
    [-1, 1].forEach(function (s) { a.esf('#3D2C4E', [0.02, 0.05, 0.02], [s * 0.06, -0.22, 0.03], a.patas); });
    // Nido (solo durmiendo)
    a.nido = new T.Group(); a.grupo.add(a.nido);
    a.parte(new T.TorusGeometry(0.3, 0.12, 10, 24), '#9A6A44', null, [0, -0.28, 0], a.nido, { r: 0.95 }).rotation.x = Math.PI / 2;
    a.esf('#7A4E30', [0.3, 0.08, 0.3], [0, -0.32, 0], a.nido, { r: 1 });
    a.nido.visible = false;
    a.zzz = new T.Group(); a.grupo.add(a.zzz); a.zzz.visible = false;
    for (var z = 0; z < 3; z++) { var sp = W.sprite(z === 2 ? 'Z' : 'z', '#FFFFFF', 0.12 + z * 0.05); sp.position.set(0.25 + z * 0.12, 0.35 + z * 0.15, 0); a.zzz.add(sp); }
    a.alturaFoco = 0.3; a.distFoco = 1.2;

    /* --- Comportamiento --- */
    a.modo = 'flotar';          // flotar | frente | volando | dormir
    a.casa = new T.Vector3();   // dónde flota normalmente
    a.mirarCam = true;
    var cam = function () { return PW.M3.camara(); };
    var tmp = new T.Vector3(), adelante = new T.Vector3(), v2 = new T.Vector3();
    /* Esquinas posibles (en coordenadas de pantalla -1..1): abajo-izq, abajo-der, izq, der */
    var ESQUINAS = [[-0.8, -0.6], [0.8, -0.55], [-0.82, 0.12], [0.82, 0.12]];
    a.esquina = 0; a.tEsquina = 0; a.escalaCasa = null;
    function ajustarEsquinas() {
      var W_ = window.innerWidth, H_ = window.innerHeight, r = Math.min(140, H_ * 0.17, W_ * 0.26) * 0.55 + 14;
      var mx = Math.max(0.3, 1 - 2 * r / W_), my = Math.max(0.3, 1 - 2 * (r + 8) / H_);
      ESQUINAS[0][0] = ESQUINAS[2][0] = -mx; ESQUINAS[1][0] = ESQUINAS[3][0] = mx;
      ESQUINAS[0][1] = -my; ESQUINAS[1][1] = -my + 2 * 70 / H_; // un poco más arriba: ahí está el botón del adulto
      ESQUINAS[2][1] = ESQUINAS[3][1] = W_ < H_ ? -0.05 : 0.12;
    }
    /** Lo que Quindi no debe tapar: opciones tocables, personajes y botones HTML. */
    /* Radio aproximado en píxeles de un objeto (para no tapar los grandes, como el hoyo) */
    var caja = new T.Box3(), esfera = new T.Sphere();
    function radioPantalla(o) {
      if (o.userData._radio == null) {
        caja.setFromObject(o); caja.getBoundingSphere(esfera);
        o.getWorldScale(v2); o.userData._radio = isFinite(esfera.radius) ? esfera.radius / Math.max(0.01, v2.x) : 0.3;
      }
      var c = cam(); o.getWorldPosition(v2); o.getWorldScale(tmp);
      var r = o.userData._radio * tmp.x, d = Math.max(0.5, v2.distanceTo(c.position));
      var px = r / (d * Math.tan(c.fov * Math.PI / 360)) * window.innerHeight / 2;
      return Math.max(60, Math.min(px * 0.85, window.innerHeight * 0.35));
    }
    function obstaculos() {
      var e = PW.M3.escena(), lista = [];
      if (!e) return lista;
      // También recuerda las opciones que ya fueron tocables y siguen a la vista (entre pasos)
      e._recuerda = e._recuerda || [];
      e.tocables.forEach(function (o) { if (e._recuerda.indexOf(o) < 0) e._recuerda.push(o); });
      e._recuerda.forEach(function (o) {
        if (o === a.grupo) return;
        var p = o, vis = true, enEscena = false;
        while (p && p !== a.grupo) { if (!p.visible) vis = false; if (p === e.three) enEscena = true; p = p.parent; }
        if (p === a.grupo || !vis || !enEscena) return;
        var s = PW.M3.aPantalla(o); lista.push([s.x, s.y, radioPantalla(o)]);
      });
      Object.keys(e.actores).forEach(function (k) {
        var ac = e.actores[k]; if (!ac || ac === a || !ac.grupo.visible || !ac.grupo.parent) return;
        var s1 = PW.M3.aPantalla(ac.puntoFoco()); lista.push([s1.x, s1.y, 60]);
        ac.grupo.getWorldPosition(v2); var s2 = PW.M3.aPantalla(v2); lista.push([s2.x, s2.y, 50]);
        lista.push([(s1.x + s2.x) / 2, (s1.y + s2.y) / 2, 50]);
      });
      if (e.evitar) e.evitar.forEach(function (o) { if (o.visible !== false) { var s = PW.M3.aPantalla(o); lista.push([s.x, s.y, radioPantalla(o)]); } });
      Array.prototype.forEach.call(document.querySelectorAll('#capa-ui > *, .btn-descansar.visible, #btn-adulto, #barra.visible .btn-barra, #candado.visible, #candado-globo.visible, #capa-entrada.visible .evitar-quindi, #capa-modal.visible .tarjeta'), function (el) {
        var r = el.getBoundingClientRect(); if (!r.width) return;
        lista.push([r.left + r.width / 2, r.top + r.height / 2, Math.max(r.width, r.height) / 2]);
      });
      return lista;
    }
    function puntaje(i, obs) {
      var W_ = window.innerWidth, H_ = window.innerHeight, x = (ESQUINAS[i][0] + 1) / 2 * W_, y = (1 - ESQUINAS[i][1]) / 2 * H_, m = 1e9;
      obs.forEach(function (o) { m = Math.min(m, Math.hypot(o[0] - x, o[1] - y) - o[2]); });
      return m;
    }
    /* Para pruebas: puntaje de cada esquina y la elegida */
    a._esquinas = function () { ajustarEsquinas(); var o = obstaculos(); return ESQUINAS.map(function (_, i) { return Math.round(puntaje(i, o)); }).concat([a.esquina]); };
    function elegirEsquina() {
      ajustarEsquinas();
      var obs = obstaculos(), actual = puntaje(a.esquina, obs), mejor = a.esquina, mp = actual;
      for (var i = 0; i < ESQUINAS.length; i++) { var p = puntaje(i, obs) - i * 4; if (p > mp) { mp = p; mejor = i; } }
      // solo cambia si de verdad mejora (no salta de un lado a otro)
      if (mejor !== a.esquina && (actual < 90 || mp > actual + 60)) a.esquina = mejor;
    }
    a.extra = function (t, dt) {
      // Aleteo rapidísimo
      var dorm = a.modo === 'dormir';
      a.alas.forEach(function (g, i) {
        var s = i === 0 ? -1 : 1;
        g.rotation.z = dorm ? -s * 0.9 : s * (0.12 + Math.sin(t * 48) * 0.6);
        g.rotation.x = dorm ? 0.2 : Math.sin(t * 48 + 1) * 0.25;
        g.userData.borroso.rotation.z = dorm ? 0 : -s * Math.sin(t * 48) * 1.4;
        g.userData.borroso.visible = !dorm;
      });
      // Brillo iridiscente que cambia de color
      gar.color.setHSL(0.48 + Math.sin(t * 0.8) * 0.08, 0.75, 0.55).multiplyScalar(a.brillo);
      // Pico que habla
      a.picoInf.rotation.x = a.habla ? 0.04 + Math.abs(Math.sin(t * 14)) * 0.16 : 0;   // abre poquito: se ve como un pico
      a.patas.visible = dorm;
      // Posición según el modo
      var g = a.grupo, c = cam();
      if (a.modo === 'flotar' || dorm) {
        tmp.copy(a.casa); if (!dorm) tmp.y += Math.sin(t * 2.2) * 0.08;
        g.position.lerp(tmp, Math.min(1, dt * 3));
      } else if (a.modo === 'frente' && c) {
        // Vuela al primer plano, pero a un COSTADO y pequeño: elige la esquina
        // de la pantalla más lejos de las opciones, personajes y botones.
        a.tEsquina -= dt;
        if (a.tEsquina <= 0) { a.tEsquina = 0.35; elegirEsquina(); }
        var ne = ESQUINAS[a.esquina], dist = 2.2;
        c.getWorldDirection(adelante);
        tmp.set(ne[0], ne[1], 0.5).unproject(c).sub(c.position).normalize();
        var cos = Math.max(0.3, tmp.dot(adelante));
        tmp.multiplyScalar(dist / cos).add(c.position);
        tmp.y += Math.sin(t * 2.4) * 0.02;
        if (g.parent) g.parent.worldToLocal(tmp);
        g.position.lerp(tmp, Math.min(1, dt * 5));
        // Tamaño en pantalla: ~17 % del alto (máx. 140 px)
        var altoVisible = 2 * dist * Math.tan(c.fov * Math.PI / 360);
        var px = Math.min(140, window.innerHeight * 0.17, window.innerWidth * 0.26);
        var esc = (px / window.innerHeight) * altoVisible / 0.8;
        var ee = g.scale.x + (esc - g.scale.x) * Math.min(1, dt * 6);
        g.scale.setScalar(ee);
      }
      if (a.modo !== 'frente' && a.escalaCasa != null) {
        var e2 = g.scale.x + (a.escalaCasa - g.scale.x) * Math.min(1, dt * 5);
        g.scale.setScalar(e2);
        if (Math.abs(e2 - a.escalaCasa) < 0.002) { g.scale.setScalar(a.escalaCasa); a.escalaCasa = null; }
      }
      if (a.mirarCam && c && !dorm) {
        tmp.copy(c.position); if (g.parent) g.parent.worldToLocal(tmp);
        var ang = Math.atan2(tmp.x - g.position.x, tmp.z - g.position.z) + (a.modo === 'frente' ? 0.5 : 0.45);
        var d = ang - g.rotation.y; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
        g.rotation.y += d * Math.min(1, dt * 4);
      }
      // Estela de chispas al volar
      if ((a.modo === 'volando' || a.modo === 'frente') && Math.random() < 0.3) { var s2 = PW.M3.aPantalla(g); PW.particulas.estela(s2.x, s2.y + 10); }
      // Voltereta al celebrar
      if (a.tVuelta >= 0) {
        a.tVuelta += dt; var k = Math.min(1, a.tVuelta / 0.85);
        a.salto.rotation.z = PW.M3.EASE.suave(k) * Math.PI * 2;
        if (k >= 1) { a.tVuelta = -1; a.salto.rotation.z = 0; }
      }
    };
    a.tVuelta = -1;
    a.celebrar = function () {
      a.expresion('celebra'); a.tVuelta = 0; PW.audio.tocar('chispa');
      var s = PW.M3.aPantalla(a.grupo); PW.particulas.chispas(s.x, s.y, 12);
      setTimeout(function () { if (a.exp === 'celebra') a.expresion('feliz'); }, 1500);
    };
    /** Pasa al primer plano (vuela hacia la cámara) o vuelve a su lugar. */
    a.primerPlano = function (si) {
      if (a.modo === 'dormir') return;
      if (si) {
        if (a.modo !== 'frente') {
          PW.audio.tocar('aleteo');
          a.escalaGuardada = a.escalaCasa != null ? a.escalaCasa : a.grupo.scale.x;
          a.escalaCasa = null; a.tEsquina = 0;
          ajustarEsquinas(); var obs = obstaculos(), mp = -1e9;
          for (var i = 0; i < ESQUINAS.length; i++) { var p = puntaje(i, obs) - i * 4; if (p > mp) { mp = p; a.esquina = i; } }
        }
        a.modo = 'frente';
      } else if (a.modo === 'frente') { a.modo = 'flotar'; a.escalaCasa = a.escalaGuardada || 1; }
    };
    /** Vuela a un punto (local de la escena) con un arco. */
    a.volarA = function (destino, dur) {
      var p0 = a.grupo.position.clone(), p1 = destino.clone(), alto = 0.6 + p0.distanceTo(p1) * 0.15;
      if (a.modo === 'frente') a.escalaCasa = a.escalaGuardada || 1;
      a.modo = 'volando'; PW.audio.tocar('aleteo');
      return PW.M3.animar(dur || 1.2, function (k) {
        a.grupo.position.lerpVectors(p0, p1, k);
        a.grupo.position.y += Math.sin(k * Math.PI) * alto;
      }, 'suave').then(function () { a.casa.copy(p1); if (a.modo === 'volando') a.modo = 'flotar'; });
    };
    a.dormir = function (si) {
      if (a.modo === 'frente') a.escalaCasa = a.escalaGuardada || 1;
      a.modo = si ? 'dormir' : 'flotar';
      a.nido.visible = si; a.zzz.visible = si;
      a.expresion(si ? 'dormido' : 'feliz');
    };
    var zt = 0;
    var extraBase = a.extra;
    a.extra = function (t, dt) {
      extraBase(t, dt);
      if (a.zzz.visible) { zt += dt; a.zzz.children.forEach(function (s, i) { var u = (zt * 0.5 + i / 3) % 1; s.position.y = 0.3 + u * 0.5; s.material.opacity = Math.sin(u * Math.PI); }); }
    };
    return a;
  };

  /* =========================================================
     CONEJO (para "salta como conejo")
     ========================================================= */
  P.conejo = function () {
    var a = new Actor('conejo'), b = '#F7F3FB';
    a.esf(b, [0.24, 0.26, 0.22], [0, 0.26, 0]);
    a.esf('#FFFFFF', 0.09, [0, 0.2, -0.22]);
    [-1, 1].forEach(function (s) { a.esf(b, [0.08, 0.05, 0.13], [s * 0.12, 0.04, 0.1]); });
    var h = a.cabeza(0.21, b, [0, 0.6, 0.04], { iris: '#3A8FC8', orejas: false, colorNariz: '#FF8FB1' });
    a.orejas = [-1, 1].map(function (s) {
      var g = new T.Group(); g.position.set(s * 0.09, 0.17, -0.02); h.add(g);
      a.esf(b, [0.055, 0.2, 0.04], [0, 0.18, 0], g); a.esf('#FFB8C8', [0.03, 0.15, 0.02], [0, 0.18, 0.02], g);
      return g;
    });
    a.extra = function (t) { a.orejas[0].rotation.z = 0.15 + Math.sin(t * 3) * 0.1; a.orejas[1].rotation.z = -0.15 - Math.sin(t * 3 + 1) * 0.1; };
    a.alturaFoco = 0.6; a.distFoco = 1.3;
    return a;
  };
})();
