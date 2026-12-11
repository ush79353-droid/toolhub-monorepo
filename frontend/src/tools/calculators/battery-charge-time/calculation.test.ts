import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBatteryChargeTime,
  calculateChargingTime,
  calculateEffectiveCurrent,
  calculateRemainingCapacity,
  formatChargingTime,
  getChargingEfficiency,
  normalizeCapacityToAh,
  normalizeCurrentToAmps,
} from './calculation';
import { BATTERY_EFFICIENCY, createBlankInput, createEmptyInput } from './types';
import { evaluateBatteryChargeTime } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('battery-charge-time-calculator', () => {
  it('unit conversions', () => {
    assert.equal(normalizeCapacityToAh(100, 'Ah'), 100);
    assert.equal(normalizeCapacityToAh(2500, 'mAh'), 2.5);
    assert.equal(normalizeCurrentToAmps(20, 'A'), 20);
    assert.equal(normalizeCurrentToAmps(2000, 'mA'), 2);
    assert.throws(() => normalizeCapacityToAh(0, 'Ah'));
    assert.throws(() => normalizeCurrentToAmps(-1, 'A'));
  });

  it('remaining capacity and SOC edges', () => {
    assert.equal(calculateRemainingCapacity(100, 0), 100);
    assert.equal(calculateRemainingCapacity(100, 40), 60);
    assert.equal(calculateRemainingCapacity(100, 100), 0);
    assert.equal(calculateRemainingCapacity(200, 40), 120);
    assert.throws(() => calculateRemainingCapacity(100, -1));
    assert.throws(() => calculateRemainingCapacity(100, 101));
  });

  it('efficiency and effective current', () => {
    assert.equal(getChargingEfficiency('lithium-ion'), 0.9);
    assert.equal(getChargingEfficiency('lifepo4'), 0.95);
    assert.equal(BATTERY_EFFICIENCY['lead-acid'], 0.85);
    assert.equal(calculateEffectiveCurrent(20, 0.9), 18);
    assert.equal(calculateEffectiveCurrent(40, 0.9), 36);
  });

  it('fixture: 100 Ah, 40% SOC, 20 A, 90% → 3h20m', () => {
    const hours = calculateChargingTime(60, 18);
    assert.ok(Math.abs(hours - 60 / 18) < 1e-12);
    assert.equal(formatChargingTime(hours), '3 hours 20 minutes');

    const r = calculateBatteryChargeTime({
      batteryCapacity: 100,
      capacityUnit: 'Ah',
      chargingCurrent: 20,
      currentUnit: 'A',
      stateOfCharge: 40,
      batteryType: 'lithium-ion',
      timeDisplayUnit: 'hours-and-minutes',
    });
    assert.equal(r.remainingCapacityAh, 60);
    assert.equal(r.effectiveChargingCurrentA, 18);
    assert.equal(r.formattedTime, '3 hours 20 minutes');
  });

  it('car battery example: 200 Ah, 40%, 40 A, 90%', () => {
    const r = calculateBatteryChargeTime({
      batteryCapacity: 200,
      capacityUnit: 'Ah',
      chargingCurrent: 40,
      currentUnit: 'A',
      stateOfCharge: 40,
      batteryType: 'lithium-ion',
      timeDisplayUnit: 'hours-and-minutes',
    });
    assert.equal(r.remainingCapacityAh, 120);
    assert.equal(r.effectiveChargingCurrentA, 36);
    assert.equal(r.formattedTime, '3 hours 20 minutes');
  });

  it('SOC 100% → zero time; mAh/mA path', () => {
    const full = calculateBatteryChargeTime({
      batteryCapacity: 100,
      capacityUnit: 'Ah',
      chargingCurrent: 20,
      currentUnit: 'A',
      stateOfCharge: 100,
      batteryType: 'lithium-ion',
      timeDisplayUnit: 'hours-and-minutes',
    });
    assert.equal(full.estimatedHours, 0);
    assert.equal(full.formattedTime, '0 minutes');

    const small = calculateBatteryChargeTime({
      batteryCapacity: 2500,
      capacityUnit: 'mAh',
      chargingCurrent: 500,
      currentUnit: 'mA',
      stateOfCharge: 0,
      batteryType: 'lithium-ion',
      timeDisplayUnit: 'hours',
    });
    // 2.5 Ah / (0.5 A * 0.9) = 2.5/0.45 ≈ 5.555… h
    assert.ok(Math.abs(small.estimatedHours - 2.5 / 0.45) < 1e-12);
  });

  it('format display units and evaluate', () => {
    assert.equal(formatChargingTime(2, 'hours'), '2 hours');
    assert.equal(formatChargingTime(1.5, 'minutes'), '90 minutes');

    const ok = evaluateBatteryChargeTime(createEmptyInput());
    assert.ok(ok.result);
    // 100 Ah, 0%, 20 A, 0.9 → 100/18 ≈ 5.555 h → 5h 33m
    assert.equal(ok.result?.formattedTime, '5 hours 33 minutes');

    const blank = evaluateBatteryChargeTime(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.batteryCapacity);

    const badSoc = evaluateBatteryChargeTime({
      ...createEmptyInput(),
      stateOfCharge: '150',
    });
    assert.ok(badSoc.errors.stateOfCharge);
  });
});

{
  const example = calculateBatteryChargeTime(WORKED_EXAMPLE.inputs);
  assert.equal(
    example.remainingCapacityAh,
    WORKED_EXAMPLE.outputs.remainingCapacityAh,
  );
  assert.ok(
    Math.abs(
      example.chargingEfficiency - WORKED_EXAMPLE.outputs.chargingEfficiency,
    ) < 1e-6,
  );
  assert.equal(
    example.effectiveChargingCurrentA,
    WORKED_EXAMPLE.outputs.effectiveChargingCurrentA,
  );
  assert.ok(
    Math.abs(example.estimatedHours - WORKED_EXAMPLE.outputs.estimatedHours) <
      1e-6,
  );
  assert.equal(example.formattedTime, WORKED_EXAMPLE.outputs.formattedTime);
}
