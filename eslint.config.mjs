import { defineConfig } from "eslint/config";

// Basic ESLint config; project may extend further as needed.
export default defineConfig({
  ignorePatterns: [".next/**", "out/**", "build/**"],
});
