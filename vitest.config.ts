import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    name: "robobub-actions",
  },
  plugins: [
    cloudflareTest({
      config: true,
      miniflare: {
        bindings: { GITHUB_TOKEN: "test-token" },
        // Vitest imports node:inspector; the Worker's compatibility date predates its stub.
        compatibilityFlags: ["nodejs_compat", "enable_nodejs_inspector_module"],
      },
    }),
  ],
});
