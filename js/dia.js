/* =========================================================
   dia.js — Días visitados, visitante del día, "Mi plantita",
   límite diario de pantalla y pueblito de noche.
   El progreso depende de los DÍAS que se vuelve, nunca del
   tiempo conectado.
   ========================================================= */
(function () {
  'use strict';
  var P = PW.progreso;
  var NUM_VISITANTES = 14;
  var ACCESORIOS = ['sombrero', 'bufanda', 'guirnalda'];

  function E() { return P.estado; }

  function clave(fecha) {
    var m = fecha.getMonth() + 1, d = fecha.getDate();
    return fecha.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (d < 10 ? '0' : '') + d;
  }

  function fechaHoy() {
    var f = new Date();
    f.setDate(f.getDate() + (E().offsetDias || 0));
    return clave(f);
  }

  function hoyNuevo(fecha) {
    return {
      fecha: fecha, contado: false, segundos: 0, actividades: [], cerrado: false,
      calentamiento: false, pausaHecha: false, visitanteVisto: false, retoPreguntado: false,
      plantaCrecio: false, plantaVista: false, retoHoy: null, fiesta: false, cosechaHoy: false
    };
  }

  /** Se llama al cargar la página: prepara el registro del día. */
  function preparar() {
    var f = fechaHoy();
    if (!E().hoy || E().hoy.fecha !== f) {
      E().hoy = hoyNuevo(f);
      P.guardar();
    }
  }

  /** Se llama al tocar "¡Entrar!": cuenta el día (una vez) y hace crecer la plantita. */
  function registrarEntrada() {
    var h = E().hoy;
    if (h.contado) return;
    h.contado = true;
    E().diasVisitados += 1;
    var pl = E().plantita;
    if (pl.sembrada) {
      if (pl.etapa < 5) { pl.etapa += 1; h.plantaCrecio = true; }
      else {
        // Ya estaba cosechada: se siembra una especie nueva
        pl.especie = (pl.especie + 1) % 4; pl.etapa = 0; pl.cosechas += 1; h.plantaCrecio = true;
      }
      if (pl.etapa === 5) h.cosechaHoy = true;
    }
    P.guardar();
  }

  /** Visitante esperado hoy (o null si ya se presentó). */
  function visitanteDeHoy() {
    if (E().hoy.visitanteVisto) return null;
    var n = E().visitantesRecibidos;
    return { idx: n % NUM_VISITANTES, vez: Math.floor(n / NUM_VISITANTES) + 1 };
  }

  function marcarVisitante() {
    if (E().hoy.visitanteVisto) return;
    E().hoy.visitanteVisto = true;
    E().visitantesRecibidos += 1;
    P.guardar();
  }

  /** Próximo visitante (para la silueta del cierre). */
  function proximoVisitante() {
    var n = E().visitantesRecibidos + (E().hoy.visitanteVisto ? 0 : 1);
    return n % NUM_VISITANTES;
  }

  /** Lista de visitantes que ya viven en el pueblito, con su accesorio. */
  function visitantesPresentes() {
    var N = E().visitantesRecibidos, lista = [];
    for (var i = 0; i < Math.min(N, NUM_VISITANTES); i++) {
      var veces = Math.floor((N - 1 - i) / NUM_VISITANTES) + 1;
      lista.push({ idx: i, accesorio: veces >= 2 ? ACCESORIOS[(veces - 2) % 3] : null });
    }
    return lista;
  }

  function variante() { return Math.max(0, E().diasVisitados - 1) % 3; }
  function indiceDia() { return Math.max(0, E().diasVisitados - 1); }

  /* ---------- Límite diario ---------- */
  var reloj = null, alLimite = null, avisado = false;
  function iniciarReloj(cb) {
    alLimite = cb;
    if (reloj) clearInterval(reloj);
    reloj = setInterval(function () {
      if (document.hidden) return;
      var h = E().hoy;
      if (h.cerrado) return;
      h.segundos += 1;
      if (h.segundos % 10 === 0) P.guardar();
      if (!avisado && limiteAlcanzado()) { avisado = true; if (alLimite) alLimite(); }
    }, 1000);
  }
  function limiteAlcanzado() { return E().hoy.segundos >= ((E().config.limite || 20) + (E().hoy.extraMin || 0)) * 60; }
  /** El adulto da más tiempo (5, 10 o 15 min) cuando Quindi ya se durmió. */
  function extender(min) {
    var h = E().hoy;
    // el tiempo extra se cuenta desde ahora: nuevo límite = usado + min
    h.extraMin = h.segundos / 60 + min - (E().config.limite || 20);
    h.cerrado = false; h.extendido = true;
    avisado = false;
    P.guardar();
  }

  function cerrarDia() { E().hoy.cerrado = true; P.guardar(); }
  function estaCerrado() { return !!E().hoy.cerrado; }

  function reabrirHoy() {
    var h = E().hoy;
    h.cerrado = false; h.segundos = 0; h.actividades = []; h.pausaHecha = false;
    P.guardar();
  }
  function simularDiaSiguiente() {
    E().offsetDias = (E().offsetDias || 0) + 1;
    E().hoy = hoyNuevo(fechaHoy());
    P.guardar();
  }

  function registrarActividad(lugar) {
    E().hoy.actividades.push(lugar);
    E().vecesHecha[lugar] = (E().vecesHecha[lugar] || 0) + 1;
    P.guardar();
  }

  PW.dia = {
    NUM_VISITANTES: NUM_VISITANTES,
    preparar: preparar,
    registrarEntrada: registrarEntrada,
    visitanteDeHoy: visitanteDeHoy,
    marcarVisitante: marcarVisitante,
    proximoVisitante: proximoVisitante,
    visitantesPresentes: visitantesPresentes,
    variante: variante,
    indiceDia: indiceDia,
    iniciarReloj: iniciarReloj,
    limiteAlcanzado: limiteAlcanzado,
    extender: extender,
    cerrarDia: cerrarDia,
    estaCerrado: estaCerrado,
    reabrirHoy: reabrirHoy,
    simularDiaSiguiente: simularDiaSiguiente,
    registrarActividad: registrarActividad,
    hoy: function () { return E().hoy; }
  };
})();
