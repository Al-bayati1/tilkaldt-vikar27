import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// Samme opsætning som et Lovable-projekt: port 8080 og aliaset "@" for src.
// Tilstanden "embedded" bygger prototypen som én indlejret side med faste filnavne.
export default defineConfig(({ mode }) => ({
  base: mode === "embedded" ? "./" : "/",
  server: { host: "::", port: 8080 },
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  build:
    mode === "embedded"
      ? { rollupOptions: { output: { entryFileNames: "assets/app.js", assetFileNames: "assets/[name][extname]" } } }
      : {},
  test: { environment: "node", include: ["src/**/*.test.ts"] },
}));
