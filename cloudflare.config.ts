import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig(({ isPreview }) => ({
  worker: {
    name: "robobub-actions",
    entrypoint: "./src/index.ts",
    compatibilityDate: "2025-11-15",
    placement: { mode: "smart" },
    observability: { enabled: true, logs: { enabled: true } },
    workersDev: false,
    previewUrls: true,
    domains: ["robobub.luxass.dev", "robobub.luxass.com"],
    triggers: isPreview ? [] : [triggers.scheduled({ schedule: "*/1 * * * *" })],
    env: isPreview ? {} : { GITHUB_TOKEN: bindings.secret() },
  },
}));
