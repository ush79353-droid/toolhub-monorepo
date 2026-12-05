import { generateUptimeResult } from './calculation';
import type { UpFieldErrors, UptimeInput, UptimeResult } from './types';

export function validateUptimePercentage(raw: string): {
  value: number | null;
  error?: string;
} {
  const t = raw.trim().replace(/,/g, '').replace(/%/g, '');
  if (t === '') {
    return { value: null, error: 'Please enter a valid uptime percentage.' };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: 'Please enter a valid percentage.' };
  }
  if (n < 0) {
    return { value: null, error: 'Uptime cannot be less than 0%.' };
  }
  if (n > 100) {
    return { value: null, error: 'Uptime cannot exceed 100%.' };
  }
  return { value: n };
}

export function evaluateUptime(input: UptimeInput): {
  errors: UpFieldErrors;
  result: UptimeResult | null;
} {
  const errors: UpFieldErrors = {};
  const parsed = validateUptimePercentage(input.uptimePercent);
  if (parsed.value == null) {
    errors.uptimePercent = parsed.error;
    return { errors, result: null };
  }

  const result = generateUptimeResult({
    uptimePercent: parsed.value,
    displayMode: input.displayMode,
  });

  if (
    !Number.isFinite(result.daily.downtimeSeconds) ||
    !Number.isFinite(result.yearly.uptimeSeconds)
  ) {
    errors.form = 'Unable to calculate with the given values.';
    return { errors, result: null };
  }

  return { errors, result };
}
