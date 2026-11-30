# Web — diseño D «personal minimal» (spec)

Estado: **decidido** (2026-11-29, aplicado en la web; ajustado hasta el 2026-11-30). Reemplaza el
look de landing SaaS de la v1, que se notaba hecho por IA (etiqueta mono en mayúsculas sobre cada
título, palabra en azul, botones píldora, tarjeta con mini gráfico, WhatsApp flotante, fade al
hacer scroll).

**Referencia:** webs personales de diseñadores e ingenieros (rauno.me, paco.me). Una columna,
tono de carta, poco color; el trabajo habla.

## Reglas

- **Una columna** de ~832 px centrada, para el texto y para los videos.
- **Color:** fondo crema `#F2EFEA` y texto tinta `#161616`. El azul `#2F5BFF` va en los links
  (subrayado), la técnica activa del Video por dentro y la pestaña de TikTok; el rojo de YouTube
  (`--color-youtube`, `#D92F2A`: un poco más oscuro que el de YouTube para que la letra blanca de
  la pestaña llegue a 4,5:1) solo en su pestaña del gráfico. Nada de bloques de color.
- **Toques:** todo lo que se toca mide 44 px o más en el celular, salvo la leyenda del Video por
  dentro (40, con 8 de separación). Los links de texto y las pestañas ganan el alto con padding o
  con un área invisible, sin cambiar cómo se ven.
- **Tipografía:** Geist 400 y 500, nada de 800. Los títulos de sección son chicos (16 px, 500) y
  en tinta gris: ordenan, no gritan. Geist Mono 500 solo para números (métricas, timecodes).
  *Cambia `MARCA.md` §4 para la web: los posts y las historias siguen con 800.* Se carga solo el
  subconjunto latino de @fontsource (2026-11-30: con todos, el CSS cargaba 38 KB de fuentes en
  base64 que la página no usa; ahora pesa 26 KB, 6 KB comprimido).
- **Sin:** eyebrows, palabra resaltada, botones píldora, tarjetas con borde y fondo, botón flotante
  y fade de secciones. Los links son texto subrayado; los botones son tinta, rectangulares y con el
  ícono de WhatsApp.
- Íconos de redes: los logos oficiales (simple-icons, `SocialIcon.astro`) en tinta, a 20 px, igual
  que el ícono de WhatsApp de los botones.
- Separación entre secciones: `py-12` en el celular y `py-16` en PC, sin bordes a todo el ancho.
- **Ninguna cosa se repite a la vista:** las redes van arriba (íconos) y en el cierre (con usuario);
  hay un solo llamado al final.

## Orden de la página

1. **Encabezado:** foto + «Aleo» + «Editor de video · San Juan»; a la derecha, los íconos de
   Instagram, TikTok y YouTube y el botón «Escribime». En el celular queda **fijo arriba** (la
   página mide ~7 pantallas), sin los íconos y con el subtítulo «Editor de video»; al scrollear
   aparece una línea fina abajo. En PC no es fijo. El «Escribime» está siempre a la vista
   (se probó esconderlo mientras se veía otro botón de WhatsApp, pero el encabezado sin botón al
   cargar parecía un error); mide 44 px de alto y en el celular lleva menos aire a los costados,
   para que a 320 px entre «Editor de video» entero (2026-11-30).
2. **Intro (2 párrafos):** qué hago y para quién, trabajo directo y primer video gratis; el botón
   «Escribime por WhatsApp» y «Ver trabajos». Debajo, la prueba: «Trabajé con <clientes con video>»
   (salen de `work`). Sin el número de visitas (2026-11-30): solo y sin el caso, a algunos les puede
   parecer bajo; las 222 mil van en Resultados, con su contexto.
