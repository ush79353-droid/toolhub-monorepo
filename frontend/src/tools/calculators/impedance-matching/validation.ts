import {
  convertImpedanceMatching,
  frequencyToHz,
} from './calculation';
import type {
  ImpedanceMatchingInput,
  ImpedanceMatchingResult,
  ImFieldErrors,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function evaluateImpedanceMatching(input: ImpedanceMatchingInput): {
  errors: ImFieldErrors;
  result: ImpedanceMatchingResult | null;
} {
  const errors: ImFieldErrors = {};

  const freq = parseNum(input.frequency);
  const rs = parseNum(input.rs);
  const xs = parseNum(input.xs);
  const rl = parseNum(input.rl);
  const xl = parseNum(input.xl);
  const q = parseNum(input.qFactor);

  if (input.frequency.trim() === '') {
    return { errors, result: null };
  }
  if (freq === null || !(freq > 0)) {
    errors.frequency = 'Enter a positive frequency.';
  }
  if (rs === null || !(rs > 0)) {
    errors.rs = 'Source resistance must be a positive number.';
  }
  if (xs === null) {
    errors.xs = 'Enter source reactance (use 0 if none).';
  }
  if (rl === null || !(rl > 0)) {
    errors.rl = 'Load resistance must be a positive number.';
  }
  if (xl === null) {
    errors.xl = 'Enter load reactance (use 0 if none).';
  }
  if (input.circuitType !== 'l-match') {
    if (q === null || !(q > 0)) {
      errors.qFactor = 'Q factor must be greater than zero for Pi/T-match.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const freqHz = frequencyToHz(freq!, input.freqUnit);
  const converted = convertImpedanceMatching({
    circuitType: input.circuitType,
    freqHz,
    rs: rs!,
    xs: xs!,
    rl: rl!,
    xl: xl!,
    qFactor: q ?? 0,
    dcMode: input.dcMode,
  });

  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
