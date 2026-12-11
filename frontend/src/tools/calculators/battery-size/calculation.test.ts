import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateLeadAcidCapacity,
  calculateLithiumIonCapacity,
  calculateLoadCurrent,
  calculateRemainingCapacity,
  calculateRequiredCapacity,
  generateBatterySizeResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateBatterySize } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('load and capacity', () => {
  it('TEST 1 — 120 W / 12 V = 10 A', () => {
    assert.equal(calculateLoadCurrent(120, 12), 10);
  });

  it('TEST 2 — 10 A × 5 h = 50 Ah ideal', () => {
    assert.equal(calculateRequiredCapacity(10, 5), 50);
  });

  it('TEST 3 — lead-acid 20% reserve → 62.5 Ah', () => {
    assert.equal(calculateLeadAcidCapacity(10, 5, 20, 0), 62.5);
  });

  it('TEST 4 — lithium-ion 20% reserve → 62.5 Ah', () => {
    assert.equal(calculateLithiumIonCapacity(10, 5, 20), 62.5);
  });

  it('TEST 5 — remaining 100 Ah @ 50% → 50 Ah', () => {
    assert.equal(calculateRemainingCapacity(100, 50), 50);
  });

  it('TEST 6 — 120 W / 24 V = 5 A', () => {
    assert.equal(calculateLoadCurrent(120, 24), 5);
  });

  it('TEST 7 — 10 A × 10 h = 100 Ah ideal', () => {
    assert.equal(calculateRequiredCapacity(10, 10), 100);
  });

  it('Q=100 → NaN (no division)', () => {
    assert.ok(Number.isNaN(calculateLithiumIonCapacity(10, 5, 100)));
  });
});

describe('evaluateBatterySize', () => {
  it('defaults → 10 A, 62.5 Ah', () => {
    const { result, errors } = evaluateBatterySize(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.loadCurrentA, 10);
    assert.equal(result!.idealCapacityAh, 50);
    assert.equal(result!.requiredCapacityAh, 62.5);
  });

  it('TEST 8 — reserve 100% rejected', () => {
    const { result, errors } = evaluateBatterySize({
      ...createEmptyInput(),
      remainingCharge: '100',
    });
    assert.equal(result, null);
    assert.ok(errors.remainingCharge);
  });

  it('rejects zero voltage', () => {
    const { result, errors } = evaluateBatterySize({
      ...createEmptyInput(),
      voltage: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.voltage);
  });

  it('rejects negative load', () => {
    const { result, errors } = evaluateBatterySize({
      ...createEmptyInput(),
      applicationLoad: '-10',
    });
    assert.equal(result, null);
    assert.ok(errors.applicationLoad);
  });

  it('TEST 10 — switch to lithium-ion same Bn with e=0', () => {
    const lead = evaluateBatterySize({
      ...createEmptyInput(),
      batteryType: 'lead-acid',
    });
    const li = evaluateBatterySize({
      ...createEmptyInput(),
      batteryType: 'lithium-ion',
    });
    assert.equal(lead.result!.requiredCapacityAh, 62.5);
    assert.equal(li.result!.requiredCapacityAh, 62.5);
    assert.match(lead.result!.formulaLabel, /1 \+ e/);
    assert.equal(
      li.result!.formulaLabel,
      'Bn = (100 × Il × t) / (100 − Q)'
    );
  });

  it('optional nominal remaining', () => {
    const { result } = evaluateBatterySize({
      ...createEmptyInput(),
      nominalCapacity: '100',
      remainingCharge: '50',
    });
    assert.ok(result);
    assert.equal(result!.remainingCapacityAh, 50);
    // 50% reserve → Bn = 50 / 0.5 = 100 Ah required
    assert.equal(result!.requiredCapacityAh, 100);
  });
});

const worked = generateBatterySizeResult({
  batteryType: WORKED_EXAMPLE.inputs.batteryType,
  applicationLoadW: WORKED_EXAMPLE.inputs.applicationLoadW,
  voltageV: WORKED_EXAMPLE.inputs.voltageV,
  requiredDurationH: WORKED_EXAMPLE.inputs.requiredDurationH,
  reservePercent: WORKED_EXAMPLE.inputs.reservePercent,
  nominalCapacityAh: WORKED_EXAMPLE.inputs.nominalCapacityAh,
});
assert.equal(worked.loadCurrentA, WORKED_EXAMPLE.outputs.loadCurrentA);
assert.equal(worked.idealCapacityAh, WORKED_EXAMPLE.outputs.idealCapacityAh);
assert.ok(
  Math.abs(worked.requiredCapacityAh - WORKED_EXAMPLE.outputs.requiredCapacityAh) < 1e-6,
);
assert.equal(
  worked.usableDischargePercent,
  WORKED_EXAMPLE.outputs.usableDischargePercent,
);
assert.equal(worked.displayRequiredAh, WORKED_EXAMPLE.outputs.displayRequiredAh);
assert.equal(worked.displayLoadCurrent, WORKED_EXAMPLE.outputs.displayLoadCurrent);
