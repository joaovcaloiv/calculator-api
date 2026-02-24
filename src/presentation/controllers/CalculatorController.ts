import type { Request, Response, NextFunction } from "express";
import { CalculateUseCase } from "../../application/use-cases/CalculateUseCase.js";

export class CalculatorController {
  constructor(private readonly calculateUseCase: CalculateUseCase) {}

  sum = (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = this.calculateUseCase.execute("sum", req.body);
      res.status(200).json({ status: "success", data: result });
    } catch (error) {
      next(error);
    }
  };

  subtract = (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = this.calculateUseCase.execute("subtract", req.body);
      res.status(200).json({ status: "success", data: result });
    } catch (error) {
      next(error);
    }
  };

  multiply = (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = this.calculateUseCase.execute("multiply", req.body);
      res.status(200).json({ status: "success", data: result });
    } catch (error) {
      next(error);
    }
  };

  divide = (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = this.calculateUseCase.execute("divide", req.body);
      res.status(200).json({ status: "success", data: result });
    } catch (error) {
      next(error);
    }
  };
}
