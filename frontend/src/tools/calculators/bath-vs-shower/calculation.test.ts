import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBathVsShower,
  calculateBathWaterFromFill,
  calculatePurchasedEnergyKwh,
  calculateShowerWater,
  calculateThermalEnergyKwh,
  calculateWaterCost,
  round2,
  round4,
  toCelsius,
  toLiters,
} from './calculation';
import { createEmptyInput, EXAMPLE_PATCH, LITERS_PER_US_GAL } from './types';
import { evaluateBathVsShower } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('bath-vs-shower', () => {
  it('shower water: 9.5 L/min × 8 min = 76 L', () => {
    assert.equal(calculateShowerWater(9.5, 8), 76);
  });

  it('bath fill percentage: 160 × 0.75 = 120', () => {
    assert.equal(calculateBathWaterFromFill(160, 75), 120);
  });

  it('thermal energy example ~2.21 kWh for 76 L × 25°C', () => {
    const e = calculateThermalEnergyKwh(76, 40, 15);
    assert.ok(Math.abs(e - 2.2097) < 0.01);
  });

  it('water cost: 120 L at $2.50/m³ = $0.30', () => {
    assert.equal(calculateWaterCost(120, 2.5), 0.3);
  });

  it('electric purchased energy with 90% efficiency', () => {
    const thermal = calculateThermalEnergyKwh(76, 40, 15);
    const purchased = calculatePurchasedEnergyKwh(thermal, 'electric', 0.9, 3);
    assert.ok(purchased > thermal);
    assert.equal(round4(purchased), round4(thermal / 0.9));
  });

  it('heat pump COP reduces purchased energy', () => {
    const thermal = 2;
    assert.equal(calculatePurchasedEnergyKwh(thermal, 'heat-pump', 0.9, 2), 1);
  });

  it('zero delta-T yields zero thermal energy', () => {
    assert.equal(calculateThermalEnergyKwh(100, 15, 15), 0);
    assert.equal(calculateThermalEnergyKwh(100, 10, 15), 0);
  });

  it('unit conversions', () => {
    assert.equal(toCelsius(32, 'F'), 0);
    assert.equal(toLiters(1, 'gal'), LITERS_PER_US_GAL);
  });

  it('evaluate example defaults: shower 76 L, bath 120 L', () => {
    const { errors, result } = evaluateBathVsShower({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.showerPerUse.waterLiters, 76);
    assert.equal(result.bathPerUse.waterLiters, 120);
    assert.equal(result.waterDiffPerUseL, 44);
    assert.equal(result.waterWinner, 'shower');
  });

  it('annual habit vs substitution are distinct', () => {
    const r = calculateBathVsShower({
      period: 'year',
      currency: 'USD',
      flowRateLpm: 9.5,
      durationMinutes: 8,
      showerTempC: 40,
      showersPerWeek: 7,
      bathVolumeL: 120,
      bathTempC: 40,
      bathsPerWeek: 3,
      waterPricePerM3: 2.5,
      inletTempC: 15,
      heaterType: 'electric',
      heaterEfficiencyFraction: 0.9,
      heatPumpCOP: 3,
      electricityPricePerKwh: 0.15,
      gasPricePerKwh: 0.08,
      electricEmissionsKgPerKwh: 0.4,
      gasEmissionsKgPerKwh: 0.2,
    });
    assert.equal(r.periodEventsShower, 364);
    assert.equal(r.periodEventsBath, 156);
    assert.equal(r.substitutionEvents, 156);
    assert.equal(round2(r.showerPeriod.waterLiters), round2(76 * 364));
    assert.equal(r.substitutionWaterSavedL, round2(44 * 156));
  });

  it('rejects negative duration via evaluate', () => {
    const bad = evaluateBathVsShower({
      ...createEmptyInput(),
      duration: '-1',
    });
    assert.ok(bad.errors.duration);
    assert.equal(bad.result, null);
  });
});

{
  const example = calculateBathVsShower(WORKED_EXAMPLE.inputs);
  assert.equal(
    example.showerPerUse.waterLiters,
    WORKED_EXAMPLE.outputs.showerWaterLiters,
  );
  assert.equal(
    example.bathPerUse.waterLiters,
    WORKED_EXAMPLE.outputs.bathWaterLiters,
  );
  assert.equal(
    example.waterDiffPerUseL,
    WORKED_EXAMPLE.outputs.waterDiffPerUseL,
  );
  assert.equal(example.waterWinner, WORKED_EXAMPLE.outputs.waterWinner);
  assert.ok(
    Math.abs(
      example.showerPerUse.totalCost - WORKED_EXAMPLE.outputs.showerTotalCost,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.bathPerUse.totalCost - WORKED_EXAMPLE.outputs.bathTotalCost,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.costDiffPerUse - WORKED_EXAMPLE.outputs.costDiffPerUse,
    ) < 1e-6,
  );
  assert.equal(example.costWinner, WORKED_EXAMPLE.outputs.costWinner);
}
