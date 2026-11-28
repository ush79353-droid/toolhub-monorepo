import { calculateNntFromRisks } from './calculation';
import type { NntFieldErrors, NntInput, NntResult } from './types';

export interface NntValidation {
  errors: NntFieldErrors;
  result: NntResult | null;
}

export function validateNntInput(input: NntInput): NntValidation {
  const errors: NntFieldErrors = {};

  if (input.mode === 'percent') {
    if (input.controlPctRaw.trim() === '' || input.experimentalPctRaw.trim() === '') {
      return { errors: {}, result: null };
    }
    const c = Number(input.controlPctRaw);
    const e = Number(input.experimentalPctRaw);
    if (!Number.isFinite(c) || c < 0 || c > 100) {
      errors.controlPctRaw = 'Enter a percentage between 0 and 100.';
    }
    if (!Number.isFinite(e) || e < 0 || e > 100) {
      errors.experimentalPctRaw = 'Enter a percentage between 0 and 100.';
    }
    if (Object.keys(errors).length > 0) return { errors, result: null };
    return {
      errors: {},
      result: calculateNntFromRisks(c / 100, e / 100),
    };
  }

  if (
    input.controlEventsRaw.trim() === '' ||
    input.controlTotalRaw.trim() === '' ||
    input.experimentalEventsRaw.trim() === '' ||
    input.experimentalTotalRaw.trim() === ''
  ) {
    return { errors: {}, result: null };
  }

  const ce = Number(input.controlEventsRaw);
  const ct = Number(input.controlTotalRaw);
  const ee = Number(input.experimentalEventsRaw);
  const et = Number(input.experimentalTotalRaw);

  if (!Number.isFinite(ce) || ce < 0) errors.controlEventsRaw = 'Enter a non-negative event count.';
  if (!Number.isFinite(ct) || ct <= 0) errors.controlTotalRaw = 'Enter a positive total.';
  if (!Number.isFinite(ee) || ee < 0) errors.experimentalEventsRaw = 'Enter a non-negative event count.';
  if (!Number.isFinite(et) || et <= 0) errors.experimentalTotalRaw = 'Enter a positive total.';
  if (!errors.controlEventsRaw && !errors.controlTotalRaw && ce > ct) {
    errors.controlEventsRaw = 'Events cannot exceed total.';
  }
  if (!errors.experimentalEventsRaw && !errors.experimentalTotalRaw && ee > et) {
    errors.experimentalEventsRaw = 'Events cannot exceed total.';
  }
  if (Object.keys(errors).length > 0) return { errors, result: null };

  return {
    errors: {},
    result: calculateNntFromRisks(ce / ct, ee / et),
  };
}
