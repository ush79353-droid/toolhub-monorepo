import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSealant } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('sealant', () => {
  it('matches Omni 12 m × 5×10 mm with 5% waste', () => {
    const r = calculateSealant({
      lengthM: 12,
      widthMm: 5,
      depthMm: 10,
      wastePct: 5,
      packageMl: 300,
      pricePerPackagePkr: null,
    });
    assert.equal(r.volumeMl, 600);
    assert.ok(Math.abs(r.actualVolumeMl - 631.5789) < 0.01);
    assert.equal(r.packages, 3);
  });

  it('uses 310 mL cartridges from prompt default', () => {
    const r = calculateSealant({
      lengthM: 12,
      widthMm: 5,
      depthMm: 10,
      wastePct: 5,
      packageMl: 310,
      pricePerPackagePkr: 100,
    });
    assert.equal(r.packages, 3);
    assert.equal(r.totalCostPkr, 300);
  });

  it('locks WORKED_EXAMPLE', () => {
    const actual = calculateSealant(WORKED_EXAMPLE.inputs);
    assert.equal(actual.volumeMl, WORKED_EXAMPLE.outputs.volumeMl);
    assert.ok(
      Math.abs(actual.actualVolumeMl - WORKED_EXAMPLE.outputs.actualVolumeMl) <
        1e-6,
    );
    assert.equal(actual.packages, WORKED_EXAMPLE.outputs.packages);
    assert.equal(actual.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
    assert.equal(actual.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
