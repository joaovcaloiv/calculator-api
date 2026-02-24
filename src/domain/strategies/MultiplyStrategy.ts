import type { IOperationStrategy } from "./IOperationStrategy.js";
import { Operand } from "../value-objects/Operand.js";
import { Result } from "../value-objects/Result.js";

export class MultiplyStrategy implements IOperationStrategy {
  execute(a: Operand, b: Operand): Result {
    return new Result(a.value * b.value);
  }
}
