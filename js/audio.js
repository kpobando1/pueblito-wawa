/* =========================================================
   audio.js — Sonidos y música sintetizados con Web Audio API.
   Sin archivos. Envolventes suaves, volumen moderado y
   NINGÚN sonido de error o castigo.
   - Música andina de fondo (quena, charango, bombo, marimba)
     que baja sola cuando alguien habla.
   - Música alegre para pausas activas, baile y fiesta.
   ========================================================= */
(function () {
  'use strict';
  var ctx = null, master = null, salida = null;

  function cfg() { return PW.progreso.estado.config; }

  function iniciar() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      ctx = new AC();
      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.ratio.value = 4;
      master = ctx.createGain();
      master.gain.value = cfg().sonido ? 0.55 : 0;
      master.connect(comp); comp.connect(ctx.destination);
      salida = master;
    } catch (e) { ctx = null; }
  }

  function listo() { return ctx && cfg().sonido; }
  function f(semi) { return 440 * Math.pow(2, semi / 12); } // semitonos desde La4

  /** Nota con envolvente suave. */
  function nota(freq, t0, dur, o) {
    o = o || {};
    var osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.tipo || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (o.hasta) osc.frequency.exponentialRampToValueAtTime(o.hasta, t0 + (o.glide || dur));
    var vol = o.vol == null ? 0.2 : o.vol, at = o.ataque || 0.01, rel = o.rel || 0.12;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + at);
    g.gain.setValueAtTime(vol, t0 + Math.max(at, dur - rel));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.02);
    if (o.vibrato) {
      var lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = o.vibrato; lg.gain.value = freq * 0.006;
      lfo.connect(lg); lg.connect(osc.frequency);
      lfo.start(t0 + 0.08); lfo.stop(t0 + dur + 0.05);
    }
    var destino = o.destino || salida;
    if (o.filtro) {
      var fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = o.filtro;
      osc.connect(fl); fl.connect(g);
    } else osc.connect(g);
    g.connect(destino);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }

  var bufferRuido = null;
  function ruido(t0, dur, o) {
    o = o || {};
    if (!bufferRuido) {
      bufferRuido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      var d = bufferRuido.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    var src = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = bufferRuido; src.loop = true;
    fl.type = o.tipo || 'bandpass'; fl.frequency.value = o.freq || 1200; fl.Q.value = o.q || 1;
    var vol = o.vol || 0.1;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + (o.ataque || 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(fl); fl.connect(g); g.connect(o.destino || salida);
    src.start(t0); src.stop(t0 + dur + 0.05);
  }

  function ahora() { return ctx.currentTime + 0.01; }

  /* ---------------- Efectos ---------------- */
  var S = {};
  S.tin = function () { var t = ahora(); nota(1568, t, 0.35, { vol: 0.16, rel: 0.3 }); nota(2349, t + 0.04, 0.45, { vol: 0.1, rel: 0.4 }); nota(3136, t + 0.04, 0.2, { vol: 0.04, tipo: 'triangle' }); };
  S.pop = function () { var t = ahora(); nota(620, t, 0.09, { vol: 0.22, hasta: 220, glide: 0.08 }); };
  S.toque = function () { var t = ahora(); nota(880, t, 0.08, { vol: 0.12, tipo: 'triangle', hasta: 1320, glide: 0.06 }); };
  S.gota = function () { var t = ahora(); nota(1300, t, 0.12, { vol: 0.16, hasta: 480, glide: 0.1 }); nota(1700, t + 0.07, 0.08, { vol: 0.06, hasta: 900 }); };
  S.chispa = function () {
    var t = ahora(), n = [24, 28, 31, 36, 40];
    n.forEach(function (s, i) { nota(f(s), t + i * 0.05, 0.22, { vol: 0.06, tipo: 'triangle', rel: 0.2 }); });
  };
  S.aleteo = function () { var t = ahora(); for (var i = 0; i < 4; i++) ruido(t + i * 0.045, 0.04, { freq: 900, q: 0.7, vol: 0.05 }); };
  S.levantar = function () { var t = ahora(); nota(440, t, 0.1, { vol: 0.1, tipo: 'triangle', hasta: 660 }); };
  S.whoosh = function () { var t = ahora(); ruido(t, 0.5, { freq: 700, q: 0.6, vol: 0.08, ataque: 0.2 }); };
  S.celebrar = function () {
    var t = ahora(), mel = [3, 7, 10, 15, 19];
    mel.forEach(function (s, i) {
      nota(f(s), t + i * 0.11, 0.3, { vol: 0.14, tipo: 'triangle' });
      nota(f(s + 12), t + i * 0.11, 0.25, { vol: 0.04 });
    });
    nota(f(15), t + 0.6, 0.7, { vol: 0.08 }); nota(f(22), t + 0.6, 0.7, { vol: 0.06 });
  };
  S.despertar = function () {
    var t = ahora(), mel = [0, 3, 5, 7, 10, 12, 15, 19, 24];
    mel.forEach(function (s, i) { nota(f(s + 3), t + i * 0.08, 0.5, { vol: 0.07, tipo: 'triangle', rel: 0.4 }); });
    nota(f(15), t + 0.75, 1.2, { vol: 0.06, rel: 1 }); nota(f(27), t + 0.75, 1.2, { vol: 0.03, rel: 1 });
  };
  S.silbato = function () { var t = ahora(); nota(2650, t, 0.18, { vol: 0.07, vibrato: 30 }); nota(2650, t + 0.25, 0.35, { vol: 0.07, vibrato: 30 }); };
  S.corazon = function () { var t = ahora(); nota(f(3), t, 0.18, { vol: 0.12 }); nota(f(10), t + 0.16, 0.35, { vol: 0.12 }); };
  S.burbuja = function () { var t = ahora(); nota(500, t, 0.1, { vol: 0.08, hasta: 1100 }); };
  S.paso = function () { var t = ahora(); ruido(t, 0.06, { freq: 300, vol: 0.06, tipo: 'lowpass' }); };
  S.ronroneo = function () { var t = ahora(); for (var i = 0; i < 10; i++) ruido(t + i * 0.09, 0.08, { freq: 140, tipo: 'lowpass', vol: 0.07 }); };
  S.campanita = function () { var t = ahora(); nota(f(27), t, 0.8, { vol: 0.06, rel: 0.7 }); nota(f(34), t + 0.12, 0.8, { vol: 0.04, rel: 0.7 }); };
  S.bocina = function () { var t = ahora(); nota(392, t, 0.18, { vol: 0.05, tipo: 'square', filtro: 900 }); nota(494, t, 0.18, { vol: 0.04, tipo: 'square', filtro: 900 }); };
  S.noche = function () {
    var t = ahora(), mel = [12, 7, 3, 7, 0];
    mel.forEach(function (s, i) { nota(f(s), t + i * 0.45, 0.9, { vol: 0.07, rel: 0.6 }); });
  };
  /* Semáforo peatonal: aviso claro al cambiar (como los semáforos sonoros de la ciudad) */
  S.peatonVerde = function () {   // "¡tin-tin-tin-tin!" alegre y subiendo: ya se puede cruzar
    var t = ahora();
    [0, 4, 7, 12, 7, 12].forEach(function (s, i) { nota(f(s + 15), t + i * 0.13, 0.12, { vol: 0.16, tipo: 'triangle', rel: 0.08 }); nota(f(s + 27), t + i * 0.13, 0.08, { vol: 0.05 }); });
  };
  S.peatonRojo = function () {    // "dong… dong" grave y lento: alto, esperamos
    var t = ahora();
    [0, 0.5].forEach(function (d) { nota(f(-2), t + d, 0.4, { vol: 0.18, tipo: 'triangle', rel: 0.3 }); nota(f(-14), t + d, 0.4, { vol: 0.1, rel: 0.3 }); });
  };
  S.crash = function () { var t = ahora(); ruido(t, 0.4, { freq: 3000, q: 0.5, vol: 0.09 }); nota(900, t, 0.2, { vol: 0.04, tipo: 'triangle', hasta: 300 }); };

  /* -------- Melodías de emociones (Casita) -------- */
  var EMO = {
    alegria: function (t) { [3, 7, 10, 15, 10, 15, 19].forEach(function (s, i) { nota(f(s), t + i * 0.09, 0.16, { vol: 0.13, tipo: 'triangle' }); }); },
    tristeza: function (t) { [-2, -5, -9, -12].forEach(function (s, i) { nota(f(s), t + i * 0.42, 0.6, { vol: 0.14, vibrato: 4, rel: 0.4 }); }); },
    enojo: function (t) { [-21, -21, -20, -21].forEach(function (s, i) { nota(f(s), t + i * 0.16, 0.12, { vol: 0.12, tipo: 'sawtooth', filtro: 700 }); }); },
    miedo: function (t) { for (var i = 0; i < 8; i++) nota(f(i % 2 ? -11 : -12), t + i * 0.12, 0.11, { vol: 0.08, tipo: 'triangle' }); },
    sorpresa: function (t) { nota(f(0), t, 0.35, { vol: 0.12, hasta: f(19), glide: 0.3 }); nota(f(24), t + 0.38, 0.5, { vol: 0.1, tipo: 'triangle' }); }
  };

  /* -------- Voces de los visitantes (simplificadas) -------- */
  var ANIMAL = {
    llama: function (t) { nota(330, t, 0.5, { vol: 0.12, vibrato: 7, hasta: 300 }); nota(350, t + 0.55, 0.4, { vol: 0.1, vibrato: 7 }); },
    cuy: function (t) { for (var i = 0; i < 4; i++) nota(1800, t + i * 0.12, 0.08, { vol: 0.08, hasta: 2400 }); },
    oso: function (t) { nota(110, t, 0.6, { vol: 0.12, tipo: 'sawtooth', filtro: 400, vibrato: 9 }); },
    condor: function (t) { ruido(t, 0.8, { freq: 600, vol: 0.08, ataque: 0.3 }); nota(1200, t + 0.2, 0.5, { vol: 0.05, hasta: 900 }); },
    colibri: function (t) { for (var i = 0; i < 6; i++) nota(3000 + i * 120, t + i * 0.06, 0.05, { vol: 0.06 }); },
    tortuga: function (t) { nota(196, t, 0.5, { vol: 0.12, tipo: 'triangle' }); nota(165, t + 0.55, 0.6, { vol: 0.12, tipo: 'triangle' }); },
    rana: function (t) { for (var i = 0; i < 3; i++) nota(160, t + i * 0.18, 0.1, { vol: 0.1, tipo: 'square', filtro: 600 }); },
    delfin: function (t) { nota(1500, t, 0.3, { vol: 0.08, hasta: 2600 }); for (var i = 0; i < 4; i++) ruido(t + 0.35 + i * 0.05, 0.03, { freq: 3000, vol: 0.06 }); },
    armadillo: function (t) { for (var i = 0; i < 5; i++) nota(700 + i * 60, t + i * 0.07, 0.05, { vol: 0.08, tipo: 'triangle' }); },
    mono: function (t) { nota(500, t, 0.2, { vol: 0.1, hasta: 800 }); nota(500, t + 0.25, 0.2, { vol: 0.1, hasta: 800 }); nota(900, t + 0.5, 0.35, { vol: 0.1, hasta: 600 }); },
    tucan: function (t) { nota(700, t, 0.15, { vol: 0.1, tipo: 'triangle' }); nota(520, t + 0.18, 0.25, { vol: 0.1, tipo: 'triangle' }); },
    piquero: function (t) { nota(1800, t, 0.4, { vol: 0.07, hasta: 1200 }); },
    venado: function (t) { nota(600, t, 0.35, { vol: 0.09, vibrato: 10, hasta: 500 }); },
    lobo: function (t) { for (var i = 0; i < 3; i++) nota(260, t + i * 0.2, 0.15, { vol: 0.1, tipo: 'sawtooth', filtro: 800, hasta: 200 }); }
  };

  /* =========================================================
     MÚSICA ANDINA: motor con estilos (escala pentatónica)
     ========================================================= */
  var MEL_A = [[7, 1], [7, 1], [5, 1], [3, 1], [0, 2], [3, 1], [5, 1], [7, 1], [10, 1], [7, 1], [5, 1], [3, 2], [0, 2]];
  var MEL_B = [[12, 1], [10, 1], [7, 1], [10, 1], [12, 2], [10, 1], [7, 1], [5, 1], [7, 1], [5, 1], [3, 1], [0, 2], [0, 2]];
  var P1 = [[0, 2], [3, 2], [7, 3], [5, 1], [3, 2], [0, 2], [-2, 2], [0, 2]];
  var P2 = [[7, 2], [10, 2], [12, 3], [10, 1], [7, 2], [5, 2], [3, 4]];
  var P3 = [[5, 2], [7, 2], [3, 2], [0, 2], [-2, 3], [0, 1], [0, 4]];
  var M1 = [[12, 1], [7, 1], [10, 1], [7, 1], [12, 1], [15, 1], [12, 2], [10, 1], [7, 1], [5, 1], [7, 1], [3, 2], [0, 2]];
  var M2 = [[3, 1], [5, 1], [7, 1], [10, 1], [12, 2], [10, 2], [7, 1], [5, 1], [3, 1], [5, 1], [7, 2], [0, 2]];
  var N1 = [[12, 2], [7, 2], [10, 2], [7, 2], [12, 2], [15, 2], [12, 4]];
  var N2 = [[10, 2], [7, 2], [5, 2], [3, 2], [5, 2], [7, 2], [0, 4]];
  var ACORDES = [[0, 3, 7], [3, 7, 10], [-2, 2, 5], [0, 3, 7]];

  var ESTILOS = {
    pueblo: { bpm: 88, vol: 0.42, frases: [P1, P2, P1, P3], quena: 0.06, charango: 'arpegio', bombo: 0.1, bajo: 0.05 },
    actividad: { bpm: 96, vol: 0.3, frases: [M1, M2, M1, P3], marimba: 0.08, bajo: 0.04, shaker: 0.012 },
    activa: { bpm: 134, vol: 0.62, frases: [MEL_A, MEL_A, MEL_B, MEL_B], quena: 0.075, charango: 'rasgueo', bombo: 0.24, bajo: 0.06, shaker: 0.03 },
    // Canción del baile final: bien presente (melodía de quena + marimba, bombo, bajo y maraca)
    baile: { bpm: 120, vol: 0.85, frases: [MEL_A, MEL_A, MEL_B, MEL_B, M1, M2], quena: 0.09, marimba: 0.07, charango: 'rasgueo', bombo: 0.26, bajo: 0.07, shaker: 0.035 },
    fiesta: { bpm: 128, vol: 0.65, frases: [MEL_A, MEL_B, MEL_A, MEL_B], quena: 0.08, charango: 'rasgueo', bombo: 0.24, bajo: 0.06, shaker: 0.03 },
    noche: { bpm: 64, vol: 0.4, frases: [N1, N2], cajita: 0.05 }
  };

  function programarFrase(e, ti, mel, corch, bus) {
    var t = ti;
    mel.forEach(function (n) {
      var d = n[1] * corch;
      if (e.quena) {
        nota(f(n[0] + 12), t, d * 0.92, { vol: e.quena, vibrato: 5.5, ataque: 0.05, rel: 0.1, destino: bus });
        nota(f(n[0] + 24), t, d * 0.9, { vol: e.quena * 0.15, ataque: 0.05, destino: bus });
        ruido(t, 0.06, { freq: 2600, vol: e.quena * 0.15, destino: bus });
      }
      if (e.marimba) {
        nota(f(n[0] + 12), t, Math.min(0.35, d), { vol: e.marimba, rel: 0.25, destino: bus });
        nota(f(n[0] + 36), t, 0.06, { vol: e.marimba * 0.25, destino: bus });
      }
      if (e.cajita) {
        nota(f(n[0] + 24), t, 0.9, { vol: e.cajita, rel: 0.8, destino: bus });
        nota(f(n[0] + 31), t, 0.5, { vol: e.cajita * 0.3, rel: 0.4, destino: bus });
      }
      t += d;
    });
    for (var c = 0; c < 4; c++) {
      var tc = ti + c * 4 * corch, ac = ACORDES[c];
      if (e.bombo) {
        nota(130, tc, 0.22, { vol: e.bombo, hasta: 48, glide: 0.18, destino: bus });
        nota(110, tc + 2 * corch, 0.18, { vol: e.bombo * 0.55, hasta: 45, glide: 0.15, destino: bus });
      }
      if (e.charango === 'rasgueo') {
        [1, 3].forEach(function (k) { ac.forEach(function (s, j) { nota(f(s), tc + k * corch + j * 0.012, 0.22, { vol: 0.035, tipo: 'triangle', rel: 0.18, destino: bus }); }); });
      } else if (e.charango === 'arpegio') {
        ac.concat([ac[1]]).forEach(function (s, j) { nota(f(s), tc + j * corch, 0.5, { vol: 0.03, tipo: 'triangle', rel: 0.4, destino: bus }); });
      }
      if (e.bajo) nota(f(ac[0] - 24), tc, 4 * corch * 0.9, { vol: e.bajo, tipo: 'triangle', destino: bus });
      if (e.shaker) for (var k2 = 0; k2 < 4; k2++) ruido(tc + k2 * corch, 0.05, { freq: 6000, vol: k2 % 2 ? e.shaker * 0.6 : e.shaker, destino: bus });
    }
  }

  /** Reproduce un estilo; duracion en segundos (Infinity = en bucle). */
  function reproducir(tipo, duracion) {
    var e = ESTILOS[tipo] || ESTILOS.baile;
    var bus = ctx.createGain(); bus.gain.value = 0.0001; bus.connect(salida);
    var t0 = ctx.currentTime + 0.1;
    bus.gain.linearRampToValueAtTime(e.vol, t0 + 1.2);
    var corch = 60 / e.bpm / 2, fin = t0 + duracion, siguiente = t0, i = 0, timer;
    function planificar() {
      while (siguiente < ctx.currentTime + 0.8 && siguiente < fin) {
        programarFrase(e, siguiente, e.frases[i % e.frases.length], corch, bus);
        siguiente += 16 * corch; i++;
      }
      if (siguiente >= fin) clearInterval(timer);
    }
    timer = setInterval(planificar, 150); planificar();
    var obj = {
      tipo: tipo, bus: bus, base: e.vol,
      parar: function (rapido) {
        clearInterval(timer);
        try {
          bus.gain.cancelScheduledValues(ctx.currentTime);
          bus.gain.setValueAtTime(bus.gain.value, ctx.currentTime);
          bus.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + (rapido ? 0.3 : 1));
        } catch (er) { }
        setTimeout(function () { try { bus.disconnect(); } catch (er) { } }, 1600);
      }
    };
    return obj;
  }

  var fondoActual = null, musicaActual = null, agachado = false;

  function volumenBus(m, factor) {
    if (!m) return;
    try { m.bus.gain.setTargetAtTime(m.base * factor, ctx.currentTime, 0.25); } catch (e) { }
  }

  /** Música de fondo en bucle (pueblo, actividad, noche). */
  function fondo(tipo) {
    fondo.pendiente = tipo;
    if (!listo()) return;
    if (fondoActual && fondoActual.tipo === tipo) return;
    if (fondoActual) fondoActual.parar();
    fondoActual = musicaActual ? null : reproducir(tipo, Infinity);
    if (fondoActual && agachado) volumenBus(fondoActual, 0.3);
  }
  function detenerFondo() { if (fondoActual) { fondoActual.parar(); fondoActual = null; } }

  /** Música principal por un tiempo (pausa activa, baile, fiesta). Pausa el fondo. */
  function musica(duracion, tipo) {
    iniciar();   // si el navegador suspendió el audio, lo despierta (si no, el baile quedaba en silencio)
    if (!listo()) return function () { };
    detenerMusica();
    detenerFondo();
    var m = musicaActual = reproducir(tipo, duracion);
    if (agachado) volumenBus(m, 0.8);
    var parar = function () {
      if (musicaActual !== m) return;
      m.parar(); musicaActual = null;
      setTimeout(function () { if (!musicaActual && fondo.pendiente) fondo(fondo.pendiente); }, 700);
    };
    setTimeout(parar, duracion * 1000);
    return parar;
  }
  function detenerMusica() { if (musicaActual) { musicaActual.parar(true); musicaActual = null; } }

  /** Baja la música mientras alguien habla. */
  function duck(si) {
    agachado = !!si;
    if (!ctx) return;
    volumenBus(fondoActual, si ? 0.3 : 1);
    volumenBus(musicaActual, si ? 0.8 : 1);   // la canción se oye aunque Quindi hable
  }

  /* -------- Rincón de calma: tono suave que sube/baja -------- */
  function respira(sube, dur) {
    if (!listo()) return;
    var t = ahora();
    nota(sube ? 220 : 330, t, dur, { vol: 0.05, hasta: sube ? 330 : 220, glide: dur, ataque: dur * 0.4, rel: dur * 0.4 });
  }

  PW.audio = {
    iniciar: iniciar,
    tocar: function (nombre) { if (listo() && S[nombre]) try { S[nombre](); } catch (e) { } },
    emocion: function (n) { if (listo() && EMO[n]) EMO[n](ahora()); },
    animal: function (n) { if (listo() && ANIMAL[n]) ANIMAL[n](ahora()); },
    contar: function (n) { if (listo()) nota(f(3 + [0, 4, 7, 9, 12, 16][Math.min(n, 5)]), ahora(), 0.25, { vol: 0.12, tipo: 'triangle' }); },
    musica: musica,
    detenerMusica: detenerMusica,
    fondo: fondo,
    detenerFondo: detenerFondo,
    duck: duck,
    respira: respira,
    actualizarVolumen: function () {
      if (master) master.gain.setTargetAtTime(cfg().sonido ? 0.55 : 0, ctx.currentTime, 0.05);
      if (!cfg().sonido) { detenerMusica(); detenerFondo(); }
      else if (fondo.pendiente) fondo(fondo.pendiente);
    }
  };
})();
