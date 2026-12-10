/* =========================================================
   fiesta.js — LA FIESTA DEL PUEBLITO (20-30 s)
   Banderines que caen, música andina (Web Audio), desfile
   de amigos y visitantes, fuegos suaves sin destellos y
   Quindi bailando.
   ========================================================= */
(function () {
  'use strict';
  var $ = PW.$;

  function banderines(n, fila) {
    var cols = ['g-rojo', 'g-amarillo', 'g-azul', 'g-verde', 'g-morado', 'g-naranja', 'g-rosa'], s = '';
    for (var i = 0; i < n; i++) {
      var x = i * (1600 / n) + 20;
      s += '<path d="M' + x + ' ' + (10 + Math.sin(i * 0.6) * 12) + ' l' + (1600 / n - 30) + ' 0 l-' + ((1600 / n - 30) / 2) + ' 54Z" fill="url(#' + cols[(i + fila) % 7] + ')" stroke="#3D2C4E" stroke-width="2.5" stroke-linejoin="round"/>';
    }
    return '<svg class="guirnalda g' + fila + '" viewBox="0 0 1600 80" preserveAspectRatio="none"><path d="M0 10 Q800 40 1600 10" stroke="#3D2C4E" stroke-width="3" fill="none"/>' + s + '</svg>';
  }

  function participantes() {
    var E = PW.progreso.estado, P = PW.arte.personajes, l = [];
    if (E.despiertas.tiendita) l.push(P.rosita('celebra'));
    if (E.despiertas.cruce) l.push(P.agente('celebra'));
    if (E.despiertas.huerto) l.push(P.juana('celebra'));
    if (E.despiertas.plaza) { l.push(P.sofi('celebra')); l.push(P.mateo('celebra')); }
    if (E.despiertas.casita) l.push(P.michi('celebra'));
    PW.dia.visitantesPresentes().forEach(function (v) { l.push(PW.arte.visitantes.arte(v.idx, v.accesorio)); });
    if (l.length < 3) { l.push(P.sofi('celebra')); l.push(P.mateo('celebra')); }
    return l;
  }

  function iniciar() {
    return new Promise(function (res) {
      var dur = 26, s = PW.sesion(), terminado = false;
      var esc = $('#escena-movimiento');
      esc.className = 'escena-mov visible fiesta';
      esc.setAttribute('data-cielo', 'atardecer');
      var ps = participantes();
      esc.innerHTML = '<div class="fondo">' + PW.arte.escenario.prado() + '</div>' +
        '<div class="guirnaldas">' + banderines(14, 0) + banderines(12, 3) + '</div>' +
        '<div class="fiesta-titulo">' + 'Fiesta del Pueblito'.split('').map(function (c, i) { return c === ' ' ? '<span class="esp"></span>' : '<span class="letra" style="--i:' + i + '">' + c + '</span>'; }).join('') + '</div>' +
        '<div class="desfile" style="--n:' + ps.length + '">' + ps.map(function (p, i) {
          return '<div class="desfilante" style="--i:' + i + '"><svg viewBox="-160 -230 320 245">' + p + '</svg></div>';
        }).join('') + '</div>';
      PW.audio.tocar('despertar');
      var parar = PW.audio.musica(dur, 'fiesta');
      PW.guia.irA(window.innerWidth / 2, Math.max(300, window.innerHeight * 0.46));
      PW.voz.hablar(['¡Fiesta del Pueblito!', '¡Todos a celebrar!'], { picto: 'estrella' });
      PW.particulas.confeti(40);
      s.cada(function () { PW.guia.celebrar(); }, 2600);
      s.cada(function () {
        PW.particulas.fuego(window.innerWidth * (0.15 + Math.random() * 0.7), window.innerHeight * (0.12 + Math.random() * 0.25));
      }, 1400);
      s.cada(function () { PW.particulas.confeti(10); }, 3000);
      s.t(function () { PW.voz.hablar('¡Gracias por despertar el pueblito!', { picto: 'corazon' }); }, 9000);
      function fin() {
        if (terminado) return; terminado = true;
        s.fin(); parar();
        esc.classList.remove('visible');
        setTimeout(function () { esc.innerHTML = ''; res(); }, 600);
      }
      s.t(fin, dur * 1000);
      PW.fiesta.terminarYa = fin;
    });
  }

  PW.fiesta = { iniciar: iniciar, terminarYa: function () { } };
})();
