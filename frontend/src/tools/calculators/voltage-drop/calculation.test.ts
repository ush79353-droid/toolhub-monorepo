/**
 * Voltage Drop Calculator — self-check (run: npx tsx calculation.test.ts)
 */

import assert from 'node:assert/strict';
import {
  calculateDCVoltageDrop,
  calculateReceivingVoltage,
  calculateSinglePhaseVoltageDrop,
  calculateThreePhaseVoltageDrop,
  calculateVoltageDrop,
  calculateVoltageDropPercentage,
  convertDistanceToFeet,
  effectiveZ,
  toOhmPerMeter,
} from './calculation';
import { getNecConductorData, getNecDcResistance } from './nec-table9';
import { createDefaultInput, type VoltageDropInput } from './types';
import {
  clearVoltageDropCalculator,
  evaluateVoltageDrop,
  resetVoltageDropCalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function almost(a: number, b: number, eps = 1e-9): void {
  assert.ok(
    Math.abs(a - b) <= eps * Math.max(1, Math.abs(a), Math.abs(b)),
    `${a} ≈ ${b}`,
  );
}

function base(partial: Partial<VoltageDropInput> = {}): VoltageDropInput {
  return { ...createDefaultInput(), ...partial };
}

// TEST 1 — DC: Vd = 2 I L R
{
  const vd = calculateDCVoltageDrop(10, 100, 0.001);
  almost(vd, 2);
}

// TEST 2 — Single-phase AC
{
  const pf = 0.85;
  const z = effectiveZ(0.25, 0.059, pf);
  const vd = calculateSinglePhaseVoltageDrop(1, 1000, 0.25 / 1000, 0.059 / 1000, pf);
  almost(vd, 2 * 1 * 1000 * (z / 1000));
}

// TEST 3 — Three-phase AC
{
  const vd = calculateThreePhaseVoltageDrop(10, 100, 0.001, 0.0005, 0.9);
  const z = effectiveZ(0.001, 0.0005, 0.9);
  almost(vd, Math.sqrt(3) * 10 * 100 * z);
}

// TEST 4 — Copper NEC lookup
{
  const cu = getNecConductorData('3', 'copper', 'steel');
  almost(cu.rPer1000Ft, 0.25);
  almost(cu.xPer1000Ft, 0.059);
}

// TEST 5 — Aluminum NEC lookup
{
  const al = getNecConductorData('3', 'aluminum', 'steel');
  almost(al.rPer1000Ft, 0.4);
  const dc = getNecDcResistance('12', 'aluminum');
  almost(dc, 3.25);
}

// TEST 6 — Wire size unavailable aluminum 14
{
  assert.throws(() => getNecConductorData('14', 'aluminum', 'pvc'));
}

// TEST 7 — Distance conversion
{
  almost(convertDistanceToFeet(1, 'm'), 1 / 0.3048);
  almost(convertDistanceToFeet(10, 'ft'), 10);
}

// TEST 8 — Power factor / effective Z
{
  almost(effectiveZ(1, 0, 1), 1);
  almost(effectiveZ(0, 1, 0), 1);
}

// TEST 9 — Parallel sets (NEC)
{
  const one = calculateVoltageDrop(
    base({
      mode: 'nec',
      phase: 'dc',
      wireSize: '12',
      conductorSets: '1',
      distance: '1000',
      distanceUnit: 'ft',
      loadCurrent: '10',
      voltage: '120',
    }),
  );
  const two = calculateVoltageDrop(
    base({
      mode: 'nec',
      phase: 'dc',
      wireSize: '12',
      conductorSets: '2',
      distance: '1000',
      distanceUnit: 'ft',
      loadCurrent: '10',
      voltage: '120',
    }),
  );
  almost(two.voltageDropV * 2, one.voltageDropV, 1e-9);
}

// TEST 10 — Custom Other mode
{
  const r = calculateVoltageDrop(
    base({
      mode: 'other',
      phase: 'dc',
      customResistance: '1',
      customReactance: '0',
      impedanceUnit: 'ohm_1000ft',
      distance: '1000',
      distanceUnit: 'ft',
      loadCurrent: '1',
      voltage: '120',
      conductorSets: '1',
    }),
  );
  // 1 Ω/1000ft → 1/304.8 Ω/m; length 304.8 m; Vd = 2*1*304.8*(1/304.8) = 2
  almost(r.voltageDropV, 2, 1e-9);
}

// TEST 11 — Percentage
{
  almost(calculateVoltageDropPercentage(6, 120), 5);
}

// TEST 12 — Receiving voltage
{
  almost(calculateReceivingVoltage(120, 4.25), 115.75);
}

// TEST 13 — Clear / reset
{
  const cleared = clearVoltageDropCalculator('nec');
  assert.equal(cleared.voltage, '');
  const reset = resetVoltageDropCalculator('estimated');
  assert.equal(reset.mode, 'estimated');
  assert.equal(reset.voltage, '120');
}

// TEST 14 — Mode switching preserve + evaluate
{
  const nec = evaluateVoltageDrop(base({ mode: 'nec' }));
  assert.ok(nec.result);
  const est = evaluateVoltageDrop(
    base({ mode: 'estimated', wireSize: '3', temperatureC: '75' }),
  );
  assert.ok(est.result);
}

// TEST 15 — Invalid
{
  assert.ok(evaluateVoltageDrop(base({ voltage: '0' })).errors.voltage);
  assert.ok(evaluateVoltageDrop(base({ distance: '' })).errors.distance);
  assert.ok(
    evaluateVoltageDrop(base({ powerFactor: '0', phase: 'single' })).errors
      .powerFactor,
  );
  assert.ok(
    evaluateVoltageDrop(
      base({ mode: 'nec', material: 'aluminum', wireSize: '14' }),
    ).errors.wireSize,
  );
}

// Integration: default NEC single-phase
{
  const r = calculateVoltageDrop(createDefaultInput());
  assert.ok(r.voltageDropV > 0);
  assert.ok(r.receivingVoltage < r.sourceVoltage);
  almost(toOhmPerMeter(1, 'ohm_1000ft') * 304.8, 1);
}

// WORKED_EXAMPLE lock
{
  const r = calculateVoltageDrop(WORKED_EXAMPLE.inputs);
  almost(r.voltageDropV, WORKED_EXAMPLE.outputs.voltageDropV, 1e-9);
  almost(
    r.voltageDropPercent,
    WORKED_EXAMPLE.outputs.voltageDropPercent,
    1e-9,
  );
  assert.equal(r.sourceVoltage, WORKED_EXAMPLE.outputs.sourceVoltage);
  almost(r.receivingVoltage, WORKED_EXAMPLE.outputs.receivingVoltage, 1e-9);
  assert.equal(r.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
}

console.log('voltage-drop calculation.test.ts: all assertions passed');
