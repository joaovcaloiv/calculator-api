import { Router } from "express";
import { CalculatorController } from "../controllers/CalculatorController.js";
import { requestValidator } from "../middlewares/requestValidator.js";
import { operationSchema } from "../schemas/operationSchema.js";

export function createCalculatorRoutes(controller: CalculatorController): Router {
  const router = Router();
  const validate = requestValidator(operationSchema);

  /**
   * @openapi
   * /api/sum:
   *   post:
   *     tags: [Calculator]
   *     summary: Sum two numbers
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/OperationRequest'
   *     responses:
   *       200:
   *         description: Successful operation
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/OperationResponse'
   *       400:
   *         description: Validation error
   *       422:
   *         description: Domain rule violation
   */
  router.post("/sum", validate, controller.sum);

  /**
   * @openapi
   * /api/subtract:
   *   post:
   *     tags: [Calculator]
   *     summary: Subtract two numbers
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/OperationRequest'
   *     responses:
   *       200:
   *         description: Successful operation
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/OperationResponse'
   *       400:
   *         description: Validation error
   *       422:
   *         description: Domain rule violation
   */
  router.post("/subtract", validate, controller.subtract);

  /**
   * @openapi
   * /api/multiply:
   *   post:
   *     tags: [Calculator]
   *     summary: Multiply two numbers
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/OperationRequest'
   *     responses:
   *       200:
   *         description: Successful operation
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/OperationResponse'
   *       400:
   *         description: Validation error
   *       422:
   *         description: Domain rule violation
   */
  router.post("/multiply", validate, controller.multiply);

  /**
   * @openapi
   * /api/divide:
   *   post:
   *     tags: [Calculator]
   *     summary: Divide two numbers
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/OperationRequest'
   *     responses:
   *       200:
   *         description: Successful operation
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/OperationResponse'
   *       400:
   *         description: Validation error
   *       422:
   *         description: Domain rule violation
   */
  router.post("/divide", validate, controller.divide);

  return router;
}
