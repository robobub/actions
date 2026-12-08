import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    name: "robobub-actions",
  },
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: {
        // Vitest imports node:inspector; the Worker's compatibility date predates its stub.
        compatibilityFlags: ["nodejs_compat", "enable_nodejs_inspector_module"],
      },
    }),
  ],
});
