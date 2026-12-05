import { generateEdpiResult } from './calculation';
import type { EdpiFieldErrors, EdpiInput, EdpiResult } from './types';
import { getGameConfig } from './types';

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: `Please enter ${label}.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `Please enter a valid numeric ${label}.` };
  }
  if (!(n > 0)) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return { value: n };
}

export function evaluateEdpi(input: EdpiInput): {
  errors: EdpiFieldErrors;
  result: EdpiResult | null;
} {
  const errors: EdpiFieldErrors = {};
  const cfg = getGameConfig(input.game);

  const dpi = parsePositive(input.mouseDpi, 'mouse DPI');
  if (dpi.error) errors.mouseDpi = dpi.error;

  const sensRaw = input.sensitivity.trim().replace(/,/g, '').replace(/%$/, '');
  if (sensRaw === '') {
    errors.sensitivity = 'Please enter in-game sensitivity.';
  } else {
    const n = Number(sensRaw);
    if (!Number.isFinite(n)) {
      errors.sensitivity = 'Please enter a valid numeric sensitivity.';
    } else if (cfg.usesPercent) {
      if (n < 0 || n > 100) {
        errors.sensitivity =
          'Fortnite sensitivity must be between 0% and 100%.';
      } else if (!(n > 0)) {
        errors.sensitivity = 'Sensitivity must be greater than zero.';
      }
    } else if (!(n > 0)) {
      errors.sensitivity = 'Sensitivity must be greater than zero.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const dpiVal = dpi.value!;
  const sensVal = Number(sensRaw);

  const result = generateEdpiResult({
    game: input.game,
    dpi: dpiVal,
    sensitivity: sensVal,
  });

  return { errors, result };
}
