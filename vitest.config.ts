import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@domain": path.resolve(__dirname, "src/domain"),
      "@application": path.resolve(__dirname, "src/application"),
      "@presentation": path.resolve(__dirname, "src/presentation"),
      "@infrastructure": path.resolve(__dirname, "src/infrastructure"),
    },
  },
});
