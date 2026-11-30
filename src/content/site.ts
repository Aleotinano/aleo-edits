// Todo el texto, los videos y los números del portfolio, en un solo lugar.
// Regla: nada inventado. En producción solo se ve lo que tiene video o dato real; en desarrollo
// (npm run dev) lo que falta aparece como tarjeta gris con "Falta", así se ve qué queda por cargar.

import leanTierList from "./breakdowns/lean-tier-list.json";
import type { FeatureIconName } from "../components/FeatureIcon.astro";

export type Tag = "Tipografía" | "Cámara" | "Subtítulos" | "Motion" | "Clientes";

export type WorkItem = {
  title: string;
  /** Vacío = sin marca (si todavía no se puede nombrar al cliente). */
  client?: string;
  /** Filtros de la grilla de Trabajos. */
  tags?: Tag[];
  /** Una línea debajo de la tarjeta: qué muestra el video. */
  text?: string;
  views?: string;
  /** mp4 vertical 9:16 en public/videos/ (720p, menos de 5 MB). Es el que se ve en grande y con sonido. */
  src?: string;
  /** La versión para la tarjeta de la grilla: 432×768, 30 fps, sin audio, CRF 31 (~1–2 MB; la tarjeta
   *  mide ~165 px de ancho en el celular). Se hace con ffmpeg:
   *  `ffmpeg -i X.mp4 -an -vf "scale=432:768,fps=30" -c:v libx264 -preset slow -crf 31 -pix_fmt yuv420p -movflags +faststart X-grid.mp4`.
   *  Sin preview, la tarjeta usa `src`. */
  preview?: string;
  /** Portada .webp en public/videos/. */
  poster?: string;
  link?: string;
  /** Cuánta gente lo mira hasta el final ("68 %"); vacío no se muestra. */
  retention?: string;
};

export const isDev = import.meta.env.DEV;
/** Un trabajo se publica solo cuando tiene video (o al menos portada y link a la red). */
export const isReady = (w: WorkItem) => Boolean(w.src || (w.poster && w.link));

export const site = {
  name: "Aleo Edits",
  handle: "aleo.edits",
  url: "https://aleo-edits-abm8.vercel.app", // TODO: el dominio propio, cuando lo compre
  description: "Editor de video corto. Edito TikToks, Reels y Shorts para marcas y creadores.",
  // Con código de país y sin signos: +54 9 264 615-8273.
  whatsapp: "5492646158273",
  whatsappMessage: "Hola Aleo, vi tu portfolio y quiero saber más sobre la edición de videos.",
  email: "", // TODO
  // En YouTube el identificador es @aleo_edits (aleo.edits estaba tomado). Vacías no se muestran.
  instagram: "https://www.instagram.com/aleo.edits/",
  tiktok: "https://www.tiktok.com/@aleo.edits",
  youtube: "https://www.youtube.com/@aleo_edits",
};

// Las redes, en el orden en que se muestran: íconos en el encabezado, ícono + usuario bajo la intro
// y texto en el pie. Las vacías no aparecen.
export const social = ([
  { href: site.instagram, label: "Instagram", handle: "@aleo.edits" },
  { href: site.tiktok, label: "TikTok", handle: "@aleo.edits" },
  { href: site.youtube, label: "YouTube", handle: "@aleo_edits" },
] as const).filter((s) => s.href);

