import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSquareYards, M2_PER_YD2 } from './calculation';

describe('square-yards', () => {
  it('1 m × 1 m → 1/0.83612736 yd²', () => {
    const r = calculateSquareYards({
      length: 1,
      lengthUnit: 'm',
      width: 1,
      widthUnit: 'm',
      pricePerYd2: 0,
    });
    const expected = Math.round((1 / M2_PER_YD2) * 1e6) / 1e6;
    assert.equal(r.yardageYd2, expected);
  });

  it('120 ft × 120 ft → 1600 yd² (Omni example)', () => {
    const r = calculateSquareYards({
      length: 120,
      lengthUnit: 'ft',
      width: 120,
      widthUnit: 'ft',
      pricePerYd2: 2,
    });
    // 120 ft = 40 yd → 1600 yd²
    assert.ok(Math.abs(r.yardageYd2 - 1600) < 1e-6);
    assert.equal(r.estimatedPricePkr, 3200);
  });

  it('3 m × 4 m @ 100 PKR/yd²', () => {
    const r = calculateSquareYards({
      length: 3,
      lengthUnit: 'm',
      width: 4,
      widthUnit: 'm',
      pricePerYd2: 100,
    });
    const yd2 = Math.round((12 / M2_PER_YD2) * 1e6) / 1e6;
    assert.equal(r.yardageYd2, yd2);
    assert.equal(r.estimatedPricePkr, Math.round(yd2 * 100 * 100) / 100);
  });

  it('rejects non-positive length', () => {
    assert.throws(() =>
      calculateSquareYards({
        length: 0,
        lengthUnit: 'm',
        width: 1,
        widthUnit: 'm',
        pricePerYd2: 0,
      }),
    );
  });
});
