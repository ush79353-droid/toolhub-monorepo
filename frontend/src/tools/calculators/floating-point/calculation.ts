/**
 * Floating-Point Calculator — IEEE 754 engine (float16 / float32 / float64).
 */

import {
  DISCLAIMER,
  FORMAT_SPECS,
  MODEL_NOTE,
  type FloatingPointResult,
  type FormatSpec,
  type FpClass,
  type FpFormat,
} from './types';

function padBits(bits: string, width: number): string {
  return bits.replace(/\s/g, '').padStart(width, '0').slice(-width);
}

export function bitsToHex(bits: string): string {
  const clean = bits.replace(/\s/g, '');
  const nibbles = Math.ceil(clean.length / 4);
  let hex = '';
  const padded = clean.padStart(nibbles * 4, '0');
  for (let i = 0; i < padded.length; i += 4) {
    hex += parseInt(padded.slice(i, i + 4), 2).toString(16).toUpperCase();
  }
  return hex;
}

export function groupBits(
  sign: string,
  exp: string,
  frac: string
): string {
  return `${sign} ${exp} ${frac}`;
}

/** Decode IEEE bits (unsigned BigInt bit pattern, MSB = sign). */
export function classifyAndDecode(
  bits: bigint,
  spec: FormatSpec
): {
  classification: FpClass;
  represented: number;
  signBit: string;
  exponentBits: string;
  fractionBits: string;
  storedExponent: number;
  actualExponent: number | null;
  significand: string;
} {
  const total = BigInt(spec.totalBits);
  const expW = BigInt(spec.expBits);
  const fracW = BigInt(spec.fracBits);
  const mask = (1n << total) - 1n;
  const v = bits & mask;

  const sign = Number((v >> (expW + fracW)) & 1n);
  const expField = Number((v >> fracW) & ((1n << expW) - 1n));
  const fracField = v & ((1n << fracW) - 1n);

  const signBit = String(sign);
  const exponentBits = padBits(expField.toString(2), spec.expBits);
  const fractionBits = padBits(fracField.toString(2), spec.fracBits);
  const expMax = (1 << spec.expBits) - 1;

  if (expField === expMax) {
    if (fracField === 0n) {
      return {
        classification: 'infinity',
        represented: sign ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
        signBit,
        exponentBits,
        fractionBits,
        storedExponent: expField,
        actualExponent: null,
        significand: '—',
      };
    }
    return {
      classification: 'nan',
      represented: Number.NaN,
      signBit,
      exponentBits,
      fractionBits,
      storedExponent: expField,
      actualExponent: null,
      significand: 'NaN payload',
    };
  }

  if (expField === 0) {
    if (fracField === 0n) {
      const z = sign ? -0 : 0;
      return {
        classification: 'zero',
        represented: z,
        signBit,
        exponentBits,
        fractionBits,
        storedExponent: 0,
        actualExponent: null,
        significand: '0',
      };
    }
    // Subnormal: (-1)^S × (0.F) × 2^(1-bias)
    const mant = Number(fracField) / 2 ** spec.fracBits;
    const represented =
      (sign ? -1 : 1) * mant * 2 ** (1 - spec.bias);
    return {
      classification: 'subnormal',
      represented,
      signBit,
      exponentBits,
      fractionBits,
      storedExponent: 0,
      actualExponent: 1 - spec.bias,
      significand: `0.${fractionBits}₂`,
    };
  }

  // Normalized: (-1)^S × (1.F) × 2^(E-bias)
  const actualExp = expField - spec.bias;
  const mant = 1 + Number(fracField) / 2 ** spec.fracBits;
  const represented = (sign ? -1 : 1) * mant * 2 ** actualExp;
  return {
    classification: 'normalized',
    represented,
    signBit,
    exponentBits,
    fractionBits,
    storedExponent: expField,
    actualExponent: actualExp,
    significand: `1.${fractionBits}₂`,
  };
}

/** Float64 bit pattern via DataView. */
export function float64ToBits(value: number): bigint {
  const buf = new ArrayBuffer(8);
  const view = new DataView(buf);
  view.setFloat64(0, value, false);
  return view.getBigUint64(0, false);
}