// La intro del diseño D (docs/WEB_DISENO.md): tono de carta, en primera persona. Reemplaza al
// título grande y a la sección Sobre mí. El dato de Resultados va dentro del texto.
export const intro = {
  name: "Aleo",
  role: "Editor de video · San Juan",
  // 168 px (3 KB): se ve a 44 px en el celular y 56 en PC. El original de 600 px (aleo.webp) queda
  // para la imagen para compartir (scripts/og.html).
  photo: "/aleo-168.webp",
  paragraphs: [
    // Corta: el caso de las 222 mil visitas tiene su detalle en Resultados.
    "Edito Reels, TikToks y Shorts para marcas y creadores. Me mandás lo que grabaste y te lo devuelvo listo para publicar.",
    "El primer video es gratis, para que veas cómo trabajo.",
  ],
  cta: "Escribime por WhatsApp",
  ctaWork: "Ver trabajos",
  // Debajo, la prueba (Hero.astro): "Trabajé con <clientes con video>"; los clientes salen de
  // `work`, no se escriben acá. Sin el número de visitas (2026-11-30): solo, sin el caso, a
  // algunos les puede parecer bajo; va en Resultados, con su contexto.
};

export const hero = {
  // El showreel: lo mejor de todo en 30 a 45 s, vertical 9:16. TODO: mp4 + poster en public/videos/.
  showreel: { title: "Showreel", src: "", poster: "" } as WorkItem,
};

// La grilla de Trabajos: solo videos reales. Los que faltan (reels por técnica, el 01 de Lean,
// el Karma del Bhikkhu) se agregan acá cuando estén exportados, con src y poster.
export const work: WorkItem[] = [
  // Lean dio permiso para mostrar su trabajo (2026-11-28).
  {
    title: "Tier list de carbohidratos",
    client: "Lean",
    tags: ["Clientes", "Motion", "Subtítulos"],
    text: "Fitness: tier list con la comida animada en After Effects y subtítulos palabra por palabra.",
    src: "/videos/lean-tier-list-carbo.mp4",
    preview: "/videos/lean-tier-list-carbo-grid.mp4",
    poster: "/videos/lean-tier-list-carbo.webp",
  },
  // Sra. Empanada (Río Cuarto) y ProteAr dieron el OK para mostrar su contenido (2026-11-29).
  {
    title: "Respondiendo a los haters",
    client: "Sra. Empanada",
    tags: ["Clientes", "Subtítulos"],
    text: "Gastronomía: el equipo del local lee comentarios en cámara, con cada comentario en pantalla.",
    src: "/videos/sra-empanada-comentarios.mp4",
    preview: "/videos/sra-empanada-comentarios-grid.mp4",
    poster: "/videos/sra-empanada-comentarios.webp",
  },
  {
    title: "Sketch en el local",
    client: "Sra. Empanada",
    tags: ["Clientes", "Subtítulos"],
    text: "Gastronomía: humor actuado en el local, con subtítulos y cortes al ritmo del chiste.",
    src: "/videos/sra-empanada-sketch.mp4",
    preview: "/videos/sra-empanada-sketch-grid.mp4",
    poster: "/videos/sra-empanada-sketch.webp",
  },
  {
    title: "Cómo vender online",
    client: "ProteAr",
    tags: ["Clientes", "Tipografía", "Subtítulos"],
    text: "Suplementos: el dueño habla a cámara en varias locaciones, con título de gancho e imágenes de apoyo.",
    src: "/videos/protear-vender-online.mp4",
    preview: "/videos/protear-vender-online-grid.mp4",
    poster: "/videos/protear-vender-online.webp",
  },
  {
    title: "Reseñas de clientes",
    client: "Sra. Empanada",
    tags: ["Clientes", "Motion"],
    text: "Gastronomía: reseñas reales de Google en pantalla, sobre planos de las empanadas.",
    src: "/videos/sra-empanada-resenas.mp4",
    preview: "/videos/sra-empanada-resenas-grid.mp4",
    poster: "/videos/sra-empanada-resenas.webp",
  },
  {
    title: "El producto, con humor",
    client: "ProteAr",
    tags: ["Clientes", "Subtítulos"],
    text: "Suplementos: el producto a cámara, con un recorte de película para el remate.",
    src: "/videos/protear-sin-grasas.mp4",
    preview: "/videos/protear-sin-grasas-grid.mp4",
    poster: "/videos/protear-sin-grasas.webp",
  },
];

