import { DomainError } from "./DomainError.js";

export class OverflowError extends DomainError {
  readonly code = "NUMERIC_OVERFLOW";

  constructor() {
    super("The result exceeds the maximum safe numeric value");
  }
}
