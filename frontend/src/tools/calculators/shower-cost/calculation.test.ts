import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCostPerShower,
  calculateDailyHouseholdWater,
  calculatePurchasedEnergyKwh,
  calculateShowerCost,
  calculateThermalEnergyKwh,
  calculateWaterPerShower,
  calculateWaterSavings,
  normalizeShowerFrequency,
  normalizeWaterPrice,
  toLitersPerMinute,
  toMinutes,
} from './calculation';
import { createEmptyInput, EXAMPLE_PATCH, LITERS_PER_US_GAL } from './types';
import { evaluateShowerCost } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('shower-cost', () => {
  it('8 L/min × 10 min = 80 L', () => {
    assert.equal(calculateWaterPerShower(8, 10), 80);
  });

  it('household daily: 80 × 4 × 1 = 320 L', () => {
    assert.equal(calculateDailyHouseholdWater(80, 4, 1), 320);
  });

  it('thermal energy ~2.3256 kWh for 80 L × 25°C', () => {
    const e = calculateThermalEnergyKwh(80, 40, 15);
    assert.ok(Math.abs(e - (80 * 4.186 * 25) / 3600) < 1e-9);
  });

  it('electric purchased energy with 90% efficiency', () => {
    const thermal = calculateThermalEnergyKwh(80, 40, 15);
    const purchased = calculatePurchasedEnergyKwh(thermal, 'electric', 0.9, 3);
    assert.ok(Math.abs(purchased - thermal / 0.9) < 1e-12);
  });

  it('heat pump COP reduces purchased energy', () => {
    assert.equal(calculatePurchasedEnergyKwh(3, 'heat-pump', 0.9, 3), 1);
  });

  it('equal temps → zero heating energy', () => {
    assert.equal(calculateThermalEnergyKwh(100, 15, 15), 0);
    assert.equal(calculateThermalEnergyKwh(100, 10, 15), 0);
  });

  it('flow and duration conversions', () => {
    assert.equal(toMinutes(60, 'seconds'), 1);
    assert.ok(
      Math.abs(toLitersPerMinute(1, 'gal/min') - LITERS_PER_US_GAL) < 1e-12
    );
  });

  it('frequency and water price normalize', () => {
    assert.equal(normalizeShowerFrequency(7, 'week'), 1);
    assert.equal(normalizeWaterPrice(2.5, 'per_m3'), 0.0025);
  });

  it('water savings and cost per shower', () => {
    assert.equal(calculateWaterSavings(80, 48), 32);
    assert.equal(calculateCostPerShower(0.2, 0.1, 0.35), 0.65);
  });

  it('evaluate example: 80 L shower, household 320 L/day', () => {
    const { errors, result } = evaluateShowerCost({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.waterPerShowerLiters, 80);
    assert.equal(result.dailyWaterLiters, 320);
    assert.ok(result.heatingEnergyKWh > 0);
    assert.ok(result.totalCostPerShower > 0);
    assert.equal(result.durationTable.length, 6);
    assert.equal(result.durationTable[2]!.waterLiters, 80);
  });

  it('zero duration → zero water', () => {
    const { result } = evaluateShowerCost({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      duration: '0',
    });
    assert.ok(result);
    assert.equal(result.waterPerShowerLiters, 0);
    assert.equal(result.heatingEnergyKWh, 0);
  });

  it('rejects negative flow', () => {
    const { errors, result } = evaluateShowerCost({
      ...createEmptyInput(),
      flowRate: '-1',
    });
    assert.ok(errors.flowRate);
    assert.equal(result, null);
  });

  it('rejects zero heater efficiency', () => {
    const { errors, result } = evaluateShowerCost({
      ...createEmptyInput(),
      heaterEfficiency: '0',
    });
    assert.ok(errors.heaterEfficiency);
    assert.equal(result, null);
  });

  it('comparison finds savings for lower flow/shorter duration', () => {
    const { result } = evaluateShowerCost({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      compareEnabled: true,
      altFlowRate: '6',
      altDuration: '8',
      altShowersPerPerson: '1',
      altFrequencyUnit: 'day',
    });
    assert.ok(result);
    assert.ok((result.waterSavedPerShowerLiters ?? 0) > 0);
    assert.equal(result.alternativeUsesMore, false);
  });

  it('worked example matches engine', () => {
    const example = calculateShowerCost({ ...WORKED_EXAMPLE.inputs });
    assert.equal(
      example.waterPerShowerLiters,
      WORKED_EXAMPLE.outputs.waterPerShowerLiters
    );
    assert.equal(
      example.dailyWaterLiters,
      WORKED_EXAMPLE.outputs.dailyWaterLiters
    );
    assert.ok(
      Math.abs(
        example.annualWaterLiters - WORKED_EXAMPLE.outputs.annualWaterLiters
      ) < 1e-6
    );
    assert.ok(
      Math.abs(
        example.heatingEnergyKWh - WORKED_EXAMPLE.outputs.heatingEnergyKWh
      ) < 1e-6
    );
    assert.ok(
      Math.abs(
        example.totalCostPerShower - WORKED_EXAMPLE.outputs.totalCostPerShower
      ) < 1e-6
    );
    assert.ok(
      Math.abs(
        example.dailyHouseholdCost - WORKED_EXAMPLE.outputs.dailyHouseholdCost
      ) < 1e-6
    );
    assert.ok(
      Math.abs(
        example.annualHouseholdCost - WORKED_EXAMPLE.outputs.annualHouseholdCost
      ) < 1e-6
    );
  });
});
