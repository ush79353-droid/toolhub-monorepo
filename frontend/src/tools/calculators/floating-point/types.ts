/**
 * Floating-Point Calculator — types and defaults.
 */

export type FpFormat = 'float16' | 'float32' | 'float64';

export type FpMode =
  | 'decimal-to-binary'
  | 'binary-to-decimal'
  | 'representation'
  | 'precision'
  | 'ieee754';

export interface FormatSpec {
  id: FpFormat;
  label: string;
  totalBits: number;
  signBits: number;
  expBits: number;
  fracBits: number;
  bias: number;
  /** Approximate decimal digits of precision */
  decimalDigits: number;
  machineEpsilon: number;
  minNormal: number;
  minSubnormal: number;
  maxFinite: number;
}

export const FORMAT_SPECS: Record<FpFormat, FormatSpec> = {
  float16: {
    id: 'float16',
    label: 'IEEE 754 Half Precision (16-bit)',
    totalBits: 16,
    signBits: 1,
    expBits: 5,
    fracBits: 10,
    bias: 15,
    decimalDigits: 3.31,
    machineEpsilon: 2 ** -10,
    minNormal: 2 ** -14,
    minSubnormal: 2 ** -24,
    maxFinite: 65504,
  },
  float32: {
    id: 'float32',
    label: 'IEEE 754 Single Precision (32-bit)',
    totalBits: 32,
    signBits: 1,
    expBits: 8,
    fracBits: 23,
    bias: 127,
    decimalDigits: 7.22,
    machineEpsilon: 2 ** -23,
    minNormal: 2 ** -126,
    minSubnormal: 2 ** -149,
    maxFinite: (2 - 2 ** -23) * 2 ** 127,
  },
  float64: {
    id: 'float64',
    label: 'IEEE 754 Double Precision (64-bit)',
    totalBits: 64,
    signBits: 1,
    expBits: 11,
    fracBits: 52,
    bias: 1023,
    decimalDigits: 15.95,
    machineEpsilon: Number.EPSILON,
    minNormal: 2 ** -1022,
    minSubnormal: Number.MIN_VALUE,
    maxFinite: Number.MAX_VALUE,
  },
};

export const MODE_OPTIONS: readonly { value: FpMode; label: string }[] = [
  { value: 'decimal-to-binary', label: 'Decimal to binary floating-point' },
  { value: 'binary-to-decimal', label: 'Binary floating-point to decimal' },
  { value: 'representation', label: 'Floating-point representation' },
  { value: 'precision', label: 'Floating-point precision analysis' },
  { value: 'ieee754', label: 'IEEE 754 conversion' },
];

export const FORMAT_OPTIONS: readonly { value: FpFormat; label: string }[] = [
  { value: 'float16', label: FORMAT_SPECS.float16.label },
  { value: 'float32', label: FORMAT_SPECS.float32.label },
  { value: 'float64', label: FORMAT_SPECS.float64.label },
];

export interface FloatingPointInput {
  mode: FpMode;
  format: FpFormat;
  /** Decimal / scientific input (decimal modes) */
  decimalText: string;
  /** Binary bit string (binary-to-decimal mode) */
  binaryText: string;
  precisionOpen: boolean;
}

export type FpClass =
  | 'normalized'
  | 'subnormal'
  | 'zero'
  | 'infinity'
  | 'nan';

export interface FloatingPointResult {
  format: FpFormat;
  spec: FormatSpec;
  classification: FpClass;
  originalValue: number | null;
  representedValue: number;
  signBit: string;
  exponentBits: string;
  fractionBits: string;
  allBits: string;
  hex: string;
  storedExponent: number;
  actualExponent: number | null;
  significand: string;
  absoluteError: number | null;
  relativeError: number | null;
  displayOriginal: string;
  displayRepresented: string;
  displayBitsGrouped: string;
  displayHex: string;
  displayClass: string;
  displayError: string;
  displayRelError: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type FpFieldErrors = {
  decimalText?: string;
  binaryText?: string;
  form?: string;
};

export const GUIDANCE_NOTE =
  'Enter a decimal (or IEEE bit pattern in binary mode), pick Float16 / Float32 / Float64, and inspect sign, exponent, fraction, hex, and rounding error.';

export const MODEL_NOTE =
  'Float16/32 use explicit IEEE conversion with round-to-nearest-even. Float64 inspects JavaScript’s native IEEE 754 double bits.';

export const DISCLAIMER =
  'Educational IEEE 754 inspector. Intermediate JS Number uses float64; half/single encodings are computed explicitly, not by formatting strings.';

/** Article example: 12.5 → Float32 */
export function createEmptyInput(): FloatingPointInput {
  return {
    mode: 'ieee754',
    format: 'float32',
    decimalText: '12.5',
    binaryText: '',
    precisionOpen: false,
  };
}

export function createBlankInput(): FloatingPointInput {
  return {
    mode: 'ieee754',
    format: 'float32',
    decimalText: '',
    binaryText: '',
    precisionOpen: false,
  };
}
