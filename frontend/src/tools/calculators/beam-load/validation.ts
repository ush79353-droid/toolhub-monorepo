import { calculateBeamLoad } from './calculation';
import {
  resizeLoads,
  type BeamLoadFieldErrors,
  type BeamLoadInput,
  type BeamLoadResult,
} from './types';

export interface BeamLoadValidation {
  isValid: boolean;
  errors: BeamLoadFieldErrors;
  result: BeamLoadResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateBeamLoadInput(input: BeamLoadInput): BeamLoadValidation {
  const span = parseNumber(input.span);
  const count = parseNumber(input.loadCount);

  const anyLoadTyped = input.loads.some(
    (l) => l.force.trim() !== '' || l.distance.trim() !== '',
  );
  if (span.blank && !anyLoadTyped && count.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BeamLoadFieldErrors = {};
  if (span.blank || span.invalid || span.value === null || span.value <= 0) {
    errors.span = 'Enter a positive span L (m).';
  }
  if (
    count.blank ||
    count.invalid ||
    count.value === null ||
    !Number.isInteger(count.value) ||
    count.value < 1 ||
    count.value > 10
  ) {
    errors.loadCount = 'Enter a whole number of loads from 1 to 10.';
  }

  const loadCount = count.value ?? input.loads.length;
  const loads = resizeLoads(input.loads, Math.min(10, Math.max(1, loadCount)));
  const loadErrors: string[] = [];
  const parsed: { forceKn: number; distanceM: number }[] = [];

  for (let i = 0; i < loads.length; i++) {
    const f = parseNumber(loads[i].force);
    const x = parseNumber(loads[i].distance);
    if (f.blank || f.invalid || f.value === null) {
      loadErrors[i] = 'Enter force Fi (kN); negative = upward.';
      continue;
    }
    if (
      x.blank ||
      x.invalid ||
      x.value === null ||
      (span.value !== null && (x.value < 0 || x.value > span.value))
    ) {
      loadErrors[i] = 'Enter xi between 0 and L (m).';
      continue;
    }
    loadErrors[i] = '';
    parsed.push({ forceKn: f.value, distanceM: x.value });
  }

  if (loadErrors.some((e) => e)) {
    errors.loads = loadErrors;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBeamLoad({
      spanM: span.value!,
      loads: parsed,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate reactions.',
      },
      result: null,
    };
  }
}
