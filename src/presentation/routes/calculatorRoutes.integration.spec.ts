import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";
import type { Application } from "express";
import { OperationStrategyFactory } from "../../domain/factories/OperationStrategyFactory.js";
import { CalculateUseCase } from "../../application/use-cases/CalculateUseCase.js";
import { CalculatorController } from "../controllers/CalculatorController.js";
import { createRoutes } from "./index.js";
import { createApp } from "../../infrastructure/server/app.js";

describe("Calculator API - Integration", () => {
  let app: Application;

  beforeAll(() => {
    const factory = new OperationStrategyFactory();
    const useCase = new CalculateUseCase(factory);
    const controller = new CalculatorController(useCase);
    const routes = createRoutes(controller);
    app = createApp(routes);
  });

  // --- SUM ---
  describe("POST /api/sum", () => {
    it("should return the sum of two numbers", async () => {
      const response = await request(app)
        .post("/api/sum")
        .send({ a: 2, b: 3 });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        status: "success",
        data: { operation: "sum", a: 2, b: 3, result: 5 },
      });
    });

    it("should return 400 for missing fields", async () => {
      const response = await request(app)
        .post("/api/sum")
        .send({ a: 2 });

      expect(response.status).toBe(400);
      expect(response.body.code).toBe("VALIDATION_ERROR");
    });

    it("should return 400 for invalid types", async () => {
      const response = await request(app)
        .post("/api/sum")
        .send({ a: "abc", b: 3 });

      expect(response.status).toBe(400);
      expect(response.body.code).toBe("VALIDATION_ERROR");
    });
  });

  // --- SUBTRACT ---
  describe("POST /api/subtract", () => {
    it("should return the difference of two numbers", async () => {
      const response = await request(app)
        .post("/api/subtract")
        .send({ a: 10, b: 4 });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        status: "success",
        data: { operation: "subtract", a: 10, b: 4, result: 6 },
      });
    });
  });

  // --- MULTIPLY ---
  describe("POST /api/multiply", () => {
    it("should return the product of two numbers", async () => {
      const response = await request(app)
        .post("/api/multiply")
        .send({ a: 3, b: 7 });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        status: "success",
        data: { operation: "multiply", a: 3, b: 7, result: 21 },
      });
    });
  });

  // --- DIVIDE ---
  describe("POST /api/divide", () => {
    it("should return the quotient of two numbers", async () => {
      const response = await request(app)
        .post("/api/divide")
        .send({ a: 20, b: 4 });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        status: "success",
        data: { operation: "divide", a: 20, b: 4, result: 5 },
      });
    });

    it("should return 422 for division by zero", async () => {
      const response = await request(app)
        .post("/api/divide")
        .send({ a: 10, b: 0 });

      expect(response.status).toBe(422);
      expect(response.body.code).toBe("DIVISION_BY_ZERO");
    });
  });

  // --- HEALTH CHECK ---
  describe("GET /health", () => {
    it("should return 200", async () => {
      const response = await request(app).get("/health");
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ status: "ok" });
    });
  });
});
