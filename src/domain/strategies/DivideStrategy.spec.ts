import { describe, it, expect } from "vitest";
import { DivideStrategy } from "./DivideStrategy.js";
import { Operand } from "../value-objects/Operand.js";
import { DivisionByZeroError } from "../errors/index.js";

describe("DivideStrategy", () => {
  const strategy = new DivideStrategy();

  it("should divide two numbers", () => {
    const result = strategy.execute(new Operand(10), new Operand(2));
    expect(result.value).toBe(5);
  });

  it("should handle decimal results", () => {
    const result = strategy.execute(new Operand(7), new Operand(2));
    expect(result.value).toBe(3.5);
  });

  it("should divide negative numbers", () => {
    const result = strategy.execute(new Operand(-10), new Operand(2));
    expect(result.value).toBe(-5);
  });

  it("should throw DivisionByZeroError when dividing by zero", () => {
    expect(() => strategy.execute(new Operand(10), new Operand(0))).toThrow(
      DivisionByZeroError,
    );
  });

  it("should return zero when zero is divided by a number", () => {
    const result = strategy.execute(new Operand(0), new Operand(5));
    expect(result.value).toBe(0);
  });
});
