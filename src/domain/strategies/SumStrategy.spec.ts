import { describe, it, expect } from "vitest";
import { SumStrategy } from "./SumStrategy.js";
import { Operand } from "../value-objects/Operand.js";

describe("SumStrategy", () => {
  const strategy = new SumStrategy();

  it("should sum two positive numbers", () => {
    const result = strategy.execute(new Operand(2), new Operand(3));
    expect(result.value).toBe(5);
  });

  it("should sum negative numbers", () => {
    const result = strategy.execute(new Operand(-5), new Operand(-3));
    expect(result.value).toBe(-8);
  });

  it("should sum with zero", () => {
    const result = strategy.execute(new Operand(7), new Operand(0));
    expect(result.value).toBe(7);
  });

  it("should sum decimal numbers", () => {
    const result = strategy.execute(new Operand(0.1), new Operand(0.2));
    expect(result.value).toBeCloseTo(0.3);
  });
});
