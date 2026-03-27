import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      // shims for Next.js APIs used in the repo
      "next/link": path.resolve(__dirname, "src/lib/shims/nextLinkShim.tsx"),
      "next/navigation": path.resolve(
        __dirname,
        "src/lib/shims/nextRouterShim.ts",
      ),
      "next/head": path.resolve(__dirname, "src/lib/shims/nextHeadShim.tsx"),
    },
  },
  build: {
    outDir: "dist",
  },
});
