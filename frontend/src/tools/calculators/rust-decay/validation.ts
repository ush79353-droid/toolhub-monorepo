import { calculateDecayEstimate, getMaterialConfig } from './calculation';
import type {
  RdFieldErrors,
  RustDecayInput,
  RustDecayResult,
  RustMaterialId,
} from './types';

function parseHealth(
  raw: string,
  maxHealth: number,
  errors: RdFieldErrors
): number | null {
  const t = raw.trim().replace(/,/g, '').replace(/%/g, '');
  if (t === '') {
    errors.health = 'Enter current structure health.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors.health = 'Health must be a number.';
    return null;
  }
  if (n < 0) {
    errors.health = 'Health cannot be negative.';
    return null;
  }
  if (n > maxHealth) {
    errors.health = `Health cannot exceed ${maxHealth}%.`;
    return null;
  }
  return n;
}

export function evaluateRustDecay(input: RustDecayInput): {
  errors: RdFieldErrors;
  result: RustDecayResult | null;
} {
  const errors: RdFieldErrors = {};
  const material = getMaterialConfig(input.materialId as RustMaterialId);
  if (!material) {
    errors.materialId = 'Select a valid material.';
    return { errors, result: null };
  }

  const health = parseHealth(input.health, material.maxHealth, errors);
  if (health == null) return { errors, result: null };

  return {
    errors,
    result: calculateDecayEstimate(material.id, health),
  };
}
