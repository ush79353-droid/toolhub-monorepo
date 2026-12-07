import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCornYield } from './calculation';

describe('corn-yield', () => {
  it('800 KPE × 30 ears × medium → 266.666… bu/ac', () => {
    const r = calculateCornYield({
      kernelsPerEar: 800,
      earsInSample: 30,
      fieldAcres: 10,
      kernelSize: 'medium',
    });
    const expected = (800 * 30 * 1000) / 90_000;
    assert.ok(Math.abs(r.yieldPerAcreBu - expected) < 1e-6);
    assert.ok(Math.abs(r.totalYieldBu - expected * 10) < 1e-4);
  });

  it('profit = total × price', () => {
    const r = calculateCornYield({
      kernelsPerEar: 800,
      earsInSample: 30,
      fieldAcres: 1,
      kernelSize: 'medium',
      pricePerBushel: 4,
    });
    assert.ok(r.profit != null);
    assert.ok(Math.abs(r.profit! - r.totalYieldBu * 4) < 0.02);
  });

  it('rejects non-positive ears', () => {
    assert.throws(() =>
      calculateCornYield({
        kernelsPerEar: 800,
        earsInSample: 0,
        fieldAcres: 1,
        kernelSize: 'small',
      }),
    );
  });
});
