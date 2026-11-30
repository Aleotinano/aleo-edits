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
  (`--color-youtube`) solo en su pestaña del gráfico. Nada de bloques de color.
- **Tipografía:** Geist 400 y 500, nada de 800. Los títulos de sección son chicos (16 px, 500) y
  en tinta gris: ordenan, no gritan. Geist Mono 500 solo para números (métricas, timecodes).
  *Cambia `MARCA.md` §4 para la web: los posts y las historias siguen con 800.*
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
   aparece una línea fina abajo. En PC no es fijo.
2. **Intro (2 párrafos):** qué hago y para quién, trabajo directo y primer video gratis; el botón
   «Escribime por WhatsApp» y «Ver trabajos». Debajo, la prueba: «Trabajé con <clientes con video>
   · <222 mil visitas> en el primer mes de dos cuentas nuevas» (los clientes salen de `work`).
3. **Trabajos:** grilla de videos verticales (3 columnas en PC, 2 en el celular), con título,
   cliente y una línea. La bajada nombra los rubros (salen del `text` de cada trabajo). En PC el
   video arranca al pasar el mouse; en el celular, el que cruza el centro.
4. **Un video por dentro:** el video limpio y al lado el chip de la técnica actual con el tiempo,
   la barra cortada en tramos, la leyenda de técnicas y la descripción (en el celular, se abre con
   el chip).
5. **Resultados:** título con el número, el caso en texto (TikTok y YouTube Shorts resaltados con
   «:») y el gráfico con una pestaña por plataforma.
6. **Cómo trabajo:** los 4 pasos como lista numerada de texto.
7. **Qué incluye cada video** (2026-11-30, reemplaza a la tabla de precios): lista con tilde. Sin
   precios en la web.
8. **Cierre:** «Contame qué publicás», de qué depende el precio, el botón de WhatsApp y «O mirá lo
   que subo:» con las redes y sus usuarios.
9. **Pie:** solo «© año Aleo Edits».

La imagen para compartir es `public/og.png` (1200×630); se rehace con `scripts/og.html`.

## Pendiente (necesita datos de Aleo)

- **Preguntas frecuentes** antes del cierre: qué mandar, cuánto tarda, cómo se paga y si trabaja
  con cuentas de otros países.
- **Testimonios**: 1 o 2 frases reales de clientes, debajo de Resultados.

## Fuera de esta versión

- «Otros servicios» (ver `MARCA.md` §1).
- Showreel y antes/después: aparecen solos cuando haya material.

## Verificación

`npx astro check` y `npm run build`; preview en el puerto 4323 a 1280 px y a 375 px: nada
desborda, el encabezado es fijo solo en el celular y los 6 videos se reproducen.