// Resultados reales: dos cuentas nuevas de una multicuenta (las dos arrancaron de cero), una en
// TikTok y otra en YouTube Shorts, en su primer mes con mis videos. No se nombra la marca ni a quien
// sale en los videos.
// - TikTok: del 28/10 al 22/11/2026 (26 días), 153.445 visitas, 3.260 me gusta, 164 compartidos.
//   Fuente: el CSV "Overview" de TikTok. El 92 % de Para ti es del panel (60 días).
// - YouTube: primer video el 8/11; 68.544 visitas hasta el 22/11 (68.989 al 25/11), 53 suscriptores,
//   350 horas de reproducción. El Short más visto, 42.500. Fuente: CSV de YouTube Studio.
// Total del gráfico (20/10 al 22/11): 222.101 visitas.
export const results = {
  title: "De 0 a 222 mil visitas en menos de un mes",
  // El detalle del caso, con los datos de los CSV de arriba. Sin nombrar la marca. Números en
  // cifras ("0", "2"), no en letras. Cada plataforma va con su nombre resaltado y dos puntos.
  intro: "Una marca abrió 2 cuentas desde 0 y yo edité sus primeros videos. Estos fueron los resultados:",
  details: [
    {
      label: "TikTok",
      text: "en 26 días, 153 mil visitas, 3.260 me gusta y 164 compartidos. El 92 % llegó por Para ti: gente que no seguía la cuenta y se la mostró el algoritmo.",
    },
    {
      label: "YouTube Shorts",
      text: "en 18 días desde el primer video, 69 mil visitas, 53 suscriptores y 350 horas de reproducción. El Short más visto pasó las 42 mil visitas.",
    },
  ],
  metrics: [
    { value: "222 mil", label: "visitas en el primer mes" },
    { value: "153 mil", label: "en TikTok, el 92 % por Para ti" },
    { value: "69 mil", label: "en YouTube Shorts" },
    { value: "42 mil", label: "visitas en un solo Short" },
  ],
  chart: {
    start: "2026-10-20",
    note: "Visitas por día",
    series: [
      {
        label: "TikTok",
        views: [
          21, 13, 15, 11, 12, 15, 11, 14, 3872, 6631, 1965, 10094, 9623, 10908, 19012, 31635, 23173, 7108,
          3142, 5660, 3749, 4772, 2962, 1567, 756, 1797, 886, 780, 654, 545, 378, 328, 463, 985,
        ],
      },
      {
        label: "YouTube Shorts",
        views: [
          0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2903, 7245, 5961, 9069, 18953, 9035, 9110,
          3674, 683, 132, 56, 48, 409, 496, 770,
        ],
      },
    ],
  },
};

