import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBonus,
  calculateTruePosition,
  featureSizeLimits,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('worked example locks SEO literals', () => {
    const example = calculateTruePosition(WORKED_EXAMPLE.inputs);
    assert.equal(example.offsetBMm, WORKED_EXAMPLE.outputs.offsetBMm);
    assert.equal(example.offsetCMm, WORKED_EXAMPLE.outputs.offsetCMm);
    assert.ok(
      Math.abs(
        example.positionVariationMm - WORKED_EXAMPLE.outputs.positionVariationMm
      ) < 1e-6
    );
    assert.equal(
      example.drawingToleranceMm,
      WORKED_EXAMPLE.outputs.drawingToleranceMm
    );
    assert.equal(example.mmcSizeMm, WORKED_EXAMPLE.outputs.mmcSizeMm);
    assert.equal(example.lmcSizeMm, WORKED_EXAMPLE.outputs.lmcSizeMm);
    assert.equal(example.bonusToleranceMm, WORKED_EXAMPLE.outputs.bonusToleranceMm);
    assert.equal(example.totalToleranceMm, WORKED_EXAMPLE.outputs.totalToleranceMm);
    assert.ok(
      Math.abs(
        example.toleranceExcessMm - WORKED_EXAMPLE.outputs.toleranceExcessMm
      ) < 1e-6
    );
    assert.equal(example.passes, WORKED_EXAMPLE.outputs.passes);
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
