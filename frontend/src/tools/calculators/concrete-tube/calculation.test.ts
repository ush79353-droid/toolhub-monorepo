import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateConcreteTube } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('concrete-tube', () => {
  it('hollow cylinder V=πh(Do²−Di²)/4', () => {
    const expected =
      (Math.PI * 2 * (1 ** 2 - 0.5 ** 2)) / 4;
    const r = calculateConcreteTube({
      outerDiameterM: 1,
      innerDiameterM: 0.5,
      heightM: 2,
      quantity: 1,
      densityKgM3: 2400,
      bagSizeKg: 27,
      wastePct: 0,
    });
    assert.equal(r.volumeM3, Math.round(expected * 1e6) / 1e6);
    assert.equal(r.bagsNeeded, Math.ceil((expected * 2400) / 27 - 1e-12));
  });

  it('rejects inner ≥ outer', () => {
    assert.throws(() =>
      calculateConcreteTube({
        outerDiameterM: 1,
        innerDiameterM: 1,
        heightM: 2,
        quantity: 1,
        densityKgM3: 2400,
        bagSizeKg: 27,
        wastePct: 0,
      }),
    );
  });
});

{
  const r = calculateConcreteTube({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(
    Math.abs(r.volumeWithWasteM3 - WORKED_EXAMPLE.outputs.volumeWithWasteM3) <
      1e-6,
  );
  assert.ok(Math.abs(r.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
  assert.equal(r.bagsNeeded, WORKED_EXAMPLE.outputs.bagsNeeded);
  assert.equal(r.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
