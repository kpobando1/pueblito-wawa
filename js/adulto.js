/* =========================================================
   adulto.js — RINCÓN DEL ADULTO / DOCENTE
   Se abre manteniendo presionado el ícono 3 segundos.
   Fichas pedagógicas, configuración, recomendaciones de uso
   sano de pantallas, estado del pueblito y herramientas.
   ========================================================= */
(function () {
  'use strict';
  var $ = PW.$;
  function E() { return PW.progreso.estado; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var FICHAS = [
    {
      id: 'tiendita', titulo: 'La Tiendita del Ahorro', insercion: 'Educación Financiera',
      inteligencias: 'Lógico-matemática · Interpersonal',
      objetivo: 'Diferenciar necesidades de deseos, contar y relacionar cantidades con un precio, y valorar el ahorro como medio para cumplir metas.',
      pasos: ['Necesito o quiero: clasifica 6 objetos en la canasta (necesito) o la nube (quiero).', 'Pagar: entrega monedas una a una hasta completar el precio de 3 frutas (2, 3 y 4).', 'La alcancía: guarda las monedas que sobran y descubre el "sueño" (una cometa).'],
      aula: 'Armar una tiendita con material reciclado; contar con semillas o tapas; conversar sobre "algo que quiero y cómo puedo ahorrar".',
      hogar: 'Alcancía con una botella; jugar a la tiendita con frutas reales y monedas.'
    },
    {
      id: 'cruce', titulo: 'El Cruce Seguro', insercion: 'Seguridad Vial y Movilidad Sostenible',
      inteligencias: 'Corporal-kinestésica · Espacial',
      objetivo: 'Reconocer el significado de los colores del semáforo, cruzar por el paso cebra con un adulto e identificar situaciones seguras y peligrosas.',
      pasos: ['Semáforo en movimiento: el niño se mueve de verdad (estatua, marcha, atento).', 'Ayuda a cruzar: tocar "¡Cruzar!" solo con el muñequito verde (3 cruces).', '¿Seguro o peligroso?: 4 situaciones con pulgar arriba o abajo.'],
      aula: 'Juego del semáforo en el patio; dibujar un paso cebra con tiza; recorrido de observación con la familia.',
      hogar: 'Jugar al semáforo; buscar un paso cebra en un paseo de la mano de un adulto.'
    },
    {
      id: 'huerto', titulo: 'El Huerto de la Minga', insercion: 'Educación para el Desarrollo Sostenible',
      inteligencias: 'Naturalista · Corporal-kinestésica',
      objetivo: 'Separar residuos orgánicos y reciclables, seguir una secuencia para sembrar y cuidar una planta con constancia.',
      pasos: ['Limpiemos el huerto: 6 residuos a los tachos verde (orgánico) y azul (reciclable).', 'Sembrar: pala, semilla, tierra y agua en orden.', 'Cuidar: regar 3 veces y tocar el sol. Nace "Mi plantita", que crece una etapa por día visitado.'],
      aula: 'Minga escolar de limpieza; rincón de reciclaje; germinadores en vasos.',
      hogar: 'Sembrar un fréjol en algodón; separar la basura con un adulto.'
    },
    {
      id: 'plaza', titulo: 'La Plaza de los Valores', insercion: 'Educación Cívica, Ética e Integridad',
      inteligencias: 'Lingüística · Interpersonal',
      objetivo: 'Reconocer acciones de compartir, respetar turnos y decir la verdad, y ponerse en el lugar del otro.',
      pasos: ['Compartir: Sofi tiene muchos materiales y Mateo ninguno.', 'El turno: fila para el columpio.', 'La verdad: algo se rompe jugando. Si se elige otra opción, Quindi pregunta cómo se siente el otro y se elige de nuevo.'],
      aula: 'Dramatizar las escenas con títeres; asamblea sobre "¿cómo me siento cuando…?".',
      hogar: 'Ayudar a poner la mesa; compartir un juguete con alguien.'
    },
    {
      id: 'casita', titulo: 'La Casita de las Emociones', insercion: 'Educación Socioemocional',
      inteligencias: 'Intrapersonal · Musical · Interpersonal',
      objetivo: 'Nombrar cinco emociones básicas, reconocerlas en situaciones cotidianas y practicar una estrategia de calma.',
      pasos: ['Conozco mis emociones: 5 caritas con melodía propia.', '¿Cómo se siente?: 4 situaciones para elegir la carita.', 'Rincón de calma: respiración con el globo (inhala 4 s, exhala 4 s, 3 ciclos).'],
      aula: 'Semáforo de emociones al llegar; rincón de la calma con un globo o una pluma.',
      hogar: 'Dibujar cómo se siente; dar un abrazo a alguien de la familia.'
    }
  ];

  var ETAPAS = ['semilla', 'brote', 'hojas', 'botón', 'flor', 'fruto'];
  var ESPECIES = ['maíz', 'fréjol', 'girasol', 'papa'];

  function pestañas() {
    return [['act', 'Actividades'], ['cfg', 'Configuración'], ['rec', 'Recomendaciones'], ['est', 'Estado'], ['her', 'Herramientas']];
  }

  function contenido(t) {
    var e = E(), h = PW.dia.hoy();
    if (t === 'act') {
      return FICHAS.map(function (f) {
        return '<details class="ficha"><summary><span class="ficha-punto ' + (e.despiertas[f.id] ? 'on' : '') + '"></span>' + f.titulo + '</summary>' +
          '<dl><dt>Inserción curricular</dt><dd>' + f.insercion + '</dd><dt>Inteligencias múltiples</dt><dd>' + f.inteligencias + '</dd>' +
          '<dt>Objetivo de aprendizaje</dt><dd>' + f.objetivo + '</dd><dt>Pasos</dt><dd><ol>' + f.pasos.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol></dd>' +
          '<dt>Sugerencias para el aula</dt><dd>' + f.aula + '</dd><dt>Sugerencias para el hogar</dt><dd>' + f.hogar + '</dd></dl></details>';
      }).join('') + '<p class="nota">Cada actividad tiene 3 variantes de contenido que rotan por día. Duración aproximada: 2 a 4 minutos.</p>';
    }
    if (t === 'cfg') {
      return '<label class="campo">Nombre del niño o niña (opcional)<input id="cfg-nombre" maxlength="14" value="' + esc(e.nombre) + '" placeholder="Ej.: Sofi"></label>' +
        '<label class="campo">Límite diario<select id="cfg-limite">' + [10, 15, 20, 25, 30, 45].map(function (m) { return '<option value="' + m + '"' + (e.config.limite === m ? ' selected' : '') + '>' + m + ' minutos</option>'; }).join('') + '</select></label>' +
        interruptor('cfg-sonido', 'Sonido', e.config.sonido) + interruptor('cfg-voz', 'Voz de Quindi', e.config.voz) + interruptor('cfg-tarde', 'Modo tarde (tonos cálidos, menos brillo)', e.config.tarde) +
        interruptor('cfg-varias', 'Modo prueba: varias actividades por día', e.config.variasPorDia) +
        '<p class="nota">Normalmente el niño hace <b>una actividad por día</b>. El modo prueba sirve para presentaciones y para revisar todo (se activa solo al usar "Simular día siguiente").</p>' +
        (PW.voz.disponible() ? '' : '<p class="nota">Este navegador no tiene voz sintética: se escuchan las voces grabadas (carpeta audio/voces); las frases sin grabación, como el nombre del niño, quedan en silencio.</p>');
    }
    if (t === 'rec') {
      return '<ul class="recos"><li><b>Uso acompañado.</b> Un adulto cerca, conversando sobre lo que pasa en pantalla.</li>' +
        '<li><b>Visitas cortas.</b> Para 3 a 5 años, se recomienda como máximo 1 hora de pantalla al día en total. Una visita al pueblito dura 12 a 15 minutos.</li>' +
        '<li><b>Primero el cuerpo.</b> Cada visita incluye calentamiento, pausa activa y baile: anímense a moverse juntos.</li>' +
        '<li><b>Del pueblito a la casa.</b> Los retos para casa son lo más importante: el pueblito cambia cuando los cumplen.</li>' +
        '<li><b>Sin prisa.</b> No hay puntos ni rachas. Si un día no entran, no se pierde nada.</li>' +
        '<li><b>Rutina de cierre.</b> El cielo se hace de noche para ayudar a despedirse de la pantalla.</li>' +
        '<li><b>Nada de pantallas</b> durante las comidas ni una hora antes de dormir.</li>' +
        '<li><b>Privacidad.</b> Sin anuncios, sin enlaces externos y sin recolección de datos: todo se guarda solo en este dispositivo.</li></ul>';
    }
    if (t === 'est') {
      var desp = FICHAS.filter(function (f) { return e.despiertas[f.id]; }).map(function (f) { return f.titulo; });
      var vis = PW.dia.visitantesPresentes().map(function (v) { return PW.arte.visitantes.LISTA[v.idx].nombre + (v.accesorio ? ' (' + v.accesorio + ')' : ''); });
      var retos = FICHAS.filter(function (f) { return e.retosHechos[f.id]; }).map(function (f) { return f.titulo; });
      var min = Math.floor(h.segundos / 60);
      return '<div class="estado-grid">' +
        dato('Días visitados', e.diasVisitados) + dato('Partes despiertas', desp.length + ' de 5') + dato('Visitantes', vis.length + ' de 14') +
        dato('Mi plantita', e.plantita.sembrada ? ESPECIES[e.plantita.especie] + ' · ' + ETAPAS[e.plantita.etapa] : 'sin sembrar') +
        dato('Retos cumplidos', e.retosCumplidos) + dato('Hoy', min + ' min · ' + h.actividades.length + ' actividades') + '</div>' +
        '<p><b>Despiertas:</b> ' + (desp.join(', ') || '—') + '</p><p><b>Visitantes:</b> ' + (vis.join(', ') || '—') + '</p>' +
        '<p><b>Retos en el pueblito:</b> ' + (retos.join(', ') || '—') + '</p>' +
        '<p><b>Reto pendiente:</b> ' + (e.retoPendiente ? PW.RETOS[e.retoPendiente.lugar][e.retoPendiente.idx].titulo : '—') + '</p>';
    }
    return '<div class="herramientas-adulto">' +
      '<button class="btn-panel" id="h-voces">Probar voces</button><p class="nota">Cada personaje se presenta con su propia voz. Las voces son naturales y vienen incluidas en la carpeta <b>audio/voces</b>: suenan igual en cualquier navegador. Si una frase no tiene audio (por ejemplo, el nombre del niño), se usa la voz del navegador.</p>' +
      '<button class="btn-panel" id="h-reabrir">Reabrir hoy</button><p class="nota">Vuelve a abrir el pueblito si ya se cerró por hoy (reinicia el tiempo del día).</p>' +
      '<button class="btn-panel" id="h-simular">Simular día siguiente</button><p class="nota">Para pruebas y presentaciones: avanza un día (nuevo visitante, la plantita crece) y activa el modo prueba (varias actividades por día).</p>' +
      '<button class="btn-panel peligro" id="h-reiniciar">Reiniciar todo</button><p class="nota" id="h-aviso">Borra todo el progreso guardado en este dispositivo.</p></div>';
  }
  function interruptor(id, txt, on) {
    return '<label class="interruptor"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span class="pista"></span>' + txt + '</label>';
  }
  function dato(t, v) { return '<div class="dato"><span>' + t + '</span><b>' + v + '</b></div>'; }

  var tab = 'act';
  function abrir() {
    var p = $('#panel-adulto');
    p.innerHTML = '<div class="panel-caja" role="dialog" aria-label="Rincón del adulto"><header><h2>Rincón del adulto</h2><button class="cerrar" id="adulto-cerrar" aria-label="Cerrar">×</button></header>' +
      '<nav class="tabs">' + pestañas().map(function (t) { return '<button data-t="' + t[0] + '" class="' + (t[0] === tab ? 'activa' : '') + '">' + t[1] + '</button>'; }).join('') + '</nav>' +
      '<div class="panel-cuerpo" id="panel-cuerpo">' + contenido(tab) + '</div></div>';
    p.classList.add('visible');
    PW.voz.callar();
    $('#adulto-cerrar').onclick = cerrar;
    p.onclick = function (e) { if (e.target === p) cerrar(); };
    PW.$$('.tabs button', p).forEach(function (b) {
      b.onclick = function () { tab = b.dataset.t; abrir(); };
    });
    enlazar();
  }
  function cerrar() { $('#panel-adulto').classList.remove('visible'); }

  function enlazar() {
    var e = E();
    var n = $('#cfg-nombre');
    if (n) {
      n.oninput = function () { e.nombre = n.value.trim().slice(0, 14); PW.progreso.guardar(); if (PW.main) PW.main.pintarPlantita(); };
      $('#cfg-limite').onchange = function () { e.config.limite = +this.value; PW.progreso.guardar(); };
      $('#cfg-sonido').onchange = function () { e.config.sonido = this.checked; PW.progreso.guardar(); PW.audio.actualizarVolumen(); $('#btn-sonido').innerHTML = PW.icono(e.config.sonido ? 'sonido' : 'silencio'); };
      $('#cfg-voz').onchange = function () { e.config.voz = this.checked; PW.progreso.guardar(); if (!this.checked) PW.voz.callar(); };
      $('#cfg-tarde').onchange = function () { e.config.tarde = this.checked; PW.progreso.guardar(); PW.aplicarModoTarde(); };
      $('#cfg-varias').onchange = function () { e.config.variasPorDia = this.checked; PW.progreso.guardar(); };
    }
    var r = $('#h-reabrir');
    if (r) {
      $('#h-voces').onclick = function () { PW.voz.probarVoces(); };
      r.onclick = function () { PW.dia.reabrirHoy(); location.reload(); };
      $('#h-simular').onclick = function () { E().config.variasPorDia = true; PW.dia.simularDiaSiguiente(); location.reload(); };
      var confirmar = false;
      $('#h-reiniciar').onclick = function () {
        if (!confirmar) { confirmar = true; this.textContent = '¿Seguro? Toca otra vez para borrar'; $('#h-aviso').textContent = 'Esta acción no se puede deshacer.'; return; }
        PW.progreso.reiniciar(); location.reload();
      };
    }
  }

  /* ---------- Ícono discreto: mantener presionado 3 s ---------- */
  function iniciar() {
    var b = $('#btn-adulto');
    b.innerHTML = '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" class="anillo-adulto-fondo"/><circle cx="24" cy="24" r="20" class="anillo-adulto"/></svg>' + PW.icono('adulto');
    var timer = null;
    function empezar(e) {
      e.preventDefault();
      b.classList.add('cargando');
      timer = setTimeout(function () { b.classList.remove('cargando'); abrir(); }, 3000);
    }
    function soltar() { clearTimeout(timer); b.classList.remove('cargando'); }
    b.addEventListener('pointerdown', empezar);
    b.addEventListener('pointerup', soltar);
    b.addEventListener('pointerleave', soltar);
    b.addEventListener('pointercancel', soltar);
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
  }

  PW.adulto = { iniciar: iniciar, abrir: abrir };
})();
