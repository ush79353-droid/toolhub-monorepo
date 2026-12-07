import { calculateFertilizer } from './calculation';
import type {
  FertilizerFieldErrors,
  FertilizerInput,
  FertilizerResult,
} from './types';

export interface FertilizerValidation {
  isValid: boolean;
  errors: FertilizerFieldErrors;
  result: FertilizerResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateFertilizerInput(
  input: FertilizerInput,
): FertilizerValidation {
  const area = parseNum(input.lawnAreaM2);
  const nLabel = parseNum(input.nLabelPct);
  const pLabel = parseNum(input.pLabelPct);
  const kLabel = parseNum(input.kLabelPct);
  const nRate = parseNum(input.nRateKgHa);
  const bag = parseNum(input.bagWeightKg);

  if (
    area.blank &&
    nLabel.blank &&
    pLabel.blank &&
    kLabel.blank &&
    nRate.blank &&
    bag.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FertilizerFieldErrors = {};
  if (area.blank || area.invalid || area.value === null || !(area.value > 0)) {
    errors.lawnAreaM2 = 'Enter a positive lawn area (m²).';
  }
  if (
    nLabel.blank ||
    nLabel.invalid ||
    nLabel.value === null ||
    !(nLabel.value > 0) ||
    nLabel.value > 100
  ) {
    errors.nLabelPct = 'Enter N label % between 0 and 100.';
  }
  if (
    pLabel.blank ||
    pLabel.invalid ||
    pLabel.value === null ||
    pLabel.value < 0 ||
    pLabel.value > 100
  ) {
    errors.pLabelPct = 'Enter P (P₂O₅) label % between 0 and 100.';
  }
  if (
    kLabel.blank ||
    kLabel.invalid ||
    kLabel.value === null ||
    kLabel.value < 0 ||
    kLabel.value > 100
  ) {
    errors.kLabelPct = 'Enter K (K₂O) label % between 0 and 100.';
  }
  if (
    nRate.blank ||
    nRate.invalid ||
    nRate.value === null ||
    !(nRate.value > 0)
  ) {
    errors.nRateKgHa = 'Enter a positive desired N rate (kg/ha).';
  }
  if (!bag.blank && (bag.invalid || bag.value === null || !(bag.value > 0))) {
    errors.bagWeightKg = 'Bag weight must be positive kg.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFertilizer({
      lawnAreaM2: area.value!,
      nLabelPct: nLabel.value!,
      pLabelPct: pLabel.value!,
      kLabelPct: kLabel.value!,
      nRateKgHa: nRate.value!,
      bagWeightKg: bag.blank ? null : bag.value,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
