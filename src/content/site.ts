// Todo el texto, los videos y los números del portfolio, en un solo lugar.
// Regla: nada inventado. En producción solo se ve lo que tiene video o dato real; en desarrollo
// (npm run dev) lo que falta aparece como tarjeta gris con "Falta", así se ve qué queda por cargar.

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
  /** mp4 vertical 9:16 en public/videos/ (720p, menos de 5 MB). */
  src?: string;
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
  url: "https://aleoedits.com", // TODO: el dominio, o la URL de Vercel mientras tanto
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

export const hero = {
  eyebrow: "Editor de video corto · TikTok · Reels · Shorts",
  // Sin eslogan (docs/MARCA.md, voz): dice qué hago y para quién.
  title: "Edito Reels, TikToks y Shorts para",
  highlight: "marcas y creadores.",
  lead: "Me mandás lo que grabaste y te lo devuelvo listo para publicar: cortes, gancho, subtítulos, animaciones y sonido. El primero es de prueba y gratis.",
  cta: "Escribime por WhatsApp",
  ctaWork: "Ver trabajos",
  // El showreel: lo mejor de todo en 30 a 45 s, vertical 9:16. TODO: mp4 + poster en public/videos/.
  showreel: { title: "Showreel", src: "", poster: "" } as WorkItem,
};

// La grilla de Trabajos, con filtros por técnica. Los 4 reels por técnica van sobre el mismo crudo,
// así se comparan. TODO: cargar src y poster de cada uno.
export const work: WorkItem[] = [
  { title: "Tipografía", tags: ["Tipografía"], text: "Títulos y textos animados, distintas fuentes y combinaciones." },
  { title: "Cámara", tags: ["Cámara"], text: "Zooms, reencuadres y movimientos de cámara en edición." },
  { title: "Subtítulos", tags: ["Subtítulos"], text: "Estilos de subtítulos, animaciones y palabras destacadas." },
  { title: "Motion graphics", tags: ["Motion"], text: "Íconos de redes, botones de seguir, plantillas y gráficos." },
  // Lean dio permiso para mostrar su trabajo (2026-11-28).
  {
    title: "Tier list de carbohidratos",
    client: "Lean",
    tags: ["Clientes", "Motion", "Subtítulos"],
    text: "Fitness: tier list con la comida animada en After Effects y subtítulos palabra por palabra.",
    src: "/videos/lean-tier-list-carbo.mp4",
    poster: "/videos/lean-tier-list-carbo.webp",
  },
  // TODO: el video 01 de Lean (comparaciones de comida), cuando esté exportado.
  { title: "Comparaciones de comida", client: "Lean", tags: ["Clientes", "Motion"], text: "Fitness: animaciones de comida en After Effects." },
  // TODO: link al video de "Filosofía de un Bhikkhu".
  { title: "Karma", client: "Filosofía de un Bhikkhu", tags: ["Clientes", "Subtítulos"], text: "Historia narrada con b-roll, voz y subtítulos." },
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
  eyebrow: "Caso real · TikTok y YouTube",
  title: "De cero a 222 mil visitas en menos de un mes",
  lead: "Dos cuentas nuevas, una en TikTok y otra en YouTube Shorts, en sus primeras semanas con videos editados por mí. Sin seguidores al empezar.",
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

// Antes y después: el crudo y el editado del mismo video. TODO: uno de Lean o de los reels por
// técnica. Sin pares, la sección no aparece.
export const beforeAfter: { title: string; before: WorkItem; after: WorkItem }[] = [];

// Sobre mí. Foto cuadrada en public/ (.webp, 600 px); sin foto se ve la inicial.
export const about = {
  name: "Aleo",
  role: "Editor de video corto",
  photo: "/aleo.webp",
  paragraphs: [
    "Soy Aleo y edito videos cortos para TikTok, Reels y Shorts. Edito en Premiere y animo en After Effects: los cortes, el gancho, los subtítulos y los gráficos.",
    "Me gusta combinar la edición con la programación: automatizo lo repetitivo para que el tiempo vaya a lo que se ve.",
    "Trabajás directo conmigo: el que te responde es el que edita tu video.",
  ],
};

export const process = [
  { title: "Me escribís", text: "Por WhatsApp me contás qué publicás y cuántos videos querés por mes." },
  { title: "Video de prueba", text: "Edito uno gratis con tu material, así ves cómo trabajo antes de decidir." },
  { title: "Material por Drive", text: "Subís lo que grabaste a una carpeta compartida y te entrego el video en 1 día. Si es simple, en horas." },
  { title: "Cambios", text: "2 rondas de cambios incluidas. Si es un error mío, como una palabra mal escrita, lo corrijo siempre, sin contar." },
];

// Precios en pesos, con el estimado en dólares (docs/MARCA.md §9; dólar de referencia ~$1.600).
// Van solo en la web: ni en la bio ni en historias. from vacío = no se muestran.
export const pricing = {
  from: "$18.000",
  unit: "por video",
  tiers: [
    { name: "Video suelto", detail: "o menos de 20 por mes", price: "$24.000", usd: "≈ USD 15", total: "" },
    { name: "Tanda de 20", detail: "5 por semana", price: "$20.000", usd: "≈ USD 12,5", total: "$400.000 por mes" },
    { name: "Tanda de 30", detail: "1 por día", price: "$18.000", usd: "≈ USD 11", total: "$540.000 por mes" },
  ],
  includes: "Cortes, gancho, subtítulos, animaciones, efectos de sonido, 2 rondas de cambios y entrega en 1 día.",
  note: "Videos solo de motion graphics o pedidos fuera de lo incluido se cotizan aparte. Sin permanencia.",
};

export const contact = {
  title: "Contame qué publicás",
  lead: "Te respondo por WhatsApp con una propuesta y los tiempos. El primer video de prueba es gratis.",
};

// Cada sección aparece en el menú solo cuando tiene contenido real.
export const nav = [
  ...(work.some(isReady) || isDev ? [{ href: "#trabajos", label: "Trabajos" }] : []),
  ...(results.metrics.some((m) => m.value) ? [{ href: "#resultados", label: "Resultados" }] : []),
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#como-trabajo", label: "Cómo trabajo" },
];
