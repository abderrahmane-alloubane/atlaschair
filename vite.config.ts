import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

// Relative asset paths so the build works at /<repo-name>/ on GitHub Pages.
export default defineConfig({
  base: "./",
  plugins: [vue(), tailwindcss()],
});
