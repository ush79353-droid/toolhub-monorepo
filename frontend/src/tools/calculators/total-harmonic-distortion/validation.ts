import {
  attenuationDbToThdPercent,
  formatDb,
  formatThdPercent,
  generateThdResult,
  thdPercentToAttenuationDb,
} from './calculation';
import type { ThdFieldErrors, ThdInput, ThdResult } from './types';

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  // Reject bare signs / incomplete decimals as invalid once non-empty-ish
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function evaluateThd(input: ThdInput): {
  errors: ThdFieldErrors;
  next: ThdInput;
  result: ThdResult | null;
} {
  const errors: ThdFieldErrors = {};
  const next: ThdInput = { ...input };

  if (input.lastEdited === null) {
    return { errors, next, result: null };
  }

  if (input.lastEdited === 'thdPercent') {
    const p = parseNumber(input.thdPercent);
    if (p.blank) {
      next.attenuationDb = '';
      return { errors, next, result: null };
    }
    if (p.invalid || p.value === null) {
      errors.thdPercent = 'Enter a valid number for THD (%).';
      return { errors, next, result: null };
    }
    if (p.value < 0) {
      errors.thdPercent = 'THD percentage cannot be negative.';
      return { errors, next, result: null };
    }
    if (p.value === 0) {
      next.attenuationDb = '';
      return {
        errors,
        next,
        result: generateThdResult({
          attenuationDb: null,
          thdPercent: 0,
          zeroDistortion: true,
        }),
      };
    }
    const db = thdPercentToAttenuationDb(p.value);
    if (!Number.isFinite(db)) {
      errors.thdPercent = 'THD value produces a non-finite attenuation.';
      return { errors, next, result: null };
    }
    next.attenuationDb = formatDb(db);
    return {
      errors,
      next,
      result: generateThdResult({
        attenuationDb: db,
        thdPercent: p.value,
        zeroDistortion: false,
      }),
    };
  }

  // lastEdited === 'attenuationDb'
  const p = parseNumber(input.attenuationDb);
  if (p.blank) {
    next.thdPercent = '';
    return { errors, next, result: null };
  }
  if (p.invalid || p.value === null) {
    errors.attenuationDb = 'Enter a valid number for attenuation (dB).';
    return { errors, next, result: null };
  }
  const thd = attenuationDbToThdPercent(p.value);
  if (!Number.isFinite(thd) || thd < 0) {
    errors.attenuationDb = 'Attenuation produces a non-finite THD value.';
    return { errors, next, result: null };
  }
  next.thdPercent = formatThdPercent(thd);
  return {
    errors,
    next,
    result: generateThdResult({
      attenuationDb: p.value,
      thdPercent: thd,
      zeroDistortion: thd === 0,
    }),
  };
}
