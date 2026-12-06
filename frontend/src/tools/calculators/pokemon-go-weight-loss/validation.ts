import {
  calculatePokemonGoWeightLoss,
  speedFromKmh,
  speedToKmh,
  weightFromKg,
  weightToKg,
} from './calculation';
import type {
  PokemonGoFieldErrors,
  PokemonGoWeightLossInput,
  PokemonGoWeightLossResult,
  SpeedUnit,
  WeightUnit,
} from './types';

export interface PokemonGoValidation {
  isValid: boolean;
  errors: PokemonGoFieldErrors;
  result: PokemonGoWeightLossResult | null;
}

function parseNumber(raw: string): { value: number | null; blank: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false };
  return { value, blank: false };
}

export function formatMeasure(value: number, digits = 4): string {
  return String(Number(value.toFixed(digits)));
}

export function convertWeightDisplay(
  raw: string,
  from: WeightUnit,
  to: WeightUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  return formatMeasure(weightFromKg(weightToKg(p.value, from), to));
}

export function convertSpeedDisplay(
  raw: string,
  from: SpeedUnit,
  to: SpeedUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  return formatMeasure(speedFromKmh(speedToKmh(p.value, from), to));
}

export function validatePokemonGoWeightLossInput(
  input: PokemonGoWeightLossInput,
): PokemonGoValidation {
  const weight = parseNumber(input.weight);
  const eggs = parseNumber(input.eggCount);
  const speed = parseNumber(input.speed);

  // Defaults leave weight/eggs blank; speed alone is not enough to compute.
  if (weight.blank && eggs.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PokemonGoFieldErrors = {};

  if (weight.blank || weight.value === null || weight.value <= 0) {
    errors.weight = 'Enter a positive body weight.';
  } else {
    const kg = weightToKg(weight.value, input.weightUnit);
    if (kg < 20 || kg > 300) {
      errors.weight = 'Weight looks outside a plausible adult range.';
    }
  }

  if (
    eggs.blank ||
    eggs.value === null ||
    eggs.value <= 0 ||
    !Number.isInteger(eggs.value)
  ) {
    errors.eggCount = 'Enter a whole number of eggs (≥ 1).';
  } else if (eggs.value > 1000) {
    errors.eggCount = 'Egg count looks unrealistically large.';
  }

  if (speed.blank || speed.value === null || speed.value <= 0) {
    errors.speed = 'Enter a positive walking speed.';
  } else {
    const kmh = speedToKmh(speed.value, input.speedUnit);
    if (kmh < 1 || kmh > 7.5) {
      errors.speed =
        'ShapeSense walking model supports about 1–7.5 km/h (walking, not running).';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculatePokemonGoWeightLoss(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not estimate calories or weight loss.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}
