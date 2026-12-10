/* =========================================================
   arte/visitantes.js — Los 14 visitantes del día (fauna del
   Ecuador), en el mismo estilo tierno: datos, dibujo,
   accesorios de la 2.ª ronda y animaciones de llegada.
   ========================================================= */
(function () {
  'use strict';
  var A = PW.arte.A, C = A.C;
  function cara(x, y, r) { return PW.arte.personajes.cara(x, y, r, {}); }
  /** Pata con volumen (rectángulo redondeado: el degradado sí se pinta). */
  function pata(x, y1, y2, g, w) {
    var a = Math.min(y1, y2), h = Math.abs(y2 - y1);
    return '<rect x="' + (x - w / 2 - 1) + '" y="' + (a - w / 2) + '" width="' + (w + 2) + '" height="' + (h + w) + '" rx="' + (w / 2 + 1) + '" fill="url(#' + g + ')" class="c2"/>' +
      '<rect x="' + (x - w / 4) + '" y="' + a + '" width="' + (w / 4) + '" height="' + (h * 0.7) + '" rx="' + (w / 8) + '" fill="#FFFFFF" opacity=".3"/>';
  }

  var D = {};
  D.llama = function () {
    var s = pata(-30, -50, -4, 'g-blanco', 10) + pata(-12, -50, -4, 'g-blanco', 10) + pata(14, -50, -4, 'g-blanco', 10) + pata(32, -50, -4, 'g-blanco', 10);
    s += '<path d="M-56 -60 C-62 -82 -44 -96 -20 -94 C0 -100 30 -96 44 -84 C60 -76 58 -50 44 -44 C20 -36 -30 -36 -48 -42 C-60 -46 -60 -54 -56 -60Z" fill="url(#g-blanco)" class="c"/>';
    s += '<path d="M-36 -92 H24 L28 -58 H-40Z" fill="url(#g-rojo)" class="c2"/><path d="M-38 -80 H26 M-39 -68 H27" stroke="#FFD23F" stroke-width="4"/><path d="M-38 -74 H26" stroke="#118AB2" stroke-width="3"/>';
    s += '<g class="cola-gato" style="transform-origin:-54px -70px"><path d="M-54 -70 C-70 -72 -72 -60 -64 -54" stroke="' + C + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-54 -70 C-70 -72 -72 -60 -64 -54" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round"/></g>';
    s += '<path d="M24 -80 C22 -110 26 -132 30 -144 L52 -144 C52 -126 50 -100 50 -80Z" fill="url(#g-blanco)" class="c"/>';
    s += '<path d="M22 -168 L18 -196 L32 -176Z M50 -168 L56 -196 L42 -176Z" fill="url(#g-blanco)" class="c2"/><circle cx="18" cy="-196" r="5" fill="url(#g-rosa)" class="c1"/><circle cx="56" cy="-196" r="5" fill="url(#g-rosa)" class="c1"/>';
    s += '<ellipse cx="37" cy="-158" rx="25" ry="23" fill="url(#g-blanco)" class="c"/>';
    s += '<ellipse cx="44" cy="-146" rx="13" ry="9" fill="#F3E8DC" class="c1"/>';
    s += cara(36, -162, 22);
    return s;
  };
  D.cuy = function () {
    var s = '<path d="M-44 -6 C-54 -40 -24 -58 6 -56 C40 -54 56 -30 48 -6 Q0 2 -44 -6Z" fill="url(#g-cafe)" class="c"/>';
    s += '<path d="M-10 -55 C-6 -40 10 -32 30 -40 C40 -46 44 -34 46 -20 C30 -14 6 -18 -10 -55Z" fill="#FFF3E0"/>';
    s += '<path d="M-44 -6 C-54 -40 -24 -58 6 -56 C40 -54 56 -30 48 -6 Q0 2 -44 -6Z" fill="none" class="c"/>';
    s += '<ellipse cx="-30" cy="-50" rx="9" ry="7" fill="#FFB8C8" class="c2"/><ellipse cx="22" cy="-54" rx="9" ry="7" fill="#FFB8C8" class="c2"/>';
    s += cara(4, -30, 22);
    s += '<ellipse cx="-24" cy="-3" rx="8" ry="4" fill="#FFB8C8" class="c1"/><ellipse cx="26" cy="-3" rx="8" ry="4" fill="#FFB8C8" class="c1"/>';
    return s;
  };
  D.oso = function () {
    var s = '<path d="M-46 -6 C-56 -60 -34 -90 0 -90 C34 -90 56 -60 46 -6 Q0 4 -46 -6Z" fill="url(#g-oscuro)" class="c"/>';
    s += '<ellipse cx="0" cy="-40" rx="24" ry="28" fill="#5E5675"/>';
    s += '<ellipse cx="-26" cy="-4" rx="14" ry="8" fill="url(#g-oscuro)" class="c2"/><ellipse cx="26" cy="-4" rx="14" ry="8" fill="url(#g-oscuro)" class="c2"/>';
    s += '<circle cx="-34" cy="-148" r="13" fill="url(#g-oscuro)" class="c"/><circle cx="34" cy="-148" r="13" fill="url(#g-oscuro)" class="c"/><circle cx="-34" cy="-148" r="6" fill="#8A7FA6"/><circle cx="34" cy="-148" r="6" fill="#8A7FA6"/>';
    s += '<circle cx="0" cy="-118" r="44" fill="url(#g-oscuro)" class="c"/>';
    s += '<path d="M-30 -126 C-26 -140 -8 -136 -6 -122 C-6 -110 -20 -104 -26 -108 M30 -126 C26 -140 8 -136 6 -122 C6 -110 20 -104 26 -108" fill="#F6E3B4" stroke="#F6E3B4" stroke-width="4"/>';
    s += '<ellipse cx="0" cy="-100" rx="18" ry="13" fill="#F6E3B4" class="c1"/><ellipse cx="0" cy="-106" rx="6" ry="4" fill="' + C + '"/>';
    s += '<path d="M-16 -86 Q0 -80 16 -86" stroke="#F6E3B4" stroke-width="5" fill="none"/>';
    s += cara(0, -116, 40);
    return s;
  };
  D.condor = function () {
    var s = '<g class="ala-condor" style="transform-origin:-10px -60px"><path d="M-10 -60 C-60 -90 -120 -84 -150 -62 C-130 -60 -136 -50 -116 -50 C-120 -42 -100 -42 -96 -38 C-70 -40 -30 -44 -10 -46Z" fill="url(#g-oscuro)" class="c"/>' +
      '<path d="M-96 -54 L-140 -60 M-84 -50 L-120 -50" stroke="#FFFFFF" stroke-width="4" opacity=".75" stroke-linecap="round"/></g>';
    s += '<g class="ala-condor a2" style="transform-origin:10px -60px"><path d="M10 -60 C60 -90 120 -84 150 -62 C130 -60 136 -50 116 -50 C120 -42 100 -42 96 -38 C70 -40 30 -44 10 -46Z" fill="url(#g-oscuro)" class="c"/>' +
      '<path d="M96 -54 L140 -60 M84 -50 L120 -50" stroke="#FFFFFF" stroke-width="4" opacity=".75" stroke-linecap="round"/></g>';
    s += '<path d="M-26 -30 C-34 -60 -20 -80 0 -80 C20 -80 34 -60 26 -30 Q0 -20 -26 -30Z" fill="url(#g-oscuro)" class="c"/>';
    s += '<path d="M-22 -26 L-10 -6 L0 -24 L10 -6 L22 -26" fill="url(#g-oscuro)" class="c2"/>';
    s += '<path d="M-22 -80 C-30 -70 -16 -64 0 -66 C16 -64 30 -70 22 -80 C20 -88 -20 -88 -22 -80Z" fill="url(#g-blanco)" class="c2"/>';
    s += '<circle cx="0" cy="-104" r="26" fill="#C9A9A6" class="c"/><path d="M-6 -130 C-4 -140 8 -140 8 -128" fill="#8C6A66" class="c2"/>';
    s += '<path d="M14 -100 C26 -100 30 -92 24 -86 L14 -92Z" fill="#F2E6C9" class="c2"/>';
    s += cara(0, -104, 22);
    return s;
  };
  D.colibri = function () {
    var s = '<g class="ala ala-mov-r" style="transform-origin:-4px -60px"><path d="M-4 -60 C-20 -110 -64 -120 -76 -104 C-66 -84 -40 -62 -4 -56Z" fill="#E6D3B8" opacity=".8" class="c2"/></g>';
    s += '<path d="M-24 -40 L-48 -6 L-36 -4 L-30 -14 L-24 -26Z" fill="#6E5A3E" class="c2"/>';
    s += '<path d="M-30 -36 C-40 -60 -20 -76 0 -72 C20 -68 30 -50 22 -32 C14 -20 -20 -18 -30 -36Z" fill="url(#g-cafe)" class="c"/>';
    s += '<path d="M-20 -34 C-10 -24 10 -26 16 -36 C10 -22 -14 -20 -20 -34Z" fill="#E9A76A"/>';
    s += '<circle cx="6" cy="-88" r="24" fill="url(#g-cafe)" class="c"/><path d="M28 -92 L78 -88 L28 -84Z" fill="url(#g-pico)" class="c2"/>';
    s += cara(6, -90, 20);
    s += '<g class="ala ala-mov-r" style="transform-origin:-6px -54px"><path d="M-6 -54 C-26 -100 -70 -108 -84 -92 C-74 -74 -44 -54 -6 -50Z" fill="#F1E2CB" opacity=".9" class="c2"/></g>';
    return s;
  };
  D.tortuga = function () {
    var s = pata(-34, -24, -4, 'g-verde', 14) + pata(30, -24, -4, 'g-verde', 14);
    s += '<path d="M40 -40 C56 -54 70 -70 82 -78" stroke="' + C + '" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M40 -40 C56 -54 70 -70 82 -78" stroke="url(#g-verde)" stroke-width="16" fill="none" stroke-linecap="round"/>';
    s += '<g class="cabeza-tortuga"><ellipse cx="88" cy="-88" rx="24" ry="20" fill="url(#g-verde)" class="c"/>' + cara(90, -90, 18) + '</g>';
    s += '<path d="M-60 -24 C-60 -80 60 -80 60 -24 Z" fill="url(#g-cafe)" class="c"/>';
    s += '<path d="M-30 -66 L-10 -76 L14 -74 L32 -62 L20 -44 L-16 -44Z" fill="#C49A6C" class="c2"/><path d="M-30 -66 L-50 -34 M32 -62 L52 -34 M-16 -44 L-20 -24 M20 -44 L24 -24" stroke="' + C + '" stroke-width="2.5"/>';
    s += '<path d="M-64 -24 H64 Q60 -14 -60 -14Z" fill="#8A6A46" class="c2"/><path d="M-40 -70 C-30 -78 -14 -80 0 -80" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".4" stroke-linecap="round"/>';
    return s;
  };
  D.rana = function () {
    var s = '<path d="M-44 -4 C-56 -6 -58 -24 -40 -28 M44 -4 C56 -6 58 -24 40 -28" stroke="' + C + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-44 -4 C-56 -6 -58 -24 -40 -28 M44 -4 C56 -6 58 -24 40 -28" stroke="url(#g-azul)" stroke-width="10" fill="none" stroke-linecap="round"/>';
    s += '<path d="M-44 -10 C-50 -50 -30 -70 0 -70 C30 -70 50 -50 44 -10 Q0 0 -44 -10Z" fill="url(#g-naranja)" class="c"/>';
    s += '<circle cx="-20" cy="-40" r="6" fill="' + C + '"/><circle cx="18" cy="-28" r="5" fill="' + C + '"/><circle cx="26" cy="-50" r="4" fill="' + C + '"/><circle cx="-6" cy="-22" r="4" fill="' + C + '"/>';
    s += '<circle cx="-22" cy="-70" r="16" fill="url(#g-naranja)" class="c"/><circle cx="22" cy="-70" r="16" fill="url(#g-naranja)" class="c"/>';
    s += '<g class="ojos" style="animation-duration:4.4s"><circle cx="-22" cy="-72" r="9" fill="' + C + '"/><circle cx="22" cy="-72" r="9" fill="' + C + '"/><circle cx="-25" cy="-75" r="3.5" fill="#FFFFFF"/><circle cx="19" cy="-75" r="3.5" fill="#FFFFFF"/></g>';
    s += '<path d="M-16 -44 Q0 -32 16 -44" stroke="' + C + '" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-28" cy="-46" rx="6" ry="4" fill="#FF8FB1" opacity=".7"/><ellipse cx="28" cy="-46" rx="6" ry="4" fill="#FF8FB1" opacity=".7"/>';
    s += '<ellipse cx="-30" cy="-4" rx="10" ry="5" fill="url(#g-azul)" class="c2"/><ellipse cx="30" cy="-4" rx="10" ry="5" fill="url(#g-azul)" class="c2"/>';
    return s;
  };
  D.delfin = function () {
    var s = '<path d="M-70 -30 C-60 -80 20 -100 60 -70 C72 -62 98 -62 108 -56 C98 -50 80 -48 64 -46 C40 -20 -20 -10 -50 -20 L-76 -6 L-70 -24 L-90 -30Z" fill="url(#g-rosa)" class="c"/>';
    s += '<path d="M-10 -84 C-6 -100 10 -104 14 -96 C8 -92 4 -86 6 -80Z" fill="#F07FA6" class="c2"/>';
    s += '<path d="M10 -40 C20 -30 30 -20 26 -12 C18 -20 8 -26 0 -34Z" fill="#F07FA6" class="c2"/>';
    s += '<path d="M-40 -44 C-10 -30 30 -34 56 -50" stroke="#FFE1EC" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>';
    s += cara(34, -66, 18);
    return s;
  };
  D.armadillo = function () {
    var s = pata(-26, -16, -2, 'g-piel3', 9) + pata(24, -16, -2, 'g-piel3', 9);
    s += '<g class="cola-gato" style="transform-origin:-50px -20px"><path d="M-50 -20 C-70 -16 -80 -8 -88 -4" stroke="' + C + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-50 -20 C-70 -16 -80 -8 -88 -4" stroke="#A89BB0" stroke-width="7" fill="none" stroke-linecap="round"/></g>';
    s += '<path d="M-54 -16 C-54 -66 40 -70 44 -16 Z" fill="url(#g-gris)" class="c"/>';
    for (var i = 0; i < 5; i++) s += '<path d="M' + (-34 + i * 16) + ' -60 C' + (-38 + i * 16) + ' -40 ' + (-38 + i * 16) + ' -26 ' + (-36 + i * 16) + ' -16" stroke="' + C + '" stroke-width="2.5" fill="none"/>';
    s += '<path d="M-40 -50 C-20 -60 10 -62 30 -52" stroke="#FFFFFF" stroke-width="4" opacity=".4" fill="none" stroke-linecap="round"/>';
    s += '<path d="M40 -26 L52 -62 L60 -40Z M52 -30 L70 -60 L72 -36Z" fill="#D9A47A" class="c2"/>';
    s += '<path d="M36 -14 C34 -40 60 -48 74 -36 C86 -28 96 -22 100 -18 C80 -10 54 -6 36 -14Z" fill="url(#g-piel3)" class="c"/>';
    s += cara(62, -30, 15);
    return s;
  };
  D.mono = function () {
    var s = '<g class="cola-gato" style="transform-origin:-20px -30px"><path d="M-20 -30 C-60 -30 -66 -80 -44 -86 C-30 -90 -28 -74 -38 -72" stroke="' + C + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-20 -30 C-60 -30 -66 -80 -44 -86 C-30 -90 -28 -74 -38 -72" stroke="url(#g-cafe)" stroke-width="7" fill="none" stroke-linecap="round"/></g>';
    s += pata(-14, -30, -6, 'g-cafe', 10) + pata(14, -30, -6, 'g-cafe', 10);
    s += '<path d="M-28 -22 C-34 -60 -20 -80 0 -80 C20 -80 34 -60 28 -22 Q0 -14 -28 -22Z" fill="url(#g-cafe)" class="c"/><ellipse cx="0" cy="-46" rx="14" ry="18" fill="#F2C9A0"/>';
    s += '<g class="brazo-d" style="transform-origin:22px -70px">' + pata(22, -70, -110, 'g-cafe', 9) + '</g>' + pata(-22, -70, -40, 'g-cafe', 9);
    s += '<circle cx="-40" cy="-118" r="13" fill="url(#g-cafe)" class="c"/><circle cx="40" cy="-118" r="13" fill="url(#g-cafe)" class="c"/><circle cx="-40" cy="-118" r="6" fill="#F2C9A0"/><circle cx="40" cy="-118" r="6" fill="#F2C9A0"/>';
    s += '<circle cx="0" cy="-116" r="36" fill="url(#g-cafe)" class="c"/><path d="M-24 -124 C-24 -142 -4 -142 0 -132 C4 -142 24 -142 24 -124 C30 -100 14 -88 0 -88 C-14 -88 -30 -100 -24 -124Z" fill="#F2C9A0" class="c2"/>';
    s += cara(0, -114, 28);
    return s;
  };
  D.tucan = function () {
    var s = pata(-6, -20, -2, 'g-azul', 6) + pata(8, -20, -2, 'g-azul', 6);
    s += '<path d="M-18 -30 L-34 4 L-20 2 L-12 -20Z" fill="url(#g-oscuro)" class="c2"/>';
    s += '<path d="M-26 -24 C-34 -66 -18 -90 4 -90 C24 -88 30 -60 22 -26 Q0 -16 -26 -24Z" fill="url(#g-oscuro)" class="c"/>';
    s += '<path d="M-8 -82 C4 -86 18 -80 20 -64 C14 -54 -4 -56 -10 -66Z" fill="#FFF3B0" class="c2"/><path d="M-12 -34 C-4 -28 10 -28 16 -34" stroke="#EF476F" stroke-width="6" stroke-linecap="round"/>';
    s += '<path d="M14 -100 C40 -108 76 -98 84 -82 C72 -76 40 -74 16 -80Z" fill="url(#g-naranja)" class="c"/><path d="M60 -96 C72 -94 80 -88 84 -82 C74 -82 66 -86 60 -96Z" fill="#EF476F"/><path d="M16 -88 C40 -88 60 -86 80 -82" stroke="' + C + '" stroke-width="2"/>';
    s += '<circle cx="2" cy="-96" r="12" fill="#5FD3F2" class="c2"/>';
    s += '<g class="ojos" style="animation-duration:3.8s"><circle cx="2" cy="-96" r="6" fill="' + C + '"/><circle cx="0" cy="-98" r="2.4" fill="#FFFFFF"/><circle cx="4" cy="-93" r="1.2" fill="#FFFFFF"/></g>';
    return s;
  };
  D.piquero = function () {
    var s = '<g class="pata-baila" style="transform-origin:-10px -24px"><path d="M-10 -24 V-6" stroke="' + C + '" stroke-width="10" stroke-linecap="round"/><path d="M-10 -24 V-6" stroke="#3AA0FF" stroke-width="6"/><path d="M-24 -2 Q-10 -12 2 -2Z" fill="#3AA0FF" class="c2"/></g>';
    s += '<g class="pata-baila p2" style="transform-origin:10px -24px"><path d="M10 -24 V-6" stroke="' + C + '" stroke-width="10" stroke-linecap="round"/><path d="M10 -24 V-6" stroke="#3AA0FF" stroke-width="6"/><path d="M-2 -2 Q10 -12 24 -2Z" fill="#3AA0FF" class="c2"/></g>';
    s += '<path d="M-30 -30 C-40 -70 -20 -90 0 -90 C24 -90 36 -64 28 -28 Q0 -18 -30 -30Z" fill="url(#g-blanco)" class="c"/>';
    s += '<path d="M-30 -40 C-40 -60 -30 -76 -20 -78 C-14 -60 -16 -44 -24 -30Z" fill="url(#g-cafe)" class="c2"/>';
    s += '<circle cx="2" cy="-110" r="26" fill="url(#g-blanco)" class="c"/><path d="M-6 -126 C0 -132 10 -132 16 -126" stroke="#B5A899" stroke-width="3" fill="none"/>';
    s += '<path d="M22 -112 L58 -104 L22 -98Z" fill="#7FA4C8" class="c2"/>';
    s += cara(2, -112, 22);
    return s;
  };
  D.venado = function () {
    var s = pata(-30, -50, -4, 'g-cafe', 8) + pata(-14, -50, -4, 'g-cafe', 8) + pata(18, -50, -4, 'g-cafe', 8) + pata(32, -50, -4, 'g-cafe', 8);
    s += '<path d="M-48 -64 C-56 -74 -50 -82 -44 -80" stroke="' + C + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-48 -64 C-56 -74 -50 -82 -44 -80" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round"/>';
    s += '<path d="M-48 -54 C-54 -76 -36 -86 -10 -84 C20 -86 46 -80 48 -60 C48 -44 30 -40 0 -40 C-30 -40 -46 -42 -48 -54Z" fill="url(#g-naranja)" class="c"/>';
    s += '<circle cx="-24" cy="-70" r="3.5" fill="#FFF3E0"/><circle cx="-8" cy="-74" r="3" fill="#FFF3E0"/><circle cx="8" cy="-70" r="3.5" fill="#FFF3E0"/>';
    s += '<path d="M28 -74 C30 -100 36 -112 42 -118 L58 -110 C52 -100 46 -84 46 -70Z" fill="url(#g-naranja)" class="c"/>';
    s += '<path d="M40 -150 C36 -166 30 -170 26 -176 M40 -150 C38 -162 44 -170 48 -176 M58 -150 C60 -166 66 -170 70 -176 M58 -150 C58 -160 54 -168 54 -174" stroke="#8A5A3C" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s += '<path d="M32 -142 L18 -152 L34 -134Z M66 -142 L80 -152 L64 -134Z" fill="url(#g-naranja)" class="c2"/>';
    s += '<ellipse cx="49" cy="-132" rx="22" ry="20" fill="url(#g-naranja)" class="c"/><ellipse cx="56" cy="-120" rx="11" ry="8" fill="#FFF3E0" class="c1"/>';
    s += cara(48, -134, 18);
    return s;
  };
  D.lobo = function () {
    var s = '<path d="M-70 -6 C-80 -10 -86 -2 -92 2 C-80 6 -70 4 -60 0Z" fill="url(#g-gris)" class="c2"/>';
    s += '<path d="M-64 -4 C-70 -30 -40 -50 -10 -58 C6 -80 14 -100 24 -110 L48 -104 C46 -80 40 -50 36 -20 C30 -4 -40 0 -64 -4Z" fill="url(#g-gris)" class="c"/>';
    s += '<path d="M-10 -30 C0 -50 14 -70 26 -90" stroke="#C9CEDA" stroke-width="7" fill="none" opacity=".7" stroke-linecap="round"/>';
    s += '<path d="M10 -14 C20 -4 32 -2 40 -4 C34 -12 26 -18 20 -24Z" fill="#7C8295" class="c2"/>';
    s += '<ellipse cx="36" cy="-118" rx="24" ry="20" fill="url(#g-gris)" class="c"/><ellipse cx="48" cy="-108" rx="12" ry="8" fill="#C9CEDA" class="c1"/><ellipse cx="52" cy="-112" rx="4" ry="3" fill="' + C + '"/>';
    s += '<path d="M44 -106 l-16 -2 M44 -104 l-16 4 M58 -106 l14 -3 M58 -104 l14 3" stroke="' + C + '" stroke-width="1.3" opacity=".6"/>';
    s += cara(34, -122, 18);
    return s;
  };

  /* ---------- Accesorios para la 2.ª ronda ("de paseo") ---------- */
  function accesorio(tipo, cab, cue) {
    if (tipo === 'sombrero') return '<g transform="translate(' + cab[0] + ' ' + cab[1] + ')"><ellipse cx="0" cy="0" rx="28" ry="6" fill="url(#g-cafe)" class="c2"/><path d="M-16 0 C-16 -22 16 -22 16 0Z" fill="url(#g-cafe)" class="c2"/><path d="M-16 -4 Q0 0 16 -4" stroke="#EF476F" stroke-width="4" fill="none"/></g>';
    if (tipo === 'bufanda') return '<g transform="translate(' + cue[0] + ' ' + cue[1] + ')"><path d="M-22 -6 Q0 6 22 -6 L22 4 Q0 16 -22 4Z" fill="url(#g-rojo)" class="c2"/><path d="M12 2 L18 24 L8 24 L4 6" fill="url(#g-rojo)" class="c2"/><path d="M-10 0 v8 M0 2 v8 M10 0 v8" stroke="#FFD23F" stroke-width="3"/></g>';
    var g = '<g transform="translate(' + cue[0] + ' ' + cue[1] + ')"><path d="M-22 -4 Q0 10 22 -4" stroke="#3BB273" stroke-width="3" fill="none"/>';
    [-18, -9, 0, 9, 18].forEach(function (x, i) { g += A.geranio(x, (Math.abs(x) < 10 ? 4 : 0), 0.55, ['#FFD23F', '#EF476F', '#FFFFFF', '#9B5DE5', '#FF8FB1'][i]); });
    return g + '</g>';
  }

  /* ---------- Datos de cada visitante (orden fijo) ---------- */
  var LISTA = [
    { id: 'llama', nombre: 'la llama', frases: ['¡Soy la llama!', 'Vivo en las montañas.'], casa: [590, 648, 0.5], llegada: 'camina', cab: [37, -184], cue: [38, -132] },
    { id: 'cuy', nombre: 'el cuy', frases: ['¡Soy el cuy!', 'Me gusta comer alfalfa.'], casa: [1258, 750, 0.55], llegada: 'corre', cab: [4, -56], cue: [4, -12] },
    { id: 'oso', nombre: 'el oso de anteojos', frases: ['¡Soy el oso de anteojos!', 'Vivo en el bosque nublado.'], casa: [40, 744, 0.45], llegada: 'camina', cab: [0, -160], cue: [0, -80] },
    { id: 'condor', nombre: 'el cóndor', frases: ['¡Soy el cóndor!', 'Vuelo muy alto en los Andes.'], casa: [470, 320, 0.72], llegada: 'planea', cab: [0, -128], cue: [0, -78], vuela: true },
    { id: 'colibri', nombre: 'el colibrí gigante', frases: ['¡Soy el colibrí gigante!', 'Tomo el néctar de las flores.'], casa: [1545, 610, 0.5], llegada: 'vuela', cab: [6, -110], cue: [4, -68], vuela: true },
    { id: 'tortuga', nombre: 'la tortuga gigante', frases: ['¡Soy la tortuga gigante!', 'Vivo en las islas Galápagos.'], casa: [880, 872, 0.45], llegada: 'lento', cab: [90, -106], cue: [70, -70] },
    { id: 'rana', nombre: 'la rana de colores', frases: ['¡Soy la rana de colores!', 'Vivo en la selva húmeda.'], casa: [700, 870, 0.5], llegada: 'salta', cab: [0, -84], cue: [0, -40] },
    { id: 'delfin', nombre: 'el delfín rosado', frases: ['¡Soy el delfín rosado!', 'Nado en los ríos amazónicos.'], casa: [870, 716, 0.38], llegada: 'saltoAgua', cab: [34, -86], cue: [10, -60], agua: true },
    { id: 'armadillo', nombre: 'el armadillo', frases: ['¡Soy el armadillo!', 'Tengo una armadura muy dura.'], casa: [470, 870, 0.5], llegada: 'rueda', cab: [62, -48], cue: [50, -24] },
    { id: 'mono', nombre: 'el mono', frases: ['¡Soy el mono!', 'Salto de rama en rama.'], casa: [1030, 660, 0.42], llegada: 'baja', cab: [0, -150], cue: [0, -80] },
    { id: 'tucan', nombre: 'el tucán', frases: ['¡Soy el tucán!', 'Mi pico es muy colorido.'], casa: [1375, 462, 0.5], llegada: 'vuela', cab: [0, -100], cue: [0, -56] },
    { id: 'piquero', nombre: 'el piquero patas azules', frases: ['¡Soy el piquero patas azules!', 'Bailo con mis patas azules.'], casa: [1080, 872, 0.5], llegada: 'camina', cab: [2, -134], cue: [0, -84] },
    { id: 'venado', nombre: 'el venado', frases: ['¡Soy el venado!', 'Corro feliz por el páramo.'], casa: [1548, 662, 0.42], llegada: 'salta', cab: [49, -154], cue: [40, -96] },
    { id: 'lobo', nombre: 'el lobo marino', frases: ['¡Soy el lobo marino!', 'Me encanta nadar y tomar sol.'], casa: [1300, 872, 0.48], llegada: 'desliza', cab: [36, -138], cue: [26, -94] }
  ];

  function arte(idx, acc) {
    var v = LISTA[idx];
    var s = '<g class="pj vis-' + v.id + '">' + (v.vuela || v.agua ? '' : A.sombra(0, 0, 44, 8)) + '<g class="respira">' + D[v.id]() + '</g>';
    if (acc) s += accesorio(acc, v.cab, v.cue);
    return s + '</g>';
  }

  /** Grupo completo para el pueblito. */
  function enPueblo(idx, acc) {
    var v = LISTA[idx], c = v.casa;
    return '<g class="visitante" data-v="' + idx + '" transform="translate(' + c[0] + ' ' + c[1] + ') scale(' + c[2] + ')">' +
      '<g class="vis-llegada"><g class="vis-idle idle-' + v.id + '">' + arte(idx, acc) + '</g></g>' +
      '<rect x="-90" y="-200" width="180" height="210" fill="none" pointer-events="all"/></g>';
  }

  /** Keyframes de llegada (en unidades del dibujo). */
  function llegada(tipo) {
    var e = 'cubic-bezier(.34,1.56,.64,1)';
    switch (tipo) {
      case 'camina': return { dur: 3200, kf: [{ transform: 'translate(-1400px,0)' }, { transform: 'translate(-700px,-14px)', offset: 0.5 }, { transform: 'translate(-300px,0)', offset: 0.75 }, { transform: 'translate(0,0)' }] };
      case 'corre': return { dur: 1600, kf: [{ transform: 'translate(1400px,0)' }, { transform: 'translate(30px,-10px)', offset: 0.85 }, { transform: 'translate(0,0)' }] };
      case 'lento': return { dur: 5000, kf: [{ transform: 'translate(-900px,0)' }, { transform: 'translate(0,0)' }] };
      case 'planea': return { dur: 3600, kf: [{ transform: 'translate(-1600px,-500px) rotate(-10deg)' }, { transform: 'translate(-700px,-80px) rotate(8deg)', offset: 0.45 }, { transform: 'translate(-200px,-160px) rotate(-6deg)', offset: 0.75 }, { transform: 'translate(0,0) rotate(0)' }] };
      case 'vuela': return { dur: 2400, kf: [{ transform: 'translate(900px,-900px)' }, { transform: 'translate(400px,-200px)', offset: 0.4 }, { transform: 'translate(160px,-360px)', offset: 0.6 }, { transform: 'translate(-30px,-40px)', offset: 0.85 }, { transform: 'translate(0,0)' }] };
      case 'salta': return { dur: 2600, kf: [{ transform: 'translate(1000px,0)' }, { transform: 'translate(750px,-180px)', offset: 0.17 }, { transform: 'translate(500px,0)', offset: 0.33 }, { transform: 'translate(330px,-180px)', offset: 0.5 }, { transform: 'translate(160px,0)', offset: 0.67 }, { transform: 'translate(80px,-140px)', offset: 0.83 }, { transform: 'translate(0,0)' }] };
      case 'saltoAgua': return { dur: 2200, kf: [{ transform: 'translate(-200px,80px) rotate(-40deg) scale(.6)', opacity: 0 }, { transform: 'translate(-120px,-260px) rotate(-10deg) scale(1)', opacity: 1, offset: 0.4 }, { transform: 'translate(-20px,-120px) rotate(30deg)', offset: 0.7 }, { transform: 'translate(0,0) rotate(0)' }] };
      case 'rueda': return { dur: 2400, kf: [{ transform: 'translate(1200px,-30px) rotate(-1080deg) scale(.7)' }, { transform: 'translate(40px,-30px) rotate(-30deg) scale(.7)', offset: 0.8 }, { transform: 'translate(0,0) rotate(0) scale(1)' }] };
      case 'baja': return { dur: 2400, kf: [{ transform: 'translate(0,-900px)' }, { transform: 'translate(-60px,-200px) rotate(-12deg)', offset: 0.55 }, { transform: 'translate(30px,-60px) rotate(8deg)', offset: 0.8 }, { transform: 'translate(0,0) rotate(0)' }] };
      case 'desliza': return { dur: 2600, kf: [{ transform: 'translate(1200px,0)' }, { transform: 'translate(-40px,0)', offset: 0.85 }, { transform: 'translate(0,0)' }] };
    }
    return { dur: 1500, kf: [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], easing: e };
  }

  PW.arte.visitantes = {
    LISTA: LISTA,
    arte: arte,
    enPueblo: enPueblo,
    llegada: llegada,
    /** SVG autónomo (tarjetas, silueta, baile, fiesta). */
    svg: function (idx, acc, clase) {
      return '<svg class="vis-svg ' + (clase || '') + '" viewBox="-110 -210 230 225" xmlns="http://www.w3.org/2000/svg">' + arte(idx, acc) + '</svg>';
    }
  };
})();
