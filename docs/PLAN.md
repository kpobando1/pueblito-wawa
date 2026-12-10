# Pueblito Wawa — Plan de trabajo

Página web educativa (no videojuego) para niños de 3 a 5 años. Un pueblito andino dormido
se despierta con 5 actividades (Tiendita, Cruce, Huerto, Plaza, Casita) alineadas con las
inserciones curriculares 2024 de Educación Inicial del Ecuador. Visitas cortas, acompañadas,
con movimiento físico y retos para casa. Vanilla HTML/CSS/JS, funciona con `file://`.

Decisiones adicionales (avisadas):
- `js/comun.js`: utilidades compartidas (arrastrar, botones, huellitas, celebración, tarjeta de reto, sesiones de tiempo). Evita duplicar código en las 5 actividades.
- `js/arte/casas.js`: ilustración de las 5 ubicaciones del pueblito (escenario.js quedaba demasiado largo).
- `js/arte/iconos.js`: pictogramas de subtítulos y botones.
- `js/arte/retos.js`: ilustraciones de los retos para casa y objetos que aparecen en el pueblito al cumplirlos.
- "Mi plantita" se dibuja en `js/actividades/huerto.js` (`PW.arte.plantitaMaceta`).
- Sin README (pedido del usuario).

## Versión 2 (pedido de revisión)
- [x] Voz en cola: cada frase se dice completa y luego sigue la otra (nada de cortes)
- [x] Voces distintas por personaje (Quindi aguda; Rosita, agente, Juana, Sofi, Mateo, Michi y cada visitante con su tono)
- [x] El globo sale del personaje que habla y dice exactamente lo mismo
- [x] Quindi sin boca: habla con el pico
- [x] Acabado 3D: degradados con volumen, ojos con iris y brillos, brillo especular, extremidades con volumen, luz cálida y viñeta
- [x] Una actividad por día; "Modo prueba" del adulto (y "Simular día siguiente") permite varias
- [x] Al querer otra: "Ya usamos mucho la pantalla hoy. ¿Quieres salir a jugar?" + pausa activa antes de otra (modo prueba)
- [x] Pausa activa con música después de cada actividad, con guía: "¿Lo estás haciendo?", "¡Más fuerte!", "¡Repítelo!"
- [x] Retos para casa con paso a paso ilustrado (`js/arte/pasos.js`), leídos por Quindi uno por uno
- [x] Música andina de fondo (pueblo, actividad, noche) que baja sola cuando alguien habla
- [x] Doña Rosita nombra cada cosa; Mama Juana nombra los residuos; el agente dirige el semáforo; Sofi y Mateo dialogan; Michi guía la respiración
- [x] Frases finales: "¡Wow, ya sabemos ahorrar!", etc.

## Fase 1 — Base y arte del pueblito
- [x] docs/PLAN.md y estructura
- [x] progreso.js (localStorage con try/catch)
- [x] dia.js (días, visitante, plantita, límite diario, noche, simular día)
- [x] audio.js (Web Audio sintetizado)
- [x] voz.js (reglas de voz, subtítulos, cancelar, máx. 2 frases)
- [x] particulas.js (canvas, máx. 60)
- [x] escenario.js (cielo con ciclo, montañas en capas, volcán, parallax, grano, filtros)
- [x] casas.js (5 ubicaciones con estado dormido/despierto y ola de color)
- [x] personajes.js (Quindi con 5 estados, amigos con 4 expresiones)
- [x] Pantalla de entrada, barra superior, Rincón del adulto

## Fase 2 a 6 — Actividades
- [x] Tiendita del Ahorro + despertar + retos
- [x] Cruce Seguro + despertar + retos
- [x] Huerto de la Minga + despertar + Mi plantita
- [x] Plaza de los Valores + despertar + retos
- [x] Casita de las Emociones + despertar + retos
- [x] 3 variantes diarias por actividad

## Fase 7 — Vida diaria
- [x] Calentamiento, pausa activa, baile
- [x] 14 visitantes con llegadas animadas y accesorios en la 2.ª ronda
- [x] Retos cumplidos aparecen en el pueblito
- [x] Ritual de cierre (atardecer → noche) y pueblito de noche

## Fase 8 — Fiesta y pulido
- [x] Fiesta del Pueblito (5 partes y cada 7 días)
- [x] prefers-reduced-motion, modo tarde, responsive (celular con desplazamiento)
- [x] Revisión de criterios 3.7 y 13
