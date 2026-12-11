import assert from 'node:assert/strict';
import {
  calculateOhmsLaw,
  convertCurrentToBase,
  convertFromBase,
  convertPowerToBase,
  convertResistanceToBase,
  convertVoltageToBase,
  detectOhmsPair,
} from './calculation';
import { evaluateOhmsLaw } from './validation';
import { createBlankInput, createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — V + I → R=550, P=22
{
  const r = calculateOhmsLaw({
    pair: 'VI',
    known: ['V', 'I'],
    calculated: ['R', 'P'],
    voltage: 110,
    voltageUnit: 'V',
    current: 0.2,
    currentUnit: 'A',
    resistanceUnit: 'ohm',
    powerUnit: 'W',
  });
  nearly(r.si.resistanceOhm, 550);
  nearly(r.si.powerW, 22);
}

// TEST 2 — V + R → I=2, P=24
{
  const r = calculateOhmsLaw({
    pair: 'VR',
    known: ['V', 'R'],
    calculated: ['I', 'P'],
    voltage: 12,
    voltageUnit: 'V',
    resistance: 6,
    resistanceUnit: 'ohm',
    currentUnit: 'A',
    powerUnit: 'W',
  });
  nearly(r.si.currentA, 2);
  nearly(r.si.powerW, 24);
}

// TEST 3 — I + R → V=20, P=40
{
  const r = calculateOhmsLaw({
    pair: 'IR',
    known: ['I', 'R'],
    calculated: ['V', 'P'],
    current: 2,
    currentUnit: 'A',
    resistance: 10,
    resistanceUnit: 'ohm',
    voltageUnit: 'V',
    powerUnit: 'W',
  });
  nearly(r.si.voltageV, 20);
  nearly(r.si.powerW, 40);
}

// TEST 4 — V + P → I=2, R=6
{
  const r = calculateOhmsLaw({
    pair: 'VP',
    known: ['V', 'P'],
    calculated: ['I', 'R'],
    voltage: 12,
    voltageUnit: 'V',
    power: 24,
    powerUnit: 'W',
    currentUnit: 'A',
    resistanceUnit: 'ohm',
  });
  nearly(r.si.currentA, 2);
  nearly(r.si.resistanceOhm, 6);
}

// TEST 5 — I + P → V=20, R=10
{
  const r = calculateOhmsLaw({
    pair: 'IP',
    known: ['I', 'P'],
    calculated: ['V', 'R'],
    current: 2,
    currentUnit: 'A',
    power: 40,
    powerUnit: 'W',
    voltageUnit: 'V',
    resistanceUnit: 'ohm',
  });
  nearly(r.si.voltageV, 20);
  nearly(r.si.resistanceOhm, 10);
}

// TEST 6 — R + P → I=2, V=20
{
  const r = calculateOhmsLaw({
    pair: 'RP',
    known: ['R', 'P'],
    calculated: ['V', 'I'],
    resistance: 10,
    resistanceUnit: 'ohm',
    power: 40,
    powerUnit: 'W',
    voltageUnit: 'V',
    currentUnit: 'A',
  });
  nearly(r.si.currentA, 2);
  nearly(r.si.voltageV, 20);
}

// Unit conversions
{
  nearly(convertVoltageToBase(1000, 'mV'), 1);
  nearly(convertCurrentToBase(1000, 'mA'), 1);
  nearly(convertResistanceToBase(1, 'kohm'), 1000);
  nearly(convertPowerToBase(1, 'kW'), 1000);
  nearly(convertPowerToBase(1, 'MW'), 1_000_000);
  nearly(convertFromBase(1000, 'R', 'kohm'), 1);
  nearly(convertCurrentToBase(1, 'uA'), 1e-6);
  nearly(convertVoltageToBase(1, 'kV'), 1000);
}

// Default input evaluates to 550 Ω / 22 W
{
  const e = evaluateOhmsLaw(createDefaultInput());
  assert.ok(e.result);
  nearly(e.result!.si.resistanceOhm, 550);
  nearly(e.result!.si.powerW, 22);
}

// Validation: not exactly two
{
  const blank = evaluateOhmsLaw(createBlankInput());
  assert.equal(blank.result, null);

  const one = evaluateOhmsLaw({
    ...createBlankInput(),
    voltage: '12',
  });
  assert.match(one.errors.form ?? '', /exactly two/i);

  const three = evaluateOhmsLaw({
    ...createBlankInput(),
    voltage: '12',
    current: '1',
    resistance: '10',
  });
  assert.match(three.errors.form ?? '', /exactly two/i);
}

// Negative resistance rejected
{
  const e = evaluateOhmsLaw({
    ...createBlankInput(),
    voltage: '12',
    resistance: '-5',
  });
  assert.ok(e.errors.resistance);
  assert.equal(e.result, null);
}

// detectOhmsPair
{
  const d = detectOhmsPair({ V: true, I: true, R: false, P: false });
  assert.equal(d.ok && d.pair, 'VI');
}

{
  const r = calculateOhmsLaw({
    pair: WORKED_EXAMPLE.inputs.pair,
    known: [...WORKED_EXAMPLE.inputs.known],
    calculated: [...WORKED_EXAMPLE.inputs.calculated],
    voltage: WORKED_EXAMPLE.inputs.voltage,
    voltageUnit: WORKED_EXAMPLE.inputs.voltageUnit,
    current: WORKED_EXAMPLE.inputs.current,
    currentUnit: WORKED_EXAMPLE.inputs.currentUnit,
    resistanceUnit: WORKED_EXAMPLE.inputs.resistanceUnit,
    powerUnit: WORKED_EXAMPLE.inputs.powerUnit,
  });
  assert.ok(
    Math.abs(r.si.resistanceOhm - WORKED_EXAMPLE.outputs.resistanceOhm) < 1e-6,
  );
  assert.ok(Math.abs(r.si.powerW - WORKED_EXAMPLE.outputs.powerW) < 1e-6);
  assert.ok(
    Math.abs(r.display.resistance - WORKED_EXAMPLE.outputs.displayResistance) <
      1e-6,
  );
  assert.ok(
    Math.abs(r.display.power - WORKED_EXAMPLE.outputs.displayPower) < 1e-6,
  );
  assert.equal(r.formulaUsed, WORKED_EXAMPLE.outputs.formulaUsed);
  assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('ohms-law calculation.test.ts: ok');
