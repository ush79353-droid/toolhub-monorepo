import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHoopHouse } from './calculation';
import { MATERIAL_U } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('hoop-house', () => {
  it('Omni gabled sample: 384.34 m² and 6 mm poly heat loss ≈50.16 kW', () => {
    const r = calculateHoopHouse({
      greenhouseType: 'gabled',
      sidewallHeightM: 7.5,
      gableHeightM: 2.5,
      widthM: 8,
      lengthM: 10,
      heatLossCoefficient: MATERIAL_U.poly_6mm,
      insideTempC: 30,
      outsideTempC: 10,
      heaterEfficiencyPercent: 80,
      materialPricePerM2: 0.5,
    });
    assert.equal(Math.round(r.surfaceAreaM2 * 100) / 100, 384.34);
    assert.ok(Math.abs(r.conductiveHeatLossW - 50160) < 30);
    assert.ok(Math.abs(r.heaterCapacityW! - 62700) < 40);
    assert.equal(r.materialCost, 192.17);
  });

  it('poly 4 mm U default applies to heat loss', () => {
    const r = calculateHoopHouse({
      greenhouseType: 'gabled',
      sidewallHeightM: 7.5,
      gableHeightM: 2.5,
      widthM: 8,
      lengthM: 10,
      heatLossCoefficient: MATERIAL_U.poly_4mm,
      insideTempC: 30,
      outsideTempC: 10,
      heaterEfficiencyPercent: null,
      materialPricePerM2: null,
    });
    assert.ok(r.conductiveHeatLossW > 50000);
  });
});

const example = calculateHoopHouse({ ...WORKED_EXAMPLE.inputs });
assert.ok(Math.abs(example.totalHeightM - WORKED_EXAMPLE.outputs.totalHeightM) < 1e-6);
assert.ok(Math.abs(example.surfaceAreaM2 - WORKED_EXAMPLE.outputs.surfaceAreaM2) < 1e-6);
assert.ok(
  Math.abs(example.heatLossCoefficient - WORKED_EXAMPLE.outputs.heatLossCoefficient) < 1e-6,
);
assert.ok(
  Math.abs(example.conductiveHeatLossW - WORKED_EXAMPLE.outputs.conductiveHeatLossW) < 1e-6,
);
assert.ok(
  Math.abs(example.heaterCapacityW! - WORKED_EXAMPLE.outputs.heaterCapacityW) < 1e-6,
);
assert.ok(Math.abs(example.materialCost! - WORKED_EXAMPLE.outputs.materialCost) < 1e-6);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
