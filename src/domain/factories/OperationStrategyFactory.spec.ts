import { describe, it, expect } from "vitest";
import { OperationStrategyFactory } from "./OperationStrategyFactory.js";
import { SumStrategy } from "../strategies/SumStrategy.js";
import { SubtractStrategy } from "../strategies/SubtractStrategy.js";
import { MultiplyStrategy } from "../strategies/MultiplyStrategy.js";
import { DivideStrategy } from "../strategies/DivideStrategy.js";

describe("OperationStrategyFactory", () => {
  const factory = new OperationStrategyFactory();

  it("should return SumStrategy for 'sum'", () => {
    expect(factory.create("sum")).toBeInstanceOf(SumStrategy);
  });

  it("should return SubtractStrategy for 'subtract'", () => {
    expect(factory.create("subtract")).toBeInstanceOf(SubtractStrategy);
  });

  it("should return MultiplyStrategy for 'multiply'", () => {
    expect(factory.create("multiply")).toBeInstanceOf(MultiplyStrategy);
  });

  it("should return DivideStrategy for 'divide'", () => {
    expect(factory.create("divide")).toBeInstanceOf(DivideStrategy);
  });
});
