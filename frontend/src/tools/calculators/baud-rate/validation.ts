import {
  calculateASKBaudRate,
  calculateFSKBaudRate,
  calculateSimpleBaudRate,
  calculateSymbolFrequency,
  convertBaudUnits,
  convertFrequencyUnits,
  generateBaudResult,
} from './calculation';
import type {
  BaudRateInput,
  BaudRateResult,
  BrFieldErrors,
} from './types';

function parsePositive(
  raw: string,
  label: string,
  errors: BrFieldErrors,
  key: keyof BrFieldErrors
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (n < 0) {
    errors[key] = `${label} cannot be negative.`;
    return null;
  }
  if (!(n > 0)) {
    errors[key] = `${label} must be greater than zero.`;
    return null;
  }
  if (n > 1e18) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluateBaudRate(input: BaudRateInput): {
  errors: BrFieldErrors;
  result: BaudRateResult | null;
} {
  const errors: BrFieldErrors = {};
  const { method } = input;

  if (method === 'simple') {
    const rb = parsePositive(
      input.bitsPerSecond,
      'bits per second',
      errors,
      'bitsPerSecond'
    );
    const k = parsePositive(
      input.bitsPerSymbol,
      'bits per symbol',
      errors,
      'bitsPerSymbol'
    );
    if (rb == null || k == null) return { errors, result: null };
    const baudBd = calculateSimpleBaudRate(rb, k);
    if (!Number.isFinite(baudBd)) {
      errors.form = 'Unable to calculate baud rate.';
      return { errors, result: null };
    }
    return {
      errors,
      result: generateBaudResult({
        method: 'simple',
        baudBd,
        bitsPerSymbol: k,
      }),
    };
  }

  if (method === 'ask') {
    const bw = parsePositive(
      input.askBandwidth,
      'ASK bandwidth',
      errors,
      'askBandwidth'
    );
    if (bw == null) return { errors, result: null };
    const hz = convertFrequencyUnits(bw, input.askUnit);
    const baudBd = calculateASKBaudRate(hz);
    return {
      errors,
      result: generateBaudResult({ method: 'ask', baudBd }),
    };
  }

  if (method === 'fsk') {
    const bw = parsePositive(
      input.fskBandwidth,
      'FSK bandwidth',
      errors,
      'fskBandwidth'
    );
    const sep = parsePositive(
      input.frequencySeparation,
      'frequency separation',
      errors,
      'frequencySeparation'
    );
    const k = parsePositive(
      input.fskBitsPerSymbol,
      'bits per symbol',
      errors,
      'fskBitsPerSymbol'
    );
    if (bw == null || sep == null || k == null) {
      return { errors, result: null };
    }
    const bwHz = convertFrequencyUnits(bw, input.fskBwUnit);
    const sepHz = convertFrequencyUnits(sep, input.fskSepUnit);
    if (!(bwHz > sepHz)) {
      errors.fskBandwidth =
        'FSK bandwidth must be greater than frequency separation for this model.';
      return { errors, result: null };
    }
    const baudBd = calculateFSKBaudRate(bwHz, sepHz);
    if (!(baudBd > 0) || !Number.isFinite(baudBd)) {
      errors.form = 'Estimated baud rate is not positive under this FSK model.';
      return { errors, result: null };
    }
    return {
      errors,
      result: generateBaudResult({
        method: 'fsk',
        baudBd,
        bitsPerSymbol: k,
      }),
    };
  }

  // frequency
  const b = parsePositive(input.baudRate, 'baud rate', errors, 'baudRate');
  if (b == null) return { errors, result: null };
  const baudBd = convertBaudUnits(b, input.baudUnit);
  const fs = calculateSymbolFrequency(baudBd);
  return {
    errors,
    result: generateBaudResult({ method: 'frequency', symbolFreq: fs }),
  };
}
