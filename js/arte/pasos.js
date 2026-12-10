/* =========================================================
   arte/pasos.js — Retos para casa con PASO A PASO ilustrado.
   Cada reto: un título corto y 3-4 recuadros sencillos que
   Quindi lee uno por uno (frases de máximo 6 palabras).
   Cada recuadro es un SVG de 160 × 120.
   ========================================================= */
(function () {
  'use strict';
  var A = PW.arte.A, C = A.C;
  function P() { return PW.arte.personajes; }
  function R() { return PW.arte.retos.piezas; }
  function pj(svg, x, y, s, extra) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"' + (extra ? ' class="' + extra + '"' : '') + '>' + svg + '</g>'; }
  function piso() { return '<ellipse cx="80" cy="112" rx="72" ry="10" fill="#E9D8BF" opacity=".8"/>'; }
  function brillo(x, y, s) { return A.brillo(x, y, s || 1, 'centelleo'); }
  function moneda(x, y, r) { return R().moneda(x, y, r || 8); }

  /* ---------- Piezas pequeñas ---------- */
  function botella(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + A.sombra(0, 0, 20, 4) +
      '<path d="M-6 -62 H6 V-52 C16 -46 16 -40 16 -32 V-4 C16 0 12 2 8 2 H-8 C-12 2 -16 0 -16 -4 V-32 C-16 -40 -16 -46 -6 -52Z" fill="url(#g-vidrio)" class="c2"/>' +
      '<rect x="-8" y="-68" width="16" height="8" rx="3" fill="url(#g-azul)" class="c2"/><path d="M-9 -40 V-8" stroke="#FFFFFF" stroke-width="4" opacity=".75" stroke-linecap="round"/></g>';
  }
  function pincel(x, y, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><rect x="-3" y="-44" width="6" height="34" rx="3" fill="url(#g-amarillo)" class="c1"/><rect x="-4" y="-12" width="8" height="6" fill="url(#g-gris)" class="c1"/><path d="M-4 -6 Q0 8 4 -6Z" fill="#F07FA6" class="c1"/></g>';
  }
  function mesa(x, y, s) { return R().mesa(x, y, s); }
  function etiqueta(x, y, n) {
    var s = '<g transform="translate(' + x + ' ' + y + ') rotate(-8)"><path d="M-22 -14 H16 L26 0 L16 14 H-22Z" fill="#FFFFFF" class="c2"/><circle cx="18" cy="0" r="3" fill="#FFF3E0" class="c1"/>';
    for (var i = 0; i < n; i++) s += moneda(-14 + i * 11, 0, 5);
    return s + '</g>';
  }
  function circulo(x, y, col, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 14) + '" fill="url(#' + col + ')" class="c2"/><path d="M' + (x - 6) + ' ' + (y - 6) + ' q4 -4 9 -3" stroke="#FFFFFF" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round"/>'; }
  function cebra() {
    var s = '<rect x="6" y="60" width="148" height="50" rx="8" fill="url(#g-calle)"/>';
    for (var i = 0; i < 6; i++) s += '<rect x="' + (14 + i * 24) + '" y="66" width="14" height="38" rx="3" fill="#FFFFFF"/>';
    return s;
  }
  function peatonVerde(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-3" y="-30" width="6" height="30" fill="url(#g-oscuro)"/><rect x="-13" y="-62" width="26" height="34" rx="6" fill="url(#g-oscuro)" class="c2"/>' +
      '<circle cx="0" cy="-54" r="3" fill="#3BB273"/><path d="M-1 -50 l3 0 l1 8 l4 6 M2 -42 l-5 6 M0 -48 l-5 4" fill="none" stroke="#3BB273" stroke-width="2.5" stroke-linecap="round"/></g>';
  }
  function manos(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-46 8 C-30 -6 -12 -8 0 0" stroke="url(#g-morado)" stroke-width="14" fill="none" stroke-linecap="round"/>' +
      '<path d="M46 14 C30 2 14 0 0 4" stroke="url(#g-amarillo)" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="2" rx="14" ry="11" fill="url(#g-piel1)" class="c2"/><ellipse cx="6" cy="6" rx="9" ry="7" fill="url(#g-piel2)" class="c2"/>' +
      '<path d="M-14 -16 C-14 -24 -4 -24 -4 -16 C-4 -24 6 -24 6 -16 C6 -8 -4 -2 -4 -2 C-4 -2 -14 -8 -14 -16Z" fill="url(#g-rojo)" class="c1" transform="translate(4 -10) scale(.8)"/></g>';
  }
  function vasoAlgodon(x, y, conFrejol, brote) {
    var s = '<g transform="translate(' + x + ' ' + y + ')"><path d="M-22 -50 H22 L17 0 H-17Z" fill="url(#g-vidrio)" opacity=".9" class="c2"/>' +
      '<path d="M-20 -30 C-14 -38 -6 -32 0 -36 C6 -32 14 -38 20 -30 L17 0 H-17Z" fill="#FFFFFF" class="c1"/><circle cx="-8" cy="-24" r="4" fill="#F2EEF6"/><circle cx="8" cy="-18" r="5" fill="#F2EEF6"/>';
    if (conFrejol) s += '<ellipse cx="2" cy="-30" rx="7" ry="5" fill="#8A3B2C" class="c1"/>';
    if (brote) s += '<g class="balanceo"><path d="M2 -32 C2 -46 0 -56 4 -68" stroke="#3BB273" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M4 -64 C-8 -74 -18 -66 -18 -60 C-8 -58 0 -60 4 -64Z M4 -64 C14 -76 24 -70 24 -64 C16 -60 8 -62 4 -64Z" fill="url(#g-hoja)" class="c1"/></g>';
    s += '<path d="M-16 -44 V-6" stroke="#FFFFFF" stroke-width="3" opacity=".6" stroke-linecap="round"/></g>';
    return s;
  }
  function gota(x, y, s) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')" d="M0 -12 C6 -4 9 0 9 4 C9 9 5 12 0 12 C-5 12 -9 9 -9 4 C-9 0 -6 -4 0 -12Z" fill="url(#g-azul)" class="c1"/>'; }
  function sol(x, y, s) {
    var r = '';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; r += '<path d="M' + (Math.cos(a) * 16).toFixed(1) + ' ' + (Math.sin(a) * 16).toFixed(1) + ' L' + (Math.cos(a) * 23).toFixed(1) + ' ' + (Math.sin(a) * 23).toFixed(1) + '" stroke="#FFD23F" stroke-width="4" stroke-linecap="round"/>'; }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><g class="sol-rayos-act">' + r + '</g><circle r="13" fill="url(#g-sol-disco)" class="c2"/></g>';
  }
  function tacho(x, y, col, icono, s) { return R().tacho(x, y, col, '<g transform="scale(1.3)">' + PW.iconos[icono].replace(/<\/?svg[^>]*>/g, '') + '</g>', s); }
  function cascara(x, y) { return '<g transform="translate(' + x + ' ' + y + ') scale(.6)"><path d="M0 -10 C-10 -30 -30 -30 -36 -20 C-20 -20 -10 -10 -6 0 Z M0 -10 C10 -30 30 -34 38 -24 C20 -22 10 -12 6 0Z M-6 0 C-10 20 -4 34 0 36 C4 34 10 20 6 0Z" fill="url(#g-amarillo)" class="c"/></g>'; }
  function papel(x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><rect x="-14" y="-18" width="28" height="36" rx="2" fill="#FFFFFF" class="c2"/><path d="M-8 -8 H8 M-8 0 H8 M-8 8 H4" stroke="#9CA3B5" stroke-width="2.5" stroke-linecap="round"/></g>'; }
  function flecha(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + ' Q' + ((x1 + x2) / 2) + ' ' + (Math.min(y1, y2) - 14) + ' ' + x2 + ' ' + y2 + '" stroke="#118AB2" stroke-width="3.5" fill="none" stroke-dasharray="5 5" stroke-linecap="round"/><circle cx="' + x2 + '" cy="' + y2 + '" r="4" fill="#118AB2"/>'; }
  function burbujas(x, y) { return [[0, 0, 7], [12, -10, 5], [-10, -14, 4], [4, -22, 3]].map(function (b) { return '<circle cx="' + (x + b[0]) + '" cy="' + (y + b[1]) + '" r="' + b[2] + '" fill="#DFF4FF" stroke="#7FC8EA" stroke-width="1.5"/>'; }).join(''); }
  function plato(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="18" ry="7" fill="#FFFFFF" class="c2"/><ellipse cx="' + x + '" cy="' + (y - 1) + '" rx="10" ry="3.5" fill="#F3ECF8"/>'; }
  function cuchara(x, y) { return '<g transform="translate(' + x + ' ' + y + ') rotate(20)"><rect x="-2" y="-4" width="4" height="26" rx="2" fill="url(#g-gris)"/><ellipse cx="0" cy="-8" rx="6" ry="8" fill="url(#g-gris)" class="c1"/></g>'; }
  function vaso(x, y) { return '<path d="M' + (x - 10) + ' ' + (y - 26) + ' H' + (x + 10) + ' L' + (x + 7) + ' ' + y + ' H' + (x - 7) + 'Z" fill="url(#g-vidrio)" class="c2"/><path d="M' + (x - 8) + ' ' + (y - 14) + ' H' + (x + 8) + ' L' + (x + 7) + ' ' + y + ' H' + (x - 7) + 'Z" fill="#FFB17A" opacity=".8"/>'; }
  function pelota(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#g-rojo)" class="c2"/><path d="M' + (x - r) + ' ' + y + ' Q' + x + ' ' + (y + r * 0.5) + ' ' + (x + r) + ' ' + y + ' M' + x + ' ' + (y - r) + ' Q' + (x - r * 0.45) + ' ' + y + ' ' + x + ' ' + (y + r) + '" stroke="#FFFFFF" stroke-width="3" fill="none"/>'; }
  function osito(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><circle cx="-12" cy="-40" r="7" fill="url(#g-cafe)" class="c1"/><circle cx="12" cy="-40" r="7" fill="url(#g-cafe)" class="c1"/>' +
      '<ellipse cx="0" cy="-12" rx="16" ry="14" fill="url(#g-cafe)" class="c2"/><circle cx="0" cy="-32" r="14" fill="url(#g-cafe)" class="c2"/><ellipse cx="0" cy="-28" rx="6" ry="4" fill="#F6E3B4"/>' +
      '<circle cx="-5" cy="-35" r="2" fill="' + C + '"/><circle cx="5" cy="-35" r="2" fill="' + C + '"/></g>';
  }
  function corazon(x, y, s, col) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')" d="M0 8 C-14 0 -16 -10 -9 -14 C-4 -16 -1 -13 0 -9 C1 -13 4 -16 9 -14 C16 -10 14 0 0 8Z" fill="url(#' + (col || 'g-rojo') + ')" class="c1"/>'; }
  function crayon(x, y, col, rot) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><rect x="-4" y="-22" width="8" height="26" rx="2" fill="url(#' + col + ')" class="c1"/><path d="M-4 -22 L0 -30 L4 -22Z" fill="#FFE2BE" class="c1"/></g>'; }
  function hoja(x, y, cara) {
    var s = '<g transform="translate(' + x + ' ' + y + ') rotate(-4)"><rect x="-26" y="-32" width="52" height="62" rx="3" fill="#FFFFFF" class="c2"/>';
    if (cara) s += '<circle cx="0" cy="-4" r="15" fill="#FFE680" stroke="#F08A3C" stroke-width="3"/><circle cx="-5" cy="-7" r="2" fill="' + C + '"/><circle cx="5" cy="-7" r="2" fill="' + C + '"/><path d="M-6 1 Q0 7 6 1" stroke="#EF476F" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    return s + '</g>';
  }
  function caraPiensa(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><circle r="22" fill="url(#g-amarillo)" class="c2"/><circle cx="-7" cy="-4" r="3" fill="' + C + '"/><circle cx="7" cy="-4" r="3" fill="' + C + '"/><path d="M-6 9 Q2 5 8 8" stroke="' + C + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="26" cy="-22" r="4" fill="#FFFFFF" class="c1"/><circle cx="36" cy="-34" r="7" fill="#FFFFFF" class="c1"/><text x="36" y="-30" text-anchor="middle" font-size="10" font-weight="700" fill="' + C + '">?</text></g>';
  }

  /* ---------- Retos ---------- */
  PW.RETOS = {
    tiendita: [
      {
        titulo: '¡Hagamos una alcancía!', pasos: [
          ['Busca una botella.', function () { return piso() + botella(80, 110, 1.2) + brillo(114, 40, 0.9); }],
          ['Píntala como cerdito.', function () { return piso() + R().botellaCerdito(70, 104, 0.9) + pincel(124, 82, 30); }],
          ['Un adulto le hace un agujero.', function () { return piso() + pj(PW.arte.personajes.familiar('mama', 'feliz'), 40, 114, 0.42) + R().botellaCerdito(108, 104, 0.75) + '<path d="M102 66 h14" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/>' + brillo(110, 54, 0.7); }],
          ['¡Guarda tus moneditas!', function () { return piso() + R().botellaCerdito(78, 106, 0.95) + moneda(78, 26, 9) + moneda(98, 40, 8) + '<path d="M80 38 v12" stroke="' + C + '" stroke-width="2" stroke-dasharray="3 3"/>'; }]
        ]
      },
      {
        titulo: '¡Juguemos a la tiendita!', pasos: [
          ['Junta frutas en la mesa.', function () { return piso() + mesa(80, 112, 0.7) + PW.arte.casas.piezas.frutas(80, 74); }],
          ['Ponles precio con papelitos.', function () { return piso() + PW.arte.casas.piezas.frutas(52, 96) + etiqueta(112, 70, 2); }],
          ['¡Compra y paga con monedas!', function () { return piso() + pj(P().sofi('celebra'), 46, 114, 0.4) + moneda(92, 70) + moneda(104, 78) + PW.arte.casas.piezas.frutas(130, 100); }]
        ]
      }
    ],
    cruce: [
      {
        titulo: '¡Juguemos al semáforo!', pasos: [
          ['Haz tres círculos de colores.', function () { return piso() + circulo(40, 64, 'g-rojo', 18) + circulo(80, 64, 'g-amarillo', 18) + circulo(120, 64, 'g-verde', 18); }],
          ['Un adulto muestra un color.', function () { return piso() + pj(PW.arte.personajes.familiar('papa', 'feliz'), 60, 114, 0.45) + circulo(108, 40, 'g-rojo', 18) + '<path d="M84 58 L98 48" stroke="url(#g-piel2)" stroke-width="6" stroke-linecap="round"/>'; }],
          ['Rojo, estatua. Verde, camina.', function () { return piso() + circulo(30, 34, 'g-rojo', 12) + pj(P().mateo('sorpresa'), 50, 114, 0.38) + circulo(102, 34, 'g-verde', 12) + pj(P().mateo('celebra'), 126, 114, 0.38, 'corre'); }]
        ]
      },
      {
        titulo: '¡Busquemos un paso cebra!', pasos: [
          ['Toma la mano de un adulto.', function () { return piso() + manos(80, 64); }],
          ['Busca las rayas blancas.', function () { return cebra() + brillo(130, 40, 1) + '<circle cx="54" cy="40" r="16" fill="none" stroke="#118AB2" stroke-width="4"/><path d="M66 52 l14 14" stroke="#118AB2" stroke-width="6" stroke-linecap="round"/>'; }],
          ['Cruza con el muñequito verde.', function () { return cebra() + peatonVerde(140, 104) + pj(PW.arte.personajes.familiar('mama', 'feliz'), 58, 112, 0.34) + pj(P().mateo('feliz'), 90, 112, 0.3); }]
        ]
      }
    ],
    huerto: [
      {
        titulo: '¡Sembremos un fréjol!', pasos: [
          ['Pon algodón en un vaso.', function () { return piso() + vasoAlgodon(80, 108, false, false); }],
          ['Agrega el fréjol y agua.', function () { return piso() + vasoAlgodon(70, 108, true, false) + gota(118, 40, 1.1) + gota(132, 60, 0.8); }],
          ['Mira cómo crece cada día.', function () { return piso() + vasoAlgodon(70, 108, true, true) + sol(126, 34, 1); }]
        ]
      },
      {
        titulo: '¡Separemos la basura!', pasos: [
          ['Busca dos tachos en casa.', function () { return piso() + tacho(52, 110, 'g-verde', 'hoja', 0.9) + tacho(108, 110, 'g-azul', 'botella', 0.9); }],
          ['Cáscaras al tacho verde.', function () { return piso() + tacho(100, 110, 'g-verde', 'hoja', 1) + cascara(40, 56) + flecha(48, 50, 92, 40); }],
          ['Botellas y papel al azul.', function () { return piso() + tacho(108, 110, 'g-azul', 'botella', 1) + botella(36, 104, 0.6) + papel(64, 88, -10) + flecha(60, 52, 100, 40); }]
        ]
      }
    ],
    plaza: [
      {
        titulo: '¡Ayuda a poner la mesa!', pasos: [
          ['Lava tus manos.', function () { return piso() + '<ellipse cx="80" cy="74" rx="22" ry="16" fill="url(#g-piel1)" class="c2"/><ellipse cx="72" cy="80" rx="16" ry="12" fill="url(#g-piel2)" class="c2"/>' + burbujas(56, 50) + burbujas(108, 56) + gota(100, 98, 0.7); }],
          ['Pon los platos.', function () { return piso() + mesa(80, 112, 0.75) + plato(56, 76) + plato(104, 76); }],
          ['Pon cucharas y vasos.', function () { return piso() + mesa(80, 112, 0.75) + plato(60, 76) + cuchara(40, 70) + vaso(104, 78) + brillo(130, 40, 0.8); }]
        ]
      },
      {
        titulo: '¡Comparte un juguete!', pasos: [
          ['Elige un juguete.', function () { return piso() + osito(56, 108) + pelota(110, 92, 18) + brillo(120, 52, 0.8); }],
          ['Invita a alguien a jugar.', function () { return piso() + pj(P().sofi('feliz'), 48, 114, 0.38) + pj(P().mateo('sorpresa'), 116, 114, 0.38) + pelota(80, 98, 11); }],
          ['¡Jueguen juntos!', function () { return piso() + pj(P().sofi('celebra'), 44, 114, 0.38) + pj(P().mateo('celebra'), 118, 114, 0.38) + pelota(80, 70, 11) + corazon(80, 30, 1); }]
        ]
      }
    ],
    casita: [
      {
        titulo: 'Dibuja cómo te sientes.', pasos: [
          ['Busca papel y crayones.', function () { return piso() + hoja(60, 72, false) + crayon(110, 90, 'g-rojo', 20) + crayon(124, 92, 'g-azul', 30) + crayon(98, 94, 'g-verde', 10); }],
          ['Piensa: ¿cómo me siento?', function () { return piso() + caraPiensa(70, 70); }],
          ['Dibuja tu carita y cuéntalo.', function () { return piso() + hoja(60, 72, true) + pj(P().sofi('celebra'), 124, 114, 0.36); }]
        ]
      },
      {
        titulo: '¡Dale un abrazo a tu familia!', pasos: [
          ['Busca a alguien de tu familia.', function () { return piso() + pj(PW.arte.personajes.familiar('mama', 'feliz'), 52, 114, 0.42) + pj(PW.arte.personajes.familiar('papa', 'feliz'), 110, 114, 0.42); }],
          ['Abre bien los brazos.', function () { return piso() + pj(P().sofi('celebra'), 80, 114, 0.5, 'brazos-abiertos'); }],
          ['¡Un abrazo grande!', function () { return piso() + pj(PW.arte.personajes.familiar('mama', 'celebra'), 70, 114, 0.44) + pj(P().sofi('celebra'), 96, 114, 0.36) + corazon(60, 26, 1) + corazon(120, 34, 0.8, 'g-rosa'); }]
        ]
      }
    ]
  };
})();
