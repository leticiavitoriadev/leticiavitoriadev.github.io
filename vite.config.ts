import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build`        → build padrão (pasta dist/, para Vercel, Netlify, GitHub Pages…)
// `npm run build:single` → um único index.html com tudo embutido (prévia/compartilhamento)
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [react(), tailwindcss(), ...(mode === "single" ? [viteSingleFile()] : [])],
  build: mode === "single" ? { outDir: "dist-single", assetsInlineLimit: 100_000_000 } : {},
}));
