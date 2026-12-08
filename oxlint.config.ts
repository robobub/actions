import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["unicorn", "typescript", "oxc"],
  categories: {
    correctness: "error",
    perf: "error",
    suspicious: "error",
  },
  rules: {
    "no-console": ["error", { allow: ["debug", "error", "info", "warn"] }],
  },
  ignorePatterns: ["worker-configuration.d.ts"],
});
