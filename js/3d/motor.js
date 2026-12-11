/* =========================================================
   3d/motor.js — Motor 3D de Pueblito Wawa (Three.js r147).
   - Renderizador con luz cálida, sombras suaves y tono "película".
   - Cámara orbital 360° (OrbitControls) con límites: no atraviesa
     el suelo ni se aleja demasiado.
   - La cámara vuelve sola, con suavidad, a una buena vista.
   - Enfoque de quien habla: la cámara se acerca, el personaje se
     ilumina y los demás se atenúan.
   - Toques y arrastres sobre objetos 3D (dedo y mouse).
   - Calidad automática: si va lento, baja la resolución y las sombras.
   ========================================================= */
(function () {
  'use strict';
  var T = THREE;
  // Colores vivos: los colores "#RRGGBB" se tratan como sRGB y se convierten
  // a lineal (antes se codificaban dos veces y todo se veía pálido, lavado).
  if (T.ColorManagement) T.ColorManagement.legacyMode = false;
  var M = PW.M3 = {};
  var renderer, camara, controles, reloj = new T.Clock();
  var esc = null;                 // escena actual (descriptor)
  var animaciones = [];           // animaciones en curso (tweens)
  var calidad = { px: Math.min(window.devicePixelRatio || 1, 1.75), min: 0.7, sombras: true, muestras: [], ultimoAjuste: 0 };
  var raycaster = new T.Raycaster(), puntero = new T.Vector2();
  var camAuto = false;            // la cámara se mueve sola en este momento
  var foco = null, timerVolver = null;
  var construyendo = null;        // escena que se está armando (antes de mostrarse)
  function actual() { return construyendo || esc; }

  /* ---------------- Curvas de suavizado ---------------- */
  var EASE = {
    suave: function (k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; },
    salida: function (k) { return 1 - Math.pow(1 - k, 3); },
    rebote: function (k) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
    lineal: function (k) { return k; }
  };
  M.EASE = EASE;

  /** Animación genérica: fn(k) recibe 0..1 ya suavizado. Devuelve promesa. */
  M.animar = function (dur, fn, ease) {
    return new Promise(function (res) {
      // Si la escena se está armando, la animación le pertenece a ella (no a la anterior)
      var a = { t: 0, dur: Math.max(0.001, dur), fn: fn, ease: EASE[ease || 'suave'] || EASE.suave, res: res, escena: construyendo || esc };
      animaciones.push(a);
      fn(0);
    });
  };
  M.esperar = function (s) { return M.animar(s, function () { }, 'lineal'); };

  /* ---------------- Inicio ---------------- */
  M.iniciar = function (contenedor) {
    renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(calidad.px);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    contenedor.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'none';

    camara = new T.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.05, 500);
    camara.position.set(0, 3, 9);
    controles = new T.OrbitControls(camara, renderer.domElement);
    controles.enableDamping = true;
    controles.dampingFactor = 0.08;
    controles.enablePan = false;
    controles.rotateSpeed = 0.55;
    controles.zoomSpeed = 0.7;
    controles.minPolarAngle = 0.25;
    controles.maxPolarAngle = Math.PI / 2 - 0.08;  // nunca bajo el suelo
    controles.addEventListener('start', function () { camAuto = false; M.cancelarCamara(); });

    window.addEventListener('resize', ajustar);
    var cv = renderer.domElement;
    cv.addEventListener('pointerdown', alBajar, true);
    window.addEventListener('pointermove', alMover);
    window.addEventListener('pointerup', alSubir);
    window.addEventListener('pointercancel', alSubir);
    requestAnimationFrame(bucle);
  };

  M.renderer = function () { return renderer; };
  M.camara = function () { return camara; };
  M.controles = function () { return controles; };
  M.escena = function () { return esc; };

  function ajustar() {
    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (esc && !foco) M.volverVista(0.6);
  }

  /* ---------------- Bucle principal ---------------- */
  function bucle() {
    requestAnimationFrame(bucle);
    // Hasta 0,1 s por cuadro: en equipos lentos las animaciones no se alargan tanto
    var dt = Math.min(0.1, reloj.getDelta()), t = reloj.elapsedTime;
    // Animaciones (tweens)
    for (var i = animaciones.length - 1; i >= 0; i--) {
      var a = animaciones[i];
      if (a.escena !== esc && a.escena !== null && !a.global) { animaciones.splice(i, 1); a.res(); continue; }
      a.t += dt;
      var k = Math.min(1, a.t / a.dur);
      a.fn(a.ease(k));
      if (k >= 1) { animaciones.splice(i, 1); a.res(); }
    }
    if (esc) {
      for (var j = 0; j < esc.actualizar.length; j++) esc.actualizar[j](t, dt);
      // La luz suave sigue a quien habla
      if (esc.luzFoco && esc.luzFoco.userData.sigue) {
        var pf = esc.luzFoco.userData.sigue.puntoFoco();
        esc.luzFoco.position.set(pf.x, pf.y + 0.35, pf.z + 0.7);
      }
      if (!camAuto) controles.update();
      renderer.render(esc.three, camara);
    }
    medirCalidad(dt, t);
  }

  /* ---------------- Calidad automática ---------------- */
  function medirCalidad(dt, t) {
    if (document.hidden) return;
    calidad.muestras.push(dt);
    if (calidad.muestras.length < 90 || t - calidad.ultimoAjuste < 3) return;
    var prom = calidad.muestras.reduce(function (s, x) { return s + x; }, 0) / calidad.muestras.length;
    calidad.muestras = [];
    var fps = 1 / prom;
    if (fps < 34) {
      calidad.ultimoAjuste = t;
      if (calidad.px > calidad.min + 0.01) {
        calidad.px = Math.max(calidad.min, calidad.px - 0.25);
        renderer.setPixelRatio(calidad.px);
      } else if (calidad.sombras) {
        calidad.sombras = false;
        if (esc && esc.sol) esc.sol.castShadow = false;
      }
    }
  }
  M.sombrasActivas = function () { return calidad.sombras; };

  /* =========================================================
     ESCENAS
     ========================================================= */
  /**
   * Crea un descriptor de escena vacío.
   * vista: { pos: [x,y,z], obj: [x,y,z], min, max }
   */
  M.nuevaEscena = function (vista) {
    var s = new T.Scene();
    construyendo = {
      three: s, actualizar: [], tocables: [], actores: {}, vista: vista || { pos: [0, 3, 9], obj: [0, 1, 0] },
      sol: null, vivo: true, al: function (fn) { this.actualizar.push(fn); return fn; }
    };
    return construyendo;
  };

  function liberar(obj) {
    obj.traverse(function (o) {
      if (o.geometry && !o.geometry.userData.compartida) o.geometry.dispose();
      if (o.material) {
        var ms = Array.isArray(o.material) ? o.material : [o.material];
        ms.forEach(function (m) { if (!m.userData.compartido) { if (m.map) m.map.dispose(); m.dispose(); } });
      }
    });
  }

  var velo = null;
  function fundido(a, dur) {
    velo = velo || document.getElementById('velo');
    return new Promise(function (r) {
      velo.style.transition = 'opacity ' + dur + 's ease';
      velo.style.opacity = a;
      velo.classList.toggle('activo', a > 0);
      setTimeout(r, dur * 1000);
    });
  }

  /**
   * Cambia de escena con una transición bonita:
   * zoom hacia un objeto (opcional), fundido, y vuelo de cámara de entrada.
   */
  M.cambiarEscena = async function (crear, o) {
    o = o || {};
    if (esc && o.zoomA) {
      var p = new T.Vector3(); o.zoomA.getWorldPosition(p);
      var dir = camara.position.clone().sub(p).normalize();
      M.irCamara(p.clone().add(dir.multiplyScalar(1.1)), p, 0.8);
      await new Promise(function (r) { setTimeout(r, 450); });
    }
    await fundido(1, esc ? 0.4 : 0.01);
    M.terminarFoco(true);
    if (esc) { esc.vivo = false; if (esc.salir) esc.salir(); liberar(esc.three); }
    animaciones = animaciones.filter(function (a) { return a.global; });
    var nueva = crear();
    construyendo = null;
    esc = nueva;
    var v = vistaAjustada(nueva.vista);
    // Vuelo de cámara: empieza lejos y alto, y llega a la vista general
    var desde = v.pos.clone().sub(v.obj).multiplyScalar(1.9).add(v.obj); desde.y += 2.5;
    camara.position.copy(desde); controles.target.copy(v.obj);
    aplicarLimites(nueva.vista);
    controles.update();
    await fundido(0, 0.5);
    await volarCamara(v.pos, v.obj, o.vuelo || 1.6);
    return nueva;
  };

  function aplicarLimites(v) {
    var va = vistaAjustada(v), d = va.pos.distanceTo(va.obj);
    var f = d / Math.max(0.01, new T.Vector3().fromArray(v.pos).distanceTo(new T.Vector3().fromArray(v.obj)));
    controles.minDistance = v.min ? v.min * f : d * 0.45;
    controles.maxDistance = Math.max(v.max ? v.max * f : d * 1.6, d * 1.05);
    // Giro limitado (opcional): v.giro = radianes a cada lado de la vista; v.polar = [mín, máx]
    var az = Math.atan2(va.pos.x - va.obj.x, va.pos.z - va.obj.z);
    controles.minAzimuthAngle = v.giro != null ? az - v.giro : -Infinity;
    controles.maxAzimuthAngle = v.giro != null ? az + v.giro : Infinity;
    controles.minPolarAngle = v.polar ? v.polar[0] : 0.25;
    controles.maxPolarAngle = v.polar ? v.polar[1] : Math.PI / 2 - 0.08;  // nunca bajo el suelo
  }

  /** Ajusta la distancia de la vista según la forma de la pantalla (celular vertical). */
  function vistaAjustada(v) {
    var pos = new T.Vector3().fromArray(v.pos), obj = new T.Vector3().fromArray(v.obj);
    var asp = window.innerWidth / window.innerHeight, f = v.fijo ? 1 : asp < 1.35 ? Math.pow(1.35 / asp, 0.85) : 1;
    pos.sub(obj).multiplyScalar(f).add(obj);
    return { pos: pos, obj: obj };
  }
  M.vistaAjustada = vistaAjustada;

  /* =========================================================
     CÁMARA
     ========================================================= */
  var animCam = null;
  M.cancelarCamara = function () { if (animCam) { animCam.cancelada = true; animCam = null; } camAuto = false; controles.enabled = true; };

  /** Lleva la cámara suavemente a una posición mirando a un punto.
      Suelta el límite de giro de la vista (enfoques, vuelos): sin esto, al terminar
      el vuelo la cámara orbital daría un salto. volverVista lo vuelve a poner. */
  M.irCamara = function (pos, obj, dur) {
    controles.minAzimuthAngle = -Infinity; controles.maxAzimuthAngle = Infinity;
    controles.minPolarAngle = 0.25; controles.maxPolarAngle = Math.PI / 2 - 0.08;
    return volarCamara(pos, obj, dur);
  };
  function volarCamara(pos, obj, dur) {
    M.cancelarCamara();
    var p0 = camara.position.clone(), o0 = controles.target.clone();
    var p1 = pos.clone(), o1 = obj.clone();
    var ctl = { cancelada: false };
    animCam = ctl;
    camAuto = true;
    return M.animar(dur || 1, function (k) {
      if (ctl.cancelada) return;
      camara.position.lerpVectors(p0, p1, k);
      // pequeño arco hacia arriba para que el vuelo se sienta natural
      camara.position.y += Math.sin(k * Math.PI) * p0.distanceTo(p1) * 0.08;
      controles.target.lerpVectors(o0, o1, k);
      camara.lookAt(controles.target);
    }, 'suave').then(function () {
      if (animCam === ctl) { animCam = null; camAuto = false; }
    });
  }

  /** Vuelve a la vista general de la escena. */
  M.volverVista = function (dur) {
    if (!esc) return Promise.resolve();
    aplicarLimites(esc.vistaActual || esc.vista);   // el enfoque de quien habla los suelta un rato
    var v = vistaAjustada(esc.vistaActual || esc.vista);
    if (camara.position.distanceTo(v.pos) < 0.05 && controles.target.distanceTo(v.obj) < 0.05) return Promise.resolve();
    return volarCamara(v.pos, v.obj, dur || 1.1);
  };
  /** Cambia la vista general de la escena (por ejemplo, en cada paso). */
  M.fijarVista = function (vista, dur) {
    esc.vistaActual = vista;
    aplicarLimites(vista);
    return M.volverVista(dur || 1.2);
  };

  /* =========================================================
     QUIÉN HABLA: enfoque, luz y atenuación de los demás
     ========================================================= */
  /** Un personaje empieza o termina de hablar. */
  M.hablaActor = function (actor, si, opc) {
    if (!esc || !actor) return;
    clearTimeout(timerVolver);
    if (si) {
      var previo = foco;
      foco = actor;
      Object.keys(esc.actores).forEach(function (k) {
        var a = esc.actores[k];
        if (a && a.atenuar) a.atenuar(a !== actor);
      });
      if (actor.iluminar) actor.iluminar(true);
      if (actor.hablando) actor.hablando(true);
      if (actor.esQuindi) {
        actor.primerPlano(true);
        if (previo && !previo.esQuindi) M.volverVista(0.9);
        return;
      }
      if (esc.actores.quindi && esc.actores.quindi.primerPlano) esc.actores.quindi.primerPlano(false);
      // La cámara se acerca al personaje (desde el lado donde estaba)
      var cabeza = actor.puntoFoco();
      var v = vistaAjustada(esc.vistaActual || esc.vista);
      var dir = v.pos.clone().sub(cabeza); dir.y = Math.max(0.15, dir.y * 0.25); dir.normalize();
      var dist = (actor.distFoco || 2.2) * (window.innerWidth < window.innerHeight ? 1.45 : 1);
      var pos = cabeza.clone().add(dir.multiplyScalar(dist)), obj = cabeza.clone().add(new T.Vector3(0, -0.12, 0));
      // Comentario corto durante el juego: acercamiento suave para no perder la escena
      if (opc && opc.suave) { pos = v.pos.clone().lerp(pos, 0.35); obj = v.obj.clone().lerp(obj, 0.45); }
      // Nunca mover la cámara mientras el niño arrastra algo
      if ((gesto && gesto.arrastre) || (opc && opc.quieta)) return;
      M.irCamara(pos, obj, 0.9);
    } else {
      if (actor.hablando) actor.hablando(false);
      if (actor.iluminar) actor.iluminar(false);
      timerVolver = setTimeout(function () { M.terminarFoco(false); }, 650);
    }
  };
  /** Todos vuelven a la normalidad y la cámara a la vista general. */
  M.terminarFoco = function (inmediato) {
    clearTimeout(timerVolver);
    if (esc) Object.keys(esc.actores).forEach(function (k) {
      var a = esc.actores[k];
      if (a && a.atenuar) a.atenuar(false);
      if (a && a.esQuindi && a.primerPlano) a.primerPlano(false);
    });
    var habia = !!foco && !foco.esQuindi;
    foco = null;
    if (!inmediato && habia) M.volverVista(1);
  };
  M.hayFoco = function () { return !!foco; };

  /* =========================================================
     TOQUES Y ARRASTRES EN 3D
     ========================================================= */
  /**
   * Registra un objeto tocable.
   * o.alTocar(obj)            → al tocarlo
   * o.arrastre = { plano: 'suelo'|'frente', altura, alSoltar(pos) → true/false, alTomar }
   */
  M.tocable = function (obj, o) {
    obj.userData.tocable = o || {};
    var e = actual();
    if (e && e.tocables.indexOf(obj) < 0) e.tocables.push(obj);
    return obj;
  };
  M.quitarTocable = function (obj) {
    var e = actual();
    if (!e) return;
    var i = e.tocables.indexOf(obj);
    if (i >= 0) e.tocables.splice(i, 1);
    delete obj.userData.tocable;
  };

  function buscar(ev) {
    var r = renderer.domElement.getBoundingClientRect();
    puntero.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    puntero.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(puntero, camara);
    var lista = esc.tocables.filter(function (o) { return o.visible && !o.userData.bloqueado; });
    var hits = raycaster.intersectObjects(lista, true);
    for (var i = 0; i < hits.length; i++) {
      var o = hits[i].object;
      while (o && !o.userData.tocable) o = o.parent;
      if (o && lista.indexOf(o) >= 0) return o;
    }
    // zona imán: el objeto tocable más cercano al dedo en pantalla (dedos pequeños)
    var mejor = null, md = 1e9;
    lista.forEach(function (o) {
      var s = M.aPantalla(o), d = Math.hypot(s.x - ev.clientX, s.y - ev.clientY);
      var radio = (o.userData.tocable.radioIman || 55);
      if (d < radio && d < md) { md = d; mejor = o; }
    });
    return mejor;
  }

  var gesto = null, seleccionado = null;
  function alBajar(ev) {
    if (!esc) return;
    var o = buscar(ev);
    gesto = { x: ev.clientX, y: ev.clientY, t: performance.now(), obj: o, movio: false, id: ev.pointerId };
    if (o) {
      controles.enabled = false; // no girar la cámara al tocar un objeto
      var tc = o.userData.tocable;
      if (tc.arrastre) {
        gesto.arrastre = true;
        gesto.inicio = o.position.clone();
        gesto.planoY = o.position.y;
        if (tc.arrastre.alTomar) tc.arrastre.alTomar(o);
        o.userData.levantado = true;
        PW.audio.tocar('levantar');
      }
    }
  }
  var planoTmp = new T.Plane(), vTmp = new T.Vector3();
  function alMover(ev) {
    if (!gesto || ev.pointerId !== gesto.id) return;
    if (Math.hypot(ev.clientX - gesto.x, ev.clientY - gesto.y) > 10) gesto.movio = true;
    if (!gesto.arrastre || !gesto.movio) return;
    var o = gesto.obj, r = renderer.domElement.getBoundingClientRect();
    puntero.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    puntero.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(puntero, camara);
    var arr = o.userData.tocable.arrastre;
    planoTmp.set(new T.Vector3(0, 1, 0), -(gesto.planoY + (arr.altura || 0.25)));
    if (raycaster.ray.intersectPlane(planoTmp, vTmp)) {
      var lp = o.parent.worldToLocal(vTmp.clone());
      o.position.x += (lp.x - o.position.x) * 0.6;
      o.position.z += (lp.z - o.position.z) * 0.6;
      o.position.y = gesto.planoY + (arr.altura || 0.25);
      if (arr.alMover) arr.alMover(o);
    }
  }
  function alSubir(ev) {
    if (!gesto || ev.pointerId !== gesto.id) return;
    var g = gesto; gesto = null;
    controles.enabled = !camAuto;
    var o = g.obj;
    var esToque = !g.movio && performance.now() - g.t < 900;
    if (o && g.arrastre) {
      o.userData.levantado = false;
      var arr = o.userData.tocable.arrastre;
      if (g.movio) {
        var ok = arr.alSoltar && arr.alSoltar(o);
        if (!ok) M.regresar(o, g.inicio);
        seleccionado = null;
        return;
      }
      o.position.y = g.planoY;
    }
    if (!esToque) return;
    if (o) {
      var tc = o.userData.tocable;
      // Modo "tocar y luego tocar el destino" para manos pequeñas
      if (tc.arrastre && tc.arrastre.destinos) {
        if (seleccionado && seleccionado !== o) M.marcar(seleccionado, false);
        seleccionado = o; M.marcar(o, true);
        if (tc.alTocar) tc.alTocar(o);
        return;
      }
      if (seleccionado && tc.esDestino) {
        var sel = seleccionado; seleccionado = null; M.marcar(sel, false);
        var arr2 = sel.userData.tocable.arrastre;
        var p = new T.Vector3(); o.getWorldPosition(p); sel.parent.worldToLocal(p);
        var inicio = sel.position.clone();
        sel.position.set(p.x, sel.position.y, p.z);
        if (!(arr2.alSoltar && arr2.alSoltar(sel))) { sel.position.copy(inicio); M.regresar(sel, inicio); }
        return;
      }
      if (tc.alTocar) { PW.audio.tocar('toque'); tc.alTocar(o); }
    } else if (seleccionado) { M.marcar(seleccionado, false); seleccionado = null; }
  }

  /** Regresa suavemente un objeto a su lugar. */
  M.regresar = function (o, destino) {
    var p0 = o.position.clone();
    return M.animar(0.45, function (k) { o.position.lerpVectors(p0, destino, k); }, 'rebote');
  };

  /** Lleva un objeto a una posición (local de su padre) con un pequeño salto. */
  M.llevar = function (o, destino, dur, altura) {
    var p0 = o.position.clone(), h = altura == null ? 0.5 : altura;
    return M.animar(dur || 0.5, function (k) {
      o.position.lerpVectors(p0, destino, k);
      o.position.y += Math.sin(k * Math.PI) * h;
    }, 'salida');
  };

  /* =========================================================
     RESALTAR (opción que se ilumina y crece)
     ========================================================= */
  function materialesDe(obj) {
    var lista = [];
    obj.traverse(function (m) {
      if (!m.isMesh || !m.material || m.userData.sinBrillo) return;
      if (!m.userData.matPropio) { m.material = m.material.clone(); m.material.userData = { propio: true }; m.userData.matPropio = true; }
      lista.push(m.material);
    });
    return lista;
  }
  /** Brillo cálido + crecimiento (si = true) o vuelta a la normalidad. */
  M.resaltar = function (obj, si, escala) {
    if (!obj) return;
    var ud = obj.userData;
    if (!ud.escBase) ud.escBase = obj.scale.clone();
    if (!ud.mats) ud.mats = materialesDe(obj);
    var e0 = obj.scale.x / ud.escBase.x, e1 = si ? (escala || 1.28) : 1;
    var g0 = ud.brillo || 0, g1 = si ? 0.95 : 0;   // brillo bien visible: se nota cuál opción se está nombrando
    ud.brillo = g1;
    return M.animar(0.35, function (k) {
      var e = e0 + (e1 - e0) * k;
      obj.scale.set(ud.escBase.x * e, ud.escBase.y * e, ud.escBase.z * e);
      var g = g0 + (g1 - g0) * k;
      ud.mats.forEach(function (m) { if (m.emissive) m.emissive.setRGB(1, 0.78, 0.35).multiplyScalar(g * 0.5); });
    }, si ? 'rebote' : 'suave');
  };
  /** Marca de selección (brillo sin crecer tanto). */
  M.marcar = function (obj, si) { return M.resaltar(obj, si, 1.15); };

  /** Pulso suave para indicar "tócame". */
  M.guiar = function (obj, si) {
    if (!obj) return;
    obj.userData.guiado = !!si;
    if (!obj.userData.mats) obj.userData.mats = materialesDe(obj);
    var e = actual();
    if (si && !obj.userData.pulso) {
      obj.userData.pulso = e.al(function (t) {
        if (!obj.userData.guiado) {
          if (!obj.userData.brillo) obj.userData.mats.forEach(function (m) { if (m.emissive) m.emissive.setRGB(0, 0, 0); });
          var i = e.actualizar.indexOf(obj.userData.pulso); if (i >= 0) e.actualizar.splice(i, 1);
          obj.userData.pulso = null; return;
        }
        if (obj.userData.brillo) return;
        var g = (Math.sin(t * 4) + 1) * 0.12;
        obj.userData.mats.forEach(function (m) { if (m.emissive) m.emissive.setRGB(1, 0.85, 0.4).multiplyScalar(g); });
      });
    }
  };

  /** Posición en pantalla (px) de un objeto o vector 3D. */
  M.aPantalla = function (o) {
    var v = o.isVector3 ? o.clone() : new T.Vector3();
    if (!o.isVector3) o.getWorldPosition(v);
    v.project(camara);
    return { x: (v.x + 1) / 2 * window.innerWidth, y: (1 - v.y) / 2 * window.innerHeight };
  };
  /** Partículas 2D (chispas, confeti…) sobre un objeto 3D. */
  M.chispas = function (o, n, col) { var s = M.aPantalla(o); PW.particulas.chispas(s.x, s.y, n || 10, col); };
  M.corazones = function (o, n) { var s = M.aPantalla(o); PW.particulas.corazones(s.x, s.y, n || 5); };
})();
