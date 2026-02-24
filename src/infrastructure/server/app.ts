import express from "express";
import type { Router } from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "../../presentation/swagger/swaggerConfig.js";
import { errorHandler } from "../../presentation/middlewares/errorHandler.js";

export function createApp(routes: Router): express.Application {
  const app = express();

  // Body parsing
  app.use(express.json());

  // Swagger UI
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // API routes
  app.use(routes);

  // Health check
  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  // Global error handler (must be last)
  app.use(errorHandler);

  return app;
}
