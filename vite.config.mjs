import { defineConfig } from "vitest/config";

export default defineConfig({
  envDir: false,
  logLevel: "warn",
  build: {
    emptyOutDir: true,
    minify: false,
    target: "es2022",
    lib: { entry: "src/index.ts", formats: ["es"], fileName: "index" }
  },
  test: {
    coverage: {
      include: ["src/**/*.ts"],
      exclude: ["src/__tests__/**"],
      reporter: ["text", "lcov"]
    }
  }
});
