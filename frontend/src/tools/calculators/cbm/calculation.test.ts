import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCargoDensity,
  calculateChargeableWeight,
  calculateContainerUtilization,
  calculateRemainingContainerVolume,
  calculateSinglePackageCBM,
  calculateTotalCBM,
  calculateVolumetricWeight,
  convertLengthToMeters,
  convertWeightToKilograms,
  generateCbmResult,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('unit conversion', () => {
  it('converts length to meters', () => {
    assert.equal(convertLengthToMeters(1000, 'mm'), 1);
    assert.equal(convertLengthToMeters(100, 'cm'), 1);
    assert.equal(convertLengthToMeters(1, 'm'), 1);
    assert.ok(Math.abs(convertLengthToMeters(1, 'in') - 0.0254) < 1e-12);
    assert.equal(convertLengthToMeters(1, 'ft'), 0.3048);
  });

  it('converts weight to kg', () => {
    assert.equal(convertWeightToKilograms(1, 'kg'), 1);
    assert.equal(convertWeightToKilograms(1000, 'g'), 1);
    assert.ok(Math.abs(convertWeightToKilograms(1, 'lb') - 0.45359237) < 1e-12);
  });
});

describe('CBM core', () => {
  it('matches cm worked example 50×40×30 → 0.06 m³', () => {
    const L = convertLengthToMeters(50, 'cm');
    const W = convertLengthToMeters(40, 'cm');
    const H = convertLengthToMeters(30, 'cm');
    const cbm = calculateSinglePackageCBM(L, W, H);
    assert.ok(Math.abs(cbm - 0.06) < 1e-12);
    assert.ok(Math.abs(calculateTotalCBM(cbm, 10) - 0.6) < 1e-12);
  });

  it('matches mm and inches paths', () => {
    assert.ok(
      Math.abs(
        calculateSinglePackageCBM(
          convertLengthToMeters(500, 'mm'),
          convertLengthToMeters(400, 'mm'),
          convertLengthToMeters(300, 'mm')
        ) - 0.06
      ) < 1e-12
    );
    const inch = calculateSinglePackageCBM(
      convertLengthToMeters(12, 'in'),
      convertLengthToMeters(12, 'in'),
      convertLengthToMeters(12, 'in')
    );
    assert.ok(Math.abs(inch - 0.0254 ** 3 * 12 ** 0) > 0);
    assert.ok(Math.abs(inch - Math.pow(0.3048, 3)) < 1e-12);
  });
});

describe('weight and volumetric', () => {
  it('density and volumetric divisor 6000', () => {
    assert.equal(calculateCargoDensity(200, 0.6), 200 / 0.6);
    assert.equal(calculateCargoDensity(10, 0), null);
    const vol = calculateVolumetricWeight(0.6, 6000)!;
    // 0.6 m³ = 600_000 cm³ / 6000 = 100 kg
    assert.ok(Math.abs(vol - 100) < 1e-9);
  });

  it('chargeable weight max for air', () => {
    assert.equal(
      calculateChargeableWeight(200, 100, true).basis,
      'actual'
    );
    assert.equal(
      calculateChargeableWeight(50, 100, true).basis,
      'volumetric'
    );
    assert.equal(
      calculateChargeableWeight(50, 100, false).basis,
      'actual-only'
    );
  });
});

describe('container utilization', () => {
  it('computes util and remaining; clamps remaining at 0', () => {
    assert.ok(
      Math.abs((calculateContainerUtilization(16.6, 33.2) ?? 0) - 50) < 1e-9
    );
    assert.ok(
      Math.abs(calculateRemainingContainerVolume(33.2, 10) - 23.2) < 1e-9
    );
    assert.equal(calculateRemainingContainerVolume(10, 40), 0);
  });
});

describe('shipment summary fixture', () => {
  it('50×40×30 cm ×10 @20 kg air / 20ft', () => {
    const r = generateCbmResult({
      packages: [
        {
          id: '1',
          name: 'Carton',
          length: 50,
          width: 40,
          height: 30,
          lengthUnit: 'cm',
          weight: 20,
          weightUnit: 'kg',
          quantity: 10,
        },
      ],
      shippingType: 'air',
      volumetricDivisor: 6000,
      containerType: '20ft',
      containerCount: 1,
    });
    assert.ok(Math.abs(r.totalCbm - 0.6) < 1e-12);
    assert.equal(r.totalWeightKg, 200);
    assert.ok(Math.abs((r.volumetricWeightKg ?? 0) - 100) < 1e-9);
    assert.equal(r.chargeableBasis, 'actual');
    assert.equal(r.chargeableWeightKg, 200);
    assert.equal(r.overCapacity, false);
  });
});

{
  const r = generateCbmResult(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(r.cbmPerBox - WORKED_EXAMPLE.outputs.cbmPerBox) < 1e-6);
  assert.ok(Math.abs(r.totalCbm - WORKED_EXAMPLE.outputs.totalCbm) < 1e-6);
  assert.ok(
    Math.abs(r.totalWeightKg - WORKED_EXAMPLE.outputs.totalWeightKg) < 1e-6,
  );
  assert.ok(
    Math.abs(r.weightPerBoxKg - WORKED_EXAMPLE.outputs.weightPerBoxKg) < 1e-6,
  );
  assert.equal(r.totalPackages, WORKED_EXAMPLE.outputs.totalPackages);
  assert.ok(
    Math.abs((r.densityKgM3 ?? NaN) - WORKED_EXAMPLE.outputs.densityKgM3) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      (r.volumetricWeightKg ?? NaN) - WORKED_EXAMPLE.outputs.volumetricWeightKg,
    ) < 1e-6,
  );
  assert.equal(
    r.volumetricDivisor,
    WORKED_EXAMPLE.outputs.volumetricDivisor,
  );
  assert.ok(
    Math.abs(
      r.chargeableWeightKg - WORKED_EXAMPLE.outputs.chargeableWeightKg,
    ) < 1e-6,
  );
  assert.equal(r.chargeableBasis, WORKED_EXAMPLE.outputs.chargeableBasis);
  assert.equal(r.shippingLabel, WORKED_EXAMPLE.outputs.shippingLabel);
  assert.equal(r.containerLabel, WORKED_EXAMPLE.outputs.containerLabel);
  assert.ok(
    Math.abs(
      r.containerCapacityM3 - WORKED_EXAMPLE.outputs.containerCapacityM3,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      r.totalContainerCapacityM3 -
        WORKED_EXAMPLE.outputs.totalContainerCapacityM3,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      (r.utilizationPct ?? NaN) - WORKED_EXAMPLE.outputs.utilizationPct,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(r.remainingM3 - WORKED_EXAMPLE.outputs.remainingM3) < 1e-6,
  );
  assert.equal(r.overCapacity, WORKED_EXAMPLE.outputs.overCapacity);
  assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}
