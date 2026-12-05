import { defineConfig } from "tsup";

export default defineConfig({
  format: ["cjs"],
  target: "es2020",
  entry: ["./src/index.ts"],
  // tsup adds a baseUrl when bundling declarations; TS 6 deprecates it.
  dts: { compilerOptions: { ignoreDeprecations: "6.0" } },
  external: ["react", "react-native", "react-native-svg", "react-native-safe-area-context"],
  clean: true,
});
