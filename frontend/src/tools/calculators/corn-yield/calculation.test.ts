import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCornYield } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('corn-yield', () => {
  it('800 KPE × 30 ears × medium → 266.666… bu/ac', () => {
    const r = calculateCornYield({
      kernelsPerEar: 800,
      earsInSample: 30,
      fieldAcres: 10,
      kernelSize: 'medium',
    });
    const expected = (800 * 30 * 1000) / 90_000;
    assert.ok(Math.abs(r.yieldPerAcreBu - expected) < 1e-3);
    assert.ok(Math.abs(r.totalYieldBu - expected * 10) < 1e-2);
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

  it('worked example matches engine', () => {
    const r = calculateCornYield({ ...WORKED_EXAMPLE.inputs });
    assert.ok(Math.abs(r.yieldPerAcreBu - WORKED_EXAMPLE.outputs.yieldPerAcreBu) < 1e-6);
    assert.ok(Math.abs(r.totalYieldBu - WORKED_EXAMPLE.outputs.totalYieldBu) < 1e-6);
    assert.equal(r.profit, WORKED_EXAMPLE.outputs.profit);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
