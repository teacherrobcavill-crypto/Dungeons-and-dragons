import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "AshmereBattlefieldBundle",
      formats: ["iife"],
      fileName: () => "ashmere-battlefield.js"
    },
    outDir: path.resolve(__dirname, "../assets/js"),
    emptyOutDir: false,
    sourcemap: false,
    minify: "esbuild"
  }
});
