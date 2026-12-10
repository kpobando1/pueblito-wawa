/* =========================================================
   particulas.js — Chispas, confeti, hojas, burbujas, gotas
   y fuegos suaves en un canvas superpuesto.
   Máximo 60 partículas a la vez. Sin destellos.
   ========================================================= */
(function () {
  'use strict';
  var MAX = 60;
  var cv, cx, dpr = 1, lista = [], corriendo = false, ultimo = 0;
  var COLORES = ['#FFD23F', '#EF476F', '#3BB273', '#118AB2', '#9B5DE5', '#FF8FB1', '#FFB17A'];

  function iniciar() {
    cv = document.getElementById('particulas');
    if (!cv) return;
    cx = cv.getContext('2d');
    ajustar();
    window.addEventListener('resize', ajustar);
  }
  function ajustar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = window.innerWidth * dpr; cv.height = window.innerHeight * dpr;
  }

  function agregar(p) {
    if (PW.reducido && p.tipo !== 'chispa') return;
    if (lista.length >= MAX) lista.shift();
    p.vida = 0; p.rot = p.rot || 0; p.vr = p.vr || 0;
    lista.push(p);
    if (!corriendo) { corriendo = true; ultimo = performance.now(); requestAnimationFrame(bucle); }
  }

  function bucle(t) {
    var dt = Math.min(0.05, (t - ultimo) / 1000); ultimo = t;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, cv.width, cv.height);
    for (var i = lista.length - 1; i >= 0; i--) {
      var p = lista[i];
      p.vida += dt;
      if (p.vida >= p.dur) { lista.splice(i, 1); continue; }
      p.vx *= p.frenado || 1; p.vy = p.vy * (p.frenado || 1) + (p.g || 0) * dt;
      if (p.vaiven) p.x += Math.sin(p.vida * p.vaiven + p.fase) * 0.8;
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      var k = p.vida / p.dur;
      var a = k < 0.15 ? k / 0.15 : (k > 0.7 ? (1 - k) / 0.3 : 1);
      cx.save(); cx.globalAlpha = Math.max(0, a) * (p.alfa || 1);
      cx.translate(p.x, p.y); cx.rotate(p.rot);
      dibujar(p, k);
      cx.restore();
    }
    if (lista.length) requestAnimationFrame(bucle); else { corriendo = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  function estrella(r) {
    cx.beginPath();
    for (var i = 0; i < 8; i++) {
      var ang = i * Math.PI / 4, rr = i % 2 ? r * 0.32 : r;
      cx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
    }
    cx.closePath();
  }

  function dibujar(p, k) {
    var s = p.tam;
    switch (p.tipo) {
      case 'chispa':
        var esc = 0.6 + Math.sin(k * Math.PI) * 0.6;
        cx.fillStyle = p.color; estrella(s * esc); cx.fill();
        cx.globalAlpha *= 0.35; cx.beginPath(); cx.arc(0, 0, s * esc * 0.9, 0, 7); cx.fill();
        break;
      case 'confeti':
        cx.fillStyle = p.color;
        cx.scale(1, Math.cos(p.vida * 6 + p.fase));
        rr(-s / 2, -s / 4, s, s / 2, s / 5); cx.fill();
        break;
      case 'hoja':
        cx.fillStyle = p.color;
        cx.beginPath(); cx.moveTo(0, -s); cx.quadraticCurveTo(s * 0.8, 0, 0, s); cx.quadraticCurveTo(-s * 0.8, 0, 0, -s); cx.fill();
        cx.strokeStyle = 'rgba(61,44,78,.35)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(0, -s); cx.lineTo(0, s); cx.stroke();
        break;
      case 'burbuja':
        cx.strokeStyle = 'rgba(255,255,255,.9)'; cx.lineWidth = 2;
        cx.fillStyle = 'rgba(190,230,255,.25)';
        cx.beginPath(); cx.arc(0, 0, s, 0, 7); cx.fill(); cx.stroke();
        cx.fillStyle = 'rgba(255,255,255,.9)'; cx.beginPath(); cx.arc(-s * 0.35, -s * 0.35, s * 0.2, 0, 7); cx.fill();
        break;
      case 'gota':
        cx.fillStyle = '#5EC4F0';
        cx.beginPath(); cx.moveTo(0, -s); cx.quadraticCurveTo(s * 0.8, s * 0.2, 0, s * 0.7); cx.quadraticCurveTo(-s * 0.8, s * 0.2, 0, -s); cx.fill();
        cx.fillStyle = 'rgba(255,255,255,.8)'; cx.beginPath(); cx.arc(-s * 0.2, 0, s * 0.18, 0, 7); cx.fill();
        break;
      case 'corazon':
        cx.fillStyle = p.color; cx.scale(s / 10, s / 10);
        cx.beginPath(); cx.moveTo(0, 4); cx.bezierCurveTo(-10, -3, -5, -11, 0, -5); cx.bezierCurveTo(5, -11, 10, -3, 0, 4); cx.fill();
        break;
      case 'nota':
        cx.fillStyle = p.color; cx.beginPath(); cx.ellipse(0, 0, s * 0.5, s * 0.38, -0.4, 0, 7); cx.fill();
        cx.fillRect(s * 0.38, -s * 1.4, s * 0.14, s * 1.4);
        break;
    }
  }
  function rr(x, y, w, h, r) {
    cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r);
    cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath();
  }
  function al(a, b) { return a + Math.random() * (b - a); }
  function color() { return COLORES[(Math.random() * COLORES.length) | 0]; }

  PW.particulas = {
    iniciar: iniciar,
    chispas: function (x, y, n, col) {
      n = n || 8;
      for (var i = 0; i < n; i++) {
        var ang = Math.PI * 2 * i / n + al(-0.3, 0.3), v = al(60, 170);
        agregar({ tipo: 'chispa', x: x, y: y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, frenado: 0.95, tam: al(5, 10), dur: al(0.6, 1), color: col || (i % 3 ? '#FFD23F' : '#FFF6C9') });
      }
    },
    estela: function (x, y) {
      agregar({ tipo: 'chispa', x: x + al(-6, 6), y: y + al(-6, 6), vx: al(-20, 20), vy: al(5, 30), tam: al(3, 6), dur: 0.7, color: Math.random() < 0.5 ? '#FFF6C9' : '#7FF0D0' });
    },
    confeti: function (n) {
      n = n || 40; var w = window.innerWidth;
      for (var i = 0; i < n; i++) agregar({ tipo: 'confeti', x: al(0, w), y: al(-80, -10), vx: al(-30, 30), vy: al(80, 160), vr: al(-3, 3), tam: al(10, 16), dur: al(2.4, 3.6), color: color(), fase: al(0, 6), vaiven: 3 });
    },
    hojas: function (n) {
      n = n || 6; var w = window.innerWidth;
      for (var i = 0; i < n; i++) agregar({ tipo: 'hoja', x: al(0, w), y: -20, vx: al(10, 40), vy: al(40, 70), vr: al(-1.5, 1.5), tam: al(7, 11), dur: al(5, 8), color: ['#7BD36B', '#E9B44C', '#3BB273'][i % 3], fase: al(0, 6), vaiven: 2 });
    },
    burbujas: function (x, y, n) {
      for (var i = 0; i < (n || 6); i++) agregar({ tipo: 'burbuja', x: x + al(-40, 40), y: y, vx: al(-15, 15), vy: al(-90, -50), tam: al(6, 14), dur: al(1.5, 2.5), fase: al(0, 6), vaiven: 4 });
    },
    gotas: function (x, y, n) {
      for (var i = 0; i < (n || 5); i++) agregar({ tipo: 'gota', x: x + al(-25, 25), y: y, vx: al(-30, 30), vy: al(60, 140), g: 500, tam: al(5, 8), dur: 0.8 });
    },
    salpicar: function (x, y, n) {
      for (var i = 0; i < (n || 8); i++) agregar({ tipo: 'gota', x: x, y: y, vx: al(-140, 140), vy: al(-260, -120), g: 700, tam: al(4, 7), dur: 0.9 });
    },
    corazones: function (x, y, n) {
      for (var i = 0; i < (n || 5); i++) agregar({ tipo: 'corazon', x: x + al(-30, 30), y: y, vx: al(-30, 30), vy: al(-120, -60), tam: al(14, 22), dur: 1.6, color: i % 2 ? '#EF476F' : '#FF8FB1', fase: al(0, 6), vaiven: 3 });
    },
    notas: function (x, y, n) {
      for (var i = 0; i < (n || 3); i++) agregar({ tipo: 'nota', x: x + al(-20, 20), y: y, vx: al(-25, 25), vy: al(-70, -40), tam: al(12, 16), dur: 1.8, color: color(), fase: al(0, 6), vaiven: 3 });
    },
    /** Fuegos artificiales suaves: estallido lento de chispas, sin destellos */
    fuego: function (x, y) {
      var col = color(), n = 14;
      for (var i = 0; i < n; i++) {
        var ang = Math.PI * 2 * i / n, v = al(70, 110);
        agregar({ tipo: 'chispa', x: x, y: y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, g: 25, frenado: 0.97, tam: al(4, 7), dur: al(1.4, 1.9), color: col, alfa: 0.85 });
      }
    },
    limpiar: function () { lista = []; }
  };
})();
