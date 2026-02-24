import { OverflowError } from "../errors/index.js";

export class Result {
  readonly value: number;

  constructor(value: number) {
    if (!Number.isFinite(value)) {
      throw new OverflowError();
    }
    this.value = value;
  }
}
