import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBatteryCapacity,
  calculateBatteryRuntimeFromPower,
  calculateCRate,
  calculateChargingTime,
  calculateDischargeCurrent,
  calculateDischargingTime,
  calculateMilliampHours,
  calculateStoredEnergy,
  calculateUsableCapacity,
  convertCapacityToAh,
  convertVoltageToVolts,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateBatteryCapacity } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('stored energy and capacity', () => {
  it('TEST 1 — 12 V × 100 Ah = 1200 Wh', () => {
    assert.equal(calculateStoredEnergy(12, 100), 1200);
  });

  it('TEST 2 — 240 Wh / 12 V = 20 Ah', () => {
    assert.equal(calculateBatteryCapacity(240, 12), 20);
  });

  it('TEST 3 — 2200 mAh @ 11.1 V → 2.2 Ah, 24.42 Wh', () => {
    const ah = convertCapacityToAh(2200, 'mAh');
    assert.equal(ah, 2.2);
    assert.equal(calculateStoredEnergy(11.1, ah), 24.42);
  });

  it('medical 12 V × 7 Ah = 84 Wh', () => {
    assert.equal(calculateStoredEnergy(12, 7), 84);
  });

  it('TEST 9 — unit conversions', () => {
    assert.equal(calculateMilliampHours(1), 1000);
    assert.equal(convertCapacityToAh(1000, 'mAh'), 1);
    assert.equal(convertVoltageToVolts(12000, 'mV'), 12);
    assert.equal(convertVoltageToVolts(0.012, 'kV'), 12);
  });
});

describe('C-rate and current', () => {
  it('TEST 4 — 50 A / 100 Ah = 0.5C', () => {
    assert.equal(calculateCRate(50, 100), 0.5);
  });

  it('TEST 5 — 0.5C × 100 Ah = 50 A', () => {
    assert.equal(calculateDischargeCurrent(0.5, 100), 50);
  });
});

describe('charge / discharge / runtime', () => {
  it('TEST 6 — charging time ≈ 4.444… h', () => {
    const t = calculateChargingTime({
      capacityAh: 100,
      initialSoc: 0.2,
      targetSoc: 1,
      chargeCurrentA: 20,
      efficiency: 0.9,
    });
    assert.ok(Math.abs(t - 4.444444444444) < 1e-9);
  });

  it('TEST 7 — discharge 80% DoD @ 20 A → 4 h', () => {
    const usable = calculateUsableCapacity(100, 0.8);
    assert.equal(usable, 80);
    assert.equal(calculateDischargingTime(usable, 20), 4);
  });

  it('TEST 8 — 1000 Wh / 100 W = 10 h', () => {
    assert.equal(calculateBatteryRuntimeFromPower(1000, 100), 10);
  });
});

describe('evaluateBatteryCapacity', () => {
  it('defaults → 1200 Wh', () => {
    const { result, errors } = evaluateBatteryCapacity(createEmptyInput());
    assert.ok(!errors.voltage && !errors.capacity);
    assert.ok(result);
    assert.equal(result!.storedEnergyWh, 1200);
  });

  it('rejects zero voltage', () => {
    const { result, errors } = evaluateBatteryCapacity({
      ...createEmptyInput(),
      voltage: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.voltage);
  });

  it('rejects negative capacity', () => {
    const { result, errors } = evaluateBatteryCapacity({
      ...createEmptyInput(),
      capacity: '-5',
    });
    assert.equal(result, null);
    assert.ok(errors.capacity);
  });

  it('drone preset via evaluate', () => {
    const { result } = evaluateBatteryCapacity({
      ...createEmptyInput(),
      voltage: '11.1',
      capacity: '2200',
      capacityUnit: 'mAh',
    });
    assert.ok(result);
    assert.equal(result!.capacityAh, 2.2);
    assert.equal(result!.storedEnergyWh, 24.42);
  });
});

{
  const worked = calculateStoredEnergy(
    WORKED_EXAMPLE.inputs.voltageV,
    WORKED_EXAMPLE.inputs.capacityAh,
  );
  assert.equal(worked, WORKED_EXAMPLE.outputs.storedEnergyWh);
}
