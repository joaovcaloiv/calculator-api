import type { IOperationStrategy } from "./IOperationStrategy.js";
import { Operand } from "../value-objects/Operand.js";
import { Result } from "../value-objects/Result.js";
import { DivisionByZeroError } from "../errors/index.js";

export class DivideStrategy implements IOperationStrategy {
  execute(a: Operand, b: Operand): Result {
    if (b.value === 0) {
      throw new DivisionByZeroError();
    }
    return new Result(a.value / b.value);
  }
}
