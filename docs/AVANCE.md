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

## Sesión "Mejoras" (registro de nombre, colores, pausas 3D, títulos, límite de tiempo)
Estado de cada punto (se marca al terminar y probar):
1. [x] Registro del nombre (`main.js`: `mostrarRegistro`, `mostrarEntrada`). Si no hay nombre: tarjeta "¿Cómo te llamas?"
   (Quindi lo pregunta; se repite al tocar el campo porque la voz necesita un primer toque). "¡Listo!" guarda y entra.
   Con nombre: "¡Hola de nuevo, [nombre]!" + botón pequeño "No soy yo". Personalizado: saludo, "¡Bravo, [nombre]!" en
   celebraciones, 1 de cada 3 felicitaciones (`comun.js` envuelve `PW.voz.felicitar`), "¡Nos vemos mañana, [nombre]!",
   cartel de noche y letrero 3D "Mi plantita de [nombre]" (`W.letrero`, `PW.Inicio.ponerPlantita`).
   La entrada aparece enseguida (no espera el vuelo de cámara); `entrar()` espera `M.listoInicio`.
2. [x] Quindi nunca tapa: en primer plano va a la esquina más libre (abajo-izq, abajo-der, izq, der), ~17 % del alto.
   `personajes3d.js` → `obstaculos()` junta opciones tocables, personajes, `e.evitar` y botones HTML; cambia de esquina
   solo si mejora bastante. Recupera su tamaño al volver (`escalaGuardada`/`escalaCasa`).
3. [x] Colores vivos: la causa del "lavado" era la gestión de color (`THREE.ColorManagement.legacyMode = false` en
   `motor.js`; el cielo usa `linearToOutputTexel`). Luces más suaves (hemi 0.62, sol 1.3, exposición 1.0) y paleta
   saturada (pasto `#5FC744`, cielo `#1E8FF0`→`#9FDCFF`, montañas y árboles más verdes).
4. [~] Nada se tapa: cruce → pulgares abajo al frente y el agente se hace a un lado; huerto → Mama Juana se aparta.
   Inicio: botones en fila recta (horizontal) o grilla 2×3 (celular vertical, vista `fijo`), cintas con títulos.
5. [x] Pausas activas, calentamiento, baile y fiesta en 3D (`movimiento.js`, `fiesta.js` reescritos; ya no usan
   `#escena-movimiento`, que se quitó). Cada uno abre su escena 3D (`PW.movimiento.escenario`) y `main.js` vuelve con
   `irAlInicio()`. Guion por pasos: la acción empieza cuando se dice la frase; conteo uno…cinco con objetos 3D
   (estrellas, zanahorias, plumas, hojas, moscas). Poses nuevas en `Actor.pose`: marchar alto, árbol, respirar,
   sacudir piernas, agachar lento. Animales: `moverAnimal` (cóndor vuela, tortuga camina lento, rana salta, conejo salta).
6. [x] Huerto: residuos grandes y detallados (`O.residuo`), tachos verde con hoja / azul con símbolo de reciclaje
   (`O.tacho`), Mama Juana dice qué es al tomarlo y explica por qué (`PORQUE` en `huerto.js`), y con cariño si se equivoca.
7. [x] Títulos: `PW.TITULOS` (comun.js). Cinta 3D bajo cada botón (`W.etiqueta`), Quindi dice "área. título" al explicar,
   y al entrar a cada actividad aparece una cinta arriba (`mostrarTitulo` en main.js).
8. [~] Botones: Rincón del adulto abre en 1,5 s con anillo que se llena y crece (`PW.ui.mantener`). Casa: también
   termina la fiesta, el baile del cierre y cierra la pregunta "¿salimos a jugar?".
9. [x] Límite de tiempo: `js/limite.js`. De noche, candado abajo-izq con globo de texto: 3 s → mensaje para el adulto → 5 s → 5/10/15 min
   o "Configuración de padres". `PW.dia.extender(min)` y `main.extenderTiempo` (amanece con `PW.Inicio.despertar`).
10. [x] Voz sin cambios (`voz.js`, `voces-lista.js`, `audio/voces`). Frases nuevas (con nombre, títulos, "por qué")
    usan la voz del navegador con el personaje correcto.

Herramienta de prueba usada: Chrome headless + cliente CDP en Python (sin Node) en la carpeta temporal de la sesión.

