import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.tsx",
    "core/index": "src/core/index.ts",
    "react-native/index": "src/react-native/index.tsx",
    "vanilla/index": "src/vanilla/index.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  external: ["react", "react-dom", "react-native"],
});
