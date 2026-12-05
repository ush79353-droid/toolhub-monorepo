import { generatePrintingCostResult } from './calculation';
import type {
  PcFieldErrors,
  PrintingCostInput,
  PrintingCostResult,
} from './types';

function parseNonNeg(
  raw: string,
  label: string,
  errors: PcFieldErrors,
  key: keyof PcFieldErrors,
  opts?: { allowZero?: boolean; required?: boolean }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (opts?.required === false) return 0;
    errors[key] = `Please enter a valid ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `Please enter a valid ${label}.`;
    return null;
  }
  if (n < 0) {
    errors[key] =
      key === 'markupPercent'
        ? 'Markup cannot be negative.'
        : `${label} cannot be negative.`;
    return null;
  }
  if (!opts?.allowZero && !(n > 0)) {
    errors[key] = `Please enter a valid ${label}.`;
    return null;
  }
  if (n > 1e12) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluatePrintingCost(input: PrintingCostInput): {
  errors: PcFieldErrors;
  result: PrintingCostResult | null;
} {
  const errors: PcFieldErrors = {};

  const density = parseNonNeg(input.density, 'material density', errors, 'density');
  const diameterMm = parseNonNeg(
    input.diameterMm,
    'filament diameter',
    errors,
    'diameterMm'
  );

  let lengthCm = 0;
  let weightKg = 0;

  if (input.weightMode === 'auto') {
    const len = parseNonNeg(
      input.lengthCm,
      'filament length',
      errors,
      'lengthCm'
    );
    if (len != null) lengthCm = len;
  } else {
    const w = parseNonNeg(
      input.weightKg,
      'filament weight',
      errors,
      'weightKg',
      { allowZero: true }
    );
    if (w != null) weightKg = w;
    // Length optional in manual mode — still parse if present for display geometry
    const lenRaw = input.lengthCm.trim();
    if (lenRaw !== '') {
      const len = parseNonNeg(
        input.lengthCm,
        'filament length',
        errors,
        'lengthCm',
        { allowZero: true }
      );
      if (len != null) lengthCm = len;
    } else {
      lengthCm = 0;
    }
  }

  const pricePerKg = parseNonNeg(
    input.pricePerKg,
    'material price',
    errors,
    'pricePerKg',
    { allowZero: true }
  );

  const hours = parseNonNeg(
    input.printHours === '' ? '0' : input.printHours,
    'printing time',
    errors,
    'printTime',
    { allowZero: true }
  );
  const minutes = parseNonNeg(
    input.printMinutes === '' ? '0' : input.printMinutes,
    'printing time',
    errors,
    'printTime',
    { allowZero: true }
  );
  if (hours != null && minutes != null && hours === 0 && minutes === 0) {
    // allow zero print time → zero labor
  }
  if (minutes != null && minutes >= 60) {
    errors.printTime = 'Minutes must be less than 60 (use hours for longer times).';
  }

  const costPerHour = parseNonNeg(
    input.costPerHour,
    'hourly labor cost',
    errors,
    'costPerHour',
    { allowZero: true }
  );

  const markupPercent = parseNonNeg(
    input.markupPercent,
    'markup',
    errors,
    'markupPercent',
    { allowZero: true }
  );

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const printHours = (hours ?? 0) + (minutes ?? 0) / 60;

  const result = generatePrintingCostResult({
    material: input.material,
    density: density!,
    diameterMm: diameterMm!,
    lengthCm,
    weightMode: input.weightMode,
    weightKg,
    pricePerKg: pricePerKg!,
    currency: input.currency,
    printHours,
    costPerHour: costPerHour!,
    markupPercent: markupPercent!,
  });

  if (
    !Number.isFinite(result.materialCost) ||
    !Number.isFinite(result.finalPrice)
  ) {
    errors.form = 'Unable to calculate with the given values.';
    return { errors, result: null };
  }

  return { errors, result };
}
