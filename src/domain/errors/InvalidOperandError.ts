import { DomainError } from "./DomainError.js";

export class InvalidOperandError extends DomainError {
  readonly code = "INVALID_OPERAND";

  constructor(value: unknown) {
    super(`Invalid operand: ${String(value)}. Must be a finite number.`);
  }
}