// Un video por dentro: el video de Lean y al lado la lista de momentos (2026-11-29: reemplaza a la
// línea de tiempo de Premiere con pistas, que no se leía y no combinaba con la página). Las notas
// las escribo a mano, en segundos del video final; `idle` va arriba de la lista ("En todo el
// video"). La duración sale del JSON que arma scripts/timeline_premiere.py; `track` ya no se usa en
// la web, queda por si vuelve la línea de tiempo.
export type BreakdownNote = { start: number; end: number; label: string; text: string; track: string };
export const breakdown = {
  eyebrow: "Un video por dentro",
  lead: "El video de Lean, momento a momento: qué técnica va en cada parte y por qué. Tocá una técnica para ir a la próxima vez que aparece.",
  video: { title: "Tier list de carbohidratos", client: "Lean", src: "/videos/lean-tier-list-carbo.mp4", poster: "/videos/lean-tier-list-carbo.webp" } as WorkItem,
  duration: leanTierList.duration,
  idle: {
    label: "Subtítulos",
    text: "Palabra por palabra, a la altura de la gorra, con la palabra clave en amarillo. La tabla queda detrás de Lean todo el video.",
    track: "subs",
  },
  notes: [
    { start: 0, end: 3.17, label: "Gancho", track: "title", text: "Título, placa «Parte 1» y sonido en los primeros 3 segundos, para que no se pase de largo." },
    { start: 3.17, end: 3.67, label: "Transición", track: "fx", text: "Un desenfoque con whoosh separa el gancho del resto del video." },
    { start: 4.33, end: 6.5, label: "Comida animada", track: "food", text: "Cada comida entra grande cuando la nombra y cae a su fila con un pop. La animé con un script propio: para las partes 2 y 3 solo cambio los datos." },
    { start: 10.45, end: 12.05, label: "Comida animada", track: "food", text: "El dulce de leche entra, y cuando dice «tier A» cae a su fila." },
    { start: 12.05, end: 16.3, label: "Zoom", track: "camera", text: "Un zoom cambia el plano sin cortar la frase y mantiene el ritmo." },
    { start: 19.78, end: 22.3, label: "Comida animada", track: "food", text: "Las lentejas van al último de la tabla, a la fila D." },
    { start: 22.3, end: 28.5, label: "Zoom", track: "camera", text: "Otro zoom mientras explica, para que el plano no quede quieto." },
    { start: 30.12, end: 30.82, label: "Blanco y negro", track: "fx", text: "«No van»: blanco y negro para remarcar lo que no conviene." },
    { start: 30.9, end: 33.5, label: "Comida animada", track: "food", text: "Los fideos entran y caen a la fila C." },
  ] as BreakdownNote[],
};

// Antes y después: el crudo y el editado del mismo video. TODO: uno de Lean o de los reels por
// técnica. Sin pares, la sección no aparece.
export const beforeAfter: { title: string; before: WorkItem; after: WorkItem }[] = [];

export const process = [
  { title: "Me escribís", text: "Por WhatsApp me contás qué publicás y cuántos videos querés por mes." },
  { title: "Video de prueba", text: "Edito uno gratis con tu material, así ves cómo trabajo antes de decidir." },
  { title: "Material por Drive", text: "Subís lo que grabaste a una carpeta compartida de Drive." },
  { title: "Cambios", text: "Si querés ajustar algo, me decís y lo cambio. Si es un error mío, como una palabra mal escrita, lo corrijo siempre." },
];

// Qué incluye cada video: ícono (FeatureIcon.astro), nombre y una línea que dice qué gana el
// cliente, no qué técnica uso. Desde el 2026-11-30 la web no muestra precios: se cotiza por
// WhatsApp según la cantidad y lo que lleva cada video (la tabla de referencia sigue en
// docs/MARCA.md §9).
export const offer = {
  includes: [
    { icon: "scissors", title: "Cortes", text: "Quito silencios y repeticiones." },
    { icon: "zap", title: "Gancho", text: "Los primeros segundos, para que no pasen de largo." },
    { icon: "captions", title: "Subtítulos", text: "Palabra por palabra, sin errores de ortografía." },
    { icon: "sparkles", title: "Animaciones", text: "Textos, íconos y gráficos." },
    { icon: "music", title: "Sonido", text: "Efectos y música." },
    // Sugerencias, no guiones escritos (2026-11-30: reemplaza a "2 rondas de cambios").
    { icon: "lightbulb", title: "Ideas para grabar", text: "Miro tu nicho y te sugiero temas y ganchos." },
    { icon: "clock", title: "Entrega en 1 día", text: "Si es simple, en horas." },
    { icon: "gift", title: "Primer video gratis", text: "Para que veas cómo trabajo." },
  ] as { icon: FeatureIconName; title: string; text: string }[],
};

export const contact = {
  title: "Contame qué publicás",
  // Sin precios en la web: el cierre explica de qué depende y lleva al único botón del final.
  lead: "El precio depende de cuántos videos necesitás por mes y de qué lleva cada uno. Escribime y te paso una propuesta con los tiempos.",
};
