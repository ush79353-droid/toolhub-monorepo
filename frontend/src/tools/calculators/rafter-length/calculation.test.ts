import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRafterLength } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const worked = calculateRafterLength({
    goal: WORKED_EXAMPLE.inputs.goal,
    basis: WORKED_EXAMPLE.inputs.basis,
    riseM: WORKED_EXAMPLE.inputs.riseM,
    runM: WORKED_EXAMPLE.inputs.runM,
  });
  assert.ok(Math.abs(worked.riseM! - WORKED_EXAMPLE.outputs.riseM) < 1e-6);
  assert.ok(Math.abs(worked.runM! - WORKED_EXAMPLE.outputs.runM) < 1e-6);
  assert.ok(Math.abs(worked.pitchRatio! - WORKED_EXAMPLE.outputs.pitchRatio) < 1e-6);
  assert.ok(Math.abs(worked.rafterLengthM! - WORKED_EXAMPLE.outputs.rafterLengthM) < 1e-6);
}
