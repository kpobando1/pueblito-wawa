/* =========================================================
   arte/escenario.js — Definiciones SVG globales (degradados,
   filtros), ayudas de dibujo y el paisaje del pueblito por
   capas: cielo, nubes, volcán, montañas, colinas, pueblo y
   primer plano. Incluye parallax y ciclo del cielo.
   viewBox base: 1600 × 900 (con márgenes extra dibujados).
   ========================================================= */
PW.arte = PW.arte || {};

(function () {
  'use strict';
  var C = '#3D2C4E';

  /* ---------- Generador pseudoaleatorio con semilla (dibujo estable) ---------- */
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  /* ---------- Ayudas de degradado ---------- */
  function lin(id, stops, vertical, extra) {
    var xy = vertical === false ? 'x1="0" y1="0" x2="1" y2="0"' : 'x1="0" y1="0" x2="0" y2="1"';
    return '<linearGradient id="' + id + '" ' + xy + (extra || '') + '>' +
      stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('') +
      '</linearGradient>';
  }
  function rad(id, stops, extra) {
    return '<radialGradient id="' + id + '" ' + (extra || '') + '>' +
      stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('') +
      '</radialGradient>';
  }

  /** Todas las definiciones compartidas (se insertan una vez en #pw-defs). */
  function defs() {
    var d = '';
    // Cielos
    d += lin('g-cielo-dia', [[0, '#6EC3F7'], [0.45, '#8FD3FF'], [1, '#E6F7FF']]);
    d += lin('g-cielo-amanecer', [[0, '#7A6BC2'], [0.45, '#FF9FBF'], [0.8, '#FFD2A8'], [1, '#FFF0D6']]);
    d += lin('g-cielo-atardecer', [[0, '#7A6BC2'], [0.45, '#FF8FB1'], [0.85, '#FFB17A'], [1, '#FFD9A0']]);
    d += lin('g-cielo-noche', [[0, '#141D45'], [0.5, '#1E2A5A'], [1, '#3B3F8C']]);
    d += rad('g-sol', [[0, '#FFF6C9'], [0.45, '#FFE27A'], [0.7, '#FFD23F', 0.6], [1, '#FFD23F', 0]]);
    d += rad('g-sol-disco', [[0, '#FFFBE6'], [0.7, '#FFE066'], [1, '#FFC93C']], 'cx="0.4" cy="0.38"');
    d += rad('g-luna', [[0, '#FFFDF0'], [0.8, '#FFF3B8'], [1, '#F5E08A']], 'cx="0.4" cy="0.4"');
    d += rad('g-halo-luna', [[0, '#FFF6C9', 0.45], [1, '#FFF6C9', 0]]);
    // Montañas (perspectiva atmosférica: lejos = más claro y azulado)
    d += lin('g-mont-lejana', [[0, '#E3F1EF'], [1, '#C9E4DE']]);
    d += lin('g-mont-lejana2', [[0, '#CBE9D7'], [1, '#A8D5BA']]);
    d += lin('g-mont-media', [[0, '#9ACB9F'], [0.6, '#7FB685'], [1, '#6FA676']]);
    d += lin('g-mont-cerca', [[0, '#7DBB8F'], [0.5, '#5E9C76'], [1, '#4E8865']]);
    d += lin('g-volcan', [[0, '#A99BC6'], [0.5, '#8C7AA9'], [1, '#7D6C9C']]);
    d += lin('g-volcan-luz', [[0, '#B7A9D2'], [1, '#8C7AA9', 0]], false);
    d += lin('g-nieve', [[0, '#FFFFFF'], [1, '#DDE6F5']]);
    d += lin('g-pasto', [[0, '#A6DB84'], [1, '#6DB55A']]);
    d += lin('g-pasto-osc', [[0, '#7FC26A'], [1, '#4E9A4E']]);
    d += lin('g-chakra1', [[0, '#E9D27A'], [1, '#D7B95A']]);
    d += lin('g-chakra2', [[0, '#B8DB7C'], [1, '#93C463']]);
    d += lin('g-chakra3', [[0, '#D9B48A'], [1, '#C09870']]);
    // Pueblo
    d += lin('g-teja', [[0, '#F0996B'], [0.5, '#D9653B'], [1, '#B84F2E']]);
    d += lin('g-teja2', [[0, '#F4A77E'], [1, '#E9875A']]);
    d += lin('g-pared-crema', [[0, '#FFFBF3'], [0.6, '#FFF3E0'], [1, '#F1DCBE']]);
    d += lin('g-pared-durazno', [[0, '#FFE6C7'], [0.6, '#FFD6A5'], [1, '#F0BA83']]);
    d += lin('g-pared-celeste', [[0, '#DCEFFF'], [0.6, '#BDE0FE'], [1, '#9ECAF0']]);
    d += lin('g-pared-verde', [[0, '#E3F5DA'], [0.6, '#CDEAC0'], [1, '#AFD69E']]);
    d += lin('g-pared-rosa', [[0, '#FFE1EC'], [0.6, '#FFC8DD'], [1, '#F2A6C3']]);
    d += lin('g-madera', [[0, '#C99064'], [0.5, '#A8703F'], [1, '#80512C']]);
    d += lin('g-madera-h', [[0, '#C99064'], [0.5, '#A8703F'], [1, '#80512C']], false);
    d += lin('g-madera-clara', [[0, '#E7C08F'], [1, '#C89A66']]);
    d += lin('g-piedra', [[0, '#E6E0D7'], [1, '#B9AFA3']]);
    d += lin('g-calle', [[0, '#D8CFC4'], [1, '#B5A899']]);
    d += lin('g-vereda', [[0, '#EFE7DC'], [1, '#D6CABC']]);
    d += lin('g-tierra', [[0, '#B4825A'], [1, '#86593A']]);
    d += lin('g-tierra-seca', [[0, '#D6C3A8'], [1, '#BCA588']]);
    d += lin('g-hoja', [[0, '#8EE07A'], [0.5, '#3BB273'], [1, '#2A8F5B']]);
    d += rad('g-copa', [[0, '#9BE38A'], [0.6, '#4FBF6E'], [1, '#2F8F57']], 'cx="0.35" cy="0.3" r="0.75"');
    d += rad('g-copa-osc', [[0, '#7CCB8A'], [0.7, '#3F9C64'], [1, '#2B7A4C']], 'cx="0.35" cy="0.3" r="0.75"');
    d += lin('g-agua', [[0, '#CFEFFF'], [0.5, '#6FCBF2'], [1, '#2E9BD6']]);
    d += lin('g-vidrio', [[0, '#E9F7FF'], [1, '#A9D8F5']]);
    d += lin('g-ventana-luz', [[0, '#FFF6C9'], [1, '#FFC86B']]);
    d += lin('g-ventana-osc', [[0, '#5A5F8C'], [1, '#3E4370']]);
    d += rad('g-resplandor', [[0, '#FFE9A0', 0.7], [1, '#FFE9A0', 0]]);
    // Personajes y objetos: degradados con VOLUMEN (luz arriba-izquierda,
    // tono medio, sombra abajo-derecha) para un acabado tipo 3D.
    function vol(id, claro, medio, oscuro) {
      return '<radialGradient id="' + id + '" cx=".4" cy=".34" r=".78" fx=".3" fy=".22">' +
        '<stop offset="0" stop-color="' + claro + '"/><stop offset=".5" stop-color="' + medio + '"/><stop offset="1" stop-color="' + oscuro + '"/></radialGradient>';
    }
    d += vol('g-piel1', '#FFF1E4', '#F8D2B4', '#DFA47E');
    d += vol('g-piel2', '#FCE0C4', '#E9B585', '#C2804F');
    d += vol('g-piel3', '#F0C49C', '#CF956A', '#A2663D');
    d += vol('g-pelo', '#8C6450', '#4E342A', '#2A1A15');
    d += vol('g-pelo-gris', '#FFFFFF', '#E3DEEA', '#B3AAC2');
    d += vol('g-q-cuerpo', '#8CF5C4', '#27B97B', '#0A6B4E');
    d += vol('g-q-ala', '#F0FFF8', '#A6EFCF', '#3FB98A');
    d += vol('g-q-cola', '#3CCB8C', '#14895F', '#08503C');
    d += vol('g-q-pecho', '#FFFFFF', '#F1FBF5', '#C8E9D8');
    d += '<linearGradient id="g-q-garganta" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#46EDE6" class="iri1"/><stop offset=".5" stop-color="#1EB8D6" class="iri2"/><stop offset="1" stop-color="#7B5CE6" class="iri3"/></linearGradient>';
    d += lin('g-pico', [[0, '#7D6C90'], [0.5, '#45355A'], [1, '#231735']]);
    d += vol('g-dorado', '#FFF7CC', '#FFD23F', '#D98A0B');
    d += rad('g-moneda', [[0, '#FFF6C9'], [0.55, '#FFD23F'], [1, '#E0930F']], 'cx="0.38" cy="0.35"');
    d += vol('g-rojo', '#FFB3C3', '#F0567A', '#B8203F');
    d += vol('g-azul', '#9BE3FF', '#2FA5D4', '#0A5A7C');
    d += vol('g-verde', '#B5F5CF', '#41C17E', '#1C7A4A');
    d += vol('g-morado', '#E3CCFF', '#A374EA', '#6230B3');
    d += vol('g-amarillo', '#FFF7C2', '#FFD94F', '#E0A00E');
    d += vol('g-naranja', '#FFE0BF', '#FFA45C', '#D9661F');
    d += vol('g-rosa', '#FFE3EC', '#F99DBD', '#D85A88');
    d += vol('g-blanco', '#FFFFFF', '#F7F3FB', '#D3CADF');
    d += vol('g-gris', '#D3D8E4', '#9AA1B4', '#5E6478');
    d += vol('g-oscuro', '#7D7696', '#48415E', '#221D33');
    d += vol('g-chaleco', '#F7FFB8', '#D9F23A', '#9DB80E');
    d += vol('g-cafe', '#D9A47C', '#A06E48', '#6A4226');
    d += vol('g-naranja-gato', '#FFD9A3', '#FFA040', '#D4661C');
    // Ojos estilo animación: esclerótica, iris con brillo, rubor y boca
    d += rad('g-esclera', [[0, '#FFFFFF'], [0.7, '#FBF8FF'], [1, '#D9D0E6']], 'cx=".45" cy=".4"');
    d += rad('g-iris-cafe', [[0, '#C98A5A'], [0.55, '#7A4A2C'], [1, '#3A2216']], 'cx=".5" cy=".65"');
    d += rad('g-iris-verde', [[0, '#C8F27A'], [0.55, '#5EA83A'], [1, '#2C5A1C']], 'cx=".5" cy=".65"');
    d += rad('g-iris-azul', [[0, '#A8E6FF'], [0.55, '#3A8FC8'], [1, '#1B4870']], 'cx=".5" cy=".65"');
    d += rad('g-iris-q', [[0, '#4A6A8A'], [0.5, '#22304A'], [1, '#0E1424']], 'cx=".5" cy=".7"');
    d += rad('g-rubor', [[0, '#FF7FA8', 0.75], [1, '#FF7FA8', 0]]);
    d += rad('g-boca', [[0, '#B8475F'], [1, '#6B1E36']], 'cx=".5" cy=".3"');
    d += rad('g-especular', [[0, '#FFFFFF', 0.75], [1, '#FFFFFF', 0]]);
    d += lin('g-alero', [[0, C, 0.32], [1, C, 0]]);
    d += rad('g-luz-sol', [[0, '#FFF3C4', 0.42], [0.5, '#FFE9A8', 0.12], [1, '#FFE9A8', 0]], 'gradientUnits="userSpaceOnUse" cx="260" cy="150" r="1100"');
    d += '<linearGradient id="g-tinte" gradientUnits="userSpaceOnUse" x1="0" y1="140" x2="0" y2="520"><stop offset="0" stop-color="#141D45" stop-opacity="0"/><stop offset="1" stop-color="#141D45" stop-opacity=".55"/></linearGradient>';
    d += rad('g-sombra', [[0, C, 0.38], [0.6, C, 0.14], [1, C, 0]]);
    d += rad('g-halo', [[0, '#FFE680', 0.0], [0.55, '#FFE680', 0.0], [0.72, '#FFD23F', 0.55], [1, '#FFD23F', 0]]);
    d += rad('g-brillo', [[0, '#FFFFFF', 0.9], [1, '#FFFFFF', 0]]);
    // Filtros
    d += '<filter id="f-dormido" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0.15"/>' +
      '<feComponentTransfer><feFuncR type="linear" slope="0.92" intercept="0.08"/><feFuncG type="linear" slope="0.93" intercept="0.08"/><feFuncB type="linear" slope="0.9" intercept="0.14"/></feComponentTransfer></filter>';
    d += '<filter id="f-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>';
    d += '<filter id="f-blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>';
    d += '<filter id="f-ala" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter>';
    d += '<filter id="f-silueta"><feFlood flood-color="#3D2C4E"/><feComposite in2="SourceAlpha" operator="in"/></filter>';
    return d;
  }

  /* ---------- Ayudas de dibujo ---------- */
  var A = {};
  A.C = C;
  A.rng = rng;
  /** Sombra suave proyectada (elipse con degradado radial). */
  A.sombra = function (x, y, rx, ry, op) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + (ry || rx * 0.22) + '" fill="url(#g-sombra)" opacity="' + (op || 1) + '"/>';
  };
  /** Nube redondeada con luz arriba y sombra abajo. */
  A.nube = function (x, y, s, op) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" opacity="' + (op || 1) + '">' +
      '<path d="M-90 20 C-110 20 -112 -8 -88 -10 C-90 -38 -50 -46 -36 -26 C-28 -58 22 -60 30 -28 C46 -44 82 -36 78 -10 C104 -10 106 20 84 20 Z" fill="#FFFFFF"/>' +
      '<path d="M-90 20 C-104 20 -108 8 -100 2 C-70 14 40 16 100 4 C104 14 98 20 84 20 Z" fill="#DCE9F7" opacity=".9"/>' +
      '<path d="M-60 -26 C-52 -38 -40 -38 -34 -30 M4 -50 C18 -52 26 -44 28 -34" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/></g>';
  };
  /** Flor tipo geranio. */
  A.geranio = function (x, y, s, col) {
    col = col || '#EF476F'; s = s || 1;
    var r = '';
    [[-6, -2], [6, -3], [0, -9], [-3, 4], [5, 5]].forEach(function (p) {
      r += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + col + '" stroke="' + C + '" stroke-width="1.2"/>';
    });
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + r + '<circle cx="0" cy="0" r="2.4" fill="#FFE680"/></g>';
  };
  /** Maceta con geranios. */
  A.maceta = function (x, y, s, col) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-14 -10 Q-18 -24 -8 -26 M0 -10 Q2 -30 10 -28 M12 -10 Q20 -22 16 -30" stroke="#3BB273" stroke-width="3" fill="none"/>' +
      '<ellipse cx="-8" cy="-18" rx="8" ry="5" fill="url(#g-hoja)" stroke="' + C + '" stroke-width="1.5"/>' +
      '<ellipse cx="12" cy="-16" rx="8" ry="5" fill="url(#g-hoja)" stroke="' + C + '" stroke-width="1.5"/>' +
      '<g class="balanceo" style="animation-delay:-' + ((x * 7) % 3) + 's">' + A.geranio(-6, -30, 0.9, col) + A.geranio(10, -32, 0.8, col) + '</g>' +
      '<path d="M-18 -10 H18 L14 10 H-14 Z" fill="url(#g-teja)" stroke="' + C + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-20 -12 H20 V-6 H-20 Z" fill="#E9875A" stroke="' + C + '" stroke-width="2.5" stroke-linejoin="round"/></g>';
  };
  /** Árbol redondo (copa con volumen). */
  A.arbol = function (x, y, s, oscuro) {
    s = s || 1;
    var g = oscuro ? 'g-copa-osc' : 'g-copa';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + A.sombra(0, 0, 46, 9) +
      '<path d="M-7 0 Q-5 -40 -9 -62 L9 -62 Q5 -40 8 0 Z" fill="url(#g-madera-h)" stroke="' + C + '" stroke-width="2.5"/>' +
      '<g class="mece-arbol"><path d="M-52 -78 C-70 -100 -52 -140 -24 -136 C-18 -168 30 -170 38 -138 C66 -142 76 -104 56 -84 C64 -62 30 -48 12 -60 C-4 -46 -48 -54 -52 -78 Z" fill="url(#' + g + ')" stroke="' + C + '" stroke-width="2.5"/>' +
      '<path d="M-30 -124 C-22 -134 -6 -136 2 -128 M18 -146 C30 -150 40 -142 40 -134" stroke="#C8F5B8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M-38 -72 C-20 -62 10 -60 40 -74" stroke="#2A7A4B" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/></g></g>';
  };
  /** Quinual / árbol andino de copa irregular. */
  A.quinual = function (x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-4 0 C-6 -20 -16 -30 -22 -44 M-2 -10 C2 -26 14 -34 18 -48 M-3 -6 C-2 -30 0 -44 0 -60" stroke="#8A5A3C" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-22" cy="-50" rx="18" ry="11" fill="url(#g-copa-osc)"/><ellipse cx="18" cy="-54" rx="16" ry="10" fill="url(#g-copa-osc)"/><ellipse cx="0" cy="-66" rx="20" ry="12" fill="url(#g-copa)"/></g>';
  };
  /** Eucalipto alto (fondo). */
  A.eucalipto = function (x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-3 0 L-2 -90 L2 -90 L3 0Z" fill="#B9A58C"/>' +
      '<g class="mece-arbol"><ellipse cx="0" cy="-95" rx="16" ry="40" fill="#7DAE8E"/><ellipse cx="-4" cy="-105" rx="9" ry="26" fill="#93C2A0"/></g></g>';
  };
  /** Pájaro simple en vuelo. */
  A.pajaro = function (col) {
    return '<g><path d="M-12 0 Q-6 -8 0 0 Q6 -8 12 0" fill="none" stroke="' + (col || C) + '" stroke-width="2.4" stroke-linecap="round" class="aleteo-p"/></g>';
  };
  /** Sparkle (brillo) estático para objetos interactivos. */
  A.brillo = function (x, y, s, cls) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path class="' + (cls || 'centelleo') + '" d="M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12Z" fill="#FFF6C9"/></g>';
  };
  /** Adoquines procedurales para una franja. */
  A.adoquines = function (x0, y0, w, h, seed, filas) {
    var r = rng(seed || 7), out = '', fh = h / (filas || 4);
    for (var f = 0; f < (filas || 4); f++) {
      var x = x0 - (f % 2 ? 18 : 0), y = y0 + f * fh;
      while (x < x0 + w) {
        var ww = 30 + r() * 16;
        out += '<rect x="' + (x + 2).toFixed(1) + '" y="' + (y + 2).toFixed(1) + '" width="' + (ww - 4).toFixed(1) + '" height="' + (fh - 4).toFixed(1) + '" rx="' + (fh * 0.35).toFixed(1) + '" fill="' + (r() < 0.5 ? '#CDC2B5' : '#D9CFC3') + '" opacity=".85"/>';
        x += ww;
      }
    }
    return out;
  };
  /** Cerca de palos. */
  A.cerca = function (x0, y0, n, paso, alto) {
    var out = '<path d="M' + (x0 - 6) + ' ' + (y0 - alto * 0.65) + ' H' + (x0 + (n - 1) * paso + 6) + ' M' + (x0 - 6) + ' ' + (y0 - alto * 0.3) + ' H' + (x0 + (n - 1) * paso + 6) + '" stroke="#8A5A3C" stroke-width="5" stroke-linecap="round"/>';
    for (var i = 0; i < n; i++) {
      var x = x0 + i * paso;
      out += '<path d="M' + (x - 4) + ' ' + y0 + ' V' + (y0 - alto + 5) + ' L' + x + ' ' + (y0 - alto) + ' L' + (x + 4) + ' ' + (y0 - alto + 5) + ' V' + y0 + 'Z" fill="url(#g-madera-clara)" stroke="' + C + '" stroke-width="2"/>';
    }
    return out;
  };
  /** Mata de pasto con flores silvestres. */
  A.mata = function (x, y, s, seed) {
    var r = rng(seed || 3), out = '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><g class="balanceo" style="animation-delay:-' + (r() * 3).toFixed(2) + 's">';
    for (var i = 0; i < 7; i++) {
      var a = -30 + i * 10 + r() * 6;
      out += '<path d="M0 0 Q' + (a * 0.4) + ' -14 ' + a * 0.8 + ' ' + (-22 - r() * 12) + '" stroke="' + (i % 2 ? '#3BB273' : '#5FC77E') + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    }
    var cols = ['#FFD23F', '#FF8FB1', '#FFFFFF', '#9B5DE5', '#EF476F'];
    for (var j = 0; j < 3; j++) {
      var fx = -16 + j * 15 + r() * 6, fy = -24 - r() * 14;
      out += '<circle cx="' + fx.toFixed(1) + '" cy="' + fy.toFixed(1) + '" r="4.5" fill="' + cols[(r() * 5) | 0] + '" stroke="' + C + '" stroke-width="1.2"/><circle cx="' + fx.toFixed(1) + '" cy="' + fy.toFixed(1) + '" r="1.6" fill="#FFB300"/>';
    }
    return out + '</g></g>';
  };
  /** Piedra redondeada. */
  A.piedra = function (x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + A.sombra(0, 2, 26, 6) +
      '<path d="M-24 2 C-28 -14 -10 -24 4 -22 C20 -22 28 -10 24 2 Z" fill="url(#g-piedra)" stroke="' + C + '" stroke-width="2.5"/>' +
      '<path d="M-12 -14 C-6 -19 2 -19 8 -17" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/></g>';
  };
  /** Humo de chimenea (bucle). */
  A.humo = function (x, y) {
    var out = '<g transform="translate(' + x + ' ' + y + ')" class="humo">';
    for (var i = 0; i < 3; i++) out += '<circle class="bocanada" style="animation-delay:' + (i * 1.3) + 's" r="9" fill="#FFFFFF" opacity="0"/>';
    return out + '</g>';
  };

  PW.arte.A = A;
  PW.arte.defs = defs;

  /* =========================================================
     PAISAJE DEL PUEBLITO
     ========================================================= */

  function capaCielo() {
    var s = '<g id="capa-cielo">';
    // Cuatro cielos superpuestos para el ciclo del día
    s += '<rect x="-900" y="-700" width="3400" height="1400" fill="url(#g-cielo-dia)"/>';
    s += '<rect class="cielo-amanecer" x="-900" y="-700" width="3400" height="1400" fill="url(#g-cielo-amanecer)"/>';
    s += '<rect class="cielo-atardecer" x="-900" y="-700" width="3400" height="1400" fill="url(#g-cielo-atardecer)"/>';
    s += '<rect class="cielo-noche" x="-900" y="-700" width="3400" height="1400" fill="url(#g-cielo-noche)"/>';
    // Sol
    s += '<g class="sol"><circle cx="260" cy="150" r="150" fill="url(#g-sol)"/><g class="sol-rayos">';
    for (var i = 0; i < 12; i++) {
      s += '<path d="M260 150 L' + (260 + Math.cos(i * Math.PI / 6) * 110) + ' ' + (150 + Math.sin(i * Math.PI / 6) * 110) + '" stroke="#FFE680" stroke-width="7" stroke-linecap="round" opacity=".35"/>';
    }
    s += '</g><circle cx="260" cy="150" r="56" fill="url(#g-sol-disco)" stroke="#F5B820" stroke-width="3"/>' +
      '<path d="M228 132 C236 118 252 112 266 114" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"/></g>';
    // Luna y estrellas
    s += '<g class="luna"><circle cx="1280" cy="140" r="110" fill="url(#g-halo-luna)"/><circle cx="1280" cy="140" r="46" fill="url(#g-luna)"/>' +
      '<circle cx="1296" cy="128" r="46" fill="#1E2A5A" opacity="0"/><circle cx="1266" cy="150" r="7" fill="#F0DC8A" opacity=".6"/><circle cx="1292" cy="124" r="5" fill="#F0DC8A" opacity=".6"/></g>';
    s += '<g class="estrellas">';
    var r = rng(42);
    for (var j = 0; j < 46; j++) {
      var x = -200 + r() * 2000, y = -250 + r() * 600, t = 3 + r() * 5;
      s += '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') scale(' + (0.4 + r() * 0.7).toFixed(2) + ')"><path class="estrella" style="--d:' + (j * 0.09).toFixed(2) + 's;--t:' + t.toFixed(1) + 's" d="M0 -9 Q1.5 -1.5 9 0 Q1.5 1.5 0 9 Q-1.5 1.5 -9 0 Q-1.5 -1.5 0 -9Z" fill="#FFF6C9"/></g>';
    }
    s += '</g></g>';
    return s;
  }

  function capaNubes() {
    return '<g id="capa-nubes"><g class="nubes-deriva">' +
      A.nube(520, 90, 0.9, 0.95) + A.nube(980, 160, 0.7, 0.85) + A.nube(1450, 70, 1.1, 0.95) + A.nube(-150, 170, 0.8, 0.85) +
      A.nube(2100, 130, 0.9, 0.9) + A.nube(-600, 80, 1, 0.9) + '</g></g>';
  }

  function capaVolcan() {
    var s = '<g id="capa-volcan">';
    // Cordillera lejana
    s += '<path d="M-900 470 L-700 330 L-560 390 L-380 300 L-200 380 L-60 320 L120 400 L300 330 L460 410 L640 380 L1260 380 L1400 320 L1560 390 L1720 300 L1900 370 L2100 310 L2500 420 L2500 700 L-900 700Z" fill="url(#g-mont-lejana)"/>';
    // Volcán nevado (Cotopaxi estilizado)
    s += '<path d="M600 470 C700 420 820 230 880 170 C900 152 940 150 960 168 C1030 232 1140 410 1260 470 Z" fill="url(#g-volcan)"/>';
    s += '<path d="M880 170 C840 230 780 330 720 420 C760 400 800 380 840 400 C860 360 880 260 900 160 Z" fill="#B3A6CF" opacity=".55"/>';
    s += '<path d="M862 188 C880 166 902 154 920 156 C940 154 958 162 978 186 C996 206 1010 226 1018 242 C1000 236 990 250 976 244 C962 238 956 256 940 248 C926 240 918 258 902 250 C890 244 880 256 866 246 C856 240 846 250 834 242 C844 224 852 204 862 188Z" fill="url(#g-nieve)"/>';
    s += '<path d="M884 180 C900 164 918 160 936 164" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/>';
    s += '<path d="M940 248 C956 256 962 238 976 244 C990 250 1000 236 1018 242 C1008 232 992 220 980 214 Z" fill="#DDE6F5" opacity=".8"/>';
    // Columna de vapor suave
    s += '<g class="vapor"><ellipse cx="922" cy="140" rx="26" ry="12" fill="#FFFFFF" opacity=".55"/><ellipse cx="940" cy="118" rx="20" ry="9" fill="#FFFFFF" opacity=".4"/></g>';
    // Segunda cordillera
    s += '<path d="M-900 520 L-640 400 L-420 470 L-260 410 L-60 480 L140 420 L380 500 L600 460 L760 500 L1000 450 L1180 500 L1400 430 L1620 490 L1860 410 L2100 470 L2500 430 L2500 760 L-900 760Z" fill="url(#g-mont-lejana2)"/>';
    s += '</g>';
    return s;
  }

  function capaMontanasMedias() {
    var s = '<g id="capa-medias">';
    s += '<path d="M-900 600 C-700 520 -520 500 -320 540 C-120 580 40 500 240 490 C440 480 560 560 760 540 C960 520 1080 470 1280 490 C1480 510 1620 560 1820 520 C2020 480 2260 520 2500 560 L2500 900 L-900 900Z" fill="url(#g-mont-media)"/>';
    // Chakras (parcelas) en la ladera
    var parcelas = [
      ['M120 560 L230 520 L300 540 L190 585Z', 'g-chakra1'], ['M230 520 L340 500 L400 520 L300 540Z', 'g-chakra2'],
      ['M190 585 L300 540 L380 560 L270 600Z', 'g-chakra3'], ['M1180 520 L1290 500 L1370 520 L1260 548Z', 'g-chakra2'],
      ['M1260 548 L1370 520 L1460 540 L1350 572Z', 'g-chakra1'], ['M1370 520 L1470 506 L1540 528 L1460 540Z', 'g-chakra3'],
      ['M-300 560 L-200 535 L-120 552 L-220 580Z', 'g-chakra1'], ['M1700 540 L1800 520 L1880 540 L1780 565Z', 'g-chakra2']
    ];
    parcelas.forEach(function (p) { s += '<path d="' + p[0] + '" fill="url(#' + p[1] + ')" opacity=".75"/>'; });
    s += '<path d="M120 560 L230 520 M300 540 L190 585 M1260 548 L1370 520" stroke="#6FA676" stroke-width="2" opacity=".5"/>';
    // Árboles lejanos
    [[60, 520, 0.5], [460, 520, 0.55], [700, 548, 0.45], [1080, 500, 0.5], [1560, 540, 0.55], [-460, 540, 0.5], [1950, 520, 0.5]].forEach(function (a) {
      s += A.eucalipto(a[0], a[1], a[2]);
    });
    // Iglesita en la loma (fondo)
    s += '<g transform="translate(800 520) scale(.55)">' +
      '<path d="M-60 0 V-70 L0 -110 L60 -70 V0Z" fill="url(#g-pared-crema)" stroke="' + C + '" stroke-width="3"/>' +
      '<path d="M-70 -66 L0 -118 L70 -66" fill="none" stroke="#D9653B" stroke-width="10" stroke-linejoin="round"/>' +
      '<rect x="-20" y="-200" width="40" height="110" fill="url(#g-pared-crema)" stroke="' + C + '" stroke-width="3"/>' +
      '<path d="M-26 -200 L0 -240 L26 -200Z" fill="url(#g-teja)" stroke="' + C + '" stroke-width="3"/>' +
      '<path d="M0 -240 V-262 M-8 -254 H8" stroke="' + C + '" stroke-width="3"/>' +
      '<path d="M-10 -170 A10 10 0 0 1 10 -170 V-150 H-10Z" fill="#6B5A7E"/><g class="campana"><circle cx="0" cy="-158" r="6" fill="url(#g-dorado)"/></g>' +
      '<path d="M-14 0 V-30 A14 14 0 0 1 14 -30 V0Z" fill="url(#g-madera)" stroke="' + C + '" stroke-width="3"/></g>';
    s += '</g>';
    return s;
  }

  function capaColinas() {
    var s = '<g id="capa-colinas">';
    s += '<path d="M-900 700 C-700 620 -480 600 -260 640 C-80 672 60 600 260 590 C420 582 520 640 700 640 C900 640 1000 600 1200 600 C1400 600 1520 650 1700 640 C1900 630 2200 600 2500 650 L2500 1000 L-900 1000Z" fill="url(#g-mont-cerca)"/>';
    s += '<path d="M-260 640 C-80 672 60 600 260 590 C420 582 520 640 700 640" stroke="#A3D9A5" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>';
    s += '<path d="M1200 600 C1400 600 1520 650 1700 640" stroke="#A3D9A5" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>';
    s += A.quinual(-120, 640, 1) + A.quinual(1720, 640, 0.9) + A.quinual(2050, 630, 1.1) + A.quinual(-520, 620, 1);
    s += '</g>';
    return s;
  }

  /** Suelo del pueblo, calle empedrada y veredas. */
  function suelo() {
    var s = '<g id="suelo">';
    s += '<path d="M-900 650 C-400 640 200 660 800 655 C1400 650 2000 640 2500 650 L2500 1500 L-900 1500Z" fill="url(#g-pasto)"/>';
    // Vereda superior
    s += '<path d="M-900 742 L2500 742 L2500 762 L-900 762Z" fill="url(#g-vereda)" stroke="' + C + '" stroke-width="2.5"/>';
    // Calle
    s += '<path d="M-900 762 L2500 762 L2500 852 L-900 852Z" fill="url(#g-calle)"/>';
    s += A.adoquines(-900, 764, 3400, 86, 11, 4);
    s += '<path d="M-900 762 H2500 M-900 852 H2500" stroke="' + C + '" stroke-width="2.5"/>';
    // Vereda inferior y pasto delantero
    s += '<path d="M-900 852 L2500 852 L2500 874 L-900 874Z" fill="url(#g-vereda)" stroke="' + C + '" stroke-width="2.5"/>';
    s += '<path d="M-900 874 L2500 874 L2500 1500 L-900 1500Z" fill="url(#g-pasto-osc)"/>';
    s += '</g>';
    return s;
  }

  /** Casitas decorativas (no interactivas) para dar vida al pueblo. */
  function casitasFondo() {
    var s = '<g id="casitas-fondo">';
    var cs = [[-60, 690, 0.72, 'g-pared-verde'], [-330, 700, 0.8, 'g-pared-rosa'], [1530, 690, 0.66, 'g-pared-celeste'], [1840, 700, 0.8, 'g-pared-durazno'], [2120, 690, 0.75, 'g-pared-crema'], [-600, 690, 0.7, 'g-pared-durazno']];
    cs.forEach(function (c, i) { s += PW.arte.casaSimple(c[0], c[1], c[2], c[3], i); });
    s += '</g>';
    return s;
  }

  /** Primer plano: flores, piedras y cerca (se mueve más en parallax). */
  function capaPrimerPlano() {
    var s = '<g id="capa-frente">';
    s += A.cerca(-260, 930, 8, 34, 54);
    s += A.piedra(120, 905, 1) + A.piedra(1480, 910, 1.2) + A.piedra(-500, 920, 1) + A.piedra(2000, 915, 1);
    var r = rng(9);
    for (var i = 0; i < 16; i++) s += A.mata(-700 + i * 200 + r() * 80, 900 + r() * 30, 0.9 + r() * 0.5, i + 5);
    s += '</g>';
    return s;
  }

  /** Vida ambiental: pájaros, mariposas. */
  function vidaAmbiental() {
    var s = '<g id="vida">';
    s += '<g class="bandada"><g transform="translate(0 0)">' + A.pajaro() + '</g><g transform="translate(26 12) scale(.8)">' + A.pajaro() + '</g><g transform="translate(-22 16) scale(.7)">' + A.pajaro() + '</g></g>';
    s += '</g>';
    return s;
  }

  /** Tinte de atardecer/noche y luces que siguen brillando encima. */
  function nocturno() {
    var s = '<rect class="tinte-tarde" x="-900" y="-700" width="3400" height="2300" fill="#FF8F5A"/>';
    s += '<rect class="tinte-noche" x="-900" y="-700" width="3400" height="2300" fill="url(#g-tinte)"/><g class="luces">';
    var vistos = {};
    (PW.arte.LUCES_LISTA || []).forEach(function (l) {
      var k = l.join(','); if (vistos[k]) return; vistos[k] = 1;
      s += '<ellipse cx="' + (l[0] + l[2] / 2) + '" cy="' + (l[1] + l[3] / 2) + '" rx="' + (l[2] * 1.4) + '" ry="' + (l[3] * 1.4) + '" fill="url(#g-resplandor)"/>';
      s += '<rect x="' + l[0] + '" y="' + l[1] + '" width="' + l[2] + '" height="' + l[3] + '" rx="2" fill="url(#g-ventana-luz)" opacity=".95"/>';
      s += '<path d="M' + (l[0] + l[2] / 2) + ' ' + l[1] + ' V' + (l[1] + l[3]) + ' M' + l[0] + ' ' + (l[1] + l[3] / 2) + ' H' + (l[0] + l[2]) + '" stroke="#80512C" stroke-width="3" opacity=".7"/>';
    });
    PW.arte.casas.FAROLES.forEach(function (f) {
      s += '<circle cx="' + f[0] + '" cy="' + (f[1] - 106) + '" r="46" fill="url(#g-resplandor)"/><path d="M' + (f[0] - 10) + ' ' + (f[1] - 94) + ' H' + (f[0] + 10) + ' L' + (f[0] + 7) + ' ' + (f[1] - 120) + ' H' + (f[0] - 7) + 'Z" fill="#FFE9A0"/>';
    });
    return s + '</g>';
  }

  /** Construye el SVG completo del pueblito. */
  function pueblito() {
    var lugares = PW.arte.casas.todas();
    return '<svg id="svg-pueblo" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-label="El pueblito">' +
      '<g class="pl" data-p="0.15">' + capaCielo() + '</g>' +
      '<g class="pl" data-p="0.25">' + capaNubes() + '</g>' +
      '<g class="pl" data-p="0.35">' + capaVolcan() + '</g>' +
      '<g class="pl" data-p="0.55">' + capaMontanasMedias() + '</g>' +
      '<g class="pl" data-p="0.75">' + capaColinas() + '</g>' +
      '<g class="pl" data-p="1">' + suelo() + casitasFondo() + lugares + '<g id="capa-visitantes"></g><g id="capa-retos"></g><g id="capa-plantita"></g>' + vidaAmbiental() + '<rect class="luz-sol" x="-900" y="-700" width="3400" height="2300" fill="url(#g-luz-sol)"/>' + nocturno() + '</g>' +
      '<g class="pl" data-p="1.4">' + capaPrimerPlano() + '<rect class="tinte-noche-plano" x="-900" y="850" width="3400" height="700" fill="#141D45"/></g>' +
      '</svg>';
  }

  /* ---------- Parallax suave y limitado ---------- */
  var capas = [], objetivo = { x: 0, y: 0 }, actual = { x: 0, y: 0 }, pxActivo = false;
  function iniciarParallax(svg) {
    capas = Array.prototype.slice.call(svg.querySelectorAll('.pl')).map(function (g) { return { el: g, p: parseFloat(g.getAttribute('data-p')) }; });
    if (PW.reducido) return;
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      objetivo.x = (e.clientX / window.innerWidth - 0.5) * 2;
      objetivo.y = (e.clientY / window.innerHeight - 0.5) * 2;
      arrancar();
    });
    window.addEventListener('deviceorientation', function (e) {
      if (e.gamma == null) return;
      objetivo.x = Math.max(-1, Math.min(1, e.gamma / 25));
      objetivo.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
      arrancar();
    });
  }
  function arrancar() { if (!pxActivo) { pxActivo = true; requestAnimationFrame(paso); } }
  function paso() {
    actual.x += (objetivo.x - actual.x) * 0.06;
    actual.y += (objetivo.y - actual.y) * 0.06;
    capas.forEach(function (c) {
      var dx = -actual.x * 14 * c.p, dy = -actual.y * 6 * c.p;
      c.el.style.transform = 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)';
    });
    if (Math.abs(objetivo.x - actual.x) > 0.002 || Math.abs(objetivo.y - actual.y) > 0.002) requestAnimationFrame(paso);
    else pxActivo = false;
  }

  /** Fondo genérico de prado (para movimiento, entrada, etc.). */
  function prado(opciones) {
    opciones = opciones || {};
    return '<svg class="fondo-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
      capaCielo() + capaNubes() + capaVolcan() + capaMontanasMedias() + capaColinas() +
      '<path d="M-900 700 C-300 680 400 720 1000 700 C1500 690 2000 700 2500 710 L2500 1500 L-900 1500Z" fill="url(#g-pasto)"/>' +
      A.arbol(200, 760, 1.2) + A.arbol(1420, 770, 1.3, true) + A.mata(420, 860, 1.3, 2) + A.mata(1180, 870, 1.4, 8) + A.mata(760, 880, 1.2, 4) +
      A.piedra(1000, 860, 1.2) + (opciones.extra || '') + '</svg>';
  }

  PW.arte.escenario = {
    pueblito: pueblito,
    prado: prado,
    capaCielo: capaCielo,
    capaNubes: capaNubes,
    capaVolcan: capaVolcan,
    capaMontanasMedias: capaMontanasMedias,
    capaColinas: capaColinas,
    iniciarParallax: iniciarParallax
  };
})();
