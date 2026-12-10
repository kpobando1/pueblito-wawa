/* =========================================================
   arte/retos.js — Ilustraciones de las tarjetas de reto para
   casa y los objetos permanentes que aparecen en el pueblito
   cuando la familia cumple un reto.
   ========================================================= */
(function () {
  'use strict';
  var A = PW.arte.A, C = A.C;
  function P() { return PW.arte.personajes; }

  function fondo(g1, g2) {
    return '<defs><linearGradient id="rf-' + g1.slice(1) + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + g1 + '"/><stop offset="1" stop-color="' + g2 + '"/></linearGradient></defs>' +
      '<rect x="4" y="4" width="292" height="192" rx="22" fill="url(#rf-' + g1.slice(1) + ')"/>' +
      '<path d="M4 150 Q150 130 296 150 V174 Q296 196 274 196 H26 Q4 196 4 174Z" fill="#E9D8BF"/>';
  }
  function pj(svg, x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + svg + '</g>'; }
  function moneda(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#g-moneda)" class="c2"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.6) + '" fill="none" stroke="#E0930F" stroke-width="2"/>'; }
  function botellaCerdito(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + A.sombra(0, 2, 40, 7) +
      '<path d="M-38 -24 C-38 -50 30 -50 34 -24 C36 -8 30 -2 20 0 H-24 C-34 -2 -38 -10 -38 -24Z" fill="url(#g-rosa)" class="c"/>' +
      '<rect x="-46" y="-34" width="12" height="16" rx="4" fill="#118AB2" class="c2"/><path d="M-6 -46 h14" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M-20 0 v8 M14 0 v8" stroke="' + C + '" stroke-width="7" stroke-linecap="round"/><path d="M20 -44 L28 -56 L30 -40Z" fill="url(#g-rosa)" class="c2"/>' +
      '<circle cx="12" cy="-28" r="3" fill="' + C + '"/><ellipse cx="2" cy="-18" rx="6" ry="3.5" fill="#FF8FB1" opacity=".8"/><path d="M-30 -36 Q-10 -46 10 -42" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/></g>';
  }
  function plato(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="16" ry="6" fill="#FFFFFF" class="c2"/><ellipse cx="' + x + '" cy="' + (y - 1) + '" rx="9" ry="3" fill="#FFD6A5"/>'; }
  function mesa(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + A.sombra(0, 2, 70, 9) +
      '<path d="M-56 -36 V0 M56 -36 V0" stroke="url(#g-madera)" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M-70 -44 H70 L64 -34 H-64Z" fill="url(#g-madera)" class="c2"/><path d="M-66 -44 H66 L60 -38 H-60Z" fill="#FFC8DD" opacity=".8"/>' +
      plato(-38, -46) + plato(0, -46) + plato(38, -46) + '<path d="M-20 -60 v12 M20 -60 v12" stroke="#B9AFA3" stroke-width="3" stroke-linecap="round"/></g>';
  }
  function vasoFrejol(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-16 -36 H16 L12 0 H-12Z" fill="url(#g-vidrio)" opacity=".85" class="c2"/>' +
      '<path d="M-14 -20 C-8 -26 8 -26 14 -20 L12 0 H-12Z" fill="#FFFFFF" class="c1"/><ellipse cx="2" cy="-16" rx="6" ry="4" fill="#A0522D" class="c1"/>' +
      '<g class="balanceo"><path d="M2 -18 C2 -34 0 -44 4 -56" stroke="#3BB273" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M4 -52 C-8 -60 -16 -54 -16 -48 C-8 -46 0 -48 4 -52Z M4 -52 C14 -62 22 -58 22 -52 C14 -48 8 -50 4 -52Z" fill="url(#g-hoja)" class="c1"/></g></g>';
  }
  function dibujoCara(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(-4)"><rect x="-30" y="-36" width="60" height="72" rx="3" fill="#FFFFFF" class="c2"/>' +
      '<circle cx="0" cy="-4" r="16" fill="#FFE680" stroke="#F08A3C" stroke-width="3"/><circle cx="-6" cy="-7" r="2.2" fill="' + C + '"/><circle cx="6" cy="-7" r="2.2" fill="' + C + '"/><path d="M-7 2 Q0 9 7 2" stroke="#EF476F" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M-24 26 Q-12 18 0 26 T24 26" stroke="#3BB273" stroke-width="3" fill="none"/><rect x="-8" y="-40" width="16" height="7" fill="#FFE680" opacity=".8"/></g>';
  }
  function semaforoCarton(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 V-40" stroke="url(#g-madera)" stroke-width="5"/><rect x="-14" y="-90" width="28" height="56" rx="8" fill="url(#g-oscuro)" class="c2"/>' +
      '<circle cx="0" cy="-78" r="7" fill="#EF476F"/><circle cx="0" cy="-62" r="7" fill="#FFD23F"/><circle cx="0" cy="-46" r="7" fill="#3BB273"/></g>';
  }
  function tacho(x, y, col, icono, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + A.sombra(0, 2, 30, 6) + '<path d="M-24 -56 H24 L20 0 H-20Z" fill="url(#' + col + ')" class="c"/><rect x="-28" y="-64" width="56" height="10" rx="4" fill="url(#' + col + ')" class="c2"/>' +
      '<g transform="translate(-14 -44) scale(.6)">' + icono + '</g></g>';
  }
  function frutasCanasta(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + PW.arte.casas.piezas.frutas(0, 0) + '</g>'; }

  var ILU = {
    tiendita: [
      function () { return fondo('#FFF3E0', '#FFD6A5') + botellaCerdito(150, 160, 1.5) + moneda(110, 50, 14) + moneda(150, 36, 14) + moneda(190, 52, 14) + '<path d="M150 60 v24" stroke="' + C + '" stroke-width="3" stroke-dasharray="4 5"/>'; },
      function () { return fondo('#E6F7FF', '#FFF3E0') + frutasCanasta(90, 160, 2) + pj(P().sofi('feliz'), 200, 190, 0.55) + moneda(140, 130, 11) + moneda(160, 140, 11); }
    ],
    cruce: [
      function () { return fondo('#E6F7FF', '#CDEAC0') + semaforoCarton(80, 170, 1.3) + pj(P().mateo('celebra'), 160, 190, 0.5) + pj(P().sofi('sorpresa'), 236, 190, 0.5); },
      function () {
        var s = fondo('#E6F7FF', '#E6F7FF') + '<path d="M4 140 H296 V196 H4Z" fill="#CFC4B8"/>';
        for (var i = 0; i < 6; i++) s += '<rect x="' + (20 + i * 46) + '" y="150" width="30" height="36" rx="4" fill="#FFFFFF"/>';
        return s + pj(PW.arte.personajes.familiar('mama', 'feliz'), 120, 160, 0.55) + pj(P().mateo('feliz'), 180, 160, 0.42);
      }
    ],
    huerto: [
      function () { return fondo('#E6F7FF', '#FFF3E0') + '<rect x="40" y="96" width="220" height="12" rx="4" fill="url(#g-madera)" class="c2"/>' + vasoFrejol(150, 96, 1.6) + A.sol; },
      function () { return fondo('#E6F7FF', '#CDEAC0') + tacho(100, 170, 'g-verde', PW.iconos.hoja.replace('<svg', '<svg width="48" height="48"')) + tacho(200, 170, 'g-azul', PW.iconos.botella.replace('<svg', '<svg width="48" height="48"')); }
    ],
    plaza: [
      function () { return fondo('#FFF3E0', '#FFE6C7') + mesa(150, 176, 1.5); },
      function () { return fondo('#E6F7FF', '#CDEAC0') + pj(P().sofi('feliz'), 90, 186, 0.5) + pj(P().mateo('celebra'), 220, 186, 0.5) + '<circle cx="155" cy="150" r="22" fill="url(#g-rojo)" class="c2"/><path d="M137 142 Q155 150 173 142 M146 130 Q156 150 150 172" stroke="#FFFFFF" stroke-width="4" fill="none"/>'; }
    ],
    casita: [
      function () { return fondo('#FFF3E0', '#FFE1EC') + dibujoCara(150, 96, 1.6) + '<g transform="translate(240 160) rotate(30)"><rect x="-6" y="-40" width="12" height="60" rx="3" fill="url(#g-rojo)" class="c2"/><path d="M-6 20 L0 32 L6 20Z" fill="#FFD6A5" class="c1"/></g><g transform="translate(64 162) rotate(-30)"><rect x="-6" y="-40" width="12" height="60" rx="3" fill="url(#g-azul)" class="c2"/><path d="M-6 20 L0 32 L6 20Z" fill="#FFD6A5" class="c1"/></g>'; },
      function () {
        return fondo('#FFE1EC', '#FFF3E0') + pj(PW.arte.personajes.familiar('mama', 'celebra'), 130, 190, 0.6) + pj(P().sofi('celebra'), 172, 190, 0.48) +
          '<path d="M150 40 C138 30 124 40 136 54 L150 66 L164 54 C176 40 162 30 150 40Z" fill="url(#g-rojo)" class="c2"/><path d="M230 70 C224 64 216 70 222 78 L230 84 L238 78 C244 70 236 64 230 70Z" fill="url(#g-rosa)" class="c2"/>';
      }
    ]
  };
  A.sol = '<g transform="translate(250 46)"><circle r="20" fill="url(#g-sol-disco)" class="c2"/></g>';

  /** Objetos permanentes en el pueblito (coordenadas del pueblito). */
  var EN_PUEBLO = {
    tiendita: function () { return botellaCerdito(236, 712, 0.42); },
    cruce: function () { return '<g class="familia-semaforo">' + semaforoCarton(520, 872, 0.42) + '<g transform="translate(548 874) scale(.26)">' + PW.arte.personajes.familiar('papa', 'feliz') + '</g><g class="salta-suave"><g transform="translate(576 874) scale(.22)">' + P().sofi('celebra', true) + '</g></g></g>'; },
    huerto: function () { return vasoFrejol(1225, 680, 0.42); },
    plaza: function () { return mesa(905, 770, 0.5); },
    casita: function () { return dibujoCara(1350, 694, 0.4); }
  };

  PW.arte.retos = {
    ilustracion: function (lugar, idx) { return ILU[lugar][idx](); },
    enPueblo: function (lugar) { return '<g class="reto-objeto" data-reto="' + lugar + '">' + EN_PUEBLO[lugar]() + '</g>'; },
    piezas: { botellaCerdito: botellaCerdito, mesa: mesa, vasoFrejol: vasoFrejol, tacho: tacho, moneda: moneda, semaforoCarton: semaforoCarton }
  };
})();