export function bitsToFloat64(bits: bigint): number {
  const buf = new ArrayBuffer(8);
  const view = new DataView(buf);
  view.setBigUint64(0, bits & 0xffffffffffffffffn, false);
  return view.getFloat64(0, false);
}

/** Float32 bit pattern via DataView. */
export function float32ToBits(value: number): number {
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setFloat32(0, value, false);
  return view.getUint32(0, false);
}

export function bitsToFloat32(bits: number): number {
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setUint32(0, bits >>> 0, false);
  return view.getFloat32(0, false);
}

/**
 * Convert float64 → IEEE 754 binary16 bits (round-to-nearest-even).
 * Handles NaN, Inf, zeros, normals, and subnormals.
 */
export function floatToFloat16Bits(value: number): number {
  if (Number.isNaN(value)) {
    return 0x7e00; // quiet NaN
  }
  const sign = value < 0 || Object.is(value, -0) ? 0x8000 : 0;
  if (!Number.isFinite(value)) {
    return sign | 0x7c00;
  }
  if (value === 0) {
    return sign;
  }

  const abs = Math.abs(value);

  // Overflow to Inf
  if (abs > 65504) {
    return sign | 0x7c00;
  }

  // Underflow toward subnormal / zero
  // min normal = 2^-14 ≈ 6.103515625e-5
  // min subnormal = 2^-24 ≈ 5.960464477539063e-8
  if (abs < 2 ** -24) {
    return sign; // underflow to zero
  }

  let exp: number;
  let frac: number;

  if (abs < 2 ** -14) {
    // Subnormal: value = frac / 2^10 * 2^-14 = frac * 2^-24
    exp = 0;
    const scaled = abs / 2 ** -24;
    frac = Math.round(scaled);
    if (frac > 0x3ff) {
      // Round up into min normal
      return sign | (1 << 10);
    }
    // Round-to-even for .5 ties: Math.round is half-up; fix ties
    const exact = scaled;
    if (exact - Math.floor(exact) === 0.5) {
      const floor = Math.floor(exact);
      frac = floor % 2 === 0 ? floor : floor + 1;
      if (frac > 0x3ff) return sign | (1 << 10);
    }
    return sign | frac;
  }

  // Normalized
  exp = Math.floor(Math.log2(abs));
  // Clamp exp into float16 normal range [-14, 15]
  if (exp > 15) return sign | 0x7c00;
  if (exp < -14) {
    // Should have been handled as subnormal
    exp = -14;
  }

  const mant = abs / 2 ** exp; // in [1, 2)
  // 10 fraction bits; round to nearest even
  let scaled = (mant - 1) * 2 ** 10;
  // Round to nearest even
  const lower = Math.floor(scaled);
  const fracPart = scaled - lower;
  if (fracPart > 0.5 || (fracPart === 0.5 && lower % 2 === 1)) {
    scaled = lower + 1;
  } else {
    scaled = lower;
  }

  if (scaled >= 2 ** 10) {
    // Mantissa overflow → bump exponent
    scaled = 0;
    exp += 1;
    if (exp > 15) return sign | 0x7c00;
  }

  const storedExp = exp + 15;
  frac = scaled & 0x3ff;
  return sign | (storedExp << 10) | frac;
}

export function float16BitsToNumber(bits: number): number {
  const sign = (bits >> 15) & 1;
  const exp = (bits >> 10) & 0x1f;
  const frac = bits & 0x3ff;
  const s = sign ? -1 : 1;

  if (exp === 0x1f) {
    if (frac === 0) return s * Infinity;
    return Number.NaN;
  }
  if (exp === 0) {
    if (frac === 0) return sign ? -0 : 0;
    return s * (frac / 2 ** 10) * 2 ** -14;
  }
  return s * (1 + frac / 2 ** 10) * 2 ** (exp - 15);
}

export function valueToBits(value: number, format: FpFormat): bigint {
  if (format === 'float64') {
    return float64ToBits(value);
  }
  if (format === 'float32') {
    return BigInt(float32ToBits(value) >>> 0);
  }
  return BigInt(floatToFloat16Bits(value) & 0xffff);
}

export function bitsToValue(bits: bigint, format: FpFormat): number {
  if (format === 'float64') {
    return bitsToFloat64(bits);
  }
  if (format === 'float32') {
    return bitsToFloat32(Number(bits & 0xffffffffn));
  }
  return float16BitsToNumber(Number(bits & 0xffffn));
}

