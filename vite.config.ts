import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  server: {
    port: 60004,
    strictPort: true,
  },
  preview: {
    port: 60004,
    strictPort: true,
  },
});
