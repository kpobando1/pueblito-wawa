/* =========================================================
   3d/animales3d.js — Los 14 visitantes del día en 3D
   (fauna del Ecuador), con ojos grandes, respiración,
   parpadeo y su propia voz. Llegan uno por día, en orden.
   ========================================================= */
(function () {
  'use strict';
  var T = THREE, W = PW.W3, G = W.geo, P = PW.P3;

  function pata(a, color, x, z, largo, grosor) {
    a.cap(color, grosor || 0.08, largo, [x, largo / 2, z]);
    a.esf(color, (grosor || 0.08) * 0.65, [x, 0.02, z + 0.02], null, { r: 0.7 });
  }

  var CREAR = {
    llama: function () {
      var a = new P.Actor('llama'), b = '#FBF6EE';
      [[-0.14, 0.22], [0.14, 0.22], [-0.14, -0.22], [0.14, -0.22]].forEach(function (p) { pata(a, b, p[0], p[1], 0.45, 0.085); });
      a.esf(b, [0.27, 0.22, 0.4], [0, 0.58, 0]);
      a.parte(G.caja(), '#E63E5C', [0.4, 0.04, 0.36], [0, 0.78, -0.02]);
      a.parte(G.caja(), '#FFD23F', [0.41, 0.045, 0.08], [0, 0.79, -0.02]);
      a.parte(G.caja(), '#3A8FC8', [0.41, 0.045, 0.04], [0, 0.79, 0.1]);
      a.esf(b, 0.08, [0, 0.62, -0.4]);
      var cuello = a.cap(b, 0.17, 0.5, [0, 0.95, 0.3]); cuello.rotation.x = 0.15;
      var h = a.cabeza(0.17, b, [0, 1.25, 0.38], { iris: '#4A2C1E', orejas: false, sinNariz: true });
      a.esf('#F3E8DC', [0.1, 0.07, 0.08], [0, -0.06, 0.13], h);
      [-1, 1].forEach(function (s) { var o = a.esf(b, [0.04, 0.12, 0.04], [s * 0.09, 0.2, -0.02], h); o.rotation.z = -s * 0.25; a.esf('#FF8FB1', 0.035, [s * 0.11, 0.32, -0.02], h); });
      a.alturaFoco = 1.25; a.distFoco = 1.6;
      return a;
    },
    cuy: function () {
      var a = new P.Actor('cuy');
      a.esf('#A0663D', [0.3, 0.22, 0.36], [0, 0.22, 0]);
      a.esf('#FFF3E0', [0.18, 0.15, 0.22], [0.1, 0.25, 0.12]);
      var h = a.cabeza(0.2, '#A0663D', [0, 0.3, 0.3], { iris: '#2A1A15', orejas: false, colorNariz: '#FF8FB1' });
      [-1, 1].forEach(function (s) { a.esf('#FFB8C8', [0.06, 0.05, 0.02], [s * 0.15, 0.15, -0.02], h); a.esf('#FFB8C8', [0.05, 0.03, 0.07], [s * 0.14, 0.02, 0.22]); });
      a.alturaFoco = 0.3; a.distFoco = 1.1;
      return a;
    },
    oso: function () {
      var a = new P.Actor('oso'), n = '#3E3550';
      a.esf(n, [0.32, 0.36, 0.3], [0, 0.36, 0]);
      a.esf('#6E6584', [0.18, 0.2, 0.1], [0, 0.36, 0.22]);
      [-1, 1].forEach(function (s) { a.esf(n, [0.11, 0.07, 0.15], [s * 0.17, 0.05, 0.18]); a.esf(n, [0.08, 0.15, 0.08], [s * 0.3, 0.42, 0.12]); });
      var h = a.cabeza(0.25, n, [0, 0.86, 0.04], { iris: '#4A2C1E', orejas: false, sinNariz: true, cejas: '#F6E3B4' });
      a.esf('#F6E3B4', [0.13, 0.1, 0.1], [0, -0.1, 0.2], h);
      a.esf('#1E1428', [0.05, 0.035, 0.03], [0, -0.06, 0.3], h);
      [-1, 1].forEach(function (s) {
        a.esf(n, 0.08, [s * 0.19, 0.2, -0.02], h); a.esf('#8A7FA6', 0.04, [s * 0.19, 0.2, 0.03], h);
        var ant = a.parte(new T.TorusGeometry(0.075, 0.018, 8, 20), '#F6E3B4', null, [s * 0.09, 0.02, 0.21], h); ant.rotation.y = s * 0.3;
      });
      a.alturaFoco = 0.86; a.distFoco = 1.5;
      return a;
    },
    condor: function () {
      var a = new P.Actor('condor'), n = '#2F2A40';
      [-1, 1].forEach(function (s) { a.cap('#8A7FA6', 0.05, 0.18, [s * 0.08, 0.09, 0]); });
      a.esf(n, [0.24, 0.24, 0.32], [0, 0.42, 0]);
      a.parte(new T.TorusGeometry(0.13, 0.06, 10, 20), '#FFFFFF', null, [0, 0.62, 0.05]).rotation.x = Math.PI / 2;
      var h = a.cabeza(0.15, '#C9A9A6', [0, 0.78, 0.08], { iris: '#7A2E2E', orejas: false, sinNariz: true, sinBoca: true });
      a.esf('#8C6A66', [0.04, 0.06, 0.06], [0, 0.15, 0.04], h);
      var pico = a.parte(G.cono(12), '#F2E6C9', [0.04, 0.12, 0.04], [0, -0.03, 0.17], h); pico.rotation.x = Math.PI / 2 + 0.4;
      a.alas = [-1, 1].map(function (s) {
        var g = new T.Group(); g.position.set(s * 0.18, 0.5, 0); a.cuerpo.add(g);
        a.esf(n, [0.5, 0.05, 0.22], [s * 0.45, 0, 0], g);
        a.esf('#FFFFFF', [0.3, 0.052, 0.08], [s * 0.55, 0.005, 0.1], g);
        return g;
      });
      // a.plegado (posado en el inicio): alas recogidas hacia atrás, para no tapar a los vecinos
      a.extra = function (t) { a.alas.forEach(function (g, i) { var s = i ? 1 : -1; g.rotation.z = s * (0.2 + Math.sin(t * (a.vuela ? 6 : 1.2)) * (a.vuela ? 0.5 : 0.1)); g.rotation.y = a.plegado && !a.vuela ? s * 1.25 : 0; }); };
      a.alturaFoco = 0.78; a.distFoco = 1.5;
      return a;
    },
    colibri: function () {
      var a = new P.Actor('colibri');
      a.esf('#A0663D', [0.2, 0.18, 0.26], [0, 0.6, -0.04]);
      a.esf('#E9A76A', [0.13, 0.12, 0.12], [0, 0.56, 0.07]);
      var h = a.cabeza(0.18, '#A0663D', [0, 0.82, 0.05], { iris: '#1B2A44', orejas: false, sinNariz: true, sinBoca: true });
      var pico = a.parte(G.cono(12), '#3D2C4E', [0.025, 0.36, 0.02], [0, -0.03, 0.33], h); pico.rotation.x = Math.PI / 2;
      a.alas = [-1, 1].map(function (s) { var g = new T.Group(); g.position.set(s * 0.12, 0.66, -0.05); a.cuerpo.add(g); a.esf('#E6D3B8', [0.28, 0.04, 0.12], [s * 0.26, 0, 0], g); return g; });
      a.extra = function (t) { a.alas.forEach(function (g, i) { var s = i ? 1 : -1; g.rotation.z = s * (0.3 + Math.sin(t * 46) * 0.8); }); a.salto.position.y = Math.sin(t * 2) * 0.05; };
      a.alturaFoco = 0.82; a.distFoco = 1.1;
      return a;
    },
    tortuga: function () {
      var a = new P.Actor('tortuga'), v = '#6FB86A';
      [[-0.22, 0.18], [0.22, 0.18], [-0.22, -0.18], [0.22, -0.18]].forEach(function (p) { a.esf(v, [0.09, 0.1, 0.09], [p[0], 0.08, p[1]]); });
      var cap = a.parte(new T.SphereGeometry(1, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), '#A0663D', [0.4, 0.34, 0.42], [0, 0.12, 0]);
      for (var i = 0; i < 6; i++) { var an = i / 6 * Math.PI * 2; a.esf('#C49A6C', [0.1, 0.05, 0.1], [Math.cos(an) * 0.22, 0.33, Math.sin(an) * 0.24]); }
      a.esf('#C49A6C', [0.12, 0.05, 0.12], [0, 0.45, 0]);
      a.parte(G.cil(28), '#8A6A46', [0.41, 0.04, 0.43], [0, 0.12, 0]);
      var cuello = a.cap(v, 0.11, 0.25, [0, 0.28, 0.42]); cuello.rotation.x = 0.9;
      a.cabeza(0.15, v, [0, 0.42, 0.55], { iris: '#4A2C1E', orejas: false, sinNariz: true });
      a.alturaFoco = 0.42; a.distFoco = 1.3;
      return a;
    },
    rana: function () {
      var a = new P.Actor('rana'), o = '#FF9A3C';
      [-1, 1].forEach(function (s) { a.esf('#2FA5D4', [0.12, 0.08, 0.18], [s * 0.2, 0.06, -0.02]); a.esf('#2FA5D4', [0.06, 0.04, 0.1], [s * 0.13, 0.03, 0.2]); });
      a.esf(o, [0.26, 0.2, 0.26], [0, 0.22, 0]);
      [[0.1, 0.3, 0.12], [-0.12, 0.28, 0.1], [0.02, 0.36, -0.1], [0.16, 0.2, -0.1]].forEach(function (p) { a.esf('#2A1E38', [0.04, 0.02, 0.04], p); });
      a.cabeza(0.21, o, [0, 0.4, 0.1], { iris: '#2A1E38', orejas: false, sinNariz: true, ojoEsc: 1.2 });
      a.alturaFoco = 0.4; a.distFoco = 1.1;
      return a;
    },
    delfin: function () {
      var a = new P.Actor('delfin'), r = '#F99DBD';
      a.esf(r, [0.22, 0.24, 0.5], [0, 0.35, 0]);
      var hocico = a.parte(G.cono(16), r, [0.07, 0.3, 0.07], [0, 0.42, 0.62]); hocico.rotation.x = Math.PI / 2;
      a.esf('#FFE3EC', [0.16, 0.12, 0.4], [0, 0.26, 0.05]);
      var aleta = a.parte(G.cono(8), '#F07FA6', [0.05, 0.15, 0.1], [0, 0.6, -0.08]); aleta.rotation.x = -0.4;
      var cola = a.esf('#F07FA6', [0.25, 0.04, 0.1], [0, 0.35, -0.55]);
      a.cabeza(0.18, r, [0, 0.48, 0.32], { iris: '#2A1E38', orejas: false, sinNariz: true });
      a.extra = function (t) { cola.rotation.x = Math.sin(t * 3) * 0.3; a.salto.position.y = Math.sin(t * 1.5) * 0.04; };
      a.alturaFoco = 0.48; a.distFoco = 1.4;
      return a;
    },
    armadillo: function () {
      var a = new P.Actor('armadillo'), g = '#9AA1B4';
      [[-0.14, 0.14], [0.14, 0.14], [-0.14, -0.14], [0.14, -0.14]].forEach(function (p) { a.esf('#D9A47A', [0.06, 0.08, 0.06], [p[0], 0.06, p[1]]); });
      a.esf(g, [0.26, 0.22, 0.36], [0, 0.22, 0]);
      for (var i = -2; i <= 2; i++) { var b = a.parte(new T.TorusGeometry(0.25, 0.02, 6, 24, Math.PI), '#6B7184', null, [0, 0.22, i * 0.09]); b.scale.set(1, 0.9, 1); }
      var cola = a.parte(G.cono(10), g, [0.05, 0.3, 0.05], [0, 0.15, -0.45]); cola.rotation.x = -Math.PI / 2 - 0.3;
      var h = a.cabeza(0.15, '#D9A47A', [0, 0.25, 0.38], { iris: '#2A1E38', orejas: false, colorNariz: '#C08060' });
      [-1, 1].forEach(function (s) { var o = a.parte(G.cono(8), '#D9A47A', [0.04, 0.1, 0.03], [s * 0.08, 0.15, -0.02], h); o.rotation.z = -s * 0.3; });
      a.alturaFoco = 0.25; a.distFoco = 1.1;
      return a;
    },
    mono: function () {
      var a = P.humano('mono', { nino: true, piel: '#A0663D', ropa: '#A0663D', abajo: 'pantalon', colorAbajo: '#A0663D', zapatos: '#7A4E30', manos: '#F2C9A0', iris: '#4A2C1E', cejas: '#5A3A24' });
      var h = a.cabezaG;
      a.esf('#F2C9A0', [0.17, 0.15, 0.08], [0, -0.04, 0.16], h);
      [-1, 1].forEach(function (s) { a.esf('#A0663D', 0.08, [s * 0.23, 0.02, 0], h); a.esf('#F2C9A0', 0.045, [s * 0.24, 0.02, 0.03], h); });
      var cola = new T.Group(); cola.position.set(0, 0.3, -0.12); a.cuerpo.add(cola);
      for (var i = 0; i < 8; i++) { var an = i * 0.45; a.esf('#A0663D', 0.035, [0, Math.sin(an) * 0.2 + i * 0.03, -Math.cos(an) * 0.15 - i * 0.02], cola); }
      var ex = a.extra;
      a.extra = function (t, dt) { if (ex) ex(t, dt); cola.rotation.x = Math.sin(t * 2) * 0.3; };
      return a;
    },
    tucan: function () {
      var a = new P.Actor('tucan');
      [-1, 1].forEach(function (s) { a.cap('#2FA5D4', 0.04, 0.12, [s * 0.06, 0.06, 0]); });
      a.esf('#2F2A40', [0.2, 0.3, 0.2], [0, 0.4, 0]);
      a.esf('#FFF3B0', [0.12, 0.13, 0.08], [0, 0.5, 0.13]);
      var cola = a.esf('#2F2A40', [0.06, 0.2, 0.04], [0, 0.18, -0.18]); cola.rotation.x = 0.5;
      var h = a.cabeza(0.17, '#2F2A40', [0, 0.72, 0.03], { iris: '#2A1E38', orejas: false, sinNariz: true, sinBoca: true, sinMejillas: true, cejas: '#2F2A40' });
      [-1, 1].forEach(function (s) { a.parte(new T.TorusGeometry(0.055, 0.02, 8, 16), '#5FD3F2', null, [s * 0.065, 0.01, 0.15], h); });
      var pico = a.parte(G.cono(16), '#FFA45C', [0.09, 0.34, 0.07], [0, -0.02, 0.32], h); pico.rotation.x = Math.PI / 2;
      a.esf('#EF476F', [0.04, 0.04, 0.05], [0, -0.02, 0.46], h);
      a.alturaFoco = 0.72; a.distFoco = 1.2;
      return a;
    },
    piquero: function () {
      var a = new P.Actor('piquero');
      a.patas = [-1, 1].map(function (s) { var g = new T.Group(); g.position.set(s * 0.08, 0.12, 0); a.cuerpo.add(g); a.cap('#3AA0FF', 0.04, 0.12, [0, -0.06, 0], g); a.esf('#3AA0FF', [0.08, 0.02, 0.11], [0, -0.12, 0.04], g); return g; });
      a.esf('#FFFFFF', [0.2, 0.28, 0.2], [0, 0.4, 0]);
      [-1, 1].forEach(function (s) { a.esf('#8A6A46', [0.05, 0.2, 0.14], [s * 0.18, 0.42, -0.02]); });
      var h = a.cabeza(0.17, '#FFFFFF', [0, 0.74, 0.03], { iris: '#C9A000', orejas: false, sinNariz: true, sinBoca: true });
      var pico = a.parte(G.cono(12), '#7FA4C8', [0.05, 0.24, 0.04], [0, -0.03, 0.27], h); pico.rotation.x = Math.PI / 2;
      a.extra = function (t) { a.patas[0].rotation.x = Math.max(0, Math.sin(t * 3)) * -0.6; a.patas[1].rotation.x = Math.max(0, -Math.sin(t * 3)) * -0.6; };
      a.alturaFoco = 0.74; a.distFoco = 1.2;
      return a;
    },
    venado: function () {
      var a = new P.Actor('venado'), c = '#D9A060';
      [[-0.12, 0.2], [0.12, 0.2], [-0.12, -0.2], [0.12, -0.2]].forEach(function (p) { pata(a, c, p[0], p[1], 0.48, 0.06); });
      a.esf(c, [0.22, 0.2, 0.38], [0, 0.6, 0]);
      for (var i = 0; i < 4; i++) a.esf('#FFF3E0', 0.03, [-0.08 + i * 0.05, 0.78, -0.1 + i * 0.06]);
      a.esf('#FFFFFF', 0.06, [0, 0.66, -0.38]);
      var cuello = a.cap(c, 0.12, 0.35, [0, 0.85, 0.28]); cuello.rotation.x = 0.3;
      var h = a.cabeza(0.16, c, [0, 1.08, 0.33], { iris: '#2A1E38', orejas: false, colorNariz: '#3D2C4E' });
      [-1, 1].forEach(function (s) {
        var o = a.esf(c, [0.04, 0.09, 0.03], [s * 0.16, 0.1, -0.02], h); o.rotation.z = -s * 1;
        var cu = a.cap('#8A5A3C', 0.025, 0.18, [s * 0.07, 0.24, -0.03], h); cu.rotation.z = -s * 0.3;
        var r2 = a.cap('#8A5A3C', 0.02, 0.09, [s * 0.11, 0.3, -0.03], h); r2.rotation.z = -s * 1;
      });
      a.alturaFoco = 1.08; a.distFoco = 1.5;
      return a;
    },
    lobo: function () {
      var a = new P.Actor('lobo'), g = '#8C93A8';
      a.esf(g, [0.25, 0.4, 0.28], [0, 0.4, 0]);
      a.esf('#C9CEDA', [0.16, 0.26, 0.1], [0, 0.42, 0.2]);
      [-1, 1].forEach(function (s) { var al = a.esf('#6B7184', [0.07, 0.18, 0.04], [s * 0.24, 0.25, 0.1]); al.rotation.z = s * 0.5; a.esf('#6B7184', [0.12, 0.03, 0.08], [s * 0.1, 0.02, -0.25]); });
      var h = a.cabeza(0.18, g, [0, 0.88, 0.06], { iris: '#1E1428', orejas: false, colorNariz: '#3D2C4E' });
      a.esf('#C9CEDA', [0.1, 0.07, 0.07], [0, -0.06, 0.15], h);
      [-1, 1].forEach(function (s) { for (var i = 0; i < 2; i++) { var b = a.parte(G.cil(6), '#3D2C4E', [0.003, 0.14, 0.003], [s * 0.12, -0.07 - i * 0.025, 0.17], h, { sinSombra: true }); b.rotation.z = Math.PI / 2 + s * (0.1 - i * 0.2); } });
      a.alturaFoco = 0.88; a.distFoco = 1.4;
      return a;
    }
  };

  /* Datos de cada visitante (orden fijo) y su voz */
  PW.VISITANTES = [
    { id: 'llama', nombre: 'la llama', frases: ['¡Soy la llama!', 'Vivo en las montañas.'], tono: { g: 'f', pitch: 1.3, rate: 0.95 }, llegada: 'camina' },
    { id: 'cuy', nombre: 'el cuy', frases: ['¡Soy el cuy!', 'Me gusta comer alfalfa.'], tono: { g: 'f', pitch: 2, rate: 1.2 }, llegada: 'corre' },
    { id: 'oso', nombre: 'el oso de anteojos', frases: ['¡Soy el oso de anteojos!', 'Vivo en el bosque nublado.'], tono: { g: 'm', pitch: 0.55, rate: 0.85 }, llegada: 'camina' },
    { id: 'condor', nombre: 'el cóndor', frases: ['¡Soy el cóndor!', 'Vuelo muy alto en los Andes.'], tono: { g: 'm', pitch: 0.65, rate: 0.9 }, llegada: 'vuela' },
    { id: 'colibri', nombre: 'el colibrí gigante', frases: ['¡Soy el colibrí gigante!', 'Tomo el néctar de las flores.'], tono: { g: 'f', pitch: 1.9, rate: 1.2 }, llegada: 'vuela' },
    { id: 'tortuga', nombre: 'la tortuga gigante', frases: ['¡Soy la tortuga gigante!', 'Vivo en las islas Galápagos.'], tono: { g: 'm', pitch: 0.5, rate: 0.7 }, llegada: 'lento' },
    { id: 'rana', nombre: 'la rana de colores', frases: ['¡Soy la rana de colores!', 'Vivo en la selva húmeda.'], tono: { g: 'm', pitch: 1.5, rate: 1.1 }, llegada: 'salta' },
    { id: 'delfin', nombre: 'el delfín rosado', frases: ['¡Soy el delfín rosado!', 'Nado en los ríos amazónicos.'], tono: { g: 'f', pitch: 1.7, rate: 1.05 }, llegada: 'salta' },
    { id: 'armadillo', nombre: 'el armadillo', frases: ['¡Soy el armadillo!', 'Tengo una armadura muy dura.'], tono: { g: 'm', pitch: 1.1, rate: 1 }, llegada: 'corre' },
    { id: 'mono', nombre: 'el mono', frases: ['¡Soy el mono!', 'Salto de rama en rama.'], tono: { g: 'm', pitch: 1.6, rate: 1.15 }, llegada: 'salta' },
    { id: 'tucan', nombre: 'el tucán', frases: ['¡Soy el tucán!', 'Mi pico es muy colorido.'], tono: { g: 'f', pitch: 1.4, rate: 1 }, llegada: 'vuela' },
    { id: 'piquero', nombre: 'el piquero patas azules', frases: ['¡Soy el piquero patas azules!', 'Bailo con mis patas azules.'], tono: { g: 'm', pitch: 1.3, rate: 1 }, llegada: 'camina' },
    { id: 'venado', nombre: 'el venado', frases: ['¡Soy el venado!', 'Corro feliz por el páramo.'], tono: { g: 'f', pitch: 1.15, rate: 0.95 }, llegada: 'salta' },
    { id: 'lobo', nombre: 'el lobo marino', frases: ['¡Soy el lobo marino!', 'Me encanta nadar y tomar sol.'], tono: { g: 'm', pitch: 0.8, rate: 0.95 }, llegada: 'camina' }
  ];

  /** Crea el visitante número idx. acc: 'sombrero' | 'bufanda' | 'guirnalda' (2.ª ronda). */
  P.visitante = function (idx, acc) {
    var d = PW.VISITANTES[idx], a = CREAR[d.id]();
    a.datos = d;
    if (acc && a.cabezaG) {
      var h = a.cabezaG, R = a.R || 0.18;
      if (acc === 'sombrero') {
        a.parte(G.cil(24), '#8A5A3C', [R * 1.3, R * 0.06, R * 1.3], [0, R * 0.85, 0], h);
        a.parte(G.cil(24), '#8A5A3C', [R * 0.6, R * 0.45, R * 0.6], [0, R * 1.08, 0], h);
        a.parte(G.cil(24), '#EF476F', [R * 0.62, R * 0.1, R * 0.62], [0, R * 0.92, 0], h);
      } else if (acc === 'bufanda') {
        a.parte(new T.TorusGeometry(R * 0.75, R * 0.18, 8, 20), '#E63E5C', null, [0, -R * 0.85, 0], h).rotation.x = Math.PI / 2;
      } else {
        var cols = ['#FFD23F', '#EF476F', '#FFFFFF', '#9B5DE5', '#FF8FB1'];
        for (var i = 0; i < 8; i++) { var an = i / 8 * Math.PI * 2; a.esf(cols[i % 5], R * 0.12, [Math.cos(an) * R * 0.75, -R * 0.85, Math.sin(an) * R * 0.75], h); }
      }
    }
    return a;
  };
  /** Hace hablar al visitante con su propia voz. */
  P.hablaVisitante = function (a, frases) {
    PW.audio.animal(a.datos.id);
    return PW.voz.hablar(frases, { quien: 'animal', perfil: a.datos.tono, ancla: a.ancla() });
  };
})();
