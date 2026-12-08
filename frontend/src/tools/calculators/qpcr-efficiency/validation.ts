import { calculateQpcrEfficiency } from './calculation';
import type {
  QpcrEfficiencyFieldErrors,
  QpcrEfficiencyInput,
  QpcrEfficiencyResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function validateQpcrEfficiencyInput(input: QpcrEfficiencyInput): {
  errors: QpcrEfficiencyFieldErrors;
  result: QpcrEfficiencyResult | null;
} {
  const errors: QpcrEfficiencyFieldErrors = {};
  const slope = parseNum(input.slope);
  if (slope === null) errors.slope = 'Enter slope.';
  else if (slope === 0) errors.slope = 'Slope cannot be zero.';

  if (Object.keys(errors).length > 0) return { errors, result: null };

  try {
    return { errors: {}, result: calculateQpcrEfficiency(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
