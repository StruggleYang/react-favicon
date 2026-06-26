import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.tsx"],
  format: ["esm", "cjs"],
  exports: "named",
  dts: true,
  clean: true,
  external: ["react"],
  target: "es2020",
  treeshake: true,
});
