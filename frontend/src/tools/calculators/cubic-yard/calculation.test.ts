import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCubicYard } from './calculation';

describe('cubic-yard', () => {
  it('box 20×3×0.25 ft → ≈0.5556 yd³', () => {
    const r = calculateCubicYard({
      shape: 'box',
      lengthFt: 20,
      widthFt: 3,
      heightFt: 0.25,
      pricePerYd3Pkr: 1000,
    });
    assert.equal(r.volumeYd3, Math.round((15 / 27) * 1e6) / 1e6);
    assert.equal(r.totalPricePkr, Math.round((15 / 27) * 1000 * 100) / 100);
  });

  it('square pyramid Omni 4×4×6.5 → ≈1.284 yd³', () => {
    const r = calculateCubicYard({
      shape: 'pyramid',
      lengthFt: 4,
      widthFt: 4,
      heightFt: 6.5,
    });
    assert.ok(Math.abs(r.volumeYd3 - 1.284) < 0.002);
  });
});
