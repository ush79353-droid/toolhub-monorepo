import { calculateSharedBill, calculateStandardTip } from './calculation';
import {
  createBlankShared,
  createBlankStandard,
  createDefaultShared,
  createDefaultStandard,
  type SharedTipInput,
  type SharedTipResult,
  type StandardTipInput,
  type StandardTipResult,
  type TipFieldErrors,
} from './types';

function wrap<T>(fn: () => T): { errors: TipFieldErrors; result: T | null } {
  try {
    return { errors: {}, result: fn() };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate tip.',
      },
      result: null,
    };
  }
}

export function evaluateStandard(input: StandardTipInput): {
  errors: TipFieldErrors;
  result: StandardTipResult | null;
} {
  return wrap(() => calculateStandardTip(input));
}

export function evaluateShared(input: SharedTipInput): {
  errors: TipFieldErrors;
  result: SharedTipResult | null;
} {
  return wrap(() => calculateSharedBill(input));
}

export const resetStandard = createDefaultStandard;
export const resetShared = createDefaultShared;
export const clearStandard = createBlankStandard;
export const clearShared = createBlankShared;
