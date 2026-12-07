import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRafterLength } from './calculation';

describe('rafter-length', () => {
  it('3-4-5 rise/run → 5 m rafter', () => {
    const r = calculateRafterLength({
      goal: 'rafterLength',
      basis: 'rise',
      riseM: 3,
      runM: 4,
    });
    assert.equal(r.rafterLengthM, 5);
  });

  it('12 ft span at 4:12 pitch → ~6 ft 4 in', () => {
    const runM = (12 / 2) * 0.3048;
    const r = calculateRafterLength({
      goal: 'rafterLength',
      basis: 'pitch',
      runM,
      pitchPercent: (4 / 12) * 100,
    });
    const ft = r.rafterLengthM! / 0.3048;
    assert.ok(Math.abs(ft - (6 + 4 / 12)) < 0.02);
  });

  it('truss count ceil(L/s + 1)', () => {
    const r = calculateRafterLength({
      goal: 'trussCount',
      roofLengthM: 20 * 0.3048,
      spacingM: 2 * 0.3048,
      trussPrice: 100,
    });
    assert.equal(r.trussCount, 11);
    assert.equal(r.totalCost, 1100);
  });
});
