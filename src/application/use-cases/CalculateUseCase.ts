import { Operand } from "../../domain/value-objects/Operand.js";
import {
  OperationStrategyFactory,
  type OperationName,
} from "../../domain/factories/OperationStrategyFactory.js";
import type { OperationRequestDTO } from "../dtos/OperationRequestDTO.js";
import type { OperationResponseDTO } from "../dtos/OperationResponseDTO.js";

export class CalculateUseCase {
  constructor(private readonly factory: OperationStrategyFactory) {}

  execute(operation: OperationName, dto: OperationRequestDTO): OperationResponseDTO {
    const a = new Operand(dto.a);
    const b = new Operand(dto.b);

    const strategy = this.factory.create(operation);
    const result = strategy.execute(a, b);

    return {
      operation,
      a: a.value,
      b: b.value,
      result: result.value,
    };
  }
}
