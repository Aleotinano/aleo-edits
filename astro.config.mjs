import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://aleo-edits-abm8.vercel.app", // el mismo que site.url en src/content/site.ts
  vite: { plugins: [tailwindcss()] },
});
