import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAverageCurrent,
  calculateBatteryEnergy,
  calculateBatteryLifeFromCurrent,
  calculateBatteryLifeFromPower,
  calculateUsableCapacity,
  convertCapacityToMah,
  convertTimeToHours,
  formatBatteryLifeResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateBatteryLife } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('basic battery life', () => {
  it('TEST 1 — 5000 mAh, 20%, 500 mA → 8 h', () => {
    const usable = calculateUsableCapacity(5000, 0.2);
    assert.equal(usable, 4000);
    assert.equal(calculateBatteryLifeFromCurrent(usable, 500), 8);
  });

  it('TEST 2 — 0% safety → 10 h', () => {
    const usable = calculateUsableCapacity(5000, 0);
    assert.equal(calculateBatteryLifeFromCurrent(usable, 500), 10);
  });

  it('TEST 3 — 250 mA → 16 h', () => {
    const usable = calculateUsableCapacity(5000, 0.2);
    assert.equal(calculateBatteryLifeFromCurrent(usable, 250), 16);
  });

  it('TEST 4 — 5 Ah = 5000 mAh', () => {
    assert.equal(convertCapacityToMah(5, 'Ah'), 5000);
  });

  it('TEST 5 — wattage mode → 8 h', () => {
    const energy = calculateBatteryEnergy(5, 3.7);
    assert.equal(energy, 18.5);
    const usable = calculateUsableCapacity(energy, 0.2);
    assert.equal(usable, 14.8);
    assert.equal(calculateBatteryLifeFromPower(usable, 1.85), 8);
  });

  it('TEST 6 — awake/sleep → 48 mA, ≈83.333 h', () => {
    const avg = calculateAverageCurrent(200, 2, 10, 8);
    assert.equal(avg, 48);
    const life = calculateBatteryLifeFromCurrent(4000, avg);
    assert.ok(Math.abs(life - 83.3333333333) < 1e-8);
  });

  it('TEST 7 — time conversions', () => {
    assert.equal(convertTimeToHours(60, 'min'), 1);
    assert.equal(convertTimeToHours(3600, 's'), 1);
    assert.equal(convertTimeToHours(24, 'h'), 24);
  });
});

describe('formatting', () => {
  it('formats 8 hours', () => {
    assert.equal(formatBatteryLifeResult(8), '8 hours');
  });

  it('formats multi-day', () => {
    const s = formatBatteryLifeResult(36);
    assert.match(s, /1 day/);
    assert.match(s, /12 hour/);
  });
});

describe('evaluateBatteryLife', () => {
  it('defaults → 8 hours continuous current', () => {
    const { result, errors } = evaluateBatteryLife(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.lifeHours, 8);
    assert.equal(result!.usableCapacityMah, 4000);
  });

  it('TEST 8 — zero current rejected', () => {
    const { result, errors } = evaluateBatteryLife({
      ...createEmptyInput(),
      deviceCurrentMa: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.deviceCurrentMa);
  });

  it('rejects negative capacity', () => {
    const { result, errors } = evaluateBatteryLife({
      ...createEmptyInput(),
      capacity: '-1',
    });
    assert.equal(result, null);
    assert.ok(errors.capacity);
  });

  it('rejects safety > 100', () => {
    const { result, errors } = evaluateBatteryLife({
      ...createEmptyInput(),
      dischargeSafety: '150',
    });
    assert.equal(result, null);
    assert.ok(errors.dischargeSafety);
  });

  it('awake/sleep evaluate', () => {
    const { result } = evaluateBatteryLife({
      ...createEmptyInput(),
      operatingMode: 'awake-sleep',
      consumptionMode: 'current',
      awakeCurrentMa: '200',
      sleepCurrentMa: '10',
      awakeTime: '2',
      sleepTime: '8',
    });
    assert.ok(result);
    assert.equal(result!.averageCurrentMa, 48);
    assert.ok(Math.abs(result!.lifeHours - 83.3333333333) < 1e-8);
  });

  it('wattage continuous evaluate', () => {
    const { result } = evaluateBatteryLife({
      ...createEmptyInput(),
      capacity: '5',
      capacityUnit: 'Ah',
      consumptionMode: 'wattage',
      batteryVoltage: '3.7',
      devicePowerW: '1.85',
      operatingMode: 'continuous',
    });
    assert.ok(result);
    assert.equal(result!.lifeHours, 8);
  });

  it('rejects both awake and sleep zero', () => {
    const { result, errors } = evaluateBatteryLife({
      ...createEmptyInput(),
      operatingMode: 'awake-sleep',
      awakeTime: '0',
      sleepTime: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.form);
  });
});

{
  const usable = calculateUsableCapacity(
    WORKED_EXAMPLE.inputs.capacityMah,
    WORKED_EXAMPLE.inputs.dischargeSafetyFraction,
  );
  const life = calculateBatteryLifeFromCurrent(
    usable,
    WORKED_EXAMPLE.inputs.averageCurrentMa,
  );
  assert.equal(usable, WORKED_EXAMPLE.outputs.usableCapacityMah);
  assert.equal(life, WORKED_EXAMPLE.outputs.lifeHours);
  assert.equal(
    formatBatteryLifeResult(life),
    WORKED_EXAMPLE.outputs.display,
  );
}
