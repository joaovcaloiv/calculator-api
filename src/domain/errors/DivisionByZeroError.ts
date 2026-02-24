import { DomainError } from "./DomainError.js";

export class DivisionByZeroError extends DomainError {
  readonly code = "DIVISION_BY_ZERO";

  constructor() {
    super("Division by zero is not allowed");
  }
}