export function parseBinaryBits(
  text: string,
  expectedWidth: number
): { bits: bigint | null; error?: string } {
  const clean = text.replace(/[\s_]/g, '');
  if (clean === '') {
    return { bits: null, error: 'Please enter a binary bit pattern.' };
  }
  if (!/^[01]+$/.test(clean)) {
    return {
      bits: null,
      error: 'Binary pattern may only contain 0 and 1.',
    };
  }
  if (clean.length > expectedWidth) {
    return {
      bits: null,
      error: `Expected at most ${expectedWidth} bits for this format.`,
    };
  }
  const padded = clean.padStart(expectedWidth, '0');
  return { bits: BigInt('0b' + padded) };
}

function formatNumberDisplay(n: number): string {
  if (Number.isNaN(n)) return 'NaN';
  if (n === Infinity) return '+Infinity';
  if (n === -Infinity) return '-Infinity';
  if (Object.is(n, -0)) return '-0';
  if (Object.is(n, 0)) return '0';
  // Prefer readable scientific for extremes
  const abs = Math.abs(n);
  if (abs !== 0 && (abs < 1e-6 || abs >= 1e15)) {
    return n.toExponential(12).replace(/\.?0+e/, 'e');
  }
  return Number(n.toPrecision(15)).toString();
}

function classLabel(c: FpClass): string {
  switch (c) {
    case 'normalized':
      return 'Normalized';
    case 'subnormal':
      return 'Subnormal';
    case 'zero':
      return 'Zero';
    case 'infinity':
      return 'Infinity';
    case 'nan':
      return 'NaN';
  }
}

export function generateFloatingPointResult(opts: {
  format: FpFormat;
  bits: bigint;
  originalValue: number | null;
}): FloatingPointResult {
  const spec = FORMAT_SPECS[opts.format];
  const decoded = classifyAndDecode(opts.bits, spec);
  const allBits = padBits(
    opts.bits.toString(2),
    spec.totalBits
  );
  const hex = bitsToHex(allBits);
  const represented = decoded.represented;

  let absoluteError: number | null = null;
  let relativeError: number | null = null;
  if (
    opts.originalValue != null &&
    Number.isFinite(opts.originalValue) &&
    Number.isFinite(represented)
  ) {
    absoluteError = opts.originalValue - represented;
    if (opts.originalValue !== 0) {
      relativeError = Math.abs(absoluteError) / Math.abs(opts.originalValue);
    }
  }

  const displayBitsGrouped = groupBits(
    decoded.signBit,
    decoded.exponentBits,
    decoded.fractionBits
  );

  return {
    format: opts.format,
    spec,
    classification: decoded.classification,
    originalValue: opts.originalValue,
    representedValue: represented,
    signBit: decoded.signBit,
    exponentBits: decoded.exponentBits,
    fractionBits: decoded.fractionBits,
    allBits,
    hex,
    storedExponent: decoded.storedExponent,
    actualExponent: decoded.actualExponent,
    significand: decoded.significand,
    absoluteError,
    relativeError,
    displayOriginal:
      opts.originalValue == null
        ? '—'
        : formatNumberDisplay(opts.originalValue),
    displayRepresented: formatNumberDisplay(represented),
    displayBitsGrouped,
    displayHex: `0x${hex}`,
    displayClass: classLabel(decoded.classification),
    displayError:
      absoluteError == null
        ? '—'
        : formatNumberDisplay(absoluteError),
    displayRelError:
      relativeError == null
        ? absoluteError != null && opts.originalValue === 0
          ? 'n/a (original is zero)'
          : '—'
        : relativeError.toExponential(6),
    summaryText: [
      'Floating-Point Calculator',
      `Format: ${spec.label}`,
      `Original: ${
        opts.originalValue == null
          ? '—'
          : formatNumberDisplay(opts.originalValue)
      }`,
      `Represented: ${formatNumberDisplay(represented)}`,
      `Bits: ${displayBitsGrouped}`,
      `Hex: 0x${hex}`,
      `Class: ${classLabel(decoded.classification)}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: FloatingPointResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export function getFormatSpec(format: FpFormat): FormatSpec {
  return FORMAT_SPECS[format];
}
