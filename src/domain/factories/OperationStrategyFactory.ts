import type { IOperationStrategy } from "../strategies/index.js";
import { SumStrategy } from "../strategies/index.js";
import { SubtractStrategy } from "../strategies/index.js";
import { MultiplyStrategy } from "../strategies/index.js";
import { DivideStrategy } from "../strategies/index.js";

export type OperationName = "sum" | "subtract" | "multiply" | "divide";

export class OperationStrategyFactory {
  private readonly strategies: Record<OperationName, IOperationStrategy>;

  constructor() {
    this.strategies = {
      sum: new SumStrategy(),
      subtract: new SubtractStrategy(),
      multiply: new MultiplyStrategy(),
      divide: new DivideStrategy(),
    };
  }

  create(operation: OperationName): IOperationStrategy {
    return this.strategies[operation];
  }
}
