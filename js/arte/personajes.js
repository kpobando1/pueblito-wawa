/* =========================================================
   arte/personajes.js — Quindi el colibrí y los amigos del
   pueblo, con acabado de volumen tipo animación 3D:
   ojos grandes con iris y brillos, nariz y rubor suaves,
   brillo especular, extremidades con volumen y boca que se
   mueve al hablar. Expresiones: feliz, sorpresa, pensativo,
   celebra y triste. Pies en (0,0).
   ========================================================= */
(function () {
  'use strict';
  var A = PW.arte.A, C = A.C;
  var uid = 0;

  function parpadeo() {
    uid++;
    var d = (3 + ((uid * 37) % 30) / 10).toFixed(1), del = (-(uid * 13) % 40 / 10).toFixed(1);
    return 'style="animation-duration:' + d + 's;animation-delay:' + del + 's"';
  }

  /** Ojo con esclerótica, iris, pupila, dos brillos y párpado. */
  function ojo(ex, ey, er, iris) {
    return '<ellipse cx="' + ex + '" cy="' + ey + '" rx="' + (er * 1.08) + '" ry="' + (er * 1.32) + '" fill="url(#g-esclera)" stroke="' + C + '" stroke-width="' + (er * 0.16).toFixed(2) + '"/>' +
      '<circle cx="' + ex + '" cy="' + (ey + er * 0.16) + '" r="' + (er * 0.8) + '" fill="url(#g-iris-' + (iris || 'cafe') + ')"/>' +
      '<circle cx="' + ex + '" cy="' + (ey + er * 0.22) + '" r="' + (er * 0.42) + '" fill="#170F22"/>' +
      '<ellipse cx="' + (ex - er * 0.34) + '" cy="' + (ey - er * 0.3) + '" rx="' + (er * 0.34) + '" ry="' + (er * 0.38) + '" fill="#FFFFFF"/>' +
      '<circle cx="' + (ex + er * 0.32) + '" cy="' + (ey + er * 0.5) + '" r="' + (er * 0.14) + '" fill="#FFFFFF" opacity=".9"/>' +
      '<path d="M' + (ex - er * 1.12) + ' ' + (ey - er * 0.45) + ' Q' + ex + ' ' + (ey - er * 2.15) + ' ' + (ex + er * 1.12) + ' ' + (ey - er * 0.45) + '" stroke="' + C + '" stroke-width="' + (er * 0.26).toFixed(2) + '" fill="none" stroke-linecap="round"/>';
  }

  /** Cara con todas las expresiones (se alternan por clase CSS). */
  function cara(cx, cy, r, o) {
    o = o || {};
    var k = o.ojoEsc || 1;
    var sep = r * 0.37 * Math.min(1.1, k), ey = cy + r * 0.02, er = r * 0.17 * k, my = cy + r * 0.46, mx = cx;
    var s = '<g class="cara">';
    // Rubor suave
    s += '<ellipse cx="' + (cx - sep - r * 0.18) + '" cy="' + (cy + r * 0.32) + '" rx="' + (r * 0.2) + '" ry="' + (r * 0.13) + '" fill="url(#g-rubor)"/>';
    s += '<ellipse cx="' + (cx + sep + r * 0.18) + '" cy="' + (cy + r * 0.32) + '" rx="' + (r * 0.2) + '" ry="' + (r * 0.13) + '" fill="url(#g-rubor)"/>';
    // Nariz con volumen
    if (!o.sinNariz) {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + r * 0.26) + '" rx="' + (r * 0.09) + '" ry="' + (r * 0.065) + '" fill="#8A4A35" opacity=".22"/>';
      s += '<ellipse cx="' + (cx - r * 0.025) + '" cy="' + (cy + r * 0.235) + '" rx="' + (r * 0.035) + '" ry="' + (r * 0.025) + '" fill="#FFFFFF" opacity=".55"/>';
    }
    // Ojos abiertos (parpadean)
    s += '<g class="ojos" ' + parpadeo() + '>' + ojo(cx - sep, ey, er, o.iris) + ojo(cx + sep, ey, er, o.iris) + '</g>';
    // Ojos felices (celebra) y cerrados (duerme)
    s += '<g class="ojos-felices">';
    [-1, 1].forEach(function (q) { var ex = cx + q * sep; s += '<path d="M' + (ex - er) + ' ' + (ey + er * 0.4) + ' Q' + ex + ' ' + (ey - er * 1.4) + ' ' + (ex + er) + ' ' + (ey + er * 0.4) + '" stroke="' + C + '" stroke-width="' + (er * 0.38).toFixed(2) + '" fill="none" stroke-linecap="round"/>'; });
    s += '</g><g class="ojos-cerrados">';
    [-1, 1].forEach(function (q) { var ex = cx + q * sep; s += '<path d="M' + (ex - er) + ' ' + ey + ' Q' + ex + ' ' + (ey + er) + ' ' + (ex + er) + ' ' + ey + '" stroke="' + C + '" stroke-width="' + (er * 0.32).toFixed(2) + '" fill="none" stroke-linecap="round"/>'; });
    s += '</g>';
    // Cejas por expresión
    var cy0 = ey - er * 2.15, cw = er * 1.05, sw = (r * 0.06).toFixed(1);
    function ceja(cls, dl, dr, incl) {
      var t = '<g class="ceja ' + cls + '">';
      [-1, 1].forEach(function (q) {
        var ex = cx + q * sep, dy = q < 0 ? dl : dr, inc = (incl || 0) * q;
        t += '<path d="M' + (ex - cw) + ' ' + (cy0 + dy + inc) + ' Q' + ex + ' ' + (cy0 + dy - er * 0.5) + ' ' + (ex + cw) + ' ' + (cy0 + dy - inc) + '" stroke="' + (o.cejas || '#3A2620') + '" stroke-width="' + sw + '" fill="none" stroke-linecap="round"/>';
      });
      return t + '</g>';
    }
    s += ceja('c-feliz', 0, 0) + ceja('c-sorpresa', -er * 0.9, -er * 0.9) + ceja('c-pensativo', -er * 0.8, er * 0.1) + ceja('c-triste', 0, 0, -er * 0.5) + ceja('c-celebra', -er * 0.4, -er * 0.4);
    if (!o.sinBoca) {
      var bw = r * 0.24, ln = (r * 0.04).toFixed(2);
      s += '<g class="boca b-feliz"><path d="M' + (mx - bw) + ' ' + (my - 2) + ' Q' + mx + ' ' + (my + bw * 1.15) + ' ' + (mx + bw) + ' ' + (my - 2) + ' Q' + mx + ' ' + (my + bw * 0.4) + ' ' + (mx - bw) + ' ' + (my - 2) + 'Z" fill="url(#g-boca)" stroke="' + C + '" stroke-width="' + ln + '" stroke-linejoin="round"/>' +
        '<ellipse cx="' + mx + '" cy="' + (my + bw * 0.62) + '" rx="' + (bw * 0.38) + '" ry="' + (bw * 0.16) + '" fill="#FF8FA8"/></g>';
      s += '<ellipse class="boca b-sorpresa" cx="' + mx + '" cy="' + (my + bw * 0.2) + '" rx="' + (bw * 0.42) + '" ry="' + (bw * 0.58) + '" fill="url(#g-boca)" stroke="' + C + '" stroke-width="' + ln + '"/>';
      s += '<path class="boca b-pensativo" d="M' + (mx - bw * 0.7) + ' ' + (my + 2) + ' Q' + (mx - bw * 0.1) + ' ' + (my - 3) + ' ' + (mx + bw * 0.7) + ' ' + my + '" stroke="' + C + '" stroke-width="' + (r * 0.055) + '" fill="none" stroke-linecap="round"/>';
      s += '<path class="boca b-triste" d="M' + (mx - bw * 0.75) + ' ' + (my + bw * 0.4) + ' Q' + mx + ' ' + (my - bw * 0.5) + ' ' + (mx + bw * 0.75) + ' ' + (my + bw * 0.4) + '" stroke="' + C + '" stroke-width="' + (r * 0.055) + '" fill="none" stroke-linecap="round"/>';
      s += '<g class="boca b-celebra"><path d="M' + (mx - bw * 1.1) + ' ' + (my - 3) + ' H' + (mx + bw * 1.1) + ' Q' + (mx + bw) + ' ' + (my + bw * 1.5) + ' ' + mx + ' ' + (my + bw * 1.5) + ' Q' + (mx - bw) + ' ' + (my + bw * 1.5) + ' ' + (mx - bw * 1.1) + ' ' + (my - 3) + 'Z" fill="url(#g-boca)" stroke="' + C + '" stroke-width="' + ln + '" stroke-linejoin="round"/>' +
        '<path d="M' + (mx - bw * 0.85) + ' ' + (my - 2) + ' H' + (mx + bw * 0.85) + ' V' + (my + bw * 0.22) + ' Q' + mx + ' ' + (my + bw * 0.32) + ' ' + (mx - bw * 0.85) + ' ' + (my + bw * 0.22) + 'Z" fill="#FFFFFF"/>' +
        '<ellipse cx="' + mx + '" cy="' + (my + bw * 1.08) + '" rx="' + (bw * 0.55) + '" ry="' + (bw * 0.3) + '" fill="#FF8FA8"/></g>';
      // Boca al hablar (se anima con la clase .hablando)
      s += '<g class="boca b-habla" style="transform-origin:' + mx + 'px ' + (my - 2) + 'px"><ellipse cx="' + mx + '" cy="' + (my + bw * 0.3) + '" rx="' + (bw * 0.6) + '" ry="' + (bw * 0.6) + '" fill="url(#g-boca)" stroke="' + C + '" stroke-width="' + ln + '"/>' +
        '<ellipse cx="' + mx + '" cy="' + (my + bw * 0.62) + '" rx="' + (bw * 0.34) + '" ry="' + (bw * 0.18) + '" fill="#FF8FA8"/></g>';
    }
    // Lágrima (solo triste)
    s += '<path class="lagrima" d="M' + (cx + sep + er) + ' ' + (ey + er * 1.5) + ' q' + (er * 0.6) + ' ' + (er * 1.2) + ' 0 ' + (er * 1.6) + ' q-' + (er * 0.6) + ' -' + (er * 0.4) + ' 0 -' + (er * 1.6) + 'Z" fill="#8FDDFF" stroke="' + C + '" stroke-width="1"/>';
    return s + '</g>';
  }

  /** Cabeza con volumen: orejas, brillo especular, luz de borde y sombra del mentón. */
  function cabeza(cx, cy, r, piel) {
    var s = '';
    [-1, 1].forEach(function (q) {
      var ox = cx + q * r * 0.95, oy = cy + r * 0.08;
      s += '<circle cx="' + ox + '" cy="' + oy + '" r="' + (r * 0.21) + '" fill="url(#' + piel + ')" class="c2"/>';
      s += '<circle cx="' + (ox + q * r * 0.02) + '" cy="' + oy + '" r="' + (r * 0.1) + '" fill="#8A4A35" opacity=".18"/>';
    });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#' + piel + ')" class="c"/>';
    s += '<path d="M' + (cx - r * 0.62) + ' ' + (cy + r * 0.6) + ' Q' + cx + ' ' + (cy + r * 1.08) + ' ' + (cx + r * 0.62) + ' ' + (cy + r * 0.6) + '" stroke="#8A4A35" stroke-width="' + (r * 0.1) + '" fill="none" opacity=".1" stroke-linecap="round"/>';
    s += '<ellipse cx="' + (cx - r * 0.38) + '" cy="' + (cy - r * 0.5) + '" rx="' + (r * 0.34) + '" ry="' + (r * 0.2) + '" fill="url(#g-especular)" transform="rotate(-28 ' + (cx - r * 0.38) + ' ' + (cy - r * 0.5) + ')"/>';
    s += '<path d="M' + (cx + r * 0.72) + ' ' + (cy + r * 0.3) + ' Q' + (cx + r * 0.6) + ' ' + (cy + r * 0.78) + ' ' + (cx + r * 0.15) + ' ' + (cy + r * 0.93) + '" stroke="#FFF1E0" stroke-width="' + (r * 0.07) + '" fill="none" opacity=".45" stroke-linecap="round"/>';
    return s;
  }

  /** Brazo con volumen (cápsula) y mano. */
  function brazo(cls, x, y, ang, largo, ropa, piel, guante) {
    return '<g class="' + cls + '" style="transform-origin:' + x + 'px ' + y + 'px"><g transform="rotate(' + ang + ' ' + x + ' ' + y + ')">' +
      '<rect x="' + (x - 7) + '" y="' + (y - 5) + '" width="14" height="' + (largo + 5) + '" rx="7" fill="url(#' + ropa + ')" class="c2"/>' +
      '<rect x="' + (x - 4) + '" y="' + (y - 2) + '" width="3.5" height="' + (largo * 0.7) + '" rx="1.7" fill="#FFFFFF" opacity=".28"/>' +
      '<circle cx="' + x + '" cy="' + (y + largo + 4) + '" r="8.5" fill="' + (guante ? 'url(#g-blanco)' : 'url(#' + piel + ')') + '" class="c2"/>' +
      '<circle cx="' + (x - 6) + '" cy="' + (y + largo + 1) + '" r="3.5" fill="' + (guante ? '#FFFFFF' : 'url(#' + piel + ')') + '" class="c1"/></g></g>';
  }

  /** Pierna con volumen y zapato. */
  function pierna(cls, x, y1, y2, grad, zap, ancho) {
    ancho = ancho || 13;
    return '<g class="' + cls + '" style="transform-origin:' + x + 'px ' + y1 + 'px">' +
      '<rect x="' + (x - ancho / 2) + '" y="' + y1 + '" width="' + ancho + '" height="' + (y2 - y1) + '" rx="' + (ancho / 2) + '" fill="url(#' + grad + ')" class="c2"/>' +
      '<ellipse cx="' + (x + (x < 0 ? -3 : 3)) + '" cy="' + (y2 + 1) + '" rx="' + (ancho * 0.9) + '" ry="' + (ancho * 0.52) + '" fill="url(#' + zap + ')" class="c2"/>' +
      '<ellipse cx="' + (x + (x < 0 ? -6 : 0)) + '" cy="' + (y2 - 2) + '" rx="' + (ancho * 0.32) + '" ry="' + (ancho * 0.15) + '" fill="#FFFFFF" opacity=".45"/></g>';
  }

  function envolver(nombre, exp, cuerpo, extra) {
    return '<g class="pj pj-' + nombre + ' exp-' + (exp || 'feliz') + (extra || '') + '">' + A.sombra(0, 0, 42, 9) + '<g class="respira">' + cuerpo + '</g></g>';
  }

  /* ---------------- Niños ---------------- */
  function nino(o) {
    var s = '';
    s += o.detras || '';
    s += pierna('pierna-i', -10, -38, -6, o.piernas || o.piel, o.zapatos || 'g-rojo') + pierna('pierna-d', 10, -38, -6, o.piernas || o.piel, o.zapatos || 'g-rojo');
    s += brazo('brazo-i', -21, -78, 18, 30, o.mangas || o.ropa, o.piel);
    s += brazo('brazo-d', 21, -78, -18, 30, o.mangas || o.ropa, o.piel);
    s += '<rect x="-7" y="-96" width="14" height="14" rx="5" fill="url(#' + o.piel + ')"/>';
    s += '<path d="' + (o.cuerpo || 'M-24 -28 C-26 -52 -22 -76 -14 -86 H14 C22 -76 26 -52 24 -28 Z') + '" fill="url(#' + o.ropa + ')" class="c"/>';
    s += '<path d="M-14 -80 C-18 -64 -18 -48 -16 -36" stroke="#FFFFFF" stroke-width="4" opacity=".25" fill="none" stroke-linecap="round"/>';
    s += o.adorno || '';
    s += cabeza(0, -124, 42, o.piel);
    s += cara(0, -120, 42, { iris: o.iris });
    s += o.peloFrente || '';
    s += o.delante || '';
    return s;
  }

  function sofi(exp, idle) {
    var trenzas = '<g class="trenza" style="transform-origin:-40px -142px"><path d="M-40 -142 C-64 -132 -66 -106 -57 -94" stroke="url(#g-pelo)" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="-57" cy="-90" r="8" fill="url(#g-rosa)" class="c2"/></g>' +
      '<g class="trenza t2" style="transform-origin:40px -142px"><path d="M40 -142 C64 -132 66 -106 57 -94" stroke="url(#g-pelo)" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="57" cy="-90" r="8" fill="url(#g-rosa)" class="c2"/></g>';
    var pelo = '<path d="M-43 -126 C-48 -174 48 -176 43 -126 C30 -150 -6 -158 -26 -140 C-31 -136 -39 -130 -43 -126Z" fill="url(#g-pelo)" class="c"/>' +
      '<path d="M-18 -160 C-4 -168 14 -164 26 -156" stroke="#B08670" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>';
    var vestido = 'M-31 -26 C-29 -52 -22 -80 -14 -88 H14 C22 -80 29 -52 31 -26 Q0 -20 -31 -26Z';
    var adorno = '<path d="M-14 -86 Q0 -76 14 -86" stroke="#FFFFFF" stroke-width="4" fill="none"/>' + A.geranio(-8, -52, 0.75, '#FFFFFF') + '<path d="M-29 -32 Q0 -24 29 -32" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".7"/>';
    return envolver('sofi', exp, nino({ piel: 'g-piel2', ropa: 'g-amarillo', cuerpo: vestido, adorno: adorno, detras: trenzas, peloFrente: pelo, zapatos: 'g-rosa' }), idle ? ' idle' : '');
  }

  function mateo(exp, idle) {
    var pelo = '<path d="M-43 -128 C-49 -172 45 -178 43 -128 C37 -142 25 -152 9 -150 C-5 -158 -31 -148 -43 -128Z" fill="url(#g-pelo)" class="c"/>' +
      '<path d="M2 -162 C6 -180 20 -182 24 -172" stroke="#2F211C" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M-20 -158 C-8 -164 6 -162 14 -158" stroke="#8C6450" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>';
    var poncho = 'M-35 -30 L-17 -88 H17 L35 -30 Q0 -22 -35 -30Z';
    var adorno = '<path d="M-29 -46 Q0 -40 29 -46 M-25 -56 Q0 -50 25 -56" stroke="#FFD23F" stroke-width="4" fill="none"/><path d="M-27 -51 Q0 -45 27 -51" stroke="#118AB2" stroke-width="2.5" fill="none"/><path d="M-31 -36 l-4 7 M-21 -34 l-2 8 M21 -34 l2 8 M31 -36 l4 7" stroke="#FFD23F" stroke-width="3" stroke-linecap="round"/>';
    return envolver('mateo', exp, nino({ piel: 'g-piel3', ropa: 'g-rojo', mangas: 'g-azul', piernas: 'g-azul', cuerpo: poncho, adorno: adorno, peloFrente: pelo, zapatos: 'g-oscuro' }), idle ? ' idle' : '');
  }

  function musico(inst) {
    var gorro = '<path d="M-37 -148 C-31 -180 31 -180 37 -148 Z" fill="url(#g-rojo)" class="c"/><path d="M-37 -148 H37" stroke="#FFD23F" stroke-width="5"/><circle cx="0" cy="-180" r="6" fill="url(#g-amarillo)" class="c2"/>';
    var ins = inst === 'tambor'
      ? '<g class="toca-tambor"><ellipse cx="0" cy="-48" rx="24" ry="8" fill="#FFF3E0" class="c2"/><path d="M-24 -48 V-24 Q0 -16 24 -24 V-48" fill="url(#g-azul)" class="c2"/><path d="M-24 -42 L0 -26 L24 -42" stroke="#FFD23F" stroke-width="2" fill="none"/></g>'
      : '<g class="toca-flauta"><path d="M-8 -106 L-40 -62" stroke="#C89A66" stroke-width="7" stroke-linecap="round"/><path d="M-8 -106 L-40 -62" class="c1" fill="none"/></g>';
    return envolver('musico', 'feliz', nino({ piel: inst === 'tambor' ? 'g-piel1' : 'g-piel2', ropa: inst === 'tambor' ? 'g-verde' : 'g-morado', piernas: 'g-oscuro', peloFrente: gorro, delante: ins, zapatos: 'g-cafe' }), ' idle baila-suave');
  }

  /* ---------------- Adultos ---------------- */
  function adulto(o) {
    var s = '';
    s += o.detras || '';
    s += pierna('pierna-i', -12, -58, -8, o.piernas || 'g-oscuro', o.zapatos || 'g-oscuro', 15) + pierna('pierna-d', 12, -58, -8, o.piernas || 'g-oscuro', o.zapatos || 'g-oscuro', 15);
    s += o.falda || '';
    s += brazo('brazo-i', -25, -124, 14, 46, o.mangas || o.ropa, o.piel, o.guantes);
    s += brazo('brazo-d', 25, -124, -14, 46, o.mangas || o.ropa, o.piel, o.guantes);
    s += '<rect x="-8" y="-134" width="16" height="12" rx="5" fill="url(#' + o.piel + ')"/>';
    s += '<path d="' + (o.cuerpo || 'M-28 -54 C-30 -84 -26 -118 -18 -130 H18 C26 -118 30 -84 28 -54 Z') + '" fill="url(#' + o.ropa + ')" class="c"/>';
    s += '<path d="M-17 -122 C-21 -100 -21 -80 -19 -62" stroke="#FFFFFF" stroke-width="4" opacity=".22" fill="none" stroke-linecap="round"/>';
    s += o.adorno || '';
    s += cabeza(0, -164, 38, o.piel);
    s += cara(0, -160, 38, { iris: o.iris });
    s += o.peloFrente || '';
    s += o.delante || '';
    return s;
  }

  function rosita(exp, idle) {
    var trenzas = '<g class="trenza" style="transform-origin:-30px -172px"><path d="M-30 -172 C-52 -152 -48 -118 -42 -98" stroke="url(#g-pelo)" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-46 -142 l9 4 M-46 -128 l9 4 M-44 -114 l9 4" stroke="#1E1310" stroke-width="2" opacity=".5"/><circle cx="-42" cy="-96" r="5.5" fill="url(#g-rojo)" class="c2"/></g>' +
      '<g class="trenza t2" style="transform-origin:30px -172px"><path d="M30 -172 C52 -152 48 -118 42 -98" stroke="url(#g-pelo)" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M37 -142 l9 -4 M37 -128 l9 -4 M35 -114 l9 -4" stroke="#1E1310" stroke-width="2" opacity=".5"/><circle cx="42" cy="-96" r="5.5" fill="url(#g-rojo)" class="c2"/></g>';
    var pelo = '<path d="M-39 -166 C-43 -208 43 -208 39 -166 C29 -188 9 -192 0 -184 C-9 -192 -29 -188 -39 -166Z" fill="url(#g-pelo)" class="c"/><path d="M-20 -194 C-10 -200 4 -200 14 -196" stroke="#A57C66" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>';
    var falda = '<path d="M-42 -14 C-40 -42 -31 -64 -25 -72 H25 C31 -64 40 -42 42 -14 Q0 -4 -42 -14Z" fill="url(#g-rojo)" class="c"/><path d="M-40 -22 Q0 -12 40 -22" stroke="#FFD23F" stroke-width="4" fill="none"/><path d="M-39 -28 Q0 -18 39 -28" stroke="#3BB273" stroke-width="2.5" fill="none"/>';
    var delantal = '<path d="M-21 -102 H21 L25 -24 Q0 -18 -25 -24 Z" fill="url(#g-blanco)" class="c2"/><path d="M-21 -102 Q0 -98 21 -102" stroke="#FF8FB1" stroke-width="3" fill="none"/><rect x="-11" y="-64" width="22" height="15" rx="5" fill="#FFC8DD" class="c1"/>' +
      A.geranio(-10, -88, 0.5, '#EF476F') + A.geranio(10, -86, 0.45, '#9B5DE5') +
      '<g>' + [-12, -6, 0, 6, 12].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (-126 + Math.abs(x) * 0.15) + '" r="3.2" fill="url(#g-dorado)"/>'; }).join('') + '</g>';
    var aretes = '<circle cx="-37" cy="-148" r="3.5" fill="url(#g-dorado)"/><circle cx="37" cy="-148" r="3.5" fill="url(#g-dorado)"/>';
    return envolver('rosita', exp, adulto({ piel: 'g-piel2', ropa: 'g-blanco', mangas: 'g-blanco', piernas: 'g-piel2', zapatos: 'g-oscuro', detras: trenzas, falda: falda, adorno: delantal, peloFrente: pelo + aretes }), idle ? ' idle saluda' : '');
  }

  function agente(exp, idle) {
    var gorra = '<path d="M-39 -174 C-39 -208 39 -208 39 -174 Z" fill="url(#g-azul)" class="c"/><path d="M-41 -174 H54 Q50 -165 -41 -167Z" fill="#0B4F6C" class="c2"/><circle cx="0" cy="-189" r="7" fill="url(#g-dorado)" class="c2"/><path d="M-26 -198 Q-10 -204 8 -202" stroke="#9BE3FF" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>';
    var chaleco = '<path d="M-27 -128 H27 L29 -58 H-29Z" fill="url(#g-chaleco)" class="c2"/><path d="M-28 -98 H28 M-29 -78 H29" stroke="#F2F5FA" stroke-width="7"/><path d="M-28 -98 H28 M-29 -78 H29" stroke="#B9C2D3" stroke-width="1.5"/><path d="M0 -128 V-58" stroke="' + C + '" stroke-width="2"/>';
    var silbato = '<g class="silbato"><path d="M-14 -130 Q0 -112 18 -130" stroke="#EF476F" stroke-width="2" fill="none"/><rect x="10" y="-132" width="15" height="9" rx="3" fill="url(#g-gris)" class="c1"/></g>';
    return envolver('agente', exp, adulto({ piel: 'g-piel1', ropa: 'g-azul', mangas: 'g-azul', piernas: 'g-oscuro', guantes: true, adorno: chaleco + silbato, peloFrente: gorra, iris: 'azul' }), idle ? ' idle saluda' : '');
  }

  function juana(exp, idle, pose) {
    var pelo = '<path d="M-37 -170 C-39 -202 39 -202 37 -170 C27 -184 -27 -184 -37 -170Z" fill="url(#g-pelo-gris)" class="c"/><path d="M28 -170 C47 -152 45 -122 39 -106" stroke="url(#g-pelo-gris)" stroke-width="11" fill="none" stroke-linecap="round" class="trenza"/>';
    var sombrero = '<ellipse cx="0" cy="-190" rx="58" ry="12" fill="url(#g-cafe)" class="c"/><path d="M-31 -190 C-31 -226 31 -226 31 -190Z" fill="url(#g-cafe)" class="c"/><path d="M-31 -196 Q0 -190 31 -196" stroke="#EF476F" stroke-width="6" fill="none"/><path d="M-22 -214 Q-6 -220 10 -216" stroke="#E7C4A4" stroke-width="3" fill="none" stroke-linecap="round"/>';
    var lentes = '<circle cx="-14" cy="-160" r="10" fill="#FFFFFF" fill-opacity=".12" stroke="#9B5DE5" stroke-width="2.4"/><circle cx="14" cy="-160" r="10" fill="#FFFFFF" fill-opacity=".12" stroke="#9B5DE5" stroke-width="2.4"/><path d="M-4 -160 H4" stroke="#9B5DE5" stroke-width="2"/>';
    var arrugas = '<path d="M-27 -156 l-5 -2 M27 -156 l5 -2 M-27 -152 l-5 1 M27 -152 l5 1" stroke="#8A4A35" stroke-width="1.4" opacity=".5" stroke-linecap="round"/>';
    var chal = '<g class="chal"><path d="M-35 -130 Q0 -114 35 -130 L41 -84 Q0 -62 -41 -84Z" fill="url(#g-morado)" class="c2"/><path d="M-37 -112 Q0 -94 37 -112" stroke="#FFC8DD" stroke-width="3" fill="none"/>' +
      [-35, -25, -15, -5, 5, 15, 25, 35].map(function (x) { return '<path d="M' + x + ' ' + (-82 + Math.abs(x) * 0.08) + ' v9" stroke="#C29BF5" stroke-width="2.5" stroke-linecap="round"/>'; }).join('') + '</g>';
    var falda = '<path d="M-39 -12 C-37 -42 -29 -64 -23 -72 H23 C29 -64 37 -42 39 -12 Q0 -4 -39 -12Z" fill="url(#g-azul)" class="c"/><path d="M-37 -22 Q0 -14 37 -22" stroke="#FF8FB1" stroke-width="4" fill="none"/>';
    var extra = (idle ? ' idle' : '') + (pose === 'siembra' ? ' siembra' : '');
    return envolver('juana', exp, adulto({ piel: 'g-piel3', ropa: 'g-rosa', mangas: 'g-rosa', piernas: 'g-piel3', zapatos: 'g-oscuro', falda: falda, adorno: chal, peloFrente: pelo + arrugas + lentes + sombrero }), extra);
  }

  /** Adulto de familia (para el Cruce y los retos). */
  function familiar(tipo, exp) {
    if (tipo === 'papa') {
      var pelo = '<path d="M-39 -168 C-43 -206 41 -208 39 -168 C31 -182 -20 -188 -39 -168Z" fill="url(#g-pelo)" class="c"/>';
      return envolver('papa', exp, adulto({ piel: 'g-piel2', ropa: 'g-verde', mangas: 'g-verde', piernas: 'g-azul', zapatos: 'g-cafe', peloFrente: pelo }));
    }
    var coleta = '<path d="M30 -178 C57 -172 59 -138 47 -122" stroke="url(#g-pelo)" stroke-width="15" fill="none" stroke-linecap="round" class="trenza"/>';
    var pelo2 = '<path d="M-39 -162 C-45 -208 43 -210 39 -162 C31 -186 -6 -192 -22 -178 C-28 -174 -35 -168 -39 -162Z" fill="url(#g-pelo)" class="c"/>';
    return envolver('mama', exp, adulto({ piel: 'g-piel1', ropa: 'g-morado', mangas: 'g-morado', piernas: 'g-azul', zapatos: 'g-rojo', detras: coleta, peloFrente: pelo2 }));
  }

  /* ---------------- Michi, el gatito ---------------- */
  function michi(exp, idle) {
    var s = '';
    s += '<g class="cola-gato" style="transform-origin:30px -14px"><path d="M30 -14 C70 -10 74 -60 56 -74" stroke="' + C + '" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M30 -14 C70 -10 74 -60 56 -74" stroke="#FFA040" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M40 -14 C64 -14 68 -48 58 -64" stroke="#FFD9A3" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>';
    s += '<path d="M-40 -4 C-46 -50 -26 -74 0 -74 C26 -74 46 -50 40 -4 Q0 4 -40 -4Z" fill="url(#g-naranja-gato)" class="c"/>';
    s += '<path d="M-14 -44 C-8 -30 8 -30 14 -44 C10 -14 -10 -14 -14 -44Z" fill="#FFF3E0"/>';
    s += '<path d="M-36 -40 l10 4 M-38 -26 l10 2 M36 -40 l-10 4 M38 -26 l-10 2" stroke="#C85A1A" stroke-width="4" stroke-linecap="round"/>';
    s += '<ellipse cx="-16" cy="-4" rx="12" ry="7" fill="url(#g-naranja-gato)" class="c2"/><ellipse cx="16" cy="-4" rx="12" ry="7" fill="url(#g-naranja-gato)" class="c2"/>';
    s += '<path d="M-44 -104 L-42 -152 L-14 -128Z M44 -104 L42 -152 L14 -128Z" fill="url(#g-naranja-gato)" class="c"/>';
    s += '<path d="M-38 -114 L-37 -142 L-22 -128Z M38 -114 L37 -142 L22 -128Z" fill="#FFB8C8"/>';
    s += '<ellipse cx="0" cy="-100" rx="48" ry="40" fill="url(#g-naranja-gato)" class="c"/>';
    s += '<ellipse cx="-18" cy="-122" rx="14" ry="7" fill="url(#g-especular)" transform="rotate(-20 -18 -122)"/>';
    s += '<path d="M-10 -138 l3 12 M0 -140 v12 M10 -138 l-3 12" stroke="#C85A1A" stroke-width="4" stroke-linecap="round"/>';
    s += '<ellipse cx="0" cy="-82" rx="20" ry="13" fill="#FFF3E0"/>';
    s += cara(0, -102, 40, { iris: 'verde', sinNariz: true, ojoEsc: 1.08 });
    s += '<path d="M-5 -90 h10 l-5 5z" fill="#EF476F"/>';
    s += '<path d="M-22 -86 l-26 -4 M-22 -82 l-26 4 M22 -86 l26 -4 M22 -82 l26 4" stroke="' + C + '" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>';
    return '<g class="pj pj-michi exp-' + (exp || 'feliz') + (idle ? ' idle' : '') + '">' + A.sombra(0, 0, 46, 8) + '<g class="respira">' + s + '</g></g>';
  }

  /* =========================================================
     QUINDI EL COLIBRÍ (guía) — sin boca: habla con el pico
     ========================================================= */
  function pluma(d, grad, vena) {
    return '<path d="' + d + '" fill="url(#' + grad + ')" class="c2"/>' + (vena ? '<path d="' + vena + '" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".45" stroke-linecap="round"/>' : '');
  }
  function quindiCuerpo() {
    var s = '';
    // Nido (solo durmiendo)
    s += '<g class="nido"><ellipse cx="-4" cy="64" rx="72" ry="25" fill="url(#g-cafe)" class="c"/>' +
      '<path d="M-72 60 Q-30 76 0 68 Q30 76 68 58 M-64 72 Q-20 82 20 78 Q44 76 62 68 M-52 54 Q-10 64 30 58" stroke="#5A3A24" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M-68 52 l-10 -6 M62 50 l12 -8 M-30 48 l-4 -10" stroke="#8A5A3C" stroke-width="3" stroke-linecap="round"/></g>';
    // Ala trasera
    s += '<g class="ala ala-t"><g class="ala-mov" style="transform-origin:-6px -6px">' +
      pluma('M-6 -6 C-22 -54 -62 -82 -90 -72 C-94 -64 -88 -56 -80 -52 C-88 -48 -86 -40 -76 -36 C-82 -30 -76 -22 -64 -22 C-46 -14 -26 -8 -6 -6Z', 'g-q-ala', 'M-14 -14 C-34 -36 -58 -54 -80 -62') + '</g></g>';
    // Cola en abanico (tres plumas)
    s += '<g class="cola" style="transform-origin:-32px 26px">' +
      pluma('M-30 22 C-46 34 -62 50 -78 58 C-70 62 -60 60 -50 54 C-42 46 -34 36 -26 30Z', 'g-q-cola', 'M-34 32 L-70 56') +
      pluma('M-28 26 C-40 42 -52 60 -62 74 C-54 76 -46 70 -40 62 C-34 50 -28 40 -22 32Z', 'g-q-cola') +
      pluma('M-22 30 C-28 48 -34 64 -38 78 C-30 78 -24 70 -22 60 C-18 48 -16 40 -14 34Z', 'g-q-cola') + '</g>';
    // Cuerpo con volumen y pecho claro
    s += '<path d="M-40 18 C-48 -10 -28 -26 -4 -20 C18 -16 34 0 30 22 C28 44 6 54 -14 50 C-30 46 -38 34 -40 18Z" fill="url(#g-q-cuerpo)" class="c"/>';
    s += '<path d="M-24 20 C-18 40 4 46 18 34 C16 20 8 8 -4 8 C-16 8 -24 12 -24 20Z" fill="url(#g-q-pecho)"/>';
    s += '<path d="M-18 26 q4 4 8 0 M-6 32 q4 4 8 0 M-12 38 q4 4 8 0" stroke="#BFE5D2" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    s += '<ellipse cx="-24" cy="-4" rx="10" ry="6" fill="url(#g-especular)" transform="rotate(-30 -24 -4)"/>';
    // Patitas (visibles al posarse)
    s += '<g class="patitas"><path d="M-10 48 v10 l-5 4 M-10 58 l5 4 M4 46 v10 l-5 4 M4 56 l5 4" stroke="' + C + '" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>';
    // Cabeza
    s += '<circle cx="12" cy="-32" r="37" fill="url(#g-q-cuerpo)" class="c"/>';
    s += '<ellipse cx="-2" cy="-56" rx="16" ry="9" fill="url(#g-especular)" transform="rotate(-25 -2 -56)"/>';
    s += '<path d="M44 -18 Q38 -2 20 4" stroke="#B8FFE0" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>';
    // Copete
    s += '<g class="copete" style="transform-origin:6px -66px">' +
      pluma('M6 -66 C-2 -86 6 -96 14 -92 C10 -84 12 -74 12 -66Z', 'g-q-cuerpo') +
      pluma('M12 -66 C16 -84 30 -88 32 -80 C26 -78 20 -72 18 -64Z', 'g-q-cuerpo') + '</g>';
    // Garganta iridiscente (gorguera)
    s += '<path d="M8 -8 C20 2 38 0 48 -14 C50 -4 40 8 26 12 C14 14 4 6 8 -8Z" fill="url(#g-q-garganta)" class="c2"/>';
    s += '<path class="iri-brillo" d="M16 4 C24 8 32 6 40 -2" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>';
    // Ojos grandes (sin boca)
    s += '<g class="cara-q">' + cara(14, -36, 30, { sinBoca: true, sinNariz: true, iris: 'q', ojoEsc: 1.3 }) + '</g>';
    // Pico: superior fijo e inferior que se abre al hablar
    s += '<g class="pico-sup" style="transform-origin:46px -30px"><path d="M45 -40 C60 -38 86 -34 108 -30 C88 -27 62 -28 46 -27Z" fill="url(#g-pico)" class="c2"/>' +
      '<path d="M52 -36 C70 -34 86 -32 98 -31" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".5" stroke-linecap="round"/></g>';
    s += '<g class="pico-inf" style="transform-origin:46px -27px"><path d="M46 -28 C62 -27 84 -27 100 -26 C84 -23 62 -22 46 -20Z" fill="url(#g-pico)" class="c2"/></g>';
    // Ala delantera con plumas
    s += '<g class="ala ala-d"><g class="ala-mov" style="transform-origin:-8px 2px">' +
      pluma('M-8 2 C-28 -52 -76 -74 -100 -56 C-98 -48 -90 -44 -82 -42 C-90 -36 -88 -28 -78 -26 C-84 -18 -76 -10 -64 -12 C-44 -2 -24 2 -8 2Z', 'g-q-ala') +
      '<path d="M-20 -10 C-40 -34 -62 -48 -84 -50 M-16 -4 C-40 -20 -62 -30 -82 -34 M-14 0 C-36 -8 -56 -14 -72 -18" stroke="#3FB98A" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/></g></g>';
    // Pensando y durmiendo
    s += '<g class="piensa"><circle cx="58" cy="-78" r="5" fill="#FFFFFF" class="c1"/><circle cx="72" cy="-94" r="8" fill="#FFFFFF" class="c1"/><circle cx="92" cy="-114" r="12" fill="#FFFFFF" class="c1"/></g>';
    s += '<g class="zzz"><text x="46" y="-74" class="z z1">z</text><text x="62" y="-94" class="z z2">z</text><text x="80" y="-116" class="z z3">Z</text></g>';
    return s;
  }

  function quindi(clase) {
    return '<svg class="quindi-svg" viewBox="-110 -124 232 214" xmlns="http://www.w3.org/2000/svg"><g class="pj quindi exp-feliz ' + (clase || 'q-volando') + '"><g class="q-sombra">' + A.sombra(0, 84, 34, 6, 0.6) + '</g><g class="q-mov"><g class="respira">' + quindiCuerpo() + '</g></g></g></svg>';
  }

  /** Personaje dentro de un <svg> autónomo para usar en HTML. */
  function enSVG(contenido, opciones) {
    opciones = opciones || {};
    var vb = opciones.vb || '-80 -235 160 245';
    return '<svg class="pj-svg ' + (opciones.clase || '') + '" viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg">' + contenido + '</svg>';
  }

  /** Cambia la expresión de un personaje ya insertado. */
  function expresion(el, exp) {
    if (!el) return;
    var lista = el.classList && el.classList.contains('pj') ? [el] : Array.prototype.slice.call(el.querySelectorAll('.pj'));
    lista.forEach(function (pj) {
      ['feliz', 'sorpresa', 'pensativo', 'celebra', 'triste'].forEach(function (e) { pj.classList.remove('exp-' + e); });
      pj.classList.add('exp-' + exp);
    });
  }

  PW.arte.personajes = {
    cara: cara, cabeza: cabeza,
    quindi: quindi,
    sofi: sofi, mateo: mateo, rosita: rosita, agente: agente, juana: juana, michi: michi,
    musico: musico, familiar: familiar,
    enSVG: enSVG, expresion: expresion
  };
})();
