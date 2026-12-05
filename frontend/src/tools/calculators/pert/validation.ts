import { generatePertResult, toHours } from './calculation';
import {
  PERT_TIME_UNITS,
  type PertFieldErrors,
  type PertInput,
  type PertResult,
  type PertTimeUnit,
} from './types';

const MAX_HOURS = 24 * 365 * 100; // ~100 years

function parsePositive(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

function isUnit(v: string): v is PertTimeUnit {
  return PERT_TIME_UNITS.some((u) => u.id === v);
}

export function evaluatePert(input: PertInput): {
  errors: PertFieldErrors;
  result: PertResult | null;
} {
  const errors: PertFieldErrors = {};

  if (
    !isUnit(input.optimisticUnit) ||
    !isUnit(input.pessimisticUnit) ||
    !isUnit(input.mostProbableUnit) ||
    !isUnit(input.desiredUnit)
  ) {
    return {
      errors: { form: 'Please select valid time units.' },
      result: null,
    };
  }

  const o = parsePositive(input.optimistic);
  if (o.blank) errors.optimistic = 'Please enter the optimistic estimate.';
  else if (o.invalid || o.value == null) {
    errors.optimistic = 'Please enter a valid optimistic estimate.';
  } else if (!(o.value > 0)) {
    errors.optimistic = 'Optimistic estimate must be greater than zero.';
  }

  const m = parsePositive(input.mostProbable);
  if (m.blank) errors.mostProbable = 'Please enter the most probable estimate.';
  else if (m.invalid || m.value == null) {
    errors.mostProbable = 'Please enter a valid most probable estimate.';
  } else if (!(m.value > 0)) {
    errors.mostProbable = 'Most probable estimate must be greater than zero.';
  }

  const p = parsePositive(input.pessimistic);
  if (p.blank) errors.pessimistic = 'Please enter the pessimistic estimate.';
  else if (p.invalid || p.value == null) {
    errors.pessimistic = 'Please enter a valid pessimistic estimate.';
  } else if (!(p.value > 0)) {
    errors.pessimistic = 'Pessimistic estimate must be greater than zero.';
  }

  const d = parsePositive(input.desired);
  let desiredHours: number | null = null;
  if (!d.blank) {
    if (d.invalid || d.value == null) {
      errors.desired = 'Please enter a valid desired completion time.';
    } else if (!(d.value > 0)) {
      errors.desired = 'Desired completion time must be greater than zero.';
    } else {
      desiredHours = toHours(d.value, input.desiredUnit);
      if (desiredHours > MAX_HOURS) {
        errors.desired = 'Desired completion time is too large.';
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const optimisticHours = toHours(o.value!, input.optimisticUnit);
  const mostProbableHours = toHours(m.value!, input.mostProbableUnit);
  const pessimisticHours = toHours(p.value!, input.pessimisticUnit);

  if (
    optimisticHours > MAX_HOURS ||
    mostProbableHours > MAX_HOURS ||
    pessimisticHours > MAX_HOURS
  ) {
    return {
      errors: { form: 'One or more estimates are too large.' },
      result: null,
    };
  }

  if (optimisticHours > mostProbableHours) {
    errors.optimistic =
      'Optimistic time cannot exceed the most probable estimate (after unit conversion).';
  }
  if (mostProbableHours > pessimisticHours) {
    errors.mostProbable =
      'Most probable time cannot exceed the pessimistic estimate (after unit conversion).';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generatePertResult({
        optimisticHours,
        mostProbableHours,
        pessimisticHours,
        desiredHours,
        displayUnit: input.mostProbableUnit,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate PERT estimates.' },
      result: null,
    };
  }
}
