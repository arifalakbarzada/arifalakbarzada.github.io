// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages (user site): https://arifalakbarzada.github.io
  site: "https://arifalakbarzada.github.io",
  trailingSlash: "ignore",
  vite: { plugins: [tailwindcss()] },
});
