import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePCBTraceResistance,
  calculatePowerDissipation,
  calculateTemperatureCorrectedResistivity,
  calculateVoltageDrop,
  convertPcbTraceResistance,
} from './calculation';
import {
  COPPER_RESISTIVITY_20C,
  createBlankInput,
  createEmptyInput,
} from './types';
import { dimToMillimeters, lengthToMeters } from './units';
import { evaluatePcbTraceResistance } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pcb trace resistance', () => {
  it('TEST 1 — base resistance matches SI', () => {
    const wM = 0.001;
    const tM = 35e-6;
    const L = 0.1; // 10 cm
    const A = wM * tM;
    const R = calculatePCBTraceResistance(COPPER_RESISTIVITY_20C, L, A);
    const { result } = evaluatePcbTraceResistance({
      ...createEmptyInput(),
      ambient: '20',
    });
    assert.ok(result);
    assert.ok(Math.abs(result.resistanceOhm - R) / R < 1e-9);
  });

  it('TEST 2 — wider lowers R', () => {
    const narrow = convertPcbTraceResistance({
      ...createEmptyInput(),
      width: '0.5',
    });
    const wide = convertPcbTraceResistance({
      ...createEmptyInput(),
      width: '2',
    });
    assert.ok(!('error' in narrow) && !('error' in wide));
    assert.ok(wide.resistanceOhm < narrow.resistanceOhm);
  });

  it('TEST 3 — longer raises R proportionally', () => {
    const short = convertPcbTraceResistance({
      ...createEmptyInput(),
      length: '5',
      lengthUnit: 'cm',
    });
    const long = convertPcbTraceResistance({
      ...createEmptyInput(),
      length: '10',
      lengthUnit: 'cm',
    });
    assert.ok(!('error' in short) && !('error' in long));
    assert.ok(Math.abs(long.resistanceOhm / short.resistanceOhm - 2) < 1e-9);
  });

  it('TEST 4 — thicker lowers R', () => {
    const thin = convertPcbTraceResistance({
      ...createEmptyInput(),
      thickness: '17.5',
    });
    const thick = convertPcbTraceResistance({
      ...createEmptyInput(),
      thickness: '70',
    });
    assert.ok(!('error' in thin) && !('error' in thick));
    assert.ok(thick.resistanceOhm < thin.resistanceOhm);
  });

  it('TEST 5 — higher temp raises R', () => {
    const cool = convertPcbTraceResistance({
      ...createEmptyInput(),
      ambient: '20',
    });
    const hot = convertPcbTraceResistance({
      ...createEmptyInput(),
      ambient: '100',
    });
    assert.ok(!('error' in cool) && !('error' in hot));
    assert.ok(hot.resistanceOhm > cool.resistanceOhm);
  });

  it('TEST 6 — resistivity scales R', () => {
    const a = convertPcbTraceResistance(createEmptyInput());
    const b = convertPcbTraceResistance({
      ...createEmptyInput(),
      resistivity: String(COPPER_RESISTIVITY_20C * 2),
    });
    assert.ok(!('error' in a) && !('error' in b));
    assert.ok(Math.abs(b.resistanceOhm / a.resistanceOhm - 2) < 1e-9);
  });

  it('TEST 7 — unit consistency', () => {
    const a = convertPcbTraceResistance(createEmptyInput());
    const b = convertPcbTraceResistance({
      ...createEmptyInput(),
      width: '1000',
      widthUnit: 'um',
      length: '100',
      lengthUnit: 'mm',
      thickness: '0.035',
      thicknessUnit: 'mm',
    });
    assert.ok(!('error' in a) && !('error' in b));
    assert.ok(Math.abs(a.resistanceOhm - b.resistanceOhm) / a.resistanceOhm < 1e-9);
  });

  it('TEST 8–9 — V and P', () => {
    const R = 0.05;
    assert.equal(calculateVoltageDrop(2, R), 0.1);
    assert.equal(calculatePowerDissipation(2, R), 0.2);
  });

  it('current unlocks V/P', () => {
    const { result } = evaluatePcbTraceResistance({
      ...createEmptyInput(),
      current: '1',
    });
    assert.ok(result);
    assert.ok(result.voltageDropV != null);
    assert.ok(result.powerWV != null);
    assert.ok(result.currentDensityAPerMm2 != null);
  });

  it('no current → no V/P', () => {
    const { result } = evaluatePcbTraceResistance(createEmptyInput());
    assert.ok(result);
    assert.equal(result.voltageDropV, null);
  });

  it('invalid width', () => {
    const { result, errors } = evaluatePcbTraceResistance({
      ...createEmptyInput(),
      width: '0',
    });
    assert.ok(errors.width);
    assert.equal(result, null);
  });

  it('blank invalid', () => {
    const { result } = evaluatePcbTraceResistance(createBlankInput());
    assert.equal(result, null);
  });

  it('rho temperature formula', () => {
    const rho = calculateTemperatureCorrectedResistivity(
      COPPER_RESISTIVITY_20C,
      0.00393,
      120,
      20
    );
    assert.ok(rho > COPPER_RESISTIVITY_20C);
  });

  it('helpers', () => {
    assert.equal(dimToMillimeters(1000, 'um'), 1);
    assert.equal(lengthToMeters(10, 'cm'), 0.1);
  });
});

{
  const example = convertPcbTraceResistance(WORKED_EXAMPLE.inputs);
  assert.ok(!('error' in example));
  assert.ok(Math.abs(example.resistanceOhm - WORKED_EXAMPLE.outputs.resistanceOhm) < 1e-6);
  assert.ok(
    Math.abs(example.resistanceAtRefOhm - WORKED_EXAMPLE.outputs.resistanceAtRefOhm) < 1e-6,
  );
  assert.ok(Math.abs(example.rhoT - WORKED_EXAMPLE.outputs.rhoT) < 1e-18);
  assert.ok(Math.abs(example.areaMm2 - WORKED_EXAMPLE.outputs.areaMm2) < 1e-6);
  assert.equal(example.evalTempC, WORKED_EXAMPLE.outputs.evalTempC);
  assert.ok(
    Math.abs(example.resistancePerMeter - WORKED_EXAMPLE.outputs.resistancePerMeter) < 1e-6,
  );
  assert.ok(Math.abs(example.conductanceS - WORKED_EXAMPLE.outputs.conductanceS) < 1e-6);
}

console.log('pcb-trace-resistance/calculation.test.ts: ok');
