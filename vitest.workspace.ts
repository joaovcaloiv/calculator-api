import { defineWorkspace } from "vitest/config";

export default defineWorkspace([
  {
    extends: "./vitest.config.ts",
    test: {
      name: "unit",
      include: ["src/**/*.spec.ts"],
      exclude: ["src/**/*.integration.spec.ts", "src/**/*.e2e.spec.ts"],
    },
  },
  {
    extends: "./vitest.config.ts",
    test: {
      name: "integration",
      include: ["src/**/*.integration.spec.ts"],
    },
  },
  {
    extends: "./vitest.config.ts",
    test: {
      name: "e2e",
      include: ["src/**/*.e2e.spec.ts"],
    },
  },
]);
