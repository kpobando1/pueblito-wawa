/* =========================================================
   progreso.js — Estado persistente en localStorage
   Todo se guarda solo en este dispositivo (sin servidores).
   ========================================================= */
window.PW = window.PW || {};

(function () {
  'use strict';
  var CLAVE = 'pueblitoWawa.v1';
  var LUGARES = ['tiendita', 'cruce', 'huerto', 'plaza', 'casita'];

  function estadoInicial() {
    var despiertas = {}, retosHechos = {}, vecesHecha = {};
    LUGARES.forEach(function (l) { despiertas[l] = false; retosHechos[l] = false; vecesHecha[l] = 0; });
    return {
      version: 1,
      nombre: '',
      config: { limite: 20, sonido: true, voz: true, tarde: false, variasPorDia: false },
      offsetDias: 0,            // para "Simular día siguiente"
      diasVisitados: 0,         // días distintos en que se entró
      despiertas: despiertas,
      vecesHecha: vecesHecha,
      visitantesRecibidos: 0,
      plantita: { sembrada: false, especie: 0, etapa: 0, cosechas: 0 },
      retoPendiente: null,      // { lugar, idx }
      retosHechos: retosHechos,
      retosCumplidos: 0,
      pausasHechas: 0,
      fiestaPrimera: false,
      ultimaFiestaDia: 0,
      hoy: null                 // ver dia.js
    };
  }

  // Une un objeto guardado con la plantilla (por si faltan claves nuevas)
  function mezclar(base, guardado) {
    if (!guardado || typeof guardado !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (!(k in guardado)) return;
      var v = guardado[k];
      if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && v && typeof v === 'object') {
        base[k] = mezclar(base[k], v);
      } else {
        base[k] = v;
      }
    });
    if (guardado.hoy) base.hoy = guardado.hoy;
    return base;
  }

  var estado = estadoInicial();
  try {
    var txt = window.localStorage.getItem(CLAVE);
    if (txt) estado = mezclar(estadoInicial(), JSON.parse(txt));
  } catch (e) { /* almacenamiento no disponible: se usa memoria */ }

  function guardar() {
    try { window.localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) { /* sin persistencia */ }
  }

  function reiniciar() {
    estado = estadoInicial();
    PW.progreso.estado = estado;
    try { window.localStorage.removeItem(CLAVE); } catch (e) { }
  }

  PW.LUGARES = LUGARES;
  PW.progreso = {
    estado: estado,
    guardar: guardar,
    reiniciar: reiniciar,
    todasDespiertas: function () {
      return LUGARES.every(function (l) { return PW.progreso.estado.despiertas[l]; });
    },
    cuantasDespiertas: function () {
      return LUGARES.filter(function (l) { return PW.progreso.estado.despiertas[l]; }).length;
    }
  };
})();
