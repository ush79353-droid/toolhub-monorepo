import { calculateAcresPerHour } from './calculation';
import type {
  AcresPerHourFieldErrors,
  AcresPerHourInput,
  AcresPerHourResult,
} from './types';

export interface AcresPerHourValidation {
  isValid: boolean;
  errors: AcresPerHourFieldErrors;
  result: AcresPerHourResult | null;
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

export function validateAcresPerHourInput(
  input: AcresPerHourInput,
): AcresPerHourValidation {
  const width = parseNum(input.width);
  const speed = parseNum(input.speed);
  const plot = parseNum(input.plotArea);
  const overlap = parseNum(input.overlapPercent);

  if (width.blank || speed.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: AcresPerHourFieldErrors = {};
  if (width.invalid || width.value === null || !(width.value > 0)) {
    errors.width = 'Enter a positive tool width.';
  }
  if (speed.invalid || speed.value === null || !(speed.value > 0)) {
    errors.speed = 'Enter a positive speed.';
  }

  let overlapFraction = 0.1;
  if (overlap.blank) {
    overlapFraction = 0.1;
  } else if (
    overlap.invalid ||
    overlap.value === null ||
    overlap.value < 0 ||
    overlap.value >= 100
  ) {
    errors.overlapPercent = 'Overlap must be from 0 up to (but not) 100%.';
  } else {
    overlapFraction = overlap.value / 100;
  }

  let plotArea: number | null = null;
  if (!plot.blank) {
    if (plot.invalid || plot.value === null || !(plot.value > 0)) {
      errors.plotArea = 'Enter a positive plot area.';
    } else {
      plotArea = plot.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAcresPerHour({
      width: width.value!,
      widthUnit: input.widthUnit,
      speed: speed.value!,
      speedUnit: input.speedUnit,
      overlapFraction,
      areaRateUnit: input.areaRateUnit,
      plotArea,
      plotAreaUnit: input.plotAreaUnit,
      timeUnit: input.timeUnit,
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
