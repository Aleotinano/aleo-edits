# Un video por dentro — cómo cargar un video

La sección debajo del inicio muestra un video con su línea de tiempo de Premiere. Cada pista se puede
apagar; las que tienen variante (Tabla, Comida, Textos, Sonido) también desaparecen del video.

## 1. La línea de tiempo

En Premiere: Archivo › Exportar › Final Cut Pro XML de la secuencia final, y la transcripción (.json).

```
python -I scripts/timeline_premiere.py <secuencia.xml> <transcripcion.json> src/content/breakdowns/<nombre>.json
```

Lo que Premiere no exporta (cuándo cae cada comida, el blanco y negro, el título) va a mano en
`EXTRA`, arriba del script. Las notas que se leen abajo van en `breakdown.notes` (`src/content/site.ts`).

## 2. Las variantes del video (para apagar pistas en el video)

Desde la secuencia final, **8 exportaciones** de la secuencia entera, en ProRes 422 (la resolución no
importa: el script las baja a 720p), **siempre con los efectos de sonido muteados** (A3, A4 y A5
apagadas; solo la voz). En cada una se prenden o apagan los ojos de estas pistas:

| Archivo | Tabla (V2) | Comida (V3 y V5) | Textos (subtítulos y título) |
|---|---|---|---|
| `t1c1x1.mov` | sí | sí | sí |
| `t1c1x0.mov` | sí | sí | no |
| `t1c0x1.mov` | sí | no | sí |
| `t1c0x0.mov` | sí | no | no |
| `t0c1x1.mov` | no | sí | sí |
| `t0c1x0.mov` | no | sí | no |
| `t0c0x1.mov` | no | no | sí |
| `t0c0x0.mov` | no | no | no |

Y **`efectos.wav`**: solo el audio, con A1 y A2 muteadas (solo los efectos de sonido).

Todo en una carpeta, y:

```
python -I scripts/variantes_video.py <carpeta> public/videos/<nombre>
```

Arma 16 mp4 (las 8 con y sin efectos de sonido) y `poster.webp`. Después, en `site.ts`,
`breakdown.variants.dir = "/videos/<nombre>"`.

Lo que no se apaga en el video (Cámara, Efectos) se apaga solo en la línea de tiempo.
