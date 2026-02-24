import { Router } from "express";
import { CalculatorController } from "../controllers/CalculatorController.js";
import { createCalculatorRoutes } from "./calculatorRoutes.js";

export function createRoutes(controller: CalculatorController): Router {
  const router = Router();

  router.use("/api", createCalculatorRoutes(controller));

  return router;
}
