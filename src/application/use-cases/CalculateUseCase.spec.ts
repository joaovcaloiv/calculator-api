import { describe, it, expect } from "vitest";
import { CalculateUseCase } from "./CalculateUseCase.js";
import { OperationStrategyFactory } from "../../domain/factories/OperationStrategyFactory.js";
import { InvalidOperandError, DivisionByZeroError } from "../../domain/errors/index.js";

describe("CalculateUseCase", () => {
  const factory = new OperationStrategyFactory();
  const useCase = new CalculateUseCase(factory);

  it("should execute sum operation", () => {
    const result = useCase.execute("sum", { a: 2, b: 3 });

    expect(result).toEqual({
      operation: "sum",
      a: 2,
      b: 3,
      result: 5,
    });
  });

  it("should execute subtract operation", () => {
    const result = useCase.execute("subtract", { a: 10, b: 4 });

    expect(result).toEqual({
      operation: "subtract",
      a: 10,
      b: 4,
      result: 6,
    });
  });

  it("should execute multiply operation", () => {
    const result = useCase.execute("multiply", { a: 3, b: 7 });

    expect(result).toEqual({
      operation: "multiply",
      a: 3,
      b: 7,
      result: 21,
    });
  });

  it("should execute divide operation", () => {
    const result = useCase.execute("divide", { a: 20, b: 4 });

    expect(result).toEqual({
      operation: "divide",
      a: 20,
      b: 4,
      result: 5,
    });
  });

  it("should throw DivisionByZeroError for divide by zero", () => {
    expect(() => useCase.execute("divide", { a: 10, b: 0 })).toThrow(DivisionByZeroError);
  });

  it("should propagate InvalidOperandError for invalid input", () => {
    expect(() => useCase.execute("sum", { a: NaN, b: 1 })).toThrow(InvalidOperandError);
  });
});
