import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyCarrierRounding,
  calculateBillableWeight,
  calculateDimensionalWeight,
  calculatePackageVolume,
  convertLength,
  convertWeight,
  generateDimensionalWeightResult,
  isUspsEligible,
  lengthToMeters,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('unit conversion', () => {
  it('converts length and weight', () => {
    assert.ok(Math.abs(convertLength(1, 'in', 'cm') - 2.54) < 1e-12);
    assert.ok(Math.abs(convertWeight(1, 'lb', 'kg') - 0.45359237) < 1e-12);
    assert.equal(lengthToMeters(100, 'cm'), 1);
  });
});

describe('worked example 70×14×14 in', () => {
  it('volume and illustrative UPS/FedEx/USPS DIM', () => {
    const L = lengthToMeters(70, 'in');
    const W = lengthToMeters(14, 'in');
    const H = lengthToMeters(14, 'in');
    const vol = calculatePackageVolume(L, W, H);
    assert.ok(Math.abs(vol.in3 - 13720) < 1e-6);

    const ups = calculateDimensionalWeight(vol.in3, 139)!;
    const usps = calculateDimensionalWeight(vol.in3, 166)!;
    assert.ok(Math.abs(ups - 13720 / 139) < 1e-9);
    assert.ok(Math.abs(usps - 13720 / 166) < 1e-9);
    assert.ok(Math.abs(ups - 98.70503597) < 1e-6);
    assert.ok(Math.abs(usps - 82.65060241) < 1e-6);
  });

  it('billable prefers higher of actual vs dim', () => {
    assert.equal(
      calculateBillableWeight(50, 98.71, true).basis,
      'dimensional'
    );
    assert.equal(calculateBillableWeight(120, 98.71, true).basis, 'actual');
    assert.equal(
      calculateBillableWeight(50, 98.71, false).basis,
      'actual-only'
    );
  });

  it('round-up carrier style', () => {
    assert.equal(applyCarrierRounding(98.71, true), 99);
    assert.equal(applyCarrierRounding(82.65, true), 83);
    assert.equal(applyCarrierRounding(90, true), 90);
  });
});

describe('USPS eligibility gate', () => {
  it('skips dim when all sides ≤ 12 in', () => {
    const m = lengthToMeters(10, 'in');
    const g = isUspsEligible(m, m, m, 12);
    assert.equal(g.eligible, false);
  });

  it('applies when longest > 12 in', () => {
    const g = isUspsEligible(
      lengthToMeters(70, 'in'),
      lengthToMeters(14, 'in'),
      lengthToMeters(14, 'in'),
      12
    );
    assert.equal(g.eligible, true);
  });
});

describe('full result fixture', () => {
  it('imperial 70×14×14 with round-up', () => {
    const r = generateDimensionalWeightResult({
      unitSystem: 'imperial',
      length: 70,
      width: 14,
      height: 14,
      lengthUnit: 'in',
      actualWeight: 40,
      weightUnit: 'lb',
      upsFactor: 139,
      fedexFactor: 139,
      uspsFactor: 166,
      roundUp: true,
    });
    assert.ok(Math.abs(r.volumeIn3 - 13720) < 1e-6);
    const ups = r.carriers.find((c) => c.carrierId === 'ups')!;
    const usps = r.carriers.find((c) => c.carrierId === 'usps')!;
    assert.equal(ups.dimensionalDisplay, 99);
    assert.equal(ups.billableDisplay, 99);
    assert.equal(usps.eligible, true);
    assert.equal(usps.dimensionalDisplay, 83);
  });
});

{
  const example = generateDimensionalWeightResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(example.volumeIn3 - WORKED_EXAMPLE.outputs.volumeIn3) < 1e-6);
  const ups = example.carriers.find((c) => c.carrierId === 'ups')!;
  const usps = example.carriers.find((c) => c.carrierId === 'usps')!;
  assert.equal(ups.dimensionalDisplay, WORKED_EXAMPLE.outputs.upsDimensionalDisplay);
  assert.equal(ups.billableDisplay, WORKED_EXAMPLE.outputs.upsBillableDisplay);
  assert.equal(usps.dimensionalDisplay, WORKED_EXAMPLE.outputs.uspsDimensionalDisplay);
  assert.equal(usps.eligible, WORKED_EXAMPLE.outputs.uspsEligible);
}
