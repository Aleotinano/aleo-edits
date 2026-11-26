# Aleo Edits

Portfolio de Aleo, editor de video corto. Astro + Tailwind 4, sitio estático.

```bash
npm install
npm run dev     # http://localhost:4321 (muestra en gris lo que falta cargar)
npm run build   # dist/
```

Todo el contenido (textos, videos, números) está en `src/content/site.ts`. Los videos van en
`public/videos/` (mp4 vertical 720p, menos de 3 MB, con portada .webp). En producción solo se ve lo
que tiene video; en `npm run dev` lo que falta aparece marcado "Falta el video".

Deploy: Vercel, con `npm run build` y la carpeta `dist/`.
