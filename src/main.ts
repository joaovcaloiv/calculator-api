import { OperationStrategyFactory } from "./domain/factories/OperationStrategyFactory.js";
import { CalculateUseCase } from "./application/use-cases/CalculateUseCase.js";
import { CalculatorController } from "./presentation/controllers/CalculatorController.js";
import { createRoutes } from "./presentation/routes/index.js";
import { createApp } from "./infrastructure/server/app.js";
import { env } from "./infrastructure/config/env.js";
import { logger } from "./infrastructure/logger/logger.js";

// --- Composition Root ---
// Wire all dependencies manually (no DI container)

// 1. Domain: create the strategy factory
const strategyFactory = new OperationStrategyFactory();

// 2. Application: create use case with its dependency
const calculateUseCase = new CalculateUseCase(strategyFactory);

// 3. Presentation: create controller with its dependency
const controller = new CalculatorController(calculateUseCase);

// 4. Presentation: create routes with the controller
const routes = createRoutes(controller);

// 5. Infrastructure: create the Express app with routes
const app = createApp(routes);

// 6. Start the server
app.listen(env.PORT, () => {
  logger.info(`Server running on http://localhost:${env.PORT}`);
  logger.info(`Swagger docs at http://localhost:${env.PORT}/docs`);
});
