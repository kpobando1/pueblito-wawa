# Pueblito Wawa — Avance de la conversión a 3D

Archivo para retomar el trabajo si la sesión se corta. Se actualiza al terminar cada parte.

## Ya hecho (sesión anterior)
- `libs/three.min.js` (r147) y `libs/OrbitControls.js` (global `THREE.OrbitControls`).
- `js/3d/motor.js` (`PW.M3`): renderer, cámara orbital con límites, escenas con fundido, foco en quien habla (`hablaActor`), toques y arrastres, resaltar/guiar, calidad automática.
- `js/3d/mundo.js` (`PW.W3`): materiales, cielo, luces (+ `luzFoco`), diorama, vegetación, casas, moneda, canasta, plantita, estrellas.
- `js/3d/personajes3d.js` (`PW.P3`): Actor base, Sofi, Mateo, Rosita, agente, Juana, familiares, Michi, Quindi, conejo.
- `js/3d/animales3d.js`: 14 visitantes (`PW.VISITANTES`, `P3.visitante`, `P3.hablaVisitante`).
- `js/3d/objetos3d.js` (`PW.O3`): objetos de las 5 actividades (incluye caritas, regalo, helado, perro, dibujoRoto, globoCalma).
- `js/3d/actividad3d.js` (`PW.A3`): escena base, explicarOpciones, elegir, arrastrable, encajar, rebotar, flotar.
- `js/3d/inicio3d.js` (`PW.Inicio`): pantalla de inicio con Quindi y 5 botones, visitante, noche.
- `js/comun.js`: puente voz ↔ 3D sin globos ni subtítulos.
- Actividades 3D: `tiendita.js`, `cruce.js`, `huerto.js`, `plaza.js` (contrato `{ titulo, crear(), iniciar(e, ctx) }`).

## Plan de esta sesión
1. [x] `js/actividades/casita.js` en 3D (sala con ventana, estante, alfombra y Michi; 5 caritas 3D;
   Sofi/Mateo actúan las situaciones; globo de calma con Michi y luz morada). Frases idénticas a las de antes (MP3).
2. [x] `index.html` + `main.js` conectados al 3D (inicio con Quindi y 5 botones).
   - `index.html`: carga `libs/` → base → arte 2D (íconos, tarjetas, pausa activa) → `comun.js` → `js/3d/*` → actividades → `main.js`.
     Capas nuevas: `#mundo3d` (lienzo), `#velo` (fundido), `#capa-ui`. Se quitaron `#pueblo` (SVG viejo) y `#quindi`.
   - `main.js` reescrito: abre `PW.Inicio` y recorre el día (saludo, reto, calentamiento, visitante, plantita, actividad,
     despertar del botón, pausa activa, cierre con atardecer y noche en 3D). Visitantes anteriores y retos cumplidos aparecen en el inicio.
   - Atajo de prueba: `index.html?actividad=casita` (o tiendita, cruce, huerto, plaza) entra directo a esa actividad.
   - `motor.js`: las animaciones creadas mientras se arma una escena ahora le pertenecen a esa escena (antes se cortaban; afectaba la noche al abrir).
   - `comun.js`: `PW.guia.irA/mostrar/esquina/mirar/iniciar` vacías (las usaban movimiento y fiesta).
3. [x] Sin globos ni subtítulos; la cámara enfoca a quien habla.
   - Globos y subtítulos: `comun.js` ya los dejaba vacíos; se quitaron el Quindi 2D (`#quindi`) y los textos que repetían
     lo hablado: título de la pausa activa, texto del paso de baile, "¡Listo!", texto de "Ya usamos mucho la pantalla",
     cintas "Mañana"/"¡Hora de jugar!" (ahora íconos) y "Volvemos mañana" (ahora solo la luna).
   - Cámara: personajes con `ancla: actor.ancla()` → `M3.hablaActor` acerca la cámara, ilumina al que habla y atenúa al resto.
     Quindi, en cambio, vuela al primer plano frente a la cámara.
   - Rincón del adulto: se corrigió la nota que decía "todo funciona con subtítulos".
4. [x] Revisión de consola y de cada actividad de principio a fin (Chrome headless + piloto automático):
   - Recorrido completo (entrada → saludo → calentamiento → visitante → botones → casita → reto → despertar → pausa → inicio): sin errores.
   - Tiendita, cruce, huerto, plaza y casita por separado: las 5 llegan al final, sin errores ni advertencias en consola.
   - Casita: la respiración del globo ahora usa reloj real (4 s + 4 s), para no desfasarse del sonido en equipos lentos.
   - Cierre del día (baile → silueta → atardecer → noche 3D con Quindi dormido) y reapertura de noche ("Volvemos mañana"): bien.

## Pendiente / ideas para después (no pedidas todavía)
- Pausa activa, baile y fiesta siguen siendo capas 2D (SVG) encima del 3D. `personajes3d.js` ya tiene todos los
  movimientos (`hacer('sacudir-brazos' | 'marchar' | 'estirar' | 'saltar' | 'bailar' …)`) para pasarlas a 3D.
- El título "Fiesta del Pueblito" (letras animadas) sigue en pantalla durante la fiesta.
- `M3.animar` avanza por cuadro (máx. 0,05 s): en equipos muy lentos (< 20 fps) las animaciones se alargan.
- Para probar sin pasar por todo el día: `index.html?actividad=<tiendita|cruce|huerto|plaza|casita>`.
- Para volver a empezar: Rincón del adulto (mantener 3 s el ícono) → Herramientas → Reiniciar todo / Simular día siguiente.
5. [x] Sistema de voz intacto (`voz.js`, `voces-lista.js`, `audio/voces`): no se modifica.

## Notas técnicas
- Contrato de actividad: `crear()` devuelve la escena (usar `PW.A3.base`), `iniciar(e, ctx)` con `ctx = { s, lugar, variante, paso(n), terminar() }`.
- Para que la cámara enfoque a un personaje al hablar: `PW.voz.hablar(texto, { quien: 'michi', ancla: actor.ancla() })`.
- Mantener los textos exactos de las frases: `voces-lista.js` busca el MP3 por texto normalizado.
- Pausa activa, baile y fiesta (`movimiento.js`, `fiesta.js`) siguen siendo capas SVG encima del 3D; usan `js/arte/*`.
