import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  LB_PER_1000SQFT_TO_KG_HA,
  calculateFertilizer,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fertilizer', () => {
  it('sizes fertilizer from N rate (Omni 25-5-10 @ 1 lb/1000 ft² on 50 m²)', () => {
    const r = calculateFertilizer({
      lawnAreaM2: 50,
      nLabelPct: 25,
      pLabelPct: 5,
      kLabelPct: 10,
      nRateKgHa: LB_PER_1000SQFT_TO_KG_HA,
    });
    // rate = 48.8243106 / 0.25 = 195.297 kg/ha
    assert.equal(r.fertilizerRateKgHa, 195.3);
    // weight = 195.2972424 * 50/10000 ≈ 0.9765 → 0.98 kg
    assert.equal(r.fertilizerWeightKg, 0.98);
    // applied P = 195.297 * 0.05 ≈ 9.76 → 9.8; K = 19.5
    assert.equal(r.appliedPRateKgHa, 9.8);
    assert.equal(r.appliedKRateKgHa, 19.5);
    assert.equal(r.bagCount, null);
  });

  it('computes bag count', () => {
    const r = calculateFertilizer({
      lawnAreaM2: 10000,
      nLabelPct: 10,
      pLabelPct: 5,
      kLabelPct: 5,
      nRateKgHa: 26,
      bagWeightKg: 20,
    });
    // rate = 260 kg/ha; weight = 260 kg; bags = 13
    assert.equal(r.fertilizerRateKgHa, 260);
    assert.equal(r.fertilizerWeightKg, 260);
    assert.equal(r.bagCount, 13);
  });

  it('rejects zero N label', () => {
    assert.throws(() =>
      calculateFertilizer({
        lawnAreaM2: 50,
        nLabelPct: 0,
        pLabelPct: 0,
        kLabelPct: 0,
        nRateKgHa: 40,
      }),
    );
  });
});

const worked = calculateFertilizer({ ...WORKED_EXAMPLE.inputs });
assert.ok(
  Math.abs(worked.fertilizerRateKgHa - WORKED_EXAMPLE.outputs.fertilizerRateKgHa) < 1e-6,
);
assert.ok(
  Math.abs(worked.fertilizerWeightKg - WORKED_EXAMPLE.outputs.fertilizerWeightKg) < 1e-6,
);
assert.ok(
  Math.abs(worked.appliedPRateKgHa - WORKED_EXAMPLE.outputs.appliedPRateKgHa) < 1e-6,
);
assert.ok(
  Math.abs(worked.appliedKRateKgHa - WORKED_EXAMPLE.outputs.appliedKRateKgHa) < 1e-6,
);
assert.equal(worked.bagCount, WORKED_EXAMPLE.outputs.bagCount);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);