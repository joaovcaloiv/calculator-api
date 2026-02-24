import { describe, it, expect } from "vitest";
import { Operand } from "./Operand.js";
import { InvalidOperandError } from "../errors/index.js";

describe("Operand", () => {
  it("should create an operand with a valid number", () => {
    const operand = new Operand(5);
    expect(operand.value).toBe(5);
  });

  it("should accept zero", () => {
    const operand = new Operand(0);
    expect(operand.value).toBe(0);
  });

  it("should accept negative numbers", () => {
    const operand = new Operand(-10);
    expect(operand.value).toBe(-10);
  });

  it("should accept decimal numbers", () => {
    const operand = new Operand(3.14);
    expect(operand.value).toBe(3.14);
  });

  it("should throw InvalidOperandError for NaN", () => {
    expect(() => new Operand(NaN)).toThrow(InvalidOperandError);
  });

  it("should throw InvalidOperandError for Infinity", () => {
    expect(() => new Operand(Infinity)).toThrow(InvalidOperandError);
  });

  it("should throw InvalidOperandError for -Infinity", () => {
    expect(() => new Operand(-Infinity)).toThrow(InvalidOperandError);
  });

  it("should throw InvalidOperandError for a string", () => {
    expect(() => new Operand("abc" as unknown)).toThrow(InvalidOperandError);
  });

  it("should throw InvalidOperandError for null", () => {
    expect(() => new Operand(null as unknown)).toThrow(InvalidOperandError);
  });

  it("should throw InvalidOperandError for undefined", () => {
    expect(() => new Operand(undefined as unknown)).toThrow(InvalidOperandError);
  });
});
