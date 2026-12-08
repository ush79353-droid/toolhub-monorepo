import { calculateRabbitCageSize } from './calculation';
import type {
  RabbitCageSizeFieldErrors,
  RabbitCageSizeInput,
  RabbitCageSizeResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function needPositive(
  raw: string,
  key: keyof RabbitCageSizeInput,
  label: string,
  errors: RabbitCageSizeFieldErrors,
) {
  const n = parseNum(raw);
  if (n === null) errors[key] = `Enter ${label}.`;
  else if (n <= 0) errors[key] = `${label} must be positive.`;
}

export function validateRabbitCageSizeInput(input: RabbitCageSizeInput): {
  errors: RabbitCageSizeFieldErrors;
  result: RabbitCageSizeResult | null;
} {
  const errors: RabbitCageSizeFieldErrors = {};
  needPositive(input.hopCm, 'hopCm', 'hop distance', errors);
  needPositive(input.widthCm, 'widthCm', 'width', errors);
  needPositive(input.heightCm, 'heightCm', 'height', errors);
  if (Object.keys(errors).length > 0) return { errors, result: null };

  try {
    return { errors: {}, result: calculateRabbitCageSize(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
