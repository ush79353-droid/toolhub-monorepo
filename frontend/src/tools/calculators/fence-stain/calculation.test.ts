import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFenceStain } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fence-stain', () => {
  it('picket one side transparent: L×H / coverage', () => {
    const r = calculateFenceStain({
      fenceType: 'picket',
      lengthM: 20,
      heightM: 1.5,
      sides: 'one',
      finish: 'transparent',
      coverageM2PerL: 8,
      pricePerL: 500,
    });
    // 30 / 8 = 3.75
    assert.equal(r.stainAreaM2, 30);
    assert.equal(r.liters, 3.75);
    assert.equal(r.totalCost, 1875);
  });

  it('box both sides solid applies 1.5×2×2', () => {
    const r = calculateFenceStain({
      fenceType: 'box',
      lengthM: 10,
      heightM: 2,
      sides: 'both',
      finish: 'solid',
      coverageM2PerL: 8,
      pricePerL: null,
    });
    // face 20 ×1.5 ×2 ×2 = 120
    assert.equal(r.stainAreaM2, 120);
    assert.equal(r.liters, 15);
    assert.equal(r.coats, 2);
  });
});

const worked = calculateFenceStain({ ...WORKED_EXAMPLE.inputs });
assert.equal(worked.faceAreaM2, WORKED_EXAMPLE.outputs.faceAreaM2);
assert.equal(worked.stainAreaM2, WORKED_EXAMPLE.outputs.stainAreaM2);
assert.equal(worked.coats, WORKED_EXAMPLE.outputs.coats);
assert.ok(Math.abs(worked.liters - WORKED_EXAMPLE.outputs.liters) < 1e-6);
assert.equal(worked.totalCost, WORKED_EXAMPLE.outputs.totalCost);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);