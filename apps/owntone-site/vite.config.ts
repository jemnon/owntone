import { fileURLToPath, URL } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // The TanStack Router plugin must come before the React plugin. The Cloudflare plugin
  // reads cloudflare.config.ts and runs worker/index.ts in the Workers runtime in dev,
  // preview and build.
  plugins: [tanstackRouter({ target: "react", autoCodeSplitting: true }), react(), cloudflare()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
});
