import { calculatePottingSoil } from './calculation';
import type {
  PottingSoilFieldErrors,
  PottingSoilInput,
  PottingSoilResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function needPositive(
  raw: string,
  key: keyof PottingSoilInput,
  label: string,
  errors: PottingSoilFieldErrors,
) {
  const n = parseNum(raw);
  if (n === null) errors[key] = `Enter ${label}.`;
  else if (n <= 0) errors[key] = `${label} must be positive.`;
}

export function validatePottingSoilInput(input: PottingSoilInput): {
  errors: PottingSoilFieldErrors;
  result: PottingSoilResult | null;
} {
  const errors: PottingSoilFieldErrors = {};
  needPositive(input.quantity, 'quantity', 'Quantity', errors);
  needPositive(input.depthCm, 'depthCm', 'Depth', errors);

  if (input.shape === 'rectangular') {
    needPositive(input.lengthCm, 'lengthCm', 'Length', errors);
    needPositive(input.widthCm, 'widthCm', 'Width', errors);
  } else if (input.shape === 'round') {
    needPositive(input.diameterCm, 'diameterCm', 'Diameter', errors);
  } else {
    needPositive(input.topDiameterCm, 'topDiameterCm', 'Top diameter', errors);
    needPositive(
      input.bottomDiameterCm,
      'bottomDiameterCm',
      'Bottom diameter',
      errors,
    );
  }

  if (Object.keys(errors).length > 0) return { errors, result: null };

  try {
    return { errors: {}, result: calculatePottingSoil(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
