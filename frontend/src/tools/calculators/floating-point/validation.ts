import {
  generateFloatingPointResult,
  parseBinaryBits,
  valueToBits,
} from './calculation';
import { FORMAT_SPECS } from './types';
import type {
  FloatingPointInput,
  FloatingPointResult,
  FpFieldErrors,
} from './types';

function parseDecimal(raw: string): {
  value: number | null;
  error?: string;
} {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: 'Please enter a number.' };
  }
  // Allow Infinity / -Infinity / NaN as intentional IEEE inputs
  const lower = t.toLowerCase();
  if (lower === 'inf' || lower === '+inf' || lower === 'infinity') {
    return { value: Infinity };
  }
  if (lower === '-inf' || lower === '-infinity') {
    return { value: -Infinity };
  }
  if (lower === 'nan') {
    return { value: Number.NaN };
  }

  const n = Number(t);
  if (!Number.isFinite(n) && t !== 'NaN') {
    // Number('1e309') → Infinity is ok; Number('abc') → NaN
    if (Number.isNaN(n)) {
      return {
        value: null,
        error: 'Please enter a valid number (decimals and scientific notation OK).',
      };
    }
  }
  return { value: n };
}

export function evaluateFloatingPoint(input: FloatingPointInput): {
  errors: FpFieldErrors;
  result: FloatingPointResult | null;
} {
  const errors: FpFieldErrors = {};
  const spec = FORMAT_SPECS[input.format];
  const binaryMode = input.mode === 'binary-to-decimal';

  if (binaryMode) {
    const parsed = parseBinaryBits(input.binaryText, spec.totalBits);
    if (parsed.error) {
      errors.binaryText = parsed.error;
      return { errors, result: null };
    }
    const bits = parsed.bits!;
    const result = generateFloatingPointResult({
      format: input.format,
      bits,
      originalValue: null,
    });
    return { errors, result };
  }

  const dec = parseDecimal(input.decimalText);
  if (dec.error) {
    errors.decimalText = dec.error;
    return { errors, result: null };
  }
  const original = dec.value!;
  const bits = valueToBits(original, input.format);
  const result = generateFloatingPointResult({
    format: input.format,
    bits,
    originalValue: original,
  });
  return { errors, result };
}
