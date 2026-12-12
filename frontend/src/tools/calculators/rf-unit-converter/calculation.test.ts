import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateRFCurrent,
  calculateRFPower,
  convertDBmToWatts,
  convertDBWToWatts,
  convertRfUnit,
  convertWattsToDBm,
  convertWattsToDBW,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { impedanceToOhms, voltageToRms } from './units';
import { evaluateRfUnit } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('rf unit converter', () => {
  it('TEST 1 — 1 Vrms · 50 Ω', () => {
    const p = calculateRFPower(1, 50);
    assert.equal(p, 0.02);
    assert.ok(Math.abs((convertWattsToDBm(p) ?? 0) - 13.0103) < 1e-3);
    assert.ok(Math.abs((convertWattsToDBW(p) ?? 0) - -16.9897) < 1e-3);
    assert.equal(calculateRFCurrent(1, 50), 0.02);
    const r = convertRfUnit(createEmptyInput());
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.powerW, 0.02);
  });

  it('TEST 2 — 2 Vrms · 50 Ω', () => {
    const p = calculateRFPower(2, 50);
    assert.equal(p, 0.08);
    assert.ok(Math.abs((convertWattsToDBm(p) ?? 0) - 19.0309) < 1e-3);
  });

  it('TEST 3 — 1 V peak', () => {
    const vRms = voltageToRms(1, 'V_peak');
    assert.ok(Math.abs(vRms - 1 / Math.SQRT2) < 1e-9);
    const p = calculateRFPower(vRms, 50);
    assert.ok(Math.abs(p - 0.01) < 1e-12);
    assert.ok(Math.abs((convertWattsToDBm(p) ?? 0) - 10) < 1e-9);
  });

  it('TEST 4 — 2 Vpp', () => {
    const vRms = voltageToRms(2, 'V_pp');
    assert.ok(Math.abs(vRms - 1 / Math.SQRT2) < 1e-9);
    assert.ok(Math.abs(calculateRFPower(vRms, 50) - 0.01) < 1e-12);
  });

  it('TEST 5 — impedance unit equivalence', () => {
    const a = convertRfUnit(createEmptyInput());
    const b = convertRfUnit({
      ...createEmptyInput(),
      impedance: '50000',
      impedanceUnit: 'mohm',
    });
    const c = convertRfUnit({
      ...createEmptyInput(),
      impedance: '0.05',
      impedanceUnit: 'kohm',
    });
    assert.ok(!('error' in a) && !('error' in b) && !('error' in c));
    if ('error' in a || 'error' in b || 'error' in c) return;
    assert.ok(Math.abs(a.powerW - b.powerW) < 1e-12);
    assert.ok(Math.abs(a.powerW - c.powerW) < 1e-12);
    assert.equal(impedanceToOhms(0.00005, 'Mohm'), 50);
  });

  it('TEST 6–8 — dBm / dBW', () => {
    assert.equal(convertDBmToWatts(0), 0.001);
    assert.equal(convertDBWToWatts(0), 1);
    assert.ok(Math.abs((convertWattsToDBm(1) ?? 0) - 30) < 1e-9);
    assert.equal(convertWattsToDBW(1), 0);
  });

  it('TEST 9 — current 20 mA', () => {
    assert.equal(calculateRFCurrent(1, 50), 0.02);
  });

  it('TEST 10 — zero voltage', () => {
    const r = convertRfUnit({ ...createEmptyInput(), voltage: '0' });
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.powerW, 0);
    assert.equal(r.dbm, null);
    assert.equal(r.dbw, null);
  });

  it('TEST 11–12 — validation', () => {
    assert.equal(evaluateRfUnit(createBlankInput()).result, null);
    assert.equal(
      evaluateRfUnit({ ...createEmptyInput(), impedance: '0' }).result,
      null
    );
    assert.equal(
      evaluateRfUnit({ ...createEmptyInput(), voltage: '-1' }).result,
      null
    );
  });
});

{
  const actual = convertRfUnit({
    ...createEmptyInput(),
    impedance: WORKED_EXAMPLE.inputs.impedance,
    impedanceUnit: WORKED_EXAMPLE.inputs.impedanceUnit,
    voltage: WORKED_EXAMPLE.inputs.voltage,
    voltageUnit: WORKED_EXAMPLE.inputs.voltageUnit,
  });
  assert.ok(!('error' in actual));
  if ('error' in actual) throw new Error(actual.error);
  assert.equal(actual.zOhm, WORKED_EXAMPLE.outputs.zOhm);
  assert.equal(actual.vRms, WORKED_EXAMPLE.outputs.vRms);
  assert.ok(Math.abs(actual.powerW - WORKED_EXAMPLE.outputs.powerW) < 1e-6);
  assert.ok(Math.abs(actual.currentA - WORKED_EXAMPLE.outputs.currentA) < 1e-6);
  assert.ok(
    actual.dbm != null &&
      Math.abs(actual.dbm - WORKED_EXAMPLE.outputs.dbm) < 1e-6
  );
  assert.ok(
    actual.dbw != null &&
      Math.abs(actual.dbw - WORKED_EXAMPLE.outputs.dbw) < 1e-6
  );
}
