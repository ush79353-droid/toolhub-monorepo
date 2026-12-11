import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  bitsToHex,
  float16BitsToNumber,
  float32ToBits,
  float64ToBits,
  floatToFloat16Bits,
  generateFloatingPointResult,
  valueToBits,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateFloatingPoint } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function bits32(n: number): string {
  return float32ToBits(n).toString(2).padStart(32, '0');
}

describe('Float32 IEEE fixtures', () => {
  it('TEST 1 — 12.5 → 01000001010010000000000000000000 / 41480000', () => {
    const bits = float32ToBits(12.5);
    assert.equal(bits.toString(2).padStart(32, '0'), '01000001010010000000000000000000');
    assert.equal(bitsToHex(bits.toString(2).padStart(32, '0')), '41480000');
  });

  it('TEST 2 — 1.0 Float32', () => {
    assert.equal(bits32(1), '00111111100000000000000000000000');
  });

  it('TEST 3 — -12.5 sign bit', () => {
    const b = bits32(-12.5);
    assert.equal(b[0], '1');
    assert.equal(b.slice(1), '1000001010010000000000000000000');
  });

  it('TEST 4 — 0.5 Float32', () => {
    assert.equal(bits32(0.5), '00111111000000000000000000000000');
  });

  it('TEST 5 — 0.125 Float32', () => {
    assert.equal(bits32(0.125), '00111110000000000000000000000000');
  });
});

describe('Float64 / Float16 fixtures', () => {
  it('TEST 6 — 12.5 Float64 hex 4029000000000000', () => {
    const bits = float64ToBits(12.5);
    assert.equal(
      bitsToHex(bits.toString(2).padStart(64, '0')),
      '4029000000000000'
    );
  });

  it('TEST 7 — Float16 of 1 → 3C00', () => {
    const bits = floatToFloat16Bits(1);
    assert.equal(bits.toString(16).toUpperCase(), '3C00');
    assert.equal(float16BitsToNumber(bits), 1);
  });

  it('Float16 of 12.5', () => {
    // 12.5 = 1.1001 × 2^3 → exp=3+15=18=10010, frac=1001000000
    const bits = floatToFloat16Bits(12.5);
    assert.equal(bits.toString(16).toUpperCase(), '4A40');
    assert.equal(float16BitsToNumber(bits), 12.5);
  });
});

describe('specials', () => {
  it('TEST 10 — signed zero Float32', () => {
    const pz = float32ToBits(0);
    const nz = float32ToBits(-0);
    assert.equal(pz, 0);
    assert.equal(nz >>> 0, 0x80000000);
  });

  it('TEST 11 — Infinity Float32', () => {
    assert.equal(float32ToBits(Infinity) >>> 0, 0x7f800000);
    assert.equal(float32ToBits(-Infinity) >>> 0, 0xff800000);
  });

  it('TEST 12 — NaN Float32 is all-exp-ones with nonzero frac', () => {
    const bits = float32ToBits(Number.NaN) >>> 0;
    assert.equal((bits >>> 23) & 0xff, 0xff);
    assert.ok((bits & 0x7fffff) !== 0);
  });

  it('TEST 9 — Float32 min subnormal bits decode', () => {
    const bits = 1n; // smallest positive subnormal float32
    const r = generateFloatingPointResult({
      format: 'float32',
      bits,
      originalValue: null,
    });
    assert.equal(r.classification, 'subnormal');
    assert.ok(r.representedValue > 0);
  });
});

describe('evaluateFloatingPoint', () => {
  it('defaults 12.5 float32', () => {
    const { result, errors } = evaluateFloatingPoint(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result.hex, '41480000');
    assert.equal(result.displayHex, '0x41480000');
    assert.equal(result.absoluteError, 0);
  });

  it('TEST 15 — invalid input', () => {
    const { result, errors } = evaluateFloatingPoint({
      ...createEmptyInput(),
      decimalText: 'not-a-number',
    });
    assert.equal(result, null);
    assert.ok(errors.decimalText);
  });

  it('binary-to-decimal mode', () => {
    const { result, errors } = evaluateFloatingPoint({
      ...createEmptyInput(),
      mode: 'binary-to-decimal',
      binaryText: '01000001010010000000000000000000',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.representedValue, 12.5);
  });

  it('format switch float16', () => {
    const { result } = evaluateFloatingPoint({
      ...createEmptyInput(),
      format: 'float16',
      decimalText: '1',
    });
    assert.equal(result?.hex, '3C00');
  });

  it('0.1 float32 has nonzero rounding error', () => {
    const bits = valueToBits(0.1, 'float32');
    const r = generateFloatingPointResult({
      format: 'float32',
      bits,
      originalValue: 0.1,
    });
    // 0.1 is not exactly representable in binary32 when sourced from float64 0.1
    // Actually float32(0.1) may equal the float64 view of that float32 when original is already coerced...
    // original 0.1 is float64; represented is float32 rounded — error should be non-zero
    assert.ok(r.absoluteError !== 0);
  });
});

const workedBits = valueToBits(
  WORKED_EXAMPLE.inputs.value,
  WORKED_EXAMPLE.inputs.format
);
const worked = generateFloatingPointResult({
  format: WORKED_EXAMPLE.inputs.format,
  bits: workedBits,
  originalValue: WORKED_EXAMPLE.inputs.value,
});
assert.equal(
  workedBits.toString(2).padStart(32, '0'),
  WORKED_EXAMPLE.outputs.bitString
);
assert.equal(worked.hex, WORKED_EXAMPLE.outputs.hex);
assert.equal(worked.displayHex, WORKED_EXAMPLE.outputs.displayHex);
assert.equal(worked.classification, WORKED_EXAMPLE.outputs.classification);
assert.equal(worked.representedValue, WORKED_EXAMPLE.outputs.representedValue);
assert.equal(worked.signBit, WORKED_EXAMPLE.outputs.signBit);
assert.equal(worked.exponentBits, WORKED_EXAMPLE.outputs.exponentBits);
assert.equal(worked.fractionBits, WORKED_EXAMPLE.outputs.fractionBits);
assert.equal(worked.absoluteError, WORKED_EXAMPLE.outputs.absoluteError);
