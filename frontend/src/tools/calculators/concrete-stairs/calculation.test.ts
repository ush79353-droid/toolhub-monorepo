import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateConcreteStairs } from './calculation';

describe('concrete-stairs', () => {
  it('Omni 4×25×20×10×100 → ≈0.228008 m³', () => {
    const r = calculateConcreteStairs({
      steps: 4,
      treadCm: 25,
      riseCm: 20,
      angledRisers: false,
      throatCm: 10,
      widthCm: 100,
      wastePct: 5,
    });
    const step = (25 * 20) / 2;
    const carriage = Math.hypot(25, 20) * 10;
    const expectedM3 = (4 * (step + carriage) * 100) / 1e6;
    assert.equal(r.volumeM3, Math.round(expectedM3 * 1e6) / 1e6);
    assert.equal(
      r.purchaseVolumeM3,
      Math.round(expectedM3 * 1.05 * 1e6) / 1e6,
    );
    assert.ok(Math.abs(r.volumeM3 - 0.228008) < 1e-4);
  });
});
