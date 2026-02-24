import { Operand } from "../value-objects/Operand.js";
import { Result } from "../value-objects/Result.js";

export interface IOperationStrategy {
  execute(a: Operand, b: Operand): Result;
}