## Sesión "Arreglos cruce y tiendita"
1. [x] Cámara con giro limitado por vista (`motor.js` → `aplicarLimites`): cada vista puede tener `giro` (radianes a
   cada lado) y `polar: [mín, máx]`. Sin esos campos todo queda como antes (las otras actividades no cambian).
   `M3.irCamara` (enfoques y vuelos) suelta el límite un rato y `volverVista` lo repone: así no hay saltos de cámara.
2. [x] Cruce (`cruce.js`):
   - Paso 1: el semáforo grande estaba casi pegado a la cámara (z 1.85) y, al enfocar a quien habla o al girar,
     quedaba gigante y cortado al frente. Ahora va en la vereda a la izquierda de Mateo (-0.7, 0.18, 1.2), escala 1,
     con vista propia (`VISTA_SEMAFORO`) y límites; el agente dice "¡Rojo, estatua!"… con la cámara quieta
     (`suave: 'quieta'`) y Quindi lo evita (`e.evitar`).
   - Paso 2: el botón "cruzar" tapaba al agente (estaba justo detrás). El agente rodea a la familia y se pone en la
     vereda izquierda (-1.25, 0.18, 1.6).
   - Paso 3: vista un poco más alta (`VISTA_PULGARES`) para que los pulgares no se corten abajo; el auto de "silla con
     cinturón" va sin techo (el techo tapaba a Sofi).
   - Cada vista del cruce tiene `min`, `giro` y `polar`: la cámara nunca queda detrás ni encima de un objeto grande.
3. [x] Tiendita (`tiendita.js`):
   - Doña Rosita quedaba escondida detrás del mostrador (solo asomaba el pelo; al hablar, la cámara bajaba al mostrador).
     Ahora está sobre una tarima (`TARIMA` 0.45) en `ROSITA_X` 0.2: se le ve medio cuerpo.
   - Mostrador: fruta y precio a su izquierda (`IZQ_X`), bandeja a su derecha (`BANDEJA_X`); el chanchito y la cometa
     a la izquierda (antes el chanchito la tapaba).
   - Paso 1: la fila de objetos va un poco más adelante (z 1.85) y la casita-símbolo más arriba: no tapan la canasta.
     Monedas a 0.72 sobre el banco (al flotar se hundían).
   - Comentarios de Doña Rosita durante el juego con la cámara quieta (`suave: 'quieta'`), como en el huerto.
   - Límites de cámara: no sube tanto como para que el toldo la tape ni se mete detrás del mostrador.
4. [x] `index.html`: `<link rel="icon" href="data:,">` (quita el error 404 de favicon en la consola).
5. [x] Textos de las frases sin cambios; `voz.js`, `voces-lista.js` y `audio/` sin tocar.
6. [x] Prueba: Chrome headless con piloto automático, cada actividad de principio a fin (horizontal y vertical, varias
   variantes) + detector de oclusiones (rayos de la cámara a cada personaje y opción) + barrido de la cámara orbital
   dentro de sus límites. Consola sin errores de la página (solo avisos de rendimiento del GL por software del
   navegador headless, que no aparecen con GPU).
7. [x] Pantalla de inicio: los letreros ya no tapan personajes (el cóndor y los demás visitantes).
   - Las cintas de los botones (`W.etiqueta`) usan `depthTest: true`: lo que está delante se ve encima de la cinta
     (antes la cinta se dibujaba sobre todo). Si una cinta queda bajo el pasto (botón de abajo en vertical), se acerca
     a la cámara por su línea de vista y se achica: se ve igual en pantalla, pero el suelo no la corta.
   - Fila de adelante (`inicio3d.js` → `e.puestos`): plantita a la izquierda, vecinos al medio y visitante del día a
     la derecha, entre la cámara y los botones, calculada según el ancho de la pantalla (`e.escFila`, `e.escPlantita`).
     Antes los vecinos vivían detrás de los botones y el visitante quedaba pegado a las cintas o fuera de la pantalla.
   - Cóndor posado con las alas plegadas (`animales3d.js`, `a.plegado`); al llegar, la cámara lo enfoca desde más arriba.
   - Medallas de reto (`main.js` → `ponerReto`) arriba a la derecha del botón, no sobre la cinta.
   - Piedras decorativas movidas atrás, a los lados (tapaban al visitante en el primer plano).
   - Medido en 1280×800, 1024×768, 1920×900, 412×860 y 360×740: nada fuera de pantalla y ningún letrero delante de un
     personaje.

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
