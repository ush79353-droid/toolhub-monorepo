import { calculateBabyEyeColor } from './calculation';
import type {
  BabyEyeColorFieldErrors,
  BabyEyeColorInput,
  BabyEyeColorResult,
  EyeColor,
  GenotypeMix,
} from './types';
import { genotypesForColor } from './types';

export interface BabyEyeColorValidation {
  errors: BabyEyeColorFieldErrors;
  result: BabyEyeColorResult | null;
}

function mixSum(mix: GenotypeMix, color: EyeColor): number {
  return genotypesForColor(color).reduce((s, id) => s + (mix[id] ?? 0), 0);
}

function mixOk(mix: GenotypeMix, color: EyeColor): boolean {
  const sum = mixSum(mix, color);
  return Math.abs(sum - 100) < 1e-6;
}

export function validateBabyEyeColorInput(
  input: BabyEyeColorInput,
): BabyEyeColorValidation {
  const errors: BabyEyeColorFieldErrors = {};
  if (!mixOk(input.fatherGenes, input.fatherColor)) {
    errors.fatherGenes = 'Dad gene percentages must total 100%.';
  }
  if (!mixOk(input.motherGenes, input.motherColor)) {
    errors.motherGenes = 'Mum gene percentages must total 100%.';
  }
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }
  const result = calculateBabyEyeColor(input);
  const total =
    result.brownPercent + result.greenPercent + result.bluePercent;
  if (Math.abs(total - 100) > 0.05) {
    return {
      errors: { form: 'Child color probabilities must total 100%.' },
      result: null,
    };
  }
  return { errors: {}, result };
}
