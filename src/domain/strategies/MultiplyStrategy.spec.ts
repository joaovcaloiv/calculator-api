import { describe, it, expect } from "vitest";
import { MultiplyStrategy } from "./MultiplyStrategy.js";
import { Operand } from "../value-objects/Operand.js";

describe("MultiplyStrategy", () => {
  const strategy = new MultiplyStrategy();

  it("should multiply two positive numbers", () => {
    const result = strategy.execute(new Operand(4), new Operand(5));
    expect(result.value).toBe(20);
  });

  it("should multiply by zero", () => {
    const result = strategy.execute(new Operand(100), new Operand(0));
    expect(result.value).toBe(0);
  });

  it("should multiply negative numbers", () => {
    const result = strategy.execute(new Operand(-3), new Operand(-4));
    expect(result.value).toBe(12);
  });

  it("should multiply positive by negative", () => {
    const result = strategy.execute(new Operand(5), new Operand(-2));
    expect(result.value).toBe(-10);
  });
});
