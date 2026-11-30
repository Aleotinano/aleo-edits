"""Arma la línea de tiempo de la sección "Por dentro de un video" desde Premiere.

Lee el XML de la secuencia final (Archivo > Exportar > Final Cut Pro XML) y la transcripción de
Premiere (.json) y escribe un .json con las pistas que dibuja `EditBreakdown.astro`.

Lo que sale del XML: los cortes y zooms de la cámara (clips de la secuencia anidada y "Basic
Motion"), la tabla, la transición (clips "Graphic") y los efectos de sonido (pistas de audio desde
la 3). De la transcripción: una palabra por clip en Subtítulos (sin el texto), ya pasada al tiempo de la secuencia
final. Lo que Premiere no exporta (el blanco y negro, cuándo cae cada comida a su fila, el título)
va a mano en EXTRA, abajo.

Uso (desde la raíz de aleo-edits):
    python -I scripts/timeline_premiere.py <secuencia.xml> <transcripcion.json> src/content/breakdowns/<nombre>.json
"""

import json
import sys
import xml.etree.ElementTree as ET

FPS = 60

# Lo que el XML no trae, en segundos de la secuencia final. Video 02 de Lean (tier list, parte 1).
EXTRA = {
    "title": [{"start": 0.0, "end": 0.98, "label": "TIER LIST"}, {"start": 0.0, "end": 3.3, "label": "PARTE 1"}],
    # Cada comida entra grande cuando la nombra y cae a su fila al decir el tier.
    "food": [
        {"start": 4.33, "end": 5.9, "label": "Banana → S"},
        {"start": 10.45, "end": 12.0, "label": "Dulce de leche → A"},
        {"start": 19.78, "end": 22.0, "label": "Lentejas → D"},
        {"start": 30.9, "end": 33.0, "label": "Fideos → C"},
    ],
    "fx": [{"start": 30.12, "end": 30.82, "label": "Blanco y negro"}],
}

def sec(frames: float) -> float:
    return round(frames / FPS, 3)


def clips(track):
    for c in track.findall("clipitem"):
        yield c, int(c.findtext("start")), int(c.findtext("end")), int(c.findtext("in")), int(c.findtext("out"))


def main(xml_path: str, transcript_path: str, out_path: str) -> None:
    root = ET.parse(xml_path).getroot()
    seqs = {}
    for s in root.iter("sequence"):
        if s.find("media") is not None and s.findtext("name") not in seqs:
            seqs[s.findtext("name")] = s
    final = root.find("sequence")
    duration = int(final.findtext("duration"))
    vtracks = final.find("media/video").findall("track")
    atracks = final.find("media/audio").findall("track")

    # La cámara: la pista con la secuencia anidada que tiene el video crudo adentro (Nested Sequence 01).
    cam_track = next(t for t in vtracks if any("Nested Sequence 01" in (c.findtext("name") or "") for c in t.findall("clipitem")))
    outer = list(clips(cam_track))
    inner = list(clips(seqs["Nested Sequence 01"].find("media/video").findall("track")[0]))

    def to_outer(nested_frame: float):
        for _, s, e, i, o in outer:
            if i <= nested_frame < o:
                return s + nested_frame - i
        return None

    def raw_to_outer(raw_frame: float):
        for _, s, e, i, o in inner:
            if i <= raw_frame < o:
                return to_outer(s + raw_frame - i)
        return None

    # Cortes: los bordes de los clips de afuera y los de adentro, pasados al tiempo final.
    edges = {0, duration}
    for _, s, e, _, _ in outer:
        edges |= {s, e}
    for _, s, e, _, _ in inner:
        for f in (s, e):
            t = to_outer(f)
            if t is not None:
                edges.add(round(t))
    zooms = [(s, e) for c, s, e, _, _ in outer if any(f.findtext("effect/name") == "Basic Motion" for f in c.findall("filter"))]
    edges = sorted(edges)
    camera = []
    for a, b in zip(edges, edges[1:]):
        if b - a < 6:  # menos de 0,1 s: un borde repetido
            continue
        zoom = any(s <= a and b <= e for s, e in zooms)
        camera.append({"start": sec(a), "end": sec(b), "label": "Zoom" if zoom else "", "accent": zoom})

    def merged(name_part: str):
        spans = sorted((s, e) for t in vtracks for c, s, e, _, _ in clips(t) if name_part in (c.findtext("name") or ""))
        out = []
        for s, e in spans:
            if out and s <= out[-1][1]:
                out[-1][1] = max(out[-1][1], e)
            else:
                out.append([s, e])
        return out

    table = [{"start": sec(s), "end": sec(e), "label": "Tabla S · A · B · C · D"} for s, e in merged("tabla")]
    fx = [{"start": sec(s), "end": sec(e), "label": "Transición"} for s, e in merged("Graphic")] + EXTRA["fx"]

    sound, seen = [], set()
    for t in atracks[2:]:
        for c, s, e, _, _ in clips(t):
            name = c.findtext("name") or ""
            if (s, name) in seen:
                continue
            seen.add((s, name))
            label = "Pop" if "Pop" in name else "Whoosh" if "Transition" in name else "Botones"
            sound.append({"start": sec(s), "end": sec(max(e, s + 6)), "label": label})
    sound.sort(key=lambda c: c["start"])

    words = []
    data = json.load(open(transcript_path, encoding="utf-8"))
    for seg in data["segments"]:
        for w in seg["words"]:
            # Si la palabra empieza en un tramo cortado, cuenta desde donde vuelve a verse.
            raw = w["start"] * FPS
            start = None
            for step in range(int(w["duration"] * FPS) + 1):
                start = raw_to_outer(raw + step)
                if start is not None:
                    break
            if start is None:
                continue
            # Sin texto: los subtítulos del video están corregidos a mano (voseo, "tier") y la
            # transcripción no los repite tal cual.
            words.append({"start": sec(start), "end": sec(start + max(w["duration"] * FPS, 6))})

    tracks = [
        {"id": "subs", "label": "Subtítulos", "clips": words},
        {"id": "title", "label": "Título", "clips": EXTRA["title"]},
        {"id": "food", "label": "Comida", "clips": EXTRA["food"]},
        {"id": "fx", "label": "Efectos", "clips": fx},
        {"id": "table", "label": "Tabla", "clips": table},
        {"id": "camera", "label": "Cámara", "clips": camera},
        {"id": "sound", "label": "Sonido", "clips": sound},
    ]
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump({"duration": sec(duration), "tracks": tracks}, f, ensure_ascii=False, indent=1)
    print(f"{out_path}: {sec(duration)} s, " + ", ".join(f"{t['label']} {len(t['clips'])}" for t in tracks))


if __name__ == "__main__":
    main(*sys.argv[1:4])
