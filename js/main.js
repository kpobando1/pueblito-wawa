/* =========================================================
   main.js — Arranque y navegación en 3D.
   Flujo de una visita: inicio 3D (Quindi y 5 botones) → entrar →
   saludo → reto en casa → calentamiento → visitante → plantita →
   UNA actividad 3D → celebración y reto → vuelta al inicio →
   pausa activa → "¿salimos a jugar?" → baile → noche.
   (En modo prueba del adulto se pueden hacer varias.)
   Para probar una actividad directo: index.html?actividad=casita
   ========================================================= */
(function () {
  'use strict';
  var $ = PW.$, T = THREE, M3 = PW.M3, W = PW.W3, O = PW.O3, I = PW.Inicio;
  var E = function () { return PW.progreso.estado; };
  var M = { modo: 'inicio', lugar: null, sesion: null, sInicio: null, esc: null, cierrePendiente: false };
  PW.reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var NOMBRES = {
    tiendita: { lugar: 'la tiendita', amigo: '¡Doña Rosita es tu amiga!', fin: '¡Wow, ya sabemos ahorrar!' },
    cruce: { lugar: 'el cruce', amigo: '¡El agente es tu amigo!', fin: '¡Wow, ya sabemos cruzar seguros!' },
    huerto: { lugar: 'el huerto', amigo: '¡Mama Juana es tu amiga!', fin: '¡Wow, ya cuidamos la Tierra!' },
    plaza: { lugar: 'la plaza', amigo: '¡Sofi y Mateo son tus amigos!', fin: '¡Wow, ya sabemos compartir!' },
    casita: { lugar: 'la casita', amigo: '¡Michi es tu amigo!', fin: '¡Wow, conocemos nuestras emociones!' }
  };
  var ORDEN = ['tiendita', 'cruce', 'huerto', 'plaza', 'casita'];
  var PRUEBA = (function () { var m = /[?&]actividad=([a-z]+)/.exec(location.search); return m && ORDEN.indexOf(m[1]) >= 0 ? m[1] : null; })();

  function variasPermitidas() { return !!E().config.variasPorDia || !!PW.dia.hoy().extendido; }
  function yaHizoHoy() { return PW.dia.hoy().actividades.length >= 1; }
  function sugerido() {
    var h = PW.dia.hoy();
    var pend = ORDEN.filter(function (l) { return !E().despiertas[l]; });
    if (pend.length) return pend[0];
    var noHoy = ORDEN.filter(function (l) { return h.actividades.indexOf(l) < 0; });
    return noHoy[PW.dia.indiceDia() % Math.max(1, noHoy.length)] || 'plaza';
  }

  /* =========================================================
     ESCENA DE INICIO (Quindi, 5 botones, visitantes, retos)
     ========================================================= */
  /* Objetos que aparecen al cumplir el reto en casa (uno por actividad) */
  var RETO_OBJ = {
    tiendita: function () { var o = O.chanchito(); o.scale.setScalar(0.8); return o; },
    cruce: function () { var o = O.semaforo(0.8); o.scale.setScalar(0.7); return o; },
    huerto: function () { var o = O.regadera(); o.scale.setScalar(1.1); return o; },
    plaza: function () { var o = O.corazon(); o.position.y = 0.45; o.scale.setScalar(1.2); return o; },
    casita: function () { var o = O.globoCalma(); o.position.y = 0.75; o.scale.setScalar(0.4); return o; }
  };
  /* Lugares donde viven los visitantes que ya llegaron */
  var CASITAS_VIS = [[-3.7, 0.6, 0.7], [3.8, 0.4, -0.6], [-3.3, -1.2, 0.5], [3.4, -1.5, -0.4], [-4.3, 1.9, 0.9]];

  function ponerReto(e, lugar, animado) {
    var b = e.botones[lugar];
    // Insignia arriba a la derecha de su botón (antes estaba al pie y quedaba sobre la cinta con el título)
    var g = new T.Group(); g.position.set(b.position.x + 0.5, b.position.y + 0.42, b.position.z + 0.3);
    var o = RETO_OBJ[lugar](); o.scale.multiplyScalar(0.55); g.add(o); e.three.add(g);
    M3.tocable(g, { radioIman: 40, alTocar: function () { M3.chispas(g, 6); PW.audio.tocar('campanita'); PW.A3.rebotar(g); } });
    if (animado) { g.scale.setScalar(0.01); M3.animar(0.7, function (k) { g.scale.setScalar(0.01 + k * 0.99); }, 'rebote'); }
    return g;
  }

  function ponerVecinos(e) {
    var presentes = PW.dia.visitantesPresentes(), h = PW.dia.hoy(), deHoy = PW.dia.visitanteDeHoy();
    if (h.visitanteVisto && presentes.length) { var ult = presentes.pop(); I.ponerVisitante(e, ult.idx, ult.accesorio); }
    // Los vecinos viven en la fila de adelante (inicio3d.js → e.puestos.vecinos): ahí ningún botón ni cinta los tapa
    var casitas = (e.puestos && e.puestos.vecinos) || CASITAS_VIS;
    presentes.filter(function (v) { return !deHoy || v.idx !== deHoy.idx; }).slice(-casitas.length).forEach(function (v, i) {
      var a = PW.P3.visitante(v.idx, v.accesorio), p = casitas[i];
      a.en(e, 'vecino' + v.idx, p[0], 0.06, p[1], p[2]);
      a.grupo.scale.setScalar(e.escFila || 0.85); a.plegado = true;
      M3.tocable(a.grupo, { alTocar: function () { a.saltar(0.3); M3.corazones(a.grupo, 3); PW.P3.hablaVisitante(a, a.datos.frases[0]); } });
    });
  }

  function crearInicio(o) {
    var e = I.crear(o);
    ponerVecinos(e);
    ORDEN.forEach(function (l) { if (E().retosHechos[l]) ponerReto(e, l, false); });
    return e;
  }

  function finInicio() { if (M.sInicio) M.sInicio.fin(); M.sInicio = null; }

  /** Cambia a la escena de inicio (con vuelo de cámara). */
  async function irAlInicio(o) {
    finInicio();
    M.esc = await M3.cambiarEscena(function () { return crearInicio(o); }, { vuelo: PW.reducido ? 0.6 : 1.4 });
    M.sInicio = PW.sesion();
    return M.esc;
  }

  /** Los 5 botones responden al toque; los pendientes laten. */
  function activarBotones(disponible) {
    var e = M.esc; if (!e) return;
    var sug = sugerido();
    ORDEN.forEach(function (l) {
      var b = e.botones[l];
      M3.tocable(b, { radioIman: 80, alTocar: function () { elegirLugar(l); } });
      M3.guiar(b, disponible && (!E().despiertas[l] || l === sug));
    });
  }
  function desactivarBotones() {
    var e = M.esc; if (!e) return;
    ORDEN.forEach(function (l) { var b = e.botones[l]; M3.guiar(b, false); M3.quitarTocable(b); });
  }

  /* ---------------- Pantalla de entrada ---------------- */
  function letrasDe(txt) {
    // Cada palabra va junta (no se corta a la mitad al pasar de línea)
    var i = 0;
    return txt.split(' ').map(function (pal) {
      return '<span class="palabra" style="display:inline-flex;white-space:nowrap">' + pal.split('').map(function (ch) {
        return '<span class="letra" style="--i:' + (i++) + '">' + PW.escapar(ch) + '</span>';
      }).join('') + '</span>';
    }).join('<span class="esp"></span>');
  }
  function mostrarEntrada() {
    // Primera vez (o "No soy yo"): primero se registra el nombre
    if (!PW.nombre()) { mostrarRegistro(); return; }
    M.modo = 'entrada';
    var capa = $('#capa-entrada');
    capa.className = 'visible';
    capa.innerHTML = '<div class="entrada-cartel evitar-quindi"><svg class="cartel-svg" viewBox="0 0 600 200" preserveAspectRatio="none">' +
      '<path d="M120 0 V40 M480 0 V40" stroke="#8A5A3C" stroke-width="6"/>' +
      '<rect x="20" y="36" width="560" height="150" rx="40" fill="url(#g-madera)" stroke="#3D2C4E" stroke-width="6"/>' +
      '<rect x="36" y="50" width="528" height="122" rx="30" fill="#FFF3E0" opacity=".18"/>' +
      '<path d="M60 60 H540" stroke="#FFFFFF" stroke-width="6" opacity=".25" stroke-linecap="round"/></svg>' +
      '<h1 class="titulo">' + letrasDe('Pueblito Wawa') + '</h1></div>' +
      '<p class="hola-nombre evitar-quindi">¡Hola de nuevo, <b>' + PW.escapar(PW.nombre()) + '</b>!</p>' +
      '<button class="btn-3d btn-entrar evitar-quindi" id="btn-entrar" aria-label="Entrar"><span class="entrar-icono">' + PW.icono('mano') + '</span><span>¡Entrar!</span></button>' +
      '<button class="btn-no-soy" id="btn-no-soy">No soy yo</button>';
    PW.ui.boton($('#btn-entrar'), entrar, 'chispa');
    PW.ui.boton($('#btn-no-soy'), function () { mostrarRegistro(true); });
  }

  /** "¿Cómo te llamas?": el adulto escribe el nombre; se guarda en el dispositivo. */
  function mostrarRegistro(cambiar) {
    M.modo = 'entrada';
    var capa = $('#capa-entrada');
    capa.className = 'visible registro';
    capa.innerHTML = '<div class="tarjeta-nombre evitar-quindi">' +
      '<div class="nombre-burbuja" aria-hidden="true">' + PW.icono('pregunta') + '</div>' +
      '<h1 class="titulo-nombre">' + letrasDe('¿Cómo te llamas?') + '</h1>' +
      '<input id="campo-nombre" class="campo-nombre" type="text" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Tu nombre" aria-label="Nombre del niño o niña">' +
      '<button class="btn-3d btn-entrar btn-listo-nombre" id="btn-nombre-listo" aria-label="¡Listo!"><span class="entrar-icono">' + PW.icono('listo') + '</span><span>¡Listo!</span></button>' +
      '</div>';
    var campo = $('#campo-nombre'), dicho = false;
    if (cambiar) campo.value = '';
    function preguntar() { dicho = true; PW.voz.hablar('¿Cómo te llamas?', { instruccion: true, interrumpir: true }); }
    // La voz necesita un primer toque en celulares: se repite al tocar el campo
    var activo = navigator.userActivation ? navigator.userActivation.hasBeenActive : false;
    setTimeout(preguntar, 600);
    campo.addEventListener('pointerdown', function () { if (!activo) { activo = true; preguntar(); } });
    function listo() {
      var n = campo.value.replace(/\s+/g, ' ').trim().slice(0, 14);
      if (!n) {
        campo.classList.remove('sacude'); void campo.offsetWidth; campo.classList.add('sacude');
        campo.focus();
        PW.voz.hablar('Escribe tu nombre, por favor.', { interrumpir: true });
        return;
      }
      n = n.charAt(0).toUpperCase() + n.slice(1);
      E().nombre = n; PW.progreso.guardar();
      campo.blur();
      PW.particulas.confeti(30);
      entrar();
    }
    PW.ui.boton($('#btn-nombre-listo'), listo, 'chispa');
    campo.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') listo(); });
    if (!dicho && window.innerWidth > 700) setTimeout(function () { try { campo.focus({ preventScroll: true }); } catch (e) { } }, 900);
  }

  async function entrar() {
    if (M.modo !== 'entrada') return;
    M.modo = 'saludo';
    PW.audio.iniciar();
    PW.audio.fondo('pueblo');
    PW.dia.registrarEntrada();
    PW.dia.iniciarReloj(alLimite);
    $('#capa-entrada').classList.remove('visible');
    $('#barra').classList.add('visible');
    if (M.listoInicio) { await M.listoInicio; M.listoInicio = null; }
    if (PRUEBA) { M.modo = 'pueblo'; entrarActividad(PRUEBA); return; }
    await PW.esperar(400);
    PW.guia.celebrar();
    var nom = PW.nombre();
    var primera = E().diasVisitados === 1 && PW.progreso.cuantasDespiertas() === 0;
    if (primera) await PW.voz.hablar([nom ? '¡Hola, ' + nom + '!' : '¡Hola! Soy Quindi.', '¡Despertemos el pueblito!'], { interrumpir: true });
    else await PW.voz.hablar([nom ? '¡Hola de nuevo, ' + nom + '!' : '¡Hola de nuevo!', '¡Qué alegría verte!'], { interrumpir: true });
    await inicioDelDia();
  }

  async function inicioDelDia() {
    var h = PW.dia.hoy(), rp = E().retoPendiente;
    // 1) ¿Hicieron el reto en casa?
    if (rp && rp.fecha !== h.fecha && !h.retoPreguntado) {
      h.retoPreguntado = true; PW.progreso.guardar();
      var si = await PW.ui.preguntaReto(rp.lugar, rp.idx);
      if (si) await cumplirReto(rp.lugar);
      else await PW.voz.hablar('¡Cuando puedan!', { interrumpir: true });
    }
    // 2) Calentamiento (con música y guía)
    if (!h.calentamiento) {
      M.modo = 'movimiento';
      finInicio();
      await PW.movimiento.calentamiento();
      h.calentamiento = true; PW.progreso.guardar();
      M.modo = 'transicion';
      await irAlInicio();
    }
    // 3) Visitante del día
    if (PW.dia.visitanteDeHoy()) await llegaVisitante();
    // 4) Mi plantita
    if (h.plantaCrecio && !h.plantaVista) await verPlantita();
    // 5) Fiesta cada 7 días visitados
    if (E().fiestaPrimera && !h.fiesta && E().diasVisitados - E().ultimaFiestaDia >= 7) await fiesta();
    modoInicio(true);
  }

  async function cumplirReto(lugar) {
    E().retosHechos[lugar] = true; E().retosCumplidos += 1; E().retoPendiente = null;
    PW.progreso.guardar();
    var e = M.esc, g = ponerReto(e, lugar, true);
    var p = g.position.clone();
    await M3.irCamara(p.clone().add(new T.Vector3(0, 1.3, 3)), p.clone().add(new T.Vector3(0, 0.4, 0)), 1.1);
    M3.chispas(g, 14);
    PW.audio.tocar('despertar');
    PW.guia.celebrar();
    await PW.voz.hablar(['¡Bravo, familia!', '¡Miren lo que apareció!'], { interrumpir: true });
    await M3.volverVista(1);
  }

  async function llegaVisitante() {
    var v = PW.dia.visitanteDeHoy();
    var acc = v.vez >= 2 ? ['sombrero', 'bufanda', 'guirnalda'][(v.vez - 2) % 3] : null;
    M.modo = 'visitante';
    PW.voz.hablar(v.vez >= 2 ? '¡Un amigo vuelve de paseo!' : '¡Llega un visitante!');
    await I.llegaVisitante(M.esc, v.idx, acc);
    PW.dia.marcarVisitante();
    await PW.voz.hablar('¡Ahora vive en el pueblito!');
  }

  async function verPlantita() {
    var h = PW.dia.hoy(), pl = E().plantita, e = M.esc;
    h.plantaVista = true; PW.progreso.guardar();
    if (!pl.sembrada || !e) return;
    M.modo = 'plantita';
    var p = I.ponerPlantita(e, true);
    await M3.irCamara(new T.Vector3(p.position.x + 1.1, 1.5, p.position.z + 2.5), new T.Vector3(p.position.x + 0.3, 0.6, p.position.z), 1.1);
    PW.audio.tocar('despertar');
    await M3.animar(1, function (k) { p.scale.setScalar(0.01 + k * 0.99); }, 'rebote');
    M3.chispas(p, 12);
    if (PW.nombre()) await PW.voz.hablar('¡Es la plantita de ' + PW.nombre() + '!');
    if (h.cosechaHoy) {
      PW.particulas.confeti(24); PW.guia.celebrar();
      await PW.voz.hablar(['¡Tu plantita dio frutos!', '¡Qué buen cuidado!']);
    } else if (pl.etapa === 0) {
      await PW.voz.hablar(['¡Una semilla nueva!', '¡Mañana veremos cuánto creció!']);
    } else {
      await PW.voz.hablar(['¡Mira cuánto creció tu plantita!', '¡Mañana crecerá más!']);
    }
    await M3.volverVista(1);
  }

  async function fiesta() {
    var h = PW.dia.hoy();
    h.fiesta = true; E().fiestaPrimera = true; E().ultimaFiestaDia = E().diasVisitados;
    PW.progreso.guardar();
    M.modo = 'fiesta';
    finInicio();
    await PW.fiesta.iniciar();
    M.modo = 'transicion';
    await irAlInicio();
  }

  /* ---------------- Modo inicio (elegir actividad) ---------------- */
  function modoInicio(hablarInstr) {
    M.modo = 'pueblo';
    PW.audio.fondo('pueblo');
    if (PW.dia.limiteAlcanzado() || M.cierrePendiente) { iniciarCierre(); return; }
    var hizo = yaHizoHoy(), btn = $('#btn-descansar');
    activarBotones(!hizo || variasPermitidas());
    btn.classList.toggle('visible', hizo);
    btn.classList.toggle('guiado', hizo);
    M3.volverVista(1);
    if (hablarInstr === false) return;
    if (hizo) PW.voz.hablar(['¡Qué buen trabajo hoy!', '¿Salimos a jugar afuera?'], { instruccion: true });
    else if (M.sInicio && M.esc) I.explicar(M.sInicio, M.esc);
  }

  function elegirLugar(lugar) {
    if (M.modo !== 'pueblo') return;
    if (yaHizoHoy()) preguntarOtra(lugar);
    else entrarActividad(lugar);
  }

  /** Ya hizo su actividad de hoy: invitar a jugar fuera de la pantalla. */
  function preguntarOtra(lugar) {
    if (M.modo !== 'pueblo') return;
    M.modo = 'pregunta';
    var capa = $('#capa-modal'), varias = variasPermitidas();
    capa.innerHTML = '<div class="tarjeta tarjeta-otra entra"><div class="tarjeta-cinta">' + PW.icono('cuerpo') + '</div>' +
      '<div class="otra-ilus"><svg viewBox="0 0 300 170"><rect width="300" height="170" rx="20" fill="url(#g-cielo-dia)"/>' +
      '<circle cx="250" cy="38" r="20" fill="url(#g-sol-disco)" class="c2"/>' + PW.arte.A.nube(70, 40, 0.35) + PW.arte.A.arbol(270, 132, 0.5) +
      '<path d="M0 120 Q150 100 300 120 V170 H0Z" fill="url(#g-pasto)"/>' +
      '<g transform="translate(90 160) scale(.42)" class="corre">' + PW.arte.personajes.sofi('celebra') + '</g>' +
      '<g transform="translate(200 160) scale(.42)" class="corre">' + PW.arte.personajes.mateo('celebra') + '</g>' +
      '<circle cx="146" cy="128" r="13" fill="url(#g-rojo)" class="c2"/></svg></div>' +
      '<div class="fila-botones"><button class="btn-3d btn-grande btn-verde" id="otra-jugar" aria-label="¡A jugar afuera!">' + PW.icono('cuerpo') + '</button>' +
      (varias ? '<button class="btn-3d btn-grande btn-amarillo" id="otra-mas" aria-label="Otra actividad">' + PW.icono('casa') + '</button>' : '') + '</div></div>';
    capa.classList.add('visible');
    (async function () {
      await PW.voz.hablar(['Ya usamos mucho la pantalla hoy.', '¿Quieres salir a jugar?'], { instruccion: true, interrumpir: true });
      // Cada botón se ilumina (el otro se apaga), una pausa, y recién se dice cuál es
      var ops = [{ el: $('#otra-jugar'), frase: ['¡Afuera!', 'A jugar afuera.'] }];
      if (varias) ops.push({ el: $('#otra-mas'), frase: ['¡Adentro!', 'Otro juego aquí.'] });
      for (var i = 0; i < ops.length; i++) {
        if (M.modo !== 'pregunta') return;
        await PW.esperar(450);
        ops.forEach(function (o, k) { o.el.classList.toggle('nombrando', k === i); o.el.classList.toggle('atenuado', k !== i); });
        PW.audio.tocar('campanita');
        await PW.esperar(500);
        if (M.modo !== 'pregunta') return;
        await PW.voz.hablar(ops[i].frase);
        await PW.esperar(600);
      }
      ops.forEach(function (o) { o.el.classList.remove('nombrando', 'atenuado'); });
      if (M.modo !== 'pregunta') return;
      PW.ui.guiar($('#otra-jugar'), true);
    })();
    function cerrar(fn) {
      capa.onclick = null;
      var t = $('.tarjeta', capa); if (t) t.classList.add('sale');
      setTimeout(function () { capa.classList.remove('visible'); capa.innerHTML = ''; fn(); }, 380);
    }
    PW.ui.boton($('#otra-jugar'), function () { cerrar(function () { M.modo = 'pueblo'; iniciarCierre(); }); });
    if (varias) PW.ui.boton($('#otra-mas'), function () {
      cerrar(async function () {
        M.modo = 'movimiento';
        desactivarBotones();
        await PW.voz.hablar('Primero, ¡una pausa activa!', { interrumpir: true });
        finInicio();
        await PW.movimiento.pausaActiva();
        M.esc = null;
        M.modo = 'pueblo';
        entrarActividad(lugar);
      });
    });
    capa.onclick = function (e) { if (e.target === capa) cerrar(function () { modoInicio(false); }); };
  }

  /* ---------------- Entrar y salir de una actividad ---------------- */
  async function entrarActividad(lugar) {
    if (M.modo !== 'pueblo' || !PW.actividades[lugar]) return;
    M.modo = 'transicion'; M.lugar = lugar;
    PW.voz.callar();
    finInicio();
    PW.audio.tocar('chispa');
    PW.audio.fondo('actividad');
    var btn = $('#btn-descansar'); btn.classList.remove('visible', 'guiado');
    var boton = M.esc && M.esc.botones[lugar];
    if (boton) { desactivarBotones(); M3.resaltar(boton, true); M3.chispas(boton, 12); }
    var act = PW.actividades[lugar], e;
    try {
      e = await M3.cambiarEscena(act.crear, { zoomA: boton, vuelo: PW.reducido ? 0.6 : 1.4 });
    } catch (err) {
      console.error('[actividad] No se pudo crear la escena de ' + lugar, err);
      M.modo = 'transicion'; await irAlInicio(); modoInicio(false); return;
    }
    M.esc = null;
    M.modo = 'actividad';
    M.sesion = PW.sesion();
    PW.ui.huellitas(true);
    // Cartel con el área y el título divertido; Quindi lo dice en voz alta
    var sesionTitulo = M.sesion;
    await mostrarTitulo(lugar);
    if (!sesionTitulo.vivo) return;
    var ctx = {
      s: M.sesion,
      lugar: lugar,
      variante: PW.dia.variante(),
      paso: function (n) { PW.ui.progreso(n); },
      terminar: function () { terminarActividad(lugar, ctx.s); }
    };
    try {
      var pr = act.iniciar(e, ctx);
      if (pr && pr.catch) pr.catch(function (err) { console.error('[actividad] Error en ' + lugar, err); });
    } catch (err) { console.error('[actividad] Error en ' + lugar, err); }
  }

  /** Cinta arriba (sin tapar personajes) con el área y el título; Quindi lo dice. */
  function mostrarTitulo(lugar) {
    var t = PW.TITULOS[lugar];
    var c = PW.html('<div class="cinta-titulo" style="--color:' + t.color + '" role="status"><span class="ct-area">' + t.area + '</span><span class="ct-titulo">' + t.titulo + '</span></div>');
    $('#capa-ui').appendChild(c);
    requestAnimationFrame(function () { c.classList.add('visible'); });
    PW.audio.tocar('campanita');
    return PW.voz.hablar(I.frases(lugar), { interrumpir: true }).then(function () {
      setTimeout(function () { c.classList.remove('visible'); setTimeout(function () { c.remove(); }, 500); }, 600);
    });
  }

  async function terminarActividad(lugar, s) {
    if (!s.vivo || M.modo !== 'actividad') return;
    M.modo = 'celebrando';
    PW.ui.progreso(3);
    await PW.ui.celebrar(NOMBRES[lugar].fin);
    if (!s.vivo) return;
    var idx = (E().vecesHecha[lugar] || 0) % 2;
    PW.dia.registrarActividad(lugar);
    E().retoPendiente = { lugar: lugar, idx: idx, fecha: PW.dia.hoy().fecha };
    PW.dia.hoy().retoHoy = { lugar: lugar, idx: idx };
    PW.progreso.guardar();
    await PW.ui.tarjetaReto(lugar, idx);
    if (!s.vivo) return;
    salirActividad(true);
  }

  async function salirActividad(completada) {
    if (M.modo === 'transicion') return;
    if (M.sesion) M.sesion.fin();
    M.sesion = null;
    PW.voz.callar();
    PW.voz.olvidarInstruccion();
    PW.ui.huellitas(false);
    var capa = $('#capa-modal'); capa.classList.remove('visible'); capa.innerHTML = '';
    var lugar = M.lugar;
    M.modo = 'transicion';
    PW.audio.fondo('pueblo');
    await irAlInicio();
    if (completada) {
      var e = M.esc, b = e.botones[lugar];
      if (!E().despiertas[lugar]) {
        E().despiertas[lugar] = true; PW.progreso.guardar();
        // La cámara va al botón de la actividad, que se enciende y celebra
        var p = b.position.clone(), dir = new T.Vector3(0, 1.2, 6).sub(p).normalize();
        await M3.irCamara(p.clone().add(dir.multiplyScalar(2.6)), p, 1.1);
        PW.audio.tocar('despertar');
        M3.resaltar(b, true); M3.chispas(b, 20); PW.particulas.confeti(20);
        PW.guia.celebrar();
        await PW.voz.hablar(['¡Despertó ' + NOMBRES[lugar].lugar + '!', NOMBRES[lugar].amigo]);
        M3.resaltar(b, false);
        await M3.volverVista(1);
        if (PW.progreso.todasDespiertas() && !E().fiestaPrimera) {
          await PW.voz.hablar('¡Todo el pueblito despertó!');
          await fiesta();
        }
      } else {
        M3.chispas(b, 10);
      }
      // Pausa activa después de cada actividad (en su propia escena 3D)
      M.modo = 'movimiento';
      await PW.voz.hablar('¡Ahora, a mover el cuerpo!');
      finInicio();
      await PW.movimiento.pausaActiva();
      M.modo = 'transicion';
      await irAlInicio();
      if (PW.dia.limiteAlcanzado() || M.cierrePendiente) { M.modo = 'pueblo'; iniciarCierre(); return; }
    }
    modoInicio(true);
  }

  /* ---------------- Ritual de cierre ---------------- */
  async function iniciarCierre(porBoton) {
    if (M.modo === 'cierre' || M.modo === 'noche') return;
    M.modo = 'cierre'; M.cierrePendiente = false;
    desactivarBotones();
    $('#btn-descansar').classList.remove('visible', 'guiado');
    // Si el niño tocó el botón de dormir, primero se le avisa qué va a pasar
    if (porBoton === true) await PW.voz.hablar(['Aplastaste el botón para ir a dormir.', 'El juego se pausará hasta mañana.'], { interrumpir: true, instruccion: true });
    await PW.voz.hablar(['¡Qué buen día!', '¡Bailemos juntos!'], { interrumpir: !porBoton });
    finInicio();
    await PW.movimiento.baile();
    await irAlInicio();
    M.modo = 'cierre';
    await siluetaManana();
    // Si hoy no se vio un reto (por ejemplo, se cerró por tiempo), se muestra uno
    var rh = PW.dia.hoy().retoHoy;
    if (!rh && E().retoPendiente) await PW.ui.tarjetaReto(E().retoPendiente.lugar, E().retoPendiente.idx);
    PW.dia.cerrarDia();
    await anochecer(true);
  }

  async function siluetaManana() {
    var idx = PW.dia.proximoVisitante();
    var capa = $('#capa-modal');
    capa.innerHTML = '<div class="tarjeta tarjeta-silueta entra"><div class="tarjeta-cinta">' + PW.icono('estrella') + '</div>' +
      '<div class="silueta">' + PW.arte.visitantes.svg(idx, null, 'en-sombra') + '<span class="interroga">?</span></div>' +
      '<button class="btn-3d btn-grande btn-verde" id="sil-ok" aria-label="Listo">' + PW.icono('listo') + '</button></div>';
    capa.classList.add('visible');
    var habla = PW.voz.hablar(['¡Mañana llega alguien especial!', '¿Quién será?'], { instruccion: true });
    await new Promise(function (r) {
      var hecho = false;
      function cerrar() { if (hecho) return; hecho = true; var tj = $('.tarjeta', capa); if (tj) tj.classList.add('sale'); setTimeout(function () { capa.classList.remove('visible'); capa.innerHTML = ''; r(); }, 380); }
      habla.then(function () { setTimeout(cerrar, 2500); });
      PW.ui.boton($('#sil-ok'), cerrar);
    });
  }

  async function anochecer(animado) {
    M.modo = 'noche';
    PW.ui.huellitas(false);
    desactivarBotones();
    $('#barra').classList.add('visible');
    $('#btn-descansar').classList.remove('visible', 'guiado');
    var e = M.esc;
    if (animado && e) {
      PW.audio.fondo('noche');
      setTimeout(function () { PW.audio.detenerFondo(); }, 30000);
      M3.volverVista(1);
      await PW.voz.hablar('El sol se va a dormir.');
      await I.atardecer(e);
      PW.audio.tocar('noche');
      await I.noche(e, true);
    }
    var nom = PW.nombre();
    $('#cartel-noche .noche-nombre').textContent = nom ? '¡Hasta mañana, ' + nom + '!' : '';
    $('#cartel-noche').classList.add('visible');
    PW.limite.mostrar();
    if (animado) await PW.voz.hablar(['¡Ahora a jugar afuera!', nom ? '¡Nos vemos mañana, ' + nom + '!' : '¡Nos vemos mañana!']);
    else PW.voz.hablar('Volvemos mañana.');
  }

  /* ---------------- Límite diario ---------------- */
  function alLimite() {
    if (M.modo === 'pueblo') iniciarCierre();
    else if (M.modo !== 'cierre' && M.modo !== 'noche') M.cierrePendiente = true;
  }

  /** El adulto dio más tiempo (candado): amanece, Quindi despierta y se sigue jugando. */
  async function extenderTiempo(min) {
    if (M.modo !== 'noche') return;
    PW.dia.extender(min);
    M.modo = 'transicion';
    PW.limite.ocultar();
    $('#cartel-noche').classList.remove('visible');
    PW.voz.callar();
    PW.audio.fondo('pueblo');
    if (M.esc && M.esc.botones) {
      await M3.volverVista(0.8);
      PW.audio.tocar('despertar');
      await I.despertar(M.esc);
    } else await irAlInicio();
    if (!M.sInicio) M.sInicio = PW.sesion();
    PW.particulas.confeti(24);
    M.cierrePendiente = false;
    var nom = PW.nombre();
    await PW.voz.hablar([nom ? '¡Hola otra vez, ' + nom + '!' : '¡Hola otra vez!', '¡A jugar un ratito más!'], { interrumpir: true });
    M.modo = 'pueblo';
    modoInicio(true);
  }

  /* ---------------- Barra superior ---------------- */
  function iniciarBarra() {
    $('#btn-casa').innerHTML = PW.icono('casa');
    $('#btn-oreja').innerHTML = PW.icono('oreja');
    pintarSonido();
    PW.ui.boton($('#btn-casa'), function () {
      if (M.modo === 'actividad' || M.modo === 'celebrando') salirActividad(false);
      else if (M.modo === 'movimiento' || M.modo === 'cierre') PW.movimiento.terminarYa();
      else if (M.modo === 'fiesta') PW.fiesta.terminarYa();
      else if (M.modo === 'pregunta') { var c = $('#capa-modal'); if (c.onclick) c.onclick({ target: c }); }
      else if (M.modo === 'pueblo') PW.voz.hablar(yaHizoHoy() && !variasPermitidas() ? '¿Salimos a jugar afuera?' : 'Toca un botón.', { interrumpir: true });
      else if (M.modo === 'noche') PW.voz.hablar('Volvemos mañana.', { interrumpir: true });
    });
    PW.ui.boton($('#btn-oreja'), function () { PW.voz.repetir(); });
    PW.ui.boton($('#btn-sonido'), function () {
      E().config.sonido = !E().config.sonido;
      PW.progreso.guardar(); PW.audio.actualizarVolumen(); pintarSonido();
    });
    $('#btn-descansar').innerHTML = PW.icono('cuerpo') + '<span>' + PW.icono('luna') + '</span>';
    PW.ui.boton($('#btn-descansar'), function () { if (M.modo === 'pueblo') iniciarCierre(true); });
    $('#cartel-noche .luna-ic').innerHTML = PW.icono('luna');
    PW.limite.iniciar(extenderTiempo);
  }
  function pintarSonido() {
    $('#btn-sonido').innerHTML = PW.icono(E().config.sonido ? 'sonido' : 'silencio');
    $('#btn-sonido').setAttribute('aria-label', E().config.sonido ? 'Silenciar' : 'Activar sonido');
  }

  PW.aplicarModoTarde = function () { document.body.classList.toggle('modo-tarde', !!E().config.tarde); };

  /* ---------------- Arranque ---------------- */
  async function iniciar() {
    window.addEventListener('error', function (ev) { document.documentElement.setAttribute('data-error', String(ev.message)); });
    window.addEventListener('unhandledrejection', function (ev) { document.documentElement.setAttribute('data-error', String(ev.reason && ev.reason.message || ev.reason)); });
    $('#pw-defs').innerHTML = '<defs>' + PW.arte.defs() + '</defs>';
    PW.dia.preparar();
    PW.particulas.iniciar();
    M3.iniciar($('#mundo3d'));
    iniciarBarra();
    PW.aplicarModoTarde();
    PW.adulto.iniciar();
    if (PW.dia.estaCerrado() && !PRUEBA) {
      $('#capa-entrada').classList.remove('visible');
      await irAlInicio({ noche: true });
      anochecer(false);
      return;
    }
    // La entrada (o el registro del nombre) aparece enseguida, sin esperar el vuelo de cámara
    M.listoInicio = irAlInicio();
    mostrarEntrada();
  }

  PW.main = {
    modo: function () { return M.modo; },
    salirActividad: salirActividad,
    entrarActividad: entrarActividad,
    extenderTiempo: extenderTiempo,
    pintarPlantita: function () { if (M.esc && M.esc.plantita && M.modo === 'pueblo' && PW.progreso.estado.plantita.sembrada) { var p = I.ponerPlantita(M.esc, false); p.scale.setScalar(1); } }
  };
  PW.actividades = PW.actividades || {};
  document.addEventListener('DOMContentLoaded', iniciar);
})();
