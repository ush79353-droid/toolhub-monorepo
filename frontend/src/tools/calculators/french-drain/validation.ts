import { calculateFrenchDrain } from './calculation';
import {
  defaultOdCm,
  type FrenchDrainFieldErrors,
  type FrenchDrainInput,
  type FrenchDrainResult,
} from './types';

export interface FrenchDrainValidation {
  isValid: boolean;
  errors: FrenchDrainFieldErrors;
  result: FrenchDrainResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateFrenchDrainInput(
  input: FrenchDrainInput,
): FrenchDrainValidation {
  const w = parseNum(input.trenchWidthCm);
  const d = parseNum(input.trenchDepthCm);
  const L = parseNum(input.trenchLengthM);
  const od = parseNum(input.outsideDiameterCm);
  const std = parseNum(input.standardPipeLengthM);
  const waste = parseNum(input.gravelWastePercent);
  const overlap = parseNum(input.fabricOverlapCm);

  if (w.blank && d.blank && L.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FrenchDrainFieldErrors = {};
  if (w.blank || w.invalid || w.value === null || !(w.value > 0)) {
    errors.trenchWidthCm = 'Enter a positive trench width.';
  }
  if (d.blank || d.invalid || d.value === null || !(d.value > 0)) {
    errors.trenchDepthCm = 'Enter a positive trench depth.';
  }
  if (L.blank || L.invalid || L.value === null || !(L.value > 0)) {
    errors.trenchLengthM = 'Enter a positive trench length.';
  }

  let outsideDiameterCm = defaultOdCm(input.pipeSchedule);
  if (!od.blank) {
    if (od.invalid || od.value === null || !(od.value > 0)) {
      errors.outsideDiameterCm = 'Enter a positive outside diameter.';
    } else {
      outsideDiameterCm = od.value;
    }
  }

  let standardPipeLengthM = 3;
  if (!std.blank) {
    if (std.invalid || std.value === null || !(std.value > 0)) {
      errors.standardPipeLengthM = 'Enter a positive standard pipe length.';
    } else {
      standardPipeLengthM = std.value;
    }
  }

  let gravelWastePercent = 5;
  if (!waste.blank) {
    if (waste.invalid || waste.value === null || waste.value < 0) {
      errors.gravelWastePercent = 'Waste must be zero or positive.';
    } else {
      gravelWastePercent = waste.value;
    }
  }

  let fabricOverlapCm = 30;
  if (!overlap.blank) {
    if (overlap.invalid || overlap.value === null || overlap.value < 0) {
      errors.fabricOverlapCm = 'Overlap must be zero or positive.';
    } else {
      fabricOverlapCm = overlap.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFrenchDrain({
      withPerforatedPipe: input.withPerforatedPipe,
      fabric: input.fabric,
      trenchWidthCm: w.value!,
      trenchDepthCm: d.value!,
      trenchLengthM: L.value!,
      outsideDiameterCm,
      standardPipeLengthM,
      gravelWastePercent,
      fabricOverlapCm,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate French drain.',
      },
      result: null,
    };
  }
}
