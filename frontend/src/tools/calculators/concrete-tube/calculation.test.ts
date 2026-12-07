import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateConcreteTube } from './calculation';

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
