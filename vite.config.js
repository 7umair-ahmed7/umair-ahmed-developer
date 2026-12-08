import path from "node:path";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from 'nitro/vite';
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  server: { port: 8080 },
  resolve: {
    // `@/...` imports point at the src folder.
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  plugins: [
    tailwindcss(),
    // TanStack Start writes src/routeTree.gen.ts (the page list) by itself on every start.
    // It is the only TypeScript file and must stay that way; you never edit it.
    tanstackStart(),
    nitro(),
    viteReact(),
  ],
});
