import { InvalidOperandError } from "../errors/index.js";

export class Operand {
  readonly value: number;

  constructor(value: unknown) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new InvalidOperandError(value);
    }
    this.value = value;
  }
}
