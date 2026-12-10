/* =========================================================
   arte/casas.js — Las 5 ubicaciones del pueblito, cada una
   en versión "dormida" y "despierta", más casitas
   decorativas, faroles y la ola de color del despertar.
   ========================================================= */
(function () {
  'use strict';
  var A = PW.arte.A, C = A.C;
  function P() { return PW.arte.personajes; }

  /* ---------------- Piezas de arquitectura ---------------- */
  function techo(x, top, w, sobre, alto, oscuro) {
    var x1 = x - sobre, x2 = x + w + sobre, y1 = top + 8, y0 = top - alto, i1 = x + 10, i2 = x + w - 10;
    var s = '<path d="M' + x1 + ' ' + y1 + ' L' + i1 + ' ' + y0 + ' L' + i2 + ' ' + y0 + ' L' + x2 + ' ' + y1 + ' Z" fill="url(#' + (oscuro ? 'g-teja' : 'g-teja2') + ')"/>';
    // Canales verticales de teja (en perspectiva)
    var n = Math.round(w / 16);
    for (var i = 1; i < n; i++) {
      var t = i / n, xt = i1 + (i2 - i1) * t, xb = x1 + (x2 - x1) * t;
      s += '<path d="M' + xt.toFixed(1) + ' ' + y0 + ' L' + xb.toFixed(1) + ' ' + y1 + '" stroke="#F8B48C" stroke-width="2.2" opacity=".55"/>';
    }
    // Filas de tejas (festones)
    for (var k = 1; k <= 3; k++) {
      var y = y0 + (y1 - y0) * k / 4, xl = x1 + (i1 - x1) * (y1 - y) / (y1 - y0), xr = x2 - (x2 - i2) * (y1 - y) / (y1 - y0);
      var d = 'M' + xl.toFixed(1) + ' ' + y.toFixed(1), paso = (xr - xl) / Math.round((xr - xl) / 15);
      for (var xx = xl; xx < xr - 1; xx += paso) d += ' q' + (paso / 2).toFixed(1) + ' 6 ' + paso.toFixed(1) + ' 0';
      s += '<path d="' + d + '" stroke="#B84F2E" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    }
    s += '<path d="M' + x1 + ' ' + y1 + ' L' + i1 + ' ' + y0 + ' L' + i2 + ' ' + y0 + ' L' + x2 + ' ' + y1 + ' Z" fill="none" class="c"/>';
    s += '<path d="M' + (i1 + 4) + ' ' + (y0 + 3) + ' H' + (i2 - 4) + '" stroke="#FFD0B0" stroke-width="3" stroke-linecap="round" opacity=".8"/>';
    // Alero y vigas
    s += '<path d="M' + (x1 - 2) + ' ' + (y1 - 2) + ' H' + (x2 + 2) + ' V' + (y1 + 6) + ' H' + (x1 - 2) + 'Z" fill="#B84F2E" class="c2"/>';
    for (var b = x + 8; b < x + w - 4; b += 28) s += '<rect x="' + b + '" y="' + (y1 + 6) + '" width="8" height="8" rx="2" fill="url(#g-madera)" class="c1"/>';
    return s;
  }

  function pared(x, y, w, h, grad, zocalo) {
    var top = y - h;
    var s = '<path d="M' + x + ' ' + y + ' V' + (top + 4) + ' Q' + x + ' ' + top + ' ' + (x + 4) + ' ' + top + ' H' + (x + w - 4) + ' Q' + (x + w) + ' ' + top + ' ' + (x + w) + ' ' + (top + 4) + ' V' + y + ' Z" fill="url(#' + grad + ')"/>';
    s += '<path d="M' + (x + w - 18) + ' ' + (top + 2) + ' H' + (x + w - 1.5) + ' V' + (y - 1) + ' H' + (x + w - 18) + 'Z" fill="' + C + '" opacity=".1"/>';
    s += '<rect x="' + (x + 1.5) + '" y="' + (top + 12) + '" width="' + (w - 3) + '" height="22" fill="url(#g-alero)"/>';
    s += '<rect x="' + (x + 1.5) + '" y="' + (y - 40) + '" width="' + (w - 3) + '" height="22" fill="url(#g-alero)" opacity=".35" transform="rotate(180 ' + (x + w / 2) + ' ' + (y - 29) + ')"/>';
    s += '<path d="M' + (x + 4) + ' ' + (top + 3) + ' H' + (x + w - 20) + '" stroke="#FFFFFF" stroke-width="3" opacity=".6" stroke-linecap="round"/>';
    // Textura de adobe
    var r = A.rng(x * 3 + y);
    for (var i = 0; i < 5; i++) {
      var px = x + 12 + r() * (w - 30), py = top + 18 + r() * (h - 50);
      s += '<path d="M' + px.toFixed(0) + ' ' + py.toFixed(0) + ' q6 -3 12 0" stroke="' + C + '" stroke-width="1.5" fill="none" opacity=".12" stroke-linecap="round"/>';
    }
    s += '<path d="M' + (x + 1.5) + ' ' + (y - 18) + ' H' + (x + w - 1.5) + ' V' + (y - 1.5) + ' H' + (x + 1.5) + 'Z" fill="' + (zocalo || '#7A6BC2') + '" opacity=".55"/>';
    s += '<path d="M' + x + ' ' + (y - 18) + ' H' + (x + w) + '" class="c2"/>';
    s += '<path d="M' + x + ' ' + y + ' V' + (top + 4) + ' Q' + x + ' ' + top + ' ' + (x + 4) + ' ' + top + ' H' + (x + w - 4) + ' Q' + (x + w) + ' ' + top + ' ' + (x + w) + ' ' + (top + 4) + ' V' + y + ' Z" fill="none" class="c"/>';
    return s;
  }

  function ventana(cx, cy, w, h, o) {
    o = o || {};
    var x = cx - w / 2, y = cy - h / 2, s = '';
    if (PW.arte.LUCES) PW.arte.LUCES.push([x, y, w, h]);
    if (o.postigos !== false) {
      var pc = o.postigos || '#3BB273';
      s += '<rect x="' + (x - w * 0.5 - 6) + '" y="' + (y - 4) + '" width="' + (w * 0.5) + '" height="' + (h + 8) + '" rx="3" fill="' + pc + '" class="c2"/>';
      s += '<rect x="' + (x + w + 6) + '" y="' + (y - 4) + '" width="' + (w * 0.5) + '" height="' + (h + 8) + '" rx="3" fill="' + pc + '" class="c2"/>';
      for (var i = 1; i < 5; i++) {
        var ly = y - 4 + (h + 8) * i / 5;
        s += '<path d="M' + (x - w * 0.5 - 3) + ' ' + ly + ' h' + (w * 0.5 - 6) + ' M' + (x + w + 9) + ' ' + ly + ' h' + (w * 0.5 - 6) + '" stroke="' + C + '" stroke-width="1.4" opacity=".35"/>';
      }
    }
    s += '<rect x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="4" fill="url(#g-madera)" class="c2"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="url(#g-vidrio)"/>';
    s += '<rect class="ventana-luz' + (o.encendida ? ' encendida' : '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="url(#g-ventana-luz)"/>';
    s += '<path d="M' + cx + ' ' + y + ' V' + (y + h) + ' M' + x + ' ' + cy + ' H' + (x + w) + '" stroke="url(#g-madera)" stroke-width="4"/>';
    s += '<path d="M' + (x + 4) + ' ' + (y + h * 0.45) + ' L' + (x + w * 0.4) + ' ' + (y + 4) + '" stroke="#FFFFFF" stroke-width="3" opacity=".7" stroke-linecap="round"/>';
    if (o.flores) {
      s += '<rect x="' + (x - 8) + '" y="' + (y + h + 4) + '" width="' + (w + 16) + '" height="10" rx="3" fill="url(#g-teja)" class="c2"/>';
      s += '<g class="balanceo">' + A.geranio(x + 4, y + h + 2, 0.8, o.flores) + A.geranio(cx + 2, y + h, 0.85, o.flores) + A.geranio(x + w - 4, y + h + 2, 0.8, o.flores) + '</g>';
    }
    return s;
  }

  function puerta(cx, base, w, h, col, abierta) {
    var x = cx - w / 2, ya = base - h + w / 2;
    var arco = 'M' + x + ' ' + base + ' V' + ya + ' A' + (w / 2) + ' ' + (w / 2) + ' 0 0 1 ' + (x + w) + ' ' + ya + ' V' + base + ' Z';
    var s = '<path d="M' + (x - 7) + ' ' + base + ' V' + ya + ' A' + (w / 2 + 7) + ' ' + (w / 2 + 7) + ' 0 0 1 ' + (x + w + 7) + ' ' + ya + ' V' + base + ' Z" fill="url(#g-piedra)" class="c2"/>';
    s += '<path d="' + arco + '" fill="#4A3550"/>';
    s += '<path class="ventana-luz" d="' + arco + '" fill="url(#g-ventana-luz)"/>';
    s += '<g class="puerta-hoja" style="transform-origin:' + x + 'px ' + base + 'px">';
    s += '<path d="' + arco + '" fill="url(#' + (col || 'g-madera') + ')" class="c2"/>';
    for (var i = 1; i < 3; i++) s += '<path d="M' + (x + w * i / 3) + ' ' + (base - 2) + ' V' + (ya - w * 0.3) + '" stroke="' + C + '" stroke-width="1.6" opacity=".35"/>';
    s += '<rect x="' + (x + 5) + '" y="' + (ya + 4) + '" width="' + (w - 10) + '" height="' + ((base - ya) * 0.35) + '" rx="3" fill="none" stroke="' + C + '" stroke-width="1.6" opacity=".35"/>';
    s += '<circle cx="' + (x + w - 8) + '" cy="' + (base - h * 0.42) + '" r="3.5" fill="url(#g-dorado)" class="c1"/></g>';
    return s;
  }

  function farol(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" class="farol">' +
      '<circle class="farol-halo" cx="0" cy="-118" r="44" fill="url(#g-resplandor)"/>' +
      '<path d="M-3 0 V-100 H3 V0Z" fill="url(#g-oscuro)"/><path d="M-9 0 H9 V-8 H-9Z" fill="url(#g-oscuro)" class="c2"/>' +
      '<path d="M-12 -104 H12 L8 -134 H-8Z" fill="url(#g-vidrio)" class="c2"/>' +
      '<path class="farol-luz" d="M-12 -104 H12 L8 -134 H-8Z" fill="url(#g-ventana-luz)"/>' +
      '<path d="M-14 -134 H14 L0 -146Z" fill="url(#g-oscuro)" class="c2"/><path d="M-12 -104 H12 V-100 H-12Z" fill="#2F2A40"/></g>';
  }

  function chimenea(x, y) {
    return '<path d="M' + (x - 10) + ' ' + y + ' V' + (y - 34) + ' H' + (x + 10) + ' V' + y + 'Z" fill="url(#g-pared-crema)" class="c2"/>' +
      '<path d="M' + (x - 13) + ' ' + (y - 34) + ' H' + (x + 13) + ' V' + (y - 40) + ' H' + (x - 13) + 'Z" fill="#B84F2E" class="c2"/>' + A.humo(x, y - 44);
  }

  /** Casita decorativa de fondo (no interactiva). */
  PW.arte.casaSimple = function (cx, base, s, grad, i) {
    var w = 160, h = 110, x = -w / 2;
    var out = '<g transform="translate(' + cx + ' ' + base + ') scale(' + s + ')">' + A.sombra(0, 2, 110, 12);
    if (i % 2 === 0) out += chimenea(46, -h - 10);
    out += pared(x, 0, w, h, grad, ['#7A6BC2', '#118AB2', '#3BB273', '#EF476F'][i % 4]) + techo(x, -h, w, 20, 46, i % 2);
    out += ventana(-38, -62, 30, 30, { postigos: ['#118AB2', '#3BB273', '#9B5DE5'][i % 3], flores: '#EF476F' });
    out += puerta(36, 0, 32, 62, 'g-madera');
    return out + '</g>';
  };

  /* =========================================================
     TIENDITA DEL AHORRO
     ========================================================= */
  var LUG = {
    tiendita: { puerta: [315, 712], zona: [70, 470, 330, 300], halo: [235, 650, 200, 150] },
    cruce: { puerta: [535, 806], zona: [425, 560, 300, 310], halo: [560, 740, 170, 150] },
    plaza: { puerta: [865, 700], zona: [720, 540, 300, 225], halo: [868, 690, 175, 120] },
    huerto: { puerta: [1130, 718], zona: [1028, 590, 250, 175], halo: [1150, 690, 150, 110] },
    casita: { puerta: [1405, 712], zona: [1295, 420, 230, 345], halo: [1405, 620, 150, 190] }
  };
  PW.arte.LUG = LUG;

  function frutas(x, y) {
    // Canasta con frutas variadas
    return '<g transform="translate(' + x + ' ' + y + ')">' +
      '<circle cx="-12" cy="-10" r="8" fill="url(#g-naranja)" class="c1"/><circle cx="2" cy="-14" r="8" fill="url(#g-rojo)" class="c1"/>' +
      '<circle cx="14" cy="-9" r="7" fill="url(#g-amarillo)" class="c1"/><path d="M-2 -22 q2 -4 5 -4" stroke="#3BB273" stroke-width="2" fill="none"/>' +
      '<path d="M-22 -6 H22 L17 8 H-17Z" fill="url(#g-madera-clara)" class="c2"/><path d="M-19 -1 H19 M-17 4 H17" stroke="#A8703F" stroke-width="1.5"/></g>';
  }

  function tiendita(estado) {
    var desp = estado === 'despierto';
    var x = 105, y = 742, w = 260, h = 170, s = '';
    s += pared(x, y, w, h, 'g-pared-durazno', '#EF476F') + techo(x, y - h, w, 24, 58, true);
    // Letrero
    s += '<rect x="136" y="585" width="170" height="36" rx="10" fill="url(#g-madera)" class="c"/>';
    s += '<rect x="142" y="590" width="158" height="26" rx="7" fill="#FFF3E0" opacity=".25"/>';
    s += '<text x="221" y="611" text-anchor="middle" class="rotulo">TIENDITA</text>';
    // Abertura de la tienda
    s += '<rect x="128" y="636" width="146" height="106" rx="6" fill="#5A3E52" class="c"/>';
    if (desp) {
      s += '<rect x="132" y="640" width="138" height="100" rx="4" fill="#FFE9C2"/>';
      s += '<rect x="132" y="640" width="138" height="100" rx="4" fill="url(#g-resplandor)" opacity=".7"/>';
      // Estantes con frascos
      s += '<path d="M134 672 H268 M134 700 H268" stroke="url(#g-madera)" stroke-width="5"/>';
      var cols = ['#EF476F', '#3BB273', '#118AB2', '#FFD23F', '#9B5DE5', '#FF8FB1', '#FFB17A'];
      for (var i = 0; i < 7; i++) s += '<rect x="' + (140 + i * 18) + '" y="652" width="13" height="18" rx="4" fill="' + cols[i] + '" class="c1"/><rect x="' + (141 + i * 18) + '" y="648" width="11" height="5" rx="1" fill="#E7C08F" class="c1"/>';
      for (var j = 0; j < 5; j++) s += '<circle cx="' + (146 + j * 26) + '" cy="690" r="8" fill="' + ['url(#g-naranja)', 'url(#g-rojo)', 'url(#g-amarillo)', 'url(#g-verde)', 'url(#g-morado)'][j] + '" class="c1"/>';
      // Mostrador con frutas
      s += '<rect x="128" y="712" width="146" height="30" rx="4" fill="url(#g-madera)" class="c"/>';
      s += frutas(158, 712) + frutas(212, 712) + frutas(254, 712);
      s += '<g id="reto-pos-tiendita"></g>';
      // Toldo a rayas que se mece
      s += '<g class="toldo"><path d="M120 628 H284 L296 664 H108 Z" fill="#FFF3E0" class="c"/>';
      for (var k = 0; k < 8; k++) s += '<path d="M' + (120 + k * 20.5) + ' 628 h10.25 L' + (108 + k * 23.5 + 11.75) + ' 664 h-11.75Z" fill="#EF476F"/>';
      s += '<path d="M108 664 q11.75 12 23.5 0 q11.75 12 23.5 0 q11.75 12 23.5 0 q11.75 12 23.5 0 q11.75 12 23.5 0 q11.75 12 23.5 0 q11.75 12 23.5 0 q11.75 12 23.5 0" fill="#EF476F" class="c2"/>';
      s += '<path d="M120 628 H284 L296 664 H108 Z" fill="none" class="c"/><path d="M124 632 H280" stroke="#FFFFFF" stroke-width="3" opacity=".6"/></g>';
    } else {
      // Persiana metálica cerrada
      s += '<rect x="132" y="640" width="138" height="100" rx="4" fill="url(#g-gris)"/>';
      for (var m = 0; m < 9; m++) s += '<path d="M134 ' + (650 + m * 10) + ' H268" stroke="#565C6E" stroke-width="2"/>';
      s += '<rect x="170" y="680" width="62" height="20" rx="4" fill="#FFF3E0" class="c2"/><text x="201" y="695" text-anchor="middle" class="rotulo-chico">cerrado</text>';
      s += '<path d="M120 628 H284 V638 H120Z" fill="#8E8B99" class="c2"/>';
    }
    s += puerta(315, y, 50, 92, 'g-madera');
    s += ventana(320, 600, 30, 26, { postigos: '#118AB2', flores: '#FF8FB1', encendida: desp });
    s += A.maceta(92, 742, 1, '#EF476F');
    if (desp) s += '<g transform="translate(345 744) scale(.42)">' + P().rosita('feliz', true) + '</g>';
    return s;
  }

  /* =========================================================
     CRUCE SEGURO
     ========================================================= */
  function semaforoVehicular(x, y, desp) {
    var s = '<g transform="translate(' + x + ' ' + y + ')">' + A.sombra(0, 2, 18, 5);
    s += '<path d="M-4 0 V-150 H4 V0Z" fill="url(#g-oscuro)" class="c2"/>';
    s += '<rect x="-20" y="-222" width="40" height="84" rx="10" fill="url(#g-oscuro)" class="c"/>';
    s += '<path d="M-24 -222 h48" stroke="#2F2A40" stroke-width="5" stroke-linecap="round"/>';
    var cls = desp ? ['luz-roja', 'luz-amarilla', 'luz-verde'] : ['', '', ''];
    var col = ['#EF476F', '#FFD23F', '#3BB273'];
    for (var i = 0; i < 3; i++) {
      s += '<circle cx="0" cy="' + (-206 + i * 26) + '" r="10" fill="#4A4560"/>';
      if (desp) s += '<circle class="' + cls[i] + '" cx="0" cy="' + (-206 + i * 26) + '" r="10" fill="' + col[i] + '"/><circle class="' + cls[i] + '" cx="-3" cy="' + (-209 + i * 26) + '" r="3" fill="#FFFFFF" opacity=".8"/>';
    }
    return s + '</g>';
  }
  function semaforoPeatonal(x, y, desp) {
    var s = '<g transform="translate(' + x + ' ' + y + ')">' + A.sombra(0, 2, 14, 4);
    s += '<path d="M-3 0 V-100 H3 V0Z" fill="url(#g-oscuro)" class="c2"/>';
    s += '<rect x="-16" y="-150" width="32" height="56" rx="8" fill="url(#g-oscuro)" class="c"/>';
    // Muñequito rojo (quieto) y verde (caminando)
    s += '<g class="' + (desp ? 'peaton-rojo' : 'apagado') + '"><circle cx="0" cy="-140" r="3.5" fill="' + (desp ? '#EF476F' : '#5A5470') + '"/><path d="M-4 -135 h8 v12 h-8z M-3 -123 v8 M3 -123 v8" fill="' + (desp ? '#EF476F' : '#5A5470') + '" stroke="' + (desp ? '#EF476F' : '#5A5470') + '" stroke-width="2"/></g>';
    if (desp) s += '<g class="peaton-verde"><circle cx="1" cy="-112" r="3.5" fill="#3BB273"/><path d="M-1 -107 l4 0 l1 9 l4 6 M2 -98 l-5 6 M0 -105 l-5 5" fill="none" stroke="#3BB273" stroke-width="3" stroke-linecap="round"/></g>';
    return s + '</g>';
  }
  function cebra() {
    var s = '';
    for (var i = 0; i < 5; i++) {
      var y = 770 + i * 16, ens = i * 4;
      s += '<path d="M' + (472 - ens) + ' ' + y + ' H' + (598 + ens) + ' V' + (y + 9) + ' H' + (472 - ens) + 'Z" fill="#FFFFFF" opacity=".95" rx="2"/>';
    }
    return s;
  }
  function auto(col, x, y, dir) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (dir < 0 ? -1 : 1) + ' 1)">' + A.sombra(0, 4, 46, 7) +
      '<path d="M-44 -6 C-44 -22 -36 -24 -26 -26 L-14 -44 C-10 -48 18 -48 24 -44 L34 -26 C42 -24 46 -20 46 -6 Z" fill="url(#' + col + ')" class="c"/>' +
      '<path d="M-10 -40 H6 V-27 H-20Z M10 -40 H22 L30 -27 H10Z" fill="url(#g-vidrio)" class="c1"/>' +
      '<path d="M-38 -18 H40" stroke="#FFFFFF" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '<circle cx="44" cy="-14" r="4" fill="#FFF6C9"/>' +
      '<g class="rueda" style="transform-origin:-24px -4px"><circle cx="-24" cy="-4" r="10" fill="#3D2C4E"/><circle cx="-24" cy="-4" r="4" fill="#C9C3D3"/></g>' +
      '<g class="rueda" style="transform-origin:26px -4px"><circle cx="26" cy="-4" r="10" fill="#3D2C4E"/><circle cx="26" cy="-4" r="4" fill="#C9C3D3"/></g></g>';
  }
  function bus(x, y) {
    var s = '<g transform="translate(' + x + ' ' + y + ') scale(-1 1)">' + A.sombra(0, 4, 90, 9);
    s += '<path d="M-86 -6 V-64 C-86 -72 -80 -76 -72 -76 H70 C80 -76 88 -70 88 -60 V-6 Z" fill="url(#g-amarillo)" class="c"/>';
    s += '<path d="M-86 -30 H88 V-18 H-86Z" fill="#EF476F"/><path d="M-86 -24 H88" stroke="#118AB2" stroke-width="3"/>';
    for (var i = 0; i < 5; i++) s += '<rect x="' + (-78 + i * 30) + '" y="-68" width="24" height="24" rx="4" fill="url(#g-vidrio)" class="c1"/>';
    s += '<rect x="72" y="-68" width="12" height="40" rx="3" fill="url(#g-vidrio)" class="c1"/>';
    s += '<path d="M-80 -72 H80" stroke="#FFFFFF" stroke-width="3" opacity=".6" stroke-linecap="round"/>';
    s += '<g class="rueda" style="transform-origin:-56px -4px"><circle cx="-56" cy="-4" r="11" fill="#3D2C4E"/><circle cx="-56" cy="-4" r="4" fill="#C9C3D3"/></g>';
    s += '<g class="rueda" style="transform-origin:58px -4px"><circle cx="58" cy="-4" r="11" fill="#3D2C4E"/><circle cx="58" cy="-4" r="4" fill="#C9C3D3"/></g>';
    return s + '</g>';
  }

  function cruce(estado) {
    var desp = estado === 'despierto', s = '';
    s += cebra();
    s += A.arbol(700, 744, 0.62);
    s += semaforoVehicular(455, 752, desp);
    s += semaforoPeatonal(615, 752, desp);
    // Cono y señal de paso peatonal
    s += '<g transform="translate(660 752)"><path d="M-3 0 V-70 H3 V0Z" fill="url(#g-gris)" class="c2"/><path d="M0 -112 L22 -90 L0 -68 L-22 -90Z" fill="url(#g-amarillo)" class="c2"/>' +
      '<circle cx="0" cy="-98" r="3" fill="' + C + '"/><path d="M0 -95 v10 M0 -88 l-5 6 M0 -88 l5 6 M0 -92 l-6 2 M0 -92 l6 2" stroke="' + C + '" stroke-width="2" stroke-linecap="round"/></g>';
    if (desp) {
      s += '<g class="trafico"><g class="vehiculo bus-mov">' + bus(0, 798) + '</g><g class="vehiculo auto-mov">' + auto('g-rojo', 0, 842, 1) + '</g><g class="vehiculo auto-mov2">' + auto('g-azul', 0, 842, 1) + '</g></g>';
      s += '<g transform="translate(600 748) scale(.42)">' + P().agente('feliz', true) + '</g>';
    }
    s += '<g id="reto-pos-cruce"></g>';
    return s;
  }

  /* =========================================================
     PLAZA DE LOS VALORES
     ========================================================= */
  function pileta(desp) {
    var s = '<g transform="translate(865 722)">' + A.sombra(0, 6, 90, 12);
    s += '<ellipse cx="0" cy="0" rx="72" ry="18" fill="url(#g-piedra)" class="c"/>';
    s += '<ellipse cx="0" cy="-4" rx="60" ry="12" fill="' + (desp ? 'url(#g-agua)' : '#B9AE9F') + '"/>';
    if (desp) s += '<ellipse class="onda" cx="0" cy="-4" rx="30" ry="6" fill="none" stroke="#FFFFFF" stroke-width="2"/><ellipse class="onda o2" cx="0" cy="-4" rx="30" ry="6" fill="none" stroke="#FFFFFF" stroke-width="2"/>';
    s += '<path d="M-72 0 V14 C-72 26 72 26 72 14 V0" fill="url(#g-piedra)" class="c"/>';
    s += '<path d="M-8 -4 V-50 H8 V-4Z" fill="url(#g-piedra)" class="c2"/>';
    s += '<path d="M-34 -52 C-30 -42 30 -42 34 -52 Z" fill="url(#g-piedra)" class="c2"/>';
    s += '<path d="M-6 -56 C-6 -70 6 -70 6 -56Z" fill="url(#g-piedra)" class="c2"/><circle cx="0" cy="-72" r="6" fill="url(#g-piedra)" class="c2"/>';
    if (desp) {
      s += '<g class="chorros">';
      s += '<path class="chorro" d="M0 -74 C-10 -96 -28 -80 -32 -50" stroke="#8FDDFF" stroke-width="5" fill="none" stroke-linecap="round"/>';
      s += '<path class="chorro c2b" d="M0 -74 C10 -96 28 -80 32 -50" stroke="#8FDDFF" stroke-width="5" fill="none" stroke-linecap="round"/>';
      s += '<path class="chorro" d="M-30 -48 C-40 -36 -44 -20 -46 -8 M30 -48 C40 -36 44 -20 46 -8" stroke="#BFEAFF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>';
      s += '</g>';
    }
    return s + '</g>';
  }
  function columpio(desp) {
    var s = '<g transform="translate(760 742)">' + A.sombra(0, 2, 40, 6);
    s += '<path d="M-36 0 L-24 -92 M-12 0 L-24 -92 M36 0 L24 -92 M12 0 L24 -92" stroke="url(#g-madera)" stroke-width="6" stroke-linecap="round"/>';
    s += '<path d="M-30 -92 H30" stroke="url(#g-madera)" stroke-width="7" stroke-linecap="round"/><path d="M-30 -92 H30" class="c2" fill="none"/>';
    s += '<g class="' + (desp ? 'mece-columpio' : '') + '" style="transform-origin:0px -92px"><path d="M-12 -92 V-30 M12 -92 V-30" stroke="#8A5A3C" stroke-width="2.5"/>';
    s += '<rect x="-16" y="-32" width="32" height="7" rx="3" fill="url(#g-rojo)" class="c2"/>';
    if (desp) s += '<g transform="translate(0 -24) scale(.32)">' + P().mateo('celebra', true) + '</g>';
    s += '</g>';
    return s + '</g>';
  }
  function banca(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')">' + A.sombra(0, 2, 30, 5) +
      '<path d="M-26 0 V-14 M26 0 V-14" stroke="' + C + '" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="-30" y="-18" width="60" height="7" rx="3" fill="url(#g-madera)" class="c2"/><rect x="-30" y="-34" width="60" height="8" rx="3" fill="url(#g-madera)" class="c2"/>' +
      '<path d="M-24 -26 V-18 M24 -26 V-18" stroke="' + C + '" stroke-width="3"/></g>';
  }
  function globo(x, y, col, d) {
    return '<g class="globo" style="animation-delay:' + d + 's"><path d="M' + x + ' ' + (y + 30) + ' q-6 20 0 40" stroke="' + C + '" stroke-width="1.5" fill="none"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="16" fill="url(#' + col + ')" class="c2"/><ellipse cx="' + (x - 4) + '" cy="' + (y - 6) + '" rx="3" ry="5" fill="#FFFFFF" opacity=".7"/>' +
      '<path d="M' + (x - 3) + ' ' + (y + 16) + ' h6 l-3 5z" fill="' + C + '"/></g>';
  }

  function plaza(estado) {
    var desp = estado === 'despierto', s = '';
    s += '<ellipse cx="868" cy="722" rx="150" ry="28" fill="url(#g-vereda)" class="c2"/>';
    s += '<ellipse cx="868" cy="722" rx="120" ry="20" fill="none" stroke="#CFC2B2" stroke-width="2" stroke-dasharray="10 8"/>';
    s += A.arbol(990, 744, 1.15);
    s += columpio(desp);
    s += banca(935, 742);
    s += pileta(desp);
    s += '<g id="reto-pos-plaza"></g>';
    if (desp) {
      s += globo(795, 640, 'g-rojo', 0) + globo(815, 628, 'g-amarillo', 0.6) + globo(835, 646, 'g-azul', 1.2);
      s += '<path d="M795 710 L815 742 M815 698 L815 742 M835 716 L815 742" stroke="' + C + '" stroke-width="1.2"/>';
      s += '<g transform="translate(815 748) scale(.36)">' + P().sofi('feliz', true) + '</g>';
      s += '<g transform="translate(975 750) scale(.32)">' + P().musico('tambor') + '</g>';
      s += '<g transform="translate(1008 750) scale(.32)">' + P().musico('flauta') + '</g>';
      s += '<g class="notas-plaza"><path class="nota-f" d="M990 640 v-14 l8 -2 v12" stroke="' + C + '" stroke-width="2" fill="none"/><circle class="nota-f" cx="988" cy="640" r="3" fill="' + C + '"/></g>';
    }
    return s;
  }

  /* =========================================================
     HUERTO DE LA MINGA
     ========================================================= */
  function espantapajaros(x, y, desp) {
    var s = '<g transform="translate(' + x + ' ' + y + ')"><g class="' + (desp ? 'mece-espanta' : 'caido') + '">';
    s += '<path d="M-2 0 V-80 M-30 -56 H30" stroke="url(#g-madera)" stroke-width="6" stroke-linecap="round"/>';
    s += '<path d="M-26 -60 L26 -60 L18 -22 L-18 -22Z" fill="url(#g-rojo)" class="c2"/><path d="M-18 -40 H18 M-14 -30 H14" stroke="#FFD23F" stroke-width="3"/>';
    s += '<path d="M-30 -58 l-6 6 M-30 -56 l-8 0 M30 -58 l6 6 M30 -56 l8 0" stroke="#E9C46A" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<circle cx="0" cy="-74" r="14" fill="#F4D79B" class="c2"/><circle cx="-5" cy="-76" r="2.4" fill="' + C + '"/><circle cx="5" cy="-76" r="2.4" fill="' + C + '"/>';
    s += '<path d="M-5 -69 q5 4 10 0" stroke="' + C + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    s += '<path d="M-24 -84 H24 L14 -92 C10 -104 -10 -104 -14 -92Z" fill="#E9C46A" class="c2"/><path d="M-14 -90 H14" stroke="#EF476F" stroke-width="3"/>';
    return s + '</g></g>';
  }
  function maiz(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ')"><g class="balanceo" style="animation-delay:-' + k + 's"><path d="M0 0 V-44" stroke="#3BB273" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M0 -14 Q-16 -18 -20 -30 M0 -24 Q16 -26 20 -40 M0 -34 Q-12 -40 -14 -52" stroke="#5FC77E" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="5" cy="-30" rx="4" ry="8" fill="url(#g-amarillo)" class="c1"/><path d="M0 -44 l-3 -8 M0 -44 l3 -8 M0 -44 v-9" stroke="#E9C46A" stroke-width="2" stroke-linecap="round"/></g></g>';
  }
  function lechuga(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-12 0 C-16 -12 -6 -18 0 -14 C6 -18 16 -12 12 0Z" fill="url(#g-hoja)" class="c2"/><path d="M0 -12 V-2 M-6 -8 q6 2 0 6 M6 -8 q-6 2 0 6" stroke="#2A8F5B" stroke-width="1.5" fill="none"/></g>';
  }
  function mariposa(x, y, col, d) {
    return '<g transform="translate(' + x + ' ' + y + ')"><g class="mariposa" style="animation-delay:' + d + 's"><g class="alas-m">' +
      '<path d="M0 0 C-10 -14 -20 -6 -14 2 C-18 8 -8 12 0 2Z" fill="' + col + '" class="c1"/><path d="M0 0 C10 -14 20 -6 14 2 C18 8 8 12 0 2Z" fill="' + col + '" class="c1"/></g>' +
      '<path d="M0 -6 V6" stroke="' + C + '" stroke-width="2.5" stroke-linecap="round"/></g></g>';
  }

  function huerto(estado) {
    var desp = estado === 'despierto', s = '';
    // Cobertizo de adobe
    s += '<g>' + A.sombra(1225, 704, 50, 7) + pared(1185, 702, 80, 66, 'g-pared-crema', '#3BB273') + techo(1185, 636, 80, 12, 26, true);
    s += ventana(1225, 668, 22, 20, { postigos: false, encendida: desp }) + '<g id="reto-pos-huerto"></g></g>';
    // Terreno y surcos
    s += '<path d="M1040 742 L1052 700 H1190 L1202 742Z" fill="url(#' + (desp ? 'g-tierra' : 'g-tierra-seca') + ')" class="c2"/>';
    for (var i = 0; i < 3; i++) {
      var yy = 712 + i * 11;
      s += '<path d="M' + (1052 - i * 4) + ' ' + yy + ' Q1121 ' + (yy - 8) + ' ' + (1190 + i * 4) + ' ' + yy + '" stroke="' + (desp ? '#6E4A30' : '#A89278') + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    }
    s += espantapajaros(1066, 702, desp);
    if (desp) {
      s += maiz(1090, 712, 0) + maiz(1120, 712, 0.5) + maiz(1150, 712, 1) + maiz(1178, 712, 1.5);
      s += lechuga(1092, 728) + lechuga(1122, 732) + lechuga(1156, 730) + lechuga(1186, 734);
      s += A.mata(1040, 742, 0.8, 21) + A.mata(1208, 742, 0.8, 22);
      s += mariposa(1110, 660, 'url(#g-amarillo)', 0) + mariposa(1170, 650, 'url(#g-rosa)', 1.5);
      s += '<g transform="translate(1162 744) scale(.4)">' + P().juana('feliz', true, 'siembra') + '</g>';
    } else {
      for (var j = 0; j < 5; j++) s += '<path d="M' + (1090 + j * 22) + ' 716 l-3 -10 m3 10 l4 -8" stroke="#A89278" stroke-width="2.5" stroke-linecap="round"/>';
    }
    // Cerca delantera
    s += A.cerca(1040, 752, 8, 32, 30);
    return s;
  }

  /* =========================================================
     CASITA DE LAS EMOCIONES
     ========================================================= */
  function arcoiris() {
    var cols = ['#EF476F', '#FFB17A', '#FFD23F', '#3BB273', '#118AB2', '#9B5DE5'], s = '<g class="arcoiris" opacity=".85">';
    cols.forEach(function (c, i) {
      var r = 250 - i * 14;
      s += '<path d="M' + (1405 - r) + ' 600 A' + r + ' ' + r + ' 0 0 1 ' + (1405 + r) + ' 600" stroke="' + c + '" stroke-width="14" fill="none"/>';
    });
    return s + A.nube(1160, 600, 0.55) + A.nube(1650, 600, 0.55) + '</g>';
  }
  function tendedero(desp) {
    var s = '<g><path d="M1588 742 V588" stroke="url(#g-madera)" stroke-width="6" stroke-linecap="round"/>';
    s += '<path d="M1505 600 Q1546 616 1588 598" stroke="' + C + '" stroke-width="1.6" fill="none"/>';
    var ropa = [['M-10 0 H10 L12 24 H-12Z', 'g-azul'], ['M-12 0 H12 V8 H6 V26 H-6 V8 H-12Z', 'g-rojo'], ['M-8 0 H8 L10 18 H-10Z', 'g-amarillo']];
    ropa.forEach(function (r, i) {
      var x = 1522 + i * 24, y = 606 + (i === 1 ? 2 : 0);
      s += '<g transform="translate(' + x + ' ' + y + ')"><g class="ropa" style="animation-delay:-' + i * 0.7 + 's"><path d="' + r[0] + '" fill="url(#' + r[1] + ')" class="c2"/></g></g>';
    });
    return s + '</g>';
  }
  function casita(estado) {
    var desp = estado === 'despierto', x = 1305, y = 742, w = 200, h = 212, s = '';
    if (desp) s += arcoiris();
    s += tendedero(desp);
    s += chimenea(1470, y - h - 22);
    s += pared(x, y, w, h, 'g-pared-celeste', '#9B5DE5') + techo(x, y - h, w, 24, 56, true);
    // Piso superior con balcón
    s += ventana(1350, 584, 34, 40, { postigos: '#EF476F', encendida: desp });
    s += ventana(1460, 584, 34, 40, { postigos: '#EF476F', encendida: desp });
    s += '<g id="reto-pos-casita"></g>';
    s += '<rect x="1328" y="608" width="154" height="10" rx="3" fill="url(#g-madera)" class="c2"/>';
    for (var i = 0; i < 12; i++) s += '<rect x="' + (1333 + i * 12.6) + '" y="618" width="5" height="26" rx="2" fill="url(#g-madera-clara)" class="c1"/>';
    s += '<rect x="1326" y="640" width="158" height="8" rx="3" fill="url(#g-madera)" class="c2"/>';
    s += '<path d="M1332 648 l6 10 M1478 648 l-6 10" stroke="url(#g-madera)" stroke-width="5"/>';
    s += A.maceta(1345, 606, 0.7, '#FF8FB1') + A.maceta(1395, 606, 0.7, '#FFD23F');
    if (desp) s += '<g transform="translate(1448 610) scale(.3)">' + P().michi('feliz', true) + '</g>';
    // Planta baja
    s += ventana(1350, 694, 30, 32, { postigos: '#3BB273', flores: '#EF476F', encendida: desp });
    s += puerta(1420, y, 48, 82, 'g-madera');
    s += ventana(1474, 694, 24, 28, { postigos: false, encendida: desp });
    s += A.maceta(1386, 742, 0.8, '#9B5DE5');
    return s;
  }

  var DIBUJO = { tiendita: tiendita, cruce: cruce, plaza: plaza, huerto: huerto, casita: casita };

  /* ---------- Ensamblado de cada lugar con su máscara de despertar ---------- */
  function lugar(id) {
    var L = LUG[id], px = L.puerta[0], py = L.puerta[1], z = L.zona, h = L.halo;
    var s = '<defs>' +
      '<mask id="m-col-' + id + '" maskUnits="userSpaceOnUse" x="-500" y="-500" width="2700" height="2000"><circle class="ola" cx="' + px + '" cy="' + py + '" r="0" fill="#FFFFFF"/></mask>' +
      '<mask id="m-gris-' + id + '" maskUnits="userSpaceOnUse" x="-500" y="-500" width="2700" height="2000"><rect x="-500" y="-500" width="2700" height="2000" fill="#FFFFFF"/><circle class="ola" cx="' + px + '" cy="' + py + '" r="0" fill="#000000"/></mask></defs>';
    s += '<g class="lugar" id="lugar-' + id + '" data-lugar="' + id + '" role="button" aria-label="' + id + '">';
    s += '<ellipse class="halo" cx="' + h[0] + '" cy="' + h[1] + '" rx="' + h[2] + '" ry="' + h[3] + '" fill="url(#g-halo)"/>';
    s += '<g class="ver-color">' + DIBUJO[id]('despierto') + '</g>';
    s += '<g class="ver-gris" filter="url(#f-dormido)">' + DIBUJO[id]('dormido') + '</g>';
    s += '<rect class="zona-toque" x="' + z[0] + '" y="' + z[1] + '" width="' + z[2] + '" height="' + z[3] + '" fill="none" pointer-events="all"/>';
    s += '<g class="brillos-lugar">' + A.brillo(h[0] - h[2] * 0.5, h[1] - h[3] * 0.7, 1) + A.brillo(h[0] + h[2] * 0.55, h[1] - h[3] * 0.4, 0.7, 'centelleo c-b') + '</g>';
    s += '</g>';
    return s;
  }

  function faroles() {
    return farol(395, 752, 0.9) + farol(1018, 752, 0.9) + farol(1290, 752, 0.9) + farol(-30, 752, 0.9);
  }

  /** Aplica el estado visual sin animación. */
  function aplicarEstado(svg, id, despierto) {
    var g = svg.querySelector('#lugar-' + id);
    if (!g) return;
    var col = g.querySelector('.ver-color'), gris = g.querySelector('.ver-gris');
    col.removeAttribute('mask'); gris.removeAttribute('mask');
    col.style.display = despierto ? '' : 'none';
    gris.style.display = despierto ? 'none' : '';
    g.classList.toggle('despierto', despierto);
    g.classList.toggle('dormido', !despierto);
  }

  /** Ola de color desde la puerta hacia afuera (1,5 s) con chispas. */
  function despertar(svg, id, alTerminar) {
    var g = svg.querySelector('#lugar-' + id);
    var col = g.querySelector('.ver-color'), gris = g.querySelector('.ver-gris');
    var olas = svg.querySelectorAll('#m-col-' + id + ' .ola, #m-gris-' + id + ' .ola');
    col.style.display = ''; gris.style.display = '';
    col.setAttribute('mask', 'url(#m-col-' + id + ')');
    gris.setAttribute('mask', 'url(#m-gris-' + id + ')');
    g.classList.remove('dormido'); g.classList.add('despertando');
    var dur = PW.reducido ? 600 : 1500, t0 = performance.now(), R = 520;
    var p = g.querySelector('.zona-toque').getBoundingClientRect();
    var chispaT = 0, listo = false;
    var seguro = setTimeout(function () { paso(t0 + dur + 1); }, dur + 400);
    function paso(t) {
      if (listo) return;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      for (var i = 0; i < olas.length; i++) olas[i].setAttribute('r', (e * R).toFixed(1));
      if (t - chispaT > 140 && k < 0.9) {
        chispaT = t;
        PW.particulas.chispas(p.left + Math.random() * p.width, p.top + Math.random() * p.height, 5);
      }
      if (k < 1) requestAnimationFrame(paso);
      else {
        listo = true; clearTimeout(seguro);
        aplicarEstado(svg, id, true);
        g.classList.remove('despertando');
        g.classList.add('recien');
        setTimeout(function () { g.classList.remove('recien'); }, 1400);
        if (alTerminar) alTerminar();
      }
    }
    requestAnimationFrame(paso);
  }

  PW.arte.casas = {
    todas: function () {
      PW.arte.LUCES = [];
      var s = faroles() + ['plaza', 'cruce', 'tiendita', 'huerto', 'casita'].map(lugar).join('');
      PW.arte.LUCES_LISTA = PW.arte.LUCES; PW.arte.LUCES = null;
      return s;
    },
    FAROLES: [[395, 752], [1018, 752], [1290, 752], [-30, 752]],
    aplicarEstado: aplicarEstado,
    despertar: despertar,
    dibujo: DIBUJO,
    piezas: { techo: techo, pared: pared, ventana: ventana, puerta: puerta, farol: farol, chimenea: chimenea, auto: auto, bus: bus, semaforoVehicular: semaforoVehicular, semaforoPeatonal: semaforoPeatonal, pileta: pileta, banca: banca, espantapajaros: espantapajaros, maiz: maiz, lechuga: lechuga, mariposa: mariposa, frutas: frutas, arcoiris: arcoiris, globo: globo, columpio: columpio }
  };
})();
