import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLawnMowingCost } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('lawn mowing cost', () => {
  it('1 PKR/m² × 1 ha = 10000 PKR', () => {
    const r = calculateLawnMowingCost({
      mode: 'cost',
      chargeType: 'perArea',
      pricePerArea: 1,
      areaValue: 1,
      areaUnit: 'ha',
      priceUnit: 'm2',
      pricePerHour: 0,
      hours: 0,
      mowAreaValue: 0,
      mowAreaUnit: 'm2',
      mowSpeedMps: 0,
      mowWidthM: 0,
      errorMarginPercent: 80,
    });
    assert.equal(r.totalCost, 10000);
  });

  it('per-hour cost', () => {
    const r = calculateLawnMowingCost({
      mode: 'cost',
      chargeType: 'perHour',
      pricePerArea: 0,
      areaValue: 0,
      areaUnit: 'm2',
      priceUnit: 'm2',
      pricePerHour: 500,
      hours: 2,
      mowAreaValue: 0,
      mowAreaUnit: 'm2',
      mowSpeedMps: 0,
      mowWidthM: 0,
      errorMarginPercent: 80,
    });
    assert.equal(r.totalCost, 1000);
  });

  it('efficiency: 1 m/s × 1 m × 80% over 2880 m² = 1 h', () => {
    const r = calculateLawnMowingCost({
      mode: 'efficiency',
      chargeType: 'perArea',
      pricePerArea: 0,
      areaValue: 0,
      areaUnit: 'm2',
      priceUnit: 'm2',
      pricePerHour: 0,
      hours: 0,
      mowAreaValue: 2880,
      mowAreaUnit: 'm2',
      mowSpeedMps: 1,
      mowWidthM: 1,
      errorMarginPercent: 80,
    });
    assert.equal(r.mowingEfficiencyM2s, 0.8);
    assert.equal(r.mowingTimeHours, 1);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateLawnMowingCost(WORKED_EXAMPLE.inputs);
    assert.equal(r.mode, WORKED_EXAMPLE.outputs.mode);
    assert.equal(r.totalCost, WORKED_EXAMPLE.outputs.totalCost);
    assert.equal(r.mowingEfficiencyM2s, WORKED_EXAMPLE.outputs.mowingEfficiencyM2s);
    assert.equal(r.mowingTimeHours, WORKED_EXAMPLE.outputs.mowingTimeHours);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
