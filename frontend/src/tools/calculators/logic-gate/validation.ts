import { convertLogicGate } from './calculation';
import type {
  LogicGateInput,
  LogicGateResult,
  LgFieldErrors,
} from './types';

export function evaluateLogicGate(input: LogicGateInput): {
  errors: LgFieldErrors;
  result: LogicGateResult | null;
} {
  const errors: LgFieldErrors = {};
  if (input.a !== 0 && input.a !== 1) {
    errors.form = 'Input A must be 0 or 1.';
    return { errors, result: null };
  }
  if (input.b !== 0 && input.b !== 1) {
    errors.form = 'Input B must be 0 or 1.';
    return { errors, result: null };
  }
  return {
    errors,
    result: convertLogicGate(input.gate, input.a, input.b),
  };
}
