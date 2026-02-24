import { describe, it, expect } from "vitest";
import { SubtractStrategy } from "./SubtractStrategy.js";
import { Operand } from "../value-objects/Operand.js";

describe("SubtractStrategy", () => {
  const strategy = new SubtractStrategy();

  it("should subtract two numbers", () => {
    const result = strategy.execute(new Operand(10), new Operand(3));
    expect(result.value).toBe(7);
  });

  it("should return negative when second is larger", () => {
    const result = strategy.execute(new Operand(3), new Operand(10));
    expect(result.value).toBe(-7);
  });

  it("should subtract with zero", () => {
    const result = strategy.execute(new Operand(5), new Operand(0));
    expect(result.value).toBe(5);
  });

  it("should subtract equal numbers to get zero", () => {
    const result = strategy.execute(new Operand(7), new Operand(7));
    expect(result.value).toBe(0);
  });
});