3. **Trabajos:** grilla de videos verticales (3 columnas en PC, 2 en el celular), con título,
   cliente (en su renglón, gris) y una línea. La bajada nombra los rubros (salen del `text` de
   cada trabajo, la palabra antes de «:»); debajo de cada video la línea va sin ese rubro. En PC el
   video arranca al pasar el mouse; en el celular, el que cruza el centro. En el celular la grilla
   es **escalonada** (2026-11-30): la columna derecha baja media tarjeta, así el centro cruza un
   video por vez y se turnan izquierda y derecha (con las columnas parejas los dos de una fila lo
   cruzaban juntos y solo sonaba el de la derecha: Lean nunca arrancaba). Si dos tocan el centro a
   la vez, sigue el que ya sonaba. La tarjeta reproduce una versión liviana (`preview`,
   `X-grid.mp4`: 432×768, sin audio, ~1–2 MB; la receta de ffmpeg está en `site.ts`) y el video en
   grande, el original con sonido: los 6 de la grilla pasaron de 24 MB a 8,4 MB.
4. **Un video por dentro:** el video limpio y al lado el chip de la técnica actual con el tiempo,
   la barra cortada en tramos, la leyenda de técnicas y la descripción. La descripción (el «por
   qué») se ve siempre, también en el celular, en una caja que mide lo que la más larga, así la
   leyenda no salta mientras corre el video; el chip es solo una etiqueta (2026-11-30). Todo se
   toca en 44 px: la barra se ve de 6 px pero es una zona de 44 y tocar un punto salta a ese
   momento (con el teclado es un slider: las flechas van de tramo en tramo); sobre el video, los
   botones de pausa y sonido (44 px); la leyenda, 40.
5. **Resultados:** título con el número, el caso en texto (TikTok y YouTube Shorts resaltados con
   «:») y el gráfico con una pestaña por plataforma. La escala (20 mil, 40 mil) va a la izquierda;
   la etiqueta del pico va a la derecha del punto si entra y, si no, arriba (2026-11-30: a 320 px
   la de YouTube se salía de la pantalla y en todos los anchos se pisaba con la escala).
6. **Cómo trabajo:** los 4 pasos como lista numerada de texto.
7. **Qué incluye cada video** (2026-11-30, reemplaza a la tabla de precios): grilla de 8 ítems
   (4 columnas en PC, 2 en el celular), cada uno con un ícono de línea azul (Lucide, en
   `FeatureIcon.astro`), el nombre y una línea que dice qué gana el cliente. Sin precios en la web.
8. **Cierre:** «Contame qué publicás», de qué depende el precio, el botón de WhatsApp y «O mirá lo
   que subo:» con las redes y sus usuarios.
9. **Pie:** solo «© año Aleo Edits».

La imagen para compartir es `public/og.png` (1200×630, ~245 KB: WhatsApp no muestra imágenes de
más de ~300 KB); se rehace con `scripts/og.html` (el comando está adentro). Dice «Trabajé con Lean,
Sra. Empanada y ProteAr», sin el número de visitas (2026-11-30), y lleva `og:image:width`,
`height`, `alt` y `og:site_name`. La foto del encabezado es `aleo-168.webp` (3 KB); el original de
600 px queda para esta imagen.

## Pendiente (necesita datos de Aleo)

- **Preguntas frecuentes** antes del cierre: qué mandar, cuánto tarda, cómo se paga y si trabaja
  con cuentas de otros países.
- **Testimonios**: 1 o 2 frases reales de clientes, debajo de Resultados.

## Fuera de esta versión

- «Otros servicios» (ver `MARCA.md` §1).
- Showreel y antes/después: aparecen solos cuando haya material.

## Verificación

`npx astro check` y `npm run build`; preview en el puerto 4323 a 1280 px y a 320, 375 y 430 px:
nada desborda (tampoco con la pestaña YouTube Shorts abierta), el encabezado es fijo solo en el
celular, los 6 videos se reproducen (en el celular, de a uno y en orden al bajar) y los controles
del Video por dentro se tocan en 44 px o más.
