import {
  calculateCurb,
  calculateCylinder,
  calculateSlab,
  calculateStairs,
  calculateTube,
} from './calculation';
import {
  createBlankCurb,
  createBlankCylinder,
  createBlankSlab,
  createBlankStairs,
  createBlankTube,
  createDefaultCurb,
  createDefaultCylinder,
  createDefaultSlab,
  createDefaultStairs,
  createDefaultTube,
  type ConcreteVolumeResult,
  type CurbInput,
  type CylinderInput,
  type FieldErrors,
  type SlabInput,
  type StairsInput,
  type TubeInput,
} from './types';

function wrap<T>(fn: () => T): { errors: FieldErrors; result: T | null } {
  try {
    return { errors: {}, result: fn() };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate.',
      },
      result: null,
    };
  }
}

export function evaluateSlab(input: SlabInput): {
  errors: FieldErrors;
  result: ConcreteVolumeResult | null;
} {
  return wrap(() => calculateSlab(input));
}

export function evaluateCylinder(input: CylinderInput): {
  errors: FieldErrors;
  result: ConcreteVolumeResult | null;
} {
  return wrap(() => calculateCylinder(input));
}

export function evaluateTube(input: TubeInput): {
  errors: FieldErrors;
  result: ConcreteVolumeResult | null;
} {
  return wrap(() => calculateTube(input));
}

export function evaluateCurb(input: CurbInput): {
  errors: FieldErrors;
  result: ConcreteVolumeResult | null;
} {
  return wrap(() => calculateCurb(input));
}

export function evaluateStairs(input: StairsInput): {
  errors: FieldErrors;
  result: ConcreteVolumeResult | null;
} {
  return wrap(() => calculateStairs(input));
}

export const resetSlab = createDefaultSlab;
export const resetCylinder = createDefaultCylinder;
export const resetTube = createDefaultTube;
export const resetCurb = createDefaultCurb;
export const resetStairs = createDefaultStairs;

export const clearSlab = createBlankSlab;
export const clearCylinder = createBlankCylinder;
export const clearTube = createBlankTube;
export const clearCurb = createBlankCurb;
export const clearStairs = createBlankStairs;
