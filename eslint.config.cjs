const { defineConfig } = require("eslint/config");
const expo = require("eslint-config-expo/flat");

module.exports = defineConfig([
  { ignores: ["dist/**", "example/dist/**", "example/ios/**", "example/android/**"] },
  expo,
  {
    files: ["example/index.js"],
    rules: { "import/no-unresolved": ["error", { ignore: ["^react-native-feather-toast$"] }] },
  },
  { files: ["**/*.test.tsx"], languageOptions: { globals: Object.fromEntries(
    ["afterEach", "beforeEach", "describe", "expect", "it", "jest"].map((name) => [name, "readonly"]),
  ) } },
]);
