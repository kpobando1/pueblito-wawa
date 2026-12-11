/* =========================================================
   limite.js — CUANDO QUINDI SE DUERME (límite de tiempo)
   - De noche aparece un botoncito discreto con un candado.
   - Un globo de texto explica: "Mantén presionado 3 segundos…".
   - Mantenerlo presionado 3 s (un anillo se va llenando)
     muestra un mensaje para el adulto, con un botón que se
     mantiene presionado 5 s.
   - Luego se elige cuánto tiempo más: 5, 10 o 15 minutos.
     Quindi despierta y se puede seguir jugando ese tiempo.
   - Desde ahí también se abre la configuración de padres.
   ========================================================= */
(function () {
  'use strict';
  var $ = PW.$;
  var alElegir = null;
  var CANDADO = '<svg viewBox="0 0 48 48" class="candado-ic" aria-hidden="true"><path d="M16 22 V16 a8 8 0 0 1 16 0 V22" fill="none" stroke="#3D2C4E" stroke-width="4.5" stroke-linecap="round"/>' +
    '<rect x="11" y="21" width="26" height="20" rx="6" fill="#FFD23F" stroke="#3D2C4E" stroke-width="3.5"/><circle cx="24" cy="30" r="3" fill="#3D2C4E"/><path d="M24 31 V35" stroke="#3D2C4E" stroke-width="3" stroke-linecap="round"/></svg>';

  function panel() { return $('#panel-limite'); }

  function cerrarPanel() {
    var p = panel();
    p.classList.remove('visible');
    setTimeout(function () { if (!p.classList.contains('visible')) p.innerHTML = ''; }, 350);
  }

  /** Paso 2: mensaje para el adulto + botón que se mantiene 5 s. */
  function mensajeAdulto() {
    var p = panel();
    p.innerHTML = '<div class="limite-caja" role="dialog" aria-label="Para el adulto">' +
      '<button class="cerrar" id="lim-cerrar" aria-label="Cerrar">×</button>' +
      '<p class="limite-texto">¿Quieres que tu hijo siga usando esta página? Mantén presionado este botón 5 segundos</p>' +
      '<button class="btn-mantener" id="lim-seguir" aria-label="Mantener presionado 5 segundos">' + PW.ui.anilloSVG() + '<span class="btn-mantener-ic">' + CANDADO + '</span></button>' +
      '<p class="limite-pista" aria-hidden="true">Mantén presionado…</p></div>';
    p.classList.add('visible');
    $('#lim-cerrar').onclick = cerrarPanel;
    PW.ui.mantener($('#lim-seguir'), 5000, elegirTiempo);
  }

  /** Paso 3: ¿cuánto tiempo más? (y acceso a la configuración de padres) */
  function elegirTiempo() {
    var p = panel();
    p.innerHTML = '<div class="limite-caja" role="dialog" aria-label="Tiempo extra">' +
      '<button class="cerrar" id="lim-cerrar" aria-label="Cerrar">×</button>' +
      '<p class="limite-texto">¿Cuánto tiempo más?</p>' +
      '<div class="limite-opciones">' + [5, 10, 15].map(function (m) {
        return '<button class="btn-3d btn-tiempo" data-min="' + m + '"><b>' + m + '</b><span>minutos</span></button>';
      }).join('') + '</div>' +
      '<button class="btn-panel" id="lim-config">Configuración de padres</button></div>';
    p.classList.add('visible');
    $('#lim-cerrar').onclick = cerrarPanel;
    PW.$$('.btn-tiempo', p).forEach(function (b) {
      PW.ui.boton(b, function () {
        var min = +b.getAttribute('data-min');
        cerrarPanel();
        if (alElegir) alElegir(min);
      });
    });
    $('#lim-config').onclick = function () { cerrarPanel(); PW.adulto.abrir('cfg'); };
  }

  function iniciar(cb) {
    alElegir = cb;
    var b = $('#candado');
    b.innerHTML = PW.ui.anilloSVG() + CANDADO;
    // Paso 1: mantener 3 s el candado (su globo explica qué hacer)
    PW.ui.mantener(b, 3000, mensajeAdulto);
  }

  PW.limite = {
    iniciar: iniciar,
    mostrar: function () { $('#candado').classList.add('visible'); $('#candado-globo').classList.add('visible'); },
    ocultar: function () { $('#candado').classList.remove('visible'); $('#candado-globo').classList.remove('visible'); cerrarPanel(); }
  };
})();
