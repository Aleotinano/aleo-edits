"""Arma las variantes del video de "Un video por dentro", una por cada combinación de pistas.

En la web, apagar una pista (Tabla, Comida, Textos, Sonido) cambia el video por la variante sin esa
pista, en el mismo segundo. Las variantes salen de Premiere, exportando la secuencia con los ojos de
las pistas prendidos o apagados; este script las pasa a mp4 720p livianos y les suma el sonido.

Entrada: una carpeta con
    t1c1x1.mov  …  t0c0x0.mov   8 exportaciones de la secuencia entera, SOLO con la voz
                               (pistas de efectos de sonido muteadas). Cada letra es una pista y
                               1 = prendida, 0 = apagada: t = tabla, c = comida (las dos pistas de
                               comida), x = textos (título y subtítulos).
    efectos.wav                solo los efectos de sonido, la secuencia entera (opcional).

Salida: <carpeta>/t1c1x1s1.mp4 … (s = efectos de sonido; sin efectos.wav, solo s1 con la voz) y
poster.webp (de t1c1x1).

Uso (desde la raíz de aleo-edits):
    python -I scripts/variantes_video.py <carpeta de exportaciones> public/videos/<nombre>
"""

import itertools
import os
import subprocess
import sys

# 720p vertical, 30 fps y un cuadro clave cada medio segundo: al cambiar de variante el video salta
# al mismo segundo, y con cuadros clave seguidos ese salto es instantáneo.
VIDEO = ["-vf", "scale=720:1280:flags=lanczos,fps=30", "-c:v", "libx264", "-crf", "26", "-preset", "slow",
         "-pix_fmt", "yuv420p", "-g", "15", "-movflags", "+faststart"]
AUDIO = ["-c:a", "aac", "-b:a", "128k"]


def run(args: list[str]) -> None:
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def main(src: str, out: str) -> None:
    os.makedirs(out, exist_ok=True)
    sfx = os.path.join(src, "efectos.wav")
    has_sfx = os.path.exists(sfx)
    for t, c, x in itertools.product("10", repeat=3):
        name = f"t{t}c{c}x{x}"
        mov = os.path.join(src, f"{name}.mov")
        if not os.path.exists(mov):
            sys.exit(f"Falta {mov}")
        for s in ("1", "0") if has_sfx else ("1",):
            dest = os.path.join(out, f"{name}s{s}.mp4")
            if s == "1" and has_sfx:
                # Voz y efectos juntos, sin bajar el volumen de ninguno (normalize=0).
                run(["-i", mov, "-i", sfx, "-filter_complex", "[0:a][1:a]amix=inputs=2:duration=first:normalize=0[a]",
                     "-map", "0:v", "-map", "[a]", *VIDEO, *AUDIO, dest])
            else:
                run(["-i", mov, *VIDEO, *AUDIO, dest])
            print(dest, f"{os.path.getsize(dest) / 1e6:.1f} MB")
    run(["-ss", "1", "-i", os.path.join(out, f"t1c1x1s1.mp4"), "-frames:v", "1", "-vf", "scale=540:-1",
         os.path.join(out, "poster.webp")])
    print("Listo. En site.ts: breakdown.variants.dir =", "/" + os.path.relpath(out, "public").replace(os.sep, "/"),
          "" if has_sfx else "(sin efectos.wav: sacá 'sound' de variants.keys)")


if __name__ == "__main__":
    main(*sys.argv[1:3])
