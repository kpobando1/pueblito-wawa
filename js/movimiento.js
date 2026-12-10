/* =========================================================
   movimiento.js — Movimiento físico en cada visita:
   calentamiento, pausa activa (después de cada actividad y
   antes de otra) y baile del pueblito. Siempre con música y
   con Quindi guiando y animando mientras el niño se mueve:
   "¿Lo estás haciendo?", "¡Más fuerte!", "¡Repítelo!".
   ========================================================= */
(function () {
  'use strict';
  var $ = PW.$, A = PW.arte.A;
  var actual = null; // { terminar }

  function conejo() {
    var s = '<g class="pj pj-conejo exp-celebra">' + A.sombra(0, 0, 40, 8) + '<g class="respira">';
    s += '<ellipse cx="-16" cy="-6" rx="16" ry="8" fill="url(#g-blanco)" class="c2"/><ellipse cx="16" cy="-6" rx="16" ry="8" fill="url(#g-blanco)" class="c2"/>';
    s += '<circle cx="-34" cy="-34" r="12" fill="url(#g-blanco)" class="c2"/>';
    s += '<path d="M-32 -10 C-40 -50 -20 -74 0 -74 C20 -74 40 -50 32 -10 Q0 -2 -32 -10Z" fill="url(#g-blanco)" class="c"/>';
    s += '<g class="oreja-c" style="transform-origin:-14px -130px"><path d="M-14 -130 C-30 -170 -30 -200 -18 -204 C-4 -200 -2 -166 -4 -132Z" fill="url(#g-blanco)" class="c"/><path d="M-14 -138 C-22 -166 -22 -186 -17 -190 C-10 -184 -10 -160 -10 -140Z" fill="#FFB8C8"/></g>';
    s += '<g class="oreja-c o2" style="transform-origin:14px -130px"><path d="M14 -130 C30 -170 30 -200 18 -204 C4 -200 2 -166 4 -132Z" fill="url(#g-blanco)" class="c"/><path d="M14 -138 C22 -166 22 -186 17 -190 C10 -184 10 -160 10 -140Z" fill="#FFB8C8"/></g>';
    s += '<circle cx="0" cy="-104" r="40" fill="url(#g-blanco)" class="c"/>';
    s += PW.arte.personajes.cara(0, -102, 36, { iris: 'azul' });
    s += '<path d="M-4 -90 h8 l-4 4z" fill="#FF8FB1"/>';
    return s + '</g></g>';
  }

  function actor(tipo) {
    var P = PW.arte.personajes, V = PW.arte.visitantes;
    var mapa = { llama: 0, condor: 3, tortuga: 5, rana: 6 };
    var cont;
    if (tipo === 'conejo') cont = conejo();
    else if (tipo === 'sofi') cont = P.sofi('celebra');
    else if (tipo === 'mateo') cont = P.mateo('celebra');
    else cont = V.arte(mapa[tipo], null);
    return '<svg class="actor-svg" viewBox="-160 -235 320 250" xmlns="http://www.w3.org/2000/svg">' + cont + '</svg>';
  }

  /* Guiones: [milisegundo, frase de Quindi, animación del personaje] */
  var EJ = {
    sacudir: { actor: 'sofi', dur: 26, guion: [[0, '¡Pausa activa!', 'a-baila'], [2500, 'Sacude los brazos.', 'a-sacudir-brazos'], [6500, '¿Lo estás haciendo?'], [9500, '¡Más fuerte!', 'a-sacudir-brazos a-rapido'], [13000, 'Ahora sacude las piernas.', 'a-sacudir-piernas'], [17500, '¡Repítelo!', 'a-sacudir-piernas a-rapido'], [21500, '¡Muy bien! Respira.', 'a-quieto']] },
    marchar: { actor: 'mateo', dur: 26, guion: [[0, '¡A marchar en tu lugar!', 'a-marchar'], [4000, 'Levanta las rodillas.'], [7500, '¿Lo estás haciendo?'], [10500, '¡Más rápido!', 'a-marchar a-rapido'], [14500, 'Ahora despacito.', 'a-marchar a-despacio'], [18500, '¡Otra vez rápido!', 'a-marchar a-rapido'], [22000, '¡Muy bien!', 'a-quieto']] },
    arbol: { actor: 'sofi', dur: 26, guion: [[0, 'Estírate como un árbol.', 'a-estirar'], [4000, 'Brazos arriba, bien alto.'], [8000, '¡Más alto!', 'a-estirar a-alto'], [11500, 'Muévete como el viento.', 'a-viento'], [16000, '¿Lo estás haciendo?'], [19000, 'Ahora abajo, despacito.', 'a-quieto'], [22500, '¡Muy bien!']] },
    conejo: { actor: 'conejo', dur: 28, guion: [[0, 'Salta como conejo.', 'a-saltar'], [3500, '¡Cuenta conmigo!'], [5500, 'uno', '', 1], [7000, 'dos', '', 2], [8500, 'tres', '', 3], [10000, 'cuatro', '', 4], [11500, 'cinco', '', 5], [13500, '¡Otra vez!'], [15500, 'uno', '', 1], [17000, 'dos', '', 2], [18500, 'tres', '', 3], [20000, 'cuatro', '', 4], [21500, 'cinco', '', 5], [24000, '¡Muy bien!', 'a-quieto']] },
    condor: { actor: 'condor', dur: 26, guion: [[0, 'Abre tus alas como cóndor.', 'a-volar'], [4000, 'Vuela despacito.'], [7500, '¿Lo estás haciendo?'], [10500, '¡Vuela alto!', 'a-volar a-alto'], [14500, 'Ahora da una vuelta.', 'a-volar a-giro'], [19000, 'Aterriza suave.', 'a-quieto'], [22500, '¡Muy bien!']] },
    tortuga: { actor: 'tortuga', dur: 26, guion: [[0, 'Camina lento como tortuga.', 'a-camina a-despacio'], [4500, 'Muy, muy despacito.'], [8500, '¿Lo estás haciendo?'], [11500, 'Ahora rápido como conejo.', 'a-camina a-rapido'], [16000, '¡Otra vez lento!', 'a-camina a-despacio'], [20500, '¡Muy bien!', 'a-quieto']] },
    rana: { actor: 'rana', dur: 26, guion: [[0, 'Agáchate como rana.', 'a-agachar'], [4000, '¡Y salta!', 'a-rana'], [7000, '¡Otra vez!'], [10000, '¿Lo estás haciendo?'], [13000, '¡Más alto!', 'a-rana a-alto'], [17000, '¡Salta, salta!'], [21000, '¡Muy bien!', 'a-quieto']] },
    molinito: { actor: 'mateo', dur: 26, guion: [[0, 'Gira como un molinito.', 'a-girar'], [4000, 'Despacito, despacito.'], [8000, 'Ahora al otro lado.', 'a-girar a-reves'], [12500, '¿Lo estás haciendo?'], [15500, 'Para y respira.', 'a-quieto'], [19000, 'Inhala... exhala.'], [22500, '¡Muy bien!']] }
  };
  var CALENTAR = ['conejo', 'condor', 'tortuga', 'arbol', 'rana', 'marchar'];
  var PAUSAS = ['sacudir', 'marchar', 'molinito', 'arbol', 'rana', 'condor', 'conejo'];

  function abrirEscena(clase, cieloEstado) {
    var esc = $('#escena-movimiento');
    esc.className = 'escena-mov visible ' + (clase || '');
    esc.setAttribute('data-cielo', cieloEstado || 'dia');
    esc.innerHTML = '<div class="fondo">' + PW.arte.escenario.prado() + '</div>';
    return esc;
  }
  function cerrarEscena() {
    var esc = $('#escena-movimiento');
    esc.classList.remove('visible');
    setTimeout(function () { if (!esc.classList.contains('visible')) esc.innerHTML = ''; }, 600);
  }

  /** Ejercicio guiado con música, anillo de tiempo, retroalimentación y botón ¡Listo! */
  function ejercicio(clave, titulo) {
    var m = EJ[clave];
    return new Promise(function (res) {
      var s = PW.sesion(), terminado = false;
      var esc = abrirEscena('ejercicio');
      esc.insertAdjacentHTML('beforeend',
        '<div class="mv-escenario" aria-label="' + titulo + '"><div class="mv-actor" id="mv-actor">' + actor(m.actor) + '</div>' +
        '<div class="mv-contador" id="mv-contador"></div></div>' +
        '<div class="mv-reloj"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" class="anillo-fondo"/><circle cx="50" cy="50" r="42" class="anillo" style="animation-duration:' + m.dur + 's"/></svg>' + PW.icono('cuerpo') + '</div>' +
        '<button class="btn-3d btn-grande btn-verde mv-listo" id="mv-listo" aria-label="Listo">' + PW.icono('listo') + '</button>');
      var act = $('#mv-actor'), cont = $('#mv-contador');
      PW.guia.irA(Math.max(110, window.innerWidth * 0.2), window.innerHeight * 0.34);
      var parar = PW.audio.musica(m.dur + 1, 'activa');
      m.guion.forEach(function (g) {
        s.t(function () {
          if (g[2]) act.className = 'mv-actor ' + g[2];
          if (g[3]) {
            cont.textContent = g[3]; cont.classList.remove('pop'); void cont.offsetWidth; cont.classList.add('pop');
            PW.audio.contar(g[3]);
          }
          PW.voz.hablar(g[1], { picto: g[3] ? null : 'cuerpo', instruccion: g === m.guion[0] });
          if (/Muy bien|Más|Otra/.test(g[1])) { PW.guia.celebrar(); PW.particulas.chispas(window.innerWidth / 2, window.innerHeight * 0.5, 8); }
        }, g[0]);
      });
      s.cada(function () { PW.particulas.notas(Math.random() * window.innerWidth, window.innerHeight * 0.8, 1); }, 1100);
      function fin() {
        if (terminado) return; terminado = true;
        s.fin(); actual = null; parar();
        PW.audio.tocar('celebrar'); PW.particulas.confeti(24); PW.guia.celebrar();
        PW.voz.hablar('¡Excelente! Ya nos movimos.', { picto: 'estrella' }).then(function () {
          cerrarEscena(); res();
        });
      }
      actual = { terminar: fin };
      var listo = $('#mv-listo');
      PW.ui.boton(listo, fin);
      s.t(function () { listo.classList.add('visible'); }, 8000);
      s.t(function () { listo.classList.add('guiado'); }, (m.dur - 2) * 1000);
      s.t(fin, m.dur * 1000);
    });
  }

  /* ---------------- Baile del pueblito ---------------- */
  var PASOS = [
    { txt: '¡Aplaude!', cls: 'paso-aplaudir', icono: '<svg viewBox="0 0 48 48"><path d="M14 30 L22 10 L28 14 L22 32Z M34 30 L26 10 L20 14 L26 32Z" fill="url(#g-piel1)" stroke="#3D2C4E" stroke-width="3" stroke-linejoin="round"/><path d="M24 4 v-2 M14 8 l-3 -3 M34 8 l3 -3" stroke="#FFD23F" stroke-width="3" stroke-linecap="round"/></svg>' },
    { txt: '¡Gira!', cls: 'paso-girar', icono: '<svg viewBox="0 0 48 48"><path d="M38 24 A14 14 0 1 1 30 11" fill="none" stroke="#118AB2" stroke-width="4" stroke-linecap="round"/><path d="M26 4 L32 11 L24 15" fill="none" stroke="#118AB2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { txt: '¡Salta!', cls: 'paso-saltar', icono: '<svg viewBox="0 0 48 48"><path d="M24 40 V10 M14 20 L24 8 L34 20" fill="none" stroke="#3BB273" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 44 H36" stroke="#3D2C4E" stroke-width="3" stroke-linecap="round"/></svg>' },
    { txt: '¡Brazos arriba!', cls: 'paso-brazos', icono: '<svg viewBox="0 0 48 48"><circle cx="24" cy="20" r="6" fill="url(#g-piel1)" stroke="#3D2C4E" stroke-width="2.5"/><path d="M24 26 V38 M24 26 L12 8 M24 26 L36 8 M24 38 L16 46 M24 38 L32 46" stroke="#3D2C4E" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>' }
  ];
  var ANIMO = ['¡Así se baila!', '¡Más alegría!', '¡Qué bien bailas!', '¡Sigue, sigue!'];

  function bailarines() {
    var E = PW.progreso.estado, P = PW.arte.personajes, lista = [];
    if (E.despiertas.tiendita) lista.push(P.rosita('celebra'));
    if (E.despiertas.cruce) lista.push(P.agente('celebra'));
    if (E.despiertas.huerto) lista.push(P.juana('celebra'));
    if (E.despiertas.plaza || lista.length < 2) { lista.push(P.sofi('celebra')); lista.push(P.mateo('celebra')); }
    if (E.despiertas.casita) lista.push(P.michi('celebra'));
    PW.dia.visitantesPresentes().slice(-3).forEach(function (v) { if (!PW.arte.visitantes.LISTA[v.idx].vuela) lista.push(PW.arte.visitantes.arte(v.idx, v.accesorio)); });
    return lista;
  }

  function baile(segundos, tipo, extraClase) {
    segundos = segundos || 30;
    return new Promise(function (res) {
      var s = PW.sesion(), terminado = false;
      var esc = abrirEscena('baile ' + (extraClase || ''), tipo === 'fiesta' ? 'atardecer' : 'dia');
      var ds = bailarines();
      esc.insertAdjacentHTML('beforeend',
        '<div class="paso-cartel" id="paso-cartel"></div>' +
        '<div class="fila-baile" id="fila-baile">' + ds.map(function (d, i) {
          return '<div class="bailarin" style="--i:' + i + '"><svg viewBox="-110 -235 220 250">' + d + '</svg></div>';
        }).join('') + '</div>');
      var fila = $('#fila-baile'), cartel = $('#paso-cartel');
      PW.guia.irA(window.innerWidth / 2, window.innerHeight * 0.38);
      var parar = PW.audio.musica(segundos, tipo || 'baile');
      var i = 0, cada = (segundos * 1000) / 4;
      function paso() {
        var p = PASOS[i % 4];
        fila.className = 'fila-baile ' + p.cls;
        cartel.innerHTML = p.icono; // sin texto: el paso se dice en voz alta
        cartel.classList.remove('pop'); void cartel.offsetWidth; cartel.classList.add('pop');
        PW.voz.hablar(p.txt, { picto: 'baile', instruccion: true });
        s.t(function () { PW.voz.hablar(ANIMO[i % 4], { picto: 'baile', opcional: true }); }, cada * 0.55);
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
        PW.voz.felicitar();
        setTimeout(function () { cerrarEscena(); res(); }, 900);
      }
      actual = { terminar: fin };
      s.t(fin, segundos * 1000);
    });
  }

  PW.movimiento = {
    calentamiento: function () { return ejercicio(CALENTAR[PW.dia.indiceDia() % CALENTAR.length], '¡A calentar!'); },
    pausaActiva: function () {
      var E = PW.progreso.estado, n = E.pausasHechas || 0;
      E.pausasHechas = n + 1; PW.progreso.guardar();
      return ejercicio(PAUSAS[n % PAUSAS.length], '¡Pausa activa!');
    },
    baile: function () { return baile(30, 'baile'); },
    baileFiesta: function (seg) { return baile(seg, 'fiesta', 'fiesta-baile'); },
    terminarYa: function () { if (actual) actual.terminar(); },
    actor: actor
  };
})();
