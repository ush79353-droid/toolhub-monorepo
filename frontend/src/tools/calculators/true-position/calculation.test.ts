import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBonus,
  calculateTruePosition,
  featureSizeLimits,
} from './calculation';

describe('true-position', () => {
  it('PV = 2√(dx²+dy²)', () => {
    const r = calculateTruePosition({
      positionToleranceMm: 0.5,
      materialCondition: 'RFS',
      featureType: 'bore',
      featureDiameterMm: null,
      tolPlusMm: 0,
      tolMinusMm: 0,
      trueBMm: 10,
      trueCMm: 20,
      measuredBMm: 10.1,
      measuredCMm: 20.2,
      measuredFeatureMm: null,
    });
    const expected = 2 * Math.sqrt(0.1 ** 2 + 0.2 ** 2);
    assert.equal(r.positionVariationMm, Math.round(expected * 1e6) / 1e6);
    assert.equal(r.bonusToleranceMm, 0);
    assert.equal(r.passes, expected <= 0.5);
  });

  it('Omni FAQ bonus MMC hole 0.254 vs 0.246 → 0.008', () => {
    const b = calculateBonus('MMC', 'bore', 0.25, 0.004, 0.004, 0.254);
    // nominal 0.25 +0.004/-0.004 → MMC min=0.246
    assert.equal(featureSizeLimits('bore', 0.25, 0.004, 0.004).mmc, 0.246);
    assert.ok(Math.abs(b.bonus - 0.008) < 1e-12);
  });

  it('MMC bore total tolerance adds bonus', () => {
    const r = calculateTruePosition({
      positionToleranceMm: 0.028,
      materialCondition: 'MMC',
      featureType: 'bore',
      featureDiameterMm: 0.505,
      tolPlusMm: 0.003,
      tolMinusMm: 0.003,
      trueBMm: 0,
      trueCMm: 0,
      measuredBMm: 0,
      measuredCMm: 0,
      measuredFeatureMm: 0.508,
    });
    // MMC = 0.502; bonus = 0.006; TT = 0.034
    assert.equal(r.mmcSizeMm, 0.502);
    assert.equal(r.bonusToleranceMm, 0.006);
    assert.equal(r.totalToleranceMm, 0.034);
  });
});
