import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAverageAmpDrawFromFlight,
  calculateAverageAmpDrawFromWeight,
  calculateBatteryEnergy,
  calculateEstimatedFlightTimeMin,
  calculateUsableBatteryCapacity,
  generateDroneFlightResult,
} from './calculation';
import { evaluateDroneFlight } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('battery math', () => {
  it('usable capacity 5 Ah × 80% = 4 Ah', () => {
    assert.equal(calculateUsableBatteryCapacity(5, 80), 4);
  });

  it('battery energy 5 Ah × 36 V = 180 Wh', () => {
    assert.equal(calculateBatteryEnergy(5, 36), 180);
  });

  it('amp draw from 4 Ah / 20 min = 12 A', () => {
    assert.equal(calculateAverageAmpDrawFromFlight(4, 20), 12);
  });

  it('weight estimate (2.5 kg × 170 W/kg) / 36 V', () => {
    const a = calculateAverageAmpDrawFromWeight(2.5, 170, 36);
    assert.ok(Math.abs(a - 425 / 36) < 1e-9);
  });

  it('flight time (min) = usable / A × 60', () => {
    assert.equal(calculateEstimatedFlightTimeMin(4, 12), 20);
  });
});

describe('generateDroneFlightResult', () => {
  it('quadcopter article example — weight estimate', () => {
    const r = generateDroneFlightResult({
      capacityAh: 5,
      dischargePercent: 80,
      voltageV: 36,
      auwKg: 2.5,
      measuredFlightMin: null,
      powerWPerKg: 170,
    });
    assert.equal(r.ampDrawSource, 'weight-estimate');
    assert.equal(r.usableCapacityAh, 4);
    assert.equal(r.batteryEnergyWh, 180);
    assert.ok(r.averageAmpDrawA != null);
    assert.ok(Math.abs(r.averageAmpDrawA! - 425 / 36) < 1e-9);
    assert.ok(r.estimatedFlightMin != null);
    assert.ok(Math.abs(r.estimatedFlightMin! - (4 / (425 / 36)) * 60) < 1e-6);
  });

  it('measured flight prioritizes over weight', () => {
    const r = generateDroneFlightResult({
      capacityAh: 5,
      dischargePercent: 80,
      voltageV: 36,
      auwKg: 2.5,
      measuredFlightMin: 20,
      powerWPerKg: 170,
    });
    assert.equal(r.ampDrawSource, 'measured-flight');
    assert.equal(r.averageAmpDrawA, 12);
    assert.equal(r.estimatedFlightMin, 20);
  });

  it('discharge 90% increases usable', () => {
    const a = calculateUsableBatteryCapacity(5, 80);
    const b = calculateUsableBatteryCapacity(5, 90);
    assert.ok(b > a);
  });
});

describe('evaluateDroneFlight', () => {
  it('defaults evaluate with weight estimate', () => {
    const { result, errors } = evaluateDroneFlight(createEmptyInput());
    assert.equal(errors.form, undefined);
    assert.ok(result);
    assert.equal(result!.ampDrawSource, 'weight-estimate');
  });

  it('zero capacity → error', () => {
    const { result, errors } = evaluateDroneFlight({
      ...createEmptyInput(),
      capacityAh: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.capacityAh);
  });

  it('blank all → null', () => {
    const { result } = evaluateDroneFlight({
      ...createEmptyInput(),
      capacityAh: '',
      voltageV: '',
      auwKg: '',
      measuredFlightMin: '',
      powerWPerKg: '',
      dischargePercent: '80',
    });
    assert.equal(result, null);
  });
});

{
  const r = generateDroneFlightResult(WORKED_EXAMPLE.inputs);
  assert.equal(r.ampDrawSource, WORKED_EXAMPLE.outputs.ampDrawSource);
  assert.equal(r.usableCapacityAh, WORKED_EXAMPLE.outputs.usableCapacityAh);
  assert.equal(r.batteryEnergyWh, WORKED_EXAMPLE.outputs.batteryEnergyWh);
  assert.ok(
    Math.abs((r.averageAmpDrawA ?? 0) - WORKED_EXAMPLE.outputs.averageAmpDrawA) < 1e-6,
  );
  assert.ok(
    Math.abs((r.estimatedFlightMin ?? 0) - WORKED_EXAMPLE.outputs.estimatedFlightMin) < 1e-6,
  );
  assert.equal(r.displayUsableAh, WORKED_EXAMPLE.outputs.displayUsableAh);
  assert.equal(r.displayAmpDraw, WORKED_EXAMPLE.outputs.displayAmpDraw);
  assert.equal(r.displayFlightMin, WORKED_EXAMPLE.outputs.displayFlightMin);
  assert.equal(r.displayEnergyWh, WORKED_EXAMPLE.outputs.displayEnergyWh);
}
